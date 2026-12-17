// შექმენი ფუნქცია createCounter(start, step), რომელიც დააბრუნებს ახალ ფუნქციას.

// მოთხოვნები:
// - start — საწყისი მნიშვნელობა (Default: 0).
// - step — რამდენით უნდა გაიზარდოს მნიშვნელობა ყოველი გამოძახებისას (Default: 1).
// - დაბრუნებულმა ფუნქციამ ყოველი გამოძახებისას უნდა გაზარდოს მიმდინარე მნიშვნელობა და დააბრუნოს ახალი შედეგი.
// - თითოეულ შექმნილ Counter-ს უნდა ჰქონდეს დამოუკიდებელი მდგომარეობა (State).
// - არ გამოიყენო გლობალური ცვლადები ან Function Properties მდგომარეობის შესანახად.
// მოსალოდნელი შედეგები

function createCounter(start = 0, step = 1) {
  return function counter() {
    start += step;

    return start;
  };
}

const counterA = createCounter(10, 5);
const counterB = createCounter(100, 10);
const counterC = createCounter();

console.log(counterA()); // 15
console.log(counterA()); // 20

console.log(counterB()); // 110

console.log(counterA()); // 25
console.log(counterB()); // 120

console.log(counterC()); // 1
console.log(counterC()); // 2

console.log(counterA()); // 30

console.log(typeof counterA); // "function"
