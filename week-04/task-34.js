// მოცემულია პროდუქტების მასივი:
// const products = [
//   { name: "Laptop", category: "electronics", price: 1000, quantity: 2 },
//   { name: "Mouse", category: "electronics", price: 50, quantity: 5 },
//   { name: "Chair", category: "furniture", price: 200, quantity: 3 },
//   { name: "Desk", category: "furniture", price: 400, quantity: 1 },
//   { name: "Book", category: "education", price: 30, quantity: 0 },
// ];

// შექმენი ფუნქცია generateInventoryReport(products), რომელიც:
// - დააჯგუფებს პროდუქტებს კატეგორიების მიხედვით.
// - თითოეული კატეგორიისთვის გამოთვლის:
//   - count — განსხვავებული პროდუქტების ჩანაწერების რაოდენობას.
//   - quantity — პროდუქტების საერთო რაოდენობას მარაგში.
//   - totalValue — მარაგის საერთო ღირებულებას (price * quantity).
// - გაითვალისწინებს პროდუქტებს, რომელთა რაოდენობაც 0-ია.
// - არ შეცვლის თავდაპირველ მასივს.
// - არ გამოიყენებს კატეგორიების Hardcoding-ს.

const products = [
  { name: "Laptop", category: "electronics", price: 1000, quantity: 2 },
  { name: "Mouse", category: "electronics", price: 50, quantity: 5 },
  { name: "Chair", category: "furniture", price: 200, quantity: 3 },
  { name: "Desk", category: "furniture", price: 400, quantity: 1 },
  { name: "Book", category: "education", price: 30, quantity: 0 },
];

function generateInventoryReport(products) {
  const obj = {};

  for (let i = 0; i < products.length; i++) {
    if (typeof obj[products[i].category] === "undefined") {
      obj[products[i].category] = {
        count: 0,
        quantity: 0,
        totalValue: 0,
      };
    }

    obj[products[i].category].count++;
    obj[products[i].category].quantity += products[i].quantity;
    obj[products[i].category].totalValue +=
      products[i].price * products[i].quantity;
  }

  return obj;
}

console.log(generateInventoryReport(products));

// {
//   electronics: {
//     count: 2,
//     quantity: 7,
//     totalValue: 2250
//   },
//   furniture: {
//     count: 2,
//     quantity: 4,
//     totalValue: 1000
//   },
//   education: {
//     count: 1,
//     quantity: 0,
//     totalValue: 0
//   }
// }

console.log(generateInventoryReport([]));
// {}
