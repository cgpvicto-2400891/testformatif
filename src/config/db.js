// Version du module mysql qu'on peut utiliser avec async/await
import mysql from "mysql2/promise";
dotenv.config();
import dotenv from "dotenv";

const pool = mysql.createPool({
    connectionLimit: process.env.MYSQL_CONNECTION_LIMIT ||10,
    host: process.env.MYSQL_HOST || "localhost",
    user: process.env.MYSQL_USER ||"api_user",
    password: process.env.MYSQL_PASSWORD ||"motdepassefort",
    database: process.env.MYSQL_DATABASE || "sw_exercices"
});

export default pool;
