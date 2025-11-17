import connectDB from "./config/db";
import { startServer } from "./server";

const init = async () => {
    await connectDB();
    startServer();
};

init();
