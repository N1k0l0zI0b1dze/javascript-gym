# Lecture 19 — What About Asynchronous Callbacks?

> JavaScript: Understanding the Weird Parts — Anthony Alicea
>
> Section 2 — Execution Contexts and Lexical Environments

## 1. მთავარი შეკითხვა

თუ JavaScript-ის ძირითადი შესრულების ნაკადი (Main Thread) ერთია და ჩვეულებრივი კოდი სინქრონულად სრულდება, როგორ იმართება ტაიმერები, მომხმარებლის მოვლენები და HTTP Requests?

**პასუხი:** JavaScript მუშაობს Runtime Environment-ში. ბრაუზერს შეუძლია გარე მოქმედებების მართვა ისე, რომ JavaScript-ის მიმდინარე კოდი მათ დასრულებას არ დაელოდოს. შესაბამისი Callback მოგვიანებით სრულდება JavaScript-ის ნაკადში.

## 2. ტერმინოლოგია

| ტერმინი | განმარტება |
|---|---|
| Synchronous | მიმდინარე სინქრონული მოქმედება სრულდება მომდევნოზე გადასვლამდე. |
| Asynchronous | მოქმედების შედეგის მოგვიანებით დამუშავების შესაძლებლობა მიმდინარე კოდის აუცილებელი დაბლოკვის გარეშე. |
| Single Threaded | ერთი შესრულების ნაკადი მოცემულ JavaScript agent-ში. |
| Call Stack | მიმდინარე შესრულების კონტექსტების სტეკი. |
| Execution Context | კოდის შესრულებისთვის საჭირო მდგომარეობა და ინფორმაცია. |
| Web APIs | ბრაუზერის მიერ მოწოდებული პროგრამული შესაძლებლობები, მაგალითად ტაიმერები და DOM Events. |
| Callback | ფუნქცია, რომელიც სხვა კოდს გადაეცემა შემდგომში გამოსაძახებლად; შეიძლება სინქრონულიც იყოს. |
| Event / Task Queue | შესასრულებლად მომლოდინე დავალებების რიგი (გამარტივებული მოდელი). |
| Event Loop | Runtime-ის მექანიზმი, რომელიც დავალებების შესრულებას კოორდინაციას უწევს. |
| Event Listener | მოვლენის დასამუშავებლად რეგისტრირებული ფუნქცია. |
| Blocking | მიმდინარე სამუშაოთი სხვა სამუშაოს შესრულების შეფერხება. |
| Run-to-completion | მიმდინარე ჩვეულებრივი სინქრონული სამუშაო სრულდება, სანამ სხვა მომლოდინე დავალება დაიწყება. |
| LIFO | Last In, First Out — ბოლოს დამატებული პირველი გამოდის. |
| FIFO | First In, First Out — პირველად დამატებული პირველი გამოდის. |

## 3. JavaScript Engine vs Browser Runtime

JavaScript Engine ბრაუზერის მხოლოდ ერთი ნაწილია. ბრაუზერს ასევე აქვს ქსელური ოპერაციების, ტაიმერების, მოვლენებისა და გვერდის გამოსახვის მექანიზმები.

რესტორნის ანალოგია:

- JavaScript Engine — ერთი მზარეული, რომელიც მიმდინარე კერძს ამზადებს.
- Web APIs — დამხმარე თანამშრომლები, რომლებიც გარე სამუშაოს მართავენ.
- Task Queue — მომლოდინე შეკვეთების რიგი.
- Event Loop — სამუშაოს კოორდინაციის მექანიზმი.
- Callback — ინსტრუქცია, რომელიც მოგვიანებით უნდა შესრულდეს.

```mermaid
flowchart TD
    A[JavaScript / Call Stack] -->|Register timer or listener| B[Browser APIs]
    B -->|Task becomes ready| C[Task Queue]
    C --> D[Event Loop]
    D -->|When current work finishes| A
```

დიაგრამა გამარტივებულია: ბრაუზერში არსებობს რამდენიმე task queue და ცალკე microtask queue.

## 4. setTimeout — მთავარი მაგალითი

```javascript
console.log('A');

setTimeout(function callback() {
    console.log('B');
}, 1000);

console.log('C');
```

Output:

```text
A
C
B
```

### შესრულების თანმიმდევრობა

| ეტაპი | Call Stack / მოქმედება | ტაიმერი ან რიგი | Output |
|---|---|---|---|
| 1 | Global code იწყება | — | — |
| 2 | console.log('A') | — | A |
| 3 | setTimeout() რეგისტრირდება | ტაიმერის ათვლა | — |
| 4 | setTimeout() სრულდება | ტაიმერი გრძელდება | — |
| 5 | console.log('C') | ტაიმერი გრძელდება | C |
| 6 | გლობალური კოდი სრულდება | ტაიმერი ან მზადმყოფი task | — |
| 7 | შესაბამისი task შეირჩევა და callback გამოიძახება | რიგიდან ამოღება | B |
| 8 | callback სრულდება | — | — |

ცხრილში ნაჩვენებია ჩვეულებრივი სწრაფი სკრიპტის შემთხვევა. თუ სინქრონული კოდი დიდხანს მუშაობს, ტაიმერი შეიძლება მანამდეც ამოიწუროს, მაგრამ callback მაინც ვერ შეწყვეტს მიმდინარე სამუშაოს.

**setTimeout()-ის გამოძახება ≠ callback-ის გამოძახება.**

`setTimeout()` ტაიმერს არეგისტრირებს და ბრუნდება. მისთვის გადაცემული ფუნქცია მოგვიანებით გამოიძახება.

## 5. რატომ არ ნიშნავს 0 ms დაუყოვნებლივ შესრულებას?

```javascript
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
```

Output: `A, C, B`

`0` არის მოთხოვნილი დაყოვნება და არა შესრულების გარანტირებული დრო. ბრაუზერმა შეიძლება დამატებითი დაყოვნება გამოიყენოს. მიმდინარე სინქრონული სამუშაო აუცილებლად უნდა დასრულდეს.

**0 ms ≠ Immediate Execution**

## 6. Call Stack vs Task Queue

| Call Stack | Task Queue |
|---|---|
| მიმდინარე შესრულების კონტექსტები | მომლოდინე დავალებები |
| LIFO | FIFO პრინციპი ერთ რიგში |
| Push / Pop | Enqueue / Dequeue |
| განსაზღვრავს რა სრულდება ახლა | შეიცავს მოგვიანებით შესასრულებელ სამუშაოს |

```text
Stack:                  Queue:
  C <- Top              Front -> A -> B -> C <- Rear
  B
  A

Removal: C, B, A        Removal: A, B, C
```

Event Loop მიმდინარე სინქრონულ ფუნქციას შუაში არ წყვეტს ახალი timer callback-ის გამოსაძახებლად. გამარტივებულად, როდესაც მიმდინარე სამუშაო დასრულებულია, Runtime ირჩევს მზადმყოფ დავალებას და იწყებს მის შესრულებას.

## 7. ჩვეულებრივი Function Invocation vs Callback Registration

```javascript
function b() {
    console.log('B');
}

function a() {
    b();
    console.log('A');
}

a();
console.log('C');
```

Output: `B, A, C`

`b()` დაუყოვნებლივ გამოიძახება. `a()` აგრძელებს მუშაობას მისი დასრულების შემდეგ.

```javascript
function b() {
    console.log('B');
}

function a() {
    setTimeout(b, 0);
    console.log('A');
}

a();
console.log('C');
```

Output: `A, C, B`

`b` გადაცემულია როგორც ფუნქციის მნიშვნელობა, ხოლო `b()` არის ფუნქციის უშუალო გამოძახება. Callback-ის ზოგადი ცნება თავისთავად ასინქრონულობას არ გულისხმობს; ამ მაგალითში დაყოვნებას `setTimeout` განსაზღვრავს.

## 8. ლექტორის მაგალითი — Main Thread Blocking

ლექციაში გამოყენებული მაგალითის გამარტივებული რეკონსტრუქცია:

```javascript
function longRunningFunction() {
    const start = Date.now();
    while (Date.now() - start < 3000) {
        // განზრახ ვაკავებთ ძირითად ნაკადს
    }
    console.log('Function finished');
}

function clickHandler() {
    console.log('Click!');
}

document.addEventListener('click', clickHandler);
longRunningFunction();
console.log('Global code finished');
```

თუ მომხმარებელი ამ სამი წამის განმავლობაში დააკლიკებს და click მოვლენა შემდგომ დამუშავდება:

```text
Function finished
Global code finished
Click!
```

Click Handler ვერ შეწყვეტს მიმდინარე სინქრონულ ფუნქციას. მძიმე გამოთვლებმა შეიძლება UI-ის რეაგირება და rendering შეაფერხოს. ეს არის **Main Thread Blocking**.

ეს კოდი მხოლოდ სასწავლო დემონსტრაციაა და არა Production-ისთვის რეკომენდებული დაყოვნების მეთოდი.

## 9. Asynchronous Callbacks + Return Value

```javascript
function a() {
    console.log('A');
    setTimeout(() => console.log('B'), 0);
}

console.log(a());
console.log('C');
```

Output:

```text
A
undefined
C
B
```

1. `a()` ბეჭდავს A-ს.
2. არეგისტრირებს ტაიმერს.
3. სრულდება `return`-ის გარეშე და აბრუნებს `undefined`-ს.
4. გარე `console.log` ბეჭდავს დაბრუნებულ მნიშვნელობას.
5. გლობალური კოდი ბეჭდავს C-ს.
6. ტაიმერის callback მოგვიანებით ბეჭდავს B-ს.

Callback-ის Return Value ავტომატურად არ არის მისი დამრეგისტრირებელი ფუნქციის Return Value.

## 10. Asynchronous Callbacks + Scope Chain

```javascript
var x = 10;
setTimeout(() => console.log(x), 0);
x = 20;
console.log(x);
x = 30;
```

Output: `20, 30`

Callback შესრულებისას კითხულობს შესაბამისი Binding-ის მიმდინარე მნიშვნელობას. ამ მაგალითში `x` უკვე 30-ია. Scope Chain კვლავ ფუნქციის ლექსიკური განსაზღვრის მიხედვით მუშაობს და არა გამოძახების დროის მიხედვით.

## 11. რამდენიმე ტაიმერი

```javascript
setTimeout(() => console.log('A'), 2000);
setTimeout(() => console.log('B'), 1000);
console.log('C');
```

ჩვეულებრივ, აქტიურ ბრაუზერში მოკლე საწყისი სკრიპტის პირობებში: `C, B, A`.

რეგისტრაციის თანმიმდევრობა და შესრულებისთვის მზადყოფნის თანმიმდევრობა განსხვავებული ცნებებია. ზუსტი დრო დამოკიდებულია Runtime-ის მდგომარეობაზე.

## 12. თანამედროვე ტექნიკური დაზუსტებები (ლექციის დამატება)

- Asynchronous არ ნიშნავს აუცილებლად Parallel Execution-ს. რამდენიმე მოქმედების პროგრესი შეიძლება გადაიკვეთოს მათი ერთდროული შესრულების გარეშეც.
- Event Loop და ტაიმერები Runtime-ის შესაძლებლობებია, არა ECMAScript ენის უშუალო ნაწილი.
- ბრაუზერს შეიძლება ჰქონდეს რამდენიმე task queue. ყველა სახის მოვლენის მიმართ ერთი უნივერსალური FIFO რიგის წარმოდგენა გამარტივებაა.
- Promise reactions და `queueMicrotask` იყენებს microtask-ებს. ჩვეულებრივ microtask checkpoint-ზე მომლოდინე microtask-ები მუშავდება მომდევნო task-მდე.
- Web Workers-ს შეუძლია ცალკე JavaScript შესრულების გარემოში მუშაობა. ძირითადი ნაკადის Single Threaded მოდელი არ ნიშნავს მთელი ბრაუზერის ერთნაკადიანობას.

Microtask Queue, Promises და async/await-ის დეტალები ამ ლექციის ფარგლებს სცდება და მოგვიანებით განვიხილავთ.

## 13. კოდის ანალიზის ალგორითმი

1. გაარჩიე მიმდინარე სინქრონული ინსტრუქციები.
2. ტაიმერის რეგისტრაციისას callback ცალკე ჩაინიშნე — ჯერ არ შეასრულო.
3. დაასრულე მიმდინარე ფუნქციები და გლობალური კოდი; გაითვალისწინე Return Values.
4. გაარჩიე მზადმყოფი callback-ები მათი შესრულების თანმიმდევრობით.
5. ცვლადები წაიკითხე callback-ის რეალური შესრულების მომენტში შესაბამისი Scope Chain-ის მიხედვით.

ეს ალგორითმი მარტივი timer მაგალითებისთვისაა; Promise-ების დამატებისას microtask-ებიც უნდა გაითვალისწინო.

## 14. დამოუკიდებელი სავარჯიშოები

### Exercise 1

```javascript
setTimeout(() => console.log(1), 0);
console.log(2);
```

<details>
<summary>პასუხი</summary>

`2, 1` — სინქრონული კოდი სრულდება callback-მდე.

</details>

### Exercise 2

```javascript
function b() {
    console.log('B');
}
setTimeout(b, 0);
b();
console.log('A');
```

<details>
<summary>პასუხი</summary>

`B, A, B` — პირველი B უშუალო გამოძახებაა, მეორე კი ტაიმერის callback.

</details>

### Exercise 3

```javascript
function a() {
    setTimeout(() => console.log(10), 0);
    return 20;
}
console.log(a());
console.log(30);
```

<details>
<summary>პასუხი</summary>

`20, 30, 10` — a() არ ელოდება ტაიმერს.

</details>

### Exercise 4

```javascript
var x = 5;
function a() {
    var x = 10;
    setTimeout(() => console.log(x), 0);
    x = 15;
    console.log(x);
}
a();
console.log(x);
```

<details>
<summary>პასუხი</summary>

`15, 5, 15` — callback-ს წვდომა აქვს a-ს ლოკალურ Binding-ზე, მიუხედავად იმისა, რომ a() უკვე დასრულდა. ეს Closures-ის მომავალი თემის წინასწარი მაგალითია.

</details>

## 15. Master Cheat Sheet

| კონცეფცია | დასამახსოვრებელი |
|---|---|
| Call Stack | რა სრულდება ახლა? |
| Web APIs | რა გარე შესაძლებლობებს ვიყენებთ? |
| Task Queue | რა ელოდება შესრულებას? |
| Event Loop | როდის შეიძლება შემდეგი სამუშაო დაიწყოს? |
| Callback | რომელი ფუნქცია უნდა გამოიძახოს სხვა კოდმა? |
| setTimeout | არეგისტრირებს ტაიმერს; არ ბლოკავს მიმდინარე კოდს. |
| 0 ms | არ ნიშნავს დაუყოვნებლივ შესრულებას. |
| Main Thread Blocking | ხანგრძლივი სინქრონული სამუშაო აყოვნებს შემდეგ დავალებებს. |
| Scope Chain | სახელი იძებნება ლექსიკური გარემოების მიხედვით. |
| Return Value | ჩვეულებრივი ფუნქცია return-ის გარეშე აბრუნებს undefined-ს. |

**JavaScript არ ელოდება ტაიმერს — ტაიმერის Callback ელოდება JavaScript-ის მიმდინარე სამუშაოს დასრულებას.**

## 16. სასწავლო პროგრესი

- პირველი ტესტი: 2/6.
- შეცდომები: №1, №2, №3, №6 — ტაიმერის რეგისტრაციისა და callback-ის შესრულების ერთმანეთში აღრევა.
- განმეორებითი ტესტი: 6/6.
- შედეგი: +4 სწორი პასუხი.

Section 2-ის ვიდეოლექციები დასრულებულია. შემდეგი ეტაპი: Quiz 1 — Scope და გაერთიანებული პრაქტიკული გამეორება, მათ შორის მე-15–17 ლექციების დარჩენილი შვიდი შეცდომა.
