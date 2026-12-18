// მოცემულია მომხმარებლის ობიექტი:
// const user = {
//   name: "Nick",
//   age: 22,
//   settings: {
//     theme: "dark",
//     notifications: true,
//     language: "English",
//   },
// };

// შექმენი ფუნქცია updateUserSetting(user, key, value), რომელიც:
// - განაახლებს settings ობიექტში შესაბამის Property-ს.
// - თუ Property არ არსებობს, შექმნის მას.
// - დააბრუნებს განახლებულ მომხმარებლის ობიექტს.
// - არ შეცვლის თავდაპირველ user ობიექტს.
// - არ შეცვლის თავდაპირველ settings ობიექტს.
// - სწორად დაამუშავებს false, 0 და "" მნიშვნელობებს.

const user = {
  name: "Nick",
  age: 22,
  settings: {
    theme: "dark",
    notifications: true,
    language: "English",
  },
};

function updateUserSetting(user, key, value) {
  const obj = { ...user };
  obj.settings = { ...user.settings };

  obj.settings[key] = value;

  return obj;
}

const updated = updateUserSetting(user, "theme", "light");

console.log(updated);
// {
//   name: "Nick",
//   age: 22,
//   settings: {
//     theme: "light",
//     notifications: true,
//     language: "English"
//   }
// }

console.log(updateUserSetting(user, "notifications", false).settings);
// { theme: "dark", notifications: false, language: "English" }

console.log(updateUserSetting(user, "fontSize", 0).settings);
// { theme: "dark", notifications: true, language: "English", fontSize: 0 }

console.log(user.settings);
// { theme: "dark", notifications: true, language: "English" }

console.log(updated === user);
// false

console.log(updated.settings === user.settings);
// false
