package vault
import("context";"errors";"os";"strings";"sync";"testing";"time";"github.com/jackc/pgx/v5";"github.com/jackc/pgx/v5/pgconn")
func TestHandoverLifecycle(t *testing.T){
 dsn:=os.Getenv("EVERHOLD_TEST_DATABASE_URL");if dsn==""{if os.Getenv("CI")!=""{t.Fatal("CI needs database")};t.Skip("test database not configured")}
 ctx,cancel:=context.WithTimeout(context.Background(),30*time.Second);defer cancel()
 p,e:=openPostgres(ctx,dsn,true);if e!=nil{t.Fatal(e)};defer p.Close()
 a,b,c:=strings.Repeat("2",64),strings.Repeat("3",64),strings.Repeat("4",64)
 r,e:=p.CreateConsent(a,b,strings.Repeat("5",32),7);if e!=nil{t.Fatal(e)}
 if _,e=p.ChangeHandover(a,r.ID,"request");!errors.Is(e,ErrMissing){t.Fatal("handover without acceptance")}
 if _,e=p.ChangeConsent(b,r.ID,"accept");e!=nil{t.Fatal(e)}
 if _,e=p.ChangeHandover(b,r.ID,"request");!errors.Is(e,ErrMissing){t.Fatal("recipient initiated owner request")}
 h,e:=p.ChangeHandover(a,r.ID,"request");if e!=nil||h.State!="requested"||h.ChangedAt==nil{t.Fatalf("request: %v",e)}
 if _,e=p.ChangeHandover(a,r.ID,"acknowledge");!errors.Is(e,ErrMissing){t.Fatal("owner acknowledged for recipient")}
 e=p.transaction(a,func(ctx context.Context,tx pgx.Tx)error{_,e:=tx.Exec(ctx,"UPDATE everhold.consent_requests SET handover_state='acknowledged' WHERE id=$1",r.ID);return e})
 var denied *pgconn.PgError;if !errors.As(e,&denied)||denied.Code!="42501"{t.Fatalf("trigger bypass: %v",e)}
 if _,e=p.ChangeHandover(c,r.ID,"acknowledge");!errors.Is(e,ErrMissing){t.Fatal("outsider acknowledged")}
 if rows,e:=p.ListHandovers(c);e!=nil||len(rows)!=0{t.Fatal("outsider saw handovers")}
 h,e=p.ChangeHandover(b,r.ID,"acknowledge");if e!=nil||h.State!="acknowledged"{t.Fatalf("acknowledge: %v",e)}
 if _,e=p.ChangeHandover(a,r.ID,"return");!errors.Is(e,ErrMissing){t.Fatal("owner returned on recipient behalf")}
 h,e=p.ChangeHandover(b,r.ID,"return");if e!=nil||h.State!="returned"{t.Fatalf("return: %v",e)}
 if _,e=p.ChangeHandover(a,r.ID,"request");!errors.Is(e,ErrMissing){t.Fatal("terminal handover revived")}
 r,e=p.CreateConsent(a,b,strings.Repeat("6",32),7);if e!=nil{t.Fatal(e)}
 if _,e=p.ChangeConsent(b,r.ID,"accept");e!=nil{t.Fatal(e)}
 if _,e=p.ChangeHandover(a,r.ID,"request");e!=nil{t.Fatal(e)}
 var wg sync.WaitGroup;wg.Add(2)
 go func(){defer wg.Done();_,_ =p.ChangeHandover(b,r.ID,"acknowledge")}()
 go func(){defer wg.Done();_,e:=p.ChangeConsent(a,r.ID,"revoke");if e!=nil{t.Errorf("revoke: %v",e)}}()
 wg.Wait()
 rows,e:=p.ListHandovers(b);if e!=nil{t.Fatal(e)}
 found:=false;for _,item:=range rows{if item.ConsentID==r.ID{found=true;if item.State!="cancelled"{t.Fatalf("revoked handover state: %s",item.State)}}};if !found{t.Fatal("missing cancelled handover")}
}
