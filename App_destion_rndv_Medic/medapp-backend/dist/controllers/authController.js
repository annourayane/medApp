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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const userModel_1 = require("../models/userModel");
const doctorModel_1 = require("../models/doctorModel");
const helpers_1 = require("../utils/helpers");
const bcrypt_1 = __importDefault(require("bcrypt"));
function register(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { name, email, password, role, specialty } = req.body;
            //  Vérification champs obligatoires
            if (!name || !email || !password || !role) {
                return res.status(400).json({ message: 'Champs manquants' });
            }
            //  Vérifier si email existe
            const existingUser = yield (0, userModel_1.findUserByEmail)(email);
            if (existingUser) {
                return res.status(400).json({ message: 'Email déjà utilisé' });
            }
            // Hasher le mot de passe
            const hashedPassword = yield (0, helpers_1.hashPassword)(password);
            //  Créer l'utilisateur
            const userId = yield (0, userModel_1.createUser)(name, email, hashedPassword, role);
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
                    yield (0, doctorModel_1.createDoctor)(userIdNumber, specialty);
                }
                catch (err) {
                    console.error('Erreur création doctor:', err);
                    return res.status(500).json({ message: 'Erreur création médecin' });
                }
            }
            //  Réponse succès
            res.status(201).json({ message: 'Compte créé avec succès' });
        }
        catch (error) {
            console.error('Register error:', error);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    });
}
function login(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: "Champs manquants" });
            }
            // chercher le user est ce qu'il existe ou pas 
            const user = yield (0, userModel_1.findUserByEmail)(email);
            if (!user) {
                return res.status(400).json({ message: "Informations incorrectes" });
            }
            // vérifier le mot de passe 
            const isMatch = yield bcrypt_1.default.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Informations incorrectes" });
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
        }
        catch (error) {
            console.error("Login error :", error);
            res.status(500).json({ message: "Erreur serveur" });
        }
    });
}
//# sourceMappingURL=authController.js.map