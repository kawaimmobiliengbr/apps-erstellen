-- Petri: Schlüssel für Web-Push (VAPID). Werden von der Edge Function
-- notify-friends beim ersten Aufruf selbst erzeugt; niemand muss sie abtippen.
create schema if not exists private;
revoke all on schema private from anon, authenticated, public;

create table if not exists private.vapid (
  id int primary key default 1 check (id = 1),
  public_key text not null,
  private_key text not null,
  created_at timestamptz not null default now()
);

-- Nur für die Edge Function (service_role)
create or replace function public.vapid_get() returns json
language sql security definer set search_path = private as $$
  select json_build_object('public_key', public_key, 'private_key', private_key) from private.vapid where id = 1;
$$;
create or replace function public.vapid_set(pub text, priv text) returns void
language sql security definer set search_path = private as $$
  insert into private.vapid (id, public_key, private_key) values (1, pub, priv) on conflict (id) do nothing;
$$;
revoke execute on function public.vapid_get() from public, anon, authenticated;
revoke execute on function public.vapid_set(text, text) from public, anon, authenticated;
grant execute on function public.vapid_get() to service_role;
grant execute on function public.vapid_set(text, text) to service_role;

-- Öffentlicher Schlüssel für die App (angemeldete Nutzer)
create or replace function public.vapid_public_key() returns text
language sql stable security definer set search_path = private as $$
  select public_key from private.vapid where id = 1;
$$;
revoke execute on function public.vapid_public_key() from public, anon;
grant execute on function public.vapid_public_key() to authenticated;

-- Die Edge Function liest Freundschaften, Profile und Push-Abos mit service_role
grant select on public.profiles, public.friendships to service_role;
grant select, delete on public.push_subscriptions to service_role;

-- Jeder Fang löst höchstens einmal Mitteilungen aus
alter table public.catches add column if not exists notified_at timestamptz;
grant select, update (notified_at) on public.catches to service_role;
