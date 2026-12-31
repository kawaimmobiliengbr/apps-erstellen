"use strict";
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SCHLUESSEL = "zuendplan-v1";
window.VIDEOS = window.VIDEOS || new Map(); window.NEU = window.NEU || { stand: "", artikel: [] }; // falls noch eine ältere index.html aus dem Speicher kommt
const KAT = new Map(KATALOG.map(p => [p.id, p]));
const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

// ---------- Daten ----------
const LEER = () => ({ v: 1, bestand: [], plaene: [], aktiv: null, haken: {}, eigene: [], live: null, tab: "bestand", ton: true, ansage: true });
let S = laden();
function laden() {
  try { const d = JSON.parse(localStorage.getItem(SCHLUESSEL)); if (d && Array.isArray(d.bestand)) return Object.assign(LEER(), d); } catch (_) {}
  return LEER();
}
// Klappt das Speichern nicht, bleibt oben ein Warnbalken stehen, bis es wieder geht
function sichern() {
  let ok = true;
  try { localStorage.setItem(SCHLUESSEL, JSON.stringify(S)); } catch (_) { ok = false; }
  $("#speicher").hidden = ok; return ok;
}
const artikelMap = () => new Map(S.bestand.map(p => [p.id, p]));
const artikel = id => S.bestand.find(p => p.id === id);
const plan = () => S.plaene.find(p => p.id === S.aktiv) || S.plaene[0] || null;
const ausgleichen = pl => ZP.ausgleichen(pl, artikelMap());
const zeiten = pl => ZP.zeitplan(pl, artikelMap());

// Änderung mit Rückgängig
function aendern(fn, text) {
  const vorher = JSON.stringify(S); fn(); sichern(); zeichnen();
  if (text) hinweis(text, "Rückgängig", () => { const tab = S.tab, live = S.live; S = JSON.parse(vorher); S.tab = tab; S.live = live; sichern(); zeichnen(); if (blattNeu) blattNeu(); });
}
let hinweisUhr;
function hinweis(text, knopf, fn) {
  const h = $("#hinweis"); h.innerHTML = `<span>${esc(text)}</span>` + (knopf ? `<button type="button">${esc(knopf)}</button>` : "");
  // liegt über offenen Dialogen, deshalb dort hinein hängen
  const offen = $$("dialog[open]").pop(); (offen || document.body).append(h);
  h.hidden = false; clearTimeout(hinweisUhr); hinweisUhr = setTimeout(() => { h.hidden = true; }, knopf ? 5000 : 3200);
  if (knopf) $("button", h).onclick = () => { h.hidden = true; fn(); };
}
function hinweisRetten() { const h = $("#hinweis"); if (h && h.parentElement !== document.body) document.body.append(h); }

// ---------- Formate ----------
const PUNKT = "&nbsp;· "; // Trennpunkt bleibt beim Umbruch am Zeilenende
const mmss = s => (s < 0 ? "-" : "") + Math.floor(Math.abs(s) / 60) + ":" + String(Math.floor(Math.abs(s) % 60)).padStart(2, "0");
const uhrzeit = (d, sek = true) => d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: sek ? "2-digit" : undefined });
const nf = (n, st = 0) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: st });
const mehr = (n, eins, viele) => `${nf(n)} ${n === 1 ? eins : viele}`;
const farbe = p => `--f:var(--${ZP.planTyp(p) === "rakete" && p.typ === "sortiment" ? "sortiment" : p.typ})`;
const stk = p => ({ rakete: ["Rakete", "Raketen"], singleshot: ["Schuss", "Schuss"], boeller: ["Böller", "Böller"] }[ZP.planTyp(p)] || ["Stück", "Stück"]);

// Ohne Produktbild springt das Vorschaubild des Videos ein, auch wenn der Händler sein Bild nicht (mehr) liefert
const videoBild = p => (videoVon(p) ? `https://i.ytimg.com/vi/${videoVon(p)}/mqdefault.jpg` : "");
const bildVon = p => p.foto || p.bild || videoBild(p);
const imgHtml = p => (bildVon(p) ? `<img src="${esc(bildVon(p))}" class="${p.foto || !p.bild ? "foto" : ""}" ${!p.foto && p.bild && videoVon(p) ? `data-ersatz="${esc(videoBild(p))}" ` : ""}alt="" loading="lazy" referrerpolicy="no-referrer">` : "");
const bildHtml = (p, gross) => `<span class="bild ${gross ? "gross" : ""}" style="${farbe(p)}">${icon(p.typ)}${imgHtml(p)}</span>`;
// Bild nicht erreichbar: das gezeichnete Symbol darunter bleibt sichtbar
document.addEventListener("error", e => { if (e.target.tagName === "IMG" && e.target.closest(".bild, .vorschau")) { const i = e.target, n = i.dataset.ersatz; if (n) { delete i.dataset.ersatz; i.classList.add("foto"); i.src = n; } else i.remove(); } }, true);
const wuchtHtml = p => { const w = ZP.wucht(p); return `<span class="wucht" role="img" aria-label="Wucht ${w} von 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= w ? "an" : ""}"></i>`).join("")}</span>`; };
function metaText(p) {
  const w = ZP.werte(p), t = [];
  if (p.marke) t.push(esc(p.marke));
  if (p.typ === "sortiment") { if (p.teile > 1) t.push(p.teile + " Teile"); if (p.raketen) t.push(mehr(p.raketen, "Rakete", "Raketen") + " dabei"); }
  else {
    if (p.teile > 1) t.push(p.teile + " Stück");
    if ((p.typ === "batterie" || p.typ === "verbund") && p.schuss) t.push(p.schuss + "&nbsp;Schuss");
    if (!ZP.istPool(p)) t.push((w.geschaetzt.dauer ? "≈&nbsp;" : "") + w.dauer + "&nbsp;s");
    if (p.kaliber) t.push(nf(p.kaliber, 1) + " mm");
  }
  return t.join(PUNKT);
}

// ---------- Silvester ----------
function start0(pl) {
  const [h, m] = (pl && pl.start || "00:00").split(":").map(Number), j = new Date();
  const frueh = j.getMonth() === 0 && j.getDate() === 1 && j.getHours() < 6, jahr = frueh ? j.getFullYear() : j.getFullYear() + 1;
  return h >= 12 ? new Date(jahr - 1, 11, 31, h, m) : new Date(jahr, 0, 1, h, m);
}
function bisText() {
  const s = Math.round((start0(null) - Date.now()) / 1000);
  if (s <= 0) return "Frohes neues Jahr!";
  const t = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
  return t ? `Noch ${mehr(t, "Tag", "Tage")}, ${h} Std.` : h ? `Noch ${h} Std. ${m} Min.` : `Noch ${mmss(s)} Min.`;
}

// ---------- Gerüst ----------
let himmel = null;
function zeichnen() {
  if (himmel) { himmel.weg(); himmel = null; }
  $$("#tabs button").forEach(b => (b.dataset.tab === S.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
  const m = $("#inhalt");
  ({ bestand: zeigeBestand, plan: zeigePlan, zuenden: zeigeZuenden, check: zeigeCheck }[S.tab] || zeigeBestand)(m);
  $("#bis").textContent = bisText();
}
function tab(t) { $("#hinweis").hidden = true; S.tab = t; sichern(); zeichnen(); scrollTo(0, 0); }

// ---------- Bestand ----------
function zeigeBestand(m) {
  const n = neueArtikel().map(id => KAT.get(id).name), neues = n.length ? `<div class="tipp"><span><b>${mehr(n.length, "neuer Artikel", "neue Artikel")} für dich:</b> ${esc(n.slice(0, 4).join(", "))}${n.length > 4 ? ` und ${n.length - 4} weitere` : ""}</span><div class="reihe"><button class="k haupt" data-a="neue">Ansehen und übernehmen</button><button class="k" data-a="neue-weg">Nicht jetzt</button></div></div>` : "", oben = planTipp();
  if (!S.bestand.length) {
    m.innerHTML = `<div class="titelzeile"><div><h1>Bestand</h1></div></div>${oben}${neues}
      <div class="leer"><h2>Was hast du dieses Jahr da?</h2>
      <p>Such deine Batterien, Raketen, Böller und Bombenrohre in der Liste mit ${KATALOG.length} Artikeln. Schusszahl, Brenndauer und Bild kommen automatisch mit. Was fehlt, trägst du selbst ein.</p>
      <div class="reihe"><button class="k haupt" data-a="katalog">${icon("suche")}Artikel suchen</button><button class="k" data-a="eigener">Selbst eintragen</button></div>
      <button class="textknopf" data-a="beispiel">Erst mal mit einem Beispiel ausprobieren</button></div>`;
    return;
  }
  const schuss = S.bestand.reduce((n, p) => n + (p.typ === "batterie" || p.typ === "verbund" || p.typ === "singleshot" ? ZP.werte(p).schuss * (p.teile || 1) * p.menge : 0), 0);
  let h = `<div class="titelzeile"><div><h1>Bestand</h1><p class="leise">${mehr(S.bestand.length, "Artikel", "Artikel")}, rund ${nf(schuss)} Schuss</p></div>
    <div class="reihe"><button class="k haupt" data-a="katalog">${icon("suche")}Artikel suchen</button><button class="k" data-a="eigener">Selbst eintragen</button></div></div>`;
  const pl = plan(), drin = pl ? ZP.verplant(pl) : new Map();
  h += oben + neues;
  if (!pl) h += `<div class="tipp"><span>Alles eingetragen? Dann lass dir daraus einen Zündplan vorschlagen.</span><button class="k haupt" data-a="neuer-plan">Zündplan erstellen</button></div>`;
  for (const typ of Object.keys(ZP.TYPEN)) {
    const l = S.bestand.filter(p => p.typ === typ); if (!l.length) continue;
    h += `<section class="gruppe" style="--f:var(--${typ})"><h2>${icon(typ)}${ZP.TYPEN[typ].mehrzahl} <small>${l.reduce((n, p) => n + p.menge, 0)}</small></h2><div class="karten">` +
      l.map(p => `<div class="artikel"><button class="bild" style="${farbe(p)}" data-a="infos" data-id="${esc(p.id)}" tabindex="-1" aria-hidden="true">${icon(p.typ)}${imgHtml(p)}</button>
        <div class="mitte"><button class="info" data-a="infos" data-id="${esc(p.id)}"><span class="name">${esc(p.name)}</span><span class="meta">${metaText(p)} ${wuchtHtml(p)}${pl && ZP.planTyp(p) !== "sortiment" && p.typ !== "sonstiges" && !drin.get(p.id) ? `<br>nicht im Plan` : ""}</span></button>
          <a class="zumvideo" href="${esc(videoUrl(p))}" target="_blank" rel="noopener noreferrer" aria-label="${videoVon(p) ? "Video ansehen" : "Video suchen"}: ${esc(p.name)}">${icon("play")}${videoVon(p) ? "Video ansehen" : "Video suchen"}</a></div>
        ${zaehlerHtml(p)}</div>`).join("") + `</div></section>`;
  }
  m.innerHTML = h;
}
const zaehlerHtml = p => `<span class="zaehler"><button data-a="weniger" data-id="${esc(p.id)}" aria-label="${esc(p.name)}: eins weniger">−</button><b>${p.menge}</b><button data-a="mehr" data-id="${esc(p.id)}" aria-label="${esc(p.name)}: eins mehr">+</button></span>`;

function menge(id, n) {
  const p = artikel(id);
  if (!p) { if (n > 0 && KAT.has(id)) { S.bestand.push(Object.assign({}, KAT.get(id), { menge: n })); sichern(); bilderMerken(); zeichnen(); } return; }
  if (p.menge + n <= 0) { const name = p.name; aendern(() => entfernen(id), `${name} entfernt`); }
  else { p.menge = Math.min(999, p.menge + n); $("#hinweis").hidden = true; sichern(); zeichnen(); }
}
function entfernen(id) { S.bestand = S.bestand.filter(p => p.id !== id); S.plaene.forEach(pl => { ZP.herausnehmen(pl, e => e.artikel === id); ausgleichen(pl); }); }

const BEISPIEL = [["weco-hot-rock", 2], ["albert-sharknado", 1], ["weco-heavy-metal-reloaded", 1], ["weco-rowdy", 1], ["argento-akira", 1], ["argento-bluetenstaub", 1], ["albert-cobra-cannon-single-shots-30-mm", 2], ["weco-cabaret", 1], ["albert-knallbert", 1], ["weco-hornito", 2], ["albert-over-the-top", 1]];

// ---------- Dialoge ----------
let blattNeu = null, ungespeichert = false;
function blatt(html, sel = "#blatt") {
  const d = $(sel); hinweisRetten(); if (sel === "#blatt") ungespeichert = false; d.innerHTML = html;
  if (!d.open) d.showModal();
  else { // nur neu gezeichnet: Fokus und „Rückgängig“ im Dialog behalten
    if (document.activeElement === document.body) d.focus();
    const h = $("#hinweis"); if (!h.hidden) d.append(h);
  }
  return d;
}
function zu(sel = "#blatt") { const d = $(sel); hinweisRetten(); if (d.open) d.close(); d.innerHTML = ""; if (sel === "#blatt") { blattNeu = null; ungespeichert = false; } }
function schliessen(d) {
  if (d.id === "blatt" && ungespeichert) frage("Eingaben verwerfen?", "Der Artikel ist noch nicht gespeichert.", "Verwerfen", () => zu(), true);
  else zu("#" + d.id);
}
$$("dialog").forEach(d => {
  d.addEventListener("close", () => { hinweisRetten(); if (d.id === "blatt") blattNeu = null; });
  d.addEventListener("cancel", e => { if (e.target === d) { e.preventDefault(); schliessen(d); } });
  // Schließt nur, wenn schon das Drücken daneben war. Sonst wäre beim Markieren von Text das Formular weg.
  const daneben = e => { const r = d.getBoundingClientRect(); return e.target === d && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right); };
  let unten = false; d.addEventListener("pointerdown", e => { unten = daneben(e); });
  d.addEventListener("click", e => { if (unten && daneben(e)) schliessen(d); unten = false; });
});
const kopf = (t, zurueck) => `<div class="blattkopf">${zurueck ? `<button class="rund" id="zurueck" style="margin-left:-10px" aria-label="Zurück">${icon("zurueck")}</button>` : ""}<h2>${t}</h2><button class="rund zu" data-a="zu" aria-label="Schließen">×</button></div>`;
// eigene Rückfrage statt Browser-Fenster
function frage(titel, text, ja, fn, gefahr) {
  blatt(`${kopf(esc(titel))}<div class="blattinhalt"><p>${text}</p><div class="reihe" style="margin-top:18px"><button class="k" data-a="zu">Abbrechen</button><button class="k ${gefahr ? "weg" : "haupt"}" id="ja">${esc(ja)}</button></div></div>`, "#frage");
  $("#ja").onclick = () => { zu("#frage"); fn(); };
}
function eingabe(titel, wert, ja, fn) {
  blatt(`${kopf(esc(titel))}<form class="blattinhalt"><input type="text" id="wert" maxlength="40" value="${esc(wert)}" aria-label="${esc(titel)}"><div class="reihe" style="margin-top:14px"><button type="button" class="k" data-a="zu">Abbrechen</button><button class="k haupt">${esc(ja)}</button></div></form>`, "#frage");
  const i = $("#wert"); i.focus(); i.select();
  $("#frage form").onsubmit = e => { e.preventDefault(); const v = i.value.trim(); if (!v) return; zu("#frage"); fn(v); };
}

// ---------- Katalog ----------
const glatt = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/ae/g, "a").replace(/oe/g, "o").replace(/ue/g, "u").replace(/[^a-z0-9]+/g, " ").trim();
const INDEX = KATALOG.map(p => ({ p, name: glatt(p.name), eng: glatt(p.name).replace(/ /g, ""), alles: glatt([p.name, p.marke, p.haendler, ZP.TYPEN[p.typ].name, ZP.TYPEN[p.typ].mehrzahl].join(" ")) }));
const teile3 = s => { const m = new Set(), t = " " + s + " "; for (let i = 0; i < t.length - 2; i++) m.add(t.slice(i, i + 3)); return m; };
const QUELLEN = ["Thomas Philipps", "Argento", "Albert", "Funke", "SRPyro", "Riakeo", "Aldi", "Lidl", "Kaufland", "Edeka", "WECO", "Comet", "Nico"];
let suche = { q: "", typ: "", quelle: "", max: 60 };
function finden() {
  const q = glatt(suche.q), worte = q.split(" ").filter(Boolean), eng = q.replace(/ /g, "");
  const basis = INDEX.filter(x => (!suche.typ || x.p.typ === suche.typ) && (!suche.quelle || x.p.marke === suche.quelle || x.p.haendler.includes(suche.quelle)));
  if (!q) return { l: basis.map(x => x.p), aehnlich: false };
  let l = basis.filter(x => worte.every(w => x.alles.includes(w)) || (eng.length > 3 && x.eng.includes(eng)));
  l.sort((a, b) => (b.name === q) - (a.name === q) || b.name.startsWith(worte[0]) - a.name.startsWith(worte[0]) || b.name.includes(worte[0]) - a.name.includes(worte[0]));
  if (l.length) return { l: l.map(x => x.p), aehnlich: false };
  const t = teile3(q); // verhört oder vertippt: ähnlich geschriebene Namen anbieten
  l = basis.map(x => { const u = teile3(x.name); let g = 0; t.forEach(k => { if (u.has(k)) g++; }); return [x.p, g / (t.size + u.size - g)]; }).filter(x => x[1] > 0.22).sort((a, b) => b[1] - a[1]).slice(0, 6);
  return { l: l.map(x => x[0]), aehnlich: true };
}
function zeigeKatalog(wieder) {
  if (wieder !== true) suche = { q: "", typ: "", quelle: "", max: 60 };
  blatt(`${kopf("Artikel suchen")}
    <div style="padding:0 18px 10px;flex:none;display:grid;gap:9px">
      <label class="suchfeld">${icon("suche")}<input type="search" id="q" value="${esc(suche.q)}" placeholder="Name, z. B. Sharknado" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Artikel suchen"></label>
      <div class="chips" id="quellen">${QUELLEN.map(x => `<button class="chip ${suche.quelle === x ? "an" : ""}" data-quelle="${x}">${x}</button>`).join("")}</div>
      <select id="typfilter" aria-label="Art"><option value="">Alle Arten</option>${Object.entries(ZP.TYPEN).map(([k, t]) => `<option value="${k}" ${suche.typ === k ? "selected" : ""}>${t.mehrzahl}</option>`).join("")}</select>
    </div>
    <div class="blattinhalt" id="treffer"></div>
    <div class="blattfuss"><button class="k haupt breit" data-a="zu" id="kat-fertig">Fertig</button></div>`);
  const liste = () => {
    const { l, aehnlich } = finden(), z = l.slice(0, suche.max), q = suche.q.trim();
    $("#treffer").innerHTML = (aehnlich ? `<p class="leise klein" style="margin-bottom:8px">${l.length ? "Nicht genau gefunden. Meintest du:" : "Nichts gefunden."}</p>` : `<p class="leise klein" style="margin-bottom:8px">${mehr(l.length, "Artikel", "Artikel")}</p>`) +
      `<div class="karten" style="grid-template-columns:minmax(0,1fr)">` + z.map(k => { const p = artikel(k.id); return `<div class="artikel">${bildHtml(k)}<button class="info" data-a="infos" data-id="${esc(k.id)}"><span class="name">${esc(k.name)}</span><span class="meta">${metaText(k)}${k.haendler ? `<br>${esc(k.haendler)}${k.preis ? ", ca. " + k.preis.toLocaleString("de-DE", { minimumFractionDigits: 2 }) + "&nbsp;€" : ""}` : ""}</span></button>${p ? zaehlerHtml(p) : `<button class="k" data-a="mehr" data-id="${esc(k.id)}" aria-label="${esc(k.name)} hinzufügen">+</button>`}</div>`; }).join("") + `</div>` +
      (l.length > z.length ? `<button class="k breit" style="margin-top:10px" id="weitere">Weitere anzeigen</button>` : "") +
      (q || l.length < 4 ? `<div class="tipp" style="margin-top:14px"><span>${q ? `„${esc(q)}“ ist nicht dabei?` : "Nicht dabei?"}</span><button class="k" data-a="eigener" data-name="${esc(q)}">Selbst eintragen</button></div>` : "");
    const w = $("#weitere"); if (w) w.onclick = () => { suche.max += 80; liste(); };
    const n = S.bestand.reduce((s, p) => s + p.menge, 0); $("#kat-fertig").textContent = n ? `Fertig (${n} im Bestand)` : "Fertig";
  };
  blattNeu = liste;
  $("#q").oninput = e => { suche.q = e.target.value; suche.max = 60; liste(); $("#treffer").scrollTop = 0; };
  $("#typfilter").onchange = e => { suche.typ = e.target.value; suche.max = 60; liste(); };
  $("#quellen").onclick = e => { const b = e.target.closest("[data-quelle]"); if (!b) return; suche.quelle = suche.quelle === b.dataset.quelle ? "" : b.dataset.quelle; $$("#quellen .chip").forEach(c => c.classList.toggle("an", c.dataset.quelle === suche.quelle)); suche.max = 60; liste(); $("#treffer").scrollTop = 0; };
  liste(); if (wieder === true) $("#treffer").scrollTop = suche.y || 0;
  else if (matchMedia("(pointer:fine)").matches) $("#q").focus();
}

// ---------- Artikelseite ----------
function videoId(t) {
  const m = /^(?:https?:\/\/)?(?:[\w-]+\.)*(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|(?:shorts|embed|live|v)\/))([\w-]{11})(?![\w-])/i.exec(t.trim());
  return m ? m[1] : "";
}
const videoVon = p => p.link || VIDEOS.get(p.id) || "";
const ganz = t => t.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/g, ""); // beim Kürzen halbierte Emojis
const videoSuche = p => "https://www.youtube.com/results?search_query=" + encodeURIComponent(ganz([p.marke, p.name, "Feuerwerk"].filter(Boolean).join(" ")));
const videoUrl = p => (videoVon(p) ? "https://www.youtube.com/watch?v=" + videoVon(p) : videoSuche(p));
function zeigeInfos(id, zurueck) {
  const hat = artikel(id), p = hat || KAT.get(id); if (!p) return;
  const w = ZP.werte(p), g = w.geschaetzt, pool = ZP.istPool(p), sort = p.typ === "sortiment", pl = plan(), v = videoVon(p);
  const wert = (z, einheit, wort, ca) => (z ? `<div><b>${ca ? "≈&nbsp;" : ""}${nf(z, 1)}${einheit}</b><span>${wort}</span></div>` : "");
  const zeile = (t, h) => (h ? `<div><dt>${t}</dt><dd>${h}</dd></div>` : "");
  const drin = hat && pl ? zeiten(pl).zeilen.filter(r => r.e.artikel === id) : [];
  const farben = [...(p.farben || "")].filter(k => FARBEN[k]).map(k => `<span><i style="--c:${FARBEN[k][1]}"></i>${FARBEN[k][0]}</span>`).join("");
  const schaetzt = !sort && ((g.dauer && !pool) || (g.schuss && !pool && p.typ !== "fontaene") || (g.kaliber && p.typ !== "boeller" && p.typ !== "fontaene") || (g.hoehe && p.typ !== "boeller") || g.nem);
  blatt(`${kopf(esc(p.name), !!zurueck)}<div class="blattinhalt">
    <div class="held" style="${farbe(p)}">${bildHtml(p, true)}</div>
    <p class="leise" style="margin-top:12px">${[ZP.TYPEN[p.typ].name, p.marke && "von " + esc(p.marke)].filter(Boolean).join(" ")} ${wuchtHtml(p)}</p>
    <div class="werte">${sort ? "" : (["batterie", "verbund", "roemisch"].includes(p.typ) ? wert(w.schuss, "", "Schuss", g.schuss) : "") + (pool ? "" : wert(w.dauer, "&nbsp;s", "Brenndauer", g.dauer)) + (["boeller", "fontaene", "sonstiges"].includes(p.typ) || (p.typ === "rakete" && g.kaliber) ? "" : wert(w.kaliber, "&nbsp;mm", "Kaliber", g.kaliber)) + (p.typ === "boeller" ? "" : wert(w.hoehe, "&nbsp;m", "Höhe", g.hoehe))}${p.teile > 1 ? wert(p.teile, "", sort ? "Teile" : "Stück pro Packung") : ""}${p.raketen ? wert(p.raketen, "", "Raketen dabei") : ""}</div>
    <a class="video" href="${esc(videoUrl(p))}" target="_blank" rel="noopener noreferrer"><span class="vorschau">${v ? `<img src="https://i.ytimg.com/vi/${esc(v)}/mqdefault.jpg" alt="" referrerpolicy="no-referrer">` : ""}${icon("play")}</span><span style="min-width:0"><b>${v ? "Video ansehen" : "Video suchen"}</b><span class="leise klein">${v ? "Öffnet YouTube" : "Hier ist noch keins hinterlegt. Öffnet die Suche auf YouTube."}</span></span></a>
    ${v ? `<p class="klein" style="margin:0 2px"><a style="display:inline-block;padding:11px 0" href="${esc(videoSuche(p))}" target="_blank" rel="noopener noreferrer">Mehr Videos zu ${esc(p.name)} suchen</a></p>` : ""}
    <dl class="angaben">${zeile("Farben", farben && `<span class="punkte">${farben}</span>`)}${zeile("Explosivstoff (NEM)", sort && g.nem ? "" : `${g.nem ? "≈&nbsp;" : ""}${nf(w.nem * w.teile)}&nbsp;g pro Packung`)}${zeile("Preis", p.preis && `ca. ${p.preis.toLocaleString("de-DE", { minimumFractionDigits: 2 })}&nbsp;€`)}${zeile("Gibt es bei", esc(p.haendler))}
      ${zeile("Im Zündplan", drin.map(r => `Nr.&nbsp;${r.nr} bei ${mmss(r.start)}`).join("<br>") || (hat && pl ? "noch nicht" : ""))}${zeile("Notiz", esc(p.notiz))}</dl>
    ${schaetzt ? `<p class="leise klein" style="margin-top:10px">Werte mit ≈ sind geschätzt. Die genauen stehen auf dem Etikett.</p>` : ""}
    </div><div class="blattfuss">${hat ? `<div class="infofuss"><button class="k" id="i-bearb">Bearbeiten</button><span class="leise klein wort">Im Bestand</span>${zaehlerHtml(hat)}</div>` : `<button class="k haupt breit" data-a="mehr" data-id="${esc(id)}">In den Bestand</button>`}</div>`);
  blattNeu = () => { const y = $("#blatt .blattinhalt").scrollTop; if (!artikel(id) && !KAT.has(id)) return zurueck ? zurueck() : zu(); zeigeInfos(id, zurueck); $("#blatt .blattinhalt").scrollTop = y; };
  if (zurueck) $("#zurueck").onclick = zurueck;
  const b = $("#i-bearb"); if (b) b.onclick = () => zeigeArtikel(id, "", () => zeigeInfos(id, zurueck));
}

// Neue Artikel aus neu.js anbieten
const neueArtikel = () => (NEU.stand && S.neuGesehen !== NEU.stand ? [...new Set(NEU.artikel)].filter(id => KAT.has(id) && !artikel(id)) : []);
function zeigeNeue() {
  const l = neueArtikel().map(id => KAT.get(id)), zahl = new Map(l.map(p => [p.id, (NEU.mengen || {})[p.id] || 1])); if (!l.length) return;
  blatt(`${kopf("Neu für deinen Bestand")}<div class="blattinhalt"><p class="leise" style="margin-bottom:12px">Stell ein, wie viele Packungen du hast. Was du nicht hast, stellst du auf 0.</p><div class="karten">${l.map(p => `<div class="artikel">${bildHtml(p)}<span class="info"><span class="name">${esc(p.name)}</span><span class="meta">${metaText(p)}</span></span>${stufe(p.id, zahl.get(p.id), "")}</div>`).join("")}</div></div>
    <div class="blattfuss"><button class="k haupt breit" id="n-rein">In den Bestand</button></div>`);
  stufen(Object.fromEntries(l.map(p => [p.id, [0, 999, 1]])), (id, n) => zahl.set(id, n), id => zahl.get(id));
  $("#n-rein").onclick = () => { zu(); aendern(() => { l.forEach(p => { if (zahl.get(p.id)) S.bestand.push(Object.assign({}, p, { menge: zahl.get(p.id) })); }); S.neuGesehen = NEU.stand; }, l.some(p => zahl.get(p.id)) ? "Übernommen" : "Nichts übernommen"); bilderMerken(); };
}
// Fertigen Zündplan aus neu.js anbieten. Fehlende Artikel kommen in den Bestand, vorhandene Mengen werden nur erhöht.
const neuerPlan = () => (NEU.plan && S.planGesehen !== NEU.plan.stand ? NEU.plan : null);
const planTipp = () => { const n = neuerPlan(); return n ? `<div class="tipp"><span><b>Dein ${esc(n.name)} ist fertig.</b> Schau ihn dir an und übernimm ihn als Zündplan.</span><div class="reihe"><button class="k haupt" data-a="neuer-fertigplan">Plan ansehen</button><button class="k" data-a="fertigplan-weg">Nicht jetzt</button></div></div>` : ""; };
function planBauen(n, personen) {
  const schlicht = t => t.toLowerCase().replace(/[^a-z0-9äöüß]/g, ""), best = S.bestand.map(p => Object.assign({}, p)), neu = [], mehrVon = [], zahl = new Map();
  const ablauf = n.ablauf.map(([name, ...g]) => [name, g.map(x => x.split(" + ").filter(id => KAT.has(id)))]);
  ablauf.forEach(a => a[1].flat().forEach(id => zahl.set(id, (zahl.get(id) || 0) + 1)));
  const ist = new Map();
  for (const [id, z] of zahl) {
    const k = KAT.get(id);
    // auch selbst eingetragene Artikel mit gleichem Namen zählen, damit nichts doppelt im Bestand steht
    let p = best.find(x => x.id === id) || best.find(x => x.eigen && !ZP.istPool(x) && [k.name, k.marke + k.name].some(y => schlicht(y) === schlicht(x.name)));
    const menge = Math.ceil(z / (p || k).teile || 1);
    if (!p) { p = Object.assign({}, k, { menge }); best.push(p); neu.push(p); }
    else if (ZP.vorrat(p) < z) { p.menge = menge; mehrVon.push(p); }
    ist.set(id, p.id);
  }
  const pl = { personen, pause: n.pause, lunte: n.lunte, eintraege: ablauf.flatMap(([phase, gruppen]) => gruppen.flatMap(g => g.map((id, i) => Object.assign({ id: ZP.neueId(), artikel: ist.get(id), anzahl: 1, phase }, i && personen > 1 ? { mit: true } : {})))) };
  const m = new Map(best.map(p => [p.id, p])); ZP.ausgleichen(pl, m);
  return { best, neu, mehrVon, pl, m, z: ZP.zeitplan(pl, m) };
}
function zeigeNeuenPlan(personen) {
  const n = NEU.plan; if (!n) return;
  const b = [1, 2].map(x => planBauen(n, x)), wahl = personen || n.personen, v = b[wahl - 1], namen = l => esc(l.map(p => p.name).join(", "));
  blatt(`${kopf(esc(n.name))}<div class="blattinhalt"><p class="leise">${mehr(v.pl.eintraege.length, "Zündung", "Zündungen")}, Beginn 0:00 Uhr. Umstellen kannst du nach dem Übernehmen alles.</p>
    <div class="feld"><span>Wie viele Personen zünden?</span><div class="wahl" id="np-pers">${b.map((x, i) => `<button type="button" data-n="${i + 1}" class="${wahl === i + 1 ? "an" : ""}" aria-pressed="${wahl === i + 1}">${i ? "Zu zweit" : "Allein"}, ${Math.round(x.z.dauer / 60)} Min.</button>`).join("")}</div></div>
    <p class="leise klein">${wahl > 1 ? "Ihr zündet meist zwei Artikel gleichzeitig, jeder einen. Das nächste Paar kommt erst, wenn das letzte fertig ist." : "Allein zündest du alles nacheinander, deshalb dauert es länger."}</p>
    ${ZP.gliedern(v.pl).map(a => `<h3 class="phase">${esc(a.name)}</h3><ul class="planvorschau">${a.gruppen.map(g => `<li><b>${mmss(v.z.zeilen.find(r => r.e === g[0]).start)}</b><span>${g.map(e => esc(v.m.get(e.artikel).name)).join(" + ")}</span></li>`).join("")}</ul>`).join("")}
    ${v.neu.length ? `<p class="leise klein" style="margin-top:14px"><b>Kommt neu in den Bestand:</b> ${namen(v.neu)}</p>` : ""}${v.mehrVon.length ? `<p class="leise klein" style="margin-top:8px"><b>Anzahl wird erhöht:</b> ${esc(v.mehrVon.map(p => `${p.name} auf ${p.menge}`).join(", "))}</p>` : ""}
    </div><div class="blattfuss"><button class="k haupt breit" id="np-rein">Plan übernehmen</button></div>`);
  $("#np-pers").onclick = e => { const x = e.target.closest("[data-n]"); if (!x) return; const y = $("#blatt .blattinhalt").scrollTop; zeigeNeuenPlan(+x.dataset.n); $("#blatt .blattinhalt").scrollTop = y; };
  $("#np-rein").onclick = () => { zu(); S.tab = "plan"; aendern(() => { S.bestand = v.best; anlegen(v.pl, n.name); S.planGesehen = n.stand; }, "Plan übernommen"); bilderMerken(); scrollTo(0, 0); };
}
// Angaben, die in der Liste später dazugekommen sind, auch bei schon eingetragenen Artikeln nachtragen
function auffrischen() {
  for (const p of S.bestand) { const k = KAT.get(p.id); if (!k) continue; p.bild = k.bild; if (!p.geaendert) for (const n of ["schuss", "dauer", "kaliber", "hoehe", "nem", "preis", "haendler", "farben"]) if (p[n] === null || p[n] === undefined || p[n] === "") p[n] = k[n]; }
  if (NEU.stand && !neueArtikel().length) S.neuGesehen = NEU.stand;
}

// ---------- Artikel bearbeiten ----------
const GRENZEN = { schuss: [1, 9999], dauer: [1, 900], kaliber: [1, 200], hoehe: [0.5, 400], nem: [0.01, 50000] };
const FARBEN = { r: ["Rot", "#ff5248"], g: ["Grün", "#46e280"], b: ["Blau", "#5696ff"], o: ["Gold", "#ffc44a"], w: ["Weiß", "#f0f3ff"], v: ["Lila", "#d66eff"], k: ["Knistern", "conic-gradient(#fff,#888,#fff,#888,#fff)"] };
function zeigeArtikel(id, vorname, danach) {
  const neu = !id, p = neu ? { id: "eigen-" + Date.now().toString(36), name: vorname || "", marke: "", typ: "batterie", menge: 1, teile: 1, farben: "", eigen: true } : JSON.parse(JSON.stringify(artikel(id)));
  if (!p.name && !neu) return;
  const feld = (n, t, o = {}) => `<label class="feld" data-f="${n}"><span>${t}</span><input type="text" name="${n}" ${o.art ? "" : `inputmode="decimal" autocomplete="off" maxlength="8"`} value="${esc(String(p[n] ?? "").replace(".", o.art ? "." : ","))}" placeholder="" ${o.mehr || ""}></label>`;
  blatt(`${kopf(neu ? "Selbst eintragen" : "Artikel bearbeiten", !!danach)}<form class="blattinhalt" id="af" novalidate>
    <div class="kopfbild"><span id="vorschau"></span><div style="display:grid;gap:7px;min-width:0"><label class="k" style="position:relative;overflow:hidden">Eigenes Foto<input type="file" accept="image/*" id="foto" style="position:absolute;inset:0;opacity:0;font-size:0" aria-label="Eigenes Foto auswählen"></label><button type="button" class="k weg" id="fotoweg">Foto entfernen</button></div></div>
    ${feld("name", "Name", { art: "text", mehr: 'maxlength="80" autocomplete="off"' })}
    <label class="feld"><span>Art</span><select name="typ">${Object.entries(ZP.TYPEN).map(([k, t]) => `<option value="${k}" ${p.typ === k ? "selected" : ""}>${t.name}</option>`).join("")}</select></label>
    <div class="zwei">${feld("menge", "Wie viele Packungen?")}${feld("teile", "Stück pro Packung")}
    ${feld("raketen", "Raketen pro Packung")}${feld("schuss", "Schuss pro Stück")}${feld("dauer", "Brenndauer (Sekunden)")}${feld("kaliber", "Kaliber (mm)")}${feld("hoehe", "Höhe (Meter)")}${feld("nem", "NEM pro Packung (g)")}</div>
    <p class="leise klein" id="schaetz" style="margin-top:9px"></p>
    <a class="k breit" id="netz" target="_blank" rel="noopener noreferrer" style="margin-top:10px">Daten im Netz suchen</a>
    <div class="feld"><span>Farben</span><div class="farbwahl" id="farben">${Object.entries(FARBEN).map(([k, f]) => `<button type="button" data-farbe="${k}" class="${(p.farben || "").includes(k) ? "an" : ""}" aria-pressed="${(p.farben || "").includes(k)}"><i style="--c:${f[1]}"></i>${f[0]}</button>`).join("")}</div></div>
    <div class="feld"><span>Wucht (bestimmt den Platz im Vorschlag)</span><div class="wahl" id="wucht">${["Auto", 1, 2, 3, 4, 5].map((x, i) => `<button type="button" data-w="${i}" class="${(p.wucht || 0) === i ? "an" : ""}">${x}</button>`).join("")}</div></div>
    <label class="feld" data-f="link"><span>YouTube-Video (Link)</span><input type="text" name="link" inputmode="url" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="200" value="${p.link ? "https://youtu.be/" + esc(p.link) : ""}" placeholder="${VIDEOS.has(id) ? "Leer lassen für das Video aus der Liste" : "https://youtu.be/…"}"></label>
    ${feld("marke", "Hersteller", { art: "text", mehr: 'maxlength="40" autocomplete="off"' })}
    <label class="feld"><span>Notiz</span><textarea name="notiz" maxlength="400" placeholder="z. B. Brett drunter, zweite Lunte an der Seite">${esc(p.notiz || "")}</textarea></label>
    ${neu ? "" : `<button type="button" class="k weg breit" style="margin-top:16px" id="loeschen">Aus dem Bestand löschen</button>`}
  </form><div class="blattfuss"><button class="k haupt breit" id="fertig">${neu ? "In den Bestand" : "Speichern"}</button></div>`);
  const f = $("#af");
  const lesen = () => {
    const zahl = n => { const v = parseFloat(String(f[n].value).replace(",", ".")); return isFinite(v) && v > 0 ? v : null; };
    p.name = f.name.value.trim(); p.marke = f.marke.value.trim(); p.typ = f.typ.value; p.link = videoId(f.link.value); if (!p.link) delete p.link; p.notiz = f.notiz.value.trim();
    p.menge = ZP.clamp(Math.round(zahl("menge") || 1), 1, 999); p.teile = ZP.clamp(Math.round(zahl("teile") || 1), 1, 5000);
    p.raketen = p.typ === "sortiment" ? Math.min(500, Math.round(zahl("raketen") || 0)) : 0;
    for (const [n, [a, z]] of Object.entries(GRENZEN)) { const v = zahl(n); p[n] = v === null ? null : ZP.clamp(n === "schuss" || n === "dauer" ? Math.round(v) : v, a, z); }
  };
  const frisch = () => {
    lesen(); const w = ZP.werte(p), g = w.geschaetzt, pool = ZP.istPool(p);
    const sicht = { raketen: p.typ === "sortiment", schuss: ["batterie", "verbund", "roemisch"].includes(p.typ), dauer: p.typ !== "sortiment" && p.typ !== "boeller", kaliber: ["batterie", "verbund", "rakete", "singleshot", "roemisch"].includes(p.typ), hoehe: p.typ !== "boeller" && p.typ !== "sortiment" };
    for (const n in sicht) $(`[data-f=${n}]`, f).hidden = !sicht[n];
    for (const n of ["schuss", "dauer", "kaliber", "hoehe"]) f[n].placeholder = "≈ " + nf(w[n], 1); f.nem.placeholder = "≈ " + nf(w.nem * w.teile);
    $("#schaetz").textContent = Object.keys(g).some(n => g[n] && (sicht[n] ?? n === "nem")) ? `Leere Felder schätzt die App (≈). ${!pool && g.dauer && p.typ !== "sortiment" ? "Die Brenndauer steht meist auf dem Etikett und macht den Plan genauer." : ""}` : "";
    $("#vorschau").innerHTML = bildHtml(p, true); $("#fotoweg").hidden = !p.foto;
    $("#netz").href = "https://www.google.com/search?q=" + encodeURIComponent([p.marke, p.name, "Feuerwerk Brenndauer Schuss"].filter(Boolean).join(" ")); $("#netz").hidden = !p.name;
  };
  f.oninput = () => { ungespeichert = true; frisch(); }; f.onsubmit = e => { e.preventDefault(); fertig(); };
  $("#farben").onclick = e => { const b = e.target.closest("[data-farbe]"); if (!b) return; ungespeichert = true; const k = b.dataset.farbe, an = !(p.farben || "").includes(k); p.farben = an ? (p.farben || "") + k : p.farben.replace(k, ""); b.classList.toggle("an", an); b.setAttribute("aria-pressed", an); };
  $("#wucht").onclick = e => { const b = e.target.closest("[data-w]"); if (!b) return; ungespeichert = true; p.wucht = Number(b.dataset.w) || 0; $$("#wucht button").forEach(x => x.classList.toggle("an", x === b)); };
  $("#foto").onchange = async e => { const d = e.target.files[0]; e.target.value = ""; if (!d) return; try { p.foto = await verkleinern(d); ungespeichert = true; frisch(); } catch (_) { hinweis("Das Bild lässt sich nicht öffnen."); } };
  $("#fotoweg").onclick = () => { delete p.foto; ungespeichert = true; frisch(); };
  const fertig = () => {
    lesen(); if (f.link.value.trim() && !p.link) { hinweis("Das ist kein Link zu einem YouTube-Video."); f.link.focus(); return; }
    if (!p.name) { hinweis("Bitte noch einen Namen eintragen."); f.name.focus(); return; }
    if (neu) S.bestand.push(p); else { p.geaendert = true; const i = S.bestand.findIndex(x => x.id === id); S.bestand[i] = p; }
    let ohneFoto = false; if (!sichern() && p.foto) { delete p.foto; ohneFoto = sichern(); }
    zu(); bilderMerken(); zeichnen(); if (danach) danach();
    if (ohneFoto) hinweis("Gespeichert, aber ohne das Foto. Der Speicher ist voll."); else if (neu && $("#speicher").hidden) hinweis(`${p.name} ist im Bestand`);
  };
  $("#fertig").onclick = fertig;
  if (danach) $("#zurueck").onclick = () => (ungespeichert ? frage("Änderungen verwerfen?", "Sie sind noch nicht gespeichert.", "Verwerfen", danach, true) : danach());
  const l = $("#loeschen"); if (l) l.onclick = () => { zu(); aendern(() => entfernen(id), `${p.name} entfernt`); };
  frisch(); if (neu && !vorname && matchMedia("(pointer:fine)").matches) f.name.focus();
}
async function verkleinern(datei) {
  const url = URL.createObjectURL(datei);
  try { const i = new Image(); i.src = url; await i.decode(); const k = Math.min(1, 420 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.72); }
  finally { URL.revokeObjectURL(url); }
}
// Bilder aus dem Bestand für den Betrieb ohne Netz ablegen
async function bilderMerken() {
  if (!("caches" in window) || !navigator.onLine) return;
  try { const c = await caches.open("zuendplan-bilder"), da = new Set((await c.keys()).map(r => r.url)), soll = new Set(S.bestand.filter(p => !p.foto && bildVon(p)).map(p => new URL(bildVon(p)).href));
    for (const u of soll) if (!da.has(u)) await fetch(u, { mode: "no-cors", referrerPolicy: "no-referrer" }).then(r => c.put(u, r)).catch(() => {});
    for (const u of da) if (!soll.has(u)) await c.delete(u);
  } catch (_) {}
}

// ---------- Plan ----------
function zeigePlan(m) {
  const pl = plan();
  if (!pl) {
    m.innerHTML = `<div class="titelzeile"><h1>Zündplan</h1></div>${planTipp()}<div class="leer"><h2>${S.bestand.length ? "Wie soll dein Feuerwerk werden?" : "Erst der Bestand, dann der Plan"}</h2>
      <p>${S.bestand.length ? "Die App schlägt dir eine Reihenfolge mit Zeiten vor. Danach kannst du alles umstellen. Oder du fängst mit einem leeren Plan an." : "Trag zuerst ein, was du an Feuerwerk hast. Daraus entsteht dann der Zündplan."}</p>
      <div class="reihe">${S.bestand.length ? `<button class="k haupt" data-a="neuer-plan">Vorschlag machen lassen</button><button class="k" data-a="leerer-plan">Selbst zusammenstellen</button>` : `<button class="k haupt" data-a="katalog">Artikel suchen</button>`}</div></div>`;
    return;
  }
  const z = zeiten(pl), drin = ZP.verplant(pl), t0 = start0(pl);
  const zuviel = [...drin].filter(([id, n]) => artikel(id) && n > ZP.vorrat(artikel(id)));
  const zeile = r => {
    const eng = r.eng ? `<br><span class="rot">Zu knapp: dafür braucht ihr eine Person mehr</span>` : "";
    return `<li class="punkt ${r.mit ? "mit" : ""}" style="${farbe(r.p)}" data-e="${r.e.id}"><button class="griff" data-a="griff" aria-label="${esc(r.p.name)} verschieben (Pfeiltasten hoch und runter)">${icon("griff")}</button>
      <span class="zeit">${mmss(r.start)}<small>Nr. ${r.nr}</small></span>${bildHtml(r.p)}
      <button class="info" data-a="eintrag" data-id="${r.e.id}"><span class="name">${r.pool ? r.e.anzahl + "× " : ""}${esc(r.p.name)}</span><span class="meta">${ZP.TYPEN[ZP.planTyp(r.p)].name}${PUNKT}${ZP.werte(r.p).geschaetzt.dauer && !r.e.dauer && !r.pool ? "≈ " : ""}${r.dauer}&nbsp;s${r.mit ? PUNKT + (r.start > r.blockStart ? `${r.start - r.blockStart}&nbsp;s nach Nr.&nbsp;${r.chef}` : "gleichzeitig") : ""}${pl.personen > 1 ? PUNKT + "Person&nbsp;" + (r.wer + 1) : ""} ${wuchtHtml(r.p)}${eng}</span></button></li>`;
  };
  const zeilen = new Map(z.zeilen.map(r => [r.e.id, r]));
  const liste = ZP.gliedern(pl).map((a, i) => `<section class="abschnitt" data-ab="${i}">${a.name ? `<h3 class="phase">${esc(a.name)}</h3>` : ""}<ol class="ablauf">${a.gruppen.flat().map(e => (zeilen.has(e.id) ? zeile(zeilen.get(e.id)) : "")).join("")}</ol>${a.gruppen.length ? "" : `<div class="leerplatz"><span>Leer. Zieh hier etwas hinein.</span><button class="textknopf" data-a="ab-weg" data-ab="${i}" aria-label="Abschnitt ${esc(a.name)} entfernen">Entfernen</button></div>`}</section>`).join("");
  const rest = S.bestand.map(p => [p, ZP.vorrat(p) - (drin.get(p.id) || 0)]).filter(x => x[1] > 0);
  m.innerHTML = `<div class="titelzeile"><div><h1>Zündplan</h1><p class="leise">${esc(pl.name)}</p></div><div class="reihe"><button class="k haupt" data-a="neuer-plan">Neuer Plan</button><button class="k" data-a="planmenue">Plan verwalten</button></div></div>${planTipp()}
    ${S.plaene.length > 1 ? `<div class="chips" style="margin-bottom:13px">${S.plaene.map(x => `<button class="chip ${x.id === pl.id ? "an" : ""}" data-a="planwahl" data-id="${x.id}">${esc(x.name)}</button>`).join("")}</div>` : ""}
    <div class="plangitter"><div class="seite">
      <div class="himmel"><canvas id="himmel" role="img" aria-label="Die ganze Show als Langzeitbelichtung"></canvas><div class="was" id="was"></div>
        ${z.zeilen.length ? `<div class="abspielen"><button data-a="tempo" id="tempo" aria-label="Tempo ändern">Tempo 4×</button><button data-a="abspielen" id="abspielen">${icon("play")}<span>Vorschau</span></button></div>` : ""}</div>
      <div class="kennzahlen"><div><span class="zahl">${mmss(z.dauer)}</span>Minuten</div><div><span class="zahl">${z.zeilen.length}</span>Zündungen</div><div><span class="zahl">${esc(uhrzeit(t0, false))}</span>Beginn</div><div><span class="zahl">${pl.personen}</span>${pl.personen === 1 ? "Person" : "Personen"}</div></div>
      <div class="reihe"><button class="k" data-a="planopt">Beginn, Personen, Pausen</button><button class="k" data-a="drucken">Drucken</button></div>
      ${zuviel.length ? `<div class="warnung">Mehr eingeplant, als du hast: ${zuviel.map(([id, n]) => `${esc(artikel(id).name)} (${n} statt ${ZP.vorrat(artikel(id))})`).join(", ")}</div>` : ""}
      ${z.eng ? `<div class="warnung">An ${mehr(z.eng, "Stelle", "Stellen")} liegt zu wenig Zeit zwischen zwei Zündungen. Eine Person braucht dafür mindestens ${ZP.WECHSEL} Sekunden.</div>` : ""}
    </div><div>
      ${z.zeilen.length ? `<p class="leise klein ziehtipp">Am Griff ziehst du einen Artikel an eine andere Stelle. Lässt du ihn mitten auf einem anderen los, zünden beide gleichzeitig.</p>` + liste : `<div class="leer"><h2>Noch leer</h2><p>Tipp unten bei einem Artikel auf +, dann kommt er ans Ende des Plans. Mit den Griffen links ziehst du alles in die richtige Reihenfolge.</p></div>`}
      ${rest.length ? `<h3 class="phase" style="color:var(--text);margin-top:28px">Noch nicht im Plan</h3><div class="karten" style="grid-template-columns:minmax(0,1fr)">${rest.map(([p, n]) => `<div class="artikel">${bildHtml(p)}<span class="info"><span class="name">${esc(p.name)}</span><span class="meta">${n} übrig${p.typ === "sortiment" && !p.raketen ? ", am besten vorher oder nachher zünden" : ""}</span></span><button class="k" data-a="dazu" data-id="${esc(p.id)}" aria-label="${esc(p.name)} in den Plan">+</button></div>`).join("")}</div>` : z.zeilen.length ? `<p class="leise klein" style="margin:18px 2px">Dein ganzer Bestand ist eingeplant.</p>` : ""}
    </div></div>`;
  himmel = new Himmel($("#himmel"), t => {
    const w = $("#was"); if (!w) return; const an = t === null ? [] : z.zeilen.filter(r => t >= r.start && t < r.ende);
    const txt = t === null ? "" : `${mmss(t)}  ${an.map(r => (r.pool ? r.e.anzahl + "× " : "") + r.p.name).join(" + ") || "Pause"}`; if (w.textContent !== txt) w.textContent = txt;
    const ids = an.map(r => r.e.id).join(); if (m.dataset.an !== ids) { m.dataset.an = ids; $$(".punkt", m).forEach(li => li.classList.toggle("jetzt", ids.includes(li.dataset.e))); }
    const b = $("#abspielen"); if (b && b.dataset.l !== String(himmel && himmel.laeuft)) { b.dataset.l = String(himmel && himmel.laeuft); b.innerHTML = himmel && himmel.laeuft ? icon("pause") + "<span>Pause</span>" : icon("play") + "<span>Vorschau</span>"; }
  });
  m.dataset.an = ""; himmel.tempo = tempo; const tb = $("#tempo"); if (tb) tb.textContent = "Tempo " + tempo + "×";
  himmel.setzen(z.zeilen, z.dauer);
  $("#himmel").onclick = e => { if (!z.dauer) return; const r = e.target.getBoundingClientRect(); himmel.springen(((e.clientX - r.left - 12) / (r.width - 24)) * z.dauer); };
}
let tempo = 4;

function neuerPlanName(basis) { let n = basis, i = 2; while (S.plaene.some(p => p.name === n)) n = basis + " " + i++; return n; }
function anlegen(teil, name) {
  const pl = Object.assign({ id: "p" + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name: neuerPlanName(name), start: "00:00", pause: 3, lunte: 5, personen: 1, eintraege: [] }, teil);
  S.plaene.push(pl); S.aktiv = pl.id; return pl;
}
let wunsch = { stil: "finale", personen: 1, maxMin: 0 };
function zeigeVorschlag() {
  if (!S.bestand.length) { hinweis("Trag zuerst deinen Bestand ein."); tab("bestand"); return; }
  blatt(`${kopf("Neuer Zündplan")}<div class="blattinhalt">${NEU.plan ? `<button class="k breit" data-a="neuer-fertigplan" style="margin-bottom:14px">Fertiger Plan: ${esc(NEU.plan.name)}</button>` : ""}<div id="vw"></div></div><div class="blattfuss"><div class="reihe"><button class="k" data-a="leerer-plan">Leer anfangen</button><button class="k haupt" id="los">Plan erstellen</button></div></div>`);
  const neu = () => {
    const m = artikelMap(), l = Object.fromEntries(Object.keys(ZP.STILE).map(s => [s, ZP.zeitplan(ZP.vorschlag(S.bestand, Object.assign({}, wunsch, { stil: s })), m)]));
    $("#vw").innerHTML = `<div class="feld"><span>Wie viele Personen zünden?</span><div class="wahl" id="pers">${[1, 2, 3].map(n => `<button type="button" data-n="${n}" class="${wunsch.personen === n ? "an" : ""}">${n}</button>`).join("")}</div></div>
      <div class="feld"><span>Wie lang darf es höchstens werden?</span><div class="wahl" id="lang">${[[0, "Egal"], [3, "3 Min."], [5, "5 Min."], [8, "8 Min."], [12, "12 Min."]].map(([n, t]) => `<button type="button" data-n="${n}" class="${wunsch.maxMin === n ? "an" : ""}">${t}</button>`).join("")}</div></div>
      <div class="feld"><span>Welcher Ablauf?</span><div class="stile">${Object.entries(ZP.STILE).map(([k, s]) => `<button type="button" class="stil ${wunsch.stil === k ? "an" : ""}" data-stil="${k}" aria-pressed="${wunsch.stil === k}"><b>${s.name}<span>${mmss(l[k].dauer)}</span></b><span class="leise klein">${s.kurz}</span></button>`).join("")}</div></div>
      <p class="leise klein">${wunsch.personen === 1 ? "Allein wird alles nacheinander gezündet. Mit einer zweiten Person laufen Raketen oder Bombenrohre auch neben einer Batterie." : "Raketen, Böller und Bombenrohre laufen dann auch neben einer Batterie."}</p>`;
  };
  $("#vw").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.stil) wunsch.stil = b.dataset.stil; else if (b.closest("#pers")) wunsch.personen = +b.dataset.n; else if (b.closest("#lang")) wunsch.maxMin = +b.dataset.n; neu();
  };
  $("#los").onclick = () => { const v = ZP.vorschlag(S.bestand, wunsch); if (!v.eintraege.length) { hinweis("Im Bestand ist nichts, was sich dafür eignet."); return; } zu(); S.tab = "plan"; aendern(() => anlegen(v, ZP.STILE[wunsch.stil].name), "Zündplan erstellt"); scrollTo(0, 0); };
  neu();
}
function zeigePlanOpt() {
  const pl = plan();
  blatt(`${kopf("Beginn, Personen, Pausen")}<div class="blattinhalt">
    <label class="feld"><span>Beginn der Show</span><input type="time" id="o-start" value="${esc(pl.start)}"></label>
    <div class="feld"><span>Wie viele Personen zünden?</span><div class="wahl" id="o-pers">${[1, 2, 3].map(n => `<button data-n="${n}" class="${pl.personen === n ? "an" : ""}">${n}</button>`).join("")}</div></div>
    <div class="zeile" style="margin-top:12px"><div><b>Pause zwischen zwei Artikeln</b><br><span class="leise klein">Dunkel, damit der Rauch abzieht</span></div>${stufe("pause", pl.pause, "s")}</div>
    <div class="zeile"><div><b>Zündschnur brennt</b><br><span class="leise klein">Zeit vom Anzünden bis zum ersten Schuss, meist 3 bis 8 Sekunden</span></div>${stufe("lunte", pl.lunte, "s")}</div>
    </div><div class="blattfuss"><button class="k haupt breit" data-a="zu">Fertig</button></div>`);
  $("#o-start").onchange = e => { if (e.target.value) { pl.start = e.target.value; sichern(); zeichnen(); } };
  $("#o-pers").onclick = e => { const b = e.target.closest("[data-n]"); if (!b) return; pl.personen = +b.dataset.n; ausgleichen(pl); $$("#o-pers button").forEach(x => x.classList.toggle("an", x === b)); sichern(); zeichnen(); };
  stufen({ pause: [0, 60, 1], lunte: [0, 20, 1] }, (n, v) => { pl[n] = v; ausgleichen(pl); sichern(); zeichnen(); }, n => pl[n]);
}
const stufe = (n, v, e) => `<span class="zaehler" data-stufe="${n}"><button type="button" data-d="-1" aria-label="weniger">−</button><label><input type="text" inputmode="numeric" maxlength="4" value="${v}" aria-label="Wert">${e ? `<i>${e}</i>` : ""}</label><button type="button" data-d="1" aria-label="mehr">+</button></span>`;
function stufen(def, setzen, lesen) {
  $$("#blatt [data-stufe]").forEach(s => { 
    const n = s.dataset.stufe, [a, z, d] = def[n], i = $("input", s), auf = v => { setzen(n, ZP.clamp(v, a, z)); i.value = lesen(n); };
    s.onclick = e => { const b = e.target.closest("[data-d]"); if (b) auf(lesen(n) + d * b.dataset.d); };
    i.onfocus = () => i.select(); i.onkeydown = e => { if (e.key === "Enter") i.blur(); };
    i.onchange = () => { const v = parseInt(i.value, 10); if (isFinite(v)) auf(v); else i.value = lesen(n); };
  });
}
function zeigePlanMenue() {
  const pl = plan();
  blatt(`${kopf(esc(pl.name))}<div class="blattinhalt" style="display:grid;gap:9px;padding-bottom:22px">
    <button class="k" id="pm-name">Umbenennen</button><button class="k" id="pm-kopie">Kopie anlegen und daran weiterbauen</button>
    <button class="k" id="pm-leeren">Alle Einträge herausnehmen</button><button class="k weg" id="pm-weg">Plan löschen</button></div>`, "#frage");
  $("#pm-name").onclick = () => eingabe("Plan umbenennen", pl.name, "Speichern", v => { pl.name = v; sichern(); zeichnen(); });
  $("#pm-kopie").onclick = () => { zu("#frage"); aendern(() => { const k = JSON.parse(JSON.stringify(pl)); delete k.id; delete k.name; k.eintraege.forEach(e => { e.id = ZP.neueId(); }); anlegen(k, pl.name + " Kopie"); }, "Kopie angelegt"); };
  $("#pm-leeren").onclick = () => { zu("#frage"); aendern(() => { pl.eintraege = []; delete pl.leer; }, "Plan geleert"); };
  $("#pm-weg").onclick = () => { zu("#frage"); aendern(() => { S.plaene = S.plaene.filter(x => x !== pl); S.aktiv = S.plaene.length ? S.plaene[S.plaene.length - 1].id : null; if (S.live && S.live.plan === pl.id) S.live = null; }, `${pl.name} gelöscht`); };
}
function zeigeEintrag(id) {
  const pl = plan(), i = pl.eintraege.findIndex(e => e.id === id), e = pl.eintraege[i], p = e && artikel(e.artikel); if (!p) return zu(); // Artikel inzwischen gelöscht
 
  const pool = ZP.istPool(p), typ = ZP.TYPEN[ZP.planTyp(p)], w = ZP.werte(p), wort = stk(p);
  const zl = zeiten(pl).zeilen, r = zl.find(x => x.e.id === id), gruppen = ZP.gliedern(pl).flatMap(a => a.gruppen).filter(g => zl.some(x => x.e === g[0])), meine = gruppen.find(g => g.includes(e)), chef = artikel(meine[0].artikel);
  const beiWem = gruppen.filter(g => g !== meine || e.mit), nummer = g => zl.find(x => x.e === g[0]).nr;
  blatt(`${kopf(esc(p.name))}<div class="blattinhalt">
    <div class="kopfbild">${bildHtml(p, true)}<div><b class="zahl" style="font-size:34px">${mmss(r.start)}</b><p class="leise">Anzünden um ${uhrzeit(new Date(+start0(pl) + r.zuenden * 1000))}<br>fertig nach ${r.dauer} Sekunden</p></div></div>
    ${beiWem.length ? `<div class="feld"><span>Wann?</span><div class="wahl" id="e-mit"><button data-m="0" class="${e.mit ? "" : "an"}">Nacheinander</button><button data-m="1" class="${e.mit ? "an" : ""}">Gleichzeitig</button></div></div>` : ""}
    ${e.mit ? `<label class="feld"><span>Gleichzeitig mit</span><select id="e-bei">${beiWem.map(g => `<option value="${g[0].id}" ${g === meine ? "selected" : ""}>Nr. ${nummer(g)} ${esc(artikel(g[0].artikel).name)}</option>`).join("")}</select></label>` : ""}
    ${i > 0 ? `<div class="zeile"><div><b>${e.mit ? "Später starten" : "Früher oder später"}</b><br><span class="leise klein">${e.mit ? `Sekunden nach dem Start von ${esc(chef.name)}` : "Minus heißt: startet, während der vorige noch läuft"}</span></div>${stufe("versatz", e.versatz || 0, "s")}</div>` : `<p class="leise" style="margin:14px 0">Der erste Artikel startet genau zum Beginn der Show.</p>`}
    ${pool ? `<div class="zeile"><div><b>Anzahl</b><br><span class="leise klein">${ZP.vorrat(p)} ${wort[1]} im Bestand</span></div>${stufe("anzahl", e.anzahl, "")}</div><div class="zeile"><div><b>Abstand</b><br><span class="leise klein">von einem Anzünden zum nächsten</span></div>${stufe("takt", e.takt || typ.takt, "s")}</div>`
      : `<div class="zeile"><div><b>Brenndauer</b><br><span class="leise klein">${w.geschaetzt.dauer ? "Geschätzt, steht meist auf dem Etikett" : `Laut Angabe ${w.dauer}&nbsp;s`}</span></div>${stufe("dauer", e.dauer || w.dauer, "s")}</div>`}
    ${p.notiz ? `<div class="tipp">${esc(p.notiz)}</div>` : ""}
    <div class="reihe" style="margin-top:16px"><button class="k" id="e-hoch" ${ZP.schritt(pl, id, -1) ? "" : "disabled"}>Nach oben</button><button class="k" id="e-runter" ${ZP.schritt(pl, id, 1) ? "" : "disabled"}>Nach unten</button></div>
    <button class="k breit" id="e-dazu" style="margin-top:9px">Etwas gleichzeitig dazu zünden</button>
    <div class="reihe" style="margin-top:9px"><button class="k" id="e-artikel">Infos und Video</button><button class="k weg" id="e-weg">Aus dem Plan nehmen</button></div>
    </div><div class="blattfuss"><button class="k haupt breit" data-a="zu">Fertig</button></div>`);
  blattNeu = () => zeigeEintrag(id);
  const fertig = () => { sichern(); zeichnen(); zeigeEintrag(id); };
  const mit = $("#e-mit"); if (mit) mit.onclick = x => { const b = x.target.closest("[data-m]"); if (!b || (b.dataset.m === "1") === !!e.mit) return;
    // „Gleichzeitig“ hängt den Artikel an den davor, beim ersten an den danach
    const k = gruppen.indexOf(meine), abs = ZP.gliedern(pl), o = ZP.finden(abs, id);
    if (e.mit) umstellen(id, { ab: o.s, vor: (abs[o.s].gruppen[o.g + 1] || [{}])[0].id || null }); else umstellen(id, { bei: gruppen[k ? k - 1 : 1][0].id });
    zeigeEintrag(id); };
  const bei = $("#e-bei"); if (bei) bei.onchange = () => { umstellen(id, { bei: bei.value }); zeigeEintrag(id); };
  $("#e-dazu").onclick = () => zeigeDazu(id);
  stufen({ versatz: e.mit ? [0, 3600, 1] : [-60, 120, 1], anzahl: [1, Math.max(1, ZP.vorrat(p)), 1], takt: [1, 60, 1], dauer: [3, 900, 1] }, (n, v) => {
    const alt = e[n]; e[n] = v; if (n === "versatz") delete e.auto; else if (n !== "dauer") ausgleichen(pl);
    if (n === "versatz" && v < 0) { // früher geht nur, solange jemand die Hände frei hat
      const beginn = () => zeiten(pl).zeilen.find(x => x.e.id === id).start, ist = beginn(); while (e.versatz < 0) { e.versatz++; if (beginn() !== ist) { e.versatz--; break; } }
      if (e.versatz !== v) hinweis("Früher geht nicht, sonst sind die Hände noch nicht frei.");
    }
    if (e[n] !== alt) fertig();
  }, n => (n === "takt" ? e.takt || typ.takt : n === "dauer" ? e.dauer || w.dauer : e[n] || 0));
  $("#e-hoch").onclick = () => { umstellen(id, ZP.schritt(pl, id, -1)); zeigeEintrag(id); };
  $("#e-runter").onclick = () => { umstellen(id, ZP.schritt(pl, id, 1)); zeigeEintrag(id); };
  $("#e-artikel").onclick = () => zeigeInfos(p.id, () => zeigeEintrag(id));
  $("#e-weg").onclick = () => { zu(); aendern(() => { ZP.herausnehmen(pl, x => x.id === id); ausgleichen(pl); }, `${p.name} aus dem Plan genommen`); };
}
// Eintrag umsetzen, Ziel siehe ZP.umsetzen. Mit „neu“ kommt der Eintrag erst dabei in den Plan.
function umstellen(id, ziel, neu) {
  const pl = plan(); if (!pl || !ziel) return;
  const k = JSON.parse(JSON.stringify(pl));
  if (neu) k.eintraege.push(neu);
  if (!ZP.umsetzen(k, id, ziel)) return;
  ausgleichen(k);
  const e = k.eintraege.find(x => x.id === id), name = artikel(e.artikel).name, chef = ziel.bei && ZP.finden(ZP.gliedern(k), id).gruppe[0];
  aendern(() => { pl.eintraege = k.eintraege; if (k.leer) pl.leer = k.leer; else delete pl.leer; },
    chef ? (e.versatz ? `${name} startet ${e.versatz} Sekunden nach ${artikel(chef.artikel).name}. Mit mehr Personen im Plan geht es genau gleichzeitig.` : `${name} zündet gleichzeitig mit ${artikel(chef.artikel).name}`) : `${name} verschoben`);
}
function zeigeDazu(id) {
  const pl = plan(), e = pl.eintraege.find(x => x.id === id), p = e && artikel(e.artikel); if (!p) return zu();
  const abs = ZP.gliedern(pl), chef = ZP.finden(abs, id).gruppe[0], drin = ZP.verplant(pl), nr = new Map(zeiten(pl).zeilen.map(r => [r.e.id, r]));
  const rest = S.bestand.map(q => [q, ZP.vorrat(q) - (drin.get(q.id) || 0)]).filter(x => x[1] > 0), andere = abs.flatMap(a => a.gruppen).filter(g => g[0] !== chef).flat().filter(x => nr.has(x.id));
  const reihe = (q, text, art, wert) => `<div class="artikel">${bildHtml(q)}<span class="info"><span class="name">${esc(q.name)}</span><span class="meta">${text}</span></span><button class="k" data-${art}="${esc(wert)}" aria-label="${esc(q.name)} gleichzeitig zünden">+</button></div>`;
  blatt(`${kopf("Gleichzeitig dazu", true)}<div class="blattinhalt" id="dazuliste" style="padding-bottom:22px"><p class="leise" style="margin-bottom:12px">Was soll gleichzeitig mit ${esc(artikel(chef.artikel).name)} zünden?</p>
    ${rest.length ? `<h3 class="phase">Noch nicht im Plan</h3><div class="karten">${rest.map(([q, n]) => reihe(q, `${n} übrig`, "neu", q.id)).join("")}</div>` : ""}
    ${andere.length ? `<h3 class="phase">Schon im Plan</h3><div class="karten">${andere.map(x => { const r = nr.get(x.id); return reihe(r.p, `Nr. ${r.nr}${PUNKT}${mmss(r.start)}${r.pool ? PUNKT + x.anzahl + "×" : ""}`, "alt", x.id); }).join("")}</div>` : ""}
    ${rest.length || andere.length ? "" : `<p>Es ist nichts anderes mehr da.</p>`}</div>`);
  blattNeu = () => zeigeDazu(id);
  $("#zurueck").onclick = () => zeigeEintrag(id);
  $("#dazuliste").onclick = x => {
    const b = x.target.closest("[data-neu], [data-alt]"); if (!b) return; zu();
    if (b.dataset.alt) return umstellen(b.dataset.alt, { bei: chef.id });
    const n = eintragNeu(pl, artikel(b.dataset.neu)); if (n) umstellen(n.id, { bei: chef.id }, n);
  };
}
function eintragNeu(pl, p) {
  const uebrig = ZP.vorrat(p) - (ZP.verplant(pl).get(p.id) || 0), letzter = pl.eintraege[pl.eintraege.length - 1];
  return uebrig > 0 ? { id: ZP.neueId(), artikel: p.id, anzahl: ZP.istPool(p) ? Math.min(uebrig, 5) : 1, phase: letzter ? letzter.phase : "" } : null;
}
function dazu(id) {
  const pl = plan(), p = artikel(id), n = pl && p && eintragNeu(pl, p); if (n) aendern(() => { const abs = ZP.gliedern(pl); if (abs.length) { abs[abs.length - 1].gruppen.push([n]); ZP.zusammen(pl, abs); } else pl.eintraege.push(n); }, `${p.name} ans Ende gesetzt`);
}

// Ziehen am Griff (Finger, Stift oder Maus). Die Zeile bleibt im Dokument stehen und wird nur verschoben gezeichnet:
// Umhängen würde dem Griff den Zeiger wegnehmen. Am Rand einer Zeile landet der Artikel davor oder danach,
// auf ihrer Mitte zündet er gleichzeitig mit ihr.
function ablageplaetze(pl, id) {
  const abs = ZP.gliedern(pl), o = ZP.finden(abs, id), weg = o.j ? [o.gruppe[o.j]] : o.gruppe.slice(), luecken = [], mitten = [];
  const mass = el => { const r = el.getBoundingClientRect(); return { o: r.top + scrollY, u: r.bottom + scrollY, el }; }, li = e => $(`.punkt[data-e="${e.id}"]`);
  const teile = $$("[data-ab].abschnitt").map(el => { const m = mass($(".phase", el) || el); return $(".phase", el) ? { mitte: (m.o + m.u) / 2, unten: m.u } : { mitte: m.o, unten: m.o }; });
  abs.forEach((a, s) => {
    const von = s ? teile[s].mitte : -Infinity, bis = s < abs.length - 1 ? teile[s + 1].mitte : Infinity, zeilen = [];
    for (const g of a.gruppen) { const l = g.filter(e => !weg.includes(e) && li(e)); l.forEach((e, j) => zeilen.push(Object.assign(mass(li(e)), { chef: l[0].id, id: e.id, j, danach: (l[j + 1] || {}).id || null }))); }
    zeilen.forEach((z, k) => {
      const v = zeilen[k - 1], h = z.u - z.o;
      luecken.push({ von: v ? v.u : von, bis: z.o, linie: v ? (z.j ? (v.u + z.o) / 2 : z.o - 3) : z.o - 4, ziel: z.j ? { bei: z.chef, vor: z.id } : { ab: s, vor: z.id } });
      mitten.push({ von: z.o + h * 0.28, bis: z.u - h * 0.28, el: z.el, ziel: { bei: z.chef, vor: z.danach } });
    });
    const l = zeilen[zeilen.length - 1]; luecken.push({ von: l ? l.u : von, bis, linie: l ? l.u + 3 : teile[s].unten + 5, ziel: { ab: s, vor: null } });
  });
  const stand = k => JSON.stringify(ZP.gliedern(k).map(a => [a.name, a.gruppen.map(g => g.map(e => e.id))])), gleich = (() => { const k = JSON.parse(JSON.stringify(pl)); ZP.zusammen(k, ZP.gliedern(k)); return stand(k); })();
  const namen = new Map(pl.eintraege.map(e => [e.id, (artikel(e.artikel) || {}).name || ""]));
  for (const p of [...luecken, ...mitten]) {
    const k = JSON.parse(JSON.stringify(pl)); ZP.umsetzen(k, id, p.ziel); p.nichts = stand(k) === gleich;
    const ab = p.ziel.bei ? "" : abs[p.ziel.ab].name;
    p.text = p.nichts ? "Bleibt hier" : p.ziel.bei ? "Gleichzeitig mit " + namen.get(p.ziel.bei) : (ab ? ab + ": " : "") + (p.ziel.vor ? "vor " + namen.get(p.ziel.vor) : "ans Ende");
  }
  const fern = (p, y) => (y < p.von ? p.von - y : y > p.bis ? y - p.bis : 0);
  return { weg: weg.map(li).filter(Boolean), bei: y => mitten.find(p => y >= p.von && y <= p.bis) || luecken.reduce((m, p) => (fern(p, y) < fern(m, y) ? p : m)) };
}
document.addEventListener("pointerdown", ev => {
  const g = ev.target.closest(".griff"); if (!g || ev.button > 0 || $(".zieht")) return;
  ev.preventDefault(); const li = g.closest(".punkt"), id = li.dataset.e, y0 = ev.clientY + scrollY, plaetze = ablageplaetze(plan(), id), grenze = document.documentElement.scrollHeight - innerHeight;
  const linie = document.createElement("div"), wohin = document.createElement("div"); linie.className = "ziellinie"; wohin.className = "wohin";
  let platz = null, lauf = 0, y = ev.clientY, bewegt = false;
  try { g.setPointerCapture(ev.pointerId); } catch (_) {}
  const bewegen = () => {
    if (!bewegt && Math.abs(y + scrollY - y0) < 5) return;
    if (!bewegt) { bewegt = true; plaetze.weg.forEach(x => x.classList.add("zieht")); document.body.append(linie); li.append(wohin); }
    const p = plaetze.bei(y + scrollY); // auf der Mitte einer Zeile rückt der Artikel ein, damit sie darunter zu sehen ist
    plaetze.weg.forEach(x => { x.style.transform = `translate(${p.el && !p.nichts ? 26 : 0}px, ${y + scrollY - y0}px)`; });
    if (p === platz) return;
    if (platz && platz.el) platz.el.classList.remove("hinein");
    platz = p; wohin.textContent = p.text; const r = li.parentElement.getBoundingClientRect(), rein = p.ziel.bei ? 26 : 0;
    linie.hidden = !!p.el || p.nichts; linie.style.cssText = `top:${p.linie - 2}px;left:${r.left + scrollX + rein}px;width:${r.width - rein - wohin.offsetWidth - 16}px`;
    if (p.el && !p.nichts) p.el.classList.add("hinein");
  };
  const rollen = () => { const oben = 110, unten = innerHeight - 130; if (bewegt && (y < oben || (y > unten && scrollY < grenze))) { // die gezogene Zeile darf die Seite nicht verlängern
      scrollBy(0, y < oben ? -9 : 9); bewegen(); } lauf = requestAnimationFrame(rollen); };
  lauf = requestAnimationFrame(rollen);
  const mv = e => { if (e.pointerId === ev.pointerId) { y = e.clientY; bewegen(); } };
  const ende = e => {
    if (e.pointerId !== ev.pointerId) return;
    cancelAnimationFrame(lauf); removeEventListener("pointermove", mv); removeEventListener("pointerup", ende); removeEventListener("pointercancel", ende);
    plaetze.weg.forEach(x => { x.classList.remove("zieht"); x.style.transform = ""; }); linie.remove(); wohin.remove(); if (platz && platz.el) platz.el.classList.remove("hinein");
    if (e.type !== "pointercancel" && platz && !platz.nichts) umstellen(id, platz.ziel);
  };
  addEventListener("pointermove", mv); addEventListener("pointerup", ende); addEventListener("pointercancel", ende);
});
document.addEventListener("keydown", ev => {
  const g = ev.target.closest && ev.target.closest(".griff"); if (!g || !["ArrowUp", "ArrowDown"].includes(ev.key)) return;
  ev.preventDefault(); const id = g.closest(".punkt").dataset.e; umstellen(id, ZP.schritt(plan(), id, ev.key === "ArrowUp" ? -1 : 1)); const n = $(`.punkt[data-e="${id}"] .griff`); if (n) n.focus();
});

function drucken() { window.print(); }
addEventListener("beforeprint", () => {
  const pl = plan(); if (!pl) { $("#druck").innerHTML = "<h1>Noch kein Zündplan</h1><p>Leg in der App zuerst einen Plan an.</p>"; return; }
  const z = zeiten(pl), t0 = +start0(pl);
  $("#druck").innerHTML = `<h1>${esc(pl.name)}</h1><p>Beginn ${uhrzeit(new Date(t0), false)} Uhr, Dauer ${mmss(z.dauer)} Minuten, ${mehr(z.zeilen.length, "Zündung", "Zündungen")}. Schreib die Nummern groß auf Klebeband und kleb sie auf die Batterien.</p>
    <table><thead><tr><th></th><th>Nr.</th><th>Anzünden um</th><th>Artikel</th><th>Dauer</th>${pl.personen > 1 ? "<th>Wer</th>" : ""}<th>Hinweis</th></tr></thead><tbody>${z.zeilen.map(r => `<tr><td><span class="box"></span></td><td class="t">${r.nr}</td><td class="t">${uhrzeit(new Date(t0 + r.zuenden * 1000))}</td><td><b>${r.pool ? r.e.anzahl + "× " : ""}${esc(r.p.name)}</b><br>${esc([r.p.marke, ZP.TYPEN[ZP.planTyp(r.p)].name].filter(Boolean).join(", "))}</td><td>${r.dauer} s</td>${pl.personen > 1 ? `<td>${r.wer + 1}</td>` : ""}<td>${r.mit ? (r.start > r.blockStart ? `${r.start - r.blockStart} s nach dem Start von ` : "gleichzeitig mit ") + `Nr. ${r.chef}` : ""}${r.pool ? (r.mit ? "<br>" : "") + "alle " + r.takt + " s" : ""}${r.p.notiz ? "<br>" + esc(r.p.notiz) : ""}</td></tr>`).join("")}</tbody></table>
    <h3>Sicherheit</h3><p>Abstand laut Verpackung einhalten, mindestens 8 Meter, bei Kategorie F3 mindestens 25 Meter. Mit ausgestrecktem Arm anzünden und nicht über den Artikel beugen. Versager nicht noch einmal anzünden: liegen lassen, dann in einen Eimer Wasser.</p>`;
});

// ---------- Zünden ----------
function zeigeZuenden(m) {
  const pl = plan();
  if (!pl || !pl.eintraege.length) { m.innerHTML = `<div class="titelzeile"><h1>Zünden</h1></div><div class="leer"><h2>Hier läuft um 0 Uhr der Countdown</h2><p>Dafür brauchst du zuerst einen Zündplan.</p><button class="k haupt" data-a="${S.bestand.length ? "neuer-plan" : "katalog"}">${S.bestand.length ? "Zündplan erstellen" : "Artikel suchen"}</button></div>`; return; }
  const z = zeiten(pl), t0 = start0(pl), erste = z.zeilen[0];
  m.innerHTML = `<div class="titelzeile"><div><h1>Zünden</h1><p class="leise">${esc(pl.name)}: ${mehr(z.zeilen.length, "Zündung", "Zündungen")} in ${mmss(z.dauer)} Minuten</p></div></div>
    ${S.plaene.length > 1 ? `<div class="chips" style="margin-bottom:13px">${S.plaene.map(x => `<button class="chip ${x.id === pl.id ? "an" : ""}" data-a="planwahl" data-id="${x.id}">${esc(x.name)}</button>`).join("")}</div>` : ""}
    <div class="startkarte"><div><p class="leise">Start am ${t0.toLocaleDateString("de-DE", { day: "numeric", month: "long" })} um ${uhrzeit(t0, false)} Uhr, noch</p><p class="gross-zeit" id="gz" style="font-size:clamp(46px,14vw,104px);margin-top:6px"></p></div>
      <p>Zuerst: <b>Nr. 1, ${erste.pool ? erste.e.anzahl + "× " : ""}${esc(erste.p.name)}</b>. Anzünden um ${uhrzeit(new Date(+t0 + erste.zuenden * 1000))}, damit es pünktlich losgeht.</p>
      <div class="reihe"><button class="k haupt" data-a="live">${liveWeiter(pl) ? "Zurück zum Countdown" : "Countdown öffnen"}</button><button class="k" data-a="probe">Probelauf jetzt</button></div></div>
    <div style="margin-top:16px;max-width:640px"><label class="zeile"><div><b>Signaltöne</b><br><span class="leise klein">Piepen bei 3, 2, 1 und langer Ton beim Anzünden</span></div><input type="checkbox" id="ton" ${S.ton ? "checked" : ""}></label>
      <label class="zeile"><div><b>Ansage</b><br><span class="leise klein">Eine Stimme sagt den nächsten Artikel vorher an</span></div><input type="checkbox" id="ansage" ${S.ansage ? "checked" : ""}></label>
      <p class="leise klein" style="margin-top:12px">Der Countdown richtet sich nach der Uhr deines Handys und funktioniert auch ohne Netz. Lass die App dabei offen, der Bildschirm bleibt dann an. Beim iPhone muss für die Töne der Stummschalter aus sein.</p></div>`;
  $("#ton").onchange = e => { S.ton = e.target.checked; sichern(); }; $("#ansage").onchange = e => { S.ansage = e.target.checked; sichern(); };
  uhrTakt();
}
function uhrTakt() {
  $("#bis").textContent = bisText(); const g = $("#gz"); if (!g) return; const pl = plan(); if (!pl) return;
  const s = Math.max(0, Math.round((start0(pl) - Date.now()) / 1000)), t = Math.floor(s / 86400);
  g.textContent = t ? `${mehr(t, "Tag", "Tage")}, ${Math.floor(s / 3600) % 24} Std.` : `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
setInterval(uhrTakt, 1000);

let ton = null, wach = null, liveUhr = null, gesagt = new Set();
function piep(freq, dauer, laut = 0.5) { if (!S.ton || !ton) return; const o = ton.createOscillator(), g = ton.createGain(), t = ton.currentTime; o.frequency.value = freq; o.type = "square"; g.gain.setValueAtTime(laut * 0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + dauer); o.connect(g).connect(ton.destination); o.start(t); o.stop(t + dauer); }
function sagen(t) { if (!S.ansage || !("speechSynthesis" in window)) return; const u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; u.rate = 1.05; const v = speechSynthesis.getVoices().find(x => x.lang.startsWith("de")); if (v) u.voice = v; speechSynthesis.speak(u); }
async function wachbleiben() { try { if (navigator.wakeLock && document.visibilityState === "visible" && !$("#live").hidden) wach = await navigator.wakeLock.request("screen"); } catch (_) {} }
function liveStart(probe) {
  const pl = plan(); if (!pl) return;
  const los = (t0, p) => { S.live = { plan: pl.id, probe: !!p, soll: +start0(pl), t0, pause: null, schub: {} }; sichern(); liveOeffnen(); };
  const l = zeiten(pl).zeilen, gleich = () => Date.now() + (15 - l[0].zuenden) * 1000; // in 15 Sekunden geht es los
  if (probe) return los(gleich(), true);
  if (liveWeiter(pl)) return liveOeffnen();
  const t = (Date.now() - start0(pl)) / 1000, dran = l.slice().sort((a, b) => a.zuenden - b.zuenden).find(r => r.zuenden > t);
  if (t < l[0].zuenden + 3) return los(+start0(pl));
  // Zu spät geöffnet: nicht stillschweigend die ersten Artikel überspringen
  blatt(`${kopf("Es ist schon nach dem Beginn")}<div class="blattinhalt" style="display:grid;gap:9px;padding-bottom:22px"><p>Geplant war der Start um ${uhrzeit(start0(pl), false)} Uhr. Wie soll es weitergehen?</p>
    <button class="k haupt" id="sp-eins">Jetzt mit Nr. 1 anfangen</button>${dran ? `<button class="k" id="sp-uhr">Nach der Uhr bei Nr. ${dran.nr} einsteigen</button>` : ""}</div>`, "#frage");
  $("#sp-eins").onclick = () => { zu("#frage"); los(gleich()); };
  if (dran) $("#sp-uhr").onclick = () => { zu("#frage"); los(+start0(pl)); };
}
// Laufender Countdown: Was schon brennt, behält seine Zeit. Verschoben wird nur, was noch nicht gezündet ist (schub je Eintrag in Sekunden).
const livePlan = () => S.live && S.plaene.find(p => p.id === S.live.plan && p.eintraege.length);
const liveT = () => (Date.now() - S.live.t0) / 1000;
function liveZeilen() {
  const L = S.live, bis = L.pause ? (L.pause - L.t0) / 1000 : Infinity, warten = L.pause ? (Date.now() - L.pause) / 1000 : 0;
  const zeilen = zeiten(livePlan()).zeilen.map(r => { let v = (L.schub || {})[r.e.id] || 0; if (r.zuenden + v > bis) v += warten; return Object.assign({}, r, { zuenden: r.zuenden + v, start: r.start + v, ende: r.ende + v }); });
  return { zeilen, dauer: Math.max(...zeilen.map(r => r.ende)) };
}
function liveSchieben(s) {
  const L = S.live, t = liveT(), offen = liveZeilen().zeilen.filter(r => r.zuenden > t); L.schub = L.schub || {};
  offen.forEach(r => { L.schub[r.e.id] = (L.schub[r.e.id] || 0) + s; });
}
// Gehört der offene Countdown noch zu diesem Plan und ist er nicht schon vorbei oder durch einen neuen Beginn überholt?
function liveWeiter(pl) {
  const L = S.live; if (!L || L.probe || L.plan !== pl.id || !livePlan()) return false;
  const z = liveZeilen(), t = liveT(); if (t > z.dauer) return false;
  return L.soll === +start0(pl) || z.zeilen.some(r => r.zuenden <= t);
}
function liveOeffnen() {
  try { ton = ton || new (window.AudioContext || window.webkitAudioContext)(); ton.resume(); if ("speechSynthesis" in window) speechSynthesis.speak(new SpeechSynthesisUtterance("")); } catch (_) {}
  $("#live").hidden = false; document.body.style.overflow = "hidden"; gesagt = new Set(); liveAlt = ""; wachbleiben(); clearInterval(liveUhr); liveUhr = setInterval(liveBild, 200); liveBild(true);
}
function liveZu() { clearInterval(liveUhr); $("#live").hidden = true; $("#live").innerHTML = ""; document.body.style.overflow = ""; if (S.live && (S.live.probe || !livePlan() || liveT() > liveZeilen().dauer)) S.live = null; sichern(); if (wach) { wach.release().catch(() => {}); wach = null; } if ("speechSynthesis" in window) speechSynthesis.cancel(); zeichnen(); }
function liveWeiterlaufen() { const L = S.live; if (!L.pause) return; const s = (Date.now() - L.pause) / 1000, t = (L.pause - L.t0) / 1000; L.schub = L.schub || {}; for (const r of zeiten(livePlan()).zeilen) if (r.zuenden + (L.schub[r.e.id] || 0) > t) L.schub[r.e.id] = (L.schub[r.e.id] || 0) + s; L.pause = null; }
function liveNeu() { sichern(); liveAlt = ""; liveBild(); }
let liveAlt = "";
function liveBild() {
  const L = S.live, pl = livePlan(); if (!pl) { S.live = null; liveZu(); return; }
  const z = liveZeilen(), t = liveT();
  const zuerst = z.zeilen.slice().sort((a, b) => a.zuenden - b.zuenden), ZEIT = 4; // so lange bleibt „Jetzt anzünden“ stehen
  const jetzt = zuerst.filter(r => t >= r.zuenden && t < r.zuenden + ZEIT), kommend = zuerst.filter(r => r.zuenden > t), brennt = z.zeilen.filter(r => t >= r.start && t < r.ende);
  const naechste = kommend.length ? kommend.filter(r => r.zuenden <= kommend[0].zuenden + 1) : [], danach = jetzt.length ? kommend[0] : kommend.slice(naechste.length)[0], rest = naechste.length ? naechste[0].zuenden - t : 0;
  const el = $("#live"), zuend = jetzt.length > 0, fertig = !kommend.length && !zuend && t >= z.dauer;
  // Töne und Ansagen, jede nur einmal
  if (!L.pause) {
    const einmal = (k, fn) => { if (!gesagt.has(k)) { gesagt.add(k); fn(); } }, nr = l => l.map(r => `Nummer ${r.nr}, ${r.pool && r.e.anzahl > 1 ? r.e.anzahl + " mal " : ""}${r.p.name}`).join(" und ");
    if (naechste.length) { const k = naechste[0].e.id; if (rest <= 14 && rest > 6) einmal("a" + k, () => sagen("Gleich: " + nr(naechste))); for (const n of [3, 2, 1]) if (rest <= n && rest > n - 1) einmal(n + k, () => piep(880, 0.12)); }
    if (zuend) einmal("z" + jetzt[0].e.id, () => { piep(1320, 0.8, 0.8); sagen("Anzünden!"); if (navigator.vibrate) navigator.vibrate([300, 100, 300]); });
  }
  const zeile = r => `<div class="was"><span class="nr">${r.nr}</span>${bildHtml(r.p)}<span style="min-width:0"><span class="n">${r.pool ? r.e.anzahl + "× " : ""}${esc(r.p.name)}</span><span class="m">${ZP.TYPEN[ZP.planTyp(r.p)].name}, ${r.dauer} s${r.pool && r.e.anzahl > 1 ? `, alle ${r.takt} s eine` : ""}${pl.personen > 1 ? `, Person ${r.wer + 1}` : ""}</span>${r.p.notiz ? `<span class="m">${esc(r.p.notiz)}</span>` : ""}</span></div>`;
  // Nur neu aufbauen, wenn sich etwas ändert, sonst nur die Zahlen
  const stand = [zuend, fertig, !!L.pause, jetzt.map(r => r.e.id), naechste.map(r => r.e.id), brennt.map(r => r.e.id)].join("|");
  if (stand !== liveAlt) {
    liveAlt = stand; el.classList.toggle("zuend", zuend);
    el.innerHTML = `<div class="oben"><span class="uhr" id="l-uhr"></span><span>${L.probe ? "Probelauf" : esc(pl.name)}</span><button class="rund" data-a="live-zu" aria-label="Countdown schließen">×</button></div>
      <div class="mitte">${fertig ? `<h1 style="font-size:clamp(50px,13vw,110px)">${L.probe ? "Probelauf vorbei" : "Frohes neues Jahr!"}</h1><p>Alle Artikel sind durch. Versager nicht noch einmal anzünden: mindestens 15 Minuten liegen lassen und dann in einen Eimer Wasser legen.</p>`
      : zuend ? `<p>${jetzt.length > 1 ? "Gleichzeitig" : ""}</p><p class="gross-zeit" style="font-size:clamp(60px,18vw,150px);white-space:normal">Jetzt anzünden</p><div class="naechste">${jetzt.map(zeile).join("")}</div>`
      : naechste.length ? `<p>${L.pause ? "Pause. Nächste Zündung in" : "Nächste Zündung in"}</p><p class="gross-zeit" id="l-rest"></p><div class="naechste">${naechste.map(zeile).join("")}</div>` : `<p>Letzter Artikel brennt</p><p class="gross-zeit" id="l-ende"></p>`}
      ${danach && !fertig ? `<p class="danach">Danach: Nr. ${danach.nr}, ${danach.pool ? danach.e.anzahl + "× " : ""}${esc(danach.p.name)}</p>` : ""}</div>
      <div class="brennt">${brennt.map(r => `<div class="balken"><i data-b="${r.e.id}"></i><span>${esc(r.p.name)}</span><span data-bt="${r.e.id}"></span></div>`).join("")}</div>
      <div class="knoepfe">${fertig ? `<button class="k haupt" data-a="live-zu">Schließen</button>` : `${kommend.length ? `<button class="k haupt" data-a="live-jetzt">Nächste jetzt anzünden</button><button class="k" data-a="live-spaeter">10 s später</button><button class="k" data-a="live-pause">${L.pause ? "Weiter" : "Pause"}</button>` : ""}`}</div>`;
  }
  const s = (i, v) => { const x = $(i, el); if (x && x.textContent !== v) x.textContent = v; };
  s("#l-uhr", uhrzeit(new Date()));
  const ceil = Math.ceil(rest); s("#l-rest", ceil >= 86400 ? mehr(Math.floor(ceil / 86400), "Tag", "Tage") : ceil >= 3600 ? `${Math.floor(ceil / 3600)}:${String(Math.floor(ceil / 60) % 60).padStart(2, "0")}:${String(ceil % 60).padStart(2, "0")}` : ceil >= 60 ? mmss(ceil) : String(ceil)); s("#l-ende", String(Math.max(0, Math.ceil(z.dauer - t))));
  for (const r of brennt) { const b = $(`[data-b="${r.e.id}"]`, el); if (b) b.style.width = ZP.clamp(((t - r.start) / r.dauer) * 100, 0, 100) + "%"; s(`[data-bt="${r.e.id}"]`, "noch " + Math.max(0, Math.ceil(r.ende - t)) + " s"); }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !$("#live").hidden) { wachbleiben(); if (ton) ton.resume(); } });

// ---------- Checkliste ----------
const CHECK = [
  ["Besorgen", ["Anzündlichter oder Sturmfeuerzeug, mindestens zwei", "Stirnlampe für jede Person, die zündet", "Schutzbrille und Gehörschutz", "Zwei Eimer Wasser oder ein Feuerlöscher", "Ziegelsteine oder Bretter, damit nichts umkippt", "Klebeband und Stift für die Nummern", "Getränkekasten oder Rohre für die Raketen", "Frischhaltefolie, falls es regnet"]],
  ["Aufbauen, solange es hell ist", ["Bei der Gemeinde nachsehen, ob es Verbotszonen gibt", "Fester, ebener Platz im Freien, weg von Autos, Bäumen und Reetdächern", "Mindestens 8 Meter Abstand zu den Zuschauern, 15 bis 20 Meter sind besser", "Bei Artikeln der Kategorie F3 mindestens 25 Meter Abstand, auf dem Etikett kann auch mehr stehen", "Batterien in Reihenfolge aufstellen, 1 bis 2 Meter auseinander", "Nr. 1 nach vorn zu den Zuschauern, die späteren dahinter", "Alles gegen Umkippen sichern", "Nummern aus dem Zündplan aufkleben", "Raketen an einen eigenen Platz, 20 bis 30 Meter von den Zuschauern"]],
  ["Kurz vor 0 Uhr", ["Haustiere sind drinnen, Fenster zu", "Zündschnüre freilegen, Schutzkappen ab", "Wer zündet, trinkt vorher keinen Alkohol", "Handy geladen, Ton an, Countdown geöffnet"]],
  ["Danach", ["Versager nicht noch einmal anzünden, 15 Minuten liegen lassen", "Reste mit Wasser übergießen, erst am nächsten Tag in den Müll", "Müll am Neujahrsmorgen einsammeln"]],
];
function zeigeCheck(m) {
  const nem = S.bestand.reduce((n, p) => { const w = ZP.werte(p); return n + w.nem * w.teile * p.menge; }, 0), gesch = S.bestand.some(p => !p.nem);
  const getippt = $("#eigen-text") ? $("#eigen-text").value : "";
  const alle = CHECK.flatMap((g, i) => g[1].map((_, j) => i + "-" + j)).concat(S.eigene.map(e => e.id)), n = alle.filter(k => S.haken[k]).length;
  const zeile = (k, t, eigen) => `<label class="haken"><input type="checkbox" data-haken="${k}" ${S.haken[k] ? "checked" : ""}><span>${esc(t)}</span>${eigen ? `<button type="button" data-a="eigen-weg" data-id="${k}" aria-label="${esc(t)} löschen">×</button>` : ""}</label>`;
  m.innerHTML = `<div class="titelzeile"><div><h1>Checkliste</h1><p class="leise">${n} von ${alle.length} erledigt</p></div>${n ? `<button class="k" data-a="haken-leer">Haken entfernen</button>` : ""}</div>
    ${nem ? `<div class="tipp"><b>Lagern: dein Bestand hat ${gesch ? "geschätzt " : ""}${nf(nem / 1000, 1)} kg Explosivstoff (NEM)</b><span class="leise">Privat erlaubt sind bis zu 1 kg im bewohnten Raum, 10 kg in einem unbewohnten Raum im Wohnhaus und 15 kg in einem Gebäude ohne Wohnraum, zum Beispiel in der Garage. <a href="https://arbeitswelt.hessen.de/fileadmin/arbeitswelt/Dokumente/Hinweise_f%C3%BCr_Silvester_ab_2025_Stand_12_12_.pdf" target="_blank" rel="noopener">Quelle</a></span></div>` : ""}
    <div class="check-gitter">${CHECK.map((g, i) => `<section class="gruppe"><h2>${g[0]}</h2><div class="karten" style="grid-template-columns:minmax(0,1fr)">${g[1].map((t, j) => zeile(i + "-" + j, t)).join("")}</div></section>`).join("")}
    <section class="gruppe"><h2>Eigene Punkte</h2><div class="karten" style="grid-template-columns:minmax(0,1fr)">${S.eigene.map(e => zeile(e.id, e.text, true)).join("")}</div>
    <form id="eigen" style="display:flex;gap:8px;margin-top:8px"><input type="text" id="eigen-text" maxlength="120" placeholder="z. B. Sekt kalt stellen" aria-label="Eigener Punkt"><button class="k">Hinzufügen</button></form></section></div>`;
  $("#eigen-text").value = getippt;
  $("#eigen").onsubmit = e => { e.preventDefault(); const t = $("#eigen-text").value.trim(); if (!t) return; $("#eigen-text").value = ""; S.eigene.push({ id: "c" + Date.now().toString(36), text: t }); sichern(); const y = scrollY; zeichnen(); scrollTo(0, y); $("#eigen-text").focus(); };
}

// ---------- Übertragen ----------
const b64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function packen(d) {
  const roh = new TextEncoder().encode(JSON.stringify(d));
  if (typeof CompressionStream === "undefined") return "0" + stueckweise(roh);
  return "1" + stueckweise(new Uint8Array(await new Response(new Blob([roh]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()));
}
function stueckweise(u) { let s = ""; for (let i = 0; i < u.length; i += 6000) s += b64(u.subarray(i, Math.min(u.length, i + 6000))); return s; }
async function auspacken(t) {
  const i = t.indexOf("#d="); t = (i >= 0 ? t.slice(i + 3) : t).trim();
  // Meist endet der Link am ersten Leerzeichen. Manche Mailprogramme brechen ihn um, dann ohne Leerzeichen versuchen.
  try { return await lesenLink(t.split(/\s/)[0]); } catch (_) { return lesenLink(t.replace(/\s+/g, "")); }
}
async function lesenLink(t) {
  const s = atob(t.slice(1).replace(/-/g, "+").replace(/_/g, "/")); let u = Uint8Array.from(s, c => c.charCodeAt(0));
  if (t[0] === "1") u = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  return pruefen(JSON.parse(new TextDecoder().decode(u)));
}
// Artikel aus der Liste nur als Kennung übertragen, das hält den Link kurz
function kurz(mitFotos) {
  return { z: 1, b: S.bestand.map(p => { const k = KAT.get(p.id), d = {}; for (const n in p) { if (n === "foto" && !mitFotos) continue; if (!k || JSON.stringify(k[n]) !== JSON.stringify(p[n])) d[n] = p[n]; } if (k) d.id = p.id; return d; }), p: S.plaene, a: S.aktiv, h: S.haken, e: S.eigene };
}
// Fremde Daten nie ungeprüft übernehmen
function pruefen(d) {
  if (!d || d.z !== 1 || !Array.isArray(d.b)) throw new Error("kein Zündplan");
  const txt = (x, n) => ganz(String(x ?? "").slice(0, n)), zahl = (x, a, b) => { const v = Number(x); return x !== null && x !== "" && isFinite(v) && v > 0 ? ZP.clamp(v, a, b) : null; }, kenn = x => txt(x, 90).replace(/[^\w-]/g, "");
  const bestand = [], da = new Set();
  for (const r of d.b.slice(0, 3000)) {
    if (!r || typeof r !== "object") continue; const q = Object.assign({}, KAT.get(r.id), r), id = kenn(q.id); if (!id || da.has(id) || !q.name) continue; da.add(id);
    const p = { id, name: txt(q.name, 80), marke: txt(q.marke, 40), typ: Object.hasOwn(ZP.TYPEN, q.typ) ? q.typ : "sonstiges", menge: Math.round(zahl(q.menge, 1, 999) || 1), teile: Math.round(zahl(q.teile, 1, 5000) || 1), ...Object.fromEntries(Object.entries(GRENZEN).map(([n, g]) => [n, zahl(q[n], ...g)])), preis: zahl(q.preis, 0.01, 9999), haendler: txt(q.haendler, 80), farben: txt(q.farben, 12).replace(/[^rgbowvk]/g, ""), bild: /^https:\/\//.test(q.bild || "") ? txt(q.bild, 400) : "", raketen: Math.round(zahl(q.raketen, 1, 500) || 0), notiz: txt(q.notiz, 400) };
    if (zahl(q.wucht, 1, 5)) p.wucht = Math.round(zahl(q.wucht, 1, 5)); if (q.eigen) p.eigen = true; if (q.geaendert) p.geaendert = true; if (/^[\w-]{11}$/.test(q.link || "")) p.link = q.link; if (/^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(q.foto || "")) p.foto = q.foto;
    bestand.push(p);
  }
  const plaene = (Array.isArray(d.p) ? d.p : []).slice(0, 40).filter(x => x && Array.isArray(x.eintraege)).map(x => ({ id: kenn(x.id) || ZP.neueId(), name: txt(x.name, 40) || "Plan", start: /^\d\d:\d\d$/.test(x.start) ? x.start : "00:00", pause: ZP.clamp(Number(x.pause) || 0, 0, 60), lunte: ZP.clamp(Number(x.lunte) || 0, 0, 20), personen: ZP.clamp(Math.round(Number(x.personen)) || 1, 1, 3), stil: Object.hasOwn(ZP.STILE, x.stil) ? x.stil : undefined, leer: (Array.isArray(x.leer) ? x.leer : []).slice(0, 30).map(l => ({ name: txt(l && l.name, 30), pos: ZP.clamp(Math.round(Number(l && l.pos)) || 0, 0, 3000) })).filter(l => l.name),
    eintraege: x.eintraege.slice(0, 3000).filter(e => e && da.has(kenn(e.artikel))).map(e => { const n = { id: kenn(e.id) || ZP.neueId(), artikel: kenn(e.artikel), anzahl: Math.round(zahl(e.anzahl, 1, 5000) || 1), phase: txt(e.phase, 30) }; if (e.mit) n.mit = true; if (e.mit && e.auto) n.auto = true; const v = Number(e.versatz); if (v && isFinite(v)) n.versatz = ZP.clamp(v, -60, 3600); if (zahl(e.takt, 1, 60)) n.takt = zahl(e.takt, 1, 60); if (zahl(e.dauer, 1, 900)) n.dauer = zahl(e.dauer, 1, 900); return n; }) }));
  plaene.forEach(pl => ZP.zusammen(pl, ZP.gliedern(pl)));
  const haken = {}; for (const k of Object.keys(d.h || {}).slice(0, 300)) if (d.h[k]) haken[kenn(k)] = true;
  return { bestand, plaene, aktiv: plaene.some(p => p.id === d.a) ? d.a : (plaene[0] || {}).id || null, haken, eigene: (Array.isArray(d.e) ? d.e : []).slice(0, 100).map(e => ({ id: kenn(e && e.id) || ZP.neueId(), text: txt(e && e.text, 120) })).filter(e => e.text) };
}
function uebernehmen(d) {
  const machen = () => { zu(); S.tab = d.plaene.length ? "plan" : "bestand"; aendern(() => { Object.assign(S, d); S.live = null; }, "Daten übernommen"); bilderMerken(); };
  const was = `${mehr(d.bestand.length, "Artikel", "Artikel")} und ${mehr(d.plaene.length, "Plan", "Pläne")}`;
  if (!S.bestand.length && !S.plaene.length) machen();
  else frage("Daten übernehmen?", `Gefunden: ${was}. Sie ersetzen alles, was jetzt auf diesem Gerät eingetragen ist.`, "Übernehmen", machen);
}
async function kopieren(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (_) { const a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; ($("dialog[open]") || document.body).append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} a.remove(); return ok; }
}
function zeigeDaten() {
  blatt(`${kopf("Daten und Übertragen")}<div class="blattinhalt">
    <h3 style="margin-top:4px">Auf ein anderes Gerät</h3><p class="leise" style="margin:5px 0 10px">Bestand und Pläne liegen nur auf diesem Gerät. Mit dem Link holst du sie aufs Handy oder auf den Mac. Eigene Fotos sind nur in der Sicherungsdatei dabei.</p>
    <div class="reihe"><button class="k haupt" id="d-teilen" ${S.bestand.length ? "" : "disabled"}>Link senden</button><button class="k" id="d-kopie" ${S.bestand.length ? "" : "disabled"}>Link kopieren</button></div>
    <label class="feld" style="margin-top:20px"><span>Link von einem anderen Gerät einfügen</span><textarea id="d-text" placeholder="https://…" autocapitalize="off" spellcheck="false"></textarea></label><button class="k breit" id="d-rein" style="margin-top:8px">Übernehmen</button>
    <h3 style="margin-top:26px">Sicherung</h3><div class="reihe" style="margin-top:9px"><button class="k" id="d-datei">Datei speichern</button><label class="k" style="position:relative;overflow:hidden">Datei laden<input type="file" id="d-lade" accept=".json,application/json" style="position:absolute;inset:0;opacity:0;font-size:0" aria-label="Sicherungsdatei laden"></label></div>
    <h3 style="margin-top:26px">Aufräumen</h3><div class="reihe" style="margin-top:9px"><button class="k" data-a="beispiel">Beispiel laden</button><button class="k weg" id="d-weg">Alles löschen</button></div>
    <p class="leise klein" style="margin-top:24px">Produktdaten stammen von den Seiten der Hersteller und Händler (Stand 23.12.2026). Werte mit ≈ sind geschätzt. Verbindlich ist immer das Etikett auf dem Artikel.</p></div>`);
  const link = async () => location.origin + location.pathname + "#d=" + (await packen(kurz(false)));
  $("#d-teilen").onclick = async () => { const url = await link(); if (navigator.share) { try { await navigator.share({ title: "Mein Zündplan", url }); return; } catch (e) { if (e.name === "AbortError") return; } } hinweis((await kopieren(url)) ? "Link kopiert, jetzt z. B. per Nachricht schicken" : "Kopieren hat nicht geklappt"); };
  $("#d-kopie").onclick = async () => hinweis((await kopieren(await link())) ? "Link kopiert" : "Kopieren hat nicht geklappt");
  $("#d-rein").onclick = async () => { const t = $("#d-text").value; if (!t.trim()) { hinweis("Füg zuerst den Link ein."); return; } try { uebernehmen(await auspacken(t)); } catch (_) { hinweis("Der Link ist unvollständig oder nicht von dieser App."); } };
  $("#d-datei").onclick = () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([JSON.stringify(kurz(true))], { type: "application/json" })); a.href = u; a.download = "zuendplan-sicherung.json"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); hinweis("Sicherung gespeichert"); };
  $("#d-lade").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return; try { uebernehmen(pruefen(JSON.parse(await f.text()))); } catch (_) { hinweis("Das ist keine Sicherung dieser App."); } };
  $("#d-weg").onclick = () => frage("Alles löschen?", "Bestand, Pläne und Checkliste auf diesem Gerät werden gelöscht.", "Alles löschen", () => { zu(); aendern(() => { S = Object.assign(LEER(), { ton: S.ton, ansage: S.ansage }); }, "Alles gelöscht"); }, true);
}

// ---------- Klicks ----------
const TUN = {
  zu: b => schliessen(b.closest("dialog")), katalog: () => zeigeKatalog(), eigener: b => zeigeArtikel(null, b.dataset.name), infos: b => { const t = b.closest("#treffer"); if (t) suche.y = t.scrollTop; zeigeInfos(b.dataset.id, t && (() => zeigeKatalog(true))); }, neue: zeigeNeue, "neuer-fertigplan": () => zeigeNeuenPlan(), "fertigplan-weg": () => aendern(() => { S.planGesehen = NEU.plan.stand; }, "Ausgeblendet"), "neue-weg": () => aendern(() => { S.neuGesehen = NEU.stand; }, "Ausgeblendet"),
  mehr: b => { menge(b.dataset.id, 1); if (blattNeu) blattNeu(); }, weniger: b => { menge(b.dataset.id, -1); if (blattNeu) blattNeu(); },
  beispiel: () => { const machen = () => { zu(); S.tab = "bestand"; aendern(() => { S.bestand = BEISPIEL.map(([id, n]) => Object.assign({}, KAT.get(id), { menge: n })); S.plaene = []; S.aktiv = null; S.live = null; }, "Beispiel geladen"); bilderMerken(); }; if (S.bestand.length) frage("Beispiel laden?", "Das Beispiel ersetzt deinen Bestand und deine Pläne.", "Beispiel laden", machen); else machen(); },
  "neuer-plan": zeigeVorschlag, "leerer-plan": () => { zu(); S.tab = "plan"; aendern(() => anlegen({}, "Mein Plan"), "Leerer Plan angelegt"); scrollTo(0, 0); },
  planwahl: b => { S.aktiv = b.dataset.id; sichern(); zeichnen(); }, planmenue: zeigePlanMenue, planopt: zeigePlanOpt, eintrag: b => zeigeEintrag(b.dataset.id), dazu: b => dazu(b.dataset.id), "ab-weg": b => aendern(() => { const pl = plan(), abs = ZP.gliedern(pl); abs.splice(+b.dataset.ab, 1); ZP.zusammen(pl, abs); }, "Abschnitt entfernt"), drucken,
  abspielen: () => { if (!himmel) return; if (himmel.laeuft) { himmel.stop(); himmel.beiZeit(himmel.t); } else himmel.start(); }, tempo: b => { tempo = { 1: 4, 4: 10, 10: 1 }[tempo]; if (himmel) himmel.tempo = tempo; b.textContent = "Tempo " + tempo + "×"; },
  live: () => liveStart(false), probe: () => liveStart(true), "live-zu": liveZu,
  "live-jetzt": () => {
    const erste = () => liveZeilen().zeilen.filter(r => r.zuenden > liveT()).sort((a, b) => a.zuenden - b.zuenden)[0], n = erste(); if (!n) return;
    const tun = () => { liveWeiterlaufen(); const r = erste(); if (r) liveSchieben(liveT() - r.zuenden); liveNeu(); };
    if (!S.live.probe && n.nr === 1 && n.zuenden - liveT() > 60) frage("Schon jetzt starten?", "Die Show beginnt dann sofort und wartet nicht bis zum geplanten Beginn.", "Jetzt starten", tun); else tun();
  },
  "live-spaeter": () => { liveSchieben(10); gesagt = new Set([...gesagt].filter(k => k[0] === "z")); liveNeu(); },
  "live-pause": () => { if (S.live.pause) liveWeiterlaufen(); else S.live.pause = Date.now(); liveNeu(); },
  "eigen-weg": b => { const y = scrollY; aendern(() => { S.eigene = S.eigene.filter(e => e.id !== b.dataset.id); delete S.haken[b.dataset.id]; }, "Punkt gelöscht"); scrollTo(0, y); },
  "haken-leer": () => aendern(() => { S.haken = {}; }, "Haken entfernt"), daten: zeigeDaten,
};
document.addEventListener("click", e => {
  const t = e.target.closest("[data-tab]"); if (t) return tab(t.dataset.tab);
  const b = e.target.closest("[data-a]"); if (b && !b.disabled && TUN[b.dataset.a]) { if (b.closest("label") && b.type === "button") e.preventDefault(); const { a, id } = b.dataset; TUN[a](b);
    // Nach dem Neuzeichnen denselben Knopf wieder fokussieren, damit die Tastatur nicht von vorn anfängt
    if (id && !b.isConnected && (document.activeElement === document.body || document.activeElement.tagName === "DIALOG")) { const n = $$(`[data-a="${a}"]`, $$("dialog[open]").pop() || document).find(x => x.dataset.id === id); if (n) n.focus({ preventScroll: true }); } }
});
document.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.haken; if (!k) return; if (e.target.checked) S.haken[k] = true; else delete S.haken[k]; sichern(); const y = scrollY; zeichnen(); scrollTo(0, y); const n = $(`[data-haken="${k}"]`); if (n) n.focus({ preventScroll: true }); });

// ---------- Start ----------
async function ausLink() { if (!location.hash.startsWith("#d=")) return; const h = location.hash; history.replaceState(null, "", location.pathname); try { uebernehmen(await auspacken(h)); } catch (_) { hinweis("Der Link ist unvollständig. Bitte noch einmal kopieren."); } }
addEventListener("hashchange", ausLink);
addEventListener("storage", e => { if (e.key === SCHLUESSEL && $("#live").hidden && !$("dialog[open]")) { S = laden(); zeichnen(); } });
if (S.live && (!livePlan() || liveT() > liveZeilen().dauer)) S.live = null;
auffrischen(); sichern(); zeichnen(); ausLink();
// Nach dem Neuladen mitten in der Show gleich wieder dort weitermachen
if (S.live && liveZeilen().zeilen.some(r => r.zuenden - liveT() < 600)) liveOeffnen();
// Töne darf der Browser erst nach einer Berührung abspielen
document.addEventListener("pointerdown", () => { if (ton && ton.state !== "running" && !$("#live").hidden) ton.resume(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
// Neue Version: von selbst neu laden, sobald gerade nichts offen ist und niemand tippt. Während der Show nie.
let zuletzt = 0, neuUhr;
for (const n of ["pointerdown", "pointermove", "keydown", "input", "scroll"]) addEventListener(n, () => { zuletzt = Date.now(); }, { capture: true, passive: true });
const beschaeftigt = () => !$("#live").hidden || (S.live && liveT() > -600) || $("dialog[open]") || !$("#hinweis").hidden || !$("#speicher").hidden || (himmel && himmel.laeuft)
  || ($("#eigen-text") && $("#eigen-text").value) || /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && document.activeElement.type !== "checkbox" || Date.now() - zuletzt < 3000;
function erneuern() {
  clearTimeout(neuUhr);
  // höchstens einmal pro Minute, falls der Server kurz abwechselnd alte und neue Dateien schickt
  neuUhr = setTimeout(() => { if (beschaeftigt() || Date.now() - (sessionStorage.neugeladen || 0) < 60000) return erneuern(); try { sessionStorage.neugeladen = Date.now(); } catch (_) { return; } location.reload(); }, 1500);
}
// Die Nachricht vom Service Worker kann beim Laden verloren gehen, und manchmal bleibt der neue in der Warteschlange hängen. Deshalb schaut die Seite selbst nach.
const FASSUNG = 11; // gleiche Zahl wie in sw.js
async function nachsehen() {
  try {
    const r = await navigator.serviceWorker.getRegistration(); if (!r) return;
    if (r.waiting) r.waiting.postMessage("los");
    else if (!r.installing && r.active && r.active.state === "activated" && (await caches.keys()).some(k => Number((/^zuendplan-v(\d+)$/.exec(k) || [])[1]) > FASSUNG)) erneuern();
  } catch (_) {}
}
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  for (const s of [3, 8, 13, 20, 60]) setTimeout(nachsehen, s * 1000);
  navigator.serviceWorker.addEventListener("message", e => { if (e.data === "neu") erneuern(); });
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(r => {
    if (r.active) r.active.postMessage("pruefen");
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { r.update().catch(() => {}); setTimeout(nachsehen, 8000); } });
  }).catch(() => {});
}
