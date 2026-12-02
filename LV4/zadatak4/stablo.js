const godine = document.querySelectorAll(".godina");

godine.forEach(function (godina) {
    godina.addEventListener("click", function () {
        const predmeti = document.getElementById(godina.getAttribute("aria-controls"));
        const otvoreno = godina.getAttribute("aria-expanded") === "true";

        predmeti.style.display = otvoreno ? "none" : "block";
        godina.querySelector(".znak").textContent = otvoreno ? "+" : "-";
        godina.setAttribute("aria-expanded", String(!otvoreno));
    });
});
