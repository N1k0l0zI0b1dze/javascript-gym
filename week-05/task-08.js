// მოცემულია ფუნქცია:
// function multiply(multiplier, number) {
//   return multiplier * number;
// }

// const numbers = [2, 4, 6, 8];

// შექმენი ორი ფუნქცია — double და triple.
// პირობები
// - გამოიყენე bind().
// - ორივე ფუნქცია შექმენი multiply-ის საფუძველზე.
// - არ შეცვალო multiply.
// - გამოიყენე წინა ამოცანაში შენ მიერ შექმნილი transformNumbers.
// - არ დაწერო დამატებითი ციკლი.

function multiply(multiplier, number) {
  return multiplier * number;
}

function transformNumbers(numbers, operation) {
  const arr = [];

  for (let i = 0; i < numbers.length; i++) {
    arr.push(operation(numbers[i]));
  }

  return arr;
}

const numbers = [2, 4, 6, 8];

const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);

console.log(transformNumbers(numbers, double));
// [4, 8, 12, 16]

console.log(transformNumbers(numbers, triple));
// [6, 12, 18, 24]

console.log(double(10)); // 20
console.log(triple(10)); // 30
