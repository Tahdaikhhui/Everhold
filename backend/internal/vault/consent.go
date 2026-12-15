package vault

import(
 "context"
 "crypto/rand"
 "encoding/hex"
 "errors"
 "time"

 "github.com/jackc/pgx/v5"
)

// ConsentRequest records an authenticated response to an opaque coordination
// request. It never grants vault access and contains no task description.
type ConsentRequest struct{
 ID string `json:"id"`
 Owner string `json:"owner"`
 Recipient string `json:"recipient"`
 TaskRef string `json:"taskRef"`
 Status string `json:"status"`
 CreatedAt time.Time `json:"createdAt"`
 ExpiresAt time.Time `json:"expiresAt"`
 UpdatedAt time.Time `json:"updatedAt"`
}
type ConsentRepository interface{
 CreateConsent(actor,recipient,task string,days int)(ConsentRequest,error)
 ListConsents(actor string)([]ConsentRequest,error)
 ChangeConsent(actor,id,action string)(ConsentRequest,error)
}
var _ ConsentRepository=(*Postgres)(nil)
var ErrConsentInput=errors.New("invalid consent request")
const consentFields="id,owner_id,recipient_id,task_ref,CASE WHEN expires_at<=now() AND status IN ('pending','accepted') THEN 'expired' ELSE status END,created_at,expires_at,updated_at"
func scanConsent(row pgx.Row)(ConsentRequest,error){
 var r ConsentRequest
 e:=row.Scan(&r.ID,&r.Owner,&r.Recipient,&r.TaskRef,&r.Status,&r.CreatedAt,&r.ExpiresAt,&r.UpdatedAt)
 return r,e
}
func(p *Postgres)CreateConsent(actor,recipient,task string,days int)(ConsentRequest,error){
 var result ConsentRequest
 if !ownerPattern.MatchString(actor)||!ownerPattern.MatchString(recipient)||actor==recipient||!revisionPattern.MatchString(task)||days<1||days>30{return result,ErrConsentInput}
 var id [16]byte;if _,e:=rand.Read(id[:]);e!=nil{return result,e}
 e:=p.transaction(actor,func(ctx context.Context,tx pgx.Tx)error{
  // Serialize creations by owner and limit active outgoing requests.
  if _,e:=tx.Exec(ctx,"SELECT pg_advisory_xact_lock(hashtextextended($1,0))",actor);e!=nil{return e}
  var count int
  if e:=tx.QueryRow(ctx,"SELECT count(*) FROM everhold.consent_requests WHERE owner_id=$1 AND status IN ('pending','accepted') AND expires_at>now()",actor).Scan(&count);e!=nil{return e}
  if count>=100{return ErrConflict}
  if e:=tx.QueryRow(ctx,"SELECT count(*) FROM everhold.consent_requests WHERE owner_id=$1 AND created_at>now()-interval '24 hours'",actor).Scan(&count);e!=nil{return e}
  if count>=20{return ErrConflict}
  var duplicate bool
  if e:=tx.QueryRow(ctx,"SELECT EXISTS(SELECT 1 FROM everhold.consent_requests WHERE owner_id=$1 AND recipient_id=$2 AND task_ref=$3 AND status IN ('pending','accepted') AND expires_at>now())",actor,recipient,task).Scan(&duplicate);e!=nil{return e}
  if duplicate{return ErrConflict}
  var e error
  result,e=scanConsent(tx.QueryRow(ctx,"INSERT INTO everhold.consent_requests(id,owner_id,recipient_id,task_ref,expires_at) VALUES($1,$2,$3,$4,now()+make_interval(days=>$5)) RETURNING "+consentFields,hex.EncodeToString(id[:]),actor,recipient,task,days));return e
 });return result,e
}
func(p *Postgres)ListConsents(actor string)([]ConsentRequest,error){
 result:=[]ConsentRequest{}
 e:=p.transaction(actor,func(ctx context.Context,tx pgx.Tx)error{
  rows,e:=tx.Query(ctx,"SELECT "+consentFields+" FROM everhold.consent_requests WHERE owner_id=$1 OR recipient_id=$1 ORDER BY created_at DESC,id DESC LIMIT 100",actor)
  if e!=nil{return e};defer rows.Close()
  for rows.Next(){r,e:=scanConsent(rows);if e!=nil{return e};result=append(result,r)};return rows.Err()
 });return result,e
}
func(p *Postgres)ChangeConsent(actor,id,action string)(ConsentRequest,error){
 var result ConsentRequest
 if !ownerPattern.MatchString(actor)||!revisionPattern.MatchString(id){return result,ErrConsentInput}
 var status,condition string
 switch action{
 case "accept":status="accepted";condition="recipient_id=$2 AND status='pending'"
 case "decline":status="declined";condition="recipient_id=$2 AND status='pending'"
 case "revoke":status="revoked";condition="(owner_id=$2 OR recipient_id=$2) AND status IN ('pending','accepted')"
 default:return result,ErrConsentInput
 }
 e:=p.transaction(actor,func(ctx context.Context,tx pgx.Tx)error{
  var e error
  result,e=scanConsent(tx.QueryRow(ctx,"UPDATE everhold.consent_requests SET status=$3 WHERE id=$1 AND expires_at>now() AND "+condition+" RETURNING "+consentFields,id,actor,status))
  if errors.Is(e,pgx.ErrNoRows){return ErrMissing};return e
 });return result,e
}
