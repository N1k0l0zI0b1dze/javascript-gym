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

executeTask.successfullyExectuted = 0;
function executeTask(tasks, task) {
  if (typeof tasks[task] === "undefined") {
    return -1;
  }
  return typeof tasks[task];
}

console.log(executeTask(tasks, "double"));
console.log(executeTask(tasks, "minus"));
