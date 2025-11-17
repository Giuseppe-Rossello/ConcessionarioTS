import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/miodatabase", {
            serverSelectionTimeoutMS: 5000, // fail fast se non trova Mongo
        });
        console.log("✅ Connessione a MongoDB riuscita");
    } catch (err) {
        console.error("❌ Errore connessione MongoDB:", err);
        process.exit(1);
    }
};

export default connectDB;
