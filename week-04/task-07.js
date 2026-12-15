// მოცემულია ორი ფუნქცია:
// function capitalize(message) {
//   return message.toUpperCase();
// }

// function addExclamation(message) {
//   return message + "!";
// }

// შექმენი ფუნქცია processMessages, რომელიც მიიღებს შეტყობინებების მასივსა და დამუშავების ფუნქციას.
// მოთხოვნები
// - გაითვალისწინე მხოლოდ String ტიპის ელემენტები.
// - თითოეული ვალიდური შეტყობინება დაამუშავე გადაცემული ფუნქციით.
// - თუ დამუშავების ფუნქცია არ გადაეცა, შეტყობინებები უცვლელი დატოვე.
// - შედეგები შეინახე ახალ მასივში და დააბრუნე.
// - თავდაპირველი მასივი არ შეცვალო.
// - თითოეულ ვალიდურ ელემენტზე დამუშავების ფუნქცია მხოლოდ ერთხელ გამოიძახე.
// - არ გამოიყენო .map() ან .filter().

function capitalize(message) {
  return message.toUpperCase();
}

function addExclamation(message) {
  return message + "!";
}

const messages = ["hello", 25, "world", false];

function processMessages(messages, method) {
  const processed = [];
  for (let i = 0; i < messages.length; i++) {
    if (typeof messages[i] === "string") {
      if (typeof method !== "undefined") {
        processed.push(method(messages[i]));
      } else processed.push(messages[i]);
    }
  }

  return processed;
}

console.log(processMessages(messages, capitalize));
// ["HELLO", "WORLD"]

console.log(processMessages(messages, addExclamation));
// ["hello!", "world!"]

console.log(processMessages(messages));
// ["hello", "world"]

console.log(processMessages([], capitalize));
// []

console.log(messages);
// ["hello", 25, "world", false]
