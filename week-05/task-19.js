// დაწერე ფუნქცია:
// function createTrainingCounter(initialCount = 0) {

// }

// ფუნქციამ უნდა დააბრუნოს ობიექტი სამი მეთოდით.
// - add(amount = 1) — ზრდის ვარჯიშების რაოდენობას და აბრუნებს განახლებულ მნიშვნელობას.
// - remove(amount = 1) — ამცირებს რაოდენობას. თუ რაოდენობა არასაკმარისია, აბრუნებს "Insufficient sessions"-ს და მნიშვნელობას უცვლელად ტოვებს.
// - getCount() — აბრუნებს მიმდინარე რაოდენობას.
// პირობები
// - რაოდენობა უნდა იყოს Private.
// - თითოეულ Counter-ს უნდა ჰქონდეს დამოუკიდებელი მდგომარეობა (State).
// - არ გამოიყენო Global Variable.

function createTrainingCounter(initialCount = 0) {
  const obj = {
    add: function add(amount = 1) {
      initialCount += amount;

      return initialCount;
    },
    remove: function remove(amount = 1) {
      if (initialCount - amount < 0) {
        return "Insufficient sessions";
      } else {
        initialCount -= amount;

        return initialCount;
      }
    },
    getCount: function getCount() {
      return initialCount;
    },
  };

  return obj;
}

const nick = createTrainingCounter(5);
const giorgi = createTrainingCounter();

console.log(nick.add()); // 6
console.log(nick.add(4)); // 10
console.log(nick.remove(3)); // 7
console.log(nick.remove(10)); // "Insufficient sessions"
console.log(nick.getCount()); // 7

console.log(giorgi.add()); // 1
console.log(giorgi.getCount()); // 1
console.log(nick.getCount()); // 7
