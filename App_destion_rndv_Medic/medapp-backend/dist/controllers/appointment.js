"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAppointment = createAppointment;
exports.getAppointments = getAppointments;
exports.deleteAppointment = deleteAppointment;
exports.updateAppointment = updateAppointment;
exports.getAvailableAppointments = getAvailableAppointments;
exports.bookAppointment = bookAppointment;
exports.getPatientAppointments = getPatientAppointments;
exports.cancelAppointment = cancelAppointment;
const db_1 = require("../database/db");
//creer un rendez vous 
function createAppointment(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { user_id, date, time } = req.body;
            // récupere le docteur lié au user 
            const db = yield (0, db_1.openDb)();
            // récupérer le doctor lié au user
            const doctor = yield db.get("SELECT * FROM doctors WHERE user_id = ?", [user_id]);
            // si le docteur n'existe pas 
            if (!doctor) {
                return res.status(404).json({ message: "Médecin interouvable" });
            }
            // ajouter le rendez vous dans la table appointments 
            yield db.run(`
                INSERT INTO appointments (doctor_id, date, time)
                VALUES (?, ?, ?)
            `, [doctor.id, date, time]);
            res.json({ message: "Rendez-vous créé" });
        }
        catch (error) {
            res.status(500).json({ message: "Erreur Serveur" });
        }
    });
}
// afficher la liste des rendez vous du médecin 
function getAppointments(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const db = yield (0, db_1.openDb)();
            // récuperer le médecin 
            const doctor = yield db.get("SELECT * FROM doctors WHERE user_id = ?", [req.params.user_id]);
            // verifier est ce que le docteur existe ou pas 
            if (!doctor) {
                return res.status(404).json({ message: "Médecin Introuvable" });
            }
            // récupérer les rendez vous 
            const appointments = yield db.all(`
      SELECT *
      FROM appointments
      WHERE doctor_id = ?
      ORDER BY date, time
      `, [doctor.id]);
            res.json(appointments);
        }
        catch (_a) {
            res.status(500).json({ message: "Erreur Serveur" });
        }
    });
}
function deleteAppointment(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const db = yield (0, db_1.openDb)();
            // vérifier si le rendez-vous existe
            const appointment = yield db.get("SELECT * FROM appointments WHERE id = ?", [id]);
            if (!appointment) {
                return res.status(404).json({ message: "Rendez-vous introuvable" });
            }
            // supprimer
            yield db.run("DELETE FROM appointments WHERE id = ?", [id]);
            res.json({ message: "Rendez-vous supprimé" });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur serveur" });
        }
    });
}
// mettre a jour un rendez vous 
function updateAppointment(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const { date, time } = req.body;
            const db = yield (0, db_1.openDb)();
            // vérifier si le RDV existe
            const appointment = yield db.get("SELECT * FROM appointments WHERE id = ?", [id]);
            if (!appointment) {
                return res.status(404).json({ message: "Rendez-vous introuvable" });
            }
            // update
            yield db.run(`
      UPDATE appointments
      SET date = ?, time = ?
      WHERE id = ?
      `, [date, time, id]);
            res.json({ message: "Rendez-vous modifié" });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur serveur" });
        }
    });
}
/////////// Pour espace Client 
/*
// Voir liste de rendez vous disponibles
export async function getAvailableAppointments(req: Request, res: Response) {
  const db = await openDb();

  const appointments = await db.all(`
    SELECT a.*, u.name as doctor_name
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.status = 'available'
  `);

  res.json(appointments);
}
  */
/*export async function getAvailableAppointments(req: Request, res: Response) {
  const { date, specialty } = req.query;

  const db = await openDb();

  let query = `
    SELECT a.*, u.name as doctor_name, d.specialty
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.status = 'available'
  `;

  const params: any[] = [];

  // 🔍 filtre par date
  if (date) {
    query += " AND a.date = ?";
    params.push(date);
  }

  //  filtre par spécialité
  if (specialty) {
    query += " AND d.specialty LIKE ?";
    params.push(`%${specialty}%`);
  }

  const appointments = await db.all(query, params);

  res.json(appointments);
}*/
function getAvailableAppointments(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { date, specialty, doctor } = req.query;
        const db = yield (0, db_1.openDb)();
        let query = `
    SELECT a.*, u.name as doctor_name, d.specialty
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.status = 'available'
  `;
        const params = [];
        // 📅 filtre date
        if (date) {
            query += " AND a.date = ?";
            params.push(date);
        }
        // 🏥 filtre spécialité
        if (specialty) {
            query += " AND d.specialty LIKE ?";
            params.push(`%${specialty}%`);
        }
        // 👨‍⚕️ filtre nom médecin (NEW)
        if (doctor) {
            query += " AND u.name LIKE ?";
            params.push(`%${doctor}%`);
        }
        const appointments = yield db.all(query, params);
        res.json(appointments);
    });
}
// Reserver un rendez vous 
function bookAppointment(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { id } = req.params;
        const { patient_id } = req.body;
        const db = yield (0, db_1.openDb)();
        const appointment = yield db.get("SELECT * FROM appointments WHERE id = ?", [id]);
        if (!appointment || appointment.status === "booked") {
            return res.status(400).json({ message: "Non disponible" });
        }
        yield db.run(`
    UPDATE appointments
    SET status = 'booked', patient_id = ?
    WHERE id = ?
    `, [patient_id, id]);
        res.json({ message: "Rendez-vous réservé" });
    });
}
// Voir rendez vous patient 
function getPatientAppointments(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { patient_id } = req.params;
        const db = yield (0, db_1.openDb)();
        const appointments = yield db.all(`
    SELECT a.*, u.name as doctor_name
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.patient_id = ?
    `, [patient_id]);
        res.json(appointments);
    });
}
// Annuler un rendez vous 
function cancelAppointment(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { id } = req.params;
        const db = yield (0, db_1.openDb)();
        const appointment = yield db.get("SELECT * FROM appointments WHERE id = ?", [id]);
        if (!appointment) {
            return res.status(404).json({ message: "Introuvable" });
        }
        yield db.run(`
    UPDATE appointments
    SET status = 'available', patient_id = NULL
    WHERE id = ?
    `, [id]);
        res.json({ message: "Annulé" });
    });
}
//# sourceMappingURL=appointment.js.map