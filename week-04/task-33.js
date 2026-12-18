// შექმენი ფუნქცია createShoppingList(owner), რომელიც დააბრუნებს ობიექტს ოთხი მეთოდით:
// - addItem(...items) — დაამატებს მხოლოდ string ტიპის მნიშვნელობებს და დააბრუნებს სიის სიგრძეს.
// - removeLast() — წაშლის და დააბრუნებს ბოლო ელემენტს. ცარიელი სიის შემთხვევაში დააბრუნებს "List is empty"-ს.
// - getItems() — დააბრუნებს მასივის დამოუკიდებელ ასლს.
// - getSummary() — დააბრუნებს ობიექტს მფლობელის სახელითა და პროდუქტების რაოდენობით.
// დამატებითი მოთხოვნები
// - მფლობელის ნაგულისხმევი სახელია "Guest".
// - თითოეულ სიას დამოუკიდებელი მდგომარეობა უნდა ჰქონდეს.
// - მასივი გარედან პირდაპირ ხელმისაწვდომი არ უნდა იყოს.
// - არ გამოიყენო გლობალური ცვლადები ან Function Properties.

function createShoppingList(owner = "Guest") {
  const list = [];
  const obj = {
    addItem: function addItem(...items) {
      for (let i = 0; i < items.length; i++) {
        if (typeof items[i] === "string") {
          list.push(items[i]);
        }
      }
      return list.length;
    },
    removeLast: function removeLast() {
      if (list.length === 0) {
        return "List is empty";
      } else return list.pop();
    },
    getItems: function getItems() {
      const listCopy = [...list];

      return listCopy;
    },
    getSummary: function getSummary() {
      const summaryObj = {
        owner: owner,
        count: list.length,
      };

      return summaryObj;
    },
  };

  return obj;
}

const listA = createShoppingList("Nick");
const listB = createShoppingList();

console.log(listA.addItem("Milk", "Bread", 25, false));
// 2

console.log(listB.addItem("Apple"));
// 1

console.log(listA.addItem("Cheese"));
// 3

console.log(listA.removeLast());
// "Cheese"

console.log(listA.getItems());
// ["Milk", "Bread"]

console.log(listA.getSummary());
// { owner: "Nick", count: 2 }

console.log(listB.getSummary());
// { owner: "Guest", count: 1 }

const items = listA.getItems();
items.push("Chocolate");

console.log(listA.getItems());
// ["Milk", "Bread"]

console.log(listB.removeLast());
// "Apple"

console.log(listB.removeLast());
// "List is empty"

console.log(listA.items);
// undefined
