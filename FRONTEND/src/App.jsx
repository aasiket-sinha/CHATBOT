import React from "react"
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";

const App=()=>{
  return(
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar></Sidebar>
      <div className="flex flex-col flex-1">
        <Navbar></Navbar>
        <ChatWindow></ChatWindow>

      </div>
    
    </div>
  )
}


export default App;