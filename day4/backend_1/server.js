import express from "express";
import dotenv from "dotenv";
import parthiAuth from "./routes/parthiAuth.js";

dotenv.config();

const PORT = process.env.PORT || 5000
const app = express()
app.use("/api/datas",parthiAuth)

app.listen(PORT,()=>{
    console.log(`server successfully connected http://localhost:${PORT}`)
}) 
//http://localhost:3000/api/datas/user