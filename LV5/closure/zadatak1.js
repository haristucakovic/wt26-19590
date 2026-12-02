function dodajDva(broj) {
    return broj + 2;
}

function jednom(callback) {
    let pozvana = false;
    let rezultat;

    return function (vrijednost) {
        if (!pozvana) {
            rezultat = callback(vrijednost);
            pozvana = true;
        }
        return rezultat;
    };
}

console.log(dodajDva(1));
console.log(dodajDva(2));
console.log(dodajDva(10));

const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));
console.log(jednomFunkcija(10));
console.log(jednomFunkcija(9001));
