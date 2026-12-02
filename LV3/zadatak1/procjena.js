const p1 = 5;
const p2 = 15;

function procijeniCekanjeZaPutnika(minute) {
    if (minute <= p1) return "Kratko čekanje";
    if (minute <= p2) return "Umjereno čekanje";
    return "Dugo čekanje";
}

console.log("Procjena čekanja za putnika: od 0 do 5 minuta uključivo je kratko čekanje, preko 5 do 15 minuta uključivo je umjereno čekanje, a preko 15 minuta je dugo čekanje.");

const unos = prompt("Unesite vrijeme čekanja putnika u minutama. Decimalni separator je tačka.");

if (unos === null) {
    alert("Unos je otkazan.");
} else if (unos.trim() === "") {
    alert("Unesite nenegativan broj minuta.");
} else {
    const minute = Number(unos);
    if (!Number.isFinite(minute) || minute < 0) {
        alert("Unesite nenegativan broj minuta.");
    } else {
        alert(procijeniCekanjeZaPutnika(minute));
    }
}
