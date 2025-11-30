// server/models/Task.js
import mongoose from "mongoose"; // Importujemy mongoose do definiowania schematu zadania

const taskSchema = new mongoose.Schema({
  // Tworzymy nowy schemat zadania
  title: {
    // Pole tytuł zadania
    type: String, // Typ string
    required: true, // Pole wymagane
  },
  description: String, // Opcjonalny opis zadania
  userId: {
    // ID użytkownika, który utworzył zadanie
    type: mongoose.Schema.Types.ObjectId, // Typ ObjectId
    ref: "User", // Odniesienie do modelu User
    required: true, // Pole wymagane
  },
});

export default mongoose.model("Task", taskSchema); // Tworzymy model 'Task' na podstawie schematu i eksportujemy go
