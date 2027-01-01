import axios from "axios"

const API=axios.create({
    baseURL:"http://localhost:3000/api"
})

 export const saveChart=async(chatData)=>{
    const response=await API.post("/save",chatData)
    return chatData

}

export default API;