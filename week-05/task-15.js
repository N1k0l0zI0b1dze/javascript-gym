// ახლა წარმოიდგინე, გვაქვს ორი ობიექტი.
// შენი დავალებაა დაწერო ფუნქცია:
// function extend(target, source) {
//   // Your code
// }
// პირობები
// - გამოიყენე for...in.
// - გადაიტანე მხოლოდ source-ის საკუთარი Properties.
// - შეცვალე უშუალოდ target ობიექტი და დააბრუნე იგი.
// - არ გამოიყენო Spread Operator ან Object.assign().
// - არ გამოიყენო Prototype-ის დაყენება.

const nick = {
  name: "Nick",
  age: 22,
};

const stats = {
  wins: 10,
  losses: 5,
};

function extend(target, source) {
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      target[key] = source[key];
    }
  }

  return target;
}

extend(nick, stats);

console.log(nick);
