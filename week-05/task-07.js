// მოცემულია ფუნქციები:
// function double(num) {
//   return num * 2;
// }

// function square(num) {
//   return num * num;
// }

// function increment(num) {
//   return num + 1;
// }

// შექმენი ფუნქცია transformNumbers(numbers, operation).
// პირობები
// - დაამუშაოს მხოლოდ number ტიპის ელემენტები.
// - თითოეულ რიცხვზე შეასრულოს გადაცემული ფუნქცია.
// - თუ operation ფუნქცია არ არის, რიცხვები უცვლელად დაამატოს შედეგში.
// - დააბრუნოს ახალი მასივი.
// - თავდაპირველი მასივი უცვლელი დარჩეს.

function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

function increment(num) {
  return num + 1;
}

function transformNumbers(numbers, operation) {
  const arr = [];

  for (let i = 0; i < numbers.length; i++) {
    if (typeof operation === "function" && typeof numbers[i] === "number") {
      arr.push(operation(numbers[i]));
    } else if (
      typeof operation !== "function" &&
      typeof numbers[i] === "number"
    ) {
      arr.push(numbers[i]);
    }
  }

  return arr;
}

const numbers = [2, "Hello", 3, false, 0, 5];

console.log(transformNumbers(numbers, double));
// [4, 6, 0, 10]

console.log(transformNumbers(numbers, square));
// [4, 9, 0, 25]

console.log(transformNumbers(numbers, increment));
// [3, 4, 1, 6]

console.log(transformNumbers(numbers));
// [2, 3, 0, 5]

console.log(transformNumbers(numbers, "invalid"));
// [2, 3, 0, 5]

console.log(transformNumbers([]));
// []

console.log(numbers);
// [2, "Hello", 3, false, 0, 5]
