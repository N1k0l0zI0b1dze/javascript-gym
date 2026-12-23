const numbers = [1, 2, 3];

const first = Object.getPrototypeOf(numbers);
const second = Object.getPrototypeOf(first);
const third = Object.getPrototypeOf(second);

console.log(first); // Array.prototype
console.log(second); // Object.prototype
console.log(third); // null
