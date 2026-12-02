const http = require("http");
const fs = require("fs");
const url = require("url");

http.createServer(function (req, res) {
    const adresa = new url.URL(req.url, "http://localhost:8080");
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (adresa.pathname !== "/sazetak") {
        res.writeHead(404);
        res.end(JSON.stringify({ greska: "Ruta nije pronađena." }));
        return;
    }

    if (req.method !== "GET") {
        res.writeHead(405, { Allow: "GET" });
        res.end(JSON.stringify({ greska: "Dozvoljena je samo GET metoda." }));
        return;
    }

    const parametar = adresa.searchParams.get("format");
    const format = parametar === null ? "json" : parametar;
    if (format !== "json" && format !== "xml") {
        res.writeHead(400);
        res.end(JSON.stringify({ greska: "Podržani formati su json i xml." }));
        return;
    }

    fs.readFile(__dirname + "/podaci.csv", "utf8", function (err, podaci) {
        if (err) {
            res.writeHead(500);
            res.end(JSON.stringify({ greska: "Čitanje podataka nije uspjelo." }));
            return;
        }

        const redovi = podaci.trim().split(/\r?\n/).slice(1)
            .filter(function (red) { return red.trim() !== ""; });
        const sazetak = { broj_zapisa: 0, ukupno_sati: 0, ukupno_zavrseno: 0 };

        for (const red of redovi) {
            const polja = red.split(",").map(function (polje) { return polje.trim(); });
            const sati = Number(polja[1]);
            const zavrseno = Number(polja[2]);
            if (polja.length !== 3 || polja[1] === "" || polja[2] === "" ||
                !Number.isFinite(sati) || !Number.isFinite(zavrseno)) {
                res.writeHead(500);
                res.end(JSON.stringify({ greska: "Neispravan zapis u podaci.csv." }));
                return;
            }

            sazetak.broj_zapisa++;
            sazetak.ukupno_sati += sati;
            sazetak.ukupno_zavrseno += zavrseno;
        }

        if (format === "xml") {
            res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
            res.end('<?xml version="1.0" encoding="UTF-8"?>' +
                "<sazetak><broj_zapisa>" + sazetak.broj_zapisa + "</broj_zapisa>" +
                "<ukupno_sati>" + sazetak.ukupno_sati + "</ukupno_sati>" +
                "<ukupno_zavrseno>" + sazetak.ukupno_zavrseno + "</ukupno_zavrseno></sazetak>");
        } else {
            res.writeHead(200);
            res.end(JSON.stringify(sazetak));
        }
    });
}).listen(8080);
