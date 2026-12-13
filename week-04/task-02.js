// მოცემულია ორი ფუნქცია:
// function isNumber(value) {
//   return typeof value === "number";
// }

// function isString(value) {
//   return typeof value === "string";
// }

// შექმენი ფუნქცია filterData, რომელიც მიიღებს მასივსა და ვალიდაციის ფუნქციას.
// მოთხოვნები
// - შეამოწმოს მასივის თითოეული ელემენტი გადაცემული ფუნქციის გამოყენებით.
// - თუ გადაცემული ფუნქცია დააბრუნებს true-ს, ელემენტი დაამატოს ახალ მასივში.
// - დააბრუნოს ახალი მასივი.
// - თუ ვალიდაციის ფუნქცია არ გადაეცა, დააბრუნოს ცარიელი მასივი.
// - თავდაპირველი მასივი არ შეცვალოს.
// - არ გამოიყენო ჩაშენებული .filter() მეთოდი.

function isNumber(value) {
  return typeof value === "number";
}

function isString(value) {
  return typeof value === "string";
}

function filterData(data = [], validator = () => {}) {
  const newArr = [];

  for (let i = 0; i < data.length; i++) {
    if (validator(data[i])) {
      newArr.push(data[i]);
    }
  }

  return newArr;
}

const data = [10, "Hello", 20, true, "World", 0];

console.log(filterData(data, isNumber));
// [10, 20, 0]

console.log(filterData(data, isString));
// ["Hello", "World"]

console.log(filterData(data));
// []

console.log(filterData([], isNumber));
// []

console.log(data);
// [10, "Hello", 20, true, "World", 0]
