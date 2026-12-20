-- À exécuter une fois (SQL Editor) : suivi des remises et retours de clés.
create table if not exists key_events(
  id uuid primary key default gen_random_uuid(),
  home_id uuid not null references homes on delete cascade,
  direction text not null check (direction in ('remise','retour')),
  holder text not null check (length(holder) between 1 and 120),
  occurred_on date not null default current_date,
  note text,
  created_at timestamptz not null default now());
create index if not exists key_events_home on key_events(home_id, occurred_on desc);
alter table key_events enable row level security;
drop policy if exists ke_read on key_events;
create policy ke_read on key_events for select using (owns_home(home_id) or is_admin());
drop policy if exists ke_write on key_events;
create policy ke_write on key_events for all using (is_admin()) with check (is_admin());
grant select, insert, update, delete on key_events to authenticated;
grant all on key_events to service_role;

create or replace function trg_notify_key() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into notifications(user_id, body)
  select h.owner_id, case new.direction when 'remise' then 'Clés remises à ' else 'Clés restituées par ' end || new.holder || ' — ' || h.name
  from homes h where h.id = new.home_id;
  return new;
end $$;
revoke all on function trg_notify_key() from public, anon, authenticated;
drop trigger if exists notify_key on key_events;
create trigger notify_key after insert on key_events for each row execute function trg_notify_key();
notify pgrst, 'reload schema';
