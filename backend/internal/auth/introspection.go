package auth

import (
 "context"
 "crypto/sha256"
 "encoding/hex"
 "encoding/json"
 "errors"
 "io"
 "net/http"
 "net/url"
 "strings"
 "time"
)

var ErrUnauthorized=errors.New("unauthorized")
var ErrUnavailable=errors.New("identity provider unavailable")
type Principal struct{Owner string;Read,Write,ConsentRead,ConsentWrite bool}
type Verifier interface{Verify(context.Context,string)(Principal,error)}
type Config struct{Endpoint,Issuer,Audience,ClientID,ClientSecret string}
type Introspector struct{cfg Config;client *http.Client}
func New(cfg Config)(*Introspector,error){
 u,e:=url.Parse(cfg.Endpoint);if e!=nil||u.Scheme!="https"||u.Host==""||u.User!=nil||u.Fragment!=""||u.RawQuery!=""||cfg.Issuer==""||cfg.Audience==""||cfg.ClientID==""||cfg.ClientSecret==""{return nil,errors.New("complete HTTPS identity configuration required")}
 issuer,e:=url.Parse(cfg.Issuer);if e!=nil||issuer.Scheme!="https"||issuer.Host==""||issuer.User!=nil||issuer.RawQuery!=""||issuer.Fragment!=""{return nil,errors.New("invalid HTTPS issuer")}
 return &Introspector{cfg:cfg,client:&http.Client{Timeout:5*time.Second,CheckRedirect:func(*http.Request,[]*http.Request)error{return http.ErrUseLastResponse}}},nil
}
type claims struct{
 Active bool `json:"active"`
 Issuer string `json:"iss"`
 Subject string `json:"sub"`
 Audience json.RawMessage `json:"aud"`
 Expires int64 `json:"exp"`
 NotBefore int64 `json:"nbf"`
 Scope string `json:"scope"`
 TokenType string `json:"token_type"`
}
func hasAudience(raw json.RawMessage,wanted string)bool{var one string;if json.Unmarshal(raw,&one)==nil{return one==wanted};var many []string;if json.Unmarshal(raw,&many)!=nil{return false};for _,v:=range many{if v==wanted{return true}};return false}
func(i *Introspector)Verify(ctx context.Context,token string)(Principal,error){
 if len(token)<1||len(token)>8192||strings.ContainsAny(token," \t\r\n"){return Principal{},ErrUnauthorized}
 form:=url.Values{"token":{token},"token_type_hint":{"access_token"}}
 req,e:=http.NewRequestWithContext(ctx,http.MethodPost,i.cfg.Endpoint,strings.NewReader(form.Encode()));if e!=nil{return Principal{},ErrUnavailable}
 req.Header.Set("Content-Type","application/x-www-form-urlencoded");req.Header.Set("Accept","application/json");req.SetBasicAuth(url.QueryEscape(i.cfg.ClientID),url.QueryEscape(i.cfg.ClientSecret))
 res,e:=i.client.Do(req);if e!=nil{return Principal{},ErrUnavailable};defer res.Body.Close()
 if res.StatusCode!=http.StatusOK{return Principal{},ErrUnavailable}
 body,e:=io.ReadAll(io.LimitReader(res.Body,65537));if e!=nil||len(body)>65536{return Principal{},ErrUnavailable}
 var c claims;if json.Unmarshal(body,&c)!=nil{return Principal{},ErrUnavailable}
 now:=time.Now().Unix();if !c.Active||c.Issuer!=i.cfg.Issuer||len(c.Subject)==0||len(c.Subject)>1024||strings.ContainsRune(c.Subject,0)||c.Expires<=now||c.NotBefore>now||!hasAudience(c.Audience,i.cfg.Audience)||!strings.EqualFold(c.TokenType,"Bearer"){return Principal{},ErrUnauthorized}
 p:=Principal{};for _,s:=range strings.Fields(c.Scope){switch s{case "everhold:vault:read":p.Read=true;case "everhold:vault:write":p.Write=true;case "everhold:consent:read":p.ConsentRead=true;case "everhold:consent:write":p.ConsentWrite=true}}
 // Stable owner derives exclusively from verified issuer + subject, never input.
 hash:=sha256.Sum256([]byte(c.Issuer+"\x00"+c.Subject));p.Owner=hex.EncodeToString(hash[:]);return p,nil
}
