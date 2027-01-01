import app from "./src/app/app.js"
import {connectDB} from "./src/config/db.js"

connectDB()


app.listen(3000,()=>{
    console.log("server se start ho gya h ")
})