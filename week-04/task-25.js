// შექმენი ფუნქცია createTaskManager(), რომელიც დააბრუნებს ობიექტს სამი მეთოდით:
// - addTask(task) — დაამატებს დავალებას და დააბრუნებს დავალებების მიმდინარე რაოდენობას.
// - completeTask() — წაშლის პირველ დავალებას და დააბრუნებს წაშლილი დავალების მნიშვნელობას. თუ დავალებები აღარ არის, დააბრუნებს "No tasks".
// - getTasks() — დააბრუნებს მიმდინარე დავალებების მასივის ასლს.
// დამატებითი მოთხოვნები
// - დავალებების მასივი გარედან პირდაპირ ხელმისაწვდომი არ უნდა იყოს.
// - თითოეულ Task Manager-ს დამოუკიდებელი დავალებები უნდა ჰქონდეს.
// - არ გამოიყენო გლობალური ცვლადები ან Function Properties.
// - getTasks()-ით დაბრუნებული მასივის ცვლილებამ ორიგინალი მასივი არ უნდა შეცვალოს.

function createTaskManager() {
  const tasks = [];

  return {
    addTask: function addTask(task) {
      tasks.push(task);
      return tasks.length;
    },
    completeTask: function completeTask() {
      if (tasks.length === 0) {
        return "No tasks";
      }
      let deleted = tasks[0];
      tasks.shift();
      return deleted;
    },
    getTasks: function getTasks() {
      const copy = [...tasks];
      return copy;
    },
  };
}

const work = createTaskManager();
const personal = createTaskManager();

console.log(work.addTask("Fix bug"));
// 1

console.log(work.addTask("Review code"));
// 2

console.log(personal.addTask("Read book"));
// 1

console.log(work.completeTask());
// "Fix bug"

console.log(work.getTasks());
// ["Review code"]

console.log(personal.getTasks());
// ["Read book"]

const tasks = work.getTasks();

tasks.push("Unexpected task");

console.log(work.getTasks());
// ["Review code"]

console.log(work.completeTask());
// "Review code"

console.log(work.completeTask());
// "No tasks"

console.log(work.getTasks());
// []

console.log(work.tasks);
// undefined
