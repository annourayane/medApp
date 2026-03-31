"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const db_1 = require("./database/db");
const appointment_routes_1 = __importDefault(require("./routes/appointment.routes"));
const app = (0, express_1.default)();
// Middlewares globaux
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
// /api/auth/register
app.use('/api/auth', authRoutes_1.default);
// Routes rendez vous 
app.use("/api/appointments", appointment_routes_1.default);
// Route test
app.get('/', (req, res) => {
    res.send('API Medapp fonctionne');
});
// Lancement serveur + DB
(0, db_1.initDb)().then(() => {
    app.listen(5000, () => {
        console.log('Server running on http://localhost:5000');
    });
});
//# sourceMappingURL=app.js.map