# JavaScript: Understanding the Weird Parts

## Section 4 — Lectures 35–37: Functions & References

## 35. Functions are Objects

**First-Class Functions** — ფუნქციების ჩვეულებრივ მნიშვნელობებად გამოყენების შესაძლებლობა. ფუნქცია შეიძლება შევინახოთ ცვლადში, გადავცეთ არგუმენტად, დავაბრუნოთ სხვა ფუნქციიდან ან შევქმნათ საჭიროების მომენტში.

**Function Object** — განსაკუთრებული ობიექტი, რომელსაც გამოძახების (Call) შესაძლებლობა აქვს. მას შეიძლება ჰქონდეს საკუთარი Properties და Methods.

```js
function greet() {
  console.log("Hello");
}

greet.language = "English"; // ახალი Property
greet.language = "Spanish"; // არსებული Property-ის ცვლილება
greet.translate = function () {
  console.log("Hola");
};

console.log(greet.language); // Spanish
greet(); // Hello
greet.translate(); // Hola
```

| Expression       | მნიშვნელობა              |
| ---------------- | ------------------------ |
| `greet`          | ფუნქციის ობიექტზე წვდომა |
| `greet()`        | ფუნქციის გამოძახება      |
| `greet.name`     | ფუნქციის სახელი          |
| `greet.language` | დამატებული Property      |
| `typeof greet`   | `"function"`             |

**ტექნიკური დაზუსტება:** ლექტორის მიერ აღწერილი Code Property მენტალური მოდელია. ფუნქციის შესასრულებელი კოდი არ არის ჩვეულებრივი საჯარო `code` Property. `greet.code` ამ მაგალითში `undefined`-ია. ფუნქციის გამოძახება ქმნის შესაბამის Execution Context-ს.

### Reference vs Invocation

```js
function greet() {
  return "Hello";
}
const a = greet;
const b = greet();
console.log(typeof a); // function
console.log(typeof b); // string
```

## 36. Function Statements and Function Expressions

**Expression** — კოდის ერთეული, რომელიც მნიშვნელობად ფასდება. მაგალითად `1 + 2`, `x = 3`, `x === 3`.

**Statement** — ინსტრუქცია, რომელიც მოქმედებას აღწერს. მაგალითად `if` statement არ გამოიყენება პირდაპირ assignment-ის მარჯვენა მხარეს როგორც expression.

### Function Declaration

```js
greet(); // Hi
function greet() {
  console.log("Hi");
}
```

Creation Phase-ში ფუნქციის binding უკვე ფუნქციის ობიექტით არის ინიციალიზებული. ამიტომ გამოძახება ტექსტურ დეკლარაციამდეც შესაძლებელია.

### Function Expression

```js
var greet = function () {
  console.log("Hi");
};
greet(); // Hi
```

Function Expression-ის შეფასებისას იქმნება Function Object. `var` binding თავდაპირველად `undefined`-ია; ფუნქციის მნიშვნელობას ის assignment-ის შესრულებისას იღებს.

```js
greet(); // TypeError
var greet = function () {};
```

| ფორმა                         | დეკლარაციამდე გამოძახება | მიზეზი                           |
| ----------------------------- | ------------------------ | -------------------------------- |
| `function greet() {}`         | მუშაობს                  | binding ფუნქციით ინიციალიზებულია |
| `var greet = function() {}`   | TypeError                | `undefined` არ არის callable     |
| `let greet = function() {}`   | ReferenceError           | TDZ                              |
| `const greet = function() {}` | ReferenceError           | TDZ                              |

**თანამედროვე დაზუსტება:** ანონიმურ Function Expression-ს შესაძლოა სახელი ავტომატურად მიენიჭოს (Name Inference).

```js
const greet = function () {};
console.log(greet.name); // greet
```

### Functions as Arguments

```js
function run(callback) {
  callback();
}
run(function () {
  console.log("Hello");
});
```

აქ ფუნქცია On the fly იქმნება, გადაეცემა `run`-ს და შემდეგ გამოიძახება `callback()`-ით.

## 37. By Value vs By Reference

### Primitive Values

```js
let a = 3;
let b = a;
a = 5;
console.log(a, b); // 5 3
```

კოპირდება მნიშვნელობა; ცვლადები დამოუკიდებელია. Primitive Values immutable-ია — ცვლადის reassignment თვითონ primitive მნიშვნელობას არ ცვლის.

### Objects, Arrays and Functions

```js
let a = { greeting: "Hi" };
let b = a;
b.greeting = "Hello";
console.log(a.greeting); // Hello
console.log(a === b); // true
```

კოპირდება ობიექტზე მითითება (Reference), არა თვითონ ობიექტი.

```text
a ──┐
    ├──> { greeting: "Hello" }
b ──┘
```

### Mutation vs Reassignment

```js
let a = { x: 10 };
let b = a;
a.x = 20; // Mutation
a = { x: 30 }; // Reassignment; ახალი ობიექტი
console.log(a.x, b.x); // 30 20
console.log(a === b); // false
```

Mutation ცვლის არსებულ ობიექტს. Reassignment ცვლადს ახალ მნიშვნელობას ანიჭებს და სხვა ცვლადის binding-ს არ ცვლის.

### Function Parameters

```js
const a = { x: 10 };
function change(obj) {
  obj.x = 20;
  obj = { x: 30 };
}
change(a);
console.log(a.x); // 20
```

პირველი მოქმედება საერთო ობიექტს ცვლის; მეორე მხოლოდ ლოკალურ Parameter-ს ახალ ობიექტზე მიუთითებს.

**ტექნიკური დაზუსტება:** JavaScript-ში არგუმენტები ყოველთვის By Value გადაეცემა. ობიექტის შემთხვევაში კოპირებული მნიშვნელობა Reference-ია (ხშირად ეწოდება Pass-by-Sharing). მეხსიერების მისამართების დიაგრამები კონცეპტუალურია და არა JavaScript Engine-ის ფიზიკური მეხსიერების გარანტირებული აღწერა.

## გაერთიანებული მაგალითი — Lectures 35–37

```js
function greet() {
  return "Hello";
}
greet.language = "English";
const sayHi = greet;
sayHi.language = "Spanish";
console.log(greet.language); // Spanish
console.log(greet === sayHi); // true
console.log(sayHi()); // Hello
```

ფუნქცია ობიექტია; assignment აკოპირებს Reference-ს; Property-ის ცვლილება Mutation-ია; გამოძახება კი ფუნქციის კოდს ასრულებს.

## დამატებითი პრაქტიკული კავშირი — React

ლექციების ფარგლებს გარეთ: State-ის განახლებისას ახალი ობიექტის შექმნა მნიშვნელოვანია.

```js
const user = { name: "Tony", address: { city: "Tbilisi" } };
const updated = { ...user, name: "Mary" };
console.log(user === updated); // false
console.log(user.address === updated.address); // true
```

Spread ქმნის Shallow Copy-ს: ზედა დონის ობიექტი ახალია, მაგრამ Nested Object-ის Reference გაზიარებულია. Nested State-ის განახლებისას შესაბამისი შიდა ობიექტიც უნდა დაკოპირდეს.

## Master Cheat Sheet

| ტერმინი               | დასამახსოვრებელი                              |
| --------------------- | --------------------------------------------- |
| First-Class Functions | ფუნქციები ჩვეულებრივი Values-ია               |
| Function Object       | Callable Object                               |
| Function Reference    | ფუნქციის ობიექტზე მითითება                    |
| Invocation            | ფუნქციის გამოძახება                           |
| Expression            | ფასდება მნიშვნელობად                          |
| Declaration           | აცხადებს binding-ს                            |
| Hoisting              | binding-ების მომზადება შესრულებამდე           |
| TDZ                   | let/const binding-ის ინიციალიზაციამდე პერიოდი |
| By Value              | მნიშვნელობის კოპირება                         |
| Shared Reference      | რამდენიმე ცვლადი ერთ ობიექტზე მიუთითებს       |
| Mutation              | არსებული ობიექტის ცვლილება                    |
| Reassignment          | ცვლადისთვის სხვა მნიშვნელობის მინიჭება        |
| Immutability          | მნიშვნელობის შეუცვლელობა                      |

**Functions are Objects, but not all Objects are Functions.**

**Copying a reference is not copying an object.**

წყარო: კურსის 35–37 ლექციების მოწოდებული ტრანსკრიპტები; თანამედროვე ტექნიკური დაზუსტებები და React-ის მაგალითი ცალკე არის გამოყოფილი.
