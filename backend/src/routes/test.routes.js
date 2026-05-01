import express from "express";
import User from "../models/User.js";

const router = express.Router();

// INSERT DATA
router.get("/create", async (req, res) => {
  try {
    const user = new User({
      name: "Vanshika",
      email: "test@example.com"
    });

    await user.save();

    res.json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// FETCH DATA
router.get("/all", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;