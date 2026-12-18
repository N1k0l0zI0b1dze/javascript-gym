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

// შექმენი ფუნქცია pipeline(value, ...operations), რომელიც:
// - მიიღებს საწყის მნიშვნელობას და ნებისმიერი რაოდენობის ფუნქციას.
// - თანმიმდევრობით გამოიძახებს თითოეულ ფუნქციას.
// - წინა ფუნქციის შედეგს გადასცემს შემდეგ ფუნქციას.
// - გამოტოვებს არგუმენტებს, რომლებიც ფუნქციები არ არის.
// - დააბრუნებს საბოლოო შედეგს.
// - თუ არცერთი ფუნქცია არ გადაეცა, დააბრუნებს საწყის მნიშვნელობას.

function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

function increment(num) {
  return num + 1;
}

function pipeline(value, ...operations) {
  let result = value;
  for (let i = 0; i < operations.length; i++) {
    if (typeof operations[i] === "function") {
      result = operations[i](result);
    }
  }

  return result;
}

console.log(pipeline(5, double, increment));
// 11

console.log(pipeline(3, double, square));
// 36

console.log(pipeline(2, increment, double, square));
// 36

console.log(pipeline(5, double, false, increment));
// 11

console.log(pipeline(10));
// 10

console.log(pipeline(0, increment, double));
// 2
