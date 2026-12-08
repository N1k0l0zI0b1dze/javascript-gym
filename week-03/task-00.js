// ამოცანა №1 — Function Objects
// Easy
// 5 წუთი · Coding Challenge
// პირობა:

// შექმენი ფუნქცია counter, რომელიც ყოველი გამოძახებისას საკუთარ count Property-ს ერთით გაზრდის და განახლებულ მნიშვნელობას დააბრუნებს.

// საწყისი მნიშვნელობა უნდა იყოს 0.

// მოსალოდნელი შედეგი:
// console.log(counter()); // 1
// console.log(counter()); // 2
// console.log(counter()); // 3

// console.log(counter.count); // 3

function counter() {
  counter.count++;

  return counter.count;
}

counter.count = 0;

console.log(counter());
console.log(counter());
console.log(counter());
