import { VeicoloModel } from "./Veicolo";
import { VenditaModel } from "./libroMastro/Vendita";
import { NoleggioModel } from "./libroMastro/Noleggio";

export class CatalogoConcessionario {

    static async getAllVeicoli() {
        return await VeicoloModel.find();
    }

    static async getVeicoloById(id: string) {
        const veicolo = await VeicoloModel.findById(id);
        if (!veicolo) throw new Error(`Nessun veicolo trovato con ID: ${id}`);
        return veicolo;
    }

    static async acquistaVeicolo(id: string, buyerName?: string) {
        const veicolo = await this.getVeicoloById(id);

        if (veicolo.copieDisponibili <= 0) {
            throw new Error(`Nessuna copia disponibile per ${veicolo.nome}`);
        }

        veicolo.copieDisponibili -= 1;
        veicolo.copieAcquistate += 1;
        await veicolo.save();

        const vendita = new VenditaModel({
            veicolo: veicolo._id,
            buyerName,
        });
        await vendita.save();

        return {
            messaggio: `Hai acquistato ${veicolo.nome}`,
            veicolo,
            vendita,
        };
    }

    static async noleggiaVeicolo(id: string, cf: string, nome?: string) {
        const veicolo = await this.getVeicoloById(id);

        if (veicolo.copieDisponibili <= 0) {
            throw new Error(`Nessuna copia disponibile per ${veicolo.nome}`);
        }

        veicolo.copieDisponibili -= 1;
        veicolo.copieNoleggiate += 1;
        await veicolo.save();

        const noleggio = new NoleggioModel({
            veicolo: veicolo._id,
            cf,
            nome,
        });
        await noleggio.save();

        return {
            messaggio: `Hai noleggiato ${veicolo.nome}`,
            veicolo,
            noleggio,
        };
    }

    static async restituisciVeicolo(id: string, cf: string) {
        const veicolo = await this.getVeicoloById(id);

        const noleggio = await NoleggioModel.findOne({ veicolo: veicolo._id, cf, attivo: true });
        if (!noleggio) {
            throw new Error(`Nessun noleggio attivo trovato per ${veicolo.nome} con CF ${cf}`);
        }

        veicolo.copieNoleggiate -= 1;
        veicolo.copieDisponibili += 1;
        await veicolo.save();

        noleggio.attivo = false;
        noleggio.dataFine = new Date();
        await noleggio.save();

        return {
            messaggio: `Hai restituito ${veicolo.nome}`,
            veicolo,
            noleggio,
        };
    }
}
