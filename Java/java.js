console.log("Cake!"); //console in chrome inspect/laat zien dat de site werkt als het ware

const button = document.querySelector('#kaars-aan-btn'); //zoekt de knop kaars aan in html
//dit is wat ik erbij heb gedaan, wat niet in de les uitgelegd is, maar ik wel via youtube heb gevolgd voor een leuk confetti effect als ik op kaars aan klik
const jsConfetti = new JSConfetti(); 

button.addEventListener('click', () => { //deze functie zegt, als je op knop klikt gebeurt confetti
    jsConfetti.addConfetti()
} )

const afbeelding = document.getElementById("taartAfbeelding"); //koppelt img element in html aan variabele afbeelding
let gekozenSmaak = ""; //Dit is een lege "variabele", let omdat de waarde later gaat veranderen 

//document.getElementById betekent "zoek specifiek dit in mijn html bestand"
document.getElementById("vanille-btn").onclick = function() { // gekozensmaak zorgt ervoor dat vanille als smaak onthouden wordt
    gekozenSmaak = "vanille";
    afbeelding.src = "images/vanilletaart.png"; //src zorgt ervoor dat het plaatje vanille dan getoont wordt
};
//onclick = function spreekt voor zichzelf, "doe dit wanneer je erop klikt"
document.getElementById("chocolade-btn").onclick = function() {
    gekozenSmaak = "chocolade";
    afbeelding.src = "images/chocoladetaart.png"; //src verandert elk plaatje dat getoont wordt, deze heb ik ook dezelfde naam gegeven in mijn map
};

document.getElementById("glazuur-btn").onclick = function() { //als je eerder op vanille geklikt hebt, krijg je nu vanille met glazuur te zien
    if (gekozenSmaak === "vanille") { // === wordt gebruikt als, is dit gelijk aan? 
        afbeelding.src = "images/vanilleglazuur.png";
    } else if (gekozenSmaak === "chocolade") { //zelfde als bij vanille, maar dan met chocolade
        afbeelding.src = "images/chocoglazuur.png";
    }
}; 

document.getElementById("kaars-btn").onclick = function() { //checkt de gekozen smaak en toont dan de juiste afbeelding
    if (gekozenSmaak === "vanille") {
        afbeelding.src = "images/vanilleglazuurkaars.png"; //taart+glazuur+onaangebrand kaarsje
    } else if (gekozenSmaak === "chocolade") {
        afbeelding.src = "images/chocolaglazuurkaars.png";
    }
};

document.getElementById("kaars-aan-btn").onclick = function() { //taart+glazuur+aangebrand kaarsje
    if (gekozenSmaak === "vanille") {
        afbeelding.src = "images/vanilleglazuurkaarsaan.png";
    } else if (gekozenSmaak === "chocolade") {
        afbeelding.src = "images/chocoglazuurkaarsaan.png";
    }
}; 