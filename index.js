import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path"
import url, { fileURLToPath } from "url"
import fs from "fs"
import route from "./src/routes/salutations.route.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

console.log(__dirname)

dotenv.config()

const port = process.env.PORT | 3000
const streamlog = fs.createWriteStream(path.join(__dirname , "./access.log") , {flags:'a'})
const app = express();
app.use(express.json());
app.use(morgan("combined" ,{stream : streamlog}  ))

app.get("/" , (req,res)=>{res.status(200).send("salut de api hello world")})
app.use("/" , route)

app.listen(port , ()=>{console.log("server is running " + port)});
