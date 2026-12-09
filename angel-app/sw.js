// Service Worker: App offline verfügbar machen und Push-Mitteilungen anzeigen.
const CACHE = "petri-v5";
const SHELL = [
  "./", "index.html", "styles.css", "app.js", "store.js", "data.js", "config.js",
  "manifest.webmanifest", "vendor/leaflet.js", "vendor/leaflet.css", "vendor/supabase.js",
  "icons/icon-192.png", "icons/icon-512.png",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Eigene Dateien: erst Netz (damit Updates ankommen), sonst Cache.
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request)));
    return;
  }
  // Kartenkacheln: Cache zuerst, damit schon angesehene Gebiete offline gehen.
  if (/tile\.openstreetmap\.org|arcgisonline\.com|openseamap\.org/.test(url.host)) {
    e.respondWith(caches.open("petri-tiles").then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok || r.type === "opaque") c.put(e.request, r.clone());
      return r;
    }));
  }
});
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: "Petri Heil!", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Petri Heil!", {
    body: d.body || "Ein Freund hat etwas gefangen.", icon: "icons/icon-192.png", badge: "icons/icon-192.png",
    tag: d.tag, data: { url: d.url || "./" },
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(cs => {
    const c = cs.find(x => "focus" in x);
    return c ? c.focus() : self.clients.openWindow(e.notification.data.url || "./");
  }));
});
