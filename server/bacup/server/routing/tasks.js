// server/routing/tasks.js
import express from "express"; // Importujemy Express
import auth from "../middleware/auth.js"; // Importujemy middleware autoryzujący
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js"; // Importujemy funkcje z kontrolera zadań

const router = express.Router(); // Tworzymy router

router.get("/", auth, getTasks); // Trasa GET /api/tasks - pobieranie zadań (autoryzacja wymagana)
router.post("/", auth, addTask); // Trasa POST /api/tasks - dodawanie zadania
router.put("/:id", auth, updateTask); // Trasa PUT /api/tasks/:id - edycja zadania
router.delete("/:id", auth, deleteTask); // Trasa DELETE /api/tasks/:id - usuwanie zadania

export default router; // Eksportujemy router
