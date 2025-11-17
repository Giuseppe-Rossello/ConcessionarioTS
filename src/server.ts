import app from "./app";

export const startServer = () => {
    const PORT = 3000;

    app.listen(PORT, () => {
        console.log(`Server attivo su http://localhost:${PORT}`);
        console.log(`Swagger: http://localhost:${PORT}/api-docs`);
    });
};
