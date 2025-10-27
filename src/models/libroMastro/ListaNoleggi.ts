import {Veicolo} from "../Veicolo";


export class ListaNoleggi {

    static listaVeicoliNoleggiati: Array<Veicolo> = new Array<Veicolo>()

    static aggiungiNoleggio(veicolo:Veicolo){
        ListaNoleggi.listaVeicoliNoleggiati.push(veicolo)
    }

    static mostraNoleggi(): void {
        console.table(ListaNoleggi.listaVeicoliNoleggiati.map(v => ({
            Nome: v.nome,
            Marca: v.marca,
            CopieDisponibili: v.copieDisponibili,
            CopieNoleggiate: v.copieNoleggiate
        })));
    }

}