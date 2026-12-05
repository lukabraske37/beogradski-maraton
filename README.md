# Beogradski maraton

Sajt za prijavu na trke: Beogradski maraton, polumaraton, trka od 5 km i još par trka u Srbiji.
Domaći zadatak za HZS 9.0.

## Stranice

- **Početna** (`index.html`) – osnovne informacije i broj prijava
- **Trke** (`trke.html`) – sve trke sa datumom, vremenom i Google mapom starta
- **Prijava** (`prijava.html`) – forma za prijavu na trku, sa proverom polja u JavaScript-u
- **Moje prijave** (`prijave.html`) – tvoje prijave, sa izmenom i brisanjem
- **Nalog** (`login.html`) – pravljenje naloga i logovanje

## Šta sve radi

- Prijava, pregled, izmena i brisanje prijava (CRUD)
- Pravljenje naloga i logovanje
- Svako vidi i menja samo svoje prijave
- Google mapa starta za svaku trku
- Izgled radi i na telefonu

## Tehnologije

- HTML, CSS (flexbox i grid) i JavaScript
- Supabase (PostgreSQL baza i login)
- Google Maps

## Baza

Baza ima dve tabele:

- `trke` – sve trke
- `prijave` – prijave trkača (svaka prijava pripada jednoj trci i jednom korisniku)

Ceo SQL je u fajlu `sql/baza.sql`.

## Kako se pokreće

Otvori `index.html` u browseru (najlakše preko Live Server-a u VS Code-u).
