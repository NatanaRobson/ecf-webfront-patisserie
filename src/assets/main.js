/* ECF Patisserie */

// IMPORT DES CLASSES
import { Sticker } from "./classes/sticker";

// GET DATA
// const rslt_concours_loader = new DataLoader();
// const resultats = rslt_concours_loader.get_json();

const resultats_concours =await  fetch("./data/concours.json").then((resp)=>resp.json());
console/console.log(await resultats_concours);

const balise_gallerie = document.getElementById('gallerie');

resultats_concours.forEach(candidate => {
    const new_sticker = new Sticker(`/data/${candidate.image}`, candidate.candidate, candidate.pastry);
})