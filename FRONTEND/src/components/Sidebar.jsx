import React from "react"

const Sidebar=()=>{
    return(
        <div className="w-64 bg-gray-900 p-5 border-r border-gray-800">
            <h2 className="text-2xl font-bold mb-8">Chatgpt Clone</h2>
            <button className="w-full bg-gray-800 p-3 rounded-lg">+ New Chat</button>
            <h3 className="mt-8 text-gray-400 text-sm">Recent Chats</h3>

        </div>
    )
}


export default Sidebar;