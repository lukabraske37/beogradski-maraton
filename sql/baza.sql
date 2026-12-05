-- BEOGRADSKI MARATON - baza podataka (PostgreSQL na Supabase-u)
-- Pokrece se u Supabase -> SQL Editor


-- TABELA: trke

create table trke (
  id int primary key,
  naziv text not null,
  km numeric(4,1) not null,
  cena int not null,
  datum date not null,
  vreme time not null,
  mesto text not null,
  lat numeric(8,5) not null,
  lng numeric(8,5) not null
);


-- TABELA: prijave (jedna trka ima vise prijava, jedan korisnik ima vise prijava)

create table prijave (
  id bigint generated always as identity primary key,
  korisnik_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  trka_id int not null references trke(id) on delete cascade,
  ime text not null,
  email text not null,
  godina int not null check (godina between 1900 and 2026),
  pol char(1) not null check (pol in ('M', 'Ž')),
  majica boolean not null default false,
  created_at timestamptz not null default now()
);

create index prijave_trka_id_idx on prijave(trka_id);
create index prijave_korisnik_id_idx on prijave(korisnik_id);


-- PODACI: trke

insert into trke (id, naziv, km, cena, datum, vreme, mesto, lat, lng) values
  (1, 'Beogradski maraton', 42.2, 4000, '2027-04-25', '09:00', 'Beograd – Dom Narodne skupštine', 44.8117, 20.4651),
  (2, 'Beogradski polumaraton', 21.1, 3000, '2027-04-25', '09:00', 'Beograd – Dom Narodne skupštine', 44.8117, 20.4651),
  (3, 'Trka od 5 km', 5.0, 1000, '2027-04-25', '11:00', 'Beograd – Dom Narodne skupštine', 44.8117, 20.4651),
  (4, 'Novosadski maraton', 42.2, 3500, '2027-10-10', '10:00', 'Novi Sad – Trg slobode', 45.2551, 19.8452),
  (5, 'Niški polumaraton', 21.1, 2500, '2027-05-16', '10:00', 'Niš – Niška tvrđava', 43.3247, 21.8958);


-- PRAVILA: ko sme sta da radi

alter table trke enable row level security;
alter table prijave enable row level security;

create policy "svi vide trke" on trke
  for select to anon, authenticated using (true);

create policy "vidim svoje prijave" on prijave
  for select to authenticated using (auth.uid() = korisnik_id);

create policy "dodajem svoje prijave" on prijave
  for insert to authenticated with check (auth.uid() = korisnik_id);

create policy "menjam svoje prijave" on prijave
  for update to authenticated using (auth.uid() = korisnik_id) with check (auth.uid() = korisnik_id);

create policy "brisem svoje prijave" on prijave
  for delete to authenticated using (auth.uid() = korisnik_id);


-- BROJ SVIH PRIJAVA (za pocetnu stranu)

create function public.broj_prijava()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::int from public.prijave;
$$;


-- NOV NALOG SE ODMAH POTVRDI (bez slanja mejla)

create function public.potvrdi_email()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.email_confirmed_at = now();
  return new;
end;
$$;

create trigger potvrdi_email
  before insert on auth.users
  for each row execute function public.potvrdi_email();


-- PRIMER UPITA: koliko ima prijava na svakoj trci
-- select trke.naziv, count(prijave.id) as broj_prijava
-- from trke left join prijave on prijave.trka_id = trke.id
-- group by trke.naziv
-- order by broj_prijava desc;
