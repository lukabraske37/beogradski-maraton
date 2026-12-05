async function prikaziBrojPrijava() {
  const broj = await uzmiBrojPrijava();
  const mesto = document.getElementById("broj-prijava");

  if (broj == null) {
    mesto.textContent = "?";
    return;
  }

  mesto.textContent = broj;
}

prikaziBrojPrijava();
