import { Request, Response } from 'express';
import { createUser, findUserByEmail } from '../models/userModel';
import { createDoctor } from '../models/doctorModel';
import { hashPassword } from '../utils/helpers';
import { openDb } from '../database/db';
import bcrypt from "bcrypt";



export async function register(req: Request, res: Response) {
  try {
    const { name, email, password, role, specialty } = req.body;

    //  Vérification champs obligatoires
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Champs manquants' });
    }

    //  Vérifier si email existe
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    // Hasher le mot de passe
    const hashedPassword = await hashPassword(password);

    //  Créer l'utilisateur
    const userId = await createUser(name, email, hashedPassword, role);

    const userIdNumber = Number(userId);
    if (isNaN(userIdNumber)) {
        return res.status(500).json({ message: 'Erreur interne : userId invalide' });
    }

    //  Si médecin, créer l’entrée doctor
    if (role === 'doctor') {
      if (!specialty) {
        return res.status(400).json({ message: 'Spécialité requise' });
      }

      try {
        await createDoctor(userIdNumber, specialty);
      } catch (err) {
        console.error('Erreur création doctor:', err);
        return res.status(500).json({ message: 'Erreur création médecin' });
      }
    }

    //  Réponse succès
    res.status(201).json({ message: 'Compte créé avec succès' });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
}

export async function login(req: Request,res: Response) {
  try {
    const {email, password} = req.body;
    if (!email || !password) {
      return res.status(400).json({message : "Champs manquants"}); 
    }
    // chercher le user est ce qu'il existe ou pas 
    const user = await findUserByEmail(email); 
    if(!user){
      return res.status(400).json({message : "Informations incorrectes"});
    }
    // vérifier le mot de passe 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch){
      return res.status(400).json({message : "Informations incorrectes"});
    }
    //retourner le role 
    //res.status(200).json({ message: "Connexion réussie", role: user.role });
    res.status(200).json({ 
  message: "Connexion réussie",
  role: user.role,
  user: {
    id: user.id
  }
});


  }catch(error){
    console.error("Login error :", error); 
    res.status(500).json({message : "Erreur serveur"});

  }
  
}

