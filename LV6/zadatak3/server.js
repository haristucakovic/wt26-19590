const http = require("http");
const fs = require("fs");
const url = require("url");

function xmlTekst(tekst) {
    return tekst.replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function posaljiXML(res, status, tijelo) {
    res.writeHead(status, { "Content-Type": "application/xml; charset=utf-8" });
    res.end('<?xml version="1.0" encoding="UTF-8"?>' + tijelo);
}

http.createServer(function (req, res) {
    const adresa = new url.URL(req.url, "http://localhost:8080");
    if (adresa.pathname !== "/provjera") {
        posaljiXML(res, 404, "<greska>Ruta nije pronađena.</greska>");
        return;
    }

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        posaljiXML(res, 405, "<greska>Dozvoljena je samo POST metoda.</greska>");
        return;
    }

    const tip = (req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (tip !== "application/x-www-form-urlencoded") {
        posaljiXML(res, 415, "<greska>Podaci moraju biti u x-www-form-urlencoded formatu.</greska>");
        return;
    }

    let tijeloZahtjeva = "";
    req.setEncoding("utf8");
    req.on("data", function (dio) {
        tijeloZahtjeva += dio;
    });

    req.on("end", function () {
        const parametri = new url.URLSearchParams(tijeloZahtjeva);
        const sifra = (parametri.get("sifra") || "").trim();
        const kolicina = Number(parametri.get("kolicina"));
        if (sifra === "" || !Number.isSafeInteger(kolicina) || kolicina <= 0) {
            posaljiXML(res, 400, "<greska>Unesite šifru i pozitivnu cijelu količinu.</greska>");
            return;
        }

        fs.readFile(__dirname + "/katalog.csv", "utf8", function (err, podaci) {
            if (err) {
                posaljiXML(res, 500, "<greska>Čitanje kataloga nije uspjelo.</greska>");
                return;
            }

            const artikli = podaci.trim().split(/\r?\n/).slice(1)
                .filter(function (red) { return red.trim() !== ""; })
                .map(function (red) {
                    return red.split(",").map(function (polje) { return polje.trim(); });
                });
            const artikal = artikli.find(function (polja) { return polja[0] === sifra; });
            if (!artikal) {
                posaljiXML(res, 404, "<greska>Nepoznata šifra artikla.</greska>");
                return;
            }

            const dostupno = Number(artikal[2]);
            if (artikal.length !== 3 || artikal[2] === "" || !Number.isSafeInteger(dostupno) || dostupno < 0) {
                posaljiXML(res, 500, "<greska>Neispravan zapis u katalogu.</greska>");
                return;
            }

            const mozeSeIzdati = kolicina <= dostupno;
            posaljiXML(res, mozeSeIzdati ? 200 : 409,
                "<provjera><sifra>" + xmlTekst(sifra) + "</sifra>" +
                "<trazeno>" + kolicina + "</trazeno>" +
                "<dostupno>" + dostupno + "</dostupno>" +
                "<moze_se_izdati>" + mozeSeIzdati + "</moze_se_izdati></provjera>");
        });
    });
}).listen(8080);
