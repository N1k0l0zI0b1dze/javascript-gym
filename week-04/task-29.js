// მოცემულია ფუნქციები:
// function sendEmail(message) {
//   return `Email: ${message}`;
// }

// function sendSMS(message) {
//   return `SMS: ${message}`;
// }

// function sendPush(message) {
//   return `Push: ${message}`;
// }

// შექმენი ფუნქცია dispatchEvent(message, ...handlers), რომელიც:
// - მიიღებს შეტყობინებას და ნებისმიერი რაოდენობის Handler ფუნქციას.
// - გამოიძახებს თითოეულ ვალიდურ ფუნქციას და გადასცემს შეტყობინებას.
// - გამოტოვებს იმ არგუმენტებს, რომლებიც ფუნქციები არ არის.
// - დააბრუნებს მიღებული შედეგების მასივს.
// - dispatchEvent.count-ში შეინახავს წარმატებით გამოძახებული Handler-ების საერთო რაოდენობას.
// - თუ შეტყობინება არ გადაეცა, გამოიყენებს "No message"-ს.

function sendEmail(message) {
  return `Email: ${message}`;
}

function sendSMS(message) {
  return `SMS: ${message}`;
}

function sendPush(message) {
  return `Push: ${message}`;
}

dispatchEvent.count = 0;
function dispatchEvent(message = "No message", ...handlers) {
  if (!message) {
    return "No message";
  }
  const arr = [];

  for (let i = 0; i < handlers.length; i++) {
    if (typeof handlers[i] === "function") {
      arr.push(handlers[i](message));
      dispatchEvent.count += 1;
    }
  }

  return arr;
}

console.log(dispatchEvent("Welcome", sendEmail, sendSMS));
// ["Email: Welcome", "SMS: Welcome"]

console.log(dispatchEvent.count);
// 2

console.log(dispatchEvent("New update", false, sendPush, 100));
// ["Push: New update"]

console.log(dispatchEvent.count);
// 3

console.log(dispatchEvent(undefined, sendEmail));
// ["Email: No message"]

console.log(dispatchEvent.count);
// 4

console.log(dispatchEvent("Hello"));
// []

console.log(dispatchEvent.count);
// 4
