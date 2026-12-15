package api

import(
 "encoding/json"
 "errors"
 "io"
 "mime"
 "net/http"
 "regexp"
 "strings"

 "github.com/Tahdaikhhui/Everhold/backend/internal/auth"
 "github.com/Tahdaikhhui/Everhold/backend/internal/vault"
)
var etagPattern=regexp.MustCompile(`^"[a-f0-9]{32}"$`)
type API struct{store vault.Repository;verifier auth.Verifier;slots chan struct{}}
func New(store vault.Repository,verifier auth.Verifier)*API{return &API{store:store,verifier:verifier,slots:make(chan struct{},32)}}
func send(w http.ResponseWriter,status int,body any){w.Header().Set("Content-Type","application/json");w.WriteHeader(status);if body!=nil{_ = json.NewEncoder(w).Encode(body)}}
func fail(w http.ResponseWriter,status int,code string){send(w,status,map[string]string{"error":code})}
func(a *API)ServeHTTP(w http.ResponseWriter,r *http.Request){
 w.Header().Set("Cache-Control","no-store");w.Header().Set("X-Content-Type-Options","nosniff");w.Header().Set("Referrer-Policy","no-referrer");w.Header().Set("X-Frame-Options","DENY");w.Header().Set("Content-Security-Policy","default-src 'none'; frame-ancestors 'none'")
 if r.URL.Path=="/healthz"&&r.Method==http.MethodGet{send(w,200,map[string]string{"status":"alive","service":"everhold-vault-candidate"});return}
 consentRoute:=r.URL.Path=="/v1/consents"||r.URL.Path=="/v1/consents/action"
 handoverRoute:=r.URL.Path=="/v1/handovers"||r.URL.Path=="/v1/handovers/action"
 sessionRoute:=r.URL.Path=="/v1/session"
 if (r.URL.Path!="/v1/vault"&&!consentRoute&&!sessionRoute&&!handoverRoute)||r.URL.RawQuery!=""{fail(w,404,"not_found");return}
 if sessionRoute&&r.Method!="GET"{w.Header().Set("Allow","GET");fail(w,405,"method_not_allowed");return}
 if !consentRoute&&!handoverRoute&&r.Method!="GET"&&r.Method!="PUT"&&r.Method!="DELETE"{w.Header().Set("Allow","GET, PUT, DELETE");fail(w,405,"method_not_allowed");return}
 select{case a.slots<-struct{}{}:defer func(){<-a.slots}();default:fail(w,503,"busy");return}
 fields:=strings.Fields(r.Header.Get("Authorization"))
 if len(r.Header.Values("Authorization"))!=1||len(fields)!=2||!strings.EqualFold(fields[0],"Bearer"){w.Header().Set("WWW-Authenticate","Bearer");fail(w,401,"unauthorized");return}
 p,e:=a.verifier.Verify(r.Context(),fields[1]);if e!=nil{if errors.Is(e,auth.ErrUnauthorized){w.Header().Set("WWW-Authenticate","Bearer");fail(w,401,"unauthorized")}else{fail(w,503,"identity_unavailable")};return}
 expectedAccount:=r.Header.Values("X-Everhold-Expected-Account")
 if len(expectedAccount)>1||(len(expectedAccount)==1&&expectedAccount[0]!=p.Owner){fail(w,403,"account_mismatch");return}
 w.Header().Set("X-Everhold-Account",p.Owner)
 if sessionRoute{
  _,consentAvailable:=a.store.(vault.ConsentRepository)
  send(w,200,map[string]any{"accountRef":p.Owner,"vaultRead":p.Read,"vaultWrite":p.Write,"consentRead":consentAvailable&&p.ConsentRead,"consentWrite":consentAvailable&&p.ConsentWrite,"grantsVaultAccess":false});return
 }
 if handoverRoute{a.handover(w,r,p);return}
 if consentRoute{a.consent(w,r,p);return}
 if (r.Method=="GET"&&!p.Read)||(r.Method!="GET"&&!p.Write){fail(w,403,"insufficient_scope");return}
 switch r.Method{
 case "GET":
  record,e:=a.store.Get(p.Owner);if e!=nil{storeError(w,e);return};w.Header().Set("ETag",`"`+record.Revision+`"`);send(w,200,record.Envelope)
 case "PUT":
  typ,_,e:=mime.ParseMediaType(r.Header.Get("Content-Type"));if e!=nil||typ!="application/json"{fail(w,415,"expected_json");return}
  expected,ok:=precondition(r,true);if !ok{fail(w,428,"revision_required");return}
  raw,e:=io.ReadAll(http.MaxBytesReader(w,r.Body,vault.MaxEnvelope));if e!=nil{fail(w,413,"invalid_body_size");return}
  envelope,e:=vault.Validate(raw);if e!=nil{fail(w,400,"invalid_envelope");return}
  record,e:=a.store.Put(p.Owner,expected,envelope);if e!=nil{storeError(w,e);return};w.Header().Set("ETag",`"`+record.Revision+`"`);send(w,200,map[string]string{"revision":record.Revision})
 case "DELETE":
  expected,ok:=precondition(r,false);if !ok{fail(w,428,"revision_required");return};if e:=a.store.Delete(p.Owner,expected);e!=nil{storeError(w,e);return};w.WriteHeader(204)
 }
}
func precondition(r *http.Request,create bool)(string,bool){m,n:=r.Header.Values("If-Match"),r.Header.Values("If-None-Match");if create&&len(m)==0&&len(n)==1&&n[0]=="*"{return "*",true};if len(n)==0&&len(m)==1&&etagPattern.MatchString(m[0]){return strings.Trim(m[0],`"`),true};return "",false}
func storeError(w http.ResponseWriter,e error){switch{case errors.Is(e,vault.ErrMissing):fail(w,404,"vault_not_found");case errors.Is(e,vault.ErrConflict):fail(w,412,"revision_conflict");default:fail(w,503,"storage_unavailable")}}
