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


-- TABELA: prijave (jedna trka ima vise prijava)

create table prijave (
  id bigint generated always as identity primary key,
  trka_id int not null references trke(id) on delete cascade,
  ime text not null,
  email text not null,
  godina int not null check (godina between 1900 and 2026),
  pol char(1) not null check (pol in ('M', 'Ž')),
  majica boolean not null default false,
  created_at timestamptz not null default now()
);

create index prijave_trka_id_idx on prijave(trka_id);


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

create policy "svi vide prijave" on prijave
  for select to anon, authenticated using (true);

create policy "svi dodaju prijave" on prijave
  for insert to anon, authenticated with check (true);

create policy "svi menjaju prijave" on prijave
  for update to anon, authenticated using (true) with check (true);

create policy "svi brisu prijave" on prijave
  for delete to anon, authenticated using (true);


-- PRIMER UPITA: koliko ima prijava na svakoj trci
-- select trke.naziv, count(prijave.id) as broj_prijava
-- from trke left join prijave on prijave.trka_id = trke.id
-- group by trke.naziv
-- order by broj_prijava desc;
