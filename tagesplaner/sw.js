// Service Worker: App offline verfügbar machen und Erinnerungen (Push) anzeigen. Erst Netz (für Updates), sonst Cache.
const CACHE = "tagesplan-v9";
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
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: "Tagesplan", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Tagesplan", {
    body: d.body || "", icon: "icons/icon-192.png", badge: "icons/icon-192.png",
    tag: d.tag, data: { url: d.url || "./" },
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => "focus" in x);
    if (c) { c.postMessage({ goto: new URL(url).searchParams.get("d") }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
