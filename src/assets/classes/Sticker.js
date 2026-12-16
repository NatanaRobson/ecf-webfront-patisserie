export class Sticker{
    constructor(_img, _nom, _patisserie){
        this.img = _img;
        this.nom = _nom;
        this.patisserie = _patisserie;
    }
    generate_sticker(_balise){
        let cadre = document.createElement('article');
        cadre.className = 'cadre';
        cadre.innerHTML = 
            `<article class="cadre">
                <img src="./data/${this.img}" alt="pâtisserie">
                <span class="gras">${_artisant.candidate}</span>
                <br>
                <span>${_artisant.pastry}</span>
            </article>`;
        _balise.appendChild(cadre);
    }
}