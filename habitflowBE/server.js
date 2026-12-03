import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import habitRoutes from "./routes/habitRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("HabitFlow API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try{
    await connectDB();

    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
   });

  } catch (error){
    console.error("Server startup failed:", error);
    process.exit(1)
  }
}

startServer();

