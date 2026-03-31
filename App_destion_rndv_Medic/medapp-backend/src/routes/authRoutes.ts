import {Router} from 'express'; 
import {register,login} from '../controllers/authController'; 
// Ce router va contenir uniquement les routes auth 
const router = Router(); 
//Quand quelqu’un fait une requête POST sur /register,
//alors appelle la fonction register
// donc POST /register → authController.register()
router.post('/register', register); 
router.post("/login", login);
//On exporte le router
//Pour pouvoir l’utiliser dans app.ts
export default router; 