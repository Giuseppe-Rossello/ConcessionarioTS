import {Veicolo} from "../Veicolo";


export class ListaVendite{

  static listaVeicoliVenduti: Array<Veicolo> = new Array<Veicolo>()

  static adda(veicolo:Veicolo){
    ListaVendite.listaVeicoliVenduti.push(veicolo)
  }

  static mostraVendite(): void {
    console.table(ListaVendite.listaVeicoliVenduti.map(v => ({
      Nome: v.nome,
      Marca: v.marca,
      CopieDisponibili: v.copieDisponibili,
      CopieAcquistate: v.copieAcquistate,
    })));
  }


}