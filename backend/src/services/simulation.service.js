let balance = 100000; // starting money
let holdings = {}; // { AAPL: 10, TSLA: 5 }

export const getPortfolio = () => {
  return { balance, holdings };
};

export const buyStock = (stock, quantity, price) => {
  const totalCost = quantity * price;

  if (balance < totalCost) {
    throw new Error("Insufficient balance");
  }

  balance -= totalCost;

  holdings[stock] = (holdings[stock] || 0) + quantity;

  return { balance, holdings };
};

export const sellStock = (stock, quantity, price) => {
  if (!holdings[stock] || holdings[stock] < quantity) {
    throw new Error("Not enough shares");
  }

  const totalGain = quantity * price;

  balance += totalGain;
  holdings[stock] -= quantity;

  return { balance, holdings };
};