// მოცემულია პროდუქტის ობიექტი და ორი ფუნქცია:
// const product = {
//   name: "Laptop",
//   price: 1000
// };

// function addTax(price) {
//   return price * 1.18;
// }

// function applyDiscount(price) {
//   return price * 0.9;
// }

// შექმენი ფუნქცია formatProduct, რომელიც პროდუქტის განახლებულ ვერსიას დააბრუნებს.
// მოთხოვნები
// - შექმენი ახალი ობიექტი, რომელიც შეიცავს პროდუქტის სახელსა და ფასს.
// - თუ დამატებითი ფუნქცია გადაეცა, გამოიყენე ის ფასის გამოსათვლელად.
// - თუ ფუნქცია არ გადაეცა, ფასი უცვლელი დატოვე.
// - დამატებითი ფუნქცია მხოლოდ ერთხელ გამოიძახე.
// - თავდაპირველი ობიექტი არ შეცვალო.

const product = {
  name: "Laptop",
  price: 1000,
};

function addTax(price) {
  return price * 1.18;
}

function applyDiscount(price) {
  return price * 0.9;
}

function formatProduct(product, func) {
  const updatedProduct = { name: product.name, price: product.price };
  if (func !== undefined) {
    updatedProduct.price = func(updatedProduct.price);
  }

  return updatedProduct;
}

console.log(formatProduct(product, addTax));
// { name: "Laptop", price: 1180 }

console.log(formatProduct(product, applyDiscount));
// { name: "Laptop", price: 900 }

console.log(formatProduct(product));
// { name: "Laptop", price: 1000 }

console.log(product);
// { name: "Laptop", price: 1000 }

console.log(formatProduct(product) === product);
// false
