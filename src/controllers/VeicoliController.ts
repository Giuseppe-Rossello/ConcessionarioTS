import { Request, Response } from "express";
import { CatalogoConcessionario } from "../models/CatalogoConcessionario";

export class VeicoliController {

    static async getAll(req: Request, res: Response) {
        try {
            const veicoli = await CatalogoConcessionario.getAllVeicoli();
            res.json(veicoli);
        } catch (error: any) {
            res.status(500).json({ errore: error.message || "Errore sconosciuto durante il recupero dei veicoli" });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const veicolo = await CatalogoConcessionario.getVeicoloById(req.params.id);
            res.json(veicolo);
        } catch (error: any) {
            res.status(404).json({ errore: error.message || "Veicolo non trovato" });
        }
    }

    static async acquista(req: Request, res: Response) {
        try {
            const { buyerName } = req.body || {};
            const result = await CatalogoConcessionario.acquistaVeicolo(req.params.id, buyerName);
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ errore: error.message || "Errore durante l'acquisto del veicolo" });
        }
    }

    static async noleggia(req: Request, res: Response) {
        try {
            const { cf, nome } = req.body || {};

            if (!cf) {
                return res.status(400).json({ errore: "Codice fiscale obbligatorio per il noleggio" });
            }

            const result = await CatalogoConcessionario.noleggiaVeicolo(req.params.id, cf, nome);
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ errore: error.message || "Errore durante il noleggio del veicolo" });
        }
    }

    static async restituisci(req: Request, res: Response) {
        try {
            const { cf } = req.body || {};

            if (!cf) {
                return res.status(400).json({ errore: "Codice fiscale obbligatorio per la restituzione" });
            }

            const result = await CatalogoConcessionario.restituisciVeicolo(req.params.id, cf);
            res.json(result);
        } catch (error: any) {
            res.status(400).json({ errore: error.message || "Errore durante la restituzione del veicolo" });
        }
    }
}
