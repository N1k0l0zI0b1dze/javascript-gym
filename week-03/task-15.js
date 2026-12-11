// მოცემულია ობიექტი:
// const order = {
//   product: "Laptop",
//   price: 1000,
//   quantity: 2
// };

// ასევე მოცემულია ფუნქცია:
// function addTax(amount) {
//   return amount + amount * 0.18;
// }

// შექმენი ფუნქცია calculateOrder, რომელიც მიიღებს შეკვეთის ობიექტსა და დამატებითი გამოთვლის ფუნქციას.
// მოთხოვნები
// - გამოთვალოს შეკვეთის სრული ფასი (price * quantity).
// - თუ დამატებითი ფუნქცია გადაეცა, გამოიძახოს ის გამოთვლილი ფასით.
// - თუ დამატებითი ფუნქცია არ გადაეცა, უბრალოდ დააბრუნოს გამოთვლილი ფასი.
// - საკუთარ count Property-ში შეინახოს გამოძახებების რაოდენობა.
// - თავდაპირველი ობიექტი არ შეცვალოს.
// - დამატებითი ფუნქცია მხოლოდ ერთხელ გამოიძახოს.

const order = {
  product: "Laptop",
  price: 1000,
  quantity: 2,
};

function addTax(amount) {
  return amount + amount * 0.18;
}

calculateOrder.count = 0;
function calculateOrder(order, addTax = null) {
  calculateOrder.count += 1;
  let fullamount = order.price * order.quantity;

  if (addTax) {
    fullamount = addTax(fullamount);
  }

  return fullamount;
}

console.log(calculateOrder(order));
// 2000

console.log(calculateOrder(order, addTax));
// 2360

console.log(
  calculateOrder(order, function (amount) {
    return amount - 100;
  }),
);
// 1900

console.log(calculateOrder.count);
// 3

console.log(order.price);
// 1000
