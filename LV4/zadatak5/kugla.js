const forma = document.getElementById("forma");
const poluprecnik = document.getElementById("poluprecnik");
const zapremina = document.getElementById("zapremina");
const greska = document.getElementById("greska");

forma.addEventListener("submit", function (dogadjaj) {
    dogadjaj.preventDefault();
    const unos = poluprecnik.value.trim();
    const r = Number(unos);

    if (unos === "" || !Number.isFinite(r) || r < 0) {
        greska.textContent = "Unesite ispravan nenegativan poluprečnik.";
        return;
    }

    const rezultat = (4 / 3) * Math.PI * Math.pow(r, 3);
    if (!Number.isFinite(rezultat)) {
        greska.textContent = "Poluprečnik je prevelik za izračunavanje zapremine.";
        return;
    }

    zapremina.value = rezultat.toFixed(4);
    greska.textContent = "";
});
