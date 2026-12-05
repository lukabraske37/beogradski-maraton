function otvoriMeni() {
  document.getElementById("meni").classList.toggle("open");
}

async function srediMeni() {
  const korisnik = await uzmiKorisnika();
  const link = document.getElementById("nalog");

  if (korisnik == null) {
    return;
  }

  link.textContent = "Odjavi se";
  link.href = "index.html";

  link.addEventListener("click", async function (e) {
    e.preventDefault();
    await odjaviSe();
    location.href = "index.html";
  });
}

srediMeni();
