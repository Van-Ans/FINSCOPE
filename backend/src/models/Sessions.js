import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  userId: String,
  stock: String,
  initialAmount: Number,
  finalValue: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Session", sessionSchema);