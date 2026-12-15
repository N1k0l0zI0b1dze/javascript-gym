const prices = {
  apple: 3,
  bread: 2,
  milk: 5,
  water: 0,
};

function calculateBasket(prices, ...args) {
  const calculated = { total: 0, count: 0 };

  for (let i = 0; i < args.length; i++) {
    if (typeof prices[args[i]] !== "undefined") {
      console.log(prices[args[i]]);
    }
  }

  return calculated;
}

console.log(calculateBasket(prices, "apple", "milk", "juice"));
