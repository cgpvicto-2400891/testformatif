import pool from "../config/db.js";

const list = async ()=>{
    let sqlRequete = "select * from salutations"
    const result = await pool.query(sqlRequete);
    return result
}



const ajouterSalutation = async (sqlRequete, params) => {
    try {
        const [result] = await pool.query(sqlRequete, params);
        return result.affectedRows > 0; // true si insertion OK
    } catch (error) {
        console.error("Erreur SQL:", error);
        return false;
    }
}

export {list , ajouterSalutation}