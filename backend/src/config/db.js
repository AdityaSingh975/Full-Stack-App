import pkg from "pg";

import dotenv from "dotenv";
dotenv.config()


const {Client} = pkg

const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized: false
    }
})

export const connectDB = async () =>{
    try{
        await client.connect()
         console.log("✅ Connected to Supabase PostgreSQL")
    }catch(err){
        console.log("DB Error:", err.message)
    }
}

export default client