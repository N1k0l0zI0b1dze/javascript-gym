// მოცემულია აპლიკაციის პარამეტრები:
// const settings = {
//   theme: "dark",
//   language: "English",
//   notifications: false,
//   fontSize: 16
// };

// შექმენი ფუნქცია createConfig, რომელიც ამ პარამეტრების შერჩეულ ნაწილს დააბრუნებს.
// მოთხოვნები
// - მიიღოს settings ობიექტი და ნებისმიერი რაოდენობის Property-ის სახელი.
// - შექმნას ახალი ობიექტი მხოლოდ მოთხოვნილი და არსებული Properties-ით.
// - არარსებული Properties გამოტოვოს.
// - false და 0 მნიშვნელობები არ გამოტოვოს.
// - შედეგი დააბრუნოს JSON String-ის სახით.
// - თავდაპირველი ობიექტი არ შეცვალოს.

const settings = {
  theme: "dark",
  language: "English",
  notifications: false,
  fontSize: 16,
};

function createConfig(settings, ...args) {
  const obj = {};

  for (let i = 0; i < args.length; i++) {
    if (typeof settings[args[i]] !== "undefined") {
      obj[args[i]] = settings[args[i]];
    }
  }

  return JSON.stringify(obj);
}

console.log(createConfig(settings, "theme", "language"));
('{"theme":"dark","language":"English"}');

console.log(createConfig(settings, "notifications"));
// '{"notifications":false}'

console.log(createConfig(settings, "fontSize", "volume"));
// '{"fontSize":16}'

console.log(createConfig(settings));
// '{}'
