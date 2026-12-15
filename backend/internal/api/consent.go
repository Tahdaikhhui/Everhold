package api

import(
 "bytes"
 "encoding/json"
 "errors"
 "io"
 "mime"
 "net/http"

 "github.com/Tahdaikhhui/Everhold/backend/internal/auth"
 "github.com/Tahdaikhhui/Everhold/backend/internal/vault"
)
func consentBody(w http.ResponseWriter,r *http.Request,dest any,fields ...string)bool{
 typ,_,e:=mime.ParseMediaType(r.Header.Get("Content-Type"));if e!=nil||typ!="application/json"{fail(w,415,"expected_json");return false}
 raw,e:=io.ReadAll(http.MaxBytesReader(w,r.Body,2048));if e!=nil{fail(w,413,"invalid_body_size");return false}
 check:=json.NewDecoder(bytes.NewReader(raw));first,e:=check.Token();if e!=nil||first!=json.Delim('{'){fail(w,400,"invalid_request");return false}
 allowed:=map[string]bool{};for _,field:=range fields{allowed[field]=true}
 for check.More(){key,e:=check.Token();name,ok:=key.(string);if e!=nil||!ok||!allowed[name]{fail(w,400,"invalid_request");return false};delete(allowed,name);var value json.RawMessage;if e=check.Decode(&value);e!=nil{fail(w,400,"invalid_request");return false}}
 if len(allowed)!=0{fail(w,400,"invalid_request");return false}
 if _,e=check.Token();e!=nil{fail(w,400,"invalid_request");return false}
 d:=json.NewDecoder(bytes.NewReader(raw));d.DisallowUnknownFields()
 if e=d.Decode(dest);e!=nil{fail(w,400,"invalid_request");return false}
 if e=d.Decode(new(any));e!=io.EOF{fail(w,400,"invalid_request");return false}
 return true
}
func(a *API)consent(w http.ResponseWriter,r *http.Request,p auth.Principal){
 if (r.URL.Path=="/v1/consents/action"&&r.Method!="POST")||(r.URL.Path=="/v1/consents"&&r.Method!="GET"&&r.Method!="POST"){fail(w,405,"method_not_allowed");return}
 if (r.Method=="GET"&&!p.ConsentRead)||(r.Method=="POST"&&!p.ConsentWrite){fail(w,403,"insufficient_scope");return}
 store,ok:=a.store.(vault.ConsentRepository);if !ok{fail(w,503,"consent_unavailable");return}
 if r.Method=="GET"{
  items,e:=store.ListConsents(p.Owner);if e!=nil{storeError(w,e);return}
  send(w,200,map[string]any{"accountRef":p.Owner,"requests":items,"limit":100,"grantsVaultAccess":false});return
 }
 var result vault.ConsentRequest;var e error
 if r.URL.Path=="/v1/consents"{
  var input struct{Recipient string `json:"recipient"`;TaskRef string `json:"taskRef"`;Days int `json:"days"`}
  if !consentBody(w,r,&input,"recipient","taskRef","days"){return};result,e=store.CreateConsent(p.Owner,input.Recipient,input.TaskRef,input.Days)
 }else{
  var input struct{ID string `json:"id"`;Action string `json:"action"`}
  if !consentBody(w,r,&input,"id","action"){return};result,e=store.ChangeConsent(p.Owner,input.ID,input.Action)
 }
 if errors.Is(e,vault.ErrConsentInput){fail(w,400,"invalid_request");return};if errors.Is(e,vault.ErrConflict){fail(w,409,"consent_conflict_or_limit");return};if e!=nil{storeError(w,e);return}
 send(w,200,result)
}
