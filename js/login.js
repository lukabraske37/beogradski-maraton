const formaLogin = document.getElementById("forma-login");
const poruka = document.getElementById("poruka");


async function pokreni() {
  const korisnik = await uzmiKorisnika();

  if (korisnik == null) {
    return;
  }

  formaLogin.style.display = "none";
  document.getElementById("vec-ulogovan").style.display = "flex";
  document.getElementById("moj-email").textContent = korisnik.email;
}


function obrisiGreske() {
  document.getElementById("greska-email").textContent = "";
  document.getElementById("greska-lozinka").textContent = "";
  poruka.textContent = "";
}

function proveriPolja() {
  obrisiGreske();
  let sveJeDobro = true;

  const email = document.getElementById("email").value.trim();
  const lozinka = document.getElementById("lozinka").value;

  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("greska-email").textContent = "E-mail mora da ima @ i tačku.";
    sveJeDobro = false;
  }

  if (lozinka.length < 6) {
    document.getElementById("greska-lozinka").textContent = "Lozinka mora da ima bar 6 znakova.";
    sveJeDobro = false;
  }

  return sveJeDobro;
}

function pokaziGresku(tekst) {
  poruka.className = "greska";
  poruka.textContent = tekst;
}

function idiDalje() {
  const link = new URLSearchParams(location.search);

  if (link.get("nazad") == "prijave") {
    location.href = "prijave.html";
    return;
  }

  if (link.get("trka")) {
    location.href = "prijava.html?trka=" + link.get("trka");
    return;
  }

  location.href = "prijava.html";
}


formaLogin.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!proveriPolja()) {
    return;
  }

  const email = document.getElementById("email").value.trim();
  const lozinka = document.getElementById("lozinka").value;

  const greska = await ulogujSe(email, lozinka);

  if (greska != "") {
    pokaziGresku(greska);
    return;
  }

  idiDalje();
});

document.getElementById("dugme-registracija").addEventListener("click", async function () {
  if (!proveriPolja()) {
    return;
  }

  const email = document.getElementById("email").value.trim();
  const lozinka = document.getElementById("lozinka").value;

  const greska = await napraviNalog(email, lozinka);

  if (greska != "") {
    pokaziGresku(greska);
    return;
  }

  idiDalje();
});

pokreni();
