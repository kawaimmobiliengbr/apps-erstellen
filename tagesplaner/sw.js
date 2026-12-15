// Service Worker: App offline verfügbar machen. Erst Netz (für Updates), sonst Cache.
const CACHE = "tagesplan-v3";
const SHELL = ["./", "index.html", "styles.css", "app.js", "holidays.js", "sync.js", "config.js", "vendor/supabase.js", "manifest.webmanifest", "icons/icon-192.png", "fonts/league-spartan-latin-700-normal.woff2", "fonts/league-spartan-latin-800-normal.woff2", "icons/icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
