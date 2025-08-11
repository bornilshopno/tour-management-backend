/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";


let server: Server;


const startServer = async () => {
    try {
        await mongoose.connect(envVars.DB_URL);

        server = app.listen(envVars.PORT, () => {
            console.log(`Server is running at port ${envVars.PORT}`)
        })

    } catch (error) {
        console.log(error)
    }
}

startServer()

//sigterm signal termination Error
process.on("SIGTERM",()=>{
    console.log("SigTerm signal receoved... Server shutting down...");
    
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }

    process.exit(1);
})


process.on("SIGINT",()=>{
    console.log("SigINT signal receoved... Server shutting down...");
    
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }

    process.exit(1);
})
//unhandledReject Error
process.on("unhandledRejection",(err)=>{
    console.log("Unhandled rejection detected... Server shutting down...",err);
    
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }

    process.exit(1);
})
// Promise.reject(new Error("I forgot to catch this promise"))

//unCaughtReject Error
process.on("uncaughtException",(err)=>{
    console.log("Uncaught exeption detected... Server shutting down...",err);
    
    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }

    process.exit(1);
})
// throw new Error("I forgot to handle this local error")

// unhandled rejection error 
// uncaught rejection error 
// signal termination (sig-term)

