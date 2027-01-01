import express from "express"
import chatModel from "../models/chat.js"

const router=express.Router()
 
router.post("/save",async(req,res)=>{
    try {
        const {userMessage,aiMessage}=req.body
          const newChat=await chatModel.create({
            userMessage,aiMessage
        })
        res.status(201).json({
            message:"chat saved successfully",
            data:newChat
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message:error.message
        })
        
    }
})

router.get("/all",async(req,res)=>{
    try {
         const chats=await chatModel.find()
         res.status(200).json({
            message:"all chats fetched",
            data:chats
         })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
})


router.delete("/:id",async(req,res)=>{
    try {
         const {id}=req.params
          const deletechat=await chatModel.findByIdAndDelete(id)
          if(!deletechat){
            return res.status(404).json({
                message:"chat not found",

            })
          }

          res.status(200).json({
            message:"chat deleteed succesfully",
            data:deletechat
          })
        
    } catch (error) {

        res.status(500).json({
            message:error.message
        })
        
    }
})

router.get("/:id",async(req,res)=>{
    try {
        const {id}=req.params
         const chat=await chatModel.findById(id)
         if(!chat){
            return res.status(404).json({
                message:"chat not found"
            })
         }
         res.status(200).json({
            message:"chat fetched successfully",
            data:chat
         })
        
    } catch (error) {
        res.status(500).json({
            messsage:error.message
        })
        
    }
})


export default router