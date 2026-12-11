// მოცემულია მომხმარებლის ობიექტი:
// const user = {
//   name: "Nick",
//   age: 22,
//   city: "Tbilisi"
// };

// დაამატე ამ ობიექტს ორი Method — introduce და haveBirthday.

// მოთხოვნები:
// - introduce() აბრუნებს მომხმარებლის სახელს, ასაკსა და ქალაქს ერთ String-ში.
// - haveBirthday() ზრდის მომხმარებლის ასაკს ერთით და აბრუნებს განახლებულ ასაკს.
// - Method-ების შიგნით პირდაპირ არ გამოიყენო user ცვლადი.
// - ახალი ობიექტი არ შექმნა.

const user = {
  name: "Nick",
  age: 22,
  city: "Tbilisi",
  introduce: function introduce() {
    return `My name is ${this.name}, I am ${this.age} and I live in ${this.city}.`;
  },
  haveBirthday: function haveBirthDay() {
    return ++this.age;
  },
};

console.log(user.introduce());
// "My name is Nick, I am 22 and I live in Tbilisi."

console.log(user.haveBirthday());
// 23

console.log(user.haveBirthday());
// 24

console.log(user.introduce());
// "My name is Nick, I am 24 and I live in Tbilisi."

console.log(user.age);
// 24
