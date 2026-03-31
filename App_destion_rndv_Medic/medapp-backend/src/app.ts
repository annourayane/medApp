import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import { initDb } from './database/db';
import appointmentRoutes from "./routes/appointment.routes";
const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Routes
// /api/auth/register
app.use('/api/auth', authRoutes);
// Routes rendez vous 
app.use("/api/appointments", appointmentRoutes);
// Route test
app.get('/', (req, res) => {
  res.send('API Medapp fonctionne');
});

// Lancement serveur + DB
initDb().then(() => {
  app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
  });
});
