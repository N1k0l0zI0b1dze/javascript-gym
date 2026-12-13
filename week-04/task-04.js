// მოცემულია შეკვეთების მასივი:
// const orders = [
//   { product: "Laptop", price: 1000, paid: true },
//   { product: "Mouse", price: 50, paid: false },
//   { product: "Keyboard", price: 100, paid: true }
// ];

// შექმენი ფუნქცია summarizeOrders.
// მოთხოვნები
// - გაითვალისწინე მხოლოდ გადახდილი შეკვეთები.
// - გამოთვალე მათი საერთო ღირებულება.
// - დაითვალე გადახდილი შეკვეთების რაოდენობა.
// - შექმენი მასივი, რომელშიც მხოლოდ გადახდილი პროდუქტების სახელები იქნება.
// - თუ შეკვეთები არ გადაეცა, გამოიყენე ცარიელი მასივი.
// - თავდაპირველი მასივი არ შეცვალო.

const orders = [
  { product: "Laptop", price: 1000, paid: true },
  { product: "Mouse", price: 50, paid: false },
  { product: "Keyboard", price: 100, paid: true },
];

function summarizeOrders(orders) {
  const products = [];
  let count = 0;
  let total = 0;

  if (typeof orders === "undefined") {
    return { total, count, products };
  }

  for (let i = 0; i < orders.length; i++) {
    if (orders[i].paid === true) {
      products.push(orders[i].product);
      count += 1;
      total += orders[i].price;
    }
  }

  const summary = { total, count, products };

  return summary;
}

console.log(summarizeOrders(orders));
// {
//   total: 1100,
//   count: 2,
//   products: ["Laptop", "Keyboard"]
// }

console.log(summarizeOrders());
// { total: 0, count: 0, products: [] }

console.log(summarizeOrders([{ product: "Monitor", price: 300, paid: false }]));
// { total: 0, count: 0, products: [] }
