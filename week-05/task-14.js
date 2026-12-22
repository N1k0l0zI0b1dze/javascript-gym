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

// შექმენი ფუნქცია createProcessor(...operations), რომელიც დააბრუნებს ახალ ფუნქციას.
// პირობები
// - მიიღოს ნებისმიერი რაოდენობის ოპერაცია.
// - დაბრუნებულმა ფუნქციამ მიიღოს რიცხვების მასივი.
// - თითოეულ რიცხვზე თანმიმდევრულად შეასრულოს ყველა გადაცემული ოპერაცია.
// - გამოტოვოს ოპერაციები, რომლებიც ფუნქციები არ არიან.
// - გამოტოვოს მასივის არარიცხვითი ელემენტები.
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

function createProcessor(...operations) {
  return function execute(arr) {
    const newArr = [];

    for (let i = 0; i < arr.length; i++) {
      if (typeof arr[i] === "number") {
        let result = arr[i];
        for (let j = 0; j < operations.length; j++) {
          if (typeof operations[j] === "function") {
            result = operations[j](result);
          }
        }

        newArr.push(result);
      }
    }

    return newArr;
  };
}

const processorA = createProcessor(double, increment);
const processorB = createProcessor(square, double);
const processorC = createProcessor(double, "invalid", square);
const processorD = createProcessor();

const numbers = [2, 3, "Hello", 4, false];

console.log(processorA(numbers));
// [5, 7, 9]

console.log(processorB(numbers));
// [8, 18, 32]

console.log(processorC(numbers));
// [16, 36, 64]

console.log(processorD(numbers));
// [2, 3, 4]

console.log(numbers);
// [2, 3, "Hello", 4, false]
