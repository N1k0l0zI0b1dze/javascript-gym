// ამოცანა №3 — Immutability & Object References
// Medium
// 5–10 წუთი · Coding Challenge
// ახლა წინა ამოცანის საპირისპირო დავალებას მოგცემ.

// მოცემულია:
// const user = {
//     name: "Nick",
//     balance: 100
// };

// შექმენი ფუნქცია deposit, რომელიც მიიღებს user-სა და amount-ს.

// მოთხოვნები:
// - თავდაპირველი ობიექტი არ უნდა შეიცვალოს.
// - ფუნქციამ უნდა შექმნას და დააბრუნოს ახალი ობიექტი.
// - ახალ ობიექტში დადებითი თანხის შემთხვევაში ბალანსი უნდა გაიზარდოს.
// - ნულოვანი ან უარყოფითი თანხის შემთხვევაში ბალანსი უცვლელი უნდა დარჩეს.
// - მომხმარებლის სახელი უნდა შენარჩუნდეს.
// მოსალოდნელი შედეგი
// const updatedUser = deposit(user, 50);

// console.log(user);
//* { name: "Nick", balance: 100 }

// console.log(updatedUser);
//*  { name: "Nick", balance: 150 }

// console.log(user === updatedUser);
//  false

const user = {
  name: "Nick",
  balance: 100,
};

const updatedUser = deposit(user, 50);

function deposit(user, amount) {
  const updatedUser = {};
  updatedUser.name = user.name;
  updatedUser.balance = user.balance;
  if (amount > 0) {
    updatedUser.balance = updatedUser.balance + amount;
  }

  return updatedUser;
}

console.log(user);
console.log(updatedUser);
console.log(user === updatedUser);
