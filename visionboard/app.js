// Vision Board – pro Jahr Ziele mit Bildern, Stand (Ziel / In Arbeit / Erreicht) und Rückblick.
// Daten: localStorage (Texte) + IndexedDB (eigene Fotos). Kein Server nötig.
const KEY = "visionboard-v1";
const $ = s => document.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = iso => iso ? new Date(iso + "T12:00").toLocaleDateString("de-DE", { day: "numeric", month: "long" }) : "";
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

// ---------- Bilder in IndexedDB ----------
const db = new Promise((res, rej) => {
  const r = indexedDB.open("visionboard", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("img");
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
});
const imgStore = async (mode) => (await db).transaction("img", mode).objectStore("img");
const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const imgPut = async (id, data) => req((await imgStore("readwrite")).put(data, id));
const imgGet = async id => req((await imgStore("readonly")).get(id));
const imgDel = async id => req((await imgStore("readwrite")).delete(id));
const imgCache = new Map();
async function imgUrl(g) {
  if (!g.photo) return artFor(g.cat, g.id, g.emoji);
  if (!imgCache.has(g.id)) imgCache.set(g.id, await imgGet(g.id) || null);
  return imgCache.get(g.id) || artFor(g.cat, g.id, g.emoji);
}
function shrink(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const max = 1200, k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.82));
      };
      im.onerror = rej; im.src = fr.result;
    };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}

// ---------- Vorlage ----------
function template() {
  const g = (title, cat, status, date, note, emoji) => ({ id: uid(), title, cat, status, date: date || "", note: note || "", emoji: emoji || "", photo: false, example: true });
  return {
    cur: "2026",
    years: {
      "2026": {
        motto: "Dieses Jahr mache ich, statt nur zu planen.",
        words: "Gesund · Mutig · Frei",
        lesson: "",
        goals: [
          g("10 kg leichter & fitter", "gesundheit", "arbeit", "", "Dreimal die Woche Sport, abends kein Zucker.", "🏃"),
          g("Notgroschen: 3 Monatsgehälter", "finanzen", "erreicht", "2026-09-30", "Dauerauftrag am 1. jeden Monats."),
          g("KAWA: 2 neue Objekte", "beruf", "erreicht", "2026-06-12", "", "🔑"),
          g("Urlaub am Meer mit der Familie", "reisen", "erreicht", "2026-07-20", "", "🏖️"),
          g("Hecht über 1 m fangen", "hobby", "ziel", "", "Plauer See, Herbst.", "🐟"),
          g("Jeden Sonntag Familienzeit", "familie", "arbeit", "", "Handy aus, gemeinsam essen."),
          g("Garten neu anlegen", "zuhause", "ziel", "", "", "🌻"),
          g("12 Bücher lesen", "ich", "arbeit", "", "Ein Buch pro Monat.", "📚"),
          g("Eigene App gebaut", "ich", "erreicht", "2026-12-09", "Petri – Fangbuch MV ist online.", "📱"),
        ],
      },
      "2027": { motto: "", words: "", lesson: "", goals: [] },
    },
  };
}

// ---------- Zustand ----------
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch { S = null; }
if (!S || !S.years) S = template();
if (!S.years[S.cur]) S.cur = Object.keys(S.years).sort().at(-1);
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const Y = () => S.years[S.cur];
let filter = "alle", layout = localStorage.getItem(KEY + "-layout") || "collage";

function toast(t) { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2200); }

// ---------- Darstellung ----------
function renderYears() {
  const ys = Object.keys(S.years).sort();
  $("#years").innerHTML = ys.map(y => `<button class="chip ${y === S.cur ? "on" : ""}" data-year="${y}">${y}</button>`).join("")
    + `<button class="chip add" data-action="add-year" aria-label="Neues Jahr">+</button>`;
}

function renderHero() {
  const y = Y(), goals = y.goals, done = goals.filter(g => g.status === "erreicht").length;
  $("#hero-year").textContent = S.cur;
  $("#motto").value = y.motto || ""; fitMotto(); $("#words").value = y.words || ""; $("#lesson").value = y.lesson || "";
  const pct = goals.length ? Math.round(done / goals.length * 100) : 0;
  $("#ring").style.setProperty("--p", pct);
  $("#ring").innerHTML = `<b>${done}<small>/${goals.length}</small></b><span>erreicht</span>`;
  $("#review-year").textContent = S.cur;
}

function statusBadge(g) {
  if (g.status === "erreicht") return `<span class="badge done">✓ Erreicht${g.date ? " · " + esc(fmtDate(g.date)) : ""}</span>`;
  if (g.status === "arbeit") return `<span class="badge work">In Arbeit</span>`;
  return `<span class="badge goal">Ziel</span>`;
}

function card(g, i) {
  const cat = catById(g.cat);
  const tall = layout === "collage" && (hash(g.id) % 3 === 0) ? " tall" : "";
  return `<article class="card ${g.status}${tall}" data-id="${g.id}" style="--cat:${cat.c[1]}" tabindex="0">
    <img alt="" data-img="${g.id}" src="${artFor(g.cat, g.id, g.emoji)}">
    <div class="shade"></div>
    <span class="tag">${cat.icon} ${esc(cat.name)}</span>
    <button class="tick" data-tick="${g.id}" aria-label="${g.status === "erreicht" ? "Als offen markieren" : "Als erreicht abhaken"}">${g.status === "erreicht" ? "✓" : ""}</button>
    <div class="txt">
      ${statusBadge(g)}
      <h3>${esc(g.title)}</h3>
      ${g.note ? `<p>${esc(g.note)}</p>` : ""}
    </div>
    ${g.status === "erreicht" ? `<div class="stamp">geschafft</div>` : ""}
  </article>`;
}

function visible() {
  return Y().goals.filter(g => filter === "alle" || (filter === "erreicht" ? g.status === "erreicht" : g.status !== "erreicht"));
}

function renderBoard() {
  const goals = visible(), b = $("#board");
  b.className = "board-" + layout;
  if (!Y().goals.length) {
    b.innerHTML = `<div class="empty"><h3>${S.cur} ist noch leer</h3><p class="muted">Wähle einen Bereich und lege dein erstes Ziel an.</p>
      <div class="cat-pick">${CATS.map(c => `<button class="catbtn" data-newcat="${c.id}" style="--cat:${c.c[1]}"><span>${c.icon}</span>${esc(c.name)}</button>`).join("")}</div></div>`;
    return;
  }
  if (!goals.length) { b.innerHTML = `<p class="muted center">Hier ist gerade nichts. Anderen Filter wählen.</p>`; return; }
  if (layout === "collage") {
    b.innerHTML = `<div class="collage">${goals.map(card).join("")}</div>`;
  } else {
    b.innerHTML = CATS.map(c => {
      const gs = goals.filter(g => g.cat === c.id);
      const done = gs.filter(g => g.status === "erreicht").length;
      return `<section class="area" style="--cat:${c.c[1]}">
        <h2><span>${c.icon}</span> ${esc(c.name)} <small>${gs.length ? `${done}/${gs.length} erreicht` : ""}</small>
          <button class="btn small ghost" data-newcat="${c.id}">+ Ziel</button></h2>
        ${gs.length ? `<div class="row">${gs.map(card).join("")}</div>` : `<p class="muted small none">Noch kein Ziel in diesem Bereich.</p>`}
      </section>`;
    }).join("");
  }
  // eigene Fotos nachladen
  goals.filter(g => g.photo).forEach(async g => { const el = b.querySelector(`[data-img="${g.id}"]`); if (el) el.src = await imgUrl(g); });
}

function renderTimeline() {
  const done = Y().goals.filter(g => g.status === "erreicht").sort((a, b) => (a.date || "9").localeCompare(b.date || "9"));
  $("#timeline").innerHTML = done.length
    ? done.map(g => `<li data-id="${g.id}"><time>${g.date ? esc(fmtDate(g.date)) : "ohne Datum"}</time><b>${catById(g.cat).icon} ${esc(g.title)}</b></li>`).join("")
    : `<li class="muted">Noch nichts abgehakt. Das kommt!</li>`;
}

function render() {
  renderYears(); renderHero(); renderBoard(); renderTimeline();
  document.querySelectorAll("#filter button").forEach(b => b.classList.toggle("on", b.dataset.f === filter));
  document.querySelectorAll("#layout button").forEach(b => b.classList.toggle("on", b.dataset.l === layout));
}

// ---------- Ziel bearbeiten ----------
const dlg = $("#dlg"), form = $("#form"), F = form.elements;
let editing = null, pendingPhoto; // undefined = unverändert, null = entfernen, string = neues Bild
$("#cat-select").innerHTML = CATS.map(c => `<option value="${c.id}">${c.icon} ${esc(c.name)}</option>`).join("");

function setStatus(s) {
  form.dataset.status = s;
  document.querySelectorAll("#status-seg button").forEach(b => b.classList.toggle("on", b.dataset.s === s));
  $("#date-wrap").hidden = s !== "erreicht";
  if (s === "erreicht" && !F.date.value) F.date.value = today();
}
async function previewPic() {
  const g = editing || {};
  let src;
  if (typeof pendingPhoto === "string") src = pendingPhoto;
  else if (pendingPhoto === null || !g.photo) src = artFor(F.cat.value, g.id || "neu", g.emoji);
  else src = await imgUrl(g);
  $("#pic-img").style.backgroundImage = `url("${src}")`;
  $("#pic-clear").hidden = !(typeof pendingPhoto === "string" || (pendingPhoto === undefined && g.photo));
}
function openGoal(g, cat) {
  editing = g; pendingPhoto = undefined;
  form.reset();
  $("#dlg-title").textContent = g ? "Ziel bearbeiten" : `Neues Ziel für ${S.cur}`;
  F.title.value = g?.title || "";
  F.cat.value = g?.cat || cat || "gesundheit";
  F.note.value = g?.note || "";
  F.date.value = g?.date || "";
  setStatus(g?.status || "ziel");
  $("#del").hidden = !g;
  previewPic();
  dlg.showModal();
  if (!g) setTimeout(() => F.title.focus(), 50);
}
$("#dlg-x").addEventListener("click", () => dlg.close());
$("#status-seg").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setStatus(b.dataset.s); });
F.cat.addEventListener("change", previewPic);
$("#file").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  try { pendingPhoto = await shrink(f); previewPic(); } catch { toast("Bild konnte nicht gelesen werden"); }
  e.target.value = "";
});
$("#pic-clear").addEventListener("click", () => { pendingPhoto = null; previewPic(); });
$("#del").addEventListener("click", async () => {
  if (!editing || !confirm(`„${editing.title}“ löschen?`)) return;
  Y().goals = Y().goals.filter(g => g !== editing);
  if (editing.photo) { await imgDel(editing.id); imgCache.delete(editing.id); }
  save(); dlg.close(); render(); toast("Gelöscht");
});
form.addEventListener("submit", async e => {
  if (e.submitter?.value !== "save") return;
  e.preventDefault();
  if (!F.title.value.trim()) { F.title.focus(); return; }
  const g = editing || { id: uid(), photo: false, emoji: "" };
  const catChanged = editing && editing.cat !== F.cat.value;
  Object.assign(g, {
    title: F.title.value.trim(), cat: F.cat.value, note: F.note.value.trim(),
    status: form.dataset.status, date: form.dataset.status === "erreicht" ? (F.date.value || today()) : "",
  });
  if (catChanged) g.emoji = "";
  delete g.example;
  if (typeof pendingPhoto === "string") {
    try { await imgPut(g.id, pendingPhoto); imgCache.set(g.id, pendingPhoto); g.photo = true; }
    catch { toast("Bild zu groß zum Speichern"); }
  } else if (pendingPhoto === null && g.photo) { await imgDel(g.id); imgCache.delete(g.id); g.photo = false; }
  if (!editing) Y().goals.push(g);
  save(); dlg.close(); render();
  toast(editing ? "Gespeichert" : "Ziel angelegt");
});

// ---------- Klicks ----------
document.addEventListener("click", async e => {
  const t = e.target;
  const tick = t.closest("[data-tick]");
  if (tick) {
    const g = Y().goals.find(x => x.id === tick.dataset.tick);
    if (g.status === "erreicht") { g.status = g.prev || "ziel"; g.date = ""; toast("Wieder offen"); }
    else { g.prev = g.status; g.status = "erreicht"; g.date = today(); toast("🎉 Geschafft!"); }
    save(); render(); return;
  }
  const yb = t.closest("[data-year]"); if (yb) { S.cur = yb.dataset.year; save(); render(); return; }
  const nc = t.closest("[data-newcat]"); if (nc) { openGoal(null, nc.dataset.newcat); return; }
  const c = t.closest(".card, .timeline li[data-id]");
  if (c) { openGoal(Y().goals.find(x => x.id === c.dataset.id)); return; }
  const f = t.closest("#filter button"); if (f) { filter = f.dataset.f; render(); return; }
  const l = t.closest("#layout button"); if (l) { layout = l.dataset.l; localStorage.setItem(KEY + "-layout", layout); render(); return; }
  const a = t.closest("[data-action]")?.dataset.action;
  if (!a) return;
  if (a === "new") openGoal(null);
  if (a === "menu") $("#menu").showModal();
  if (a === "add-year") {
    const next = String(Math.max(...Object.keys(S.years).map(Number)) + 1);
    const y = prompt("Welches Jahr anlegen?", next);
    if (!y || !/^\d{4}$/.test(y.trim())) return;
    if (!S.years[y]) S.years[y] = { motto: "", words: "", lesson: "", goals: [] };
    S.cur = y.trim(); save(); $("#menu").close(); render(); toast(`${S.cur} angelegt`);
  }
  if (a === "carry") {
    const next = String(+S.cur + 1);
    const have = new Set((S.years[next]?.goals || []).map(g => g.from).filter(Boolean));
    const open = Y().goals.filter(g => g.status !== "erreicht" && !have.has(g.id));
    if (!open.length) { toast(have.size ? "Schon alles übernommen" : "Keine offenen Ziele"); return; }
    if (!confirm(`${open.length} offene Ziele nach ${next} übernehmen?`)) return;
    S.years[next] ??= { motto: "", words: "", lesson: "", goals: [] };
    for (const g of open) {
      const n = { ...g, id: uid(), from: g.id, status: "ziel", date: "" };
      if (g.photo) { const d = await imgGet(g.id); if (d) await imgPut(n.id, d); else n.photo = false; }
      S.years[next].goals.push(n);
    }
    S.cur = next; save(); $("#menu").close(); render(); toast(`${open.length} Ziele übernommen`);
  }
  if (a === "del-year") {
    if (Object.keys(S.years).length < 2) { toast("Das letzte Jahr bleibt stehen"); return; }
    if (!confirm(`Jahr ${S.cur} mit allen Zielen löschen?`)) return;
    for (const g of Y().goals) if (g.photo) await imgDel(g.id);
    delete S.years[S.cur]; S.cur = Object.keys(S.years).sort().at(-1); save(); $("#menu").close(); render();
  }
  if (a === "export") {
    const out = structuredClone(S); out.images = {};
    for (const y of Object.values(S.years)) for (const g of y.goals) if (g.photo) out.images[g.id] = await imgGet(g.id);
    const blob = new Blob([JSON.stringify(out)], { type: "application/json" });
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `visionboard-${today()}.json` });
    link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    $("#menu").close(); toast("Sicherung heruntergeladen");
  }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList?.contains("card")) e.target.click(); });

$("#import").addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d.years) throw 0;
    if (!confirm("Aktuelles Board durch die Sicherung ersetzen?")) return;
    for (const [id, data] of Object.entries(d.images || {})) if (data) await imgPut(id, data);
    delete d.images; imgCache.clear(); S = d; save(); $("#menu").close(); render(); toast("Sicherung geladen");
  } catch { toast("Datei ist keine Vision-Board-Sicherung"); }
});

function fitMotto() { const m = $("#motto"); m.style.height = "auto"; m.style.height = m.scrollHeight + "px"; }
$("#motto").addEventListener("input", fitMotto); addEventListener("resize", fitMotto);
$("#motto").addEventListener("keydown", e => { if (e.key === "Enter") e.preventDefault(); });
// Texte im Kopf und Rückblick speichern
for (const [sel, key] of [["#motto", "motto"], ["#words", "words"], ["#lesson", "lesson"]])
  $(sel).addEventListener("input", e => { Y()[key] = e.target.value; save(); });

render();
