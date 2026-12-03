# Section 3 — Types and Operators

> JavaScript: Understanding the Weird Parts — Anthony Alicea  
> Lectures 20–30 | ქართული კონსპექტი, ინგლისური ტექნიკური ტერმინებით

## Contents

- [20 — Dynamic Typing](#20--dynamic-typing)
- [21 — Primitive Types](#21--primitive-types)
- [22 — Operators](#22--operators)
- [23–24 — Precedence and Associativity](#2324--precedence-and-associativity)
- [25 — Coercion](#25--coercion)
- [26–27 — Comparison and Equality](#2627--comparison-and-equality)
- [28 — Existence and Booleans](#28--existence-and-booleans)
- [29 — Default Values](#29--default-values)
- [30 — Framework Aside](#30--framework-aside)
- [Master Cheat Sheet](#master-cheat-sheet)

კონსპექტი ეფუძნება ლექციების ტრანსკრიპტებსა და მათ განხილვას. თანამედროვე დამატებები ცალკე არის მონიშნული. კოდის მაგალითები დამოუკიდებლად განიხილე.

## 20 — Dynamic Typing

**Dynamic Typing** — მნიშვნელობის ტიპი განისაზღვრება შესრულების დროს (Runtime). ცვლადს შეუძლია სხვადასხვა დროს სხვადასხვა ტიპის მნიშვნელობა შეიცავდეს.

```js
let x = true;
x = "Hello";
x = 100;
console.log(typeof x); // 'number'
```

**Static Typing** — ტიპების შესაბამისობა მოწმდება კოდის შესრულებამდე. ტიპი შეიძლება პირდაპირ იყოს მითითებული ან ავტომატურად დასკვნილი (Type Inference).

| Dynamic Typing                                          | Static Typing                                 |
| ------------------------------------------------------- | --------------------------------------------- |
| JavaScript                                              | C++, TypeScript (სტატიკური შემოწმება)         |
| მნიშვნელობის ტიპი Runtime-ში                            | ტიპების შემოწმება შესრულებამდე                |
| ცვლადი სხვადასხვა ტიპის მნიშვნელობას შეიძლება შეიცავდეს | მინიჭება უნდა შეესაბამებოდეს განსაზღვრულ ტიპს |

**მთავარი წესი:** JavaScript-ში ტიპი აქვს მნიშვნელობას (Value) და არა ცვლადის სახელს (Binding). TypeScript-ის ტიპების შემოწმება არ ცვლის JavaScript-ის Runtime-ის დინამიკურ ბუნებას.

## 21 — Primitive Types

**Primitive Value** — არაობიექტური, უცვლელი (Immutable) მნიშვნელობა. ცვლადს შეიძლება სხვა მნიშვნელობა მივანიჭოთ, თუმცა თავად პრიმიტიული მნიშვნელობა არ იცვლება.

ლექტორი ასახელებს ექვს ტიპს, რადგან კურსი ძველია. თანამედროვე JavaScript-ში შვიდია:

| Type      | Example             | typeof        |
| --------- | ------------------- | ------------- |
| Undefined | `undefined`         | `"undefined"` |
| Null      | `null`              | `"object"`    |
| Boolean   | `true`, `false`     | `"boolean"`   |
| Number    | `42`, `3.14`, `NaN` | `"number"`    |
| String    | `"Hello"`           | `"string"`    |
| Symbol    | `Symbol("id")`      | `"symbol"`    |
| BigInt    | `42n`               | `"bigint"`    |

- `undefined` — ხშირად მოუწოდებელი მნიშვნელობა; ახალი `var` Binding თავდაპირველად ამ მნიშვნელობით ინიციალიზდება.
- `null` — ხშირად განზრახ არარსებული მნიშვნელობა. `typeof null` ისტორიული თავისებურებაა.
- `Number` — IEEE 754 double-precision floating-point ტიპი, მოიცავს `NaN`, `Infinity`, `-Infinity`-საც.
- `String` — ტექსტური მნიშვნელობა.
- `Symbol` — უნიკალური პრიმიტიული მნიშვნელობა (ES2015).
- **თანამედროვე დამატება:** `BigInt` (ES2020) — დიდი მთელი რიცხვების ზუსტი წარმოდგენა.

```js
Number.MAX_SAFE_INTEGER; // 9007199254740991
9007199254740992 === 9007199254740993; // true
9007199254740992n === 9007199254740993n; // false
0.1 + 0.2 === 0.3; // false
Symbol("id") === Symbol("id"); // false
```

`NaN` დამოუკიდებელი ტიპი არ არის; ის Number-ის სპეციალური მნიშვნელობაა. `undefined`-ის ხელით მინიჭება დასაშვებია, თუმცა ლექტორი გაურკვევლობის თავიდან ასაცილებლად ხშირად `null`-ს გვირჩევს.

## 22 — Operators

**Operator** — სინტაქსური კონსტრუქცია, რომელიც ოპერანდებზე მოქმედებს. ლექტორი მას სპეციალურ ფუნქციას ადარებს; ეს კონცეპტუალური მოდელია და არა ჩვეულებრივი Function Object.

| Term    | Meaning                        | Example        |
| ------- | ------------------------------ | -------------- |
| Operand | ოპერაციის მონაწილე მნიშვნელობა | `3`, `4`       |
| Infix   | ოპერატორი ოპერანდებს შორის     | `3 + 4`        |
| Prefix  | ოპერატორი ოპერანდის წინ        | `!true`, `++x` |
| Postfix | ოპერატორი ოპერანდის შემდეგ     | `x++`          |
| Unary   | ერთი ოპერანდი                  | `typeof x`     |
| Binary  | ორი ოპერანდი                   | `3 * 4`        |
| Ternary | სამი ოპერანდი                  | `ok ? 1 : 0`   |

```js
3 + 4; // 7
4 > 3; // true
```

## 23–24 — Precedence and Associativity

**Precedence** — განსაზღვრავს ოპერატორების დაჯგუფების პრიორიტეტს.

**Associativity** — განსაზღვრავს თანაბარი პრიორიტეტის ოპერატორების დაჯგუფების მიმართულებას.

```js
3 + 4 * 5; // 23: 3 + (4 * 5)
(3 + 4) * 5; // 35
10 - 5 - 2; // 3: (10 - 5) - 2
2 ** (3 ** 2); // 512: 2 ** (3 ** 2)
```

| Selected operators (high → low) | Associativity    |
| ------------------------------- | ---------------- | ------- | ---- |
| Grouping `(...)`                | აშკარა დაჯგუფება |
| Unary `!`, `typeof`             | Prefix           |
| `**`                            | Right            |
| `*`, `/`, `%`                   | Left             |
| `+`, `-`                        | Left             |
| `<`, `>`, `<=`, `>=`            | Left             |
| `==`, `!=`, `===`, `!==`        | Left             |
| `&&`                            | Left             |
| `                               |                  | `, `??` | Left |
| `=`, `+=`, `-=`                 | Right            |

ეს შემოკლებული ცხრილია და არა სრული სია. `??`-ის პირდაპირ შერევა `&&` ან `||`-თან ფრჩხილების გარეშე SyntaxError-ს იწვევს.

### Assignment Expression

```js
let a = 2,
  b = 3,
  c = 4;
a = b = c;
console.log(a, b, c); // 4 4 4
```

დაჯგუფება: `a = (b = c)`. მინიჭების გამოსახულების შედეგი მინიჭებული მნიშვნელობაა.

**ტექნიკური დაზუსტება:** Precedence და Associativity განსაზღვრავს დაჯგუფებას, არა ყველა ოპერანდის შეფასების რიგს. ოპერანდები ჩვეულებრივ მარცხნიდან მარჯვნივ ფასდება; Short-circuit-მა შეიძლება მარჯვენა ოპერანდის შეფასება საერთოდ გამოტოვოს.

Reference: [MDN — Operator precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)

## 25 — Coercion

**Type Coercion** — მნიშვნელობის ერთი ტიპიდან მეორეში გარდაქმნა. Implicit Coercion ავტომატურად ხდება ოპერატორის წესებით; Explicit Conversion პროგრამისტის მიერ არის მოთხოვნილი.

```js
1 + "2"; // '12'
2 * "2"; // 4
2 + "2" * 3; // 8
```

`+` პრიმიტიულ ოპერანდებზე String-ის არსებობისას concatenation-ს აკეთებს; სხვა შემთხვევაში რიცხვითი შეკრება გამოიყენება. სხვა არითმეტიკული ოპერატორები რიცხვით გარდაქმნას ითხოვენ.

| Expression    | Result  |
| ------------- | ------- |
| `2 + "2"`     | `"22"`  |
| `2 - "2"`     | `0`     |
| `2 * "2"`     | `4`     |
| `2 / "2"`     | `1`     |
| `5 % "2"`     | `1`     |
| `2 ** "2"`    | `4`     |
| `2 * "Hello"` | `NaN`   |
| `true + true` | `2`     |
| `1 + 2 + "3"` | `"33"`  |
| `"1" + 2 + 3` | `"123"` |

### Explicit Conversion

| Input       | Number(input) | Boolean(input) | String(input) |
| ----------- | ------------- | -------------- | ------------- |
| `undefined` | `NaN`         | `false`        | `"undefined"` |
| `null`      | `0`           | `false`        | `"null"`      |
| `false`     | `0`           | `false`        | `"false"`     |
| `true`      | `1`           | `true`         | `"true"`      |
| `""`        | `0`           | `false`        | `""`          |
| `" "`       | `0`           | `true`         | `" "`         |
| `"0"`       | `0`           | `true`         | `"0"`         |
| `"abc"`     | `NaN`         | `true`         | `"abc"`       |

**თანამედროვე დაზუსტება:** Explicit Conversion სასარგებლო პრაქტიკაა, როდესაც გარდაქმნა ნამდვილად გვსურს. Number და BigInt-ის პირდაპირ შერევა რიცხვით არითმეტიკაში ჩვეულებრივ TypeError-ს იწვევს (`1n + 2`). Symbol-ის ზოგიერთი არაპირდაპირი გარდაქმნაც TypeError-ს იწვევს.

## 26–27 — Comparison and Equality

### Relational Operators

`<`, `>`, `<=`, `>=` შედარების შედეგს Boolean-ად აბრუნებს. ორი String შედარებისას გამოიყენება ლექსიკოგრაფიული შედარება UTF-16 code unit-ების მიხედვით; სხვა შემთხვევებში ხშირად რიცხვითი გარდაქმნა ხდება.

```js
3 < 2 < 1; // true
// (3 < 2) < 1
// false < 1
// 0 < 1
// true

1 < 2 && 2 < 3; // true — სწორი დიაპაზონის შემოწმება
"10" < "2"; // true — string comparison
"10" < 2; // false — numeric comparison
```

### Equality Operators

| Operator | Meaning                                     |
| -------- | ------------------------------------------- |
| `==`     | Loose Equality — ტიპების გარდაქმნის წესებით |
| `!=`     | Loose Inequality                            |
| `===`    | Strict Equality — ტიპების გარდაქმნის გარეშე |
| `!==`    | Strict Inequality                           |

| Expression           | Result  |
| -------------------- | ------- |
| `3 == "3"`           | `true`  |
| `3 === "3"`          | `false` |
| `false == 0`         | `true`  |
| `"" == false`        | `true`  |
| `null == 0`          | `false` |
| `null == undefined`  | `true`  |
| `null === undefined` | `false` |
| `null < 1`           | `true`  |
| `null >= 0`          | `true`  |
| `NaN === NaN`        | `false` |
| `0 === -0`           | `true`  |

**რატომ არის `null == 0` false?** Loose Equality-ს თავისი სპეციალური ალგორითმი აქვს; `null` ჩვეულებრივ მხოლოდ `null`-სა და `undefined`-ს უდრის. `Number(null)`-ის შედეგი ავტომატურად არ განსაზღვრავს `==`-ის შედეგს.

### Object.is

```js
Object.is(NaN, NaN); // true
Object.is(0, -0); // false
Number.isNaN(NaN); // true
Number.isNaN("abc"); // false
```

`Object.is` ყოველთვის უკეთესი `===` არ არის; განსხვავებული თანასწორობის წესია. ობიექტების შედარებისას იდენტობა მნიშვნელოვანია:

```js
const a = {};
const b = {};
a === b; // false
a === a; // true
```

ჩვეულებრივ გამოიყენე `===` და `!==`. `==` გამოიყენე მხოლოდ მაშინ, როცა მისი კონკრეტული გარდაქმნის ქცევა შეგნებულად გჭირდება.

Reference: [MDN — Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness)

## 28 — Existence and Booleans

**Truthy** — Boolean კონტექსტში `true`-ად გარდაქმნადი მნიშვნელობა.

**Falsy** — Boolean კონტექსტში `false`-ად გარდაქმნადი მნიშვნელობა.

Falsy მნიშვნელობები: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. ბრაუზერში ისტორიული გამონაკლისია `document.all`.

```js
Boolean("false"); // true
Boolean("0"); // true
Boolean([]); // true
Boolean({}); // true
Boolean(0); // false
```

```js
let count = 0;
if (count) {
  console.log("Truthy"); // არ შესრულდება
}
if (count || count === 0) {
  console.log("Accepted"); // შესრულდება
}
```

`if (x)` ამოწმებს Truthiness-ს და არა უშუალოდ მნიშვნელობის არსებობას. თუ მხოლოდ null/undefined-ის გამორიცხვა გვინდა:

```js
if (count !== null && count !== undefined) {
  console.log(count); // 0
}
```

### Logical Operators & Short-circuit Evaluation

| Operator | Behavior                                                |
| -------- | ------------------------------------------------------- | --- | ------------------------------------------------- |
| `a && b` | თუ a falsy-ა, აბრუნებს a-ს; სხვა შემთხვევაში b-ს        |
| `a       |                                                         | b`  | თუ a truthy-ა, აბრუნებს a-ს; სხვა შემთხვევაში b-ს |
| `!a`     | აბრუნებს Boolean-ის უარყოფას                            |
| `a ?? b` | თუ a null ან undefined-ია, აბრუნებს b-ს; სხვაგვარად a-ს |

```js
0 || "Guest"; // 'Guest'
0 || false; // false — უკანასკნელი ოპერანდი
"Hi" || "Hello"; // 'Hi'
0 && "Hello"; // 0
"Hi" && 42; // 42
!!"Hi"; // true
```

`&&`, `||`, `??`-ს შეუძლია მეორე ოპერანდის შეფასება გამოტოვოს. ისინი აუცილებლად Boolean-ს არ აბრუნებენ.

## 29 — Default Values

ლექტორის Legacy Pattern:

```js
function greet(name) {
  name = name || "Guest";
  console.log("Hello " + name);
}
greet("Tony"); // Hello Tony
greet(); // Hello Guest
greet(0); // Hello Guest
```

არგუმენტის გამოტოვებისას პარამეტრის მნიშვნელობა `undefined`-ია (თუ Default Parameter არ გვაქვს). `||`-ს უფრო მაღალი precedence აქვს, ვიდრე `=`-ს: `name = (name || 'Guest')`.

### თანამედროვე დამატება

```js
function greetNullish(name) {
  console.log(name ?? "Guest");
}
function greetDefault(name = "Guest") {
  console.log(name);
}
```

| Input        | `x \|\| "Guest"` | `x ?? "Guest"` | Default Parameter |
| ------------ | ---------------- | -------------- | ----------------- |
| undefined    | Guest            | Guest          | Guest             |
| null         | Guest            | Guest          | null              |
| 0            | Guest            | 0              | 0                 |
| false        | Guest            | false          | false             |
| empty string | Guest            | empty string   | empty string      |
| NaN          | Guest            | NaN            | NaN               |
| Tony         | Tony             | Tony           | Tony              |

- `||` — ყველა falsy მნიშვნელობისთვის fallback.
- `??` (ES2020) — მხოლოდ null/undefined-ისთვის fallback.
- Default Parameters (ES2015) — მხოლოდ undefined-ისთვის, მათ შორის არგუმენტის გამოტოვებისას.

პრაქტიკული მაგალითი: API-დან მიღებული 0 შეიძლება ვალიდური ფასი ან რაოდენობა იყოს.

```js
const availableSeats = 0;
availableSeats || 10; // 10 — შესაძლოა შეცდომა
availableSeats ?? 10; // 0
```

## 30 — Framework Aside

**Global Namespace** — გლობალურად ხელმისაწვდომი სახელების სივრცე. **Name Collision** — ერთნაირი სახელების კონფლიქტი.

ლექტორის მაგალითი: ბრაუზერის თანმიმდევრულად ჩატვირთული Classic Scripts.

```html
<script src="lib1.js"></script>
<script src="lib2.js"></script>
<script src="app.js"></script>
```

```js
// lib1.js
var libraryName = "Lib 1";
// lib2.js
var libraryName = "Lib 2";
// app.js
console.log(libraryName); // Lib 2
```

ორივე ფაილი ერთ Global Environment-ს იყენებს. ბრაუზერის ჩვეულებრივ Script-ში გლობალური `var` ჩვეულებრივ Global Object-ის property-ია.

```js
// lib2.js — legacy fallback pattern
window.libraryName = window.libraryName || "Lib 2";
// თუ lib1.js-მა უკვე დააყენა 'Lib 1', მნიშვნელობა შენარჩუნდება.
```

ეს მიდგომა ინარჩუნებს არსებულ truthy მნიშვნელობას, მაგრამ falsy მნიშვნელობას გადააწერს. ის არც სახელის ნამდვილ მფლობელობას ამოწმებს და არც ბიბლიოთეკების თავსებადობას უზრუნველყოფს.

**ტექნიკური დაზუსტება:** თითოეული Classic Script-ის შეფასებას საკუთარი Execution Context აქვს, თუმცა ერთსა და იმავე Realm-ში Global Environment-ს იზიარებენ. `let` და `const` გლობალურ დონეზე window-ის property არ ხდება.

### თანამედროვე დამატება — ES Modules

```js
// lib1.js
export const libraryName = "Lib 1";
// lib2.js
export const libraryName = "Lib 2";
// app.js
import { libraryName as name1 } from "./lib1.js";
import { libraryName as name2 } from "./lib2.js";
console.log(name1, name2); // Lib 1 Lib 2
```

ფაილები აქ ცალკე მოდულებია; HTML-ში პირდაპირი გამოყენებისას საჭიროა `<script type="module" src="app.js"></script>`.

Module Scope და სახელების alias-ები ამცირებს გლობალური კონფლიქტების რისკს. ეს პირდაპირ უკავშირდება React/Next.js პროექტებში `import`/`export`-ის გამოყენებას.

## Master Cheat Sheet

| Concept           | მთავარი წესი                                  |
| ----------------- | --------------------------------------------- | --- | ------------------------------------ |
| Dynamic Typing    | ტიპი აქვს მნიშვნელობას                        |
| Primitive Types   | თანამედროვე JS-ში შვიდი ტიპი                  |
| Precedence        | ოპერატორების დაჯგუფების პრიორიტეტი            |
| Associativity     | თანაბარი პრიორიტეტის დაჯგუფების მიმართულება   |
| Coercion          | ტიპის გარდაქმნა განსაზღვრული წესებით          |
| `+`               | შეკრება ან concatenation                      |
| `-`, `*`, `/`     | რიცხვითი ოპერაციები                           |
| `==`              | Loose Equality-ის გარდაქმნის წესები           |
| `===`             | ტიპის გარდაქმნის გარეშე                       |
| `Object.is`       | NaN და signed zero-ს სპეციალური ქცევა         |
| `if (x)`          | Truthiness, არა არსებობის პირდაპირი შემოწმება |
| `&&`, `           |                                               | `   | ოპერანდის დაბრუნება და short-circuit |
| `??`              | null/undefined fallback                       |
| Default Parameter | undefined fallback                            |
| Global Collision  | საერთო გლობალურ სივრცეში სახელების კონფლიქტი  |
| ES Modules        | ცალკე Module Scope                            |

### კოდის ანალიზის ალგორითმი

1. განსაზღვრე ოპერანდების ტიპები.
2. დაადგინე დაჯგუფება Precedence და Associativity-ის მიხედვით.
3. გაითვალისწინე ოპერანდების შეფასების რიგი და Short-circuit.
4. გამოიყენე კონკრეტული ოპერატორის Coercion-ის წესები.
5. განსაზღვრე საბოლოო მნიშვნელობა **და მისი ტიპი**.
6. შეამოწმე, ხომ არ იცვლება რომელიმე Binding მინიჭების შედეგად.

### საკვანძო განსხვავებები

- Dynamic Typing ≠ Type Coercion
- Precedence ≠ Associativity
- `undefined` ≠ `null`
- `==` ≠ `===`
- Truthiness ≠ Existence
- `||` ≠ `??` ≠ Default Parameter
- Global Environment ≠ Module Scope

---

Section 3: ვიდეოლექციები დასრულებულია (11/11). გაერთიანებული პრაქტიკული ტესტი — ჯერ გასავლელია.
