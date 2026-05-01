import Trade from "../models/Trade.js";
import Behavior from "../models/Behavior.js";
import { analyzeBehavior } from "../services/behavior.service.js";

export const getBehavior = async (req, res) => {
  const trades = await Trade.find({ sessionId: req.params.id });

  const result = analyzeBehavior(trades);

  const saved = await Behavior.create({
    sessionId: req.params.id,
    ...result
  });

  res.json(saved);
};