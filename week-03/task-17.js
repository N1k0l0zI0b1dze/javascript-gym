// მოცემულია თამაშის მოთამაშის ინვენტარი:
// const inventory = {
//   gold: 100,
//   potions: 5,
//   arrows: 20
// };

// შექმენი ფუნქცია addItem, რომელიც ინვენტარში ნივთის რაოდენობას გაზრდის.
// მოთხოვნები
// - თუ ნივთი უკვე არსებობს, გაზარდე მისი რაოდენობა.
// - თუ ნივთი არ არსებობს, დაამატე ინვენტარში.
// - თუ რაოდენობა არ გადაეცა, გამოიყენე 1.
// - შეცვალე თავდაპირველი ობიექტი.
// - დააბრუნე ნივთის განახლებული რაოდენობა.

const inventory = {
  gold: 100,
  potions: 5,
  arrows: 20,
};

function addItem(inventory, item, quantity = 1) {
  if (inventory[item]) {
    inventory[item] += quantity;
  } else {
    inventory[item] = quantity;
  }

  return inventory[item];
}

console.log(addItem(inventory, "gold", 50));
// 150

console.log(addItem(inventory, "potions"));
// 6

console.log(addItem(inventory, "swords", 2));
// 2

console.log(addItem(inventory, "arrows", 0));
// 20

console.log(inventory);
// { gold: 150, potions: 6, arrows: 20, swords: 2 }
