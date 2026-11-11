const lista = document.getElementById("lista");
const stavke = lista.querySelectorAll("li");
const sazetak = document.getElementById("sazetak");

function postaviStanje(stavka, zavrsena) {
    stavka.classList.toggle("zavrsena", zavrsena);
    stavka.querySelector(".stanje").textContent = zavrsena ? "Završeno" : "Nezavršeno";
    const dugme = stavka.querySelector("button");
    dugme.textContent = zavrsena ? "Vrati u nezavršeno" : "Završi";
    dugme.setAttribute("aria-pressed", String(zavrsena));
}

function azurirajSazetak() {
    const zavrsene = lista.querySelectorAll("li.zavrsena").length;
    sazetak.textContent = "Završeno: " + zavrsene + " / " + stavke.length;
}

stavke.forEach(function (stavka) {
    // Jedan događaj na stavci obrađuje i klik na njeno dugme.
    stavka.addEventListener("click", function () {
        postaviStanje(stavka, !stavka.classList.contains("zavrsena"));
        azurirajSazetak();
    });
});

document.getElementById("ponisti").addEventListener("click", function () {
    stavke.forEach(function (stavka) {
        postaviStanje(stavka, false);
    });
    azurirajSazetak();
});

azurirajSazetak();
