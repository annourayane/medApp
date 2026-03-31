import { Router } from "express";
import {
  createAppointment,
  getAppointments,
  deleteAppointment,
  updateAppointment,
  getAvailableAppointments,
  bookAppointment,
  getPatientAppointments,
  cancelAppointment
} from "../controllers/appointment";

const router = Router();

//  ROUTES PATIENT (SPECIFIQUES) → EN HAUT
router.get("/available", getAvailableAppointments);
router.post("/:id/book", bookAppointment);
router.get("/patient/:patient_id", getPatientAppointments);
router.put("/:id/cancel", cancelAppointment);

//  ROUTES MÉDECIN
router.post("/create", createAppointment);
router.get("/:user_id", getAppointments);
router.delete("/:id", deleteAppointment);
router.put("/:id", updateAppointment);

export default router;

/*import {Router} from 'express'; 
import {createAppointment, getAppointments, deleteAppointment,updateAppointment, getAvailableAppointments,bookAppointment,getPatientAppointments,cancelAppointment  } from '../controllers/appointment'; 
// Ce router va contenir uniquement les routes auth 
const router = Router(); 
//Quand quelqu’un fait une requête POST sur /register,
//alors appelle la fonction register
// donc POST /register → authController.register()
// Routes Medecin 
router.post('/create', createAppointment); 
router.get("/:user_id", getAppointments);
router.delete("/:id", deleteAppointment);
router.put("/:id", updateAppointment);
// Routes Patient 
router.get("/available", getAvailableAppointments);
router.post("/:id/book", bookAppointment);
router.get("/patient/:patient_id", getPatientAppointments);
router.put("/:id/cancel", cancelAppointment);

//On exporte le router
//Pour pouvoir l’utiliser dans app.ts
export default router; */ 