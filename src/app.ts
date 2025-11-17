import express, { Application } from "express";
import veicoliRouter from "./routes/veicoli";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const app: Application = express();
app.use(express.json());

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Concessionario",
            version: "1.0.0",
            description: "API per gestire veicoli, vendite e noleggi",
        },
    },
    apis: [__dirname + "/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/veicoli", veicoliRouter);

export default app;
