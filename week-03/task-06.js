// მოცემულია:
// const product = {
//   name: "Laptop",
//   price: 1000
// };

// შექმენი ფუნქცია applyDiscount, რომელიც მიიღებს პროდუქტის ობიექტსა და ფასდაკლების პროცენტს.

// მოთხოვნები:
// - დააბრუნე ახალი ობიექტი განახლებული ფასით.
// - თავდაპირველი ობიექტი არ შეცვალო.
// - თუ ფასდაკლება არ გადაეცა, გამოიყენე 10%.
// - თუ ფასდაკლება არის 0%, ფასი უცვლელი დატოვე.

const product = {
  name: "Laptop",
  price: 1000,
};

function applyDiscount(product, discount) {
  const newPricedProduct = {};
  newPricedProduct.name = product.name;
  newPricedProduct.price = product.price;

  if (discount && discount !== 0) {
    newPricedProduct.price =
      newPricedProduct.price - newPricedProduct.price * (discount / 100);
  } else if (!discount && discount !== 0) {
    newPricedProduct.price =
      newPricedProduct.price - newPricedProduct.price * (10 / 100);
  }

  return newPricedProduct;
}

console.log(applyDiscount(product, 20));
// { name: "Laptop", price: 800 }

console.log(applyDiscount(product, 50));
// { name: "Laptop", price: 500 }

console.log(applyDiscount(product));
// { name: "Laptop", price: 900 }

console.log(applyDiscount(product, 0));
// { name: "Laptop", price: 1000 }

console.log(product);
// { name: "Laptop", price: 1000 }
