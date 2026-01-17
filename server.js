import dotenv from "dotenv"
import express from "express"
import { connectDb } from "./config/connectDB.js";
import authRoutes from "./routes/userRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import cors from "cors"


const app = express();
dotenv.config()

connectDb()
app.use(express.json())
app.use(cors())

app.use("/api/v1", authRoutes)
app.use("/api/v1", todoRoutes)

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`{port is running in ${PORT}`)
})
