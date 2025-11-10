let tbody = document.querySelector("tbody");
console.log("hello world");
btn();
// on creer la structure du tableau et on initie les valeurs
function afficherJeu() {
  for (let row = 0; row < 9; row++) {
    let tr = document.createElement("tr");
    tr.id = "tr" + row;
    tbody.appendChild(tr);
    for (let column = 0; column < 9; column++) {
      let td = document.createElement("td");
      td.id = "td" + column;
      let input = document.createElement("input");
      input.setAttribute("type", "number");
      input.value = Math.floor(Math.random() * (9 - 1)) + 1;
      td.appendChild(input);
      tr.appendChild(td);
    }
  }
  controlNb();
}
// on récupére le bouton d'affichage du jeu et on vide le tbody pour n'afficher qu'une grille a la fois
function btn() {
  let btn = document.querySelector("button");
  btn.addEventListener("click", () => {
    tbody.innerHTML = "";
    afficherJeu();
  });
}

function controlNb() {
  let trZero = document
    .querySelectorAll("#tr0 input")
    .forEach(function (input) {
      console.log(input.value);
    });
}
