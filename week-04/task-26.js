// მოცემულია პროდუქტების მასივი:
// const products = [
//   { name: "Laptop", price: 1000, quantity: 2 },
//   { name: "Mouse", price: 50, quantity: 3 },
//   { name: "Keyboard", price: 100, quantity: 1 },
// ];

// შექმენი ფუნქცია updateCart(products, productName, quantity), რომელიც:
// - მოძებნის პროდუქტს სახელის მიხედვით.
// - გაზრდის მის რაოდენობას გადაცემული quantity-ით.
// - თუ quantity არ გადაეცა, გამოიყენებს 1-ს.
// - დააბრუნებს ახალ მასივს განახლებული პროდუქტებით.
// - არ შეცვლის თავდაპირველ მასივს და მასში არსებულ ობიექტებს.
// - თუ პროდუქტი არ არსებობს, დააბრუნებს "Product not found"-ს.

const products = [
  { name: "Laptop", price: 1000, quantity: 2 },
  { name: "Mouse", price: 50, quantity: 3 },
  { name: "Keyboard", price: 100, quantity: 1 },
];

function updateCart(products, productName, quantity = 1) {
  const newArr = [...products];
  let bool = true;

  for (let i = 0; i < newArr.length; i++) {
    newArr[i] = { ...products[i] };
  }

  for (let i = 0; i < products.length; i++) {
    if (products[i].name === productName) {
      bool = false;
      newArr[i].quantity += quantity;
    }
  }

  if (bool === true) {
    return "Product not found";
  }

  return newArr;
}

console.log(updateCart(products, "Laptop", 3));

// [
//   { name: "Laptop", price: 1000, quantity: 5 },
//   { name: "Mouse", price: 50, quantity: 3 },
//   { name: "Keyboard", price: 100, quantity: 1 },
// ]

console.log(updateCart(products, "Mouse"));

// [
//   { name: "Laptop", price: 1000, quantity: 2 },
//   { name: "Mouse", price: 50, quantity: 4 },
//   { name: "Keyboard", price: 100, quantity: 1 },
// ]

console.log(updateCart(products, "Monitor"));
// "Product not found"

console.log(updateCart(products, "Laptop", 0));
// Laptop-ის quantity კვლავ 2 იქნება

console.log(products);
// თავდაპირველი მასივი უცვლელია
