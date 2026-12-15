-- Täglicher Abgleich Google Kalender -> Tagesplan
-- Ruft jeden Morgen um 4:00 UTC (5:00 Uhr Winterzeit, 6:00 Uhr Sommerzeit) die Edge Function gcal-sync auf.
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Die Funktion schreibt mit der service_role (Projekt hat automatische GRANTs aus)
grant select, insert, update on public.tagesplan_entries to service_role;

do $$ begin
  perform cron.unschedule('tagesplan-gcal-sync');
exception when others then null; end $$;

select cron.schedule(
  'tagesplan-gcal-sync',
  '0 4 * * *',
  $$ select net.http_post(
       url := 'https://uwzlmdkgjptfvbkneftj.supabase.co/functions/v1/gcal-sync',
       headers := '{"Content-Type":"application/json"}'::jsonb,
       body := '{}'::jsonb,
       timeout_milliseconds := 30000
     ); $$
);
