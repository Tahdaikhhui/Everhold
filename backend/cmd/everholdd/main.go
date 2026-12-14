package main

import(
 "context"
 "errors"
 "log"
 "net/http"
 "os"
 "os/signal"
 "syscall"
 "time"

 "github.com/Tahdaikhhui/Everhold/backend/internal/api"
 "github.com/Tahdaikhhui/Everhold/backend/internal/auth"
 "github.com/Tahdaikhhui/Everhold/backend/internal/vault"
)
func main(){
 cfg:=auth.Config{Endpoint:os.Getenv("EVERHOLD_INTROSPECTION_URL"),Issuer:os.Getenv("EVERHOLD_ISSUER"),Audience:os.Getenv("EVERHOLD_AUDIENCE"),ClientID:os.Getenv("EVERHOLD_INTROSPECTION_CLIENT_ID"),ClientSecret:os.Getenv("EVERHOLD_INTROSPECTION_CLIENT_SECRET")}
 verifier,e:=auth.New(cfg);if e!=nil{log.Fatal("Identity provider configuration is required")}
 var store vault.Repository
 switch os.Getenv("EVERHOLD_STORAGE"){
 case "postgres":
  ctx,cancel:=context.WithTimeout(context.Background(),10*time.Second)
  db,err:=vault.OpenPostgres(ctx,os.Getenv("EVERHOLD_DATABASE_URL"));cancel();if err!=nil{log.Fatal("PostgreSQL storage could not be opened; check TLS, runtime role and migration")};defer db.Close();store=db
 case "file":
  local,err:=vault.OpenStore(os.Getenv("EVERHOLD_DATA_DIR"));if err!=nil{log.Fatal("Private storage could not be opened")};defer local.Close();store=local
 default: log.Fatal("Explicit EVERHOLD_STORAGE=postgres or file is required")
 }
 // Loopback only; an independently configured TLS reverse proxy is mandatory.
 server:=&http.Server{Addr:"127.0.0.1:8081",Handler:api.New(store,verifier),ReadHeaderTimeout:5*time.Second,ReadTimeout:20*time.Second,WriteTimeout:30*time.Second,IdleTimeout:45*time.Second,MaxHeaderBytes:16*1024}
 ctx,stop:=signal.NotifyContext(context.Background(),syscall.SIGINT,syscall.SIGTERM);defer stop()
 go func(){<-ctx.Done();shutdown,cancel:=context.WithTimeout(context.Background(),10*time.Second);defer cancel();_ = server.Shutdown(shutdown)}()
 log.Print("Everhold encrypted vault candidate listening on loopback :8081")
 if e=server.ListenAndServe();!errors.Is(e,http.ErrServerClosed){log.Fatal("HTTP service stopped unexpectedly")}
}
