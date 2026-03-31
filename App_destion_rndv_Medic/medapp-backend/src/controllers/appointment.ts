import { Request, Response } from 'express';
import {openDb} from "../database/db"; 

//creer un rendez vous 
export async function createAppointment(req: Request, res: Response) {
    try {
        const {user_id, date, time} = req.body; 
        // récupere le docteur lié au user 
        const db = await openDb();

        // récupérer le doctor lié au user
        const doctor = await db.get(
            "SELECT * FROM doctors WHERE user_id = ?",
            [user_id]
        );
        // si le docteur n'existe pas 
        if (!doctor) {
            return res.status(404).json({message : "Médecin interouvable"});
        }
        // ajouter le rendez vous dans la table appointments 
        await db.run(
            `
                INSERT INTO appointments (doctor_id, date, time)
                VALUES (?, ?, ?)
            `,
            [doctor.id, date, time]
        );
        res.json({message : "Rendez-vous créé"}); 


    }catch (error) {
        res.status(500).json ({message : "Erreur Serveur"}); 
    }
}
// afficher la liste des rendez vous du médecin 
export async function getAppointments (req : Request, res : Response){
    try {
    const db = await openDb(); 
    // récuperer le médecin 
     const doctor = await db.get(
      "SELECT * FROM doctors WHERE user_id = ?",
      [req.params.user_id]
    );
    // verifier est ce que le docteur existe ou pas 
    if (!doctor) {
        return res.status(404).json({message : "Médecin Introuvable"}); 
    }
    // récupérer les rendez vous 
    const appointments = await db.all(
      `
      SELECT *
      FROM appointments
      WHERE doctor_id = ?
      ORDER BY date, time
      `,
      [doctor.id]
    );

    res.json(appointments);
    } catch {
        res.status(500).json({message : "Erreur Serveur"}); 
    }


} 




export async function deleteAppointment(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const db = await openDb();

    // vérifier si le rendez-vous existe
    const appointment = await db.get(
      "SELECT * FROM appointments WHERE id = ?",
      [id]
    );

    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable" });
    }

    // supprimer
    await db.run("DELETE FROM appointments WHERE id = ?", [id]);

    res.json({ message: "Rendez-vous supprimé" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

// mettre a jour un rendez vous 
export async function updateAppointment(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { date, time } = req.body;

    const db = await openDb();

    // vérifier si le RDV existe
    const appointment = await db.get(
      "SELECT * FROM appointments WHERE id = ?",
      [id]
    );

    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable" });
    }

    // update
    await db.run(
      `
      UPDATE appointments
      SET date = ?, time = ?
      WHERE id = ?
      `,
      [date, time, id]
    );

    res.json({ message: "Rendez-vous modifié" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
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
export async function getAvailableAppointments(req: Request, res: Response) {
  const { date, specialty, doctor } = req.query;

  const db = await openDb();

  let query = `
    SELECT a.*, u.name as doctor_name, d.specialty
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.status = 'available'
  `;

  const params: any[] = [];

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

  const appointments = await db.all(query, params);

  res.json(appointments);
}


// Reserver un rendez vous 
export async function bookAppointment(req: Request, res: Response) {
  const { id } = req.params;
  const { patient_id } = req.body;

  const db = await openDb();

  const appointment = await db.get(
    "SELECT * FROM appointments WHERE id = ?",
    [id]
  );

  if (!appointment || appointment.status === "booked") {
    return res.status(400).json({ message: "Non disponible" });
  }

  await db.run(
    `
    UPDATE appointments
    SET status = 'booked', patient_id = ?
    WHERE id = ?
    `,
    [patient_id, id]
  );

  res.json({ message: "Rendez-vous réservé" });
}

// Voir rendez vous patient 
export async function getPatientAppointments(req: Request, res: Response) {
  const { patient_id } = req.params;

  const db = await openDb();

  const appointments = await db.all(
    `
    SELECT a.*, u.name as doctor_name
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u ON d.user_id = u.id
    WHERE a.patient_id = ?
    `,
    [patient_id]
  );

  res.json(appointments);
}
// Annuler un rendez vous 
export async function cancelAppointment(req: Request, res: Response) {
  const { id } = req.params;

  const db = await openDb();

  const appointment = await db.get(
    "SELECT * FROM appointments WHERE id = ?",
    [id]
  );

  if (!appointment) {
    return res.status(404).json({ message: "Introuvable" });
  }

  await db.run(
    `
    UPDATE appointments
    SET status = 'available', patient_id = NULL
    WHERE id = ?
    `,
    [id]
  );

  res.json({ message: "Annulé" });
}