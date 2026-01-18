import express from "express";
import dotenv from 'dotenv'
import { planner } from "./controller/trip.controller.js";


dotenv.config();


const app = express();

app.use(express.json())
const port = 3000;


app.use("/api/trip", planner);



app.listen(port,()=>{
    console.log(`example app listening on port http://localhost:${3000}`)
})