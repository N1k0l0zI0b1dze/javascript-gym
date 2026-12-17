// მოცემულია მომხმარებლის პარამეტრების მასივი:
// const preferences = [
//   { key: "theme", value: "dark" },
//   { key: "notifications", value: false },
//   { key: "volume", value: 0 },
//   { key: "language" },
//   { key: "username", value: "" }
// ];

// შექმენი ფუნქცია buildPreferences, რომელიც ამ მასივიდან შექმნის პარამეტრების ობიექტს.
// მოთხოვნები
// - თითოეული ელემენტის key გამოიყენე ახალი ობიექტის Property-ის სახელად.
// - შესაბამისი value გამოიყენე Property-ის მნიშვნელობად.
// - თუ value არ არსებობს ან undefined-ია, გამოიყენე "Not specified".
// - false, 0 და ცარიელი String უცვლელად შეინარჩუნე.
// - თუ მასივი არ გადაეცა, დააბრუნე ცარიელი ობიექტი.
// - თავდაპირველი მასივი არ შეცვალო.

const preferences = [
  { key: "theme", value: "dark" },
  { key: "notifications", value: false },
  { key: "volume", value: 0 },
  { key: "language" },
  { key: "username", value: "" },
];

function buildPreferences(preferences = []) {
  const obj = {};

  for (let i = 0; i < preferences.length; i++) {
    if (typeof preferences[i].value === "undefined") {
      obj[preferences[i].key] = "Not specified";
    } else {
      obj[preferences[i].key] = preferences[i].value;
    }
  }

  return obj;
}

console.log(buildPreferences(preferences));
// {
//   theme: "dark",
//   notifications: false,
//   volume: 0,
//   language: "Not specified",
//   username: ""
// }

console.log(buildPreferences());
// {}

console.log(buildPreferences([]));
// {}

console.log(
  buildPreferences([{ key: "fontSize", value: 16 }, { key: "city" }]),
);
// { fontSize: 16, city: "Not specified" }
