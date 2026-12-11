// მოცემულია ობიექტი:
// const settings = {
//   username: "Nick",
//   theme: "light",
//   notifications: true
// };

// შექმენი ფუნქცია updateSetting, რომელიც მიიღებს სამ Argument-ს: settings, key, value.
// მოთხოვნები
// - შეცვალოს გადაცემული key-ის შესაბამისი Property.
// - თუ ასეთი Property არ არსებობს, შექმნას ახალი.
// - დააბრუნოს განახლებული ობიექტი.
// - არ შექმნას ახალი ობიექტი.

const settings = {
  username: "Nick",
  theme: "light",
  notifications: true,
};

function updateSetting(settings, key, value) {
  settings[key] = value;

  return settings;
}

console.log(updateSetting(settings, "theme", "dark"));
// { username: "Nick", theme: "dark", notifications: true }

console.log(updateSetting(settings, "notifications", false));
// { username: "Nick", theme: "dark", notifications: false }

console.log(updateSetting(settings, "language", "Georgian"));

// {
//   username: "Nick",
//   theme: "dark",
//   notifications: false,
//   language: "Georgian"
// }
