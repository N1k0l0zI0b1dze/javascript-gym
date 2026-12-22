// მოცემულია მასივი:
// const orders = [
//   { product: "Laptop", price: 1000, quantity: 2, paid: true },
//   { product: "Mouse", price: 50, quantity: 3, paid: false },
//   { product: "Keyboard", price: 100, quantity: 1, paid: true },
//   { product: "Monitor", price: 300, quantity: 2, paid: true },
// ];

// შექმენი ფუნქცია generateOrderReport(orders, minPrice).
// პირობები
// - გაითვალისწინოს მხოლოდ გადახდილი შეკვეთები.
// - გაითვალისწინოს მხოლოდ პროდუქტები, რომელთა ერთეულის ფასი minPrice-ზე მეტია ან ტოლი.
// - minPrice-ის Default მნიშვნელობა იყოს 0.
// - დააბრუნოს ობიექტი, რომელიც შეიცავს:
//   - count — შესაბამისი შეკვეთების რაოდენობა.
//   - total — შეკვეთების ჯამური ღირებულება, რაოდენობის გათვალისწინებით.
//   - products — შესაბამისი პროდუქტების სახელების მასივი.
// - არ შეცვალოს თავდაპირველი მასივი.

const orders = [
  { product: "Laptop", price: 1000, quantity: 2, paid: true },
  { product: "Mouse", price: 50, quantity: 3, paid: false },
  { product: "Keyboard", price: 100, quantity: 1, paid: true },
  { product: "Monitor", price: 300, quantity: 2, paid: true },
];

function generateOrderReport(orders, minPrice = 0) {
  const obj = { count: 0, total: 0, products: [] };
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].paid === true && orders[i].price >= minPrice) {
      obj.count += 1;
      obj.total += orders[i].price * orders[i].quantity;
      obj.products.push(orders[i].product);
    }
  }

  return obj;
}

console.log(generateOrderReport(orders));
// { count: 3, total: 2700, products: ["Laptop", "Keyboard", "Monitor"] }

console.log(generateOrderReport(orders, 200));
// { count: 2, total: 2600, products: ["Laptop", "Monitor"] }

console.log(generateOrderReport(orders, 500));
// { count: 1, total: 2000, products: ["Laptop"] }

console.log(generateOrderReport(orders, 2000));
// { count: 0, total: 0, products: [] }

console.log(generateOrderReport([]));
// { count: 0, total: 0, products: [] }
