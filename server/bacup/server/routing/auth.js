// server/routing/auth.js
import express from "express"; // Importujemy Express
import { register, login } from "../controllers/authController.js"; // Importujemy funkcje kontrolera autoryzacji

const router = express.Router(); // Tworzymy router Express

router.post("/register", register); // Trasa POST /api/auth/register do rejestracji użytkownika
router.post("/login", login); // Trasa POST /api/auth/login do logowania użytkownika

export default router; // Eksportujemy router
