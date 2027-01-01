import axios from "axios"

const API=axios.create({
    baseURL:"http://localhost:3000/api"
})

 export const saveChart=async(chatData)=>{
    const response=await API.post("/save",chatData)
    return chatData

}

 export const askAi=async(message)=>{
    const response=await API.post("/ai/ask",{message:message})
    return response.data
}

export default API;