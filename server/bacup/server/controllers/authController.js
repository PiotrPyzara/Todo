// server/controllers/auth.js
import bcrypt from "bcrypt"; // Importujemy bcrypt do haszowania i sprawdzania haseł
import jwt from "jsonwebtoken"; // Importujemy jsonwebtoken do tworzenia tokenów JWT
import User from "../models/User.js"; // Importujemy model użytkownika

export const register = async (req, res) => {
  // Kontroler rejestracji użytkownika
  const { email, password } = req.body; // Pobieramy email i hasło z żądania

  try {
    const exists = await User.findOne({ email }); // Sprawdzamy, czy użytkownik już istnieje
    if (exists)
      return res.status(400).json({ message: "Użytkownik już istnieje" }); // Jeśli tak, zwracamy błąd

    const hashed = await bcrypt.hash(password, 10); // Haszujemy hasło
    const user = new User({ email, password: hashed }); // Tworzymy nowego użytkownika
    await user.save(); // Zapisujemy go do bazy danych

    res.status(201).json({ message: "Rejestracja zakończona sukcesem" }); // Zwracamy komunikat sukcesu
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // W razie błędu zwracamy status 500
  }
};

export const login = async (req, res) => {
  // Kontroler logowania użytkownika
  const { email, password } = req.body; // Pobieramy dane logowania

  try {
    const user = await User.findOne({ email }); // Szukamy użytkownika w bazie danych
    if (!user || !(await bcrypt.compare(password, user.password))) {
      // Jeśli nie istnieje lub hasło się nie zgadza
      return res.status(400).json({ message: "Nieprawidłowy email lub hasło" }); // Zwracamy błąd
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    }); // Tworzymy token JWT
    res.json({ token }); // Zwracamy token do klienta
  } catch (err) {
    res.status(500).json({ message: "Błąd serwera" }); // Obsługa błędu serwera
  }
};
