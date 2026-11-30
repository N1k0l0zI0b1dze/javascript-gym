# Lecture 12 — Conceptual Aside: JavaScript and undefined

> JavaScript: Understanding the Weird Parts — Anthony Alicea
>
> მიზანი: გავიგოთ, რას წარმოადგენს `undefined`, რით განსხვავდება ის არარსებული Identifier-ისგან და როგორ გვეხმარება ამ განსხვავების ცოდნა Debugging-ის დროს.

## 1. კავშირი წინა ლექციასთან (Hoisting)

ლექტორის მოდელის მიხედვით Execution Context-ის მუშაობას ორ ფაზად განვიხილავთ:

- **Creation Phase** — გარემოსა და დეკლარაციების წინასწარი მომზადება.
- **Execution Phase** — ინსტრუქციების შესრულება და მნიშვნელობების მინიჭება.

```js
console.log(a); // undefined
var a = 100;
console.log(a); // 100
```

| ეტაპი                      | `a`-ს მნიშვნელობა |
| -------------------------- | ----------------- |
| Creation Phase             | `undefined`       |
| პირველი `console.log`      | `undefined`       |
| `var a = 100`-ის შესრულება | `100`             |
| მეორე `console.log`        | `100`             |

Hoisting არ ნიშნავს კოდის ფიზიკურად გადაადგილებას. ახალი `var` Binding წინასწარ ინიციალიზდება `undefined`-ით, ხოლო `100` ენიჭება შესაბამისი ინსტრუქციის შესრულებისას.

## 2. რა არის undefined?

`undefined` არის JavaScript-ის კონკრეტული მნიშვნელობა (Value). ის არ ნიშნავს, რომ ცვლადი საერთოდ არ არსებობს.

```js
var a;
console.log(a); // undefined
```

`a` არსებობს, მაგრამ პროგრამისტს მისთვის სხვა მნიშვნელობა არ მიუნიჭებია. ლექტორის ანალოგიით, შეგვიძლია `undefined` წარმოვიდგინოთ როგორც `not set`.

| Name | Value       |
| ---- | ----------- |
| `a`  | `undefined` |

> ტექნიკური დაზუსტება: ლექტორი `undefined`-ს Keyword-ს უწოდებს. თანამედროვე ტერმინოლოგიით ის არის Undefined ტიპის ერთადერთი Primitive Value; `undefined` ასევე გლობალური ობიექტის სტანდარტული Property-ის სახელია და არა Reserved Keyword. მეხსიერების ცხრილი სასწავლო მოდელია და არა Engine-ის ფიზიკური მეხსიერების აღწერა.

## 3. undefined vs not defined

### A. ცვლადი არსებობს

```js
var a;
console.log(a); // undefined
```

### B. ცვლადი საერთოდ არ არსებობს

```js
console.log(a); // ReferenceError: a is not defined
```

მეორე მაგალითი დამოუკიდებლად სრულდება და ვგულისხმობთ, რომ `a` არც ერთ ხელმისაწვდომ გარემოში არ არის განსაზღვრული.

| შემთხვევა           | Binding      | შედეგი           |
| ------------------- | ------------ | ---------------- |
| `var a;` შემდეგ `a` | არსებობს     | `undefined`      |
| არარსებული `a`      | ვერ მოიძებნა | `ReferenceError` |

**undefined არის მნიშვნელობა; ReferenceError არის შეცდომა.**

```mermaid
flowchart TD
    A[Read identifier a] --> B{Binding found?}
    B -->|No| C[ReferenceError]
    B -->|Yes| D{Initialized?}
    D -->|No| C
    D -->|Yes| E[Return current value]
    E --> F[May be undefined]
```

## 4. undefined და Strict Equality

ლექტორი იყენებს `===` ოპერატორს იმის საჩვენებლად, რომ `undefined` რეალური მნიშვნელობაა და მისი შედარება შესაძლებელია.

```js
var a;

if (a === undefined) {
  console.log("a is undefined");
} else {
  console.log("a is defined");
}
// a is undefined
```

თუ `a`-ს მივანიჭებთ `10`-ს, პირობა იქნება `false`.

```js
var a = 10;
console.log(a === undefined); // false
console.log(undefined === "undefined"); // false
```

`undefined` და `'undefined'` სხვადასხვა ტიპის მნიშვნელობებია. `===` შედარებისას ტიპების ავტომატურ გარდაქმნას (Type Coercion) არ ახდენს. კურსში ეს საკითხი მოგვიანებით უფრო დეტალურად განიხილება.

## 5. რატომ არ გვირჩევს ლექტორი undefined-ის ხელით მინიჭებას?

```js
var a = "Hello World";
console.log(a); // Hello World

a = undefined;
console.log(a); // undefined
```

ეს სრულად ვალიდური JavaScript-ია. თუმცა ლექტორის რეკომენდაციაა, თავი შევიკავოთ `undefined`-ის უმიზეზოდ ხელით მინიჭებისგან, რადგან Debugging-ისას რთულდება იმის დადგენა, მნიშვნელობა საერთოდ არ იყო მოწოდებული თუ პროგრამისტმა მოგვიანებით გააუქმა იგი.

> ეს რეკომენდაციაა და არა ენის აკრძალვა. თანამედროვე JavaScript/TypeScript-ში `undefined`-ის განზრახ გამოყენებაც ზოგჯერ საჭიროა, მაგალითად API-ის ან ფუნქციის კონტრაქტის შესაბამისად.

---

## 6. დამატებითი განმარტება — typeof

ეს და მომდევნო სექციები ლექციის დამატებითი პრაქტიკული გაფართოებაა.

```js
var a;
console.log(a); // undefined
console.log(typeof a); // "undefined"
```

`typeof` წარმატებული შესრულებისას ყოველთვის აბრუნებს String-ს.

```js
console.log(typeof missingValue); // "undefined"
console.log(missingValue); // ReferenceError
```

ვგულისხმობთ, რომ `missingValue` არ არსებობს. `typeof`-ს არარსებული Identifier-ისთვის სპეციალური წესი აქვს. თუმცა TDZ-ში მყოფ `let`/`const` Binding-ზე `typeof`-იც ReferenceError-ს გამოიწვევს.

პრაქტიკული მაგალითი Next.js-ში:

```js
if (typeof window !== "undefined") {
  console.log("Browser window is available");
}
```

ეს ამოწმებს `window`-ის ხელმისაწვდომობას; არ წარმოადგენს ყველა შესაძლო Runtime-ის ამომწურავ იდენტიფიკაციას.

## 7. არარსებული Object Property

```js
const car = {
  brand: "BMW",
};

console.log(car.brand); // BMW
console.log(car.color); // undefined
```

`car` არსებობს, მაგრამ `color` Property არ აქვს. JavaScript არ აბრუნებს შემთხვევით სხვა Property-ის მნიშვნელობას.

| მოთხოვნა                               | შედეგი           |
| -------------------------------------- | ---------------- |
| `car.brand`                            | `'BMW'`          |
| `car.color`                            | `undefined`      |
| `color` (არარსებული Identifier)        | `ReferenceError` |
| `typeof color` (არარსებული Identifier) | `'undefined'`    |

## 8. Function Return Value — მნიშვნელოვანი პრაქტიკა

### Assignment არ არის Return

```js
function getValue() {
  var a = 10;
}
console.log(getValue()); // undefined
```

ცვლადი `a` ფუნქციის შიგნით იღებს `10`-ს, მაგრამ ფუნქციას `return` არ აქვს. ჩვეულებრივი ფუნქცია, რომელიც ნორმალურად სრულდება მნიშვნელობის დაბრუნების გარეშე, აბრუნებს `undefined`-ს.

```js
function getValue() {
  var a = 10;
  return a;
}
console.log(getValue()); // 10
```

### console.log არ არის Return

```js
function getValue() {
  console.log(10);
}
console.log(getValue());
// 10
// undefined
```

ჯერ შიდა `console.log` ბეჭდავს `10`-ს, შემდეგ გარე `console.log` ბეჭდავს ფუნქციის დაბრუნებულ მნიშვნელობას — `undefined`-ს.

| მოქმედება        | დანიშნულება                                             |
| ---------------- | ------------------------------------------------------- |
| `var a = 10`     | ცვლადის შექმნა და მნიშვნელობის მინიჭება                 |
| `console.log(a)` | მნიშვნელობის დაბეჭდვა                                   |
| `return a`       | მნიშვნელობის დაბრუნება და ფუნქციის შესრულების დასრულება |

## 9. სხვა შემთხვევები, როდესაც ვიღებთ undefined-ს

```js
const numbers = [10, 20, 30];
console.log(numbers[5]); // undefined
```

```js
function greet(name) {
  console.log(name);
}
greet(); // undefined
```

არარსებული Array Element და ფუნქციისთვის გამოუგზავნელი Argument-იც შეიძლება `undefined`-ის წყარო იყოს. ამიტომ `undefined` ყოველთვის Hoisting-ის შედეგი არ არის.

## 10. undefined vs null

```js
let selectedMovie = null;
```

გავრცელებული კონვენციით `null` ხშირად აღნიშნავს მნიშვნელობის განზრახ არარსებობას, `undefined` კი — მნიშვნელობის არმოწოდებას. ეს მკაცრი ენობრივი წესი არ არის.

```js
console.log(undefined === null); // false
```

## 11. თანამედროვე JavaScript — var, let, const

ლექციაში ნათქვამია, რომ ყველა ცვლადი Creation Phase-ში იღებს `undefined`-ს. ეს აღწერა `var`-ისთვის არის შესაფერისი და არ უნდა განვაზოგადოთ `let`-სა და `const`-ზე.

| Declaration | საწყისი მდგომარეობა | დეკლარაციამდე წვდომა |
| ----------- | ------------------- | -------------------- |
| `var`       | `undefined`         | შესაძლებელია         |
| `let`       | Uninitialized       | ReferenceError (TDZ) |
| `const`     | Uninitialized       | ReferenceError (TDZ) |

```js
let a;
console.log(a); // undefined — უკვე შესრულდა დეკლარაცია
```

```js
console.log(typeof a); // ReferenceError — TDZ
let a = 10;
```

## 12. Cheat Sheet

| შემთხვევა                                  | შედეგი                 |
| ------------------------------------------ | ---------------------- |
| `var a;` შემდეგ `a`                        | `undefined`            |
| არარსებული Identifier                      | `ReferenceError`       |
| `typeof` არარსებულ Identifier-ზე           | `'undefined'` (String) |
| არსებული ობიექტის არარსებული Property      | `undefined`            |
| ჩვეულებრივი ფუნქცია Return Value-ის გარეშე | `undefined`            |
| `undefined === 'undefined'`                | `false`                |
| `undefined === null`                       | `false`                |
| `let`/`const` TDZ-ში                       | `ReferenceError`       |

## 13. დამოუკიდებელი პრაქტიკა

ყველა მაგალითი დამოუკიდებლად შეასრულე. წინასწარ გამოიცანი შედეგი, შემდეგ გაუშვი კოდი და ახსენი მიზეზი.

### Exercise 1

```js
console.log(a);
var a = 20;
console.log(a);
```

<details>
<summary>პასუხი</summary>

`undefined`, შემდეგ `20`. მნიშვნელობის მინიჭება Execution Phase-ში ხდება.

</details>

### Exercise 2

```js
console.log(typeof missingValue);
console.log(missingValue);
```

<details>
<summary>პასუხი</summary>

ჯერ String `"undefined"`, შემდეგ ReferenceError, თუ სახელი საერთოდ არ არსებობს.

</details>

### Exercise 3

```js
const user = { name: "Alex" };
console.log(user.age);
```

<details>
<summary>პასუხი</summary>

`undefined`. ობიექტი არსებობს, მაგრამ `age` Property არ აქვს.

</details>

### Exercise 4

```js
function calculate() {
  const result = 50;
  console.log(result);
}
console.log(calculate());
```

<details>
<summary>პასუხი</summary>

ჯერ `50`, შემდეგ `undefined`. დაბეჭდვა არ ნიშნავს მნიშვნელობის დაბრუნებას.

</details>

### Exercise 5

```js
function calculate() {
  const result = 50;
  return result;
}
console.log(calculate());
```

<details>
<summary>პასუხი</summary>

`50`. `return result` ფუნქციის გამომძახებელს გადასცემს მნიშვნელობას.

</details>

## Key Takeaways

- `undefined` არის Primitive Value და არა შეცდომა.
- არარსებული Identifier და `undefined` მნიშვნელობის მქონე Binding სხვადასხვა მდგომარეობაა.
- `typeof` აბრუნებს ტიპის სახელს String-ის სახით.
- `undefined`-ის უმიზეზოდ ხელით მინიჭებისგან თავის შეკავება შეიძლება Debugging-ს ამარტივებდეს.
- Assignment, Console Output და Return Value სამი განსხვავებული მოქმედებაა.

**Next lecture:** Lecture 13 — The Execution Context: Code Execution.
