export class Eval{
    constructor(_gout, _presentation, _originalite){
        this.gout = _gout;
        this.presentation = _presentation;
        this.originalite = _originalite;
        this.moyenne = Number(((_gout+_originalite+_presentation)/3).toFixed(1));
    }
}