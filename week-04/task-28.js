// მოცემულია მომხმარებლების მასივი:
// const users = [
//   { name: "Nick", role: "admin" },
//   { name: "Anna", role: "user" },
//   { name: "David", role: "admin" },
//   { name: "Mary", role: "moderator" },
//   { name: "John", role: "user" },
// ];

// შექმენი ფუნქცია groupUsers(users), რომელიც:
// - დააჯგუფებს მომხმარებლების სახელებს მათი როლების მიხედვით.
// - თითოეული როლისთვის შექმნის შესაბამის Property-ს.
// - გაითვალისწინებს ნებისმიერ ახალ როლს.
// - არ შეცვლის თავდაპირველ მასივს.
// - დააბრუნებს ახალ ობიექტს.

const users = [
  { name: "Nick", role: "admin" },
  { name: "Anna", role: "user" },
  { name: "David", role: "admin" },
  { name: "Mary", role: "moderator" },
  { name: "John", role: "user" },
];

function groupUsers(users) {
  const obj = {};

  for (let i = 0; i < users.length; i++) {
    if (typeof obj[users[i].role] === "undefined") {
      obj[users[i].role] = [];
    }
    obj[users[i].role].push(users[i].name);
  }

  return obj;
}

console.log(groupUsers(users));

// {
//   admin: ["Nick", "David"],
//   user: ["Anna", "John"],
//   moderator: ["Mary"]
// }

console.log(groupUsers([]));
// {}

console.log(
  groupUsers([
    { name: "Alex", role: "editor" },
    { name: "Kate", role: "editor" },
  ]),
);

// { editor: ["Alex", "Kate"] }
