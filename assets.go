package main

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"io/fs"
	"mime"
	"net/http"
	"path"
	"strings"
	"sync"
	"time"
)

// The site's own files are served compressed and with a fingerprint, so a returning
// visitor downloads only what has changed since the last deploy.

type asset struct {
	data, gz []byte
	tag      string
}

var assetCache sync.Map

// Pictures and video are already compressed; squeezing them again only costs time.
var squeeze = map[string]bool{".html": true, ".js": true, ".css": true, ".json": true, ".svg": true, ".bin": true, ".glb": true, ".txt": true}

func pack(b []byte) []byte {
	var z bytes.Buffer
	w, _ := gzip.NewWriterLevel(&z, gzip.DefaultCompression)
	w.Write(b)
	w.Close()
	if z.Len() >= len(b) {
		return nil
	}
	return z.Bytes()
}

func gzipOK(r *http.Request) bool {
	return strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") && r.Header.Get("Range") == ""
}

// send writes a page, compressed when the browser accepts it.
func send(w http.ResponseWriter, r *http.Request, b []byte) {
	w.Header().Set("Vary", "Accept-Encoding")
	if gzipOK(r) {
		if z := pack(b); z != nil {
			w.Header().Set("Content-Encoding", "gzip")
			w.Write(z)
			return
		}
	}
	w.Write(b)
}

func assets(site fs.FS) http.Handler {
	plain := http.FileServer(http.FS(site))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		name := strings.TrimPrefix(path.Clean("/"+r.URL.Path), "/")
		ext := strings.ToLower(path.Ext(name))
		// pages and folders keep the standard behaviour
		if (r.Method != http.MethodGet && r.Method != http.MethodHead) || ext == "" || ext == ".html" || strings.HasSuffix(r.URL.Path, "/") {
			plain.ServeHTTP(w, r)
			return
		}
		v, ok := assetCache.Load(name)
		if !ok {
			b, err := fs.ReadFile(site, name)
			if err != nil {
				plain.ServeHTTP(w, r)
				return
			}
			sum := sha256.Sum256(b)
			a := &asset{data: b, tag: hex.EncodeToString(sum[:8])}
			if squeeze[ext] {
				a.gz = pack(b)
			}
			v, _ = assetCache.LoadOrStore(name, a)
		}
		a := v.(*asset)
		h := w.Header()
		h.Set("Cache-Control", "no-cache")
		if t := mime.TypeByExtension(ext); t != "" {
			h.Set("Content-Type", t)
		} else if ext == ".webp" {
			h.Set("Content-Type", "image/webp")
		}
		body, tag := a.data, a.tag
		if a.gz != nil {
			h.Set("Vary", "Accept-Encoding")
			if gzipOK(r) {
				body, tag = a.gz, tag+"-gz"
				h.Set("Content-Encoding", "gzip")
				if h.Get("Content-Type") == "" {
					h.Set("Content-Type", "application/octet-stream")
				}
			}
		}
		h.Set("ETag", `"`+tag+`"`)
		http.ServeContent(w, r, name, time.Time{}, bytes.NewReader(body))
	})
}
