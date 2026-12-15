package vault

import(
 "context"
 "errors"
 "os"
 "strings"
 "sync"
 "testing"
 "time"

 "github.com/jackc/pgx/v5"
 "github.com/jackc/pgx/v5/pgconn"
)
func TestConsentLifecycle(t *testing.T){
 dsn:=os.Getenv("EVERHOLD_TEST_DATABASE_URL");if dsn==""{if os.Getenv("CI")!=""{t.Fatal("CI needs database")};t.Skip("test database not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 p,e:=openPostgres(ctx,dsn,true);if e!=nil{t.Fatal(e)};defer p.Close()
 a,b,c:=strings.Repeat("d",64),strings.Repeat("e",64),strings.Repeat("f",64)
 task:=strings.Repeat("1",32)
 if _,e=p.CreateConsent(a,a,task,7);!errors.Is(e,ErrConsentInput){t.Fatal("self request accepted")}
 if _,e=p.CreateConsent(a,b,task,31);!errors.Is(e,ErrConsentInput){t.Fatal("invalid expiry accepted")}
 item,e:=p.CreateConsent(a,b,task,7);if e!=nil||item.Status!="pending"{t.Fatalf("create: %v",e)}
 if _,e=p.CreateConsent(a,b,task,7);!errors.Is(e,ErrConflict){t.Fatal("duplicate active request accepted")}
 if _,e=p.ChangeConsent(a,item.ID,"accept");!errors.Is(e,ErrMissing){t.Fatal("owner accepted on recipient behalf")}
 e=p.transaction(a,func(ctx context.Context,tx pgx.Tx)error{_,e:=tx.Exec(ctx,"UPDATE everhold.consent_requests SET status='accepted' WHERE id=$1",item.ID);return e})
 var denied *pgconn.PgError;if !errors.As(e,&denied)||denied.Code!="42501"{t.Fatalf("database transition guard failed: %v",e)}
 if _,e=p.ChangeConsent(c,item.ID,"accept");!errors.Is(e,ErrMissing){t.Fatal("outsider accepted")}
 if list,e:=p.ListConsents(c);e!=nil||len(list)!=0{t.Fatal("outsider saw requests")}
 if list,e:=p.ListConsents(b);e!=nil||len(list)!=1||list[0].ID!=item.ID{t.Fatalf("recipient list: %v",e)}
 accepted,e:=p.ChangeConsent(b,item.ID,"accept");if e!=nil||accepted.Status!="accepted"{t.Fatalf("accept: %v",e)}
 if _,e=p.ChangeConsent(b,item.ID,"decline");!errors.Is(e,ErrMissing){t.Fatal("accepted request declined")}
 revoked,e:=p.ChangeConsent(a,item.ID,"revoke");if e!=nil||revoked.Status!="revoked"{t.Fatalf("revoke: %v",e)}
 if _,e=p.ChangeConsent(b,item.ID,"accept");!errors.Is(e,ErrMissing){t.Fatal("revoked request revived")}
 other,e:=p.CreateConsent(a,b,task,1);if e!=nil{t.Fatal(e)}
 var wg sync.WaitGroup;results:=make(chan error,2)
 for _,action:=range []string{"accept","decline"}{wg.Add(1);go func(action string){defer wg.Done();_,e:=p.ChangeConsent(b,other.ID,action);results<-e}(action)}
 wg.Wait();close(results);success,missing:=0,0;for e:=range results{if e==nil{success++}else if errors.Is(e,ErrMissing){missing++}else{t.Fatal(e)}}
 if success!=1||missing!=1{t.Fatal("concurrent response was not exclusive")}
 tx,e:=p.pool.Begin(ctx);if e!=nil{t.Fatal(e)};defer tx.Rollback(ctx)
 var count int;if e=tx.QueryRow(ctx,"SELECT count(*) FROM everhold.consent_requests").Scan(&count);e!=nil||count!=0{t.Fatal("unscoped request leaked")}
}

func TestConsentRollingSubmissionLimit(t *testing.T){
 dsn:=os.Getenv("EVERHOLD_TEST_DATABASE_URL");if dsn==""{if os.Getenv("CI")!=""{t.Fatal("CI needs database")};t.Skip("test database not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 p,e:=openPostgres(ctx,dsn,true);if e!=nil{t.Fatal(e)};defer p.Close()
 a,b,task:=strings.Repeat("7",64),strings.Repeat("8",64),strings.Repeat("9",32)
 for i:=0;i<20;i++{r,e:=p.CreateConsent(a,b,task,1);if e!=nil{t.Fatalf("request %d: %v",i,e)};if _,e=p.ChangeConsent(a,r.ID,"revoke");e!=nil{t.Fatal(e)}}
 if _,e=p.CreateConsent(a,b,task,1);!errors.Is(e,ErrConflict){t.Fatal("revocation bypassed rolling submission limit")}
}
