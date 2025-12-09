const produits = [
    { nom: "Pomme", prix: 3 },
    { nom: "Banane", prix: 2 },
    { nom: "Kiwi", prix: 5 },
    { nom: "Mangue", prix: 8 }
];

function filtrerProduits(tableau, callback) {
    let resultat = [];
    for (let item of tableau) {
        if (callback(item)) {
            resultat.push(item);
        }
    }
    return resultat;
}

let r1 = filtrerProduits(produits, (item) => {
    return item.prix < 5;
});

console.log("Tous les produits :", produits);
console.log("Produits filtrés (prix < 5) :", r1);

const afficher = (liste) => {
    console.log("Affichage :", liste);
};

afficher(r1);
