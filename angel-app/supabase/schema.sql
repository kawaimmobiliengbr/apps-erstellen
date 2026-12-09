-- Petri – Fangbuch MV: Datenbank für Supabase.
-- Einmal komplett im Supabase SQL-Editor ausführen.


-- Profile (eins pro Nutzer, wird bei Registrierung automatisch angelegt)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default 'Angler',
  friend_code text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Freundschaften
create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  requester uuid not null references public.profiles on delete cascade,
  addressee uuid not null references public.profiles on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  unique (requester, addressee),
  check (requester <> addressee)
);

create or replace function public.are_friends(a uuid, b uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from friendships
    where status = 'accepted'
      and ((requester = a and addressee = b) or (requester = b and addressee = a))
  );
$$;

-- Freundschaftsanfrage per Code
create or replace function public.request_friend(code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare target uuid; fid uuid;
begin
  select id into target from profiles where friend_code = upper(code);
  if target is null then raise exception 'Code nicht gefunden'; end if;
  if target = auth.uid() then raise exception 'Das ist dein eigener Code'; end if;
  -- Hat der andere mich schon angefragt? Dann direkt annehmen.
  update friendships set status = 'accepted'
    where requester = target and addressee = auth.uid() returning id into fid;
  if fid is not null then return fid; end if;
  insert into friendships (requester, addressee) values (auth.uid(), target)
    on conflict (requester, addressee) do update set requester = excluded.requester
    returning id into fid;
  return fid;
end $$;

-- Fänge
create table if not exists public.catches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  species text not null,
  length_cm numeric,
  weight_g integer,
  water text,
  lat double precision,
  lng double precision,
  depth_m numeric,
  caught_at timestamptz not null default now(),
  bait text, method text, rod text, reel text, line text, notes text,
  released boolean not null default false,
  visibility text not null default 'friends' check (visibility in ('friends','private')),
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists catches_user_idx on public.catches (user_id, caught_at desc);

-- Push-Abos (Web Push)
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles on delete cascade,
  endpoint text unique not null,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);

-- Zugriffsregeln (Row Level Security)
alter table public.profiles enable row level security;
alter table public.friendships enable row level security;
alter table public.catches enable row level security;
alter table public.push_subscriptions enable row level security;

drop policy if exists "profiles lesen" on public.profiles;
create policy "profiles lesen" on public.profiles for select to authenticated using (true);
drop policy if exists "eigenes profil ändern" on public.profiles;
create policy "eigenes profil ändern" on public.profiles for update to authenticated using (id = auth.uid());

drop policy if exists "eigene freundschaften lesen" on public.friendships;
create policy "eigene freundschaften lesen" on public.friendships for select to authenticated
  using (requester = auth.uid() or addressee = auth.uid());
drop policy if exists "anfrage annehmen" on public.friendships;
create policy "anfrage annehmen" on public.friendships for update to authenticated
  using (addressee = auth.uid());
drop policy if exists "freundschaft beenden" on public.friendships;
create policy "freundschaft beenden" on public.friendships for delete to authenticated
  using (requester = auth.uid() or addressee = auth.uid());

drop policy if exists "fänge lesen" on public.catches;
create policy "fänge lesen" on public.catches for select to authenticated
  using (user_id = auth.uid() or (visibility = 'friends' and public.are_friends(auth.uid(), user_id)));
drop policy if exists "eigene fänge anlegen" on public.catches;
create policy "eigene fänge anlegen" on public.catches for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "eigene fänge ändern" on public.catches;
create policy "eigene fänge ändern" on public.catches for update to authenticated using (user_id = auth.uid());
drop policy if exists "eigene fänge löschen" on public.catches;
create policy "eigene fänge löschen" on public.catches for delete to authenticated using (user_id = auth.uid());

drop policy if exists "eigene push-abos" on public.push_subscriptions;
create policy "eigene push-abos" on public.push_subscriptions for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Fotos: privater Speicher-Bucket, Pfad = <user_id>/<fang_id>/<datei>.jpg
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', false)
  on conflict (id) do nothing;

drop policy if exists "fotos hochladen" on storage.objects;
create policy "fotos hochladen" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "fotos lesen" on storage.objects;
create policy "fotos lesen" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.are_friends(auth.uid(), ((storage.foldername(name))[1])::uuid)));
drop policy if exists "fotos löschen" on storage.objects;
create policy "fotos löschen" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

-- Rechte für die Data API (nötig, wenn "Grant API access automatically" aus ist)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.friendships to authenticated;
grant select, insert, update, delete on public.catches to authenticated;
grant select, insert, update, delete on public.push_subscriptions to authenticated;
grant execute on function public.request_friend(text) to authenticated;
grant execute on function public.are_friends(uuid, uuid) to authenticated;
revoke execute on function public.request_friend(text) from anon, public;

-- Live-Updates für neue Fänge
do $$ begin
  alter publication supabase_realtime add table public.catches;
exception when duplicate_object then null; end $$;
