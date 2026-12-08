// ამოცანა №6 — Higher-Order Functions & Function Objects
// Medium–Hard
// რამდენიმე კონცეფციის გაერთიანება
// ახლა გავაერთიანოთ პირველი და მეხუთე ამოცანები.

// შექმენი ფუნქცია execute, რომელიც მიიღებს ნებისმიერ ფუნქციას არგუმენტად, გამოიძახებს მას და დაითვლის, რამდენჯერ შესრულდა თავად execute.

// function greet() {
//   return "Hello";
// }

// function sayBye() {
//   return "Goodbye";
// }

// console.log(execute(greet));  // Hello
// console.log(execute(sayBye)); // Goodbye
// console.log(execute(greet));  // Hello

// console.log(execute.count);  // 3

// მოთხოვნები:
// - გამოიყენე Function Object-ის საკუთარი Property რაოდენობის შესანახად.
// - არ გამოიყენო დამატებითი გლობალური ცვლადი.
// - დააბრუნე გადაცემული ფუნქციის შესრულების შედეგი.
// - execute არ უნდა იყოს დამოკიდებული კონკრეტულ Callback-ზე.
// ამოცანა აერთიანებს Function Objects-ს, First-Class Functions-ს, Mutation-ს, Function References-სა და Return Values-ს.

function greet() {
  return "Hello";
}

function sayBye() {
  return "Goodbye";
}

function execute(fun) {
  execute.count = execute.count + 1;
  return fun();
}
execute.count = 0;

console.log(execute(greet));
console.log(execute(sayBye));
console.log(execute.count);
