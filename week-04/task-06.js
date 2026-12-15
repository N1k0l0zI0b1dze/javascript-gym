// მოცემულია პროდუქტების ობიექტი:
// const prices = {
//   apple: 3,
//   bread: 2,
//   milk: 5,
//   water: 0
// };

// შექმენი ფუნქცია calculateBasket, რომელიც მიიღებს ფასების ობიექტსა და ნებისმიერი რაოდენობის პროდუქტის სახელს.
// მოთხოვნები
// - გამოთვალე გადაცემული პროდუქტების საერთო ღირებულება.
// - დაითვალე არსებული პროდუქტების რაოდენობა.
// - არარსებული პროდუქტები გამოტოვე.
// - თუ ერთი პროდუქტი რამდენჯერმე გადაეცა, ყოველ ჯერზე გაითვალისწინე.
// - თავდაპირველი ობიექტი არ შეცვალო.
// - შედეგი დააბრუნე ობიექტის სახით.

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
      calculated.total += prices[args[i]];
      calculated.count += 1;
    }
  }

  return calculated;
}

console.log(calculateBasket(prices, "apple", "milk"));
// { total: 8, count: 2 }

console.log(calculateBasket(prices, "bread", "bread"));
// { total: 4, count: 2 }

console.log(calculateBasket(prices, "apple", "banana"));
// { total: 3, count: 1 }

console.log(calculateBasket(prices, "water", "milk"));
// { total: 5, count: 2 }

console.log(calculateBasket(prices));
// { total: 0, count: 0 }
