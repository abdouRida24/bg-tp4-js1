"use strict";

const Students = [
  { id: 1000, nom: "JOHN",   prenom: "DOE",     moyenne: 14, autre: 5 },
  { id: 2000, nom: "BOB",    prenom: "CARLTON", moyenne: 7,  autre: 1 },
  { id: 3000, nom: "RAYANE", prenom: "SMITH",   moyenne: 13, autre: 3 }
];
function B(moyenne) {
  return moyenne >= 10;
}

function A() {

  for (const s of Students) {
    const resultat = B(s.moyenne) ? "ADMIS" : "AJOURNÉ";
    console.log(`${s.id}: ${resultat}`);
  }
}

document.getElementById("btn").addEventListener("click", A);