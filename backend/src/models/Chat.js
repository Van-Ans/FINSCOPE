import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: String,
  messages: [
    {
      role: String,
      text: String,
      time: { type: Date, default: Date.now }
    }
  ]
});

export default mongoose.model("Chat", chatSchema);