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
  onSuccess();
}

function welcome() {
  return "hi";
}

console.log(checkAccess(user1, welcome));
