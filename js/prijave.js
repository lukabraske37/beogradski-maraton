function bezHtml(tekst) {
  let rezultat = String(tekst);
  rezultat = rezultat.replaceAll("&", "&amp;");
  rezultat = rezultat.replaceAll("<", "&lt;");
  rezultat = rezultat.replaceAll(">", "&gt;");
  return rezultat;
}

async function prikaziPrijave() {
  const korisnik = await uzmiKorisnika();

  if (korisnik == null) {
    document.getElementById("tabela").style.display = "none";
    document.getElementById("nije-ulogovan").style.display = "flex";
    return;
  }

  const prijave = await uzmiMojePrijave();
  const telo = document.getElementById("telo");

  if (prijave == null) {
    telo.innerHTML = `<tr><td colspan="7" class="greska">Baza ne radi. Probaj kasnije.</td></tr>`;
    return;
  }

  if (prijave.length == 0) {
    telo.innerHTML = `<tr><td colspan="7">Još nemaš prijava. <a href="prijava.html">Prijavi se na trku</a></td></tr>`;
    return;
  }

  let html = "";
  let broj = 1;

  for (const prijava of prijave) {
    let majica = "Ne";

    if (prijava.majica) {
      majica = "Da";
    }

    html += `
      <tr>
        <td>${broj}</td>
        <td>${bezHtml(prijava.ime)}</td>
        <td>${bezHtml(prijava.email)}</td>
        <td>${prijava.trke.naziv}</td>
        <td>${prijava.pol}</td>
        <td>${majica}</td>
        <td>
          <div class="akcije">
            <a class="btn small" href="prijava.html?izmeni=${prijava.id}">Izmeni</a>
            <button class="btn small danger" onclick="obrisi(${prijava.id})">Obriši</button>
          </div>
        </td>
      </tr>
    `;

    broj = broj + 1;
  }

  telo.innerHTML = html;
}

async function obrisi(id) {
  if (!confirm("Da li sigurno hoćeš da obrišeš ovu prijavu?")) {
    return;
  }

  const greska = await obrisiPrijavu(id);

  if (greska) {
    alert("Brisanje nije uspelo. Probaj ponovo.");
    return;
  }

  prikaziPrijave();
}

prikaziPrijave();
