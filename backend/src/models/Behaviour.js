import mongoose from "mongoose";

const behaviorSchema = new mongoose.Schema({
  sessionId: String,
  biases: [String],
  score: String,
  insights: [String],
  suggestions: [String]
});

export default mongoose.model("Behavior", behaviorSchema);