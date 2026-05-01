import express from "express";
import { getBehavior } from "../controllers/behavior.controller.js";

const router = express.Router();

router.get("/:id", getBehavior);

export default router;