// მოცემულია ფუნქციები:
// function add(a, b) {
//   return a + b;
// }

// function multiply(a, b, c) {
//   return a * b * c;
// }

// function subtract(a, b) {
//   return a - b;
// }

// შექმენი ფუნქცია runOperation, რომელიც:
// - პირველ არგუმენტად მიიღებს ფუნქციას.
// - მიიღებს ნებისმიერი რაოდენობის დამატებით არგუმენტს.
// - გადასცემს მიღებულ არგუმენტებს შესაბამის ფუნქციას და დააბრუნებს შედეგს.
// - თუ პირველი არგუმენტი ფუნქცია არ არის, დააბრუნებს "Invalid operation".
// - Function Property-ში (runOperation.history) შეინახავს ყველა წარმატებული ოპერაციის შედეგს.
// - წარუმატებელი ოპერაციის შედეგს არ შეინახავს.

function add(a, b) {
  return a + b;
}

function multiply(a, b, c) {
  return a * b * c;
}

function subtract(a, b) {
  return a - b;
}

runOperation.history = [];
function runOperation(operation, ...args) {
  if (typeof operation !== "function") {
    return "Invalid operation";
  }

  runOperation.history.push(operation(...args));

  return runOperation.history[runOperation.history.length - 1];
}

console.log(runOperation(add, 10, 5));
// 15

console.log(runOperation(multiply, 2, 3, 4));
// 24

console.log(runOperation(subtract, 10, 20));
// -10

console.log(runOperation(add, 0, 0));
// 0

console.log(runOperation("add", 10, 20));
// "Invalid operation"

console.log(runOperation.history);
// [15, 24, -10, 0]
