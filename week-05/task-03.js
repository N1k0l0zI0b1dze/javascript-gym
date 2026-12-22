// შეგიძლია იგივე ფუნქციონალი bind()-ის გარეშე, მხოლოდ Closure-ისა და Function Factory-ის გამოყენებით შექმნა?

function createLimitChecker(limit) {
  return function (number) {
    return number > limit;
  };
}

const greaterThanTen = createLimitChecker(10);

console.log(greaterThanTen(15)); // true
console.log(greaterThanTen(5)); // false
