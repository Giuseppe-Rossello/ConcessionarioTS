
import {Marca} from "./enums/veicoloM";
import {TipoVeicolo} from "./enums/veicoloT"


export class Veicolo {

    public copieAcquistate: number = 0
    public copieNoleggiate: number = 0

    constructor(
        public nome: string,
        public marca: Marca,
        public tipo: TipoVeicolo,
        public copieDisponibili: number
    ) {}

    rimuoviCopia(): void {
        if (this.copieDisponibili > 0) {
            this.copieDisponibili--;
            this.copieAcquistate++
        } else {
            console.log(`Nessuna copia disponibile per ${this.nome}`);
        }
    }

    noleggiaCopia(): void {
        if (this.copieDisponibili > 0) {
            this.copieDisponibili--;
            this.copieNoleggiate++;
        }
    }

    restituisciCopia(): void {
        if (this.copieNoleggiate > 0) {
            this.copieNoleggiate--;
            this.copieDisponibili++;
        }
    }
}
