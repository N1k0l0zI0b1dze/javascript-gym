// გამოიყენე შენივე შექმნილი createLimitChecker და applyOperation ერთად.
// const numbers = [5, 10, 15, 20, 25];

// // მოსალოდნელი შედეგი:
// // [false, false, false, true, true]

// პირობები
// - არ გამოიყენო bind().
// - არ შეცვალო არცერთი ფუნქცია.
// - ამოხსენი ერთი ხაზით.

function applyOperation(numbers, operation) {
  const arr = [];

  for (let i = 0; i < numbers.length; i++) {
    arr.push(operation(numbers[i]));
  }

  return arr;
}

function createLimitChecker(limit) {
  return function (number) {
    return number > limit;
  };
}

const numbers = [5, 10, 15, 20, 25];

console.log(applyOperation(numbers, createLimitChecker(15)));
