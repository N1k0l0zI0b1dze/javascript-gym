// წარმოიდგინე, რომ პროექტზე მუშაობ და დაწერე შემდეგი კოდი:

// სამივე ფუნქცია გამართულად მუშაობს.

// function doubleNumbers(numbers) {
//   const result = [];

//   for (let i = 0; i < numbers.length; i++) {
//     result.push(numbers[i] * 2);
//   }

//   return result;
// }

// function squareNumbers(numbers) {
//   const result = [];

//   for (let i = 0; i < numbers.length; i++) {
//     result.push(numbers[i] * numbers[i]);
//   }

//   return result;
// }

// function incrementNumbers(numbers) {
//   const result = [];

//   for (let i = 0; i < numbers.length; i++) {
//     result.push(numbers[i] + 1);
//   }

//   return result;
// }

// მაგრამ ხვალ დამკვეთი კიდევ ათ განსხვავებულ მათემატიკურ ოპერაციას მოგთხოვს.
// შენი დავალება
// შექმენი ერთი უნივერსალური ფუნქცია, რომელიც სამივე ფუნქციის მოვალეობას შეასრულებს და მომავალში ახალი ოპერაციების დამატების საშუალებასაც მოგცემს, საკუთარი კოდის შეცვლის გარეშე.

function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

function increment(num) {
  return num + 1;
}

const numbers = [1, 2, 3, 4, 5];

function applyOperation(numbers, operation) {
  const arr = [];

  for (let i = 0; i < numbers.length; i++) {
    arr.push(operation(numbers[i]));
  }

  return arr;
}
