package vault

import (
 "crypto/rand"
 "encoding/hex"
 "encoding/json"
 "errors"
 "fmt"
 "os"
 "path/filepath"
 "regexp"
 "sync"
 "syscall"
)

var (
 ErrMissing=errors.New("vault not found")
 ErrConflict=errors.New("vault revision conflict")
 ownerPattern=regexp.MustCompile("^[a-f0-9]{64}$")
 revisionPattern=regexp.MustCompile("^[a-f0-9]{32}$")
)
type Record struct {
 Revision string `json:"revision"`
 Envelope Envelope `json:"envelope"`
}
type Store struct{mu sync.Mutex;dir string;lock *os.File}

// OpenStore is intentionally a single-node Linux storage adapter, not a
// distributed database. Exclusive process lock prevents multiple writers.
func OpenStore(dir string)(*Store,error){
 if !filepath.IsAbs(dir){return nil,errors.New("storage path must be absolute")}
 if err:=os.MkdirAll(dir,0700);err!=nil{return nil,err}
 st,err:=os.Lstat(dir);if err!=nil||!st.IsDir()||st.Mode().Perm()!=0700{return nil,errors.New("storage directory must be private (0700)")}
 lock,err:=os.OpenFile(filepath.Join(dir,".lock"),os.O_CREATE|os.O_RDWR|syscall.O_NOFOLLOW,0600);if err!=nil{return nil,err}
 if err=syscall.Flock(int(lock.Fd()),syscall.LOCK_EX|syscall.LOCK_NB);err!=nil{lock.Close();return nil,errors.New("storage is already in use")}
 return &Store{dir:dir,lock:lock},nil
}
func(s *Store)Close()error{s.mu.Lock();defer s.mu.Unlock();if s.lock==nil{return nil};err:=s.lock.Close();s.lock=nil;return err}
func(s *Store)path(owner string)(string,error){if s.lock==nil||!ownerPattern.MatchString(owner){return "",errors.New("invalid store or owner")};return filepath.Join(s.dir,owner+".json"),nil}
func(s *Store)read(path string)(Record,error){
 var r Record
 st,err:=os.Lstat(path);if os.IsNotExist(err){return r,ErrMissing};if err!=nil{return r,err};if !st.Mode().IsRegular()||st.Mode().Perm()!=0600||st.Size()>MaxEnvelope+1024{return r,errors.New("invalid stored file")}
 b,err:=os.ReadFile(path);if err!=nil{return r,err};if err=json.Unmarshal(b,&r);err!=nil||!revisionPattern.MatchString(r.Revision){return r,errors.New("invalid stored record")}
 encoded,err:=json.Marshal(r.Envelope);if err!=nil{return r,err};if _,err=Validate(encoded);err!=nil{return r,err}
 return r,nil
}
func(s *Store)Get(owner string)(Record,error){s.mu.Lock();defer s.mu.Unlock();p,e:=s.path(owner);if e!=nil{return Record{},e};return s.read(p)}
func(s *Store)Put(owner,expected string,envelope Envelope)(Record,error){
 s.mu.Lock();defer s.mu.Unlock();p,e:=s.path(owner);if e!=nil{return Record{},e}
 raw,e:=json.Marshal(envelope);if e!=nil{return Record{},e};if _,e=Validate(raw);e!=nil{return Record{},e}
 current,e:=s.read(p);if errors.Is(e,ErrMissing){if expected!="*"{return Record{},ErrConflict}}else if e!=nil{return Record{},e}else if expected!=current.Revision{return Record{},ErrConflict}
 var id [16]byte;if _,e=rand.Read(id[:]);e!=nil{return Record{},e}
 r:=Record{Revision:hex.EncodeToString(id[:]),Envelope:envelope}
 b,e:=json.Marshal(r);if e!=nil{return Record{},e}
 tmp,e:=os.CreateTemp(s.dir,".pending-*");if e!=nil{return Record{},e};defer os.Remove(tmp.Name())
 if _,e=tmp.Write(b);e!=nil{tmp.Close();return Record{},e};if e=tmp.Sync();e!=nil{tmp.Close();return Record{},e};if e=tmp.Close();e!=nil{return Record{},e}
 if e=os.Rename(tmp.Name(),p);e!=nil{return Record{},e};if e=s.syncDir();e!=nil{return Record{},fmt.Errorf("commit outcome uncertain: %w",e)}
 return r,nil
}
func(s *Store)Delete(owner,expected string)error{s.mu.Lock();defer s.mu.Unlock();p,e:=s.path(owner);if e!=nil{return e};current,e:=s.read(p);if e!=nil{return e};if expected!=current.Revision{return ErrConflict};if e=os.Remove(p);e!=nil{return e};return s.syncDir()}
func(s *Store)syncDir()error{d,e:=os.Open(s.dir);if e!=nil{return e};defer d.Close();return d.Sync()}
