function execute(...args) {
  console.log(args);

  if (typeof args === "object") {
    return true;
  }
}

console.log(execute(10, 20));
// 30
