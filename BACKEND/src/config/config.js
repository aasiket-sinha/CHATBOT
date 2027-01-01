import dotenv from "dotenv"

dotenv.config()


let config={
    MONGO_URL:process.env.MONGO_URL,
    GEMINI_API_KEY:process.env.GEMINI_API_KE
}

export default config;