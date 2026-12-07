import "reflect-metadata"
import { config } from "dotenv";
import { json, type Application } from "express";
import cors from "cors"
import { createServer } from "node:http";
import mainRouter from "./module/main";
import checkGenres from "./shared/validation/genre.db.validation.query";
import BaseError from "./shared/error/baseError";


config()


// function to bootstrap application server

export default function FBootStrapServer(app:Application):void {

    const server = createServer(app)

    app.use(cors({
        methods: [''],
        origin: "*",
        allowedHeaders: ["Content-Type","authorization"]
    }));


    const port = process.env.PORT || 4500;

    app.use(json())

    app.use(mainRouter)

    // handle all error preventing leakage to client

    app.use(BaseError)


    server.listen(port, async () => {
        await checkGenres()
        console.log(`Server is running on port ${port}`);
    });

    process.on("SIGINT", () => {
        console.log("Server is shutting down...");
        server.close() 
        process.exit(1);
    })

    process.on("uncaughtException", (err) => {
        console.error("Uncaught Exception:", err.message);
        server.close()
        process.exit(1);
    })
}