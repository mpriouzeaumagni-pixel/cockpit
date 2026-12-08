// Mission décollage — ton fichier JavaScript.
// Avant chaque exercice, remplis le tableau du TP.
// Enregistre, recharge la page et vérifie ton résultat.

// Exercice 1 — Mettre le contact et Afficher « Contact établi ».

const contact = document.querySelector(".contact");



function pastilleVert(){
    const pastille = document.querySelector(".pastille")
    pastille.style.background = "green";
    const libelle = document.querySelector(".contact-libelle")
    libelle.textContent = "Contact établi";}

contact.addEventListener("click",  pastilleVert);


// Exercice 3 — Installer un écouteur sur chaque commande.
const commandes = document.querySelectorAll(".commande")
const voyant = document.querySelectorAll(".voyant")


function basculerAllume(event) {
  event.currentTarget.classList.toggle('allume');
}

commandes.forEach(function(commande) {
  commande.addEventListener("click", basculerAllume);
});




// Exercice 4 — Allumer uniquement la navigation.
const navigation = document.querySelector("#navigation")
const allCommandes = document.querySelectorAll(".commande")


function navactiv(event) {
    allCommandes.forEach(function(commande){
        commande.classList.toggle('allume')
    })
    classList.toggle("allume");}

navigation.addEventListener("click", navactiv)

// Exercice 5 — Allumer uniquement la propulsion.

// Exercice 6 — Déclencher le décollage.

// Exercice 7 — Réinitialiser le cockpit.

// Exercice 8 — Activer uniquement Radio et Radar.
