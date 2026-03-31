import bcrypt from 'bcrypt'; 

// Une fonction qui hash un mdp 
export async function hashPassword(password : string) {
    return bcrypt.hashSync(password,10); 
}