package api

import("errors";"net/http";"github.com/Tahdaikhhui/Everhold/backend/internal/auth";"github.com/Tahdaikhhui/Everhold/backend/internal/vault")
func(a *API)handover(w http.ResponseWriter,r *http.Request,p auth.Principal){
 if (r.URL.Path=="/v1/handovers"&&r.Method!="GET")||(r.URL.Path=="/v1/handovers/action"&&r.Method!="POST"){fail(w,405,"method_not_allowed");return}
 if (r.Method=="GET"&&!p.ConsentRead)||(r.Method=="POST"&&(!p.ConsentRead||!p.ConsentWrite)){fail(w,403,"insufficient_scope");return}
 store,ok:=a.store.(vault.HandoverRepository);if !ok{fail(w,503,"handover_unavailable");return}
 if r.Method=="GET"{items,e:=store.ListHandovers(p.Owner);if e!=nil{storeError(w,e);return};send(w,200,map[string]any{"accountRef":p.Owner,"handovers":items,"limit":100,"grantsVaultAccess":false});return}
 var input struct{ID string `json:"consentId"`;Action string `json:"action"`}
 if !consentBody(w,r,&input,"consentId","action"){return}
 result,e:=store.ChangeHandover(p.Owner,input.ID,input.Action)
 if errors.Is(e,vault.ErrConsentInput){fail(w,400,"invalid_request");return}
 if errors.Is(e,vault.ErrMissing){fail(w,404,"handover_not_available");return}
 if e!=nil{storeError(w,e);return};send(w,200,result)
}
