const http = require("http");
const fs = require("fs");

http.createServer(function (req, res) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method !== "GET") {
        res.writeHead(405, { Allow: "GET" });
        res.end(JSON.stringify({ greska: "Dozvoljena je samo GET metoda." }));
        return;
    }

    fs.readFile(__dirname + "/imenik.txt", function (err, podaci) {
        if (err) {
            res.writeHead(500);
            res.end(JSON.stringify({ greska: "Čitanje imenika nije uspjelo." }));
            return;
        }

        const imenik = podaci.toString("utf8").split(/\r?\n/)
            .filter(function (red) { return red.trim() !== ""; })
            .map(function (red) {
                const polja = red.split(",").map(function (polje) { return polje.trim(); });
                return {
                    ime: polja[0],
                    prezime: polja[1],
                    adresa: polja[2],
                    broj_telefona: polja[3]
                };
            });

        res.writeHead(200);
        res.end(JSON.stringify(imenik));
    });
}).listen(8080);
