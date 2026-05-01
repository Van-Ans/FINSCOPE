import Trade from "../models/Trade.js";
import {
  buyStock,
  sellStock,
  getPortfolio
} from "../services/simulation.service.js";

export const tradeStock = async (req, res) => {
  try {
    const { stock, type, quantity, price } = req.body;

    let result;

    if (type === "BUY") {
      result = buyStock(stock, quantity, price);
    } else if (type === "SELL") {
      result = sellStock(stock, quantity, price);
    } else {
      return res.status(400).json({ error: "Invalid type" });
    }

    // save trade
    const trade = new Trade({
      stock,
      type,
      quantity,
      price,
      total: quantity * price
    });

    await trade.save();

    res.json({
      message: "Trade successful",
      portfolio: result
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getPortfolioData = (req, res) => {
  res.json(getPortfolio());
};