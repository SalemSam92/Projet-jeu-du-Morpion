const section = document.querySelector("section")                  // Sélectionne l'élément <section> du DOM pour y ajouter des messages (victoire, nul).
const btnReset = document.querySelector(".btn-reset")            // Sélectionne le bouton de reset via sa classe .btn-reset.
const casesMorpion = document.querySelectorAll(".case")            // Récupère toutes les cases du morpion (NodeList des éléments avec classe .case).

const combosWin = [                                                // Tableau contenant un objet avec toutes les combinaisons gagnantes.
    {
        comboOne: [casesMorpion[0], casesMorpion[1], casesMorpion[2]],   // Ligne 1
        comboTwo: [casesMorpion[3], casesMorpion[4], casesMorpion[5]],   // Ligne 2
        comboThree: [casesMorpion[6], casesMorpion[7], casesMorpion[8]], // Ligne 3
        comboFour: [casesMorpion[0], casesMorpion[3], casesMorpion[6]],  // Colonne 1
        comboFive: [casesMorpion[1], casesMorpion[4], casesMorpion[7]],  // Colonne 2
        comboSix: [casesMorpion[2], casesMorpion[5], casesMorpion[8]],   // Colonne 3
        comboSeven: [casesMorpion[0], casesMorpion[4], casesMorpion[8]], // Diagonale principale
        comboEighth: [casesMorpion[2], casesMorpion[4], casesMorpion[6]], // Diagonale secondaire 
    }
]

let endGame = false                                                // Flag pour indiquer si la partie est terminée (empêche nouveaux clics).

btnReset.addEventListener("click", () => {                          // Ajoute un écouteur sur le bouton de reset.
    btnReset.onclick = location.reload()                            // rafraichi la page au click sur le boutton reset
})

function randomize(min, max) {                                     // Génère un entier aléatoire entre min et max inclus.
    return Math.round(Math.random() * (max - min) + min)
}

function openGame() {                                              // Initialise les événements de clic sur chaque case du morpion.
    casesMorpion.forEach((casePlayer => {                          // Parcourt chaque case.
        casePlayer.addEventListener("click", () => {               // Au clic sur une case :
            if (casePlayer.textContent !== "" || endGame) return   // Si la case est déjà remplie ou la partie finie, on ignore.
            casePlayer.textContent = "X"                           // Marque la case pour le joueur humain (X).
            casePlayer.classList.add("player")                     // Ajoute une classe CSS pour le style du joueur.
            win()                                                  // Vérifie s’il y a une victoire après le coup du joueur.
            if (endGame===true) {                                  // Si la partie est déjà finie après ce coup :
                console.log("Partie terminé, il n'est plus possible de selectionner une case");
                return                                             // On arrête le traitement.
            }
            if (draw()) {                                          // Vérifie s’il y a match nul (toutes les cases remplies).
                const p = document.createElement("p")              // Crée un message.
                p.textContent = "Match nul !!"
                p.style.color = "aliceblue"
                section.append(p)                                  // Affiche le message dans la section.
                return                                             // Arrête sans faire jouer l’ordi.
            }
            roundOrdi()                                            // Tour de l’ordinateur (place un "O" aléatoirement).
            win()                                                  // Vérifie s’il y a une victoire après le coup de l’ordi.
            if (endGame===true) {                                  // Si la partie est finie après le coup de l’ordi :
                console.log("Partie terminé, il n'est plus possible de selectionner une case");
                return
            }
            if (draw()) {                                          // Re-vérifie le match nul après le coup de l’ordi.
                const p = document.createElement("p")
                p.textContent = "Match nul !!"
                p.style.color = "aliceblue"
                section.append(p)
                return
            }
        })
    }))
}

function roundOrdi() {                                             // Logique de l’ordinateur : choix d’une case libre aléatoire.
    let caseRandom = randomize(0, casesMorpion.length - 1)         // Choisit une case au hasard.

    while (casesMorpion[caseRandom].textContent !== "") {          // Tant que la case choisie est occupée...
        caseRandom = randomize(0, casesMorpion.length - 1)         // ...on pioche une autre case au hasard.
    }
    casesMorpion[caseRandom].textContent = "O"                     // Marque la case avec "O".
    casesMorpion[caseRandom].classList.add("ordi")                 // Ajoute une classe CSS pour le style de l’ordi.
}

function win() {                                                   // Vérifie si X ou O a une combinaison gagnante.
    combosWin.forEach((optionForWin => {                           // Parcourt l’unique objet des combinaisons.
        if (                                                       // Teste toutes les combinaisons gagnantes pour "X".
            optionForWin.comboOne.every(cell => cell.textContent === "X") ||
            optionForWin.comboTwo.every(cell => cell.textContent === "X") ||
            optionForWin.comboThree.every(cell => cell.textContent === "X") ||
            optionForWin.comboFour.every(cell => cell.textContent === "X") ||
            optionForWin.comboFive.every(cell => cell.textContent === "X") ||
            optionForWin.comboSix.every(cell => cell.textContent === "X") ||
            optionForWin.comboSeven.every(cell => cell.textContent === "X") ||
            optionForWin.comboEighth.every(cell => cell.textContent === "X")
        ) {
            const p = document.createElement("p")                  // Crée un message de victoire pour X.
            p.textContent = "Le joueur X a gagné"
            p.classList.add("player")
            section.append(p)
            endGame = true                                         // Bloque la suite de la partie.
        }
        if (                                                       // Teste toutes les combinaisons gagnantes pour "O".
            optionForWin.comboOne.every(cell => cell.textContent === "O") ||
            optionForWin.comboTwo.every(cell => cell.textContent === "O") ||
            optionForWin.comboThree.every(cell => cell.textContent === "O") ||
            optionForWin.comboFour.every(cell => cell.textContent === "O") ||
            optionForWin.comboFive.every(cell => cell.textContent === "O") ||
            optionForWin.comboSix.every(cell => cell.textContent === "O") ||
            optionForWin.comboSeven.every(cell => cell.textContent === "O") ||
            optionForWin.comboEighth.every(cell => cell.textContent === "O")
        ) {
            const p = document.createElement("p")                  // Crée un message de victoire pour O.
            p.textContent = "Le joueur O a gagné"
            p.classList.add("ordi")
            section.append(p)
            endGame = true
        }
    }))
}

function draw() {                                                  // Détermine si toutes les cases sont remplies (match nul).
    return [...casesMorpion].every(cell => cell.textContent !== "")// Convertit NodeList en array et teste chaque case non vide.
}

openGame()                                                         // Lance l’initialisation des événements de clic.