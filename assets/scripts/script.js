const section = document.querySelector("section")                  // Sélectionne l'élément <section> pour y afficher les messages (victoire, nul).
const btnReset = document.querySelector(".btn-reset")              // Sélectionne le bouton de réinitialisation par sa classe.
const casesMorpion = document.querySelectorAll(".case")            // Récupère toutes les cases du plateau (NodeList des éléments avec la classe .case).

const combosWin =                                                  // Objet listant toutes les combinaisons gagnantes possibles (lignes, colonnes, diagonales).
{
    comboOne: [casesMorpion[0], casesMorpion[1], casesMorpion[2]],    // Ligne du haut.
    comboTwo: [casesMorpion[3], casesMorpion[4], casesMorpion[5]],    // Ligne du milieu.
    comboThree: [casesMorpion[6], casesMorpion[7], casesMorpion[8]],  // Ligne du bas.
    comboFour: [casesMorpion[0], casesMorpion[3], casesMorpion[6]],   // Colonne de gauche.
    comboFive: [casesMorpion[1], casesMorpion[4], casesMorpion[7]],   // Colonne du milieu.
    comboSix: [casesMorpion[2], casesMorpion[5], casesMorpion[8]],    // Colonne de droite.
    comboSeven: [casesMorpion[0], casesMorpion[4], casesMorpion[8]],  // Diagonale principale.
    comboEighth: [casesMorpion[2], casesMorpion[4], casesMorpion[6]], // Diagonale secondaire.
}

let endGame = false                                                // Indicateur de fin de partie : true empêche toute action supplémentaire.

btnReset.addEventListener("click", () => {                         // Ajoute un écouteur de clic sur le bouton reset.
    btnReset.onclick = location.reload()                           // Recharge la page pour réinitialiser le jeu 
})

function randomize(min, max) {                                     
    return Math.round(Math.random() * (max - min) + min)           
}

function openGame() {                                              // Initialise le jeu : attache les événements sur chaque case.
    casesMorpion.forEach((casePlayer => {                          // Parcourt chaque case du morpion.
        casePlayer.addEventListener("click", () => {               // Au clic sur une case, exécute le tour du joueur.
            if (casePlayer.textContent !== "" || endGame) return   // Si la case est déjà remplie ou la partie finie, on ignore le clic.

            casePlayer.textContent = "X"                           // Place le symbole du joueur dans la case cliquée.
            casePlayer.classList.add("player")                     // Ajoute la classe CSS pour styliser la case du joueur.

            win()                                                  // Vérifie immédiatement si le joueur vient de gagner.

            if (endGame === true) {                                // Si la partie est finie après le coup du joueur...
                console.log("Partie terminé, il n'est plus possible de selectionner une case"); // Message d'info en console.
                return                                             // Arrête la fonction pour empêcher tout autre traitement.
            }

            if (draw()) {                                          // Vérifie s'il y a égalité (toutes les cases remplies, pas de vainqueur).
                const p = document.createElement("p")              .
                p.textContent = "Match nul !!"                     
                p.style.color = "aliceblue"                        
                section.append(p)                                 
                return                                             // Arrête ici car la partie est terminée sur un match nul.
            }

            roundOrdi()                                            // L'ordinateur joue un coup aléatoire.

            win()                                                  // Vérifie si l'ordinateur a gagné après son coup.

            if (endGame === true) {                                // Si la partie est finie après le coup de l'ordi...
                console.log("Partie terminé, il n'est plus possible de selectionner une case"); // Info console.
                return                                             // Stoppe la suite.
            }

            if (draw()) {                                          // Re-vérifie le match nul après le coup de l'ordinateur.
                const p = document.createElement("p")              
                p.textContent = "Match nul !!"                    
                p.style.color = "aliceblue"                        
                section.append(p)                                  
                return                                             // Fin du traitement : la partie est nulle.
            }
        })                                                      
    }))                                                           
}                                                                  

function roundOrdi() {                                             
    let caseRandom = randomize(0, casesMorpion.length - 1)         // Choisit un index aléatoire entre 0 et 8.

    while (casesMorpion[caseRandom].textContent !== "") {          // Tant que la case choisie est déjà occupée...
        caseRandom = randomize(0, casesMorpion.length - 1)         // Re-tire un index aléatoire jusqu'à trouver une case vide.
    }
    casesMorpion[caseRandom].textContent = "O"                     // Place le symbole de l'ordinateur dans la case libre.
    casesMorpion[caseRandom].classList.add("ordi")                 // Ajoute la classe CSS pour la case de l'ordinateur.
}

function win() {                                                   // Vérifie toutes les combinaisons gagnantes pour X et pour O.
    if (                                                           
        (combosWin.comboOne.every(cell => cell.textContent === "X") || 
            combosWin.comboTwo.every(cell => cell.textContent === "X") || 
            combosWin.comboThree.every(cell => cell.textContent === "X") || 
            combosWin.comboFour.every(cell => cell.textContent === "X") || 
            combosWin.comboFive.every(cell => cell.textContent === "X") || 
            combosWin.comboSix.every(cell => cell.textContent === "X") ||  
            combosWin.comboSeven.every(cell => cell.textContent === "X") || 
            combosWin.comboEighth.every(cell => cell.textContent === "X"))  
    ) {
        const p = document.createElement("p")                      
        p.textContent = "Le joueur X a gagné"                      
        p.classList.add("player")                              
        section.append(p)                                          
        endGame = true                                             // Marque la fin de la partie.
    }

    if (                                                           
        (combosWin.comboOne.every(cell => cell.textContent === "O") ||  
            combosWin.comboTwo.every(cell => cell.textContent === "O") || 
            combosWin.comboThree.every(cell => cell.textContent === "O") ||
            combosWin.comboFour.every(cell => cell.textContent === "O") || 
            combosWin.comboFive.every(cell => cell.textContent === "O") || 
            combosWin.comboSix.every(cell => cell.textContent === "O") || 
            combosWin.comboSeven.every(cell => cell.textContent === "O") || 
            combosWin.comboEighth.every(cell => cell.textContent === "O"))  
    ) {
        const p = document.createElement("p")                      
        p.textContent = "Le joueur O a gagné"                      
        p.classList.add("ordi")                                    
        section.append(p)                                         
        endGame = true                                             // Marque la fin de la partie.
    }
}

function draw() {                                                  // Détermine s'il y a un match nul (toutes les cases sont remplies).
    return [...casesMorpion].every(cell => cell.textContent !== "")// Convertit la NodeList en tableau, vérifie que chaque case n'est pas vide.
}

openGame()                                                       