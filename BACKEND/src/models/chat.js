import mongoose from "mongoose"

const chatSchema=new mongoose.Schema({
    userMessage:{
        type:String,
        required:true
    },
    aiMessage:{
        type:String,
        
    }
},{timestamps:true})


const chatModel=mongoose.model("chats",chatSchema)
export default chatModel;