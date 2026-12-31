// Offline-Betrieb. An Silvester um 0 Uhr ist das Handynetz oft überlastet, deshalb kommt alles zuerst aus dem Speicher
// und wird im Hintergrund erneuert. Andere Apps unter derselben Adresse haben eigene Speicher, die hier nicht angefasst werden.
const CACHE = "zuendplan-v11", BILDER = "zuendplan-bilder";
const DATEIEN = ["./", "index.html", "styles.css", "katalog.js", "videos.js", "neu.js", "plan.js", "himmel.js", "app.js", "manifest.webmanifest", "fonts/big-shoulders.woff2", "fonts/instrument-sans.woff2", "icons/icon-192.png", "icons/apple-touch-icon.png"];
// Ohne diese Kopfzeile nimmt der Browser beim Neuladen bis zu 10 Minuten lang seine eigene alte Kopie statt der neuen aus dem Speicher
const frisch = async r => { const h = new Headers(r.headers); h.set("cache-control", "no-cache"); return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: h }); };
// Alles oder nichts: Fehlt eine Datei, bleibt die alte vollständige Version aktiv
async function fuellen() {
  const da = await Promise.all(DATEIEN.map(f => fetch(f, { cache: "no-cache" })));
  if (da.some(r => !r.ok)) throw new Error("unvollständig");
  const c = await caches.open(CACHE); await Promise.all(da.map(async (r, i) => c.put(new URL(DATEIEN[i], self.registration.scope).href, await frisch(r))));
}
// Hat sich eine Datei geändert, bekommt die offene Seite Bescheid und lädt sich in einem ruhigen Moment neu
async function ablegen(schluessel, antwort) {
  const c = await caches.open(CACHE), alt = await c.match(schluessel), kopie = antwort.clone(); await c.put(schluessel, await frisch(antwort));
  if (!alt || !/\.(js|css)$/.test(schluessel)) return;
  const [a, b] = await Promise.all([alt.text(), kopie.text()]);
  if (a !== b) for (const s of await self.clients.matchAll({ type: "window" })) if (s.url.startsWith(self.registration.scope)) s.postMessage("neu");
}
self.addEventListener("install", e => e.waitUntil(fuellen().then(() => self.skipWaiting())));
// Nach einem Versionswechsel zeigt die offene Seite noch die alten Dateien. Die ersten beiden Versionen können sich nicht selbst neu laden, das übernimmt hier der Service Worker.
self.addEventListener("activate", e => e.waitUntil((async () => {
  const alte = (await caches.keys()).filter(k => k.startsWith("zuendplan-") && k !== CACHE && k !== BILDER);
  await Promise.all(alte.map(k => caches.delete(k))); await self.clients.claim();
  if (!alte.length) return;
  const vonHand = alte.some(k => k === "zuendplan-v1" || k === "zuendplan-v2");
  for (const s of await self.clients.matchAll({ type: "window" })) if (s.url.startsWith(self.registration.scope)) { if (vonHand) s.navigate(s.url.split("#")[0]).catch(() => {}); else s.postMessage("neu"); }
})()));
self.addEventListener("message", e => { if (e.data === "los") e.waitUntil(self.skipWaiting()); if (e.data === "pruefen") e.waitUntil(caches.open(CACHE).then(c => c.keys()).then(k => k.length < DATEIEN.length && fuellen()).catch(() => {})); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    // Produktbilder: nur die aus dem eigenen Bestand sind gespeichert
    if (e.request.destination === "image") e.respondWith(caches.open(BILDER).then(c => c.match(e.request.url)).then(r => r || fetch(e.request)));
    return;
  }
  const schluessel = url.origin + url.pathname;
  const neu = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) e.waitUntil(ablegen(schluessel, r.clone())); return r; });
  e.respondWith(caches.open(CACHE).then(c => c.match(schluessel)).then(r => { if (r) { neu.catch(() => {}); return r; } return neu; }));
});
