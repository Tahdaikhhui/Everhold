package api
import("net/http/httptest";"strings";"testing")
func TestConsentBodyExactFields(t *testing.T){
 for _,tc:=range []struct{raw string;ok bool}{
 {"{\"id\":\"abc\",\"action\":\"accept\"}",true},
 {"{\"id\":\"abc\",\"id\":\"def\",\"action\":\"accept\"}",false},
 {"{\"ID\":\"abc\",\"action\":\"accept\"}",false},
 {"{\"id\":\"abc\"}",false},
 {"{\"id\":\"abc\",\"action\":\"accept\",\"extra\":1}",false},
 {"{\"id\":\"abc\",\"action\":\"accept\"}{}",false},
 {"null",false},
 }{
 r:=httptest.NewRequest("POST","/v1/consents/action",strings.NewReader(tc.raw));r.Header.Set("Content-Type","application/json")
 w:=httptest.NewRecorder();var input struct{ID string `json:"id"`;Action string `json:"action"`}
 if ok:=consentBody(w,r,&input,"id","action");ok!=tc.ok{t.Fatalf("unexpected validation for %s: %v",tc.raw,ok)}
 }
}
