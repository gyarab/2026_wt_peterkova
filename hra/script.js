
// Přepínání jednotlivých stránek
const odkazy = document.querySelectorAll("[data-stranka]");
const stranky = document.querySelectorAll(".stranka");

function zobrazStranku(nazev) {

    // Schováme všechny stránky
    stranky.forEach(function(stranka) {
        stranka.classList.add("d-none");
    });

    // Zobrazíme vybranou stránku
    document.getElementById(nazev).classList.remove("d-none");

    // Zavřeme hamburger menu na mobilu
    const menu = document.getElementById("menu");
    const bootstrapMenu = bootstrap.Collapse.getInstance(menu);

    if (bootstrapMenu) {
        bootstrapMenu.hide();
    }
}

// Kliknutí na odkazy v menu
odkazy.forEach(function(odkaz) {

    odkaz.addEventListener("click", function() {

        const stranka = odkaz.dataset.stranka;
        zobrazStranku(stranka);

    });

});

// Tlačítko Hrát hru
document.getElementById("start-hra").addEventListener("click", function() {

    zobrazStranku("hra");
    spustHru();

});
