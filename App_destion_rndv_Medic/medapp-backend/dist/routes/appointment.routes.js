"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const appointment_1 = require("../controllers/appointment");
const router = (0, express_1.Router)();
//  ROUTES PATIENT (SPECIFIQUES) → EN HAUT
router.get("/available", appointment_1.getAvailableAppointments);
router.post("/:id/book", appointment_1.bookAppointment);
router.get("/patient/:patient_id", appointment_1.getPatientAppointments);
router.put("/:id/cancel", appointment_1.cancelAppointment);
//  ROUTES MÉDECIN
router.post("/create", appointment_1.createAppointment);
router.get("/:user_id", appointment_1.getAppointments);
router.delete("/:id", appointment_1.deleteAppointment);
router.put("/:id", appointment_1.updateAppointment);
exports.default = router;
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
//# sourceMappingURL=appointment.routes.js.map