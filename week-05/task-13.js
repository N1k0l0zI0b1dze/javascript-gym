// შექმენი ფუნქცია createDiscountCalculator(discount), რომელიც დააბრუნებს ახალ ფუნქციას.
// პირობები
// - discount-ის Default მნიშვნელობა იყოს 0.
// - დაბრუნებულმა ფუნქციამ მიიღოს ფასების მასივი.
// - დაამუშაოს მხოლოდ number ტიპის ელემენტები.
// - თითოეულ ფასს გამოაკლოს შესაბამისი პროცენტული ფასდაკლება.
// - დააბრუნოს ახალი მასივი.
// - თავდაპირველი მასივი უცვლელი დარჩეს.
// - თითოეულ შექმნილ ფუნქციას დამოუკიდებელი ფასდაკლება ჰქონდეს.
// - არ გამოიყენო bind().

function createDiscountCalculator(discount = 0) {
  return function makeDiscount(arr) {
    const newArr = [];
    for (let i = 0; i < arr.length; i++) {
      if (typeof arr[i] === "number") {
        newArr.push(arr[i] - arr[i] * (discount / 100));
      }
    }

    return newArr;
  };
}

const regular = createDiscountCalculator();
const member = createDiscountCalculator(10);
const vip = createDiscountCalculator(25);

const prices = [100, 200, "300", 400, false, 0];

console.log(regular(prices));
// [100, 200, 400, 0]

console.log(member(prices));
// [90, 180, 360, 0]

console.log(vip(prices));
// [75, 150, 300, 0]

console.log(member([500, 1000]));
// [450, 900]

console.log(prices);
// [100, 200, "300", 400, false, 0]

console.log(typeof vip);
// "function"
