import express from 'express';
import {lists, ajouter} from "../controllers/salutations.controller.js"

const route = express.Router()

route.get("/lists" ,lists)
route.post("/ajouter" ,ajouter)

export default route