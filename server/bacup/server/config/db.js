// server/config/db.js
import mongoose from "mongoose"; // Importujemy bibliotekę Mongoose do pracy z MongoDB
import dotenv from "dotenv"; // Importujemy dotenv do obsługi zmiennych środowiskowych

dotenv.config(); // Ładujemy zmienne środowiskowe z pliku .env

console.log("KKKKKKKKUUUUUBAAAA ", process.env.MONGO_URI);

const connectDB = async () => {
  // Tworzymy asynchroniczną funkcję do połączenia z MongoDB
  try {
    await mongoose.connect(process.env.MONGO_URI); // Łączymy się z MongoDB przy użyciu URI z pliku .env
    console.log("Połączono z MongoDB"); // Wyświetlamy informację o sukcesie połączenia
  } catch (error) {
    console.error("Błąd połączenia z MongoDB:", error); // Wyświetlamy błąd, jeśli połączenie się nie powiedzie
    process.exit(1); // Zakończ proces z kodem błędu 1
  }
};

export default connectDB; // Eksportujemy funkcję do użycia w innych plikach
