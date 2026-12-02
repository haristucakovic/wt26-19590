function generisiPlan(n, k) {
    console.log("Plan vježbanja. Nakon posljednjeg ponavljanja plan završava bez pauze.");

    for (let i = 1; i <= n; i++) {
        console.log("Ponavljanje " + i + ": vježbanje.");
        if (i % k === 0 && i < n) {
            console.log("Pauza.");
        }
    }
}

function pokreniPlan() {
    const unosN = prompt("Unesite pozitivan cijeli broj ponavljanja n.");
    if (unosN === null) {
        alert("Unos je otkazan.");
        return;
    }

    const n = Number(unosN);
    if (unosN.trim() === "" || !Number.isSafeInteger(n) || n <= 0) {
        alert("Broj ponavljanja n mora biti pozitivan cijeli broj.");
        return;
    }

    const unosK = prompt("Unesite pozitivan cijeli broj k nakon kojeg slijedi pauza.");
    if (unosK === null) {
        alert("Unos je otkazan.");
        return;
    }

    const k = Number(unosK);
    if (unosK.trim() === "" || !Number.isSafeInteger(k) || k <= 0) {
        alert("Razmak između pauza k mora biti pozitivan cijeli broj.");
        return;
    }

    generisiPlan(n, k);
}

pokreniPlan();
