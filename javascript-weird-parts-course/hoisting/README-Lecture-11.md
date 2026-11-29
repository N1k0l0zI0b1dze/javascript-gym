# Lecture 11 — The Execution Context: Creation and Hoisting

> JavaScript: Understanding the Weird Parts — Anthony Alicea
>
> მიზანი: გავიგოთ, როგორ ამზადებს JavaScript Engine კოდს შესრულებამდე და რატომ არსებობს Hoisting.

## 1. Execution Context

Execution Context არის კონტექსტი, რომელიც შეიცავს კოდის შესრულებისთვის საჭირო ინფორმაციას და რომლის ფარგლებში JavaScript Engine ასრულებს კოდს.

ლექტორი Execution Context-ის მუშაობას ორ ფაზად გვიხსნის:

1. **Creation Phase** — მომზადების ფაზა.
2. **Execution Phase** — შესრულების ფაზა.

```mermaid
flowchart TD
    A[JavaScript Source Code] --> B[Creation Phase]
    B --> C[Prepare variable and function bindings]
    C --> D[Execution Phase]
    D --> E[Evaluate statements and assignments]
```

## 2. Creation Phase

კოდის უშუალო შესრულებამდე JavaScript Engine ამზადებს შესაბამის გარემოსა და დეკლარაციებს.

ლექტორის Global Execution Context-ის მოდელში განვიხილავთ:

- Global Object-ს;
- `this`-ის მნიშვნელობას;
- Outer Environment-ს (გლობალურ ლექსიკურ გარემოს გარე გარემო არ აქვს);
- ცვლადებისა და ფუნქციების Binding-ებს.

**Binding** არის სახელის დაკავშირება შესაბამის მნიშვნელობასთან ან მის შესანახ მდგომარეობასთან.

მაგალითად:

```js
var a = "Hello World";

function b() {
    console.log("Called b");
}
```

Creation Phase-ის დასრულებისას, გამარტივებულად:

| Name | Initial value |
| --- | --- |
| `a` | `undefined` |
| `b` | Function Object |

`var`-ის ახალი Binding წინასწარ ინიციალიზდება `undefined`-ით. Function Declaration-ის შემთხვევაში Binding უკვე დაკავშირებულია ფუნქციის ობიექტთან.

> ტექნიკური დაზუსტება: გლობალური ობიექტი გარემოს ინიციალიზაციისას მზადდება და ყოველი Script-ის Execution Context-ის შექმნისას თავიდან არ იქმნება. მეხსიერების ცხრილები სასწავლო მოდელია და არა Engine-ის ფიზიკური მეხსიერების ზუსტი აღწერა.

## 3. Execution Phase

ამ ფაზაში JavaScript იწყებს ინსტრუქციების შესრულებას შესაბამისი თანმიმდევრობით.

```js
var a = 100;
console.log(a); // 100
```

ერთი ხაზის შიგნით კონცეპტუალურად ორი განსხვავებული მოქმედებაა:

| ნაწილი | დანიშნულება |
| --- | --- |
| `var a` | დეკლარაცია (Declaration) |
| `a = 100` | მნიშვნელობის მინიჭება (Assignment) |

Creation Phase-ში ახალი `a` უკვე არსებობს და მისი მნიშვნელობა `undefined`-ია. Execution Phase-ში, შესაბამისი ხაზის შესრულებისას, მას ენიჭება `100`.

**ანალოგია:** Creation Phase-ში იქმნება სახელებიანი ყუთი, ხოლო Execution Phase-ში ყუთში თავსდება კონკრეტული მნიშვნელობა. ყუთის მომზადება და შევსება ერთი და იგივე არ არის.

## 4. Hoisting

Hoisting არის დეკლარაციების წინასწარი მომზადებით გამოწვეული ქცევა, რომლის შედეგადაც გარკვეულ დეკლარაციებზე წვდომა მათი ტექსტური მდებარეობის მიღწევამდეც შესაძლებელია.

### ლექტორის პირველი მაგალითი

```js
var a = "Hello World";

function b() {
    console.log("Called b");
}

b();
console.log(a);
```

Output:

```text
Called b
Hello World
```

### გამოძახებების დეკლარაციებამდე გადატანა

```js
b();
console.log(a);

var a = "Hello World";

function b() {
    console.log("Called b");
}
```

Output:

```text
Called b
undefined
```

რატომ?

- `b` უკვე დაკავშირებულია ფუნქციის ობიექტთან, ამიტომ მისი გამოძახება შესაძლებელია.
- `a` უკვე არსებობს, მაგრამ `"Hello World"` ჯერ არ მინიჭებია.
- ფუნქციის სხეული მხოლოდ გამოძახებისას სრულდება.

### გავრცელებული მცდარი წარმოდგენა

Hoisting **არ ნიშნავს** კოდის ხაზების ფიზიკურად ზემოთ გადაადგილებას.

შემდეგი მაგალითი მხოლოდ ქცევის საილუსტრაციოდ გამოდგება:

```js
var a;
console.log(a); // undefined
a = "Hello World";
```

Engine დეკლარაციებს წინასწარ ამზადებს; საწყისი კოდის ტექსტის გადაადგილება ამ ქცევის აუცილებელი ახსნა არ არის.

## 5. ნაბიჯ-ნაბიჯ ანალიზი

```js
console.log(a);
b();
var a = 100;
function b() {
    console.log("Hello");
}
console.log(a);
```

| ეტაპი | `a` | `b` | Console-ის ახალი შედეგი |
| --- | --- | --- | --- |
| Creation Phase | `undefined` | Function Object | — |
| `console.log(a)` | `undefined` | Function Object | `undefined` |
| `b()` | `undefined` | Function Object | `Hello` |
| `var a = 100` | `100` | Function Object | — |
| ბოლო `console.log(a)` | `100` | Function Object | `100` |

ფუნქციის სხეული Creation Phase-ში არ სრულდება. მისი ტექსტური დეკლარაციის ადგილამდე მისვლაც არ ნიშნავს ფუნქციის გამოძახებას.

## 6. undefined vs ReferenceError

ლექტორი ერთმანეთს ადარებს დეკლარირებულ და საერთოდ არარსებულ ცვლადს.

```js
console.log(a);
var a = 10;
// undefined
```

```js
console.log(missingValue);
// ReferenceError: missingValue is not defined
```

პირველ შემთხვევაში Binding არსებობს და მისი მიმდინარე მნიშვნელობა `undefined`-ია. მეორე შემთხვევაში JavaScript შესაბამის სახელს ვერ პოულობს.

`undefined` არის რეალური JavaScript მნიშვნელობა და არა Error. ReferenceError კი შეცდომაა.

---

## 7. დამატებითი განმარტება — თანამედროვე JavaScript

ეს ნაწილი ავსებს ლექტორის `var`-ზე დაფუძნებულ ახსნას. ლექციაში ნათქვამი, რომ ყველა ცვლადი თავდაპირველად `undefined`-ია, თანამედროვე `let` და `const` დეკლარაციებზე არ ვრცელდება.

### var, let, const

| Declaration | წინასწარ მზადდება Binding? | საწყისი მდგომარეობა | დეკლარაციამდე წაკითხვა |
| --- | --- | --- | --- |
| `var` | დიახ | `undefined` | `undefined` |
| `let` | დიახ | Uninitialized | ReferenceError |
| `const` | დიახ | Uninitialized | ReferenceError |
| Function Declaration | დიახ | Function Object | შესაძლებელია |

თითოეული მაგალითი დამოუკიდებლად უნდა გაეშვას.

```js
console.log(a); // undefined
var a = 10;
```

```js
console.log(b); // ReferenceError
let b = 20;
```

```js
console.log(c); // ReferenceError
const c = 30;
```

**Temporal Dead Zone (TDZ)** — შესაბამის Scope-ში შესვლიდან `let` ან `const` Binding-ის ინიციალიზაციამდე პერიოდი. ამ დროს Binding არსებობს, მაგრამ მასზე წვდომა ReferenceError-ს იწვევს.

### Function Declaration vs Function Expression

```js
greet(); // Hello
function greet() {
    console.log("Hello");
}
```

```js
greet(); // TypeError: greet is not a function
var greet = function () {
    console.log("Hello");
};
```

მეორე მაგალითში `greet` არის `var` Binding, რომლის საწყისი მნიშვნელობა `undefined`-ია. ფუნქციის ობიექტი მას Execution Phase-ში ენიჭება. `undefined`-ის ფუნქციად გამოძახება TypeError-ს იწვევს.

```js
greet(); // ReferenceError (TDZ)
const greet = () => console.log("Hello");
```

## 8. დამატებითი განმარტება — წინა ლექციებთან კავშირი

Browser Classic Script-ში, ახალი სახელებისთვის:

```js
var a = 10;
let b = 20;
const c = 30;

console.log(a, b, c); // 10 20 30
console.log(window.a); // 10
console.log(window.b); // undefined
console.log(window.c); // undefined
```

Global Environment მოიცავს გლობალურ ობიექტთან დაკავშირებულ Binding-ებს და ცალკე ლექსიკურ Binding-ებს. ყველა გლობალური ცვლადი არ არის Global Object-ის Property.

`window`, `globalThis` და გლობალური `this` Browser Classic Script-ში ერთსა და იმავე გლობალურ მნიშვნელობაზე წვდომას გვაძლევს. ES Modules-სა და Node.js-ში სხვა წესებიც მოქმედებს.

### Variable vs Object Property vs typeof

```js
const car = { brand: "BMW" };
console.log(car.brand); // BMW
console.log(car.color); // undefined
```

`car` არსებობს, მაგრამ `color` Property არ აქვს. JavaScript სხვა Property-ის მნიშვნელობას არ აბრუნებს.

| გამოხატულება | შედეგი |
| --- | --- |
| `missingValue` | ReferenceError |
| `car.color` | `undefined` |
| `typeof missingValue` | `"undefined"` (String) |
| `typeof undefined` | `"undefined"` (String) |

ვგულისხმობთ, რომ `missingValue` არსად არის დეკლარირებული და `car.color` არ არსებობს. `typeof`-ის სპეციალური წესი არარსებულ Identifier-ზე TDZ-ის შემთხვევას არ ფარავს.

## 9. Best Practices

ლექტორი გვირჩევს, არ დავეყრდნოთ Hoisting-ს ისე, რომ მნიშვნელობების მოულოდნელმა მდგომარეობამ შეცდომები გამოიწვიოს.

- ცვლადები გამოაცხადე და მიანიჭე საჭირო მნიშვნელობა გამოყენებამდე.
- თანამედროვე JavaScript-ში უპირატესობა მიანიჭე `const`-ს, ხოლო ხელახალი მინიჭების საჭიროებისას — `let`-ს.
- Function Declaration-ის წინასწარი გამოძახება ენის კანონიერად განსაზღვრული ქცევაა; გამოიყენე მაშინ, როცა კოდის სტრუქტურას უფრო გასაგებს ხდის.
- არ აურიო ფუნქციის შექმნა და მისი გამოძახება.

## 10. Cheat Sheet

| Concept | დასამახსოვრებელი |
| --- | --- |
| Creation Phase | დეკლარაციების წინასწარი მომზადება |
| Execution Phase | ინსტრუქციების შესრულება |
| Declaration | სახელის გამოცხადება |
| Assignment | მნიშვნელობის მინიჭება |
| Hoisting | წინასწარი მომზადების შედეგად მიღებული ქცევა |
| `var` | ახალი Binding იწყება `undefined`-ით |
| `let` / `const` | ინიციალიზაციამდე TDZ |
| Function Declaration | წინასწარ ხელმისაწვდომი ფუნქციის ობიექტი |
| `undefined` | მნიშვნელობა, არა შეცდომა |
| ReferenceError | მაგალითად, არარსებული ან ჯერ არაინიციალიზებული Binding-ის წაკითხვა |
| TypeError | მაგალითად, `undefined`-ის ფუნქციად გამოძახება |

## 11. Self-check

პასუხები შეამოწმე მხოლოდ დამოუკიდებლად დაფიქრების შემდეგ.

1. რომელ ფაზაში მზადდება `var a` და რომელში ენიჭება `a = 50`?
2. რას დაბეჭდავს `console.log(x); var x = 100;`?
3. რა მოხდება `console.log(x)`-ის შესრულებისას, თუ `x` არსად არსებობს?
4. სრულდება თუ არა ფუნქციის სხეული Creation Phase-ში?
5. რატომ არის შესაძლებელი Function Declaration-ის გამოძახება დეკლარაციამდე?
6. რატომ განსხვავდება `let`-ის ქცევა `var`-ისგან?

<details>
<summary>Answers</summary>

1. Creation Phase; Execution Phase.
2. `undefined`.
3. ReferenceError.
4. არა — სხეული გამოძახებისას სრულდება.
5. Binding წინასწარ ინიციალიზებულია ფუნქციის ობიექტით.
6. `let` Binding დეკლარაციის შესრულებამდე არ არის ინიციალიზებული (TDZ).

</details>

---

**Key takeaway:** JavaScript prepares the execution environment before executing the code. Hoisting is a consequence of that preparation, not physical movement of source code.

**Next lecture:** 12. Conceptual Aside: JavaScript and undefined.
