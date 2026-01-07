import { Pool } from "pg";
import { config } from "dotenv";
config()
const pool= new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE,

})

async function db_connection() {
    try {
        await pool.connect()
        console.log("✔️ Databse succesfully conected");
        
    } catch (error) {
        console.log("✖️ Database is not connected : ", error.message)
        
    }
}

db_connection()

export default pool