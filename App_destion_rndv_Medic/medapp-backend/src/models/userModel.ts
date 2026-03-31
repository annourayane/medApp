import {openDb} from '../database/db'; 

export async function createUser (
    name : string, 
    email : string,
    password : string,
    role : 'patient' | 'doctor'
){
    const db = await openDb(); 
    const result = await db.run (
    `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, ?)`,
    [name, email, password, role]
    );
    return result.lastID; 
}
export async function findUserByEmail(email : string) {
    const db = await openDb();
    return db.get(`SELECT * FROM users WHERE email = ?`, [email]);  
}