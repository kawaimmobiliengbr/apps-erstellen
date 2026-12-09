// Supabase Edge Function: schickt Push-Mitteilungen an alle Freunde,
// wenn ein neuer Fang eingetragen wird.
// Auslöser: Database Webhook auf INSERT in public.catches (siehe README).
// Secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (z. B. mailto:du@example.com)
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(
  Deno.env.get("VAPID_SUBJECT")!,
  Deno.env.get("VAPID_PUBLIC_KEY")!,
  Deno.env.get("VAPID_PRIVATE_KEY")!,
);

Deno.serve(async (req) => {
  const { record } = await req.json();
  if (!record || record.visibility === "private") return new Response("skip");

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

  await Promise.all((subs ?? []).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload);
    } catch (e) {
      // Abo abgelaufen: aufräumen
      if (e.statusCode === 404 || e.statusCode === 410) await sb.from("push_subscriptions").delete().eq("id", s.id);
    }
  }));
  return new Response("ok");
});
