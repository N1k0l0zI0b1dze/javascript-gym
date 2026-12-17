// მოცემულია ორი ფუნქცია:
// function greet(name) {
//   return `Hello ${name}`;
// }

// function calculate(a, b) {
//   return a + b;
// }

// შექმენი ფუნქცია execute, რომელიც სხვა ფუნქციებს გამოიძახებს და მათი შესრულების შესახებ ინფორმაციას შეინახავს.
// მოთხოვნები
// - პირველ არგუმენტად მიიღოს ფუნქცია, დანარჩენ არგუმენტებად კი მისთვის გადასაცემი მნიშვნელობები.
// - მიღებული ფუნქცია მხოლოდ ერთხელ გამოიძახოს.
// - საკუთარ lastResult Property-ში შეინახოს ბოლო შესრულებული ფუნქციის შედეგი.
// - საკუთარ count Property-ში აღრიცხოს წარმატებული გამოძახებების საერთო რაოდენობა.
// - თუ პირველი არგუმენტი ფუნქცია არ არის, დააბრუნოს "Invalid operation" და არცერთი Property არ შეცვალოს.
// - წარმატებული შესრულების შემთხვევაში დააბრუნოს მიღებული ფუნქციის შედეგი.

function greet(name) {
  return `Hello ${name}`;
}

function calculate(a, b) {
  return a + b;
}

execute.lastResult;
execute.count = 0;

function execute(operation, ...args) {
  if (typeof operation !== "function") {
    return "Invalid operation";
  }

  execute.lastResult = operation(...args);
  execute.count += 1;

  return execute.lastResult;
}

console.log(execute(greet, "Nick"));
// "Hello Nick"

console.log(execute(calculate, 10, 20));
// 30

console.log(execute.lastResult);
// 30

console.log(execute("Hello"));
// "Invalid operation"

console.log(execute.lastResult);
// 30

console.log(execute.count);
// 2

console.log(execute(calculate, 0, 0));
// 0

console.log(execute.lastResult);
// 0

console.log(execute.count);
// 3
