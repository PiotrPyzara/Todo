// server/middleware/auth.js
import jwt from "jsonwebtoken";

const auth = (req,res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ","");

  if(!token) {
    return res.status(401).json({message: "Brak tokenu, dostęp zabroniony"});
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch(err) {
    return res.status(401).json({message: "Nieprawidłowy token"});
  }
}

export default auth;