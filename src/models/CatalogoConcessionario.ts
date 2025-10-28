import {Veicolo} from "./Veicolo";
import {Marca} from "./enums/veicoloM";
import {TipoVeicolo} from "./enums/veicoloT";
import {ListaVendite} from "./libroMastro/ListaVendite";
import {ListaNoleggi} from "./libroMastro/ListaNoleggi";

export class CatalogoConcessionario {

    static catalogo: Map<number, Veicolo> = new Map<number, Veicolo>([
        [201, new Veicolo("500 Abarth", Marca.Fiat, TipoVeicolo.Auto, 10)],
        [345, new Veicolo("Model 3", Marca.Tesla, TipoVeicolo.Auto, 10)],
        [400, new Veicolo("Civic Type R", Marca.Honda, TipoVeicolo.Auto, 10)],
        [413, new Veicolo("Focus ST", Marca.Ford, TipoVeicolo.Auto, 10)],
        [197, new Veicolo("A3 Sportback", Marca.Audi, TipoVeicolo.Auto, 10)],
        [2320, new Veicolo("Monster 937", Marca.Ducati, TipoVeicolo.Moto, 5)],
        [350, new Veicolo("MT-07", Marca.Yamaha, TipoVeicolo.Moto, 5)],
        [206, new Veicolo("CB650R", Marca.Honda, TipoVeicolo.Moto, 5)],
        [180, new Veicolo("GSX-S750", Marca.Suzuki, TipoVeicolo.Moto, 5)],
        [107, new Veicolo("Panigale V4", Marca.Ducati, TipoVeicolo.Moto, 5)],
        [311, new Veicolo("R 1250 GS", Marca.Bmw, TipoVeicolo.Moto, 5)],
        [210, new Veicolo("Scrambler Icon", Marca.Ducati, TipoVeicolo.Moto, 5)],
    ]);


    static getVeicoloById(id: number): Veicolo {
        const veicolo = CatalogoConcessionario.catalogo.get(id);

        if (!veicolo) {
            throw new Error(`Questo ID non corrisponde a nessun veicolo ${id}`);
        }

        return veicolo;
    }




    static acqustaVeicolo(id: number): void {
        let veicoloAcquistato = this.getVeicoloById(id)
        if (veicoloAcquistato.copieDisponibili > 0) {
            veicoloAcquistato.rimuoviCopia()
            ListaVendite.adda(veicoloAcquistato)

            console.log("Congratulazioni hai acquistato una "+ veicoloAcquistato.nome)
        }
    }

   static noleggiaVeicolo(id: number): void {
      let veicoloNoleggiato = this.getVeicoloById(id)
       if (veicoloNoleggiato.copieDisponibili > 0) {
           veicoloNoleggiato.noleggiaCopia()
           ListaNoleggi.aggiungiNoleggio(veicoloNoleggiato)
           console.log("Hai noleggiato una" + veicoloNoleggiato.nome)
       }
   }

static restituirVeicolo(id: number): void {
      let restituisciVeicolo = this.getVeicoloById(id)
    if (!restituisciVeicolo) {
        throw new Error (`Questo Id non corrisponde a nessun veicolo ${id}`);
    }
    else if (restituisciVeicolo.copieNoleggiate >0) {
        restituisciVeicolo.restituisciCopia()
        console.log("Hai restituito il veicolo");
    }
    else{
        console.log("Non hai noleggiato questo veicolo")
    }
}

}