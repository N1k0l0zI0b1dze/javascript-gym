// მოცემულია მომხმარებლის ობიექტი:
// const user = {
//   name: "Nick",
//   age: 22,
//   password: "secret123",
//   isAdmin: false,
//   city: "Tbilisi"
// };

// შექმენი ფუნქცია exportProfile, რომელიც მომხმარებლის მხოლოდ შერჩეულ ინფორმაციას დააბრუნებს.
// მოთხოვნები
// - პირველი არგუმენტი იყოს მომხმარებლის ობიექტი.
// - დანარჩენი არგუმენტები იყოს იმ Properties-ის სახელები, რომელთა გამოტანაც გვინდა.
// - შექმენი ახალი ობიექტი მხოლოდ მოთხოვნილი და არსებული Properties-ით.
// - არარსებული Properties გამოტოვე.
// - საბოლოო შედეგი დააბრუნე JSON String-ის სახით.
// - თავდაპირველი ობიექტი არ შეცვალო.

const user = {
  name: "Nick",
  age: 22,
  password: "secret123",
  isAdmin: false,
  city: "Tbilisi",
};

function exportProfile(user, ...args) {
  const userInfo = {};
  for (let i = 0; i < args.length; i++) {
    if (typeof user[args[i]] !== "undefined") {
      userInfo[args[i]] = user[args[i]];
    }
  }

  return JSON.stringify(userInfo);
}

console.log(exportProfile(user, "name", "age"));
// '{"name":"Nick","age":22}'

console.log(exportProfile(user, "name", "isAdmin"));
// '{"name":"Nick","isAdmin":false}'

console.log(exportProfile(user, "city", "country"));
// '{"city":"Tbilisi"}'

console.log(exportProfile(user));
// '{}'
