/* ECF Patisserie */

// IMPORT DES CLASSES
import { Artisant } from "./classes/artisant.js";
import { Eval } from "./classes/Eval.js";

// CHARGEMENT DES DONNEES =================================================================

const resultats_concours = await  fetch("./data/concours.json").then((resp)=>resp.json());
// console/console.log(await resultats_concours);


// AFFICHAGE MODE GALLERIE DES CREATIONS ==================================================

// variables
const balise_gallerie = document.getElementById('gallerie');
let stockage = [];
// const ex_artisant = new Artisant('Nate', 'test', []);
// console.log(ex_artisant);

// fonction : génère 1 article pour afficher => image / nom artisant / intitulé création 
function generate_sticker(_candidate ,_balise_parent){
    let cadre = document.createElement('article');
    cadre.className = 'cadre';
    cadre.innerHTML = 
        `<article class="cadre">
            <img src="./data/${_candidate.image}" alt="pâtisserie">
            <span class="gras">${_candidate.candidate}</span>
            <br>
            <span>${_candidate.pastry}</span>
        </article>`;
        _balise_parent.appendChild(cadre);
}

// Pour chaque < élément > de "resultats_concours", si candidat non stocké, appel f() "generate_sticker"
stockage =[];
resultats_concours.forEach(candidate => {
    if(!stockage.find((el) => el == candidate.candidate)){
        generate_sticker(candidate, balise_gallerie);
        stockage.push(candidate.candidate);
    }
})

// TRAITEMENT DES DONNEES POUR LE CLASSEMENT
stockage = [];
let donnees_classement = [];
resultats_concours.forEach((_passage)=>{
    if(!stockage.find((_el)=>_el == _passage.candidate)){
        const art = new Artisant(_passage.candidate, _passage.pastry, new Eval(_passage.taste, _passage.presentation, _passage.originality));
        stockage.push(_passage.candidate);
        donnees_classement.push(art);
    }
});
let classement_tri_moy_desc = donnees_classement.sort((a, b) => a.evaluation.moyenne > a.evaluation.moyenne)


console.log(classement_tri_moy_desc);

// AFFICHAGE DU CLASSEMENT DANS LE TABLEAU
const hook = document.getElementById('classement');
stockage = [];
let num = 1;
classement_tri_moy_desc.forEach((_candidat) => {
    let txt_num = num == 1 ? `${num}er` : `${num}e`; 
    let ligne = 
        `<tr>
            <td>${txt_num}</td>
            <td class='gras'>${_candidat.nom}</td>
            <td>${_candidat.patisserie}</td>
            <td>${_candidat.evaluation.gout + '/20'}</td>
            <td>${_candidat.evaluation.presentation + '/20'}</td>
            <td>${_candidat.evaluation.originalite + '/20'}</td>
            <td class='gras'>${_candidat.evaluation.moyenne + '/20'}</td>
        </tr>`;
    hook.innerHTML += ligne;
    num++;
});