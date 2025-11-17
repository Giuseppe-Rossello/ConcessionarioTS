import mongoose, { Schema, Document } from "mongoose";
import { VeicoloDoc } from "../Veicolo";

export interface VenditaDoc extends Document {
    veicolo: mongoose.Types.ObjectId | VeicoloDoc;
    data: Date;
    buyerName?: string;
}

const VenditaSchema = new Schema({
    veicolo: { type: Schema.Types.ObjectId, ref: "Veicolo", required: true },
    data: { type: Date, default: () => new Date() },
    buyerName: { type: String },
});

export const VenditaModel = mongoose.model<VenditaDoc>("Vendita", VenditaSchema);
