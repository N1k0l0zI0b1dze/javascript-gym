// მოცემულია ორი ფუნქცია:
// function double(num) {
//   return num * 2;
// }

// function square(num) {
//   return num * num;
// }

// შექმენი ფუნქცია process, რომელიც მიიღებს რიცხვსა და შესასრულებელ ფუნქციას.

// მოთხოვნები:
// - გამოიძახოს გადაცემული ფუნქცია შესაბამისი რიცხვით.
// - დააბრუნოს მიღებული შედეგი.
// - საკუთარ lastResult Property-ში შეინახოს ბოლო გამოთვლის შედეგი.
// - საკუთარ count Property-ში შეინახოს გამოძახებების რაოდენობა.

function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

process.count = 0;

function process(num, operation) {
  process.lastResult = operation(num);
  process.count = process.count + 1;

  return process.lastResult;
}

console.log(process(5, double)); // 10
console.log(process.count); // 1
console.log(process.lastResult); // 10

console.log(process(4, square)); // 16
console.log(process.count); // 2
console.log(process.lastResult); // 16

console.log(process(8, double)); // 16
console.log(process.count); // 3
