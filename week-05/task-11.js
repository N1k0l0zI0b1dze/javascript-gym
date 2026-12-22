// მოცემულია მასივი:
// const settings = [
//   { key: "theme", value: "dark" },
//   { key: "volume", value: 0 },
//   { key: "notifications", value: false },
//   { key: "username", value: "" },
//   { key: "language" },
//   { key: "country", value: null },
// ];

// შექმენი ფუნქცია normalizeSettings(settings, defaultValue).
// პირობები
// - დააბრუნოს ახალი ობიექტი.
// - თითოეული ელემენტის key გახდეს ახალი ობიექტის Property.
// - შესაბამისი value გახდეს Property-ის მნიშვნელობა.
// - თუ value არის undefined ან null, გამოიყენოს defaultValue.
// - defaultValue-ის საწყისი მნიშვნელობა იყოს "Not specified".
// - აუცილებლად შეინარჩუნოს 0, false და "".
// - თავდაპირველი მასივი უცვლელი დარჩეს.

const settings = [
  { key: "theme", value: "dark" },
  { key: "volume", value: 0 },
  { key: "notifications", value: false },
  { key: "username", value: "" },
  { key: "language" },
  { key: "country", value: null },
];

function normalizeSettings(settings, defaultValue = "Not specified") {
  const obj = {};

  for (let i = 0; i < settings.length; i++) {
    if (
      typeof settings[i].value === "undefined" ||
      settings[i].value === null
    ) {
      obj[settings[i].key] = defaultValue;
    } else {
      obj[settings[i].key] = settings[i].value;
    }
  }

  return obj;
}

console.log(normalizeSettings(settings));

// {
//   theme: "dark",
//   volume: 0,
//   notifications: false,
//   username: "",
//   language: "Not specified",
//   country: "Not specified"
// }

console.log(normalizeSettings(settings, "Unknown"));

// {
//   theme: "dark",
//   volume: 0,
//   notifications: false,
//   username: "",
//   language: "Unknown",
//   country: "Unknown"
// }

console.log(normalizeSettings([]));
// {}
