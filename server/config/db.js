// server/config/db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch(error) {
    console.log("Bład połączenia z bazą danych MongoDB: ", error);
    process.exit(1);
  }
}

export default connectDb;