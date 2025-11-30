// server/server.js
import express from "express"; // Importujemy Express - framework do budowy serwera
import path from "path"; // Importujemy path - moduł do operacji na ścieżkach
import dotenv from "dotenv"; // Importujemy dotenv - do odczytu zmiennych środowiskowych
import cors from "cors"; // Importujemy cors - by umożliwić żądania z innych domen
import connectDB from "./config/db.js"; // Importujemy funkcję do łączenia z MongoDB
import authRoutes from "./routing/auth.js"; // Importujemy routing autoryzacji
import taskRoutes from "./routing/tasks.js"; // Importujemy routing zadań
import { fileURLToPath } from "url"; // Potrzebne do __dirname w ESM
import { dirname, join } from "path";

// Ładujemy zmienne środowiskowe z pliku .env
dotenv.config();

// Ustalamy __dirname (bo ESM nie ma domyślnie)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Katalog klienta znajduje się poziom wyżej względem katalogu "server"
const clientPath = join(__dirname, "..", "client");

const app = express(); // Tworzymy instancję aplikacji Express

// Middleware'y
app.use(cors()); // Włączamy CORS
app.use(express.json()); // Umożliwiamy parsowanie JSON
app.use(express.static(clientPath)); // Ustawiamy katalog 'client' jako statyczny

// Routing API
app.use("/api/auth", authRoutes); // Obsługa tras logowania/rejestracji
app.use("/api/tasks", taskRoutes); // Obsługa tras zadań

// SPA fallback – wszystkie trasy nie-API zwracają index.html klienta
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(join(clientPath, "index.html"));
});

// Start serwera po połączeniu z MongoDB
const startServer = async () => {
  await connectDB();
  app.listen(process.env.PORT, () =>
    console.log(`Serwer działa na porcie ${process.env.PORT}`)
  );
};

startServer();
