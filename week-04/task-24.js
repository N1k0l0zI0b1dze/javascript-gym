// მოცემულია ტრანზაქციების მასივი:
// const transactions = [
//   { type: "income", amount: 1000 },
//   { type: "expense", amount: 200 },
//   { type: "income", amount: 500 },
//   { type: "expense", amount: 100 },
//   { type: "expense", amount: 50 },
// ];

// შექმენი ფუნქცია processTransactions(transactions, operation), რომელიც:
// - გამოთვლის მთლიან შემოსავალს (income).
// - გამოთვლის მთლიან ხარჯს (expense).
// - გამოთვლის ბალანსს (balance).
// - თუ operation ფუნქცია გადაეცა, გადასცემს მას გამოთვლილ ბალანსს და მიღებულ შედეგს შეინახავს balance-ში.
// - თუ operation არ გადაეცა, ბალანსს უცვლელად დატოვებს.
// - დააბრუნებს ახალ ობიექტს.
// - არ შეცვლის თავდაპირველ მასივს.

const transactions = [
  { type: "income", amount: 1000 },
  { type: "expense", amount: 200 },
  { type: "income", amount: 500 },
  { type: "expense", amount: 100 },
  { type: "expense", amount: 50 },
];

function processTransactions(transactions, operation) {
  const obj = {
    income: 0,
    expense: 0,
    balance: 0,
  };

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type === "income") obj.income += transactions[i].amount;

    if (transactions[i].type === "expense")
      obj.expense += transactions[i].amount;
  }

  obj.balance = obj.income - obj.expense;

  if (typeof operation === "function") {
    obj.balance = operation(obj.balance);
  }

  return obj;
}

console.log(processTransactions(transactions));

// { income: 1500, expense: 350, balance: 1150 }

function convertToDollars(amount) {
  return amount / 2.5;
}

console.log(processTransactions(transactions, convertToDollars));

// { income: 1500, expense: 350, balance: 460 }

function addBonus(amount) {
  return amount + 100;
}

console.log(processTransactions(transactions, addBonus));

// { income: 1500, expense: 350, balance: 1250 }

console.log(processTransactions([]));

// { income: 0, expense: 0, balance: 0 }
