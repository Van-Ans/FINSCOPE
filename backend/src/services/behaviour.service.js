export const analyzeBehavior = (trades) => {
  let insights = [];
  let biases = [];

  if (trades.length > 10) {
    biases.push("impulsive_trading");
    insights.push("You are trading too frequently.");
  }

  const losses = trades.filter(t => t.action === "SELL" && t.price < 100);

  if (losses.length > 2) {
    biases.push("panic_selling");
    insights.push("You panic sell during losses.");
  }

  return {
    biases,
    score: biases.length > 2 ? "Impulsive" : "Moderate",
    insights,
    suggestions: ["Use stop-loss", "Avoid emotional decisions"]
  };
};