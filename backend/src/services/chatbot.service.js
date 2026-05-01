export const chatbotReply = (message) => {
  message = message.toLowerCase();

  if (message.includes("loss")) {
    return "You might be experiencing loss aversion. Try setting stop-loss limits.";
  }

  if (message.includes("profit")) {
    return "Consistent profits come from disciplined strategies, not emotions.";
  }

  if (message.includes("why")) {
    return "Your behavior suggests emotional decision-making. Stick to a plan.";
  }

  return "I am your FinScope assistant. Ask about trading or behavior.";
};