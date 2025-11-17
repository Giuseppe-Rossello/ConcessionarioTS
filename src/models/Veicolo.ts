import mongoose, { Schema, Document } from "mongoose";

export interface VeicoloDoc extends Document {
    nome: string;
    marca: string;
    tipo: string;
    copieDisponibili: number;
    copieAcquistate: number;
    copieNoleggiate: number;
}

const VeicoloSchema: Schema = new Schema({
    nome: { type: String, required: true },
    marca: { type: String, required: true },
    tipo: { type: String, required: true },
    copieDisponibili: { type: Number, required: true },
    copieAcquistate: { type: Number, default: 0 },
    copieNoleggiate: { type: Number, default: 0 },
});

export const VeicoloModel = mongoose.model<VeicoloDoc>("Veicolo", VeicoloSchema);
