import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema({
  stock: String,
  type: String, // BUY or SELL
  quantity: Number,
  price: Number,
  total: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Trade = mongoose.model("Trade", tradeSchema);

export default Trade;