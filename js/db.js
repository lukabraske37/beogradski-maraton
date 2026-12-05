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

async function uzmiSvePrijave() {
  const odgovor = await baza.from("prijave").select("*, trke(naziv)").order("id");

  if (odgovor.error) {
    return null;
  }

  return odgovor.data;
}

async function uzmiPrijavu(id) {
  const odgovor = await baza.from("prijave").select("*").eq("id", id);

  if (odgovor.error) {
    return null;
  }

  if (odgovor.data.length == 0) {
    return null;
  }

  return odgovor.data[0];
}

async function dodajPrijavu(prijava) {
  const odgovor = await baza.from("prijave").insert(prijava);
  return odgovor.error;
}

async function izmeniPrijavu(id, prijava) {
  const odgovor = await baza.from("prijave").update(prijava).eq("id", id);
  return odgovor.error;
}

async function obrisiPrijavu(id) {
  const odgovor = await baza.from("prijave").delete().eq("id", id);
  return odgovor.error;
}


function lepDatum(datum) {
  const delovi = datum.split("-");
  return delovi[2] + "." + delovi[1] + "." + delovi[0] + ".";
}

function lepoVreme(vreme) {
  return vreme.substring(0, 5);
}

function mapaZaStranicu(trka) {
  return "https://maps.google.com/maps?q=" + trka.lat + "," + trka.lng + "&z=15&output=embed";
}

function linkZaGoogleMaps(trka) {
  return "https://www.google.com/maps/search/?api=1&query=" + trka.lat + "," + trka.lng;
}
