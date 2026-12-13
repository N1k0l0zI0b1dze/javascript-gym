// მოცემულია ფუნქციების ობიექტი:
// const tasks = {
//   double: function (num) {
//     return num * 2;
//   },

//   square: function (num) {
//     return num * num;
//   },

//   increment: function (num) {
//     return num + 1;
//   }
// };

// შექმენი ფუნქცია executeTask.
// მოთხოვნები
// - მიიღოს ფუნქციების ობიექტი, დავალების სახელი და რიცხვი.
// - თუ რიცხვი არ გადაეცა, გამოიყენოს 1.
// - მოძებნოს შესაბამისი ფუნქცია და გამოიძახოს მხოლოდ ერთხელ.
// - თუ შესაბამისი ფუნქცია არ არსებობს, დააბრუნოს "Unknown task".
// - საკუთარ count Property-ში აღრიცხოს მხოლოდ წარმატებით შესრულებული დავალებების რაოდენობა.
// - თავდაპირველი ობიექტი არ შეცვალოს.

const tasks = {
  double: function (num) {
    return num * 2;
  },

  square: function (num) {
    return num * num;
  },

  increment: function (num) {
    return num + 1;
  },
};

executeTask.count = 0;
function executeTask(tasks, taskName, number = 1) {
  if (typeof tasks[taskName] === "undefined") {
    return "Unknown task";
  }
  executeTask.count += 1;

  return tasks[taskName](number);
}

console.log(executeTask(tasks, "double", 5));
// 10

console.log(executeTask(tasks, "square", 4));
// 16

console.log(executeTask(tasks, "increment"));
// 2

console.log(executeTask(tasks, "double", 0));
// 0

console.log(executeTask(tasks, "subtract", 10));
// "Unknown task"

console.log(executeTask.count);
// 4
