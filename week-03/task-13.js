// მოცემულია მომხმარებლის ობიექტი:
// const user = {
//   name: "Nick",
//   age: 22,
//   password: "secret123",
//   isAdmin: false
// };

// შექმენი ფუნქცია exportUser, რომელიც მომხმარებლის მონაცემებს გადასაცემად მოამზადებს.
// მოთხოვნები
// - შექმენი ახალი ობიექტი, რომელშიც იქნება მხოლოდ name, age და isAdmin.
// - ახალ ობიექტში არ უნდა იყოს password.
// - თუ ასაკი არ არის მითითებული ან undefined-ია, გამოიყენე 18.
// - ფუნქციამ უნდა დააბრუნოს JSON String და არა JavaScript Object.
// - თავდაპირველი ობიექტი უცვლელი უნდა დარჩეს.

const user = {
  name: "Nick",
  age: 22,
  password: "secret123",
  isAdmin: false,
};

function exportUser(user) {
  const expoUser = {};
  expoUser.name = user.name;
  expoUser.age = user.age === undefined ? 18 : user.age;
  expoUser.isAdmin = user.isAdmin;

  return JSON.stringify(expoUser);
}

console.log(exportUser(user));
