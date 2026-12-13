// მოცემულია საბანკო ანგარიშის ობიექტი:
// const account = {
//   owner: "Nick",
//   balance: 500,

//   deposit: function (amount) {
//     // Your code here
//   },

//   withdraw: function (amount) {
//     // Your code here
//   }
// };

// მოთხოვნები
// - deposit — გაზარდოს ანგარიშის ბალანსი და დააბრუნოს განახლებული ბალანსი.
// - თუ deposit-ს თანხა არ გადაეცა, გამოიყენოს 100.
// - withdraw — გამოაკლოს თანხა ბალანსს და დააბრუნოს დარჩენილი ბალანსი.
// - თუ გასატანი თანხა ბალანსზე მეტია, დააბრუნოს "Insufficient funds" და ბალანსი არ შეცვალოს.
// - მეთოდების შიგნით პირდაპირ არ გამოიყენო ობიექტის სახელი account.

const account = {
  owner: "Nick",
  balance: 500,

  deposit: function (amount = 100) {
    this.balance += amount;

    return this.balance;
  },

  withdraw: function (amount) {
    if (amount > this.balance) {
      return "Insufficient funds";
    } else {
      this.balance -= amount;
      return this.balance;
    }
  },
};

console.log(account.deposit(200));
// 700

console.log(account.deposit());
// 800

console.log(account.withdraw(300));
// 500

console.log(account.withdraw(600));
// "Insufficient funds"

console.log(account.balance);
// 500
