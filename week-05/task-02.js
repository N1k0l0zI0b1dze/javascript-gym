// მოცემულია შენი დაწერილი ფუნქცია და ერთი დამატებითი ფუნქცია.
// function applyOperation(numbers, operation) {
//   const arr = [];

//   for (let i = 0; i < numbers.length; i++) {
//     arr.push(operation(numbers[i]));
//   }

//   return arr;
// }

// function checkLimit(limit, number) {
//   return number > limit;
// }

// const numbers = [1, 2, 3, 4, 5];

// შენი დავალება
// bind()-ის გამოყენებით მიიღე შემდეგი შედეგი.
// // [false, false, false, true, true]

// პირობები
// - მოცემული ფუნქციები არ შეცვალო.
// - გამოიყენე applyOperation.
// - გამოიყენე bind().
// - დამატებითი ფუნქცია არ შექმნა.
// - ამოხსენი ერთი ხაზით.

function applyOperation(numbers, operation) {
  const arr = [];

  for (let i = 0; i < numbers.length; i++) {
    arr.push(operation(numbers[i]));
  }

  return arr;
}

function checkLimit(limit, number) {
  return number > limit;
}

const numbers = [1, 2, 3, 4, 5];

applyOperation(numbers, checkLimit.bind(this, 3));
