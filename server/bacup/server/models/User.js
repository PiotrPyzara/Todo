// server/models/User.js
import mongoose from "mongoose"; // Importujemy mongoose do definiowania schematu użytkownika

const userSchema = new mongoose.Schema({
  // Tworzymy nowy schemat użytkownika
  email: {
    // Pole email użytkownika
    type: String, // Typ string
    required: true, // Pole wymagane
    unique: true, // Musi być unikalne
  },
  password: {
    // Pole hasło użytkownika
    type: String, // Typ string
    required: true, // Pole wymagane
  },
});

export default mongoose.model("User", userSchema); // Tworzymy model 'User' na podstawie schematu i eksportujemy go
