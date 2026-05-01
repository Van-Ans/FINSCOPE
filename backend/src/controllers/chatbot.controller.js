import { chatbotReply } from "../services/chatbot.service.js";

export const chat = (req, res) => {
  const reply = chatbotReply(req.body.message);
  res.json({ reply });
};