// მოცემულია პროდუქტების მასივი:
// const products = [
//   { name: "Laptop", price: 1000, inStock: true },
//   { name: "Mouse", price: 50, inStock: false },
//   { name: "Keyboard", price: 100, inStock: true },
//   { name: "Monitor", price: 300, inStock: true },
// ];

// შექმენი ფუნქცია summarizeProducts(products, minPrice), რომელიც:
// - გაითვალისწინებს მხოლოდ მარაგში არსებულ პროდუქტებს (inStock: true).
// - გაითვალისწინებს მხოლოდ იმ პროდუქტებს, რომელთა ფასიც minPrice-ზე მეტია ან ტოლი.
// - თუ minPrice არ გადაეცა, გამოიყენებს 0-ს.
// - დააბრუნებს ობიექტს, რომელიც შეიცავს:
//   - count — შესაბამისი პროდუქტების რაოდენობას.
//   - total — მათ ჯამურ ფასს.
//   - names — მათი სახელების მასივს.
// - არ შეცვლის თავდაპირველ მასივს.

const products = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 50, inStock: false },
  { name: "Keyboard", price: 100, inStock: true },
  { name: "Monitor", price: 300, inStock: true },
];

function summarizeProducts(products, minPrice = 0) {
  const obj = { count: 0, total: 0, names: [] };

  for (let i = 0; i < products.length; i++) {
    if (products[i].inStock === true && products[i].price >= minPrice) {
      obj.count += 1;
      obj.total += products[i].price;
      obj.names.push(products[i].name);
    }
  }

  return obj;
}

console.log(summarizeProducts(products));
// { count: 3, total: 1400, names: ["Laptop", "Keyboard", "Monitor"] }

console.log(summarizeProducts(products, 200));
// { count: 2, total: 1300, names: ["Laptop", "Monitor"] }

console.log(summarizeProducts(products, 500));
// { count: 1, total: 1000, names: ["Laptop"] }

console.log(summarizeProducts(products, 2000));
// { count: 0, total: 0, names: [] }

console.log(summarizeProducts([]));
// { count: 0, total: 0, names: [] }
