-- Tagesplan: Erinnerungen als Push-Mitteilung (z. B. 15 Minuten vorher).
-- Nutzt die VAPID-Schlüssel der Angel-App (private.vapid, siehe angel-app/supabase/push.sql).

-- Push-Abos der Tagesplan-App (eigene Tabelle, damit keine Petri-Mitteilungen hier landen)
create table if not exists public.tagesplan_push_subs (
  endpoint   text primary key,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);
alter table public.tagesplan_push_subs enable row level security;
drop policy if exists "tp push eigene" on public.tagesplan_push_subs;
create policy "tp push eigene" on public.tagesplan_push_subs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.tagesplan_push_subs to authenticated;
grant select, delete on public.tagesplan_push_subs to service_role;

-- Welche Erinnerungen schon verschickt wurden (jede nur einmal)
create table if not exists public.tagesplan_reminders_sent (
  user_id  uuid not null references auth.users(id) on delete cascade,
  entry_id text not null,
  occ_date date not null,
  remind   int  not null,
  sent_at  timestamptz not null default now(),
  primary key (user_id, entry_id, occ_date, remind)
);
alter table public.tagesplan_reminders_sent enable row level security;
grant select, insert, delete on public.tagesplan_reminders_sent to service_role;
grant select on public.tagesplan_entries to service_role;
grant execute on function public.vapid_get() to service_role;

-- Jede Minute prüfen
create extension if not exists pg_cron;
create extension if not exists pg_net;
do $$ begin
  perform cron.unschedule('tagesplan-remind');
exception when others then null; end $$;
select cron.schedule(
  'tagesplan-remind',
  '* * * * *',
  $$ select net.http_post(
       url := 'https://uwzlmdkgjptfvbkneftj.supabase.co/functions/v1/tp-remind',
       headers := '{"Content-Type":"application/json"}'::jsonb,
       body := '{}'::jsonb,
       timeout_milliseconds := 30000
     ); $$
);
