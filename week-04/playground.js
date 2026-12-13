const user = {
  name: "Nick",
  age: 22,
  password: "secret123",
  isAdmin: false,
  city: "Tbilisi",
};

function exportProfile(user) {
  const userJson = JSON.stringify({ ...user });

  return userJson;
}

console.log(exportProfile(user));
console.log(user);
// console.log(exportProfile(user, "name", "age"));
