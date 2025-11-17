import mongoose, { Schema, Document } from "mongoose";
import { VeicoloDoc } from "../Veicolo";

export interface NoleggioDoc extends Document {
    veicolo: mongoose.Types.ObjectId | VeicoloDoc;
    cf: string;
    nome?: string;
    dataInizio: Date;
    dataFine?: Date | null;
    attivo: boolean;
}

const NoleggioSchema = new Schema({
    veicolo: { type: Schema.Types.ObjectId, ref: "Veicolo", required: true },
    cf: { type: String, required: true },
    nome: { type: String },
    dataInizio: { type: Date, default: () => new Date() },
    dataFine: { type: Date, default: null },
    attivo: { type: Boolean, default: true },
});

export const NoleggioModel = mongoose.model<NoleggioDoc>("Noleggio", NoleggioSchema);
