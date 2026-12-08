// ამოცანა №5 — First-Class Functions
// ამჯერად განსხვავებული ტიპის დავალება.

// შექმენი ფუნქცია calculate, რომელიც მიიღებს სამ Parameter-ს:
// calculate(a, b, operation);

// - a — პირველი რიცხვი.
// - b — მეორე რიცხვი.
// - operation — ფუნქცია, რომელიც განსაზღვრავს შესასრულებელ მათემატიკურ მოქმედებას.
// დამოუკიდებლად შექმენი add, subtract და multiply ფუნქციებიც.

// მოსალოდნელი შედეგი:
// console.log(calculate(10, 5, add));      // 15
// console.log(calculate(10, 5, subtract)); // 5
// console.log(calculate(10, 5, multiply)); // 50

//! შეზღუდვა: calculate ფუნქციაში არ გამოიყენო if, switch ან Ternary Operator.

function add(a, b) {
  return a + b;
}

function substract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(10, 5, add));
console.log(calculate(10, 5, substract));
console.log(calculate(10, 5, multiply));
