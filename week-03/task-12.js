// მოცემულია სამი მომხმარებელი:
// const user1 = {
//   name: "Nick",
//   age: 22,
//   isBlocked: false
// };

// const user2 = {
//   name: "David",
//   age: 16,
//   isBlocked: false
// };

// const user3 = {
//   name: "Mary",
//   age: 25,
//   isBlocked: true
// };

// შექმენი ფუნქცია checkAccess, რომელიც მიიღებს მომხმარებლის ობიექტსა და ფუნქციას სახელად onSuccess.
// მოთხოვნები
// - თუ მომხმარებელი 18 წლის ან უფროსია და არ არის დაბლოკილი, გამოიძახე გადაცემული onSuccess ფუნქცია მომხმარებლის სახელით და დააბრუნე მისი შედეგი.
// - სხვა შემთხვევაში დააბრუნე "Access denied".
// - თავდაპირველი ობიექტი არ შეცვალო.

const user1 = {
  name: "Nick",
  age: 22,
  isBlocked: false,
};

const user2 = {
  name: "David",
  age: 16,
  isBlocked: false,
};

const user3 = {
  name: "Mary",
  age: 25,
  isBlocked: true,
};

function checkAccess(user, onSuccess) {
  if (user.age >= 18 && user.isBlocked === false) return onSuccess(user.name);
  else return "Access denied";
}

function welcome(name) {
  return `Welcome, ${name}!`;
}

console.log(checkAccess(user1, welcome));
// "Welcome, Nick!"

console.log(checkAccess(user2, welcome));
// "Access denied"

console.log(checkAccess(user3, welcome));
// "Access denied"
