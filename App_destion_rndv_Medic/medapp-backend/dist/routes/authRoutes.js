"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
// Ce router va contenir uniquement les routes auth 
const router = (0, express_1.Router)();
//Quand quelqu’un fait une requête POST sur /register,
//alors appelle la fonction register
// donc POST /register → authController.register()
router.post('/register', authController_1.register);
router.post("/login", authController_1.login);
//On exporte le router
//Pour pouvoir l’utiliser dans app.ts
exports.default = router;
//# sourceMappingURL=authRoutes.js.map