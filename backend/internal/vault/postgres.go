package vault

import (
 "context"
 "crypto/rand"
 "encoding/hex"
 "encoding/json"
 "errors"
 "fmt"
 "time"

 "github.com/jackc/pgx/v5"
 "github.com/jackc/pgx/v5/pgxpool"
)

// Repository permits the same API authorization checks for either storage adapter.
type Repository interface {
 Get(string)(Record,error)
 Put(string,string,Envelope)(Record,error)
 Delete(string,string)error
}
var _ Repository=(*Store)(nil)
var _ Repository=(*Postgres)(nil)

type Postgres struct { pool *pgxpool.Pool }

// Production connection configuration requires server-verified TLS.
// The internal test helper permits only loopback plaintext connections.
func OpenPostgres(ctx context.Context,dsn string)(*Postgres,error){return openPostgres(ctx,dsn,false)}
func openPostgres(ctx context.Context,dsn string,testLoopback bool)(*Postgres,error){
 cfg,e:=pgxpool.ParseConfig(dsn);if e!=nil{return nil,errors.New("invalid database configuration")}
 c:=cfg.ConnConfig
 if testLoopback {
  if c.Host!="127.0.0.1"||len(c.Fallbacks)!=0{return nil,errors.New("test database must be loopback only")}
 }else{
  if c.TLSConfig==nil||c.TLSConfig.InsecureSkipVerify||c.TLSConfig.ServerName==""||len(c.Fallbacks)!=0{return nil,errors.New("verified TLS without fallback is required")}
 }
 cfg.MaxConns=8;cfg.MinConns=0;cfg.MaxConnLifetime=30*time.Minute;cfg.MaxConnIdleTime=5*time.Minute
 cfg.ConnConfig.ConnectTimeout=5*time.Second
 pool,e:=pgxpool.NewWithConfig(ctx,cfg);if e!=nil{return nil,errors.New("database connection failed")}
 var safe bool
 e=pool.QueryRow(ctx,`SELECT current_user = 'everhold_runtime' AND session_user = current_user
   AND NOT r.rolsuper AND NOT r.rolbypassrls AND NOT r.rolcreaterole AND NOT r.rolcreatedb
   AND c.relrowsecurity AND c.relforcerowsecurity AND c.relowner <> r.oid
   AND NOT pg_has_role(r.oid,c.relowner,'MEMBER')
   AND EXISTS (SELECT 1 FROM pg_class g WHERE g.oid='everhold.consent_requests'::regclass AND g.relrowsecurity AND g.relforcerowsecurity AND g.relowner<>r.oid AND NOT pg_has_role(r.oid,g.relowner,'MEMBER'))
   AND EXISTS (SELECT 1 FROM pg_trigger t WHERE t.tgrelid='everhold.consent_requests'::regclass AND t.tgname='consent_transition' AND t.tgenabled='O')
   AND EXISTS (SELECT 1 FROM pg_attribute a WHERE a.attrelid='everhold.consent_requests'::regclass AND a.attname='handover_state' AND NOT a.attisdropped AND a.attnotnull)
   AND has_column_privilege(current_user,'everhold.consent_requests','handover_state','UPDATE')
   AND NOT EXISTS (SELECT 1 FROM pg_roles x WHERE x.oid<>r.oid AND (x.rolsuper OR x.rolbypassrls OR x.rolcreaterole) AND pg_has_role(r.oid,x.oid,'MEMBER'))
 FROM pg_roles r CROSS JOIN pg_class c WHERE r.rolname=current_user AND c.oid='everhold.vaults'::regclass`).Scan(&safe)
 if e!=nil||!safe{pool.Close();return nil,errors.New("database role or row security is not safe; apply migration first")}
 return &Postgres{pool:pool},nil
}
func(p *Postgres)Close(){p.pool.Close()}

// RLS is defense in depth, not user authentication: the verified API chooses
// the owner. All values use parameters and owner context is transaction-local.
func(p *Postgres)transaction(owner string,work func(context.Context,pgx.Tx)error)error{
 if !ownerPattern.MatchString(owner){return errors.New("invalid owner")}
 ctx,cancel:=context.WithTimeout(context.Background(),8*time.Second);defer cancel()
 tx,e:=p.pool.Begin(ctx);if e!=nil{return e}
 defer func(){cleanup,stop:=context.WithTimeout(context.Background(),2*time.Second);defer stop();_ = tx.Rollback(cleanup)}()
 if _,e=tx.Exec(ctx,"SELECT set_config('everhold.owner',$1,true)",owner);e!=nil{return e}
 if _,e=tx.Exec(ctx,"SET LOCAL statement_timeout = '5s'");e!=nil{return e}
 if e=work(ctx,tx);e!=nil{return e}
 if e=tx.Commit(ctx);e!=nil{return fmt.Errorf("transaction outcome uncertain: %w",e)}
 return nil
}
func(p *Postgres)Get(owner string)(Record,error){
 var r Record
 e:=p.transaction(owner,func(ctx context.Context,tx pgx.Tx)error{
  var raw []byte
  e:=tx.QueryRow(ctx,"SELECT revision,envelope FROM everhold.vaults WHERE owner_id=$1",owner).Scan(&r.Revision,&raw)
  if errors.Is(e,pgx.ErrNoRows){return ErrMissing};if e!=nil{return e}
  if !revisionPattern.MatchString(r.Revision){return errors.New("invalid stored revision")}
  r.Envelope,e=Validate(raw);return e
 });return r,e
}
func(p *Postgres)Put(owner,expected string,env Envelope)(Record,error){
 var r Record
 raw,e:=json.Marshal(env);if e!=nil{return r,e};if _,e=Validate(raw);e!=nil{return r,e}
 if expected!="*"&&!revisionPattern.MatchString(expected){return r,ErrConflict}
 var id [16]byte;if _,e=rand.Read(id[:]);e!=nil{return r,e}
 r=Record{Revision:hex.EncodeToString(id[:]),Envelope:env}
 e=p.transaction(owner,func(ctx context.Context,tx pgx.Tx)error{
  if expected=="*"{
   tag,e:=tx.Exec(ctx,"INSERT INTO everhold.vaults(owner_id,revision,envelope) VALUES($1,$2,$3::jsonb) ON CONFLICT(owner_id) DO NOTHING",owner,r.Revision,string(raw))
   if e!=nil{return e};if tag.RowsAffected()!=1{return ErrConflict};return nil
  }
  tag,e:=tx.Exec(ctx,"UPDATE everhold.vaults SET revision=$2,envelope=$3::jsonb,updated_at=now() WHERE owner_id=$1 AND revision=$4",owner,r.Revision,string(raw),expected)
  if e!=nil{return e};if tag.RowsAffected()!=1{return ErrConflict};return nil
 });return r,e
}
func(p *Postgres)Delete(owner,expected string)error{
 if !revisionPattern.MatchString(expected){return ErrConflict}
 return p.transaction(owner,func(ctx context.Context,tx pgx.Tx)error{
  tag,e:=tx.Exec(ctx,"DELETE FROM everhold.vaults WHERE owner_id=$1 AND revision=$2",owner,expected)
  if e!=nil{return e};if tag.RowsAffected()==1{return nil}
  var exists bool;if e=tx.QueryRow(ctx,"SELECT EXISTS(SELECT 1 FROM everhold.vaults WHERE owner_id=$1)",owner).Scan(&exists);e!=nil{return e}
  if !exists{return ErrMissing};return ErrConflict
 })
}
