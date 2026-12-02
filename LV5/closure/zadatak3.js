function napraviResurs(pocetnaKolicina) {
    if (!Number.isFinite(pocetnaKolicina) || pocetnaKolicina < 0) {
        throw new RangeError("Početna količina mora biti nenegativan broj.");
    }

    let stanje = pocetnaKolicina;

    return {
        potrosi: function (kolicina) {
            if (!Number.isFinite(kolicina) || kolicina < 0 || kolicina > stanje) {
                return false;
            }
            stanje -= kolicina;
            return true;
        },
        preostalo: function () {
            return stanje;
        }
    };
}

const papir = napraviResurs(100);
const drugiPapir = napraviResurs(50);

console.log("Potrošnja vraća true ako je izvršena, a false ako je odbijena.");
console.log("Početna stanja:", papir.preostalo(), drugiPapir.preostalo());
console.log(papir.potrosi(30));
console.log("Nakon potrošnje prvog resursa:", papir.preostalo(), drugiPapir.preostalo());
console.log(drugiPapir.potrosi(10));
console.log("Nakon potrošnje drugog resursa:", papir.preostalo(), drugiPapir.preostalo());
console.log(papir.potrosi(-5));
console.log(papir.potrosi(80));
console.log("Nakon odbijenih potrošnji:", papir.preostalo(), drugiPapir.preostalo());
