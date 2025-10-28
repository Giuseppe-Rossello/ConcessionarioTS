import {CatalogoConcessionario} from "./models/CatalogoConcessionario";
import {ListaVendite} from "./models/libroMastro/ListaVendite";
import {ListaNoleggi} from "./models/libroMastro/ListaNoleggi";

import * as readlineSync from "readline-sync"
import {TipoVeicolo} from "./models/enums/veicoloT";

console.log("Benvenuto al sito del concessionario Brombeis")

let running = true;
while(running){

    console.log("Menù");
console.log("1 Visualizza Catalogo Macchine");
console.log("2 Visualizza Catalogo Moto");
console.log("3 Acquista o Noleggia");
console.log("4 Restituisci");
console.log("5 Visualizza mezzi venduti");
console.log("6 Visualizza mezzi noleggiati");
console.log("7 Esci dal sito");

 const scelta = readlineSync.question("Seleziona l'operazione: ");

switch (scelta) {
    case "1":{

        console.log("Catalogo Auto: ")
        CatalogoConcessionario.catalogo.forEach((veicolo, id) => {
            if (veicolo.tipo === TipoVeicolo.Auto) {
                console.log(`${id}: ${veicolo.nome + veicolo.copieDisponibili}`);
            }
        });


    }break;
    case "2":{
        console.log("Catalogo Moto: ")
        CatalogoConcessionario.catalogo.forEach((veicolo, id) => {
            if (veicolo.tipo === TipoVeicolo.Moto) {
                console.log(`${id}: ${veicolo.nome + veicolo.copieDisponibili}`);
            }
        });

    }break;

    case "3":{
        console.log("Desideri Acquistare o Noleggiare?");
        let scelta = readlineSync.question("1 - Acquista , 2 - Noleggia: ");

        switch (scelta) {

            case "1": {
                console.log("\n--- Catalogo veicoli disponibili per l'acquisto ---");
                console.table([...CatalogoConcessionario.catalogo.entries()].map(([id, veicolo]) => ({
                    ID: id,
                    Nome: veicolo.nome,
                    Marca: veicolo.marca,
                    Copie: veicolo.copieDisponibili
                })));

                const sceltaId = readlineSync.question("\nInserisci l'ID del veicolo da acquistare: ");
                CatalogoConcessionario.acqustaVeicolo(Number(sceltaId));
                break;
            }

            case "2": {
                console.log("\n--- Catalogo veicoli disponibili per il noleggio ---");
                console.table([...CatalogoConcessionario.catalogo.entries()].map(([id, veicolo]) => ({
                    ID: id,
                    Nome: veicolo.nome,
                    Marca: veicolo.marca,
                    Copie: veicolo.copieDisponibili
                })));

                const sceltaId = readlineSync.question("\nInserisci l'ID del veicolo da noleggiare: ");
                CatalogoConcessionario.noleggiaVeicolo(Number(sceltaId));

                break;
            }

            default:
                console.log("Scelta non valida!");
        }


    }break;

    case "4":{
        console.log("Ecco la lista di Veicoli che hai noleggiato: ")
        ListaNoleggi.mostraNoleggi()

        let scelta = readlineSync.question("Inserisci l'identificativo del prodotto da restituire: ")

CatalogoConcessionario.restituirVeicolo(Number(scelta));


    }break;

    case "5":{
        ListaVendite.mostraVendite()
    }break;

    case "6":{
        ListaNoleggi.mostraNoleggi()
    }break;

    case "7":{
        console.log("Chiusura sito...");
        running = false;
    } break;

    default:
        console.log("Scelta non valida");
        break;


}







}