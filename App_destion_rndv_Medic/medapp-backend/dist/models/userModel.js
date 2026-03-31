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
exports.createUser = createUser;
exports.findUserByEmail = findUserByEmail;
const db_1 = require("../database/db");
function createUser(name, email, password, role) {
    return __awaiter(this, void 0, void 0, function* () {
        const db = yield (0, db_1.openDb)();
        const result = yield db.run(`INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, ?)`, [name, email, password, role]);
        return result.lastID;
    });
}
function findUserByEmail(email) {
    return __awaiter(this, void 0, void 0, function* () {
        const db = yield (0, db_1.openDb)();
        return db.get(`SELECT * FROM users WHERE email = ?`, [email]);
    });
}
//# sourceMappingURL=userModel.js.map