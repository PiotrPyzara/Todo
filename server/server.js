import express from "express";
import path from "path";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";
import authRoutes from "./routing/auth.js";
import taskRoutes from "./routing/tasks.js";
import { fileURLToPath } from "url";
import { dirname, join} from "path";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const clientPath = join(__dirname, "..", "client");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(clientPath));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get(/^\/(?!api).*/, (req,res) => {
  res.sendFile(join(clientPath, "index.html"));
});

const startServer = async () => {
  await connectDb();
  app.listen(process.env.PORT, () => {
    console.log(`Serwer działa na porcie ${process.env.PORT}`);
  });
}

startServer();