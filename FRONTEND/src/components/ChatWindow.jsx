import React,{useState} from "react"
import { saveChart,askAi } from "../services/api.js"
const ChatWindow=()=>{
    const [message,setMessage]=useState("")
    const [messages,setMessages]=useState([])
     const handleSend=async(e)=>{
        e.preventDefault()
         if(!message.trim()){
            return
         }
          const newMessage={
            id:Date.now(),
            text:message,
            sender:"user"
          }
          setMessages((prev)=>{
            return [...prev,newMessage]
          })
saveChart({userMessage:message})
          setMessage("")
          try{
             const data=await askAi(message)
             const aiMessage={
                id:Date.now()+1,
                text:data.reply,
                sender:"ai"
             }
             setMessages((prev)=>{
                return [...prev,aiMessage]
             })

          }catch(error){
             console.log(error)

     }



    
}
return(
        <div className="flex flex-col h-full bg-gray-900 text-white p-4">
            <div className="flex-1 overflow-y-auto space-y-4">
                {messages.map((msg)=>{
                    return <div key={msg.id} className={`flex ${msg.sender==="user"?"justify-end":"justify-start"}`} >
                        <div className={`max-w-[75%] p-3 rounded-xl ${msg.sender==="user"?"bg-blue-600":"bg-gray-800"}`}>
                            {msg.text}

                        </div>
                    </div>
                })}
            </div>
            <form onSubmit={handleSend} className="flex gap-2 mt-4">
                <input type="text" placeholder="Ask anything..." className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none" value={message}onChange={(e)=>{setMessage(e.target.value)}}></input>
                <button className="bg-blue-600 px-5 rounded-lg hover:bg-blue-700" type="submit">Send</button>
            </form>

        </div>
    )
}

    
          
           
    




export default ChatWindow;