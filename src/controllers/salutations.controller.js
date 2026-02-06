import {list , ajouterSalutation} from "../models/salutations.model.js"


    
   export const lists = async (req,res)=>{
    try {
        const result = await list();
        res.status(200).json(result); // renvoie même un tableau vide
    } catch (error) {
        res.status(500).json({message: "erreur de la fonction list", path:"controllers/salutations"});
    }
}



export const ajouter = async(req,res)=>{
    try {
        const {code_langue, langue, message} = req.body;
        if (!code_langue || !langue || !message) {
            return res.status(400).json("code_langue, langue et message sont obligatoires");
        }

        let requete = "INSERT INTO salutations (code_langue, langue, message) VALUES (?, ?, ?)";
        let params = [code_langue, langue, message];

        let estCreee = await ajouterSalutation(requete, params);
        if (estCreee) {
            return res.status(201).json("La salutation est bien créée");
        } else {
            return res.status(400).json("Erreur lors de la création de la salutation");
        }

    } catch (error) {
        return res.status(500).json("Erreur de serveur");
    }
}



