package vault

import(
 "context"
 "encoding/base64"
 "encoding/json"
 "errors"
 "os"
 "strings"
 "sync"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgconn"
)
func TestPostgresIntegration(t *testing.T){
 dsn:=os.Getenv("EVERHOLD_TEST_DATABASE_URL")
 if dsn==""{if os.Getenv("CI")!=""{t.Fatal("CI requires PostgreSQL integration configuration")};t.Skip("local test database not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 p,e:=openPostgres(ctx,dsn,true);if e!=nil{t.Fatal(e)};defer p.Close()
 a,b:=strings.Repeat("a",64),strings.Repeat("b",64)
 enc:=func(n int)string{return base64.StdEncoding.EncodeToString(make([]byte,n))}
 env:=Envelope{Format:"everhold-local-vault-v1",KDF:"PBKDF2-SHA256",Iterations:600000,Cipher:"AES-256-GCM",Salt:enc(16),IV:enc(12),Data:enc(32)}
 first,e:=p.Put(a,"*",env);if e!=nil{t.Fatal(e)}
 if _,e=p.Get(b);!errors.Is(e,ErrMissing){t.Fatal("cross-owner read")}
 if _,e=p.Put(b,first.Revision,env);!errors.Is(e,ErrConflict){t.Fatal("cross-owner update")}
 if e=p.Delete(b,first.Revision);!errors.Is(e,ErrMissing){t.Fatal("cross-owner delete")}
 // Check RLS without explicit owner filter, and ensure pooled context is reset.
 tx,e:=p.pool.Begin(ctx);if e!=nil{t.Fatal(e)}
 var count int
 if e=tx.QueryRow(ctx,"SELECT count(*) FROM everhold.vaults").Scan(&count);e!=nil||count!=0{t.Fatalf("unscoped read leaked: %d %v",count,e)}
 if _,e=tx.Exec(ctx,"SELECT set_config('everhold.owner',$1,true)",b);e!=nil{t.Fatal(e)}
 if e=tx.QueryRow(ctx,"SELECT count(*) FROM everhold.vaults").Scan(&count);e!=nil||count!=0{t.Fatal("RLS leaked other owner")}
 if tag,e:=tx.Exec(ctx,"UPDATE everhold.vaults SET revision=$1 WHERE owner_id=$2",first.Revision,a);e!=nil||tag.RowsAffected()!=0{t.Fatal("RLS allowed cross-owner update")}
 raw,e:=json.Marshal(env);if e!=nil{t.Fatal(e)}
 if _,e=tx.Exec(ctx,"INSERT INTO everhold.vaults(owner_id,revision,envelope) VALUES($1,$2,$3::jsonb)",strings.Repeat("c",64),first.Revision,string(raw));e==nil{t.Fatal("RLS allowed cross-owner insert")}else{var denied *pgconn.PgError;if !errors.As(e,&denied)||denied.Code!="42501"{t.Fatalf("expected RLS denial, got %v",e)}}
 _=tx.Rollback(ctx)
 var wg sync.WaitGroup;errs:=make(chan error,2)
 for i:=0;i<2;i++{wg.Add(1);go func(){defer wg.Done();_,e:=p.Put(a,first.Revision,env);errs<-e}()}
 wg.Wait();close(errs);success,conflict:=0,0;for e:=range errs{if e==nil{success++}else if errors.Is(e,ErrConflict){conflict++}else{t.Fatal(e)}}
 if success!=1||conflict!=1{t.Fatal("concurrent updates not isolated")}
 last,e:=p.Get(a);if e!=nil{t.Fatal(e)};if e=p.Delete(a,last.Revision);e!=nil{t.Fatal(e)}
 if _,e=p.Get(a);!errors.Is(e,ErrMissing){t.Fatal("delete failed")}
}
