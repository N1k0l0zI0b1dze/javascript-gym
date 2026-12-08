// ამოცანა №2 — Mutation & References
// Medium
// 5–10 წუთი · Coding Challenge
// მოცემულია ობიექტი:
// const user = {
//     name: "Nick",
//     balance: 100
// };

// შექმენი ფუნქცია deposit, რომელიც მიიღებს ორ Parameter-ს:
// - user — მომხმარებლის ობიექტი.
// - amount — დასამატებელი თანხა.
// მოთხოვნები:
// - თუ თანხა დადებითია, გაზარდე მომხმარებლის balance.
// - თუ თანხა ნულოვანი ან უარყოფითია, ბალანსი არ შეცვალო.
// - დააბრუნე მომხმარებლის განახლებული ბალანსი.
// - ახალი ობიექტი არ შექმნა.
// მოსალოდნელი შედეგი:
// console.log(deposit(user, 50));  // 150
// console.log(deposit(user, 20));  // 170
// console.log(deposit(user, -30)); // 170
// console.log(deposit(user, 0));   // 170

// console.log(user.balance);      // 170

const user = {
  name: "Nick",
  balance: 100,
};

function deposit(user, amount) {
  if (amount > 0) {
    user.balance = user.balance + amount;
  }

  return user.balance;
}
console.log(deposit(user, 50));
console.log(deposit(user, 20));
console.log(deposit(user, -30));
console.log(deposit(user, 0));
