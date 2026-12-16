// მოცემულია შეტყობინებების დამუშავების ფუნქციების ობიექტი:
// const handlers = {
//   email: function (message) {
//     return `Email: ${message}`;
//   },

//   sms: function (message) {
//     return `SMS: ${message}`;
//   }
// };

// ასევე გვაქვს შეტყობინებების მასივი:
// const notifications = [
//   { type: "email", message: "Welcome" },
//   { type: "sms", message: "Hello" },
//   { type: "push", message: "New update" },
//   { type: "email" }
// ];

// შექმენი ფუნქცია dispatchNotifications.
// მოთხოვნები
// - მიიღოს notifications მასივი და handlers ობიექტი.
// - თითოეული შეტყობინებისთვის მოძებნოს შესაბამისი დამუშავების ფუნქცია.
// - თუ შესაბამისი ფუნქცია არ არსებობს, შეტყობინება გამოტოვოს.
// - თუ message არ არსებობს ან undefined-ია, გამოიყენოს "No message".
// - თითოეული შესაბამისი ფუნქცია გამოიძახოს მხოლოდ ერთხელ.
// - დაბრუნებული მნიშვნელობები შეინახოს ახალ მასივში.
// - საკუთარ count Property-ში აღრიცხოს წარმატებით დამუშავებული შეტყობინებების საერთო რაოდენობა ყველა გამოძახების განმავლობაში.
// - თავდაპირველი მონაცემები არ შეცვალოს.

const handlers = {
  email: function (message) {
    return `Email: ${message}`;
  },

  sms: function (message) {
    return `SMS: ${message}`;
  },
};

const notifications = [
  { type: "email", message: "Welcome" },
  { type: "sms", message: "Hello" },
  { type: "push", message: "New update" },
  { type: "email" },
];

dispatchNotifications.count = 0;
function dispatchNotifications(notifications, handlers) {
  const arr = [];

  for (let i = 0; i < notifications.length; i++) {
    const message =
      notifications[i].message === undefined
        ? "No message"
        : notifications[i].message;
    if (typeof handlers[notifications[i].type] !== "undefined") {
      arr.push(handlers[notifications[i].type](message));
      dispatchNotifications.count += 1;
    }
  }

  return arr;
}

console.log(dispatchNotifications(notifications, handlers));
// ["Email: Welcome", "SMS: Hello", "Email: No message"]

console.log(dispatchNotifications.count);
// 3

console.log(dispatchNotifications([], handlers));
// []

console.log(
  dispatchNotifications([{ type: "sms", message: "Goodbye" }], handlers),
);
// ["SMS: Goodbye"]

console.log(dispatchNotifications.count);
// 4
