// მოცემულია ობიექტი, რომელიც შეიცავს სხვადასხვა ფუნქციას:
// const commands = {
//   greet: function (name) {
//     return `Hello ${name}!`;
//   },

//   goodbye: function (name) {
//     return `Goodbye ${name}!`;
//   },

//   welcome: function (name) {
//     return `Welcome back, ${name}!`;
//   }
// };

// შექმენი ფუნქცია runCommand, რომელიც მიიღებს სამ Argument-ს: commands, commandName და username.
// მოთხოვნები
// - მოძებნოს commandName-ის შესაბამისი ფუნქცია ობიექტში.
// - გამოიძახოს ნაპოვნი ფუნქცია username არგუმენტით.
// - დააბრუნოს შესრულებული ფუნქციის შედეგი.
// - თუ შესაბამისი ფუნქცია არ არსებობს, დააბრუნოს "Unknown command".
// - თუ მომხმარებლის სახელი არ გადაეცა, გამოიყენოს "Guest".

const commands = {
  greet: function (name) {
    return `Hello ${name}!`;
  },

  goodbye: function (name) {
    return `Goodbye ${name}!`;
  },

  welcome: function (name) {
    return `Welcome back, ${name}!`;
  },
};

function runCommand(commands, commandName, username = "Guest") {
  if (commands[commandName]) {
    return commands[commandName](username);
  } else return "Unknown command";
}

console.log(runCommand(commands, "greet", "Nick"));
// "Hello Nick!"

console.log(runCommand(commands, "goodbye", "Mary"));
// "Goodbye Mary!"

console.log(runCommand(commands, "welcome"));
// "Welcome back, Guest!"

console.log(runCommand(commands, "delete", "Nick"));
// "Unknown command"
