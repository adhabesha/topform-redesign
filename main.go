package main

import (
	"bytes"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/tls"
	"crypto/subtle"
	"embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"log"
	"mime"
	"net"
	"net/http"
	"net/smtp"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

//go:embed static
var content embed.FS

var _ = loadConfigEnv()

// loadConfigEnv reads KEY=value lines from config.env (or the file named in CONFIG_FILE), so all settings
// live in one file next to the program on any operating system. Real environment variables win.
func loadConfigEnv() bool {
	path := os.Getenv("CONFIG_FILE")
	if path == "" {
		path = "config.env"
	}
	b, err := os.ReadFile(path)
	if err != nil {
		return false
	}
	for _, line := range strings.Split(string(b), "\n") {
		line = strings.TrimSpace(strings.TrimPrefix(line, "\ufeff"))
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		i := strings.Index(line, "=")
		if i <= 0 {
			continue
		}
		k := strings.TrimSpace(line[:i])
		v := strings.Trim(strings.TrimSpace(line[i+1:]), "\"'")
		if k != "" && os.Getenv(k) == "" {
			os.Setenv(k, v)
		}
	}
	return true
}

var (
	dataDir   = env("DATA_DIR", "data")
	upDir     string
	secret    []byte
	adminPass = os.Getenv("ADMIN_PASSWORD")
	maxUpload = int64(envInt("MAX_UPLOAD_MB", 40)) << 20
	cmu       sync.RWMutex
	nameRe    = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$`)

	ghToken  = os.Getenv("GITHUB_TOKEN")
	ghRepo   = os.Getenv("GITHUB_REPO")
	ghBranch = env("GITHUB_BRANCH", "main")
	pmu      sync.Mutex
	pending  = map[string]string{}
	timer    *time.Timer
	syncMsg  = "GitHub sync is off (changes reset when the server restarts)"
)

func env(k, d string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return d
}

func envInt(k string, d int) int {
	if v, err := strconv.Atoi(os.Getenv(k)); err == nil && v > 0 {
		return v
	}
	return d
}

func rnd(n int) string {
	b := make([]byte, n)
	rand.Read(b)
	return hex.EncodeToString(b)
}

// ---------- auth ----------

func sign(exp int64) string {
	m := strconv.FormatInt(exp, 10)
	h := hmac.New(sha256.New, secret)
	h.Write([]byte(m))
	return m + "." + hex.EncodeToString(h.Sum(nil))
}

func valid(tok string) bool {
	p := strings.SplitN(tok, ".", 2)
	if len(p) != 2 {
		return false
	}
	exp, err := strconv.ParseInt(p[0], 10, 64)
	if err != nil || time.Now().Unix() > exp {
		return false
	}
	return hmac.Equal([]byte(tok), []byte(sign(exp)))
}

func authed(r *http.Request) bool {
	c, err := r.Cookie("tf_admin")
	return err == nil && valid(c.Value)
}

func isLocal(r *http.Request) bool {
	if r.Header.Get("X-Forwarded-For") != "" {
		return false
	}
	h, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return false
	}
	ip := net.ParseIP(h)
	return ip != nil && ip.IsLoopback()
}

func guard(h http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if !authed(r) {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		if r.Method != http.MethodGet && r.Header.Get("X-Requested-With") != "tf" {
			http.Error(w, "bad request", http.StatusBadRequest)
			return
		}
		h(w, r)
	}
}

func login(w http.ResponseWriter, r *http.Request) {
	var in struct{ Password string }
	if r.Method != http.MethodPost || json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096)).Decode(&in) != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	want := adminPass
	if want == "" {
		if !isLocal(r) {
			http.Error(w, "Set the ADMIN_PASSWORD environment variable to enable the admin on this server", http.StatusForbidden)
			return
		}
		want = "admin"
	}
	a, b := sha256.Sum256([]byte(in.Password)), sha256.Sum256([]byte(want))
	if subtle.ConstantTimeCompare(a[:], b[:]) != 1 {
		time.Sleep(700 * time.Millisecond)
		http.Error(w, "wrong password", http.StatusUnauthorized)
		return
	}
	exp := time.Now().Add(8 * time.Hour)
	http.SetCookie(w, &http.Cookie{
		Name: "tf_admin", Value: sign(exp.Unix()), Path: "/", HttpOnly: true,
		SameSite: http.SameSiteStrictMode, Expires: exp,
		Secure: r.TLS != nil || r.Header.Get("X-Forwarded-Proto") == "https",
	})
	w.Write([]byte(`{"ok":true}`))
}

func logout(w http.ResponseWriter, r *http.Request) {
	http.SetCookie(w, &http.Cookie{Name: "tf_admin", Value: "", Path: "/", MaxAge: -1, HttpOnly: true})
	w.Write([]byte(`{"ok":true}`))
}

// ---------- content ----------

func contentPath() string { return filepath.Join(dataDir, "content.json") }

// withContent puts the saved site content straight into the page, so the page can draw at once instead of
// waiting for a second request (which left an empty page on screen for a moment).
func withContent(page []byte) []byte {
	cmu.RLock()
	c, err := os.ReadFile(contentPath())
	cmu.RUnlock()
	if err != nil || !json.Valid(c) {
		c = []byte("{}")
	}
	c = bytes.ReplaceAll(c, []byte("<"), []byte("\\u003c"))
	tag := append(append([]byte("<script>window.__SV="), c...), []byte("</script></head>")...)
	return bytes.Replace(page, []byte("</head>"), tag, 1)
}

func getContent(w http.ResponseWriter, r *http.Request) {
	cmu.RLock()
	b, err := os.ReadFile(contentPath())
	cmu.RUnlock()
	if err != nil {
		b = []byte("{}")
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-cache")
	w.Write(b)
}

func putContent(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPut {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	b, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 2<<20))
	if err != nil || !json.Valid(b) {
		http.Error(w, "invalid or too large JSON", http.StatusBadRequest)
		return
	}
	cmu.Lock()
	tmp := contentPath() + ".tmp"
	err = os.WriteFile(tmp, b, 0o644)
	if err == nil {
		err = os.Rename(tmp, contentPath())
	}
	cmu.Unlock()
	if err != nil {
		http.Error(w, "could not save: "+err.Error(), http.StatusInternalServerError)
		return
	}
	queue("put", "data/content.json")
	w.Write([]byte(`{"ok":true}`))
}

// ---------- eShop catalogue (the items shown in the home-13 showrooms) ----------

func eshopPath() string { return filepath.Join(dataDir, "eshop.json") }

func eshop(w http.ResponseWriter, _ *http.Request) {
	cmu.RLock()
	b, err := os.ReadFile(eshopPath())
	cmu.RUnlock()
	if err != nil || !json.Valid(b) {
		b = []byte("{}")
	}
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-cache")
	w.Write(b)
}

func putEshop(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPut {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	b, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 2<<20))
	var shape map[string]map[string][]map[string]any
	if err != nil || json.Unmarshal(b, &shape) != nil {
		http.Error(w, "invalid or too large catalogue", http.StatusBadRequest)
		return
	}
	cmu.Lock()
	tmp := eshopPath() + ".tmp"
	err = os.WriteFile(tmp, b, 0o644)
	if err == nil {
		err = os.Rename(tmp, eshopPath())
	}
	cmu.Unlock()
	if err != nil {
		http.Error(w, "could not save: "+err.Error(), http.StatusInternalServerError)
		return
	}
	queue("put", "data/eshop.json")
	w.Write([]byte(`{"ok":true}`))
}

// ---------- media ----------

// sniff returns the extension for allowed file types based on the file's first bytes.
func sniff(h []byte) string {
	switch {
	case bytes.HasPrefix(h, []byte("\x89PNG\r\n\x1a\n")):
		return ".png"
	case bytes.HasPrefix(h, []byte{0xFF, 0xD8, 0xFF}):
		return ".jpg"
	case bytes.HasPrefix(h, []byte("GIF87a")), bytes.HasPrefix(h, []byte("GIF89a")):
		return ".gif"
	case len(h) >= 12 && bytes.HasPrefix(h, []byte("RIFF")) && bytes.Equal(h[8:12], []byte("WEBP")):
		return ".webp"
	case len(h) >= 12 && bytes.Equal(h[4:8], []byte("ftyp")):
		return ".mp4"
	case bytes.HasPrefix(h, []byte("glTF")):
		return ".glb"
	case bytes.HasPrefix(h, []byte{0x1A, 0x45, 0xDF, 0xA3}):
		return ".webm"
	}
	return ""
}

func upload(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, maxUpload+(1<<20))
	if err := r.ParseMultipartForm(8 << 20); err != nil {
		http.Error(w, "upload invalid or larger than "+strconv.FormatInt(maxUpload>>20, 10)+" MB", http.StatusBadRequest)
		return
	}
	f, _, err := r.FormFile("file")
	if err != nil {
		http.Error(w, "no file", http.StatusBadRequest)
		return
	}
	defer f.Close()
	head := make([]byte, 16)
	n, _ := io.ReadFull(f, head)
	ext := sniff(head[:n])
	if ext == "" {
		http.Error(w, "unsupported file type (use PNG, JPG, GIF, WEBP, MP4, WEBM or GLB)", http.StatusUnsupportedMediaType)
		return
	}
	if _, err := f.Seek(0, io.SeekStart); err != nil {
		http.Error(w, "read error", http.StatusInternalServerError)
		return
	}
	name := fmt.Sprintf("%d-%s%s", time.Now().Unix(), rnd(3), ext)
	dst := filepath.Join(upDir, name)
	out, err := os.Create(dst)
	if err != nil {
		http.Error(w, "could not store file", http.StatusInternalServerError)
		return
	}
	size, err := io.Copy(out, f)
	out.Close()
	if err != nil {
		os.Remove(dst)
		http.Error(w, "could not store file", http.StatusInternalServerError)
		return
	}
	queue("put", "data/uploads/"+name)
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]any{"url": "/uploads/" + name, "name": name, "size": size})
}

func media(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		type item struct {
			Name string `json:"name"`
			URL  string `json:"url"`
			Size int64  `json:"size"`
			Mod  int64  `json:"mod"`
		}
		out := []item{}
		es, _ := os.ReadDir(upDir)
		for _, e := range es {
			if e.IsDir() || !nameRe.MatchString(e.Name()) {
				continue
			}
			info, err := e.Info()
			if err != nil {
				continue
			}
			out = append(out, item{e.Name(), "/uploads/" + e.Name(), info.Size(), info.ModTime().Unix()})
		}
		sort.Slice(out, func(a, b int) bool { return out[a].Mod > out[b].Mod })
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(out)
	case http.MethodDelete:
		n := r.URL.Query().Get("name")
		if !nameRe.MatchString(n) {
			http.Error(w, "bad name", http.StatusBadRequest)
			return
		}
		if err := os.Remove(filepath.Join(upDir, n)); err != nil && !os.IsNotExist(err) {
			http.Error(w, "could not delete", http.StatusInternalServerError)
			return
		}
		queue("del", "data/uploads/"+n)
		w.Write([]byte(`{"ok":true}`))
	default:
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
	}
}

func status(w http.ResponseWriter, r *http.Request) {
	pmu.Lock()
	msg := syncMsg
	pmu.Unlock()
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]any{"github": ghToken != "" && ghRepo != "", "msg": msg})
}

// ---------- GitHub sync (keeps edits after Render restarts/redeploys) ----------

func queue(op, path string) {
	if ghToken == "" || ghRepo == "" {
		return
	}
	pmu.Lock()
	defer pmu.Unlock()
	pending[path] = op
	if timer != nil {
		timer.Stop()
	}
	timer = time.AfterFunc(25*time.Second, flush)
	syncMsg = "changes queued for GitHub"
}

func flush() {
	pmu.Lock()
	batch := pending
	pending = map[string]string{}
	pmu.Unlock()
	var errs []string
	for p, op := range batch {
		var err error
		if op == "del" {
			err = ghDelete(p)
		} else {
			err = ghPut(p)
		}
		if err != nil {
			errs = append(errs, p+": "+err.Error())
			log.Println("github sync:", p, err)
		}
	}
	pmu.Lock()
	if len(errs) > 0 {
		syncMsg = "GitHub sync error: " + strings.Join(errs, "; ")
	} else {
		syncMsg = "synced to GitHub at " + time.Now().Format("15:04:05")
	}
	pmu.Unlock()
}

func short(b []byte) string {
	if len(b) > 160 {
		b = b[:160]
	}
	return string(b)
}

func gh(method, p string, body any) (int, []byte, error) {
	var rd io.Reader
	if body != nil {
		b, err := json.Marshal(body)
		if err != nil {
			return 0, nil, err
		}
		rd = bytes.NewReader(b)
	}
	req, err := http.NewRequest(method, "https://api.github.com/repos/"+ghRepo+"/contents/"+p, rd)
	if err != nil {
		return 0, nil, err
	}
	req.Header.Set("Authorization", "Bearer "+ghToken)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "topform-admin")
	resp, err := (&http.Client{Timeout: 120 * time.Second}).Do(req)
	if err != nil {
		return 0, nil, err
	}
	defer resp.Body.Close()
	b, _ := io.ReadAll(resp.Body)
	return resp.StatusCode, b, nil
}

// ghRaw downloads one file from the repo (raw bytes) through the GitHub contents API.
func ghRaw(p string, timeout time.Duration) ([]byte, error) {
	req, err := http.NewRequest("GET", "https://api.github.com/repos/"+ghRepo+"/contents/"+p+"?ref="+ghBranch, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+ghToken)
	req.Header.Set("Accept", "application/vnd.github.v3.raw")
	req.Header.Set("User-Agent", "topform-admin")
	resp, err := (&http.Client{Timeout: timeout}).Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	b, err := io.ReadAll(io.LimitReader(resp.Body, 120<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d %s", resp.StatusCode, short(b))
	}
	return b, nil
}

// restoreFromGitHub runs at start-up. Render rebuilds the server from its last deploy, so anything saved in
// the admin since then would be gone. GitHub holds the latest copy, so pull it back: content first, then uploads.
func restoreFromGitHub() {
	if ghToken == "" || ghRepo == "" {
		return
	}
	pmu.Lock()
	syncMsg = "GitHub sync is on (" + ghRepo + ")"
	pmu.Unlock()
	b, err := ghRaw("data/content.json", 15*time.Second)
	switch {
	case err != nil:
		log.Println("restore content.json:", err)
	case !json.Valid(b):
		log.Println("restore content.json: not valid JSON, ignored")
	default:
		cmu.Lock()
		cur, _ := os.ReadFile(contentPath())
		if !bytes.Equal(cur, b) {
			tmp := contentPath() + ".tmp"
			if werr := os.WriteFile(tmp, b, 0o644); werr == nil {
				if rerr := os.Rename(tmp, contentPath()); rerr == nil {
					log.Println("restored content.json from GitHub")
				}
			}
		}
		cmu.Unlock()
	}
	if b, err := ghRaw("data/eshop.json", 15*time.Second); err == nil && json.Valid(b) {
		if werr := os.WriteFile(eshopPath(), b, 0o644); werr != nil {
			log.Println("restore eshop.json:", werr)
		}
	}
	go restoreUploads()
}

// restoreUploads downloads any uploaded image or video that is on GitHub but missing on this server.
func restoreUploads() {
	code, b, err := gh("GET", "data/uploads?ref="+ghBranch, nil)
	if err != nil || code != http.StatusOK {
		log.Println("restore uploads: could not list files", code, err)
		return
	}
	var files []struct {
		Name string `json:"name"`
		Type string `json:"type"`
	}
	if uerr := json.Unmarshal(b, &files); uerr != nil {
		log.Println("restore uploads:", uerr)
		return
	}
	n := 0
	for _, f := range files {
		if f.Type != "file" || !nameRe.MatchString(f.Name) {
			continue
		}
		dst := filepath.Join(upDir, f.Name)
		if _, serr := os.Stat(dst); serr == nil {
			continue
		}
		data, derr := ghRaw("data/uploads/"+f.Name, 120*time.Second)
		if derr != nil {
			log.Println("restore upload", f.Name, derr)
			continue
		}
		tmp := dst + ".tmp"
		if os.WriteFile(tmp, data, 0o644) == nil && os.Rename(tmp, dst) == nil {
			n++
		}
	}
	pmu.Lock()
	syncMsg = fmt.Sprintf("restored %d uploaded file(s) from GitHub at %s", n, time.Now().Format("15:04:05"))
	pmu.Unlock()
	log.Println("restored uploads from GitHub:", n)
}

func ghSha(p string) string {
	code, b, err := gh("GET", p+"?ref="+ghBranch, nil)
	if err != nil || code != http.StatusOK {
		return ""
	}
	var o struct {
		Sha string `json:"sha"`
	}
	json.Unmarshal(b, &o)
	return o.Sha
}

func ghPut(p string) error {
	lp := filepath.Join(dataDir, strings.TrimPrefix(p, "data/"))
	data, err := os.ReadFile(lp)
	if err != nil {
		return err
	}
	body := map[string]any{
		"message": "admin: update " + p,
		"content": base64.StdEncoding.EncodeToString(data),
		"branch":  ghBranch,
	}
	if sha := ghSha(p); sha != "" {
		body["sha"] = sha
	}
	code, rb, err := gh("PUT", p, body)
	if err != nil {
		return err
	}
	if code != http.StatusOK && code != http.StatusCreated {
		return fmt.Errorf("HTTP %d %s", code, short(rb))
	}
	return nil
}

func ghDelete(p string) error {
	sha := ghSha(p)
	if sha == "" {
		return nil
	}
	code, rb, err := gh("DELETE", p, map[string]any{"message": "admin: delete " + p, "sha": sha, "branch": ghBranch})
	if err != nil {
		return err
	}
	if code != http.StatusOK {
		return fmt.Errorf("HTTP %d %s", code, short(rb))
	}
	return nil
}

// ---------- contact form ----------

type enquiry struct {
	Name, Mobile, Email, Device, Subject, Description string
}

// ---- email settings: private, kept in data/settings.json (never sent to visitors, never copied to GitHub) ----

type mailCfg struct {
	Enabled  bool   `json:"enabled"`
	Host     string `json:"host"`
	Port     int    `json:"port"`
	Security string `json:"security"` // starttls, ssl or none
	User     string `json:"user"`
	Pass     string `json:"pass,omitempty"`
	PassSet  bool   `json:"passSet"`
	From     string `json:"from"`
	FromName string `json:"fromName"`
	To       string `json:"to"`
}

var smu sync.Mutex

func settingsPath() string { return filepath.Join(dataDir, "settings.json") }

func loadMail() mailCfg {
	smu.Lock()
	defer smu.Unlock()
	var c mailCfg
	if b, err := os.ReadFile(settingsPath()); err == nil {
		json.Unmarshal(b, &c)
	}
	if c.Port == 0 {
		c.Port = 587
	}
	if c.Security == "" {
		c.Security = "starttls"
	}
	return c
}

func mailSettings(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	switch r.Method {
	case http.MethodGet:
		c := loadMail()
		c.PassSet = c.Pass != ""
		c.Pass = ""
		json.NewEncoder(w).Encode(c)
	case http.MethodPut:
		var in mailCfg
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<14)).Decode(&in) != nil {
			http.Error(w, "invalid settings", http.StatusBadRequest)
			return
		}
		if in.Pass == "" {
			in.Pass = loadMail().Pass
		}
		in.PassSet = false
		in.Host = strings.TrimSpace(in.Host)
		in.User = strings.TrimSpace(in.User)
		in.From = strings.TrimSpace(in.From)
		in.To = strings.TrimSpace(in.To)
		if in.Port <= 0 || in.Port > 65535 {
			in.Port = 587
		}
		if in.Security != "ssl" && in.Security != "none" {
			in.Security = "starttls"
		}
		b, err := json.MarshalIndent(in, "", " ")
		if err == nil {
			smu.Lock()
			err = os.WriteFile(settingsPath(), b, 0o600)
			smu.Unlock()
		}
		if err != nil {
			http.Error(w, "could not save: "+err.Error(), http.StatusInternalServerError)
			return
		}
		w.Write([]byte(`{"ok":true}`))
	default:
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
	}
}

func mailTest(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	c := loadMail()
	var in mailCfg
	if json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<14)).Decode(&in) == nil && strings.TrimSpace(in.Host) != "" {
		if in.Pass == "" {
			in.Pass = c.Pass
		}
		if in.Port <= 0 || in.Port > 65535 {
			in.Port = 587
		}
		c = in
	}
	err := sendMail(c, "Topform website: test email", "This is a test message from the Topform admin.\n\nIf you can read this, enquiries from the website will reach this inbox.", "")
	if err != nil {
		json.NewEncoder(w).Encode(map[string]any{"ok": false, "error": err.Error()})
		return
	}
	json.NewEncoder(w).Encode(map[string]any{"ok": true})
}

func cleanHdr(s string) string {
	return strings.TrimSpace(strings.NewReplacer("\r", " ", "\n", " ").Replace(s))
}

func splitAddrs(s string) []string {
	var out []string
	for _, p := range strings.FieldsFunc(s, func(r rune) bool { return r == ',' || r == ';' || r == ' ' || r == '\n' || r == '\r' }) {
		if p = cleanHdr(p); strings.Contains(p, "@") {
			out = append(out, p)
		}
	}
	return out
}

// sendMail sends one plain-text message through the configured SMTP server.
func sendMail(c mailCfg, subject, body, replyTo string) error {
	to := splitAddrs(c.To)
	from := cleanHdr(c.From)
	if c.Host == "" || from == "" || len(to) == 0 {
		return fmt.Errorf("fill in the mail server, the From address and at least one recipient first")
	}
	fromHdr := from
	if name := cleanHdr(c.FromName); name != "" {
		enc := mime.QEncoding.Encode("utf-8", name)
		if enc == name {
			enc = "\"" + strings.ReplaceAll(name, "\"", "") + "\""
		}
		fromHdr = enc + " <" + from + ">"
	}
	var msg bytes.Buffer
	msg.WriteString("From: " + fromHdr + "\r\n")
	msg.WriteString("To: " + strings.Join(to, ", ") + "\r\n")
	if rt := cleanHdr(replyTo); strings.Contains(rt, "@") {
		msg.WriteString("Reply-To: " + rt + "\r\n")
	}
	msg.WriteString("Subject: " + mime.QEncoding.Encode("utf-8", cleanHdr(subject)) + "\r\n")
	msg.WriteString("Date: " + time.Now().Format(time.RFC1123Z) + "\r\n")
	msg.WriteString("MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n")
	msg.WriteString(strings.ReplaceAll(strings.ReplaceAll(body, "\r\n", "\n"), "\n", "\r\n"))

	addr := net.JoinHostPort(c.Host, strconv.Itoa(c.Port))
	dialer := &net.Dialer{Timeout: 15 * time.Second}
	var conn net.Conn
	var err error
	if c.Security == "ssl" {
		conn, err = tls.DialWithDialer(dialer, "tcp", addr, &tls.Config{ServerName: c.Host})
	} else {
		conn, err = dialer.Dial("tcp", addr)
	}
	if err != nil {
		return fmt.Errorf("could not connect to %s: %v", addr, err)
	}
	conn.SetDeadline(time.Now().Add(40 * time.Second))
	cl, err := smtp.NewClient(conn, c.Host)
	if err != nil {
		conn.Close()
		return fmt.Errorf("the mail server did not answer properly: %v", err)
	}
	defer cl.Close()
	if c.Security == "starttls" {
		if ok, _ := cl.Extension("STARTTLS"); !ok {
			return fmt.Errorf("this server does not offer STARTTLS; choose another security option")
		}
		if err := cl.StartTLS(&tls.Config{ServerName: c.Host}); err != nil {
			return fmt.Errorf("could not start a secure connection: %v", err)
		}
	}
	if c.User != "" {
		if err := cl.Auth(smtp.PlainAuth("", c.User, c.Pass, c.Host)); err != nil {
			return fmt.Errorf("login was refused, check the user name and password: %v", err)
		}
	}
	if err := cl.Mail(from); err != nil {
		return fmt.Errorf("the From address was refused: %v", err)
	}
	for _, rcpt := range to {
		if err := cl.Rcpt(rcpt); err != nil {
			return fmt.Errorf("recipient %s was refused: %v", rcpt, err)
		}
	}
	wc, err := cl.Data()
	if err != nil {
		return err
	}
	if _, err := wc.Write(msg.Bytes()); err != nil {
		return err
	}
	if err := wc.Close(); err != nil {
		return err
	}
	return cl.Quit()
}

// ---- enquiry inbox: every enquiry is saved in data/enquiries.jsonl, even when email is off or fails ----

type inboxItem struct {
	ID          string `json:"id"`
	Kind        string `json:"kind,omitempty"`
	Time        string `json:"time,omitempty"`
	Name        string `json:"name,omitempty"`
	Email       string `json:"email,omitempty"`
	Mobile      string `json:"mobile,omitempty"`
	Service     string `json:"service,omitempty"`
	Topic       string `json:"topic,omitempty"`
	Message     string `json:"message,omitempty"`
	IP          string `json:"ip,omitempty"`
	EmailStatus string `json:"emailStatus,omitempty"`
}

var imu sync.Mutex

func inboxPath() string { return filepath.Join(dataDir, "enquiries.jsonl") }

func appendInbox(it inboxItem) {
	b, err := json.Marshal(it)
	if err != nil {
		return
	}
	imu.Lock()
	defer imu.Unlock()
	f, err := os.OpenFile(inboxPath(), os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o600)
	if err != nil {
		log.Println("inbox:", err)
		return
	}
	defer f.Close()
	f.Write(append(b, '\n'))
}

func readInbox(limit int) []inboxItem {
	imu.Lock()
	b, err := os.ReadFile(inboxPath())
	imu.Unlock()
	items := []inboxItem{}
	if err != nil {
		return items
	}
	idx := map[string]int{}
	for _, line := range strings.Split(string(b), "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		var it inboxItem
		if json.Unmarshal([]byte(line), &it) != nil {
			continue
		}
		if it.Kind == "status" {
			if i, ok := idx[it.ID]; ok {
				items[i].EmailStatus = it.EmailStatus
			}
			continue
		}
		idx[it.ID] = len(items)
		items = append(items, it)
	}
	for i, j := 0, len(items)-1; i < j; i, j = i+1, j-1 {
		items[i], items[j] = items[j], items[i]
	}
	if len(items) > limit {
		items = items[:limit]
	}
	return items
}

func inbox(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	json.NewEncoder(w).Encode(readInbox(500))
}

// ---- protection against someone flooding the form: 6 messages per 10 minutes per visitor ----

var (
	rlMu  sync.Mutex
	rlHit = map[string][]time.Time{}
)

func rateOK(ip string) bool {
	rlMu.Lock()
	defer rlMu.Unlock()
	if len(rlHit) > 5000 {
		rlHit = map[string][]time.Time{}
	}
	now := time.Now()
	cut := now.Add(-10 * time.Minute)
	kept := rlHit[ip][:0]
	for _, t := range rlHit[ip] {
		if t.After(cut) {
			kept = append(kept, t)
		}
	}
	if len(kept) >= 6 {
		rlHit[ip] = kept
		return false
	}
	rlHit[ip] = append(kept, now)
	return true
}

func clientIP(r *http.Request) string {
	if f := r.Header.Get("X-Forwarded-For"); f != "" {
		return strings.TrimSpace(strings.Split(f, ",")[0])
	}
	h, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return h
}

func clip(s string, n int) string {
	s = strings.TrimSpace(s)
	if rs := []rune(s); len(rs) > n {
		s = string(rs[:n])
	}
	return s
}

func enquiryBody(it inboxItem) string {
	var b strings.Builder
	b.WriteString("New enquiry from the Topform website\n\n")
	fmt.Fprintf(&b, "Name:     %s\nEmail:    %s\nPhone:    %s\n", it.Name, it.Email, it.Mobile)
	if it.Service != "" {
		fmt.Fprintf(&b, "Service:  %s\n", it.Service)
	}
	if it.Topic != "" {
		fmt.Fprintf(&b, "Topic:    %s\n", it.Topic)
	}
	fmt.Fprintf(&b, "Received: %s (IP %s)\n", it.Time, it.IP)
	if it.Message != "" {
		fmt.Fprintf(&b, "\nMessage:\n%s\n", it.Message)
	}
	b.WriteString("\nYou can reply to this email to answer the customer directly.\n")
	return b.String()
}

func contact(w http.ResponseWriter, r *http.Request) {
	var e enquiry
	if r.Method != http.MethodPost || json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16)).Decode(&e) != nil ||
		strings.TrimSpace(e.Name) == "" || !strings.Contains(e.Email, "@") {
		http.Error(w, "Please enter your name and a valid email.", http.StatusBadRequest)
		return
	}
	ip := clientIP(r)
	if !rateOK(ip) {
		http.Error(w, "Too many messages from your connection. Please try again later or call us.", http.StatusTooManyRequests)
		return
	}
	it := inboxItem{ID: rnd(6), Time: time.Now().Format("2006-01-02 15:04:05"), Name: clip(e.Name, 120), Email: clip(e.Email, 160),
		Mobile: clip(e.Mobile, 60), Service: clip(e.Device, 160), Topic: clip(e.Subject, 200), Message: clip(e.Description, 4000), IP: ip}
	cfg := loadMail()
	it.EmailStatus = "email is off"
	if cfg.Enabled {
		it.EmailStatus = "sending"
	}
	log.Printf("ENQUIRY %s from %s <%s> %s", it.ID, it.Name, it.Email, it.Topic)
	appendInbox(it)
	if cfg.Enabled {
		go func(it inboxItem, cfg mailCfg) {
			topic := it.Topic
			if topic == "" {
				topic = "Contact"
			}
			status := "emailed"
			if err := sendMail(cfg, "New website enquiry: "+topic+" from "+it.Name, enquiryBody(it), it.Email); err != nil {
				status = "email failed: " + err.Error()
				log.Println("enquiry email:", err)
			}
			appendInbox(inboxItem{ID: it.ID, Kind: "status", EmailStatus: status})
		}(it, cfg)
	}
	w.Header().Set("Content-Type", "application/json")
	w.Write([]byte(`{"ok":true}`))
}

// ---------- main ----------

func secure(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Referrer-Policy", "same-origin")
		h.Set("X-Frame-Options", "DENY")
		if strings.HasPrefix(r.URL.Path, "/admin") || strings.HasPrefix(r.URL.Path, "/api/admin") {
			h.Set("X-Robots-Tag", "noindex, nofollow")
			h.Set("Cache-Control", "no-store")
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	upDir = filepath.Join(dataDir, "uploads")
	if err := os.MkdirAll(upDir, 0o755); err != nil {
		log.Fatal(err)
	}
	restoreFromGitHub()
	def := rnd(32)
	if adminPass != "" {
		d := sha256.Sum256([]byte("tf-session:" + adminPass))
		def = hex.EncodeToString(d[:])
	}
	secret = []byte(env("SESSION_SECRET", def))
	mime.AddExtensionType(".mp4", "video/mp4")
	mime.AddExtensionType(".webm", "video/webm")

	site, err := fs.Sub(content, "static")
	if err != nil {
		log.Fatal(err)
	}
	adminPage, err := fs.ReadFile(site, "admin.html")
	if err != nil {
		log.Fatal(err)
	}
	serveAdmin := func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Write(adminPage)
	}
	uploads := http.StripPrefix("/uploads/", http.FileServer(http.Dir(upDir)))

	mux := http.NewServeMux()
	mux.Handle("/", http.FileServer(http.FS(site)))
	// Home 1 = the classic page, Home 2 = the new landing (also served at "/")
	homePage := func(file string) http.HandlerFunc {
		b, err := fs.ReadFile(site, file)
		if err != nil {
			log.Fatal(err)
		}
		return func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			w.Header().Set("Cache-Control", "no-cache")
			w.Write(withContent(b))
		}
	}
	mux.HandleFunc("/home-1", homePage("home-1.html"))
	mux.HandleFunc("/home-2", homePage("home-2.html"))
	mux.HandleFunc("/home-9", homePage("home-9.html"))
	mux.HandleFunc("/home-11", homePage("home-11.html"))
	mux.HandleFunc("/home-12", homePage("home-12.html"))
	mux.HandleFunc("/home-13", homePage("home-13.html"))
	mux.HandleFunc("/home-3", homePage("home-3.html"))
	mux.HandleFunc("/home-4", homePage("home-4.html"))
	mux.HandleFunc("/home-5", homePage("home-5.html"))
	mux.HandleFunc("/home-6", homePage("home-6.html"))
	mux.HandleFunc("/home-7", homePage("home-7.html"))
	mux.HandleFunc("/home-8", homePage("home-8.html"))
	// services list (like the reference page) and one page per service
	mux.HandleFunc("/services", homePage("services.html"))
	mux.HandleFunc("/contact", homePage("contact.html"))
	home := env("HOME_PAGE", "home-9.html")
	if _, herr := fs.Stat(site, home); herr != nil {
		home = "home-9.html"
	}
	mux.HandleFunc("/{$}", homePage(home))
	mux.HandleFunc("/api/admin/settings", guard(mailSettings))
	mux.HandleFunc("/api/admin/settings/test", guard(mailTest))
	mux.HandleFunc("/api/admin/enquiries", guard(inbox))
	servicePage := homePage("service.html")
	mux.HandleFunc("/services/", func(w http.ResponseWriter, r *http.Request) {
		if strings.Trim(r.URL.Path, "/") == "services" {
			http.Redirect(w, r, "/services", http.StatusMovedPermanently)
			return
		}
		servicePage(w, r)
	})
	mux.HandleFunc("/admin", serveAdmin)
	mux.HandleFunc("/admin/", serveAdmin)
	mux.HandleFunc("/uploads/", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "public, max-age=604800")
		uploads.ServeHTTP(w, r)
	})
	mux.HandleFunc("/api/content", getContent)
	mux.HandleFunc("/api/eshop", eshop)
	mux.HandleFunc("/api/admin/eshop", guard(putEshop))
	mux.HandleFunc("/eshop", homePage("eshop-admin.html"))
	mux.HandleFunc("/api/contact", contact)
	mux.HandleFunc("/healthz", func(w http.ResponseWriter, _ *http.Request) { w.Write([]byte("ok")) })
	mux.HandleFunc("/api/admin/login", login)
	mux.HandleFunc("/api/admin/logout", logout)
	mux.HandleFunc("/api/admin/me", guard(func(w http.ResponseWriter, r *http.Request) { w.Write([]byte(`{"ok":true}`)) }))
	mux.HandleFunc("/api/admin/status", guard(status))
	mux.HandleFunc("/api/admin/content", guard(putContent))
	mux.HandleFunc("/api/admin/upload", guard(upload))
	mux.HandleFunc("/api/admin/media", guard(media))

	port := env("PORT", "8080")
	if adminPass == "" {
		log.Println("ADMIN_PASSWORD is not set: the admin only works on localhost (password: admin)")
	}
	log.Println("Topform site on :" + port)
	log.Fatal(http.ListenAndServe(":"+port, secure(mux)))
}
