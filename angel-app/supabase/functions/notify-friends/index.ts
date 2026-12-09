// Supabase Edge Function "notify-friends"
// 1) Aufruf aus der App mit {action:"init"}: erzeugt beim ersten Mal die VAPID-Schlüssel
//    und gibt den öffentlichen Schlüssel zurück.
// 2) Aufruf durch Database Webhook (INSERT auf public.catches): schickt allen Freunden
//    des Fängers eine Push-Mitteilung.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(
  Deno.env.get("SUPABASE_URL")!,
  (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY"))!,
);
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function keys() {
  let { data } = await sb.rpc("vapid_get");
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    await sb.rpc("vapid_set", { pub: k.publicKey, priv: k.privateKey });
    ({ data } = await sb.rpc("vapid_get"));
  }
  return data as { public_key: string; private_key: string };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const body = await req.json().catch(() => ({}));
  const k = await keys();

  if (body.action === "init") {
    return new Response(JSON.stringify({ publicKey: k.public_key }), {
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }

  // Den Fang nicht aus dem Aufruf übernehmen, sondern aus der Datenbank lesen und
  // genau einmal als "benachrichtigt" markieren. So kann niemand Mitteilungen fälschen.
  const id = body?.record?.id;
  if (!id || body.type !== "INSERT") return new Response("skip");
  const { data: record } = await sb.from("catches")
    .update({ notified_at: new Date().toISOString() })
    .eq("id", id).is("notified_at", null)
    .gt("created_at", new Date(Date.now() - 10 * 60 * 1000).toISOString())
    .select("*").maybeSingle();
  if (!record || record.visibility === "private") return new Response("skip");

  webpush.setVapidDetails("mailto:petri@example.invalid", k.public_key, k.private_key);
  const { data: me } = await sb.from("profiles").select("display_name").eq("id", record.user_id).single();
  const { data: fs } = await sb.from("friendships").select("requester,addressee")
    .eq("status", "accepted").or(`requester.eq.${record.user_id},addressee.eq.${record.user_id}`);
  const friendIds = (fs ?? []).map((f) => (f.requester === record.user_id ? f.addressee : f.requester));
  if (!friendIds.length) return new Response("no friends");

  const { data: subs } = await sb.from("push_subscriptions").select("*").in("user_id", friendIds);
  const size = record.length_cm ? ` (${record.length_cm} cm)` : "";
  const payload = JSON.stringify({
    title: "Petri Heil!",
    body: `${me?.display_name ?? "Ein Freund"} hat einen ${record.species}${size} gefangen${record.water ? " am " + record.water : ""}.`,
    tag: record.id,
  });
  let sent = 0;
  await Promise.all((subs ?? []).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload);
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subscriptions").delete().eq("id", s.id);
    }
  }));
  return new Response(`sent ${sent}`);
});
