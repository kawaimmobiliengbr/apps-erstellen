// Supabase Edge Function "gcal-sync"
// Holt einmal am Tag (pg_cron, siehe ../../gcal-sync.sql) den Google Kalender über dessen
// geheime iCal-Adresse und trägt die Termine in den Tagesplan ein (Tabelle tagesplan_entries).
//
// Secrets (Supabase > Edge Functions > Secrets):
//   GCAL_ICS_URL  geheime Adresse im iCal-Format aus den Google-Kalender-Einstellungen
//   TP_USER_ID    Nutzer-ID des Tagesplan-Kontos, in das eingetragen wird
//
// Regeln:
// - Termine aus Google bekommen IDs "gcal-…". Bereich (Privat/Arbeit) wird beim ersten Eintragen
//   geraten und danach nie mehr überschrieben; Häkchen bleiben erhalten.
// - Was in der App gelöscht wurde, kommt nicht wieder.
// - Steht ein ähnlicher Termin schon im Tagesplan (selber Tag, ähnlicher Titel, Zeiten überlappen),
//   wird der Google-Termin nicht doppelt eingetragen. Weichen die Zeiten ab, legt die Funktion eine
//   Aufgabe "Doppelt?" an, damit Tim Bescheid bekommt.
// - Termine, die aus Google verschwinden, werden im Tagesplan entfernt (nur ab heute).
import { createClient } from "npm:@supabase/supabase-js@2";

/* ===== ICS-PARSER (rein, ohne Abhängigkeiten; wird in Node getestet) ===== */
const TZ = "Europe/Berlin";
const pad = (n: number) => String(n).padStart(2, "0");

function unfold(text: string): string[] {
  return text.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "").split("\n");
}
function unesc(v: string): string {
  return v.replace(/\\n/gi, "\n").replace(/\\,/g, ",").replace(/\\;/g, ";").replace(/\\\\/g, "\\").trim();
}
type Prop = { name: string; params: Record<string, string>; value: string };
function parseLine(line: string): Prop | null {
  const m = line.match(/^([A-Za-z0-9-]+)((?:;[^:;]+=(?:"[^"]*"|[^:;]*))*):(.*)$/);
  if (!m) return null;
  const params: Record<string, string> = {};
  for (const p of m[2].split(";").filter(Boolean)) {
    const i = p.indexOf("=");
    params[p.slice(0, i).toUpperCase()] = p.slice(i + 1).replace(/^"|"$/g, "");
  }
  return { name: m[1].toUpperCase(), params, value: m[3] };
}

// Wanduhrzeit in einer Zeitzone -> UTC-Millisekunden
function tzOffsetMs(utcMs: number, tz: string): number {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const p: Record<string, string> = {};
  for (const x of f.formatToParts(new Date(utcMs))) p[x.type] = x.value;
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUtc - utcMs;
}
function wallToUtc(y: number, mo: number, d: number, h: number, mi: number, tz: string): number {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let ms = guess - tzOffsetMs(guess, tz);
  ms = guess - tzOffsetMs(ms, tz);
  return ms;
}
function utcToBerlin(ms: number): { date: string; time: string } {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
  const p: Record<string, string> = {};
  for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
type When = { allDay: boolean; date: string; time: string; ms: number };
function parseWhen(prop: Prop): When | null {
  const v = prop.value.trim();
  let m = v.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (m || prop.params.VALUE === "DATE") {
    m = m || v.match(/^(\d{4})(\d{2})(\d{2})/);
    if (!m) return null;
    return { allDay: true, date: `${m[1]}-${m[2]}-${m[3]}`, time: "", ms: Date.UTC(+m[1], +m[2] - 1, +m[3]) };
  }
  m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z?)$/);
  if (!m) return null;
  const [y, mo, d, h, mi] = [+m[1], +m[2], +m[3], +m[4], +m[5]];
  let ms: number;
  if (m[7] === "Z") ms = Date.UTC(y, mo - 1, d, h, mi);
  else {
    let tz = prop.params.TZID || TZ;
    try { new Intl.DateTimeFormat("en", { timeZone: tz }); } catch { tz = TZ; }
    ms = wallToUtc(y, mo, d, h, mi, tz);
  }
  const b = utcToBerlin(ms);
  return { allDay: false, date: b.date, time: b.time, ms };
}
function parseDuration(v: string): number {
  const m = v.match(/^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/);
  if (!m) return 0;
  return ((+(m[2] || 0) * 7 + +(m[3] || 0)) * 86400 + +(m[4] || 0) * 3600 + +(m[5] || 0) * 60 + +(m[6] || 0)) * 1000;
}
const addDaysIso = (iso: string, n: number) => {
  const [y, m, d] = iso.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
};
const dowIso = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };

const ARBEIT = /arbeit|homeoffice|home-office|büro|buero|dienst|meeting|besprechung|geschäft|geschaeft|notar|kunde|mandant|kawa|amt|prüfung|pruefung|jahresabschluss|sitzung|telko|call|termin bei|bank/i;
export function guessCat(title: string): "arbeit" | "privat" { return ARBEIT.test(title) ? "arbeit" : "privat"; }

type Entry = Record<string, any>;
export async function hashId(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Liefert Tagesplan-Einträge (ohne cat/done-Erhalt) für alle relevanten Termine.
export async function icsToEntries(ics: string, today: string): Promise<Entry[]> {
  const lines = unfold(ics);
  const events: Prop[][] = [];
  let cur: Prop[] | null = null;
  for (const l of lines) {
    if (l === "BEGIN:VEVENT") cur = [];
    else if (l === "END:VEVENT") { if (cur) events.push(cur); cur = null; }
    else if (cur) { const p = parseLine(l); if (p) cur.push(p); }
  }
  const get = (ev: Prop[], n: string) => ev.find((p) => p.name === n);
  const all = (ev: Prop[], n: string) => ev.filter((p) => p.name === n);
  const horizon = addDaysIso(today, 400);
  const masters = new Map<string, Entry>();
  const out: Entry[] = [];
  const overrides: { uid: string; recDate: string }[] = [];

  for (const ev of events) {
    const uid = get(ev, "UID")?.value || "";
    const st = get(ev, "DTSTART"); if (!st || !uid) continue;
    const start = parseWhen(st); if (!start) continue;
    const recId = get(ev, "RECURRENCE-ID");
    const recDate = recId ? parseWhen(recId)?.date : undefined;
    if (recId && recDate) overrides.push({ uid, recDate });
    if ((get(ev, "STATUS")?.value || "").toUpperCase() === "CANCELLED") continue;
    const en = get(ev, "DTEND"); const du = get(ev, "DURATION");
    let end: When | null = en ? parseWhen(en) : null;
    if (!end && du) {
      const ms = start.ms + parseDuration(du.value);
      end = start.allDay ? { allDay: true, date: addDaysIso(start.date, Math.round(parseDuration(du.value) / 864e5)), time: "", ms } : { allDay: false, ...utcToBerlin(ms), ms };
    }
    const title = unesc(get(ev, "SUMMARY")?.value || "(ohne Titel)");
    const desc = unesc(get(ev, "DESCRIPTION")?.value || "");
    const loc = unesc(get(ev, "LOCATION")?.value || "");
    const notes = [loc, desc].filter(Boolean).join("\n").slice(0, 1500);
    const base = { type: "block", title, notes, done: {}, exdates: [] as string[], source: "gcal" };

    // Wiederholung
    let repeat: Entry = { type: "none" };
    const rr = get(ev, "RRULE");
    if (rr && !recId) {
      const r: Record<string, string> = {};
      for (const kv of rr.value.split(";")) { const [k, v] = kv.split("="); r[k.toUpperCase()] = v; }
      const freq = (r.FREQ || "").toUpperCase();
      const interval = Math.max(1, +(r.INTERVAL || 1));
      let until = "";
      if (r.UNTIL) {
        // UNTIL ist der letzte erlaubte Beginn. Liegt er (in Berliner Zeit) vor der Startuhrzeit,
        // zählt der Tag nicht mehr mit.
        const u = parseWhen({ name: "UNTIL", params: st.params.TZID ? { TZID: st.params.TZID } : {}, value: r.UNTIL });
        if (u) until = !u.allDay && !start.allDay && u.time < start.time ? addDaysIso(u.date, -1) : u.date;
      }
      const map: Record<string, number> = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
      if (freq === "DAILY" && interval === 1) repeat = { type: "daily" };
      else if (freq === "DAILY" && interval === 7) repeat = { type: "weekly", days: [dowIso(start.date)], interval: 1 };
      else if (freq === "WEEKLY") {
        const days = (r.BYDAY || "").split(",").filter(Boolean).map((x) => map[x.slice(-2).toUpperCase()]).filter((x) => x !== undefined);
        repeat = { type: "weekly", days: days.length ? days : [dowIso(start.date)], interval };
      } else if (freq === "MONTHLY") repeat = { type: "monthly" };
      else if (freq === "YEARLY") repeat = { type: "yearly" };
      else if (freq === "DAILY") repeat = { type: "weekly", days: [0, 1, 2, 3, 4, 5, 6], interval: 1 }; // Näherung
      if (repeat.type !== "none") {
        if (r.COUNT) {
          // COUNT in ein Enddatum umrechnen
          let n = +r.COUNT, d = start.date, last = start.date, guard = 0;
          while (n > 0 && guard++ < 3000) {
            if (occurs({ date: start.date, repeat }, d)) { last = d; n--; }
            d = addDaysIso(d, 1);
          }
          until = last;
        }
        repeat.until = until; repeat.skipHol = false;
        if (until && until < today) continue;
      }
      for (const ex of all(ev, "EXDATE")) {
        for (const v of ex.value.split(",")) {
          const w = parseWhen({ ...ex, value: v });
          if (w) base.exdates.push(w.date);
        }
      }
    } else {
      if (start.date < today || start.date > horizon) {
        // Mehrtägige Termine, die heute noch laufen, trotzdem mitnehmen
        if (!(end && end.date >= today && start.date < today)) continue;
      }
    }

    const id = "gcal-" + await hashId(uid + "|" + (recDate || ""));
    if (start.allDay) {
      const last = end ? addDaysIso(end.date, -1) : start.date;
      let d = start.date, i = 0;
      do {
        if (repeat.type !== "none" || (d >= today && d <= horizon)) {
          out.push({ ...base, id: i ? `${id}-${i}` : id, date: d, allDay: true, start: "", end: "", repeat, exdates: [...base.exdates] });
        }
        d = addDaysIso(d, 1); i++;
      } while (d <= last && i < 31 && repeat.type === "none");
    } else {
      const endTime = end ? (end.date > start.date ? "23:59" : end.time) : "";
      const e = { ...base, id, date: start.date, allDay: false, start: start.time, end: endTime, repeat };
      out.push(e);
      if (repeat.type !== "none") masters.set(uid, e);
    }
  }
  // Einzeln geänderte Termine einer Serie: an der Serie als Ausnahme austragen
  for (const o of overrides) { const m = masters.get(o.uid); if (m && !m.exdates.includes(o.recDate)) m.exdates.push(o.recDate); }
  return out;
}

// Gleiche Regeln wie in der App (app.js occursOn), ohne Feiertage
function occurs(e: Entry, ds: string): boolean {
  if (ds < e.date) return false;
  const r = e.repeat || { type: "none" };
  if (r.type === "none") return ds === e.date;
  if (r.until && ds > r.until) return false;
  if (e.exdates && e.exdates.includes(ds)) return false;
  const dd = ds.split("-").map(Number), sd = String(e.date).split("-").map(Number);
  if (r.type === "daily") return true;
  if (r.type === "weekly") {
    if (!(r.days || []).includes(dowIso(ds))) return false;
    const mon = (iso: string) => addDaysIso(iso, -((dowIso(iso) + 6) % 7));
    const weeks = Math.round((Date.parse(mon(ds)) - Date.parse(mon(e.date))) / (7 * 864e5));
    return weeks % (r.interval || 1) === 0;
  }
  if (r.type === "monthly") return dd[2] === sd[2];
  if (r.type === "yearly") return dd[2] === sd[2] && dd[1] === sd[1];
  return false;
}

/* ===== Doppelte erkennen ===== */
const tokens = (s: string) => new Set(s.toLowerCase().replace(/[^a-zäöüß0-9 ]+/g, " ").split(/\s+/).filter((t) => t.length >= 3));
export function similarTitle(a: string, b: string): boolean {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return a.trim().toLowerCase() === b.trim().toLowerCase();
  let inter = 0; for (const t of A) if (B.has(t)) inter++;
  return inter / Math.min(A.size, B.size) >= 0.5;
}
const toMin = (t: string) => (t ? +t.slice(0, 2) * 60 + +t.slice(3, 5) : null);
function span(e: Entry): [number, number] | null {
  if (e.allDay || !e.start) return null;
  const s = toMin(e.start)!; let en = toMin(e.end); if (en == null || en <= s) en = Math.min(s + 60, 1440);
  return [s, en];
}
// "exact" = gleiche Zeiten -> still überspringen; "near" = ähnlich, aber andere Zeiten -> Hinweis
export function findDuplicate(g: Entry, manual: Entry[]): { kind: "exact" | "near"; other: Entry } | null {
  if (g.repeat?.type !== "none") return null;
  for (const m of manual) {
    if (!occurs(m, g.date) || !similarTitle(g.title, m.title)) continue;
    const a = span(g), b = span(m);
    if (!a || !b) return { kind: a || b ? "near" : "exact", other: m };
    if (a[0] === b[0] && a[1] === b[1]) return { kind: "exact", other: m };
    if (a[0] < b[1] && b[0] < a[1]) return { kind: "near", other: m };
  }
  return null;
}

/* ===== Abgleich ===== */
export async function plan(candidates: Entry[], rows: { id: string; data: Entry; deleted: boolean }[], today: string) {
  const byId = new Map(rows.map((r) => [r.id, r]));
  const manual = rows.filter((r) => !r.deleted && !r.id.startsWith("gcal-")).map((r) => ({ ...r.data, id: r.id }));
  const upserts: { id: string; data: Entry; deleted: boolean }[] = [];
  const keep = new Set<string>();
  const stats = { neu: 0, geaendert: 0, entfernt: 0, doppelt: 0, hinweise: [] as string[] };
  for (const g of candidates) {
    const old = byId.get(g.id);
    keep.add(g.id);
    if (old && old.deleted) continue; // in der App gelöscht: nicht zurückholen
    if (!old) {
      const dup = findDuplicate(g, manual);
      if (dup) {
        stats.doppelt++;
        if (dup.kind === "near") {
          const nid = "gcal-dup-" + g.id.slice(5);
          keep.add(nid);
          if (!byId.has(nid)) {
            const t = (e: Entry) => (e.allDay || !e.start ? "ganztägig" : `${e.start}${e.end ? "–" + e.end : ""}`);
            const title = `Doppelt? „${g.title}“ (Google Kalender, ${t(g)}) – im Tagesplan steht „${dup.other.title}“ (${t(dup.other)})`;
            upserts.push({ id: nid, deleted: false, data: { id: nid, type: "task", title, cat: dup.other.cat || guessCat(g.title), date: g.date, allDay: true, start: "", end: "", notes: "Der Termin steht im Google Kalender mit anderer Uhrzeit. Ich habe ihn deshalb nicht noch einmal eingetragen. Prüfe, welche Zeit stimmt, und hake diese Aufgabe dann ab.", repeat: { type: "none" }, done: {}, exdates: [], source: "gcal" } });
            stats.hinweise.push(title);
          }
        }
        continue;
      }
      const data = { ...g, cat: guessCat(g.title) };
      upserts.push({ id: g.id, data, deleted: false }); stats.neu++;
      continue;
    }
    // Bestehenden Google-Eintrag aktualisieren, Bereich und Häkchen behalten
    const data = { ...g, cat: old.data.cat || guessCat(g.title), done: old.data.done || {} };
    if (JSON.stringify(sortKeys(data)) !== JSON.stringify(sortKeys(old.data))) { upserts.push({ id: g.id, data, deleted: false }); stats.geaendert++; }
  }
  // Aus Google verschwundene Termine (ab heute) entfernen
  for (const r of rows) {
    if (r.deleted || !r.id.startsWith("gcal-") || keep.has(r.id)) continue;
    if (r.id.startsWith("gcal-dup-")) continue; // Hinweise bleiben, bis Tim sie löscht
    const isRec = r.data.repeat && r.data.repeat.type !== "none";
    if (isRec || r.data.date >= today) { upserts.push({ id: r.id, data: {}, deleted: true }); stats.entfernt++; }
  }
  return { upserts, stats };
}
function sortKeys(o: any): any {
  if (Array.isArray(o)) return o.map(sortKeys);
  if (o && typeof o === "object") return Object.fromEntries(Object.keys(o).sort().map((k) => [k, sortKeys(o[k])]));
  return o;
}
/* ===== ENDE PARSER ===== */

Deno.serve(async () => {
  try {
    const url = Deno.env.get("GCAL_ICS_URL"), user = Deno.env.get("TP_USER_ID");
    if (!url || !user) return Response.json({ ok: false, error: "GCAL_ICS_URL oder TP_USER_ID fehlt" }, { status: 500 });
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY"))!);
    const res = await fetch(url);
    if (!res.ok) return Response.json({ ok: false, error: `Kalender nicht abrufbar (${res.status})` }, { status: 502 });
    const today = utcToBerlin(Date.now()).date;
    const candidates = await icsToEntries(await res.text(), today);
    const { data: rows, error } = await sb.from("tagesplan_entries").select("id,data,deleted").eq("user_id", user);
    if (error) throw error;
    const { upserts, stats } = await plan(candidates, rows || [], today);
    for (let i = 0; i < upserts.length; i += 200) {
      const { error: e2 } = await sb.from("tagesplan_entries").upsert(upserts.slice(i, i + 200).map((u) => ({ user_id: user, ...u })), { onConflict: "user_id,id" });
      if (e2) throw e2;
    }
    return Response.json({ ok: true, termine_im_kalender: candidates.length, ...stats });
  } catch (err) {
    return Response.json({ ok: false, error: String((err as Error)?.message || err) }, { status: 500 });
  }
});
