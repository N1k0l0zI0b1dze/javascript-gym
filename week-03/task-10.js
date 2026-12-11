// შექმენი ფუნქცია greet, რომელიც მიიღებს მომხმარებლის სახელსა და დაყოვნების დროს მილიწამებში.

// მოთხოვნები:
// - ფუნქციის გამოძახებისთანავე დაიბეჭდოს "Preparing greeting...".
// - მითითებული დროის გასვლის შემდეგ დაიბეჭდოს მისალმება.
// - თუ სახელი არ გადაეცა, გამოიყენე "Guest".
// - თუ დრო არ გადაეცა, გამოიყენე 1000 მილიწამი.
// - ფუნქციამ დაუყოვნებლივ უნდა დააბრუნოს "Scheduled".
// Test Case №1
// console.log(greet("Nick", 2000));

// მოსალოდნელი შედეგი:
// Preparing greeting...
// Scheduled
// Hello Nick!

// ბოლო ხაზი ორი წამის შემდეგ უნდა გამოჩნდეს.

function greet(name = "Guest", delayTime = 1000) {
  console.log("Preparing greeting...");
  setTimeout(() => console.log(`Hello ${name}!`), delayTime);

  return "Scheduled";
}

console.log(greet());
//console.log(greet("Nick", 2000));
