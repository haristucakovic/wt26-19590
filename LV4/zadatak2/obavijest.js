const forma = document.getElementById("forma");
const naslov = document.getElementById("naslov");
const tekst = document.getElementById("tekst");
const kategorija = document.getElementById("kategorija");
const greska = document.getElementById("greska");
const pregled = document.getElementById("pregled");

forma.addEventListener("submit", function (dogadjaj) {
    dogadjaj.preventDefault();
    const noviNaslov = naslov.value.trim();
    const noviTekst = tekst.value.trim();

    // Cijeli unos se provjerava prije promjene bilo kojeg dijela pregleda.
    if (noviNaslov === "" || noviTekst === "") {
        greska.textContent = "Unesite i naslov i tekst obavijesti.";
        return;
    }

    greska.textContent = "";
    document.getElementById("pregled-naslov").textContent = noviNaslov;
    document.getElementById("pregled-tekst").textContent = noviTekst;
    document.getElementById("pregled-kategorija").textContent = kategorija.options[kategorija.selectedIndex].textContent;
    pregled.className = kategorija.value;
});

forma.addEventListener("reset", function () {
    greska.textContent = "";
});
