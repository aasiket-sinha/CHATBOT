import dotenv from "dotenv"

dotenv.config()


let config={
    MONGO_URL:process.env.MONGO_URL
}

export default config;