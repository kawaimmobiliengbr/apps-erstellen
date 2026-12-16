// Supabase Edge Function "tp-remind"
// Schickt Push-Mitteilungen vor Terminen und Aufgaben im Tagesplan.
// - Aufruf jede Minute per pg_cron (siehe ../../reminders.sql): sucht alle Einträge, deren
//   Erinnerungszeit in den letzten 10 Minuten lag und die noch nicht erinnert wurden.
// - Aufruf aus der App mit {action:"test"} und Anmelde-Token: schickt eine Test-Mitteilung
//   an die Geräte des angemeldeten Nutzers.
// Erinnerung pro Eintrag: data.remind = Minuten vorher. Fehlt das Feld, gelten 15 Minuten.
// -1 = keine Erinnerung. Ganztägige Einträge und erledigte Aufgaben werden nicht erinnert.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

/* ===== LOGIK (ohne Supabase, testbar) ===== */
const TZ = "Europe/Berlin";
export const DEFAULT_REMIND = 15;
const LOOKBACK_MS = 10 * 60 * 1000;

function tzOffsetMs(ms: number, tz: string): number {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const p: Record<string, string> = {};
  for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000;
}
export function berlinToUtc(date: string, time: string): number {
  const [y, mo, d] = date.split("-").map(Number), [h, mi] = time.split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let ms = guess - tzOffsetMs(guess, TZ);
  ms = guess - tzOffsetMs(ms, TZ);
  return ms;
}
export function berlinDate(ms: number): string {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
  return f.format(new Date(ms));
}
const pad = (n: number) => String(n).padStart(2, "0");
const isoD = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const parseD = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const addD = (s: string, n: number) => { const d = parseD(s); d.setUTCDate(d.getUTCDate() + n); return isoD(d); };

// Feiertage, an denen in MV frei ist (gleiche Regeln wie holidays.js in der App)
const holCache: Record<number, Set<string>> = {};
function freeMV(ds: string): boolean {
  const y = +ds.slice(0, 4);
  if (!holCache[y]) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const E = `${y}-${pad(Math.floor((h + l - 7 * m + 114) / 31))}-${pad(((h + l - 7 * m + 114) % 31) + 1)}`;
    const s = new Set([`${y}-01-01`, addD(E, -2), addD(E, 1), `${y}-05-01`, addD(E, 39), addD(E, 50), `${y}-10-03`, `${y}-10-31`, `${y}-12-25`, `${y}-12-26`]);
    if (y >= 2023) s.add(`${y}-03-08`);
    holCache[y] = s;
  }
  return holCache[y].has(ds);
}
const weekStart = (s: string) => { const d = parseD(s); return addD(s, -((d.getUTCDay() + 6) % 7)); };

// Wie occursOn() in der App
export function occursOn(e: any, ds: string): boolean {
  if (ds < e.date) return false;
  if (e.exdates && e.exdates.includes(ds)) return false;
  const r = e.repeat || { type: "none" };
  if (r.type === "none") return ds === e.date;
  if (r.until && ds > r.until) return false;
  if (r.skipHol && freeMV(ds)) return false;
  const d = parseD(ds), s = parseD(e.date);
  switch (r.type) {
    case "daily": return true;
    case "weekly": {
      if (!(r.days || []).includes(d.getUTCDay())) return false;
      const weeks = Math.round((parseD(weekStart(ds)).getTime() - parseD(weekStart(e.date)).getTime()) / (7 * 864e5));
      return weeks % (r.interval || 1) === 0;
    }
    case "monthly": return d.getUTCDate() === s.getUTCDate();
    case "yearly": return d.getUTCDate() === s.getUTCDate() && d.getUTCMonth() === s.getUTCMonth();
  }
  return false;
}
export function remindOf(e: any): number {
  const r = e.remind;
  if (r === undefined || r === null || r === "") return DEFAULT_REMIND;
  return Number(r);
}
function fmtBefore(min: number): string {
  if (min <= 0) return "Jetzt";
  if (min < 60) return `In ${min} Min.`;
  if (min % 1440 === 0) return min === 1440 ? "Morgen" : `In ${min / 1440} Tagen`;
  if (min % 60 === 0) return `In ${min / 60} Std.`;
  return `In ${Math.floor(min / 60)} Std. ${min % 60} Min.`;
}
export type Due = { entryId: string; occDate: string; remind: number; fireMs: number; title: string; body: string };
// Alle fälligen Erinnerungen: Erinnerungszeit in (now - LOOKBACK, now], Termin noch nicht vorbei.
export function dueReminders(entries: any[], now: number): Due[] {
  const today = berlinDate(now);
  const dates = [addD(today, -1), today, addD(today, 1), addD(today, 2), addD(today, 7)];
  const out: Due[] = [];
  for (const e of entries) {
    if (!e || e.allDay || !e.start || !e.date) continue;
    const rem = remindOf(e);
    if (!(rem >= 0)) continue;
    for (const ds of new Set(dates)) {
      if (!occursOn(e, ds)) continue;
      if (e.type === "task" && e.done && e.done[ds]) continue;
      const startMs = berlinToUtc(ds, e.start);
      const fireMs = startMs - rem * 60000;
      if (fireMs > now || fireMs <= now - LOOKBACK_MS) continue;
      if (startMs < now - 60000 && rem > 0) continue;
      const when = e.end && e.type !== "task" ? `${e.start}–${e.end}` : e.start;
      const cat = e.cat === "arbeit" ? "Arbeit" : "Privat";
      out.push({
        entryId: e.id, occDate: ds, remind: rem, fireMs,
        title: `${fmtBefore(rem)}: ${e.title}`,
        body: `${e.type === "task" ? "Aufgabe" : cat} · ${rem >= 1440 ? ds.split("-").reverse().join(".") + ", " : ""}${when} Uhr${e.notes ? "\n" + String(e.notes).slice(0, 120) : ""}`,
      });
    }
  }
  return out;
}
/* ===== ENDE LOGIK ===== */

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY"))!);
    const { data: k } = await sb.rpc("vapid_get");
    if (!k) return json({ ok: false, error: "VAPID-Schlüssel fehlen" }, 500);
    // Apple verlangt einen gültigen Absender (mailto: oder https:), sonst wird die Mitteilung abgelehnt
    webpush.setVapidDetails("https://kawaimmobiliengbr.github.io/apps-erstellen/tagesplaner/", k.public_key, k.private_key);
    const body = await req.json().catch(() => ({}));

    const errors: string[] = [];
    const send = async (subs: any[], payload: object) => {
      let sent = 0;
      await Promise.all(subs.map(async (s) => {
        try {
          await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 3600, urgency: "high" });
          sent++;
        } catch (e) {
          const code = (e as { statusCode?: number }).statusCode;
          const msg = `${code ?? ""} ${(e as { body?: string }).body ?? (e as Error).message ?? e}`.trim();
          errors.push(msg); console.error("push failed", s.endpoint.slice(0, 40), msg);
          if (code === 404 || code === 410) await sb.from("tagesplan_push_subs").delete().eq("endpoint", s.endpoint);
        }
      }));
      return sent;
    };

    if (body.action === "test") {
      const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
      const { data: u } = await sb.auth.getUser(token);
      if (!u?.user) return json({ ok: false, error: "Nicht angemeldet" }, 401);
      const { data: subs } = await sb.from("tagesplan_push_subs").select("*").eq("user_id", u.user.id);
      const sent = await send(subs || [], { title: "Tagesplan", body: "Test: Erinnerungen kommen auf diesem Gerät an.", tag: "tp-test" });
      return json({ ok: true, geraete: (subs || []).length, gesendet: sent, fehler: errors });
    }

    // Zeitgesteuert: alle Nutzer mit Push-Abo
    const now = Date.now();
    const { data: subs, error: e1 } = await sb.from("tagesplan_push_subs").select("*");
    if (e1) throw e1;
    const byUser = new Map<string, any[]>();
    for (const s of subs || []) (byUser.get(s.user_id) || byUser.set(s.user_id, []).get(s.user_id)!).push(s);
    let total = 0, sentTotal = 0;
    for (const [user, us] of byUser) {
      const { data: rows, error } = await sb.from("tagesplan_entries").select("id,data").eq("user_id", user).eq("deleted", false);
      if (error) throw error;
      const due = dueReminders((rows || []).map((r) => ({ ...r.data, id: r.id })), now);
      for (const d of due) {
        // Jede Erinnerung genau einmal (Primärschlüssel verhindert doppelte)
        const { error: dup } = await sb.from("tagesplan_reminders_sent").insert({ user_id: user, entry_id: d.entryId, occ_date: d.occDate, remind: d.remind });
        if (dup) continue;
        total++;
        sentTotal += await send(us, { title: d.title, body: d.body, tag: `${d.entryId}-${d.occDate}`, url: `./?d=${d.occDate}` });
      }
    }
    await sb.from("tagesplan_reminders_sent").delete().lt("sent_at", new Date(now - 14 * 864e5).toISOString());
    return json({ ok: true, nutzer: byUser.size, erinnerungen: total, mitteilungen: sentTotal });
  } catch (err) {
    return json({ ok: false, error: String((err as Error)?.message || err) }, 500);
  }
});
