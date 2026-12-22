// მოცემულია ფუნქციები:
// function add(a, b) {
//   return a + b;
// }

// function multiply(a, b, c) {
//   return a * b * c;
// }

// function greet(name) {
//   return `Hello, ${name}!`;
// }

// შექმენი ფუნქცია executeOperation(operation, ...args).
// პირობები
// - მიიღოს ნებისმიერი რაოდენობის არგუმენტი.
// - შეასრულოს გადაცემული ფუნქცია შესაბამისი არგუმენტებით.
// - თუ operation ფუნქცია არ არის, დააბრუნოს "Invalid operation".
// - ფუნქციის Property-ში count შეინახოს წარმატებული გამოძახებების რაოდენობა.
// - Property-ში history შეინახოს წარმატებული გამოძახებების შედეგები.
// - თითოეული ოპერაცია მხოლოდ ერთხელ შესრულდეს.
// - დააბრუნოს ოპერაციის შედეგი.

function add(a, b) {
  return a + b;
}

function multiply(a, b, c) {
  return a * b * c;
}

function greet(name) {
  return `Hello, ${name}!`;
}

executeOperation.count = 0;
executeOperation.history = [];
function executeOperation(operation, ...args) {
  if (typeof operation !== "function") {
    return "Invalid operation";
  }
  const result = operation(...args);
  executeOperation.count += 1;
  executeOperation.history.push(result);

  return result;
}

console.log(executeOperation(add, 10, 5));
// 15

console.log(executeOperation(multiply, 2, 3, 4));
// 24

console.log(executeOperation(greet, "Nick"));
// "Hello, Nick!"

console.log(executeOperation("invalid", 10));
// "Invalid operation"

console.log(executeOperation.count);
// 3

console.log(executeOperation.history);
// [15, 24, "Hello, Nick!"]
