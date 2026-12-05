const forma = document.getElementById("forma");
const izborTrke = document.getElementById("trka");
const poruka = document.getElementById("poruka");

let sveTrke = [];


async function pokreni() {
  const korisnik = await uzmiKorisnika();
  const link = new URLSearchParams(location.search);

  if (korisnik == null) {
    forma.style.display = "none";
    document.getElementById("nije-ulogovan").style.display = "flex";

    if (link.get("trka")) {
      document.getElementById("link-login").href = "login.html?trka=" + link.get("trka");
    }

    return;
  }

  sveTrke = await uzmiTrke();

  if (sveTrke == null) {
    sveTrke = [];
    poruka.className = "greska";
    poruka.textContent = "Baza ne radi. Probaj kasnije.";
    return;
  }

  for (const trka of sveTrke) {
    izborTrke.innerHTML += `<option value="${trka.id}">${trka.naziv} (${lepDatum(trka.datum)})</option>`;
  }

  if (link.get("trka")) {
    izborTrke.value = link.get("trka");
  }

  if (link.get("izmeni")) {
    await popuniZaIzmenu(link.get("izmeni"));
  }

  prikaziMapu();
}


async function popuniZaIzmenu(id) {
  const prijava = await uzmiPrijavu(id);

  if (prijava == null) {
    poruka.className = "greska";
    poruka.textContent = "Ta prijava ne postoji.";
    return;
  }

  document.getElementById("naslov").textContent = "Izmena prijave";
  document.getElementById("id").value = prijava.id;
  document.getElementById("ime").value = prijava.ime;
  document.getElementById("email").value = prijava.email;
  document.getElementById("godina").value = prijava.godina;
  izborTrke.value = prijava.trka_id;

  if (prijava.pol == "M") {
    document.getElementById("pol-m").checked = true;
  } else {
    document.getElementById("pol-z").checked = true;
  }

  document.getElementById("majica").checked = prijava.majica;
  document.getElementById("uslovi").checked = true;
}


function nadjiTrku(id) {
  for (const trka of sveTrke) {
    if (trka.id == id) {
      return trka;
    }
  }

  return null;
}

function prikaziMapu() {
  const kutija = document.getElementById("lokacija");
  const trka = nadjiTrku(izborTrke.value);

  if (trka == null) {
    kutija.innerHTML = "";
    kutija.style.display = "none";
    return;
  }

  kutija.innerHTML = `
    <p><strong>${trka.mesto}</strong></p>
    <p>${lepDatum(trka.datum)} u ${lepoVreme(trka.vreme)}h</p>
    <iframe class="mapa" src="${mapaZaStranicu(trka)}" loading="lazy" title="Mapa starta"></iframe>
    <a href="${linkZaGoogleMaps(trka)}" target="_blank">Otvori u Google Maps</a>
  `;
  kutija.style.display = "flex";
}


function uzmiPol() {
  if (document.getElementById("pol-m").checked) {
    return "M";
  }

  if (document.getElementById("pol-z").checked) {
    return "Ž";
  }

  return "";
}

function obrisiGreske() {
  document.getElementById("greska-ime").textContent = "";
  document.getElementById("greska-email").textContent = "";
  document.getElementById("greska-godina").textContent = "";
  document.getElementById("greska-trka").textContent = "";
  document.getElementById("greska-pol").textContent = "";
  document.getElementById("greska-uslovi").textContent = "";
  poruka.textContent = "";
}

function proveriFormu() {
  obrisiGreske();
  let sveJeDobro = true;

  const ime = document.getElementById("ime").value.trim();
  const email = document.getElementById("email").value.trim();
  const godina = Number(document.getElementById("godina").value);

  if (ime.length < 3) {
    document.getElementById("greska-ime").textContent = "Upiši ime i prezime.";
    sveJeDobro = false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("greska-email").textContent = "E-mail mora da ima @ i tačku.";
    sveJeDobro = false;
  }

  if (!Number.isInteger(godina) || godina < 1920 || godina > 2012) {
    document.getElementById("greska-godina").textContent = "Upiši godinu rođenja između 1920 i 2012.";
    sveJeDobro = false;
  }

  if (izborTrke.value == "") {
    document.getElementById("greska-trka").textContent = "Izaberi trku.";
    sveJeDobro = false;
  }

  if (uzmiPol() == "") {
    document.getElementById("greska-pol").textContent = "Izaberi pol.";
    sveJeDobro = false;
  }

  if (!document.getElementById("uslovi").checked) {
    document.getElementById("greska-uslovi").textContent = "Moraš da prihvatiš uslove učešća.";
    sveJeDobro = false;
  }

  return sveJeDobro;
}


forma.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!proveriFormu()) {
    return;
  }

  const prijava = {
    ime: document.getElementById("ime").value.trim(),
    email: document.getElementById("email").value.trim(),
    godina: Number(document.getElementById("godina").value),
    trka_id: Number(izborTrke.value),
    pol: uzmiPol(),
    majica: document.getElementById("majica").checked
  };

  const dugme = document.getElementById("posalji");
  dugme.disabled = true;

  const id = document.getElementById("id").value;
  let greska = null;

  if (id == "") {
    greska = await dodajPrijavu(prijava);
  } else {
    greska = await izmeniPrijavu(id, prijava);
  }

  if (greska) {
    poruka.className = "greska";
    poruka.textContent = "Nije sačuvano. Probaj ponovo.";
    dugme.disabled = false;
    return;
  }

  poruka.className = "uspeh";
  poruka.textContent = "Prijava je sačuvana!";

  setTimeout(function () {
    location.href = "prijave.html";
  }, 1000);
});

document.getElementById("obrisi-sve").addEventListener("click", function () {
  forma.reset();
  obrisiGreske();
  prikaziMapu();
});

izborTrke.addEventListener("change", prikaziMapu);

pokreni();
