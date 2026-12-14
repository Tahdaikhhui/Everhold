package auth

import(
 "context"
 "encoding/json"
 "errors"
 "net/http"
 "net/http/httptest"
 "testing"
 "time"
)
func TestIntrospectionFailClosed(t *testing.T){
 const issuer="https://identity.example.invalid"
 const audience="everhold"
 server:=httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){
  user,pass,ok:=r.BasicAuth();if !ok||user!="test-client"||pass!="test-only"{w.WriteHeader(401);return}
  if r.Method!="POST"||r.ParseForm()!=nil{w.WriteHeader(400);return}
  token:=r.Form.Get("token")
  if token=="outage"{w.WriteHeader(503);return}
  data:=map[string]any{"active":true,"iss":issuer,"sub":"subject-one","aud":[]string{audience},"exp":time.Now().Add(time.Minute).Unix(),"scope":"everhold:vault:read everhold:vault:write","token_type":"Bearer"}
  switch token{case "inactive":data["active"]=false;case "wrong-aud":data["aud"]="other";case "wrong-iss":data["iss"]="https://other.invalid";case "expired":data["exp"]=time.Now().Add(-time.Minute).Unix();case "future":data["nbf"]=time.Now().Add(time.Minute).Unix();case "missing-sub":delete(data,"sub");case "not-bearer":data["token_type"]="DPoP";case "readonly":data["scope"]="everhold:vault:read";case "other-user":data["sub"]="subject-two"}
  w.Header().Set("Content-Type","application/json");_ = json.NewEncoder(w).Encode(data)
 }));defer server.Close()
 cfg:=Config{Endpoint:server.URL,Issuer:issuer,Audience:audience,ClientID:"test-client",ClientSecret:"test-only"}
 v,e:=New(cfg);if e!=nil{t.Fatal(e)};v.client=server.Client()
 first,e:=v.Verify(context.Background(),"valid");if e!=nil||!first.Read||!first.Write||len(first.Owner)!=64{t.Fatalf("valid token rejected: %v",e)}
 second,e:=v.Verify(context.Background(),"other-user");if e!=nil||first.Owner==second.Owner{t.Fatal("subject isolation failed")}
 p,e:=v.Verify(context.Background(),"readonly");if e!=nil||!p.Read||p.Write{t.Fatal("scope mismatch")}
 for _,token:=range []string{"inactive","wrong-aud","wrong-iss","expired","future","missing-sub","not-bearer"}{if _,e=v.Verify(context.Background(),token);!errors.Is(e,ErrUnauthorized){t.Fatalf("%s accepted or wrong error: %v",token,e)}}
 if _,e=v.Verify(context.Background(),"outage");!errors.Is(e,ErrUnavailable){t.Fatal("outage must fail closed")}
 cfg.Endpoint="http://identity.example.invalid";if _,e=New(cfg);e==nil{t.Fatal("insecure endpoint accepted")}
}
