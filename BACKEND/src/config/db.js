import mongoose from "mongoose"
import config from "./config.js"


 export const connectDB=async()=>{
    try {
        await  mongoose.connect(config.MONGO_URL)
        console.log("db se coonect ho gay hu")
        
    } catch (error) {
        console.log(error)
        
    }

}