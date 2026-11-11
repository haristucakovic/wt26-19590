const forma = document.getElementById("forma");
const naziv = document.getElementById("naziv");
const iznos = document.getElementById("iznos");
const greska = document.getElementById("greska");
const stavke = document.getElementById("stavke");

function zbirUFeninzima() {
    // Zbir izvodimo iz stvarnih redova, bez zasebno sačuvanog ukupnog stanja.
    let zbir = 0;
    for (const red of stavke.rows) {
        zbir += Math.round(Number(red.cells[1].textContent) * 100);
    }
    return zbir;
}

function azurirajSazetak() {
    document.getElementById("zbir").textContent = (zbirUFeninzima() / 100).toFixed(2);
    document.getElementById("broj-stavki").textContent = "Broj stavki: " + stavke.rows.length;
}

forma.addEventListener("submit", function (dogadjaj) {
    dogadjaj.preventDefault();
    const noviNaziv = naziv.value.trim();
    const unos = iznos.value.trim();
    const noviIznos = Number(unos);
    const feninga = Math.round(noviIznos * 100);

    if (noviNaziv === "" || unos === "" || !Number.isFinite(noviIznos) || noviIznos < 0) {
        greska.textContent = "Unesite naziv i ispravan nenegativan iznos.";
        return;
    }

    if (!Number.isSafeInteger(feninga) || !Number.isSafeInteger(zbirUFeninzima() + feninga)) {
        greska.textContent = "Iznos je prevelik za pouzdan obračun. Unesite manji iznos.";
        return;
    }

    // Novi red je na kraju tbody, neposredno prije reda sa zbirom u tfoot.
    const red = stavke.insertRow();
    red.insertCell().textContent = noviNaziv;
    red.insertCell().textContent = (feninga / 100).toFixed(2);
    azurirajSazetak();
    greska.textContent = "";
    forma.reset();
    naziv.focus();
});

azurirajSazetak();
