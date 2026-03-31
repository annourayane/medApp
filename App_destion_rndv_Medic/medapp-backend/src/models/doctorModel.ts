import {openDb} from '../database/db'; 

export async function createDoctor(userId : number, specialty : string){
    const db = await openDb(); 
    await db.run (
    `INSERT INTO doctors (user_id, specialty)
     VALUES (?, ?)`,
    [userId, specialty]
    );  
}