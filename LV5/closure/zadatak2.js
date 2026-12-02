function napraviNezasticeniProfil() {
    let profil = { naziv: "Početni" };

    return {
        pregled: function () { return profil; },
        postaviNaziv: function (n) { profil.naziv = n; }
    };
}

const nezasticeniProfil = napraviNezasticeniProfil();
const referenca = nezasticeniProfil.pregled();
referenca.naziv = "Izmijenjen izvana";
console.log("Očekivani naziv nakon vanjske izmjene: Izmijenjen izvana");
console.log(nezasticeniProfil.pregled());

function napraviProfil() {
    let profil = { naziv: "Početni", godina: 2026 };

    return {
        pregled: function () {
            return { naziv: profil.naziv, godina: profil.godina };
        },
        postaviNaziv: function (n) { profil.naziv = n; }
    };
}

const profil = napraviProfil();
const kopija = profil.pregled();
kopija.naziv = "Izmijenjen izvana";
kopija.godina = 2000;
console.log(profil.pregled());
profil.postaviNaziv("Novi naziv");
console.log(profil.pregled());

console.log("Varijabla profil je privatna jer je deklarisana unutar funkcije. Ako pregled vrati njen objekat, pozivalac dobija referencu i može mijenjati njegova svojstva. Vraćanjem novog objekta kopiraju se primitivne vrijednosti naziv i godina, pa izmjene kopije ne mijenjaju privatni profil.");
