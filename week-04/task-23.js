// სირთულე: Foundation

// შექმენი ფუნქცია createAccount(initialBalance), რომელიც დააბრუნებს ობიექტს სამი მეთოდით:
// - deposit(amount) — დაამატებს თანხას ბალანსზე და დააბრუნებს განახლებულ ბალანსს.
// - withdraw(amount) — გამოაკლებს თანხას და დააბრუნებს განახლებულ ბალანსს. თუ თანხა არასაკმარისია, დააბრუნებს "Insufficient funds".
// - getBalance() — დააბრუნებს მიმდინარე ბალანსს.
// დამატებითი მოთხოვნები:
// - საწყისი ბალანსის Default Value უნდა იყოს 0.
// - თითოეულ ანგარიშს დამოუკიდებელი ბალანსი უნდა ჰქონდეს.
// - ბალანსი არ უნდა იყოს დაბრუნებული ობიექტის Property.
// - არ გამოიყენო გლობალური ცვლადები.

function createAccount(initialBalance = 0) {
  return {
    deposit: function deposit(amount) {
      initialBalance += amount;
      return initialBalance;
    },
    withdraw: function withdraw(amount) {
      if (amount > initialBalance) {
        return "Insufficient funds";
      } else {
        initialBalance -= amount;
        return initialBalance;
      }
    },
    getBalance: function getBalance() {
      return initialBalance;
    },
  };
}

const accountA = createAccount(100);
const accountB = createAccount(500);
const accountC = createAccount();

console.log(accountA.deposit(50));
// 150

console.log(accountB.withdraw(200));
// 300

console.log(accountA.withdraw(30));
// 120

console.log(accountA.withdraw(200));
// "Insufficient funds"

console.log(accountA.getBalance());
// 120

console.log(accountB.getBalance());
// 300

console.log(accountC.getBalance());
// 0

console.log(accountA.balance);
// undefined
