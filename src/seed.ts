/*import dotenv from "dotenv";
import connectDB from "./config/db";
import { VeicoloModel } from "./models/Veicolo";

dotenv.config();

const catalogoIniziale = [
    { nome: "500 Abarth", marca: "Fiat", tipo: "Auto", copieDisponibili: 10 },
    { nome: "Model 3", marca: "Tesla", tipo: "Auto", copieDisponibili: 10 },
    { nome: "Civic Type R", marca: "Honda", tipo: "Auto", copieDisponibili: 10 },
    { nome: "Focus ST", marca: "Ford", tipo: "Auto", copieDisponibili: 10 },
    { nome: "A3 Sportback", marca: "Audi", tipo: "Auto", copieDisponibili: 10 },
    { nome: "Monster 937", marca: "Ducati", tipo: "Moto", copieDisponibili: 5 },
    { nome: "MT-07", marca: "Yamaha", tipo: "Moto", copieDisponibili: 5 },
    { nome: "CB650R", marca: "Honda", tipo: "Moto", copieDisponibili: 5 },
    { nome: "GSX-S750", marca: "Suzuki", tipo: "Moto", copieDisponibili: 5 },
    { nome: "Panigale V4", marca: "Ducati", tipo: "Moto", copieDisponibili: 5 },
    { nome: "R 1250 GS", marca: "Bmw", tipo: "Moto", copieDisponibili: 5 },
    { nome: "Scrambler Icon", marca: "Ducati", tipo: "Moto", copieDisponibili: 5 },
];

const seedDB = async () => {
    try {
        await connectDB();
        await VeicoloModel.deleteMany({});
        await VeicoloModel.insertMany(catalogoIniziale);
        console.log("Seed completato!");
        process.exit(0);
    } catch (err) {
        console.error(" Errore seed:", err);
        process.exit(1);
    }
};

seedDB();

*/