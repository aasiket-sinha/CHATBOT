import React from "react"

const Navbar=()=>{
    return(
        <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6">
            <h1 className="text-xl font-bold">AI Chatbot</h1>
            <button className="bg-blue-600 px-4 py-2 rounded-lg">New Chat</button>
        </div>
    )
}



export default Navbar;