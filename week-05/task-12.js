// მოცემულია ფუნქცია:
// function checkMinimum(minimum, number) {
//   return number >= minimum;
// }

// შექმენი ფუნქცია filterNumbers(numbers, condition).
// პირობები
// - გამოიყენე for ციკლი.
// - გაითვალისწინე მხოლოდ number ტიპის ელემენტები.
// - ახალ მასივში დაამატე მხოლოდ ის რიცხვები, რომლებიც გადაცემულ პირობას აკმაყოფილებენ.
// - არ გამოიყენო ჩაშენებული filter().
// - თავდაპირველი მასივი უცვლელი დარჩეს.
// - bind()-ის გამოყენებით შექმენი atLeastTen და atLeastTwenty ფუნქციები checkMinimum-ის საფუძველზე.

function checkMinimum(minimum, number) {
  return number >= minimum;
}

function filterNumbers(numbers, condition) {
  const arr = [];
  for (let i = 0; i < numbers.length; i++) {
    if (typeof numbers[i] === "number") {
      if (condition(numbers[i])) {
        arr.push(numbers[i]);
      }
    }
  }

  return arr;
}

const atLeastTen = checkMinimum.bind(null, 10);
const atLeastTwenty = checkMinimum.bind(null, 20);

const numbers = [5, 10, "15", 15, 20, false, 25, 30];

console.log(filterNumbers(numbers, atLeastTen));
// [10, 15, 20, 25, 30]

console.log(filterNumbers(numbers, atLeastTwenty));
// [20, 25, 30]

console.log(atLeastTen(8)); // false
console.log(atLeastTwenty(20)); // true
