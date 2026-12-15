package vault

import("context";"errors";"time";"github.com/jackc/pgx/v5")

// Handover is an acknowledgment of coordination, not an access grant or legal transfer.
type Handover struct {
 ConsentID string `json:"consentId"`
 Owner string `json:"owner"`
 Recipient string `json:"recipient"`
 TaskRef string `json:"taskRef"`
 State string `json:"state"`
 ExpiresAt time.Time `json:"expiresAt"`
 ChangedAt *time.Time `json:"changedAt"`
}
type HandoverRepository interface {
 ListHandovers(actor string)([]Handover,error)
 ChangeHandover(actor,id,action string)(Handover,error)
}
var _ HandoverRepository=(*Postgres)(nil)
const handoverFields="id,owner_id,recipient_id,task_ref,CASE WHEN expires_at<=now() AND handover_state IN ('none','requested','acknowledged') THEN 'expired' ELSE handover_state END,expires_at,handover_at"
func scanHandover(row pgx.Row)(Handover,error){
 var h Handover;e:=row.Scan(&h.ConsentID,&h.Owner,&h.Recipient,&h.TaskRef,&h.State,&h.ExpiresAt,&h.ChangedAt);return h,e
}
func(p *Postgres)ListHandovers(actor string)([]Handover,error){
 result:=[]Handover{}
 e:=p.transaction(actor,func(ctx context.Context,tx pgx.Tx)error{
  rows,e:=tx.Query(ctx,"SELECT "+handoverFields+" FROM everhold.consent_requests WHERE (owner_id=$1 OR recipient_id=$1) AND (status='accepted' OR handover_state<>'none') ORDER BY updated_at DESC,id DESC LIMIT 100",actor)
  if e!=nil{return e};defer rows.Close()
  for rows.Next(){h,e:=scanHandover(rows);if e!=nil{return e};result=append(result,h)};return rows.Err()
 });return result,e
}
func(p *Postgres)ChangeHandover(actor,id,action string)(Handover,error){
 var result Handover
 if !ownerPattern.MatchString(actor)||!revisionPattern.MatchString(id){return result,ErrConsentInput}
 var state,condition string
 switch action {
 case "request":state="requested";condition="owner_id=$2 AND handover_state='none'"
 case "acknowledge":state="acknowledged";condition="recipient_id=$2 AND handover_state='requested'"
 case "return":state="returned";condition="recipient_id=$2 AND handover_state='acknowledged'"
 case "cancel":state="cancelled";condition="(owner_id=$2 OR recipient_id=$2) AND handover_state IN ('requested','acknowledged')"
 default:return result,ErrConsentInput
 }
 e:=p.transaction(actor,func(ctx context.Context,tx pgx.Tx)error{
  var e error
  result,e=scanHandover(tx.QueryRow(ctx,"UPDATE everhold.consent_requests SET handover_state=$3 WHERE id=$1 AND status='accepted' AND expires_at>now() AND "+condition+" RETURNING "+handoverFields,id,actor,state))
  if errors.Is(e,pgx.ErrNoRows){return ErrMissing};return e
 });return result,e
}
