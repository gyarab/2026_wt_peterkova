
// Najdeme prvky na stránce
const hraciPlocha = document.getElementById("hraci-plocha");
const skoreText = document.getElementById("skore");
const casText = document.getElementById("cas");
const zprava = document.getElementById("zprava");
const novaHra = document.getElementById("nova-hra");

// Proměnné hry
let skore = 0;
let cas = 30;
let casovac;
let pohybKrtka;
let hraBezi = false;
let posledniDira = -1;

// Vytvoření 12 děr
const diry = [];

for (let i = 0; i < 12; i++) {

    const sloupec = document.createElement("div");
    sloupec.classList.add("col");

    const dira = document.createElement("button");
    dira.classList.add("dira");
    dira.textContent = "";

    dira.addEventListener("click", function() {

        if (hraBezi && dira.classList.contains("krtek")) {

            skore++;
            skoreText.textContent = skore;

            dira.classList.remove("krtek");
            dira.textContent = "";

            posledniDira = -1;
        }

    });

    sloupec.appendChild(dira);
    hraciPlocha.appendChild(sloupec);

    diry.push(dira);
}


// Náhodné objevení krtka
function ukazKrtka() {

    // Schováme předchozího krtka
    diry.forEach(function(dira) {
        dira.classList.remove("krtek");
        dira.textContent = "";
    });

    // Vybereme náhodnou díru
    let nahodnaDira;

    do {
        nahodnaDira = Math.floor(Math.random() * diry.length);
    } while (nahodnaDira === posledniDira);

    posledniDira = nahodnaDira;

    // Ukážeme krtka
    diry[nahodnaDira].classList.add("krtek");
    diry[nahodnaDira].textContent = "🐹";
}


// Spuštění hry
function spustHru() {

    // Zastavíme případnou předchozí hru
    clearInterval(casovac);
    clearInterval(pohybKrtka);

    skore = 0;
    cas = 30;
    hraBezi = true;
    posledniDira = -1;

    skoreText.textContent = skore;
    casText.textContent = cas;
    zprava.textContent = "Hra začala! Chytej krtky!";

    // První krtek se objeví hned
    ukazKrtka();

    // Krtek se mění každou sekundu
    pohybKrtka = setInterval(ukazKrtka, 1000);

    // Odpočet času
    casovac = setInterval(function() {

        cas--;
        casText.textContent = cas;

        if (cas <= 0) {
            konecHry();
        }

    }, 1000);
}


// Konec hry
function konecHry() {

    hraBezi = false;

    clearInterval(casovac);
    clearInterval(pohybKrtka);

    diry.forEach(function(dira) {
        dira.classList.remove("krtek");
        dira.textContent = "";
    });

    zprava.textContent = "Konec hry! Získala jsi " + skore + " bodů.";
}


// Tlačítko Nová hra
novaHra.addEventListener("click", spustHru);

document.getElementById("start-hra").addEventListener("click", spustHru);