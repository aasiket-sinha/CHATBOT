import express from "express"
import config from "../config/config.js"
import {GoogleGenAI} from "@google/genai"

const router = express.Router()
 const  ai=new GoogleGenAI({
    apikey:config.GEMINI_API_KEY
 })


  router.post("/ask",async(req,res)=>{
    try {
        
        const {message}=req.body
        if(!message || !message.trim()){
            return res.status(400).json({
                message:"messsage is required"
            })
        }

        const response=await ai.models.generateContent({
            model:"gemini-3.5-flash-lite",
            contents:message

        })
        res.status(200).json({
            success:true,
            reply:response.text
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:"AIresponse failed"
        })

        
    
    }
  })

  export default router
 