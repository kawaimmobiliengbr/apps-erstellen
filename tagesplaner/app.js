// Tagesplan – Tagesstruktur mit Tag-, Wochen-, Monats- und Jahresansicht.
// Alles läuft im Browser, Daten liegen im localStorage dieses Geräts.
"use strict";

/* ---------- Datum-Helfer ---------- */
const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const startOfWeek = d => addDays(d, -((d.getDay() + 6) % 7)); // Montag
const toMin = t => { if (!t) return null; const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmtMin = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
const todayStr = () => iso(new Date());
const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const WDL = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
const MON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const MONS = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."];
function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 864e5 + 1) / 7);
}
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isDesk = () => matchMedia("(min-width: 900px)").matches;

/* ---------- Speicher ---------- */
const KEY = "tagesplan-v1";
const DEFAULT_PREFS = { view: "day", filter: "all", showLand: true, showKein: true, dayStart: 6 };
let S;
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { S = {}; }
  S.entries = S.entries || [];
  S.prefs = Object.assign({}, DEFAULT_PREFS, S.prefs || {});
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); if (typeof Sync !== "undefined") Sync.changed(); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- Feiertage ---------- */
function holidays(ds) {
  return Holidays.on(ds).filter(h => h.mv || (h.kind === "land" && S.prefs.showLand) || (h.kind === "kein" && S.prefs.showKein));
}
const isFreeMV = ds => Holidays.on(ds).some(h => h.mv);

/* ---------- Wiederholungen ---------- */
function occursOn(e, ds) {
  if (ds < e.date) return false;
  if (e.exdates && e.exdates.includes(ds)) return false;
  const r = e.repeat || { type: "none" };
  if (r.type === "none") return ds === e.date;
  if (r.until && ds > r.until) return false;
  if (r.skipHol && isFreeMV(ds)) return false;
  const d = parse(ds), s = parse(e.date);
  switch (r.type) {
    case "daily": return true;
    case "weekly": {
      if (!(r.days || []).includes(d.getDay())) return false;
      const weeks = Math.round((startOfWeek(d) - startOfWeek(s)) / (7 * 864e5));
      return weeks % (r.interval || 1) === 0;
    }
    case "monthly": return d.getDate() === s.getDate();
    case "yearly": return d.getDate() === s.getDate() && d.getMonth() === s.getMonth();
  }
  return false;
}
const passFilter = e => S.prefs.filter === "all" || e.cat === S.prefs.filter;

// Alle Einträge eines Tages, inkl. Zeiten in Minuten.
function occurrences(ds, { all = false } = {}) {
  const out = [];
  for (const e of S.entries) {
    if (!all && !passFilter(e)) continue;
    if (!occursOn(e, ds)) continue;
    let s = e.allDay ? null : toMin(e.start), en = e.allDay ? null : toMin(e.end);
    if (s != null && (en == null || en <= s)) en = en == null ? s + (e.type === "task" ? 30 : 60) : 24 * 60;
    if (en != null) en = Math.min(en, 24 * 60);
    out.push({ e, date: ds, s, en, timed: s != null });
  }
  out.sort((a, b) => (a.timed - b.timed) || ((a.s ?? 0) - (b.s ?? 0)) || a.e.title.localeCompare(b.e.title));
  return out;
}
// Überschneidungen: immer über alle Bereiche geprüft, damit man z. B. im Privat-Filter sieht, dass Arbeit kollidiert.
function clashesOn(ds) {
  const blocks = occurrences(ds, { all: true }).filter(o => o.timed && o.e.type === "block");
  const map = new Map();
  for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
    const a = blocks[i], b = blocks[j];
    if (a.s < b.en && b.s < a.en) {
      (map.get(a.e.id) || map.set(a.e.id, []).get(a.e.id)).push(b);
      (map.get(b.e.id) || map.set(b.e.id, []).get(b.e.id)).push(a);
    }
  }
  return map;
}
const isDone = (e, ds) => !!(e.done && e.done[ds]);

/* ---------- Zustand ---------- */
let cur = new Date(); cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate());
const view = $("#view");

function setView(v) { S.prefs.view = v; save(); render(); }
function setFilter(f) { S.prefs.filter = f; save(); render(); }
function move(dir) {
  const v = S.prefs.view;
  if (v === "day") cur = addDays(cur, dir);
  else if (v === "week") cur = addDays(cur, 7 * dir);
  else if (v === "month") cur = new Date(cur.getFullYear(), cur.getMonth() + dir, 1);
  else cur = new Date(cur.getFullYear() + dir, 0, 1);
  render();
}
function goDay(ds) { cur = parse(ds); setView("day"); }

/* ---------- Bausteine ---------- */
function holChips(ds, short = false) {
  return holidays(ds).map(h => `<span class="hol ${h.mv ? "mv" : h.kind}" title="${esc(h.name)} – ${h.mv ? "gesetzlicher Feiertag in MV, arbeitsfrei" : esc(h.where) + (h.kind === "land" ? " (in MV kein Feiertag)" : "")}">${esc(short ? h.name.replace("Internationaler ", "").replace("Tag der Deutschen Einheit", "Dt. Einheit") : h.name)}${!short && h.mv ? ' <em>frei in MV</em>' : ""}${!short && !h.mv ? ` <em>${h.kind === "land" ? "nicht in MV" : "kein Feiertag"}</em>` : ""}</span>`).join("");
}
function timeLabel(o) { return o.timed ? `${fmtMin(o.s)}${o.e.type === "task" && !o.e.end ? "" : "–" + fmtMin(o.en)}` : "ganztägig"; }
function itemLine(o, clashes) {
  const c = clashes && clashes.get(o.e.id);
  const task = o.e.type === "task";
  return `<div class="line ${o.e.cat} ${c ? "is-clash" : ""} ${task && isDone(o.e, o.date) ? "done" : ""}" data-open="${o.e.id}" data-date="${o.date}">
    ${task ? `<input type="checkbox" data-done="${o.e.id}" data-date="${o.date}" ${isDone(o.e, o.date) ? "checked" : ""} aria-label="erledigt">` : `<i class="bar"></i>`}
    <span class="t">${timeLabel(o)}</span>
    <span class="n">${esc(o.e.title)}${o.e.repeat && o.e.repeat.type !== "none" ? ' <small title="wiederholt sich">↻</small>' : ""}</span>
    ${c ? `<span class="warn" title="Überschneidet sich mit ${esc(c.map(x => x.e.title).join(", "))}">⚠︎</span>` : ""}
  </div>`;
}
function clashBanner(ds) {
  const map = clashesOn(ds); const seen = new Set(); const pairs = [];
  for (const [id, list] of map) for (const o of list) {
    const k = [id, o.e.id].sort().join("|"); if (seen.has(k)) continue; seen.add(k);
    const a = S.entries.find(x => x.id === id);
    const oa = occurrences(ds, { all: true }).find(x => x.e.id === id);
    pairs.push(`<b>${esc(a.title)}</b> (${timeLabel(oa)}) und <b>${esc(o.e.title)}</b> (${timeLabel(o)})`);
  }
  return pairs.length ? `<div class="banner clash">⚠︎ Überschneidung: ${pairs.join("; ")}</div>` : "";
}

// Spalten für überlappende Blöcke berechnen.
function layoutColumns(items) {
  const sorted = [...items].sort((a, b) => a.s - b.s || b.en - a.en);
  let group = [], groupEnd = -1; const res = [];
  const flush = () => {
    const cols = [];
    for (const it of group) {
      let c = cols.findIndex(end => end <= it.s);
      if (c < 0) { c = cols.length; cols.push(0); }
      cols[c] = it.en; it.col = c;
    }
    for (const it of group) { it.cols = cols.length; res.push(it); }
    group = [];
  };
  for (const it of sorted) {
    if (group.length && it.s >= groupEnd) { flush(); groupEnd = -1; }
    group.push(it); groupEnd = Math.max(groupEnd, it.en);
  }
  if (group.length) flush();
  return res;
}
const HOUR = () => (isDesk() ? 48 : 52);
function timeColumn(ds, clashes, compact) {
  const H = HOUR();
  const all = occurrences(ds);
  const occ = all.filter(o => o.timed);
  const blocks = layoutColumns(occ.filter(o => o.e.type === "block"));
  // Aufgaben in den passenden Block legen: mit Uhrzeit in den Block, der dann läuft;
  // ohne Uhrzeit in den längsten Block des gleichen Bereichs (z. B. Arbeit).
  const loose = [];
  const roomy = b => (b.en - b.s) / 60 * H > 80; // nur Blöcke mit Platz für eine Aufgabenliste
  for (const t of all.filter(o => o.e.type === "task")) {
    let host;
    if (t.timed) host = blocks.filter(roomy).filter(b => t.s >= b.s && t.s < b.en).sort((a, b) => (b.e.cat === t.e.cat) - (a.e.cat === t.e.cat) || (a.en - a.s) - (b.en - b.s))[0];
    else host = blocks.filter(roomy).filter(b => b.e.cat === t.e.cat).sort((a, b) => (b.en - b.s) - (a.en - a.s))[0];
    if (host) (host.tasks = host.tasks || []).push(t);
    else if (t.timed) loose.push(t);
  }
  // Aufgaben ohne passenden Block stehen wie Termine linksbündig in der Spalte
  const laid = loose.length ? layoutColumns(blocks.concat(loose)) : blocks;
  let html = `<div class="col" data-col="${ds}" style="height:${24 * H}px">`;
  for (let h = 0; h < 24; h++) html += `<div class="hl" style="top:${h * H}px"></div>`;
  if (isFreeMV(ds)) html += `<div class="col-hol"></div>`;
  for (const o of laid) {
    const top = o.s / 60 * H, height = o.overlay ? 24 : Math.max((o.en - o.s) / 60 * H, 20);
    const w = 100 / o.cols;
    const pos = o.overlay ? "right:4px;width:min(62%, 260px)" : `left:calc(${o.col * w}% + 2px);width:calc(${w}% - 4px)`;
    const c = clashes.get(o.e.id);
    const task = o.e.type === "task";
    const tasks = (o.tasks || []).sort((a, b) => (a.timed - b.timed) || (a.s ?? 0) - (b.s ?? 0));
    html += `<div class="ev ${o.e.cat} ${task ? "task" : ""} ${c ? "is-clash" : ""} ${task && isDone(o.e, ds) ? "done" : ""} ${height < 34 ? "tiny" : ""}"
      style="top:${top}px;height:${height - 2}px;${pos}"
      data-open="${o.e.id}" data-date="${ds}" title="${esc(o.e.title)} ${timeLabel(o)}">
      <div class="ev-t">${task ? `<input type="checkbox" data-done="${o.e.id}" data-date="${ds}" ${isDone(o.e, ds) ? "checked" : ""}>` : ""}<b>${esc(o.e.title)}</b>${c ? ' <span class="warn">⚠︎</span>' : ""}</div>
      <div class="ev-s">${timeLabel(o)}${!compact && o.e.cat ? " · " + (o.e.cat === "arbeit" ? "Arbeit" : "Privat") : ""}</div>
      ${o.e.notes && height > (compact ? 90 : 50) ? `<div class="ev-n">${esc(o.e.notes)}</div>` : ""}
      ${tasks.length && height > 80 ? `<div class="ev-tasks">${tasks.map(t => `<div class="ev-task ${isDone(t.e, ds) ? "done" : ""}" data-open="${t.e.id}" data-date="${ds}" title="${esc(t.e.title)}"><input type="checkbox" data-done="${t.e.id}" data-date="${ds}" ${isDone(t.e, ds) ? "checked" : ""} aria-label="erledigt"><span class="tx">${t.timed && !compact ? `<span class="t">${fmtMin(t.s)}${t.e.end ? "–" + fmtMin(t.en) : ""} Uhr</span>` : ""}<span class="n">${esc(t.e.title)}</span></span></div>`).join("")}</div>` : ""}
    </div>`;
  }
  if (ds === todayStr()) {
    const n = new Date(); html += `<div class="now" style="top:${(n.getHours() * 60 + n.getMinutes()) / 60 * H}px"></div>`;
  }
  return html + "</div>";
}
function hoursGutter() {
  const H = HOUR(); let h = `<div class="gutter" style="height:${24 * H}px">`;
  for (let i = 1; i < 24; i++) h += `<span style="top:${i * H}px">${pad(i)}:00</span>`;
  return h + "</div>";
}
function scrollToHour() {
  const body = $(".grid-body", view); if (!body) return;
  const ds = S.prefs.view === "day" ? iso(cur) : null;
  let hour = S.prefs.dayStart;
  if (ds) { const f = occurrences(ds).find(o => o.timed); if (f) hour = Math.min(hour, Math.floor(f.s / 60)); }
  // Handy: Tagesraster scrollt in sich selbst; Mac: die ganze Ansicht scrollt
  const scroller = isDesk() ? view : $(".day .grid", view);
  if (!scroller) return;
  const sticky = ($(".grid-head", view)?.offsetHeight || 0) + ($(".grid-allday", view)?.offsetHeight || 0);
  const y = scroller.scrollTop + body.getBoundingClientRect().top - scroller.getBoundingClientRect().top + 10 + hour * HOUR() - sticky - 12;
  scroller.scrollTop = Math.max(0, y);
}

/* ---------- Ansichten ---------- */
function renderDay() {
  const ds = iso(cur);
  const all = occurrences(ds);
  const allday = all.filter(o => !o.timed && o.e.type === "block");
  const tasks = all.filter(o => o.e.type === "task");
  const timedBlocks = all.filter(o => o.timed && o.e.type === "block");
  const clashes = clashesOn(ds);
  // Ablauf mit freien Lücken
  let agenda = "", t = null;
  for (const o of timedBlocks) {
    if (t != null && o.s - t >= 15) agenda += `<div class="gap">frei ${fmtMin(t)}–${fmtMin(o.s)} <span>(${fmtDur(o.s - t)})</span></div>`;
    agenda += itemLine(o, clashes);
    t = Math.max(t ?? 0, o.en);
  }
  if (t != null && t < 24 * 60) agenda += `<div class="gap">ab ${fmtMin(t)} frei</div>`;
  const empty = !all.length;
  view.innerHTML = `
  <div class="day">
    <div class="day-top">
      ${holChips(ds)}
      ${clashBanner(ds)}
      ${allday.length ? `<div class="allday">${allday.map(o => itemLine(o, clashes)).join("")}</div>` : ""}
    </div>
    <div class="day-main">
      <div class="grid">
        <div class="grid-body">${hoursGutter()}${timeColumn(ds, clashes, false)}</div>
      </div>
      <div class="day-panel">
        ${Sync.enabled && !Sync.user && !S.prefs.hideLoginHint ? `<div class="empty hint"><b>Handy und Mac abgleichen</b><p>Melde dich in den Einstellungen an, dann sind deine Einträge auf allen Geräten gleich.</p><div class="acct-btns"><button class="btn small primary" data-action="settings">Anmelden</button><button class="btn small ghost" data-action="hidehint">Später</button></div></div>` : ""}
        ${empty ? `<div class="empty"><b>Noch nichts geplant.</b><p>Lege mit <b>+</b> deinen ersten Block an, zum Beispiel Arbeit von 6:30 bis 15:30, Mo–Fr. Oder lade in den Einstellungen eine Beispielwoche.</p></div>` : ""}
        <div class="card tasks-card">
          <h3>Aufgaben <span class="count">${tasks.filter(o => isDone(o.e, ds)).length}/${tasks.length}</span></h3>
          ${tasks.map(o => itemLine(o, null)).join("") || `<p class="muted small">Keine Aufgaben.</p>`}
          <form class="quick" data-quick="${ds}"><input placeholder="Aufgabe hinzufügen …" name="q" autocomplete="off"><button class="btn small">+</button></form>
        </div>
        ${timedBlocks.length ? `<div class="card agenda only-desk"><h3>Ablauf</h3>${agenda}</div>` : ""}
      </div>
    </div>
  </div>`;
}
function fmtDur(m) { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} Std.${r ? " " + r + " Min." : ""}` : `${r} Min.`; }

function renderWeek() {
  const mon = startOfWeek(cur);
  const days = [...Array(7)].map((_, i) => iso(addDays(mon, i)));
  const td = todayStr();
  if (isDesk()) {
    const clash = Object.fromEntries(days.map(d => [d, clashesOn(d)]));
    view.innerHTML = `
    <div class="week grid">
      <div class="grid-head">
        <div class="gutter-h"></div>
        ${days.map(d => { const x = parse(d); return `<div class="wh ${d === td ? "today" : ""} ${isFreeMV(d) ? "free" : ""}" data-goday="${d}"><span>${WD[x.getDay()]}</span><b>${x.getDate()}</b><div class="whol">${holChips(d, true)}</div></div>`; }).join("")}
      </div>
      <div class="grid-allday">
        <div class="gutter-h small muted">ganzt.</div>
        ${days.map(d => `<div class="wad">${occurrences(d).filter(o => !o.timed).map(o => itemLine(o, null)).join("")}</div>`).join("")}
      </div>
      <div class="grid-body">${hoursGutter()}${days.map(d => timeColumn(d, clash[d], true)).join("")}</div>
    </div>`;
  } else {
    view.innerHTML = `<div class="wlist">${days.map(d => {
      const x = parse(d), occ = occurrences(d), cl = clashesOn(d);
      return `<section class="wday ${d === td ? "today" : ""} ${isFreeMV(d) ? "free" : ""}">
        <header data-goday="${d}"><b>${WDL[x.getDay()]}</b> <span>${x.getDate()}. ${MONS[x.getMonth()]}</span><span class="go">›</span></header>
        ${holChips(d)}
        ${occ.map(o => itemLine(o, cl)).join("") || `<div class="muted small pad">Nichts geplant</div>`}
      </section>`;
    }).join("")}</div>`;
  }
}

function monthCells(y, m) {
  const first = new Date(y, m, 1), start = startOfWeek(first);
  const last = new Date(y, m + 1, 0);
  const n = Math.ceil(((last - start) / 864e5 + 1) / 7) * 7;
  return [...Array(n)].map((_, i) => addDays(start, i));
}
function renderMonth() {
  const y = cur.getFullYear(), m = cur.getMonth(), td = todayStr();
  const desk = isDesk(), max = desk ? 4 : 3;
  const cells = monthCells(y, m);
  view.innerHTML = `<div class="month">
    <div class="mhead">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(d => `<div>${d}</div>`).join("")}</div>
    <div class="mgrid" style="grid-template-rows:repeat(${cells.length / 7},1fr)">
    ${cells.map(d => {
      const ds = iso(d), occ = occurrences(ds), cl = clashesOn(ds);
      const hs = holidays(ds);
      return `<div class="mc ${d.getMonth() !== m ? "out" : ""} ${ds === td ? "today" : ""} ${isFreeMV(ds) ? "free" : ""} ${d.getDay() === 0 || d.getDay() === 6 ? "we" : ""}" data-goday="${ds}">
        <div class="mc-d"><span class="num">${d.getDate()}</span>${cl.size ? '<span class="warn" title="Überschneidung">⚠︎</span>' : ""}</div>
        ${hs.map(h => `<div class="mhol ${h.mv ? "mv" : h.kind}" title="${esc(h.name)}">${esc(h.name)}</div>`).join("")}
        ${occ.slice(0, max).map(o => `<div class="mi ${o.e.cat} ${o.e.type === "task" ? "task" : ""} ${o.e.type === "task" && isDone(o.e, ds) ? "done" : ""}" data-open="${o.e.id}" data-date="${ds}" title="${esc(timeLabel(o) + " " + o.e.title)}">${desk && o.timed ? `<span class="t">${fmtMin(o.s)}</span> ` : ""}${esc(o.e.title)}</div>`).join("")}
        ${occ.length > max ? `<div class="more">+${occ.length - max}</div>` : ""}
      </div>`;
    }).join("")}
    </div></div>`;
}

function renderYear() {
  const y = cur.getFullYear(), td = todayStr();
  const max = isDesk() ? 7 : 4;
  let html = `<div class="year">`;
  for (let m = 0; m < 12; m++) {
    const cells = monthCells(y, m);
    const notes = [];
    html += `<div class="ym ${y === new Date().getFullYear() && m === new Date().getMonth() ? "cur" : ""}"><h3 data-gomonth="${m}">${MON[m]}</h3>
      <div class="yd-head">${["M", "D", "M", "D", "F", "S", "S"].map(d => `<span>${d}</span>`).join("")}</div><div class="yd">`;
    for (const d of cells) {
      const ds = iso(d);
      if (d.getMonth() !== m) { html += `<span class="x"></span>`; continue; }
      const occ = occurrences(ds), hs = holidays(ds);
      const cats = new Set(occ.map(o => o.e.cat));
      const clash = clashesOn(ds).size > 0;
      for (const h of hs) if (h.mv || h.kind === "land") notes.push({ d, txt: h.name, cls: h.mv ? "mv" : "land" });
      for (const o of occ) if (!o.e.repeat || o.e.repeat.type === "none") notes.push({ d, txt: o.e.title, cls: o.e.cat });
      html += `<span class="${ds === td ? "today" : ""} ${isFreeMV(ds) ? "free" : ""} ${hs.some(h => h.kind === "land") ? "land" : ""} ${d.getDay() % 6 === 0 ? "we" : ""}" data-goday="${ds}" title="${esc(hs.map(h => h.name).concat(occ.map(o => o.e.title)).join(", "))}">${d.getDate()}<i>${cats.has("arbeit") ? '<b class="arbeit"></b>' : ""}${cats.has("privat") ? '<b class="privat"></b>' : ""}${clash ? '<b class="clash"></b>' : ""}</i></span>`;
    }
    html += `</div><ul class="ynotes">${notes.slice(0, max).map(n => `<li class="${n.cls}" data-goday="${iso(n.d)}"><span>${pad(n.d.getDate())}.</span> ${esc(n.txt)}</li>`).join("")}${notes.length > max ? `<li class="more">+${notes.length - max} weitere</li>` : ""}</ul></div>`;
  }
  view.innerHTML = html + "</div>";
}

function renderTitle() {
  const v = S.prefs.view, desk = isDesk();
  let t = "";
  if (v === "day") t = desk ? `${WDL[cur.getDay()]}, ${cur.getDate()}. ${MON[cur.getMonth()]} ${cur.getFullYear()}` : `${WD[cur.getDay()]}, ${cur.getDate()}. ${MONS[cur.getMonth()]} ${cur.getFullYear()}`;
  else if (v === "week") { const a = startOfWeek(cur), b = addDays(a, 6); t = desk ? `KW ${isoWeek(a)} · ${a.getDate()}.${a.getMonth() !== b.getMonth() ? " " + MONS[a.getMonth()] : ""}–${b.getDate()}. ${MONS[b.getMonth()]} ${b.getFullYear()}` : `KW ${isoWeek(a)} · ${a.getDate()}.${pad(a.getMonth() + 1)}.–${b.getDate()}.${pad(b.getMonth() + 1)}.`; }
  else if (v === "month") t = `${MON[cur.getMonth()]} ${cur.getFullYear()}`;
  else t = String(cur.getFullYear());
  $("#title").textContent = t;
  document.title = `Tagesplan – ${t}`;
}
function renderSide() {
  // Mini-Kalender
  const y = cur.getFullYear(), m = cur.getMonth(), td = todayStr(), sel = iso(cur);
  const cells = monthCells(y, m);
  $("#mini").innerHTML = `<div class="mini-h">${MON[m]} ${y}</div><div class="yd-head">${["M", "D", "M", "D", "F", "S", "S"].map(d => `<span>${d}</span>`).join("")}</div>
    <div class="yd">${cells.map(d => { const ds = iso(d); return `<span class="${d.getMonth() !== m ? "out" : ""} ${ds === td ? "today" : ""} ${ds === sel ? "sel" : ""} ${isFreeMV(ds) ? "free" : ""}" data-goday="${ds}">${d.getDate()}</span>`; }).join("")}</div>`;
  const tasks = occurrences(td).filter(o => o.e.type === "task");
  $("#side-tasks").innerHTML = tasks.map(o => itemLine(o, null)).join("") || `<p class="muted small">Keine Aufgaben für heute.</p>`;
}
function render() {
  const v = S.prefs.view;
  $$("#views button").forEach(b => b.classList.toggle("on", b.dataset.view === v));
  $$("#filter button").forEach(b => b.classList.toggle("on", b.dataset.filter === S.prefs.filter));
  document.body.dataset.curView = v;
  document.body.dataset.curFilter = S.prefs.filter;
  renderTitle();
  ({ day: renderDay, week: renderWeek, month: renderMonth, year: renderYear })[v]();
  if (isDesk()) renderSide();
  if (isDesk()) view.scrollTop = 0; else window.scrollTo(0, 0);
  if (v === "day" || v === "week") requestAnimationFrame(scrollToHour);
}

/* ---------- Editor ---------- */
const dlg = $("#editor"), form = $("#form");
let edit = null; // { id, occDate, type, cat, scope, days }
function openEditor(id, occDate, preset = {}) {
  const e = id ? S.entries.find(x => x.id === id) : null;
  const rec = e && e.repeat && e.repeat.type !== "none";
  edit = {
    id, occDate,
    type: e ? e.type : (preset.type || "block"),
    cat: e ? e.cat : (preset.cat || (S.prefs.filter === "all" ? "privat" : S.prefs.filter)),
    scope: rec ? "one" : "all",
    days: e && e.repeat && e.repeat.days ? [...e.repeat.days] : [parse(occDate || iso(cur)).getDay()],
  };
  $("#ed-title").textContent = e ? "Eintrag bearbeiten" : "Neuer Eintrag";
  form.title.value = e ? e.title : (preset.title || "");
  form.date.value = occDate || iso(cur);
  form.allDay.checked = e ? !!e.allDay : false;
  form.start.value = e ? (e.start || "") : (preset.start || "");
  form.end.value = e ? (e.end || "") : (preset.end || "");
  form.repeat.value = e && e.repeat ? e.repeat.type : "none";
  form.interval.value = String(e && e.repeat && e.repeat.interval || 1);
  form.until.value = e && e.repeat && e.repeat.until || "";
  form.skipHolidays.checked = e && e.repeat ? !!e.repeat.skipHol : false;
  form.notes.value = e ? (e.notes || "") : "";
  [...form.remind.options].filter(o => o.dataset.custom).forEach(o => o.remove());
  const rv = String(e && e.remind != null && e.remind !== "" ? e.remind : 15);
  if (![...form.remind.options].some(o => o.value === rv)) { const o = new Option(`${rv} Minuten vorher`, rv); o.dataset.custom = "1"; form.remind.add(o); }
  form.remind.value = rv;
  $("#scope").hidden = !rec;
  $("#ed-delete").hidden = !e;
  syncEditor();
  dlg.showModal();
  if (!e && isDesk()) form.title.focus();
}
function syncEditor() {
  $$("#ed-type button").forEach(b => b.classList.toggle("on", b.dataset.type === edit.type));
  $$("#ed-cat button").forEach(b => b.classList.toggle("on", b.dataset.cat === edit.cat));
  $$("#scope button").forEach(b => b.classList.toggle("on", b.dataset.scope === edit.scope));
  $("#allday-label").textContent = edit.type === "task" ? "Ohne Uhrzeit" : "Ganztägig";
  $(".times").hidden = form.allDay.checked;
  $("#ed-remind").hidden = form.allDay.checked;
  const rep = form.repeat.value;
  $("#rep-weekly").hidden = rep !== "weekly";
  $("#rep-until").hidden = rep === "none";
  $("#ed-days").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" class="chip ${edit.days.includes(d) ? "on" : ""}" data-day="${d}">${WD[d]}</button>`).join("");
  // Wochentage und Interval zählen nur für "alle Wiederholungen"
  form.repeat.disabled = edit.id && edit.scope === "one";
}
dlg.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) { if (ev.target === dlg) dlg.close(); return; }
  if (b.dataset.type) { edit.type = b.dataset.type; if (!edit.id) form.allDay.checked = edit.type === "task" && !form.start.value; }
  else if (b.dataset.cat) edit.cat = b.dataset.cat;
  else if (b.dataset.scope) edit.scope = b.dataset.scope;
  else if (b.dataset.day) { const d = +b.dataset.day; edit.days = edit.days.includes(d) ? edit.days.filter(x => x !== d) : [...edit.days, d]; }
  else if (b.dataset.preset) edit.days = b.dataset.preset.split(",").map(Number);
  else if (b.dataset.action === "close") { dlg.close(); return; }
  else if (b.dataset.action === "delete") { del(); return; }
  else return;
  syncEditor();
});
form.addEventListener("change", ev => { if (["allDay", "repeat"].includes(ev.target.name)) syncEditor(); });
form.start.addEventListener("change", () => {
  // Ende automatisch eine Stunde später vorschlagen
  if (form.start.value && (!form.end.value || toMin(form.end.value) <= toMin(form.start.value))) form.end.value = fmtMin(Math.min(toMin(form.start.value) + 60, 23 * 60 + 55));
});
form.addEventListener("submit", ev => {
  ev.preventDefault();
  const title = form.title.value.trim(); if (!title) return;
  const rep = form.repeat.value;
  if (rep === "weekly" && !edit.days.length) { alertBox("Bitte mindestens einen Wochentag wählen."); return; }
  const data = {
    type: edit.type, title, cat: edit.cat,
    allDay: form.allDay.checked || !form.start.value,
    start: form.allDay.checked ? "" : form.start.value,
    end: form.allDay.checked ? "" : form.end.value,
    notes: form.notes.value.trim(),
    remind: +form.remind.value,
  };
  const repeat = rep === "none" ? { type: "none" } : {
    type: rep, until: form.until.value || "",
    ...(rep === "weekly" ? { days: edit.days, interval: +form.interval.value || 1 } : {}),
    skipHol: form.skipHolidays.checked,
  };
  const e = edit.id && S.entries.find(x => x.id === edit.id);
  if (!e) S.entries.push({ id: uid(), date: form.date.value, repeat, done: {}, exdates: [], ...data });
  else if (e.repeat && e.repeat.type !== "none" && edit.scope === "one") {
    (e.exdates = e.exdates || []).push(edit.occDate);
    S.entries.push({ id: uid(), date: form.date.value, repeat: { type: "none" }, done: e.done && e.done[edit.occDate] ? { [form.date.value]: true } : {}, exdates: [], ...data });
  } else {
    Object.assign(e, data, { repeat });
    if (form.date.value !== edit.occDate) e.date = form.date.value;
    if (repeat.type === "weekly" && !occursOn(e, e.date)) { /* Startdatum darf außerhalb der Tage liegen */ }
  }
  save(); dlg.close();
  cur = parse(form.date.value);
  render();
});
function del() {
  const e = S.entries.find(x => x.id === edit.id); if (!e) return;
  if (e.repeat && e.repeat.type !== "none" && edit.scope === "one") (e.exdates = e.exdates || []).push(edit.occDate);
  else S.entries = S.entries.filter(x => x.id !== e.id);
  save(); dlg.close(); render();
}
function alertBox(msg) { const p = $("#pop"); p.textContent = msg; p.hidden = false; clearTimeout(p._t); p._t = setTimeout(() => (p.hidden = true), 2600); }

/* ---------- Klicks ---------- */
document.addEventListener("click", ev => {
  const t = ev.target;
  if (t.matches("input[data-done]")) {
    const e = S.entries.find(x => x.id === t.dataset.done); e.done = e.done || {};
    if (t.checked) e.done[t.dataset.date] = true; else delete e.done[t.dataset.date];
    save(); render(); return;
  }
  if (t.closest("dialog")) return;
  const open = t.closest("[data-open]");
  if (open) { ev.stopPropagation(); openEditor(open.dataset.open, open.dataset.date); return; }
  const a = t.closest("[data-action]");
  if (a) {
    const act = a.dataset.action;
    if (act === "prev") move(-1); else if (act === "next") move(1);
    else if (act === "today") { cur = parse(todayStr()); render(); }
    else if (act === "new") openEditor(null, iso(cur));
    else if (act === "settings") openSettings();
    else if (act === "hidehint") { S.prefs.hideLoginHint = true; localStorage.setItem(KEY, JSON.stringify(S)); render(); }
    return;
  }
  const v = t.closest("#views [data-view]"); if (v) { setView(v.dataset.view); return; }
  const f = t.closest("#filter [data-filter]"); if (f) { setFilter(f.dataset.filter); return; }
  const gm = t.closest("[data-gomonth]"); if (gm) { cur = new Date(cur.getFullYear(), +gm.dataset.gomonth, 1); setView("month"); return; }
  const g = t.closest("[data-goday]"); if (g) { goDay(g.dataset.goday); return; }
  // Klick in leere Zeitspalte: neuer Block zu dieser Uhrzeit
  const col = t.closest(".col");
  if (col && t.classList.contains("col") || t.classList.contains("hl") || t.classList.contains("col-hol")) {
    const c = t.closest(".col"); const r = c.getBoundingClientRect();
    const min = Math.floor((ev.clientY - r.top) / HOUR() * 60 / 30) * 30;
    openEditor(null, c.dataset.col, { start: fmtMin(min), end: fmtMin(Math.min(min + 60, 23 * 60 + 55)) });
  }
});
document.addEventListener("submit", ev => {
  const q = ev.target.closest("[data-quick]"); if (!q) return;
  ev.preventDefault();
  const title = q.q.value.trim(); if (!title) return;
  S.entries.push({ id: uid(), type: "task", title, cat: S.prefs.filter === "all" ? "privat" : S.prefs.filter, date: q.dataset.quick, allDay: true, start: "", end: "", notes: "", repeat: { type: "none" }, done: {}, exdates: [] });
  save(); render();
  $("[data-quick] input")?.focus();
});
document.addEventListener("keydown", ev => {
  if (ev.target.closest("input,textarea,select") || document.querySelector("dialog[open]") || ev.metaKey || ev.ctrlKey) return;
  const k = ev.key.toLowerCase();
  if (k === "arrowleft") move(-1); else if (k === "arrowright") move(1);
  else if (k === "t" || k === "h") { cur = parse(todayStr()); render(); }
  else if (k === "d") setView("day"); else if (k === "w") setView("week");
  else if (k === "m") setView("month"); else if (k === "j" || k === "y") setView("year");
  else if (k === "n") { ev.preventDefault(); openEditor(null, iso(cur)); }
});
// Wischen auf dem Handy: links/rechts blättern
let sx = null, sy = null;
view.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
view.addEventListener("touchend", e => {
  if (sx == null) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) move(dx < 0 ? 1 : -1);
}, { passive: true });
let lastDesk = isDesk();
addEventListener("resize", () => { if (isDesk() !== lastDesk) { lastDesk = isDesk(); render(); } });
// Mitternacht / Jetzt-Linie aktuell halten
setInterval(() => { if (!document.querySelector("dialog[open]") && (S.prefs.view === "day" || S.prefs.view === "week")) { const y = isDesk() ? view.scrollTop : scrollY; render(); if (isDesk()) view.scrollTop = y; else scrollTo(0, y); } }, 5 * 60 * 1000);

/* ---------- Einstellungen ---------- */
const sdlg = $("#settings");
$("#set-start").innerHTML = [...Array(13)].map((_, i) => `<option value="${i}">${pad(i)}:00</option>`).join("");
function openSettings() {
  $("#set-land").checked = S.prefs.showLand;
  $("#set-kein").checked = S.prefs.showKein;
  $("#set-start").value = String(S.prefs.dayStart);
  renderAcct();
  renderPush();
  sdlg.showModal();
}
sdlg.addEventListener("change", ev => {
  if (ev.target.closest("#acct")) return;
  S.prefs.showLand = $("#set-land").checked; S.prefs.showKein = $("#set-kein").checked;
  S.prefs.dayStart = +$("#set-start").value; save(); render();
});
sdlg.addEventListener("click", ev => { if (ev.target === sdlg) sdlg.close(); });
$("#export").onclick = () => {
  const blob = new Blob([JSON.stringify({ app: "tagesplan", version: 1, entries: S.entries }, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `tagesplan-${todayStr()}.json`; a.click();
};
$("#import").onchange = async ev => {
  const f = ev.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.entries)) throw 0;
    const have = new Set(S.entries.map(e => e.id));
    const add = d.entries.filter(e => e && e.id && e.title && e.date && !have.has(e.id));
    S.entries.push(...add); save(); render(); alertBox(`${add.length} Einträge importiert.`);
  } catch (_) { alertBox("Die Datei konnte nicht gelesen werden."); }
  ev.target.value = "";
};
$("#wipe").onclick = () => { if (confirm("Wirklich alle Einträge auf diesem Gerät löschen?")) { S.entries = []; save(); render(); sdlg.close(); } };
$("#demo").onclick = () => { loadDemo(); sdlg.close(); };
function loadDemo() {
  const mon = iso(startOfWeek(parse(todayStr())));
  const wed = iso(addDays(parse(mon), 2)), thu = iso(addDays(parse(mon), 3)), tue = iso(addDays(parse(mon), 1));
  const mk = (o) => ({ id: uid(), type: "block", cat: "privat", allDay: false, start: "", end: "", notes: "", repeat: { type: "none" }, done: {}, exdates: [], ...o, demo: true });
  S.entries = S.entries.filter(e => !e.demo).concat([
    mk({ title: "Arbeit", cat: "arbeit", date: mon, start: "06:30", end: "15:30", repeat: { type: "weekly", days: [1, 2, 3, 4, 5], interval: 1, until: "", skipHol: true } }),
    mk({ title: "Gym", date: mon, start: "16:00", end: "17:30", repeat: { type: "weekly", days: [1, 3, 5], interval: 1, until: "", skipHol: false } }),
    mk({ title: "Freizeit", date: mon, start: "19:00", end: "22:00", repeat: { type: "weekly", days: [1, 2, 3, 4, 5], interval: 1, until: "", skipHol: false } }),
    mk({ title: "Zahnarzt", date: tue, start: "16:30", end: "17:15", notes: "Kontrolle, Versichertenkarte mitnehmen" }),
    mk({ title: "Besprechung Jahresabschluss", cat: "arbeit", date: wed, start: "15:00", end: "16:30", notes: "Länger als die Arbeitszeit: überschneidet sich mit Gym" }),
    mk({ type: "task", title: "Prüfbericht Entwurf fertig machen", cat: "arbeit", date: thu, allDay: true }),
    mk({ type: "task", title: "Mails beantworten", cat: "arbeit", date: mon, start: "07:00", repeat: { type: "weekly", days: [1, 2, 3, 4, 5], interval: 1, until: "", skipHol: true } }),
    mk({ type: "task", title: "Einkaufen", date: thu, start: "17:30" }),
  ]);
  save(); render(); alertBox("Beispielwoche geladen. Löschen geht über Einstellungen.");
}

/* ---------- Konto & Abgleich ---------- */
const SYNC_TXT = { off: "Nicht angemeldet", sync: "Gleicht ab …", ok: "Abgeglichen", offline: "Offline, gleicht später ab", error: "Fehler beim Abgleich" };
function renderAcct() {
  const box = $("#acct"); if (!box) return;
  $$(".sync-btn").forEach(b => (b.dataset.sync = Sync.user ? Sync.status : "off"));
  const st = $(".side .sync-text"); if (st) st.textContent = Sync.user ? `${SYNC_TXT[Sync.status]} · Einstellungen` : "Einstellungen";
  if (!Sync.enabled) { box.innerHTML = `<p class="muted small">Abgleich nicht verfügbar.</p>`; return; }
  if (Sync.user) {
    box.innerHTML = `<h4>Konto &amp; Abgleich</h4>
      <p class="small">Angemeldet als <b>${esc(Sync.user.email)}</b><br><span class="sync-state" data-sync="${Sync.status}"><span class="sync-dot"></span> ${SYNC_TXT[Sync.status]}</span>${Sync.status === "error" ? `<br><span class="muted">${esc(Sync.error)}</span>` : ""}</p>
      <p class="muted small">Auf iPhone und Mac mit demselben Konto anmelden, dann sind alle Einträge auf beiden Geräten gleich.</p>
      <div class="acct-btns"><button type="button" class="btn" id="sync-now">Jetzt abgleichen</button><button type="button" class="btn ghost" id="logout">Abmelden</button></div>`;
    $("#sync-now").onclick = () => Sync.syncNow();
    $("#logout").onclick = async () => { await Sync.disablePush().catch(() => {}); await Sync.signOut(); renderAcct(); renderPush(); render(); };
  } else if (!box.querySelector("#login")) {
    box.innerHTML = `<h4>Konto &amp; Abgleich</h4>
      <p class="muted small">Melde dich an, damit iPhone und Mac dieselben Einträge haben. Es ist dasselbe Konto wie bei Petri.</p>
      <div id="login" class="login">
        <input type="email" id="lg-mail" placeholder="E-Mail" autocomplete="username">
        <input type="password" id="lg-pw" placeholder="Passwort (mind. 6 Zeichen)" autocomplete="current-password">
        <div class="acct-btns"><button type="button" class="btn primary" id="lg-in">Anmelden</button><button type="button" class="btn" id="lg-up">Konto anlegen</button></div>
        <p class="small" id="lg-msg"></p>
      </div>`;
    const msg = t => ($("#lg-msg").textContent = t);
    const creds = () => [$("#lg-mail").value.trim(), $("#lg-pw").value];
    $("#lg-in").onclick = async () => { try { msg("Melde an …"); await Sync.signIn(...creds()); msg(""); renderAcct(); renderPush(); render(); } catch (e) { msg(/invalid/i.test(e.message) ? "E-Mail oder Passwort stimmt nicht." : /confirm/i.test(e.message) ? "Bitte erst den Link in der Bestätigungsmail öffnen." : e.message); } };
    $("#lg-up").onclick = async () => { try { msg("Lege Konto an …"); const confirm = await Sync.signUp(...creds()); msg(confirm ? "Fast fertig: Bitte den Link in der Bestätigungsmail öffnen, dann hier anmelden." : ""); renderAcct(); } catch (e) { msg(e.message); } };
  }
}
async function renderPush() {
  const box = $("#push"); if (!box) return;
  if (!Sync.enabled || !Sync.user) { box.innerHTML = `<h4>Erinnerungen</h4><p class="muted small">Zum Einschalten zuerst oben anmelden.</p>`; return; }
  const on = await Sync.pushActive().catch(() => false);
  box.innerHTML = `<h4>Erinnerungen</h4>
    <p class="small">${on ? "✓ Mitteilungen sind auf diesem Gerät an." : "Mitteilungen sind auf diesem Gerät aus."}</p>
    <p class="muted small">Standard: 15 Minuten vor jedem Eintrag mit Uhrzeit. Pro Eintrag änderbar (oder „Keine“). Auf dem iPhone die App über „Teilen → Zum Home-Bildschirm“ installieren und von dort öffnen.</p>
    <div class="acct-btns">${on ? `<button type="button" class="btn" id="push-test">Test-Mitteilung</button><button type="button" class="btn ghost" id="push-off">Ausschalten</button>` : `<button type="button" class="btn primary" id="push-on">Erinnerungen einschalten</button>`}</div>
    <p class="small" id="push-msg"></p>`;
  const msg = t => ($("#push-msg").textContent = t);
  const b1 = $("#push-on"), b2 = $("#push-test"), b3 = $("#push-off");
  if (b1) b1.onclick = async () => { try { msg("Schalte ein …"); await Sync.enablePush(); await renderPush(); $("#push-msg").textContent = "Fertig. Du bekommst jetzt Erinnerungen."; } catch (e) { msg(e.message || String(e)); } };
  if (b2) b2.onclick = async () => { try { msg("Sende …"); const r = await Sync.testPush(); msg(r && r.gesendet ? "Test-Mitteilung ist unterwegs." : "Es ist kein Gerät angemeldet. Bitte aus- und wieder einschalten."); } catch (e) { msg(e.message || String(e)); } };
  if (b3) b3.onclick = async () => { try { await Sync.disablePush(); await renderPush(); } catch (e) { msg(e.message || String(e)); } };
}
window.onRemoteChange = () => {
  if (document.querySelector("#editor[open]")) { window._pendingRender = true; return; }
  const y = isDesk() ? view.scrollTop : scrollY;
  const g = $(".day .grid", view), gy = g ? g.scrollTop : null;
  render();
  if (isDesk()) view.scrollTop = y; else scrollTo(0, y);
  const g2 = $(".day .grid", view); if (g2 && gy != null) g2.scrollTop = gy;
};
dlg.addEventListener("close", () => { if (window._pendingRender) { window._pendingRender = false; window.onRemoteChange(); } });
Sync.onChange(renderAcct);

/* ---------- Start ---------- */
load();
{ const d = new URLSearchParams(location.search).get("d"); if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) { cur = parse(d); S.prefs.view = "day"; history.replaceState(null, "", location.pathname); } }
if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", ev => { const d = ev.data && ev.data.goto; if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) goDay(d); });
render();
renderAcct();
Sync.init().then(() => { renderAcct(); render(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
