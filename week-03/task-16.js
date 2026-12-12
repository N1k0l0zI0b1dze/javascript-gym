// Challenge — Notification System
// მოცემულია ორი ფუნქცია:
// function email(message) {
//   return `Email: ${message}`;
// }

// function sms(message) {
//   return `SMS: ${message}`;
// }

// შექმენი ფუნქცია notify, რომელიც მიიღებს შეტყობინებასა და მისი დამუშავების ფუნქციას.

// მოთხოვნები:
// - თუ შეტყობინება არ გადაეცა, გამოიყენე "No message".
// - თუ ფუნქცია გადაეცა, გამოიძახე ის შეტყობინებით და დააბრუნე შედეგი.
// - თუ ფუნქცია არ გადაეცა, დააბრუნე თავად შეტყობინება.
// - საკუთარ count Property-ში შეინახე notify-ის გამოძახებების რაოდენობა.
// - გადაცემული ფუნქცია მხოლოდ ერთხელ გამოიძახე.

function email(message) {
  return `Email: ${message}`;
}

function sms(message) {
  return `SMS: ${message}`;
}

notify.count = 0;
function notify(message = "No message.", method) {
  notify.count += 1;
  if (message && method) {
    return method(message);
  } else if (!method) {
    return message;
  }
}

console.log(notify("Hello", email));
// "Email: Hello"

console.log(notify("Welcome", sms));
// "SMS: Welcome"

console.log(notify("Good morning"));
// "Good morning"

console.log(notify());
// "No message"

console.log(notify.count);
// 4
