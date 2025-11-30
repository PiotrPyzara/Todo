// server/middleware/auth.js
import jwt from "jsonwebtoken"; // Importujemy jsonwebtoken do weryfikacji tokenów JWT

const auth = (req, res, next) => {
  // Tworzymy middleware autoryzujący dostęp do chronionych tras
  const token = req.header("Authorization")?.replace("Bearer ", ""); // Pobieramy token z nagłówka Authorization

  if (!token) {
    // Sprawdzamy, czy token został dostarczony
    return res.status(401).json({ message: "Brak tokenu, dostęp zabroniony" }); // Zwracamy błąd autoryzacji
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Weryfikujemy token JWT używając tajnego klucza
    req.user = decoded; // Zapisujemy dane użytkownika z tokenu do obiektu request
    next(); // Przechodzimy do kolejnego middleware lub trasy
  } catch (err) {
    res.status(401).json({ message: "Nieprawidłowy token" }); // Jeśli token jest nieprawidłowy, zwracamy błąd
  }
};

export default auth; // Eksportujemy middleware
