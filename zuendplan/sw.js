// Offline-Betrieb. An Silvester um 0 Uhr ist das Handynetz oft überlastet, deshalb kommt alles zuerst aus dem Speicher
// und wird im Hintergrund erneuert. Andere Apps unter derselben Adresse haben eigene Speicher, die hier nicht angefasst werden.
const CACHE = "zuendplan-v1", BILDER = "zuendplan-bilder";
const DATEIEN = ["./", "index.html", "styles.css", "katalog.js", "plan.js", "himmel.js", "app.js", "manifest.webmanifest", "fonts/big-shoulders.woff2", "fonts/instrument-sans.woff2", "icons/icon-192.png", "icons/apple-touch-icon.png"];
const fuellen = () => caches.open(CACHE).then(c => Promise.all(DATEIEN.map(f => fetch(f, { cache: "no-cache" }).then(r => r.ok && c.put(new URL(f, self.registration.scope).href, r)))));
self.addEventListener("install", e => e.waitUntil(fuellen().then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("zuendplan-") && k !== CACHE && k !== BILDER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "pruefen") e.waitUntil(caches.open(CACHE).then(c => c.keys()).then(k => k.length < DATEIEN.length && fuellen()).catch(() => {})); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    // Produktbilder: nur die aus dem eigenen Bestand sind gespeichert
    if (e.request.destination === "image") e.respondWith(caches.open(BILDER).then(c => c.match(e.request.url)).then(r => r || fetch(e.request)));
    return;
  }
  const schluessel = url.origin + url.pathname;
  const neu = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(schluessel, k)); } return r; });
  e.respondWith(caches.open(CACHE).then(c => c.match(schluessel)).then(r => { if (r) { neu.catch(() => {}); return r; } return neu; }));
});
