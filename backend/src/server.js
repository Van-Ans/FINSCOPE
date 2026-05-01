import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import testRoutes from "./routes/test.routes.js";

import simulationRoutes from "./routes/simulation.routes.js";


dotenv.config();

console.log("🚀 Starting FinScope backend...");

// DB connect
await connectDB();

// ✅ CREATE APP FIRST
const app = express();

// ✅ THEN MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ THEN ROUTES
app.use("/api/test", testRoutes);
app.use("/api/simulation", simulationRoutes);

// basic route
app.get("/", (req, res) => {
  res.send("FinScope Backend Running 🚀");
});

// ✅ THEN START SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});