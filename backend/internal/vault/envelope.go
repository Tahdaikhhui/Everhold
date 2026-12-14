package vault

import (
 "bytes"
 "encoding/base64"
 "encoding/json"
 "errors"
 "io"
)

const MaxEnvelope = 8 * 1024 * 1024
const maxCiphertext = 4 * 1024 * 1024

type Envelope struct {
 Format string `json:"format"`
 KDF string `json:"kdf"`
 Iterations int `json:"iterations"`
 Cipher string `json:"cipher"`
 Salt string `json:"salt"`
 IV string `json:"iv"`
 Data string `json:"data"`
}

// Validate accepts only the exact versioned encrypted envelope used by the
// browser. It does not authenticate or decrypt ciphertext (client-only keys).
func Validate(raw []byte) (Envelope, error) {
 var e Envelope
 invalid := errors.New("invalid encrypted envelope")
 if len(raw)==0 || len(raw)>MaxEnvelope { return e, invalid }
 d:=json.NewDecoder(bytes.NewReader(raw))
 tok,err:=d.Token();if err!=nil||tok!=json.Delim('{'){return e,invalid}
 seen:=map[string]bool{}
 for d.More(){
  tok,err=d.Token();if err!=nil{return e,invalid}
  k,ok:=tok.(string);if !ok||seen[k]{return e,invalid};seen[k]=true
  switch k{
  case "format":err=d.Decode(&e.Format)
  case "kdf":err=d.Decode(&e.KDF)
  case "iterations":err=d.Decode(&e.Iterations)
  case "cipher":err=d.Decode(&e.Cipher)
  case "salt":err=d.Decode(&e.Salt)
  case "iv":err=d.Decode(&e.IV)
  case "data":err=d.Decode(&e.Data)
  default:return e,invalid
  };if err!=nil{return e,invalid}
 }
 if _,err=d.Token();err!=nil||len(seen)!=7{return e,invalid}
 if _,err=d.Token();err!=io.EOF{return e,invalid}
 if e.Format!="everhold-local-vault-v1"||e.KDF!="PBKDF2-SHA256"||e.Iterations!=600000||e.Cipher!="AES-256-GCM"{return e,invalid}
 check:=func(s string,min,max int)bool{if len(s)>base64.StdEncoding.EncodedLen(max){return false};b,err:=base64.StdEncoding.Strict().DecodeString(s);return err==nil&&len(b)>=min&&len(b)<=max&&base64.StdEncoding.EncodeToString(b)==s}
 if !check(e.Salt,16,16)||!check(e.IV,12,12)||!check(e.Data,16,maxCiphertext){return e,invalid}
 return e,nil
}
