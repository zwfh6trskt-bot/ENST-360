-- ENSTP 360 · v9 — covoiturage. Les coordonnées ne sont lisibles que par les membres.
create table if not exists public.carpool_offers (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  owner       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null check (length(trim(name)) between 2 and 60),
  year        smallint not null check (year between 1 and 5),
  destination text not null check (length(trim(destination)) between 2 and 120),
  seats       smallint not null check (seats between 1 and 4),
  contact     text not null check (length(trim(contact)) between 3 and 160),
  available   boolean not null default true
);
create index if not exists carpool_owner_idx on public.carpool_offers (owner);
alter table public.carpool_offers enable row level security;

-- lecture directe : ses propres annonces (et administrateurs) ; les autres passent par carpool_list()
drop policy if exists "covoit : lecture des siennes" on public.carpool_offers;
create policy "covoit : lecture des siennes" on public.carpool_offers for select to authenticated using (owner = auth.uid() or public.is_admin());
drop policy if exists "covoit : publication par un membre" on public.carpool_offers;
create policy "covoit : publication par un membre" on public.carpool_offers for insert to authenticated with check (public.is_member() and owner = auth.uid());
drop policy if exists "covoit : statut par l'auteur" on public.carpool_offers;
create policy "covoit : statut par l'auteur" on public.carpool_offers for update to authenticated using (owner = auth.uid() or public.is_admin()) with check (owner = auth.uid() or public.is_admin());
drop policy if exists "covoit : suppression admin ou auteur" on public.carpool_offers;
create policy "covoit : suppression admin ou auteur" on public.carpool_offers for delete to authenticated using (owner = auth.uid() or public.is_admin());

revoke all on public.carpool_offers from anon, authenticated;
grant select, delete on public.carpool_offers to authenticated;
grant insert (name, year, destination, seats, contact) on public.carpool_offers to authenticated;
grant update (available) on public.carpool_offers to authenticated;

create or replace function public.carpool_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and (select count(*) from public.carpool_offers where owner = new.owner) >= 3 then raise exception 'too_many'; end if;
  return new;
end $$;
revoke execute on function public.carpool_limit() from public, anon, authenticated;
drop trigger if exists carpool_limit on public.carpool_offers;
create trigger carpool_limit before insert on public.carpool_offers for each row execute function public.carpool_limit();

-- liste pour les membres : le contact d'une annonce indisponible n'est pas transmis
create or replace function public.carpool_list()
returns table (id uuid, name text, year smallint, destination text, seats smallint, contact text, available boolean, mine boolean)
language sql stable security definer set search_path = public as $$
  select c.id, c.name, c.year, c.destination, c.seats,
         case when c.available or c.owner = auth.uid() or public.is_admin() then c.contact end,
         c.available, c.owner = auth.uid()
    from public.carpool_offers c
   where public.is_member()
   order by c.available desc, c.created_at desc
   limit 200
$$;
revoke execute on function public.carpool_list() from public, anon;
grant execute on function public.carpool_list() to authenticated;
