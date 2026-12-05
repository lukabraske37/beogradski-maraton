async function prikaziTrke() {
  const mesto = document.getElementById("trke");
  const trke = await uzmiTrke();

  if (trke == null) {
    mesto.innerHTML = `<p class="greska">Baza ne radi. Probaj kasnije.</p>`;
    return;
  }

  let html = "";

  for (const trka of trke) {
    html += `
      <article class="card">
        <p class="kada">${lepDatum(trka.datum)} u ${lepoVreme(trka.vreme)}h</p>
        <div class="trka-vrh">
          <div>
            <h3>${trka.naziv}</h3>
            <p>${trka.km} km · ${trka.cena} RSD</p>
            <p class="gde">${trka.mesto}</p>
          </div>
          <a class="btn small" href="prijava.html?trka=${trka.id}">Prijavi se</a>
        </div>
        <iframe class="mapa" src="${mapaZaStranicu(trka)}" loading="lazy" title="Mapa starta"></iframe>
        <a href="${linkZaGoogleMaps(trka)}" target="_blank">Otvori u Google Maps</a>
      </article>
    `;
  }

  mesto.innerHTML = html;
}

prikaziTrke();
