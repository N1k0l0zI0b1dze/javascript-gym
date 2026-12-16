// მოცემულია მაღაზიის პროდუქტების მარაგი:
// const stock = {
//   laptop: 5,
//   mouse: 10,
//   keyboard: 0
// };

// შექმენი ფუნქცია sellProduct, რომელიც პროდუქტის გაყიდვას განახორციელებს.
// მოთხოვნები
// - მიიღოს მარაგის ობიექტი, პროდუქტის სახელი და გასაყიდი რაოდენობა.
// - თუ რაოდენობა არ გადაეცა, გამოიყენოს 1.
// - თუ პროდუქტი არ არსებობს, დააბრუნოს "Product not found".
// - თუ მარაგი არასაკმარისია, დააბრუნოს "Insufficient stock".
// - წარმატებული გაყიდვის შემთხვევაში შეამციროს მარაგი და დააბრუნოს დარჩენილი რაოდენობა.
// - საკუთარ count Property-ში აღრიცხოს მხოლოდ წარმატებული გაყიდვების რაოდენობა.
// - წარუმატებელი გაყიდვის შემთხვევაში მარაგი არ შეცვალოს.

const stock = {
  laptop: 5,
  mouse: 10,
  keyboard: 0,
};

sellProduct.count = 0;
function sellProduct(stock, product, quantity = 1) {
  if (typeof stock[product] === "undefined") {
    return "Product not found";
  } else if (stock[product] < quantity) {
    return "Insufficient stock";
  } else {
    sellProduct.count += 1;
    stock[product] -= quantity;
    return stock[product];
  }
}

console.log(sellProduct(stock, "laptop", 2));
// 3

console.log(sellProduct(stock, "mouse"));
// 9

console.log(sellProduct(stock, "keyboard"));
// "Insufficient stock"

console.log(sellProduct(stock, "monitor"));
// "Product not found"

console.log(sellProduct(stock, "laptop", 10));
// "Insufficient stock"

console.log(sellProduct.count);
// 2

console.log(stock);
// { laptop: 3, mouse: 9, keyboard: 0 }
