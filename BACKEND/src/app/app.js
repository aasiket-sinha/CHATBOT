import express from "express"
import chatRouter from "../routes/chatRoutes.js"
import aiRouter from "../routes/aiRoutes.js"
import cors from  "cors"
  


const app=express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173"
}))

app.use("/api",chatRouter)
app.use("/api/ai",aiRouter)


export default app;