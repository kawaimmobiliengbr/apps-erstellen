-- Tagesplan: Einträge pro Nutzer, synchronisiert zwischen Geräten.
-- Läuft im selben Supabase-Projekt wie die Angel-App (gleiches Konto).
create table if not exists public.tagesplan_entries (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id         text not null,
  data       jsonb not null default '{}'::jsonb,
  deleted    boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists tagesplan_entries_user_updated on public.tagesplan_entries (user_id, updated_at);

alter table public.tagesplan_entries enable row level security;
drop policy if exists "tagesplan eigene lesen" on public.tagesplan_entries;
drop policy if exists "tagesplan eigene schreiben" on public.tagesplan_entries;
drop policy if exists "tagesplan eigene aendern" on public.tagesplan_entries;
drop policy if exists "tagesplan eigene loeschen" on public.tagesplan_entries;
create policy "tagesplan eigene lesen"    on public.tagesplan_entries for select to authenticated using (user_id = auth.uid());
create policy "tagesplan eigene schreiben" on public.tagesplan_entries for insert to authenticated with check (user_id = auth.uid());
create policy "tagesplan eigene aendern"  on public.tagesplan_entries for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "tagesplan eigene loeschen" on public.tagesplan_entries for delete to authenticated using (user_id = auth.uid());

-- Projekt wurde ohne automatische API-Rechte angelegt: Rechte ausdrücklich vergeben.
grant select, insert, update, delete on public.tagesplan_entries to authenticated;

-- Zeitstempel immer vom Server setzen
create or replace function public.tagesplan_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists tagesplan_touch on public.tagesplan_entries;
create trigger tagesplan_touch before insert or update on public.tagesplan_entries
  for each row execute function public.tagesplan_touch();

-- Live-Abgleich (Realtime)
do $$ begin
  alter publication supabase_realtime add table public.tagesplan_entries;
exception when duplicate_object then null; end $$;
