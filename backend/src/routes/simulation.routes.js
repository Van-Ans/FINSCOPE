import express from "express";
import {
  tradeStock,
  getPortfolioData
} from "../controllers/simulation.controller.js";

const router = express.Router();

// BUY / SELL
router.post("/trade", tradeStock);

// GET PORTFOLIO
router.get("/portfolio", getPortfolioData);

export default router;