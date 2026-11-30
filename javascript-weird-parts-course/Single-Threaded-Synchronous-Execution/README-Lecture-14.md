# Lecture 14 — Conceptual Aside: Single Threaded, Synchronous Execution

> JavaScript: Understanding the Weird Parts — Anthony Alicea
>
> მიზანი: გავიგოთ, რას ნიშნავს შესრულების ერთი ნაკადი, სინქრონული შესრულება და რატომ არ გამორიცხავს ერთი ნაკადი ასინქრონულ მოქმედებებს.

## 1. კავშირი წინა ლექციებთან

წინა ლექციებში Execution Context-ის მუშაობა ორ ფაზად განვიხილეთ:

- **Creation Phase** — დეკლარაციებისა და შესრულებისთვის საჭირო გარემოს მომზადება.
- **Execution Phase** — ინსტრუქციების შესრულება.

მე-14 ლექცია სწორედ მეორე ფაზას უკავშირდება: როგორ არის ორგანიზებული ინსტრუქციების შესრულება?

## 2. Thread და Single Threaded

**Thread** — ინსტრუქციების შესრულების ნაკადი.

ლექტორის განმარტებით, **Single Threaded Execution** ნიშნავს, რომ JavaScript-ის ერთ შესრულების ნაკადში ერთ მომენტში ერთი მოქმედება სრულდება.

წარმოიდგინე ერთი მზარეული, რომელსაც სამი დავალება აქვს. ერთ კონკრეტულ მომენტში ის ერთ მოქმედებას ასრულებს. რამდენიმე მზარეულს კი შეუძლია სხვადასხვა დავალებაზე ერთდროულად იმუშაოს.

```mermaid
flowchart LR
    A[Task A] --> B[Task B] --> C[Task C]
```

ეს ერთი ნაკადის თანმიმდევრული მუშაობის გამარტივებული მოდელია.

### დამატება — Single Threaded vs Multi Threaded

| Single Threaded | Multi Threaded |
| --- | --- |
| ერთი შესრულების ნაკადი | რამდენიმე შესრულების ნაკადი |
| ერთი ნაკადი ერთ მომენტში ერთ მოქმედებას ასრულებს | სხვადასხვა ნაკადს შეუძლია დამოუკიდებლად მუშაობა |
| ერთი მზარეული | რამდენიმე მზარეული |

რამდენიმე ნაკადი ყოველთვის არ ნიშნავს ფიზიკურად პარალელურ შესრულებას: ეს აპარატურასა და ოპერაციული სისტემის დაგეგმვაზეც არის დამოკიდებული.

## 3. Synchronous Execution

**Synchronous Execution** — მიმდინარე სინქრონული მოქმედების დასრულების შემდეგ მომდევნო მოქმედებაზე გადასვლა.

```js
console.log('First');
console.log('Second');
console.log('Third');
```

Output:

```text
First
Second
Third
```

| ეტაპი | მოქმედება | Console Output |
| --- | --- | --- |
| 1 | პირველი `console.log()` | First |
| 2 | მეორე `console.log()` | Second |
| 3 | მესამე `console.log()` | Third |

ლექტორი ამ პროცესს აღწერს როგორც *one at a time, in order*.

> ტექნიკური დაზუსტება: `line by line` სასწავლო მოდელია. შესრულების რეალური თანმიმდევრობა დამოკიდებულია Control Flow-ზე, მაგალითად ფუნქციის გამოძახებაზე, პირობებსა და ციკლებზე. Engine-ს შეუძლია კოდის კომპილაცია და ოპტიმიზაციაც.

## 4. Single Threaded vs Synchronous — მთავარი განსხვავება

ეს სექცია დამატებითი განმარტებაა.

| კონცეფცია | მთავარი შეკითხვა | პასუხი |
| --- | --- | --- |
| Single Threaded | რამდენი შესრულების ნაკადი გვაქვს? | ერთი |
| Synchronous | როგორ სრულდება მოქმედებები? | მიმდინარე მოქმედების დასრულების შემდეგ სრულდება მომდევნო |

**Single Threaded არ ნიშნავს, რომ ყველა მოქმედება აუცილებლად Synchronous უნდა იყოს.**

ერთ ნაკადსაც შეუძლია ასინქრონული დავალებების მართვა, მათი შედეგების მოგვიანებით დამუშავებით.

## 5. JavaScript Engine vs Browser Runtime

ლექტორი ხაზს უსვამს, რომ JavaScript არ არის ერთადერთი რამ, რაც ბრაუზერში ხდება. JavaScript-ის ძირითადი შესრულების ნაკადის ქცევა და მთელი ბრაუზერის მუშაობა ერთმანეთში არ უნდა აგვერიოს.

### დამატებითი კონცეპტუალური მოდელი

```mermaid
flowchart TD
    subgraph Browser Runtime
        A[JavaScript Main Thread]
        B[Browser APIs: Timers, Network, Events]
        A -->|Initiate operation| B
        B -->|Schedule work| A
    end
```

- JavaScript Engine ამუშავებს და ასრულებს JavaScript კოდს.
- Browser Runtime დამატებით უზრუნველყოფს გარემოს API-ებს, მაგალითად Timers-სა და Network API-ებს.
- ბრაუზერს შეიძლება ჰქონდეს რამდენიმე პროცესი და შესრულების ნაკადი.
- თანამედროვე JavaScript-ში Web Workers ცალკე შესრულების ნაკადებშიც უშვებს კოდს. თითოეული Worker-ის საკუთარი JavaScript შესრულება დამოუკიდებელია.

დიაგრამა გამარტივებულია; Event Loop-ისა და Queue-ების დეტალები აქ შეგნებულად არ არის განხილული.

## 6. Asynchronous JavaScript — წინასწარი წარმოდგენა

ლექტორი სვამს შეკითხვას: თუ JavaScript Single Threaded-ია, როგორ არსებობს Asynchronous Requests (მაგალითად AJAX)? პასუხის დეტალურად განხილვას მოგვიანებით გვპირდება.

შემდეგი მაგალითი ჩემი დამატებაა და არა ლექციის ტრანსკრიპტიდან მოყვანილი კოდი:

```js
console.log('Start');

setTimeout(() => {
    console.log('Timer');
}, 0);

console.log('End');
```

Output:

```text
Start
End
Timer
```

1. `Start` იბეჭდება.
2. `setTimeout()` არეგისტრირებს Timer-ს შესრულების გარემოში.
3. მიმდინარე სინქრონული კოდი აგრძელებს მუშაობას და ბეჭდავს `End`-ს.
4. Timer-ის Callback მოგვიანებით სრულდება, როდესაც მისი შესრულების შესაძლებლობა დადგება.

`0` არ ნიშნავს დაუყოვნებლივ შესრულებას. Callback არ წყვეტს მიმდინარე სინქრონული კოდის შესრულებას.

ამ ეტაპზე მთავარი იდეაა: ასინქრონული მოქმედების დაწყება და მისი შედეგის დამუშავება სხვადასხვა დროს შეიძლება მოხდეს. ეს არ მოითხოვს ორი Callback-ის ერთდროულად შესრულებას ერთ JavaScript ნაკადში.

## 7. პრაქტიკული კავშირი წინა ლექციებთან

### Function Invocation და სინქრონული თანმიმდევრობა

```js
function greet() {
    console.log('B');
}

console.log('A');
greet();
console.log('C');
```

Output: `A`, `B`, `C`.

`greet()`-ის გამოძახებისას სრულდება ფუნქციის სხეული, შემდეგ შესრულება გრძელდება გამოძახების შემდეგ არსებული ინსტრუქციით.

### Console Output vs Return Value

```js
function greet() {
    console.log('Hello');
}

console.log(greet());
```

Output:

```text
Hello
undefined
```

ჯერ სრულდება შიდა `greet()` და იბეჭდება `Hello`. ჩვეულებრივი ფუნქცია, რომელიც `return`-ის გარეშე სრულდება, აბრუნებს `undefined`-ს. გარე `console.log()` სწორედ ამ დაბრუნებულ მნიშვნელობას ბეჭდავს.

თუ მხოლოდ `greet();` დავწერდით, Console-ში მხოლოდ `Hello` დაიბეჭდებოდა: დაბრუნებული მნიშვნელობა ავტომატურად არ იბეჭდება.

### Hoisting და Code Execution

```js
show();
var a = 10;
show();

function show() {
    console.log(a);
}
```

Output: `undefined`, `10`.

Creation Phase-ში ახალი `var a` Binding ინიციალიზებულია `undefined`-ით, ხოლო `show` წინასწარ არის მომზადებული. Execution Phase-ში პირველი გამოძახება ბეჭდავს საწყის მნიშვნელობას, შემდეგ ხდება მინიჭება და მეორე გამოძახება ბეჭდავს `10`-ს.

მაგალითები დამოუკიდებელ Browser Classic Script გარემოში სრულდება, წინასწარ არსებული კონფლიქტური სახელების გარეშე.

## 8. Cheat Sheet

| ტერმინი | განმარტება |
| --- | --- |
| Thread | ინსტრუქციების შესრულების ნაკადი |
| Single Threaded | ერთი შესრულების ნაკადი |
| Multi Threaded | რამდენიმე შესრულების ნაკადი |
| Synchronous Execution | მიმდინარე სინქრონული მოქმედების დასრულების შემდეგ მომდევნოზე გადასვლა |
| Asynchronous | მოქმედების შედეგის მოგვიანებით დამუშავების შესაძლებლობა |
| JavaScript Engine | JavaScript კოდის დამუშავება და შესრულება |
| Browser Runtime | შესრულების გარემო, Engine და დამატებითი შესაძლებლობები |
| Function Invocation | ფუნქციის გამოძახება |
| Return Value | ფუნქციის მიერ დაბრუნებული მნიშვნელობა |

## 9. დამოუკიდებელი სავარჯიშოები

### Exercise 1

რას დაბეჭდავს კოდი?

```js
console.log('A');
console.log('B');
console.log('C');
```

<details>
<summary>პასუხი</summary>

`A`, `B`, `C` — სინქრონული თანმიმდევრობა.

</details>

### Exercise 2

```js
function run() {
    console.log('Inside');
}
console.log('Start');
console.log(run());
console.log('End');
```

<details>
<summary>პასუხი</summary>

`Start`, `Inside`, `undefined`, `End`. შიდა დაბეჭდვა და ფუნქციის Return Value სხვადასხვა მოქმედებაა.

</details>

### Exercise 3

```js
print();
var score = 50;
print();
function print() {
    console.log(score);
}
```

<details>
<summary>პასუხი</summary>

`undefined`, `50`. Function Declaration მზად არის პირველ გამოძახებამდე, ხოლო `score`-ის მინიჭება მოგვიანებით სრულდება.

</details>

### Exercise 4 — დამატებითი საკითხი

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
```

<details>
<summary>პასუხი</summary>

`A`, `C`, `B`. Timer Callback მიმდინარე სინქრონული კოდის შემდეგ სრულდება.

</details>

### Exercise 5

Single Threaded ნიშნავს თუ არა, რომ მთელი ბრაუზერი მხოლოდ ერთ ნაკადზე მუშაობს?

<details>
<summary>პასუხი</summary>

არა. JavaScript-ის ერთი შესრულების ნაკადი არ განსაზღვრავს მთელი Browser Runtime-ის ნაკადების რაოდენობას.

</details>

## Key Takeaways

- Single Threaded აღწერს შესრულების ნაკადების რაოდენობას.
- Synchronous აღწერს მოქმედებების შესრულების ქცევას.
- JavaScript-ის ერთ ნაკადში სინქრონული კოდი თანმიმდევრულად სრულდება.
- JavaScript Engine და მთელი Browser Runtime ერთი და იგივე არ არის.
- ერთი ნაკადი ასინქრონული მუშაობის შესაძლებლობას არ გამორიცხავს.
- Event Loop-ისა და Execution Stack-ის დეტალები შემდეგი სწავლის ეტაპებია.

**Next lecture:** Lecture 15 — Function Invocation and the Execution Stack.
