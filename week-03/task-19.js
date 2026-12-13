// const user = {
//   name: "Nick",
//   activities: []
// };

// შექმენი ფუნქცია logActivity, რომელიც მომხმარებლის აქტივობებს აღრიცხავს.
// მოთხოვნები
// - დაამატოს გადაცემული აქტივობა მომხმარებლის activities მასივში.
// - თუ აქტივობა არ გადაეცა, გამოიყენოს "Unknown activity".
// - საკუთარ count Property-ში შეინახოს ფუნქციის გამოძახებების რაოდენობა.
// - დააბრუნოს მომხმარებლის სახელი და ბოლო დამატებული აქტივობა, ქვემოთ მოცემული ფორმატით.
// - შეცვალოს თავდაპირველი ობიექტი.

const user = {
  name: "Nick",
  activities: [],
};

logActivity.count = 0;
function logActivity(user, activity = "Unknown activity") {
  logActivity.count += 1;
  user.activities.push(activity);

  return `${user.name}: ${user.activities[user.activities.length - 1]}`;
}

console.log(logActivity(user, "Login"));
// "Nick: Login"

console.log(logActivity(user, "Purchase"));
// "Nick: Purchase"

console.log(logActivity(user));
// "Nick: Unknown activity"

console.log(user.activities);
// ["Login", "Purchase", "Unknown activity"]

console.log(logActivity.count);
// 3
