// მოცემულია მასივი, რომელიც სხვადასხვა ტიპის მნიშვნელობას შეიცავს:
// const tasks = [
//   function () {
//     return 10;
//   },
//   "Hello",
//   function () {
//     return 20;
//   },
//   false,
//   function () {
//     return 30;
//   }
// ];

// შექმენი ფუნქცია runTasks, რომელიც ამ მასივს დაამუშავებს.
// მოთხოვნები
// - გამოიძახე მხოლოდ ფუნქციის ტიპის ელემენტები.
// - თითოეული ფუნქცია მხოლოდ ერთხელ გამოიძახე.
// - მათი დაბრუნებული მნიშვნელობები შეინახე ახალ მასივში.
// - საკუთარ count Property-ში აღრიცხე შესრულებული ფუნქციების საერთო რაოდენობა, runTasks-ის ყველა გამოძახების განმავლობაში.
// - თუ მასივი არ გადაეცა, გამოიყენე ცარიელი მასივი.
// - თავდაპირველი მასივი არ შეცვალო.

const tasks = [
  function () {
    return 10;
  },
  "Hello",
  function () {
    return 20;
  },
  false,
  function () {
    return 30;
  },
];

runTasks.count = 0;
function runTasks(tasks = []) {
  const arr = [];

  for (let i = 0; i < tasks.length; i++) {
    if (typeof tasks[i] === "function") {
      arr.push(tasks[i]());
      runTasks.count += 1;
    }
  }

  return arr;
}

console.log(runTasks(tasks));
// [10, 20, 30]

console.log(runTasks.count);
// 3

console.log(runTasks([() => 50, "Nick"]));
// [50]

console.log(runTasks.count);
// 4

console.log(runTasks());
// []

console.log(runTasks.count);
// 4
