const ADRESA_BAZE = "https://bvkuhsnulvxidmieyixa.supabase.co";
const KLJUC_BAZE = "sb_publishable_e6R9cp3KrLQTRDY0lW3K3w_adh0zGcm";

const baza = supabase.createClient(ADRESA_BAZE, KLJUC_BAZE);


async function uzmiTrke() {
  const odgovor = await baza.from("trke").select("*").order("datum").order("id");

  if (odgovor.error) {
    return null;
  }

  return odgovor.data;
}

async function uzmiBrojPrijava() {
  const odgovor = await baza.from("prijave").select("id");

  if (odgovor.error) {
    return null;
  }

  return odgovor.data.length;
}

async function dodajPrijavu(prijava) {
  const odgovor = await baza.from("prijave").insert(prijava);
  return odgovor.error;
}


function lepDatum(datum) {
  const delovi = datum.split("-");
  return delovi[2] + "." + delovi[1] + "." + delovi[0] + ".";
}

function lepoVreme(vreme) {
  return vreme.substring(0, 5);
}
