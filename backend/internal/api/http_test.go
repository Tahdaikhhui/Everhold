package api_test

import (
 "context"
 "encoding/base64"
 "encoding/json"
 "errors"
 "net/http"
 "net/http/httptest"
 "os"
 "path/filepath"
 "strings"
 "sync"
 "testing"

 "github.com/Tahdaikhhui/Everhold/backend/internal/api"
 "github.com/Tahdaikhhui/Everhold/backend/internal/auth"
 "github.com/Tahdaikhhui/Everhold/backend/internal/vault"
)

type testVerifier struct{}
func(testVerifier)Verify(_ context.Context, token string)(auth.Principal,error){
 switch token{
 case "owner-a":return auth.Principal{Owner:strings.Repeat("a",64),Read:true,Write:true},nil
 case "owner-b":return auth.Principal{Owner:strings.Repeat("b",64),Read:true,Write:true},nil
 case "read-a":return auth.Principal{Owner:strings.Repeat("a",64),Read:true},nil
 case "consent-a":return auth.Principal{Owner:strings.Repeat("a",64),ConsentRead:true,ConsentWrite:true},nil
 case "unavailable":return auth.Principal{},auth.ErrUnavailable
 default:return auth.Principal{},auth.ErrUnauthorized
 }
}
func envelope() string{
 encode:=func(n int)string{return base64.StdEncoding.EncodeToString(make([]byte,n))}
 e:=vault.Envelope{Format:"everhold-local-vault-v1",KDF:"PBKDF2-SHA256",Iterations:600000,Cipher:"AES-256-GCM",Salt:encode(16),IV:encode(12),Data:encode(32)}
 b,_:=json.Marshal(e);return string(b)
}
func request(h http.Handler,method,token,ifMatch,ifNone,body string)*httptest.ResponseRecorder{
 r:=httptest.NewRequest(method,"/v1/vault",strings.NewReader(body))
 if token!=""{r.Header.Set("Authorization","Bearer "+token)}
 if ifMatch!=""{r.Header.Set("If-Match",ifMatch)}
 if ifNone!=""{r.Header.Set("If-None-Match",ifNone)}
 if body!=""{r.Header.Set("Content-Type","application/json")}
 w:=httptest.NewRecorder();h.ServeHTTP(w,r);return w
}
func expect(t *testing.T,r *httptest.ResponseRecorder,code int){t.Helper();if r.Code!=code{t.Fatalf("expected %d, got %d: %s",code,r.Code,r.Body.String())};if r.Header().Get("Cache-Control")!="no-store"{t.Fatal("response cacheable")}}
func TestIsolationAndRevision(t *testing.T){
 dir:=filepath.Join(t.TempDir(),"vaults")
 s,e:=vault.OpenStore(dir);if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{});body:=envelope()
 expect(t,request(h,"GET","","","",""),401)
 expect(t,request(h,"GET","unavailable","","",""),503)
 expect(t,request(h,"PUT","read-a","","*",body),403)
 expect(t,request(h,"PUT","owner-a","","",body),428)
 expect(t,request(h,"PUT","owner-a","","*","{\"plaintext\":\"not accepted\"}"),400)
 created:=request(h,"PUT","owner-a","","*",body);expect(t,created,200);tag:=created.Header().Get("ETag")
 expect(t,request(h,"PUT","owner-a","","*",body),412)
 read:=request(h,"GET","owner-a","","","");expect(t,read,200);if read.Header().Get("ETag")!=tag{t.Fatal("revision mismatch")}
 expect(t,request(h,"GET","owner-b","","",""),404)
 expect(t,request(h,"PUT","owner-b",tag,"",body),412)
 expect(t,request(h,"DELETE","owner-b",tag,"",""),404)
 next:=request(h,"PUT","owner-a",tag,"",body);expect(t,next,200);newTag:=next.Header().Get("ETag");if tag==newTag{t.Fatal("reused revision")}
 expect(t,request(h,"PUT","owner-a",tag,"",body),412)
 expect(t,request(h,"DELETE","owner-a",tag,"",""),412)
 if e=s.Close();e!=nil{t.Fatal(e)};s,e=vault.OpenStore(dir);if e!=nil{t.Fatal(e)};defer s.Close()
 h=api.New(s,testVerifier{});after:=request(h,"GET","owner-a","","","");expect(t,after,200);if after.Header().Get("ETag")!=newTag{t.Fatal("record lost on restart")}
 expect(t,request(h,"DELETE","owner-a",newTag,"",""),204)
 expect(t,request(h,"GET","owner-a","","",""),404)
}
func TestConcurrentWrites(t *testing.T){
 s,e:=vault.OpenStore(filepath.Join(t.TempDir(),"vaults"));if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{});created:=request(h,"PUT","owner-a","","*",envelope());expect(t,created,200);tag:=created.Header().Get("ETag")
 var wg sync.WaitGroup;codes:=make(chan int,2)
 for i:=0;i<2;i++{wg.Add(1);go func(){defer wg.Done();codes<-request(h,"PUT","owner-a",tag,"",envelope()).Code}()}
 wg.Wait();close(codes);counts:=map[int]int{};for code:=range codes{counts[code]++};if counts[200]!=1||counts[412]!=1{t.Fatalf("unexpected concurrent result %v",counts)}
}
func TestPrivateStorage(t *testing.T){
 dir:=filepath.Join(t.TempDir(),"vaults");s,e:=vault.OpenStore(dir);if e!=nil{t.Fatal(e)};defer s.Close()
 if second,e:=vault.OpenStore(dir);e==nil{second.Close();t.Fatal("second writer admitted")}
 if _,e=s.Get("../other");e==nil||errors.Is(e,vault.ErrMissing){t.Fatal("invalid owner path accepted")}
 if e=os.Chmod(dir,0755);e!=nil{t.Fatal(e)}
 if second,e:=vault.OpenStore(dir);e==nil{second.Close();t.Fatal("public directory accepted")}
}
func TestEnvelopeStrictness(t *testing.T){
 good:=envelope();if _,e:=vault.Validate([]byte(good));e!=nil{t.Fatal(e)}
 for _,bad:=range []string{good+"{}",strings.Replace(good,"\"format\":","\"extra\":true,\"format\":",1),strings.Replace(good,"\"format\":","\"format\":\"fake\",\"format\":",1),strings.Replace(good,"600000","1",1),strings.Replace(good,"AES-256-GCM","plain",1)}{if _,e:=vault.Validate([]byte(bad));e==nil{t.Fatalf("accepted invalid envelope: %s",bad)}}
}

func TestConsentScopesAndUnavailableAdapter(t *testing.T){
 s,e:=vault.OpenStore(filepath.Join(t.TempDir(),"vaults"));if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{})
 for _,tc:=range []struct{method,path,token string;code int}{
  {"GET","/v1/consents","",401},
  {"GET","/v1/consents","owner-a",403},
  {"POST","/v1/consents/action","owner-a",403},
  {"GET","/v1/consents","consent-a",503},
  {"GET","/v1/consents/action","consent-a",405},
  {"GET","/v1/vault","consent-a",403},
 }{
  r:=httptest.NewRequest(tc.method,tc.path,nil);if tc.token!=""{r.Header.Set("Authorization","Bearer "+tc.token)}
  w:=httptest.NewRecorder();h.ServeHTTP(w,r);expect(t,w,tc.code)
 }
}

func TestExpectedAccountPreventsWrongAccountMutation(t *testing.T){
 s,e:=vault.OpenStore(filepath.Join(t.TempDir(),"vaults"));if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{})
 r:=httptest.NewRequest("PUT","/v1/vault",strings.NewReader(envelope()))
 r.Header.Set("Authorization","Bearer owner-b");r.Header.Set("X-Everhold-Expected-Account",strings.Repeat("a",64));r.Header.Set("Content-Type","application/json");r.Header.Set("If-None-Match","*")
 w:=httptest.NewRecorder();h.ServeHTTP(w,r);expect(t,w,403)
 expect(t,request(h,"GET","owner-b","","",""),404)
 read:=request(h,"GET","owner-a","","","");expect(t,read,404);if read.Header().Get("X-Everhold-Account")!=strings.Repeat("a",64){t.Fatal("account response not bound")}
}

func TestAuthenticatedSessionBootstrap(t *testing.T){
 s,e:=vault.OpenStore(filepath.Join(t.TempDir(),"vaults"));if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{})
 for _,tc:=range []struct{token,method string;code int}{{"","GET",401},{"unavailable","GET",503},{"owner-a","POST",405},{"owner-a","GET",200},{"read-a","GET",200},{"consent-a","GET",200}}{
  r:=httptest.NewRequest(tc.method,"/v1/session",nil);if tc.token!=""{r.Header.Set("Authorization","Bearer "+tc.token)}
  w:=httptest.NewRecorder();h.ServeHTTP(w,r);expect(t,w,tc.code)
  if tc.code==200{var result struct{AccountRef string;VaultRead,VaultWrite,ConsentRead,ConsentWrite,GrantsVaultAccess bool};if e=json.Unmarshal(w.Body.Bytes(),&result);e!=nil{t.Fatal(e)}
   if result.AccountRef!=strings.Repeat("a",64)||w.Header().Get("X-Everhold-Account")!=result.AccountRef||result.GrantsVaultAccess||result.ConsentRead||result.ConsentWrite||result.VaultRead!=(tc.token!="consent-a")||result.VaultWrite!=(tc.token=="owner-a"){t.Fatalf("bad session: %+v",result)}
  }
 }
}

func TestHandoverAuthorizationAndAdapter(t *testing.T){
 s,e:=vault.OpenStore(filepath.Join(t.TempDir(),"vaults"));if e!=nil{t.Fatal(e)};defer s.Close()
 h:=api.New(s,testVerifier{})
 for _,tc:=range []struct{method,path,token string;code int}{
  {"GET","/v1/handovers","",401},{"GET","/v1/handovers","owner-a",403},{"POST","/v1/handovers/action","owner-a",403},
  {"GET","/v1/handovers","consent-a",503},{"POST","/v1/handovers/action","consent-a",503},{"GET","/v1/handovers/action","consent-a",405},
 }{
  r:=httptest.NewRequest(tc.method,tc.path,nil);if tc.token!=""{r.Header.Set("Authorization","Bearer "+tc.token)}
  w:=httptest.NewRecorder();h.ServeHTTP(w,r);expect(t,w,tc.code)
 }
}
