// მოცემულია ფუნქციები:
// function add(a, b) {
//   return a + b;
// }

// function multiply(a, b, c) {
//   return a * b * c;
// }

// function greet(name) {
//   return `Hello, ${name}!`;
// }

// შექმენი Function Factory — createExecutor(operation), რომელიც დააბრუნებს ობიექტს სამი მეთოდით:
// - run(...args) — გამოიძახებს თავდაპირველად გადაცემულ ფუნქციას შესაბამისი არგუმენტებით, შეინახავს შედეგს ისტორიაში და დააბრუნებს მას.
// - getHistory() — დააბრუნებს შედეგების ისტორიის დამოუკიდებელ მასივს.
// - getCount() — დააბრუნებს წარმატებული გამოძახებების რაოდენობას.
// დამატებითი მოთხოვნები
// - თითოეულ Executor-ს დამოუკიდებელი ისტორია უნდა ჰქონდეს.
// - ისტორია გარედან პირდაპირ ხელმისაწვდომი არ უნდა იყოს.
// - თუ operation ფუნქცია არ არის, run()-მა უნდა დააბრუნოს "Invalid operation" და ისტორია არ შეცვალოს.
// - არ გამოიყენო გლობალური ცვლადები ან Function Properties.
// - ყოველი run() გამოძახებისას operation მხოლოდ ერთხელ უნდა გამოიძახო.

function add(a, b) {
  return a + b;
}

function multiply(a, b, c) {
  return a * b * c;
}

function greet(name) {
  return `Hello, ${name}!`;
}

function createExecutor(operation) {
  const history = [];
  const obj = {
    run: function run(...args) {
      if (typeof operation === "function") {
        let result = operation(...args);
        history.push(result);
        return result;
      } else return "Invalid operation";
    },
    getHistory: function getHistory() {
      const historyCopy = [...history];
      return historyCopy;
    },
    getCount: function getCount() {
      return history.length;
    },
  };

  return obj;
}

const calculator = createExecutor(add);
const multiplier = createExecutor(multiply);
const greeter = createExecutor(greet);
const invalid = createExecutor("Hello");

console.log(calculator.run(10, 20));
// 30

console.log(calculator.run(5, 5));
// 10

console.log(multiplier.run(2, 3, 4));
// 24

console.log(greeter.run("Nick"));
// "Hello, Nick!"

console.log(calculator.run(0, 0));
// 0

console.log(calculator.getHistory());
// [30, 10, 0]

console.log(calculator.getCount());
// 3

console.log(multiplier.getHistory());
// [24]

console.log(invalid.run(10, 20));
// "Invalid operation"

console.log(invalid.getCount());
// 0

console.log(invalid.getHistory());
// []

const history = calculator.getHistory();

history.push(999);

console.log(calculator.getHistory());
// [30, 10, 0]

console.log(calculator.history);
// undefined
