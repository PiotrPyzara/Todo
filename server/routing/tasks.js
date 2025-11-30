// server/routing/tasks.js
import express from "express";
import auth from "../middleware/auth.js";
import { 
  getTaks,
  addTask,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", auth, getTaks);           // /api/tasks GET
router.post("/", auth, addTask);          // /api/tasks POST
router.put("/:id", auth, updateTask);     // /api/tasks/:id PUT
router.delete("/:id", auth, deleteTask);  // /api/tasks/:id DELETE


export default router;