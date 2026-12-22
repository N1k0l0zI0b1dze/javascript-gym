// შექმენი ფუნქცია createWallet(initialBalance).
// პირობები
// - საწყისი ბალანსი Default-ად იყოს 0.
// - დააბრუნოს ობიექტი სამი მეთოდით.
// - deposit(amount) — დაამატოს თანხა და დააბრუნოს განახლებული ბალანსი.
// - withdraw(amount) — გამოაკლოს თანხა და დააბრუნოს განახლებული ბალანსი.
// - არასაკმარისი თანხის შემთხვევაში დააბრუნოს "Insufficient funds".
// - getBalance() — დააბრუნოს მიმდინარე ბალანსი.
// - თითოეულ საფულეს ჰქონდეს დამოუკიდებელი მდგომარეობა.
// - ბალანსი პირდაპირ გარედან ხელმისაწვდომი არ იყოს.

function createWallet(initialBalance = 0) {
  const obj = {
    deposit: function deposit(amount) {
      initialBalance += amount;

      return initialBalance;
    },
    withdraw: function withdraw(amount) {
      if (initialBalance < amount) {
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

  return obj;
}

const walletA = createWallet(100);
const walletB = createWallet(500);

console.log(walletA.deposit(50)); // 150
console.log(walletA.withdraw(30)); // 120
console.log(walletB.withdraw(100)); // 400
console.log(walletA.withdraw(200)); // "Insufficient funds"

console.log(walletA.getBalance()); // 120
console.log(walletB.getBalance()); // 400

console.log(walletA.balance); // undefined
