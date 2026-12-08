// ამოცანა №4 — Nested Objects & References
// Medium–Hard
// 5–10 წუთი · Debugging Challenge
// მოცემულია შემდეგი კოდი:

// დავალება
// - განსაზღვრე ოთხივე console.log()-ის შედეგი კოდის გაშვების გარეშე.
// - ახსენი, რატომ მივიღეთ ასეთი შედეგი.
// - გამოასწორე ფუნქცია ისე, რომ თავდაპირველი ობიექტი და მისი address უცვლელი დარჩეს.
// - არ გამოიყენო Spread Syntax, Object.assign() ან JSON მეთოდები.
// ამოცანა მიზანმიმართულად ჰგავს შენს წინა ამოხსნას, თუმცა ამჯერად ერთი მნიშვნელოვანი დამატება გვაქვს — Nested Object.

const user = {
  name: "Nick",
  address: {
    city: "Tbilisi",
    country: "Georgia",
  },
};

function changeCity(user, city) {
  const newUser = {};

  newUser.name = user.name;
  newUser.address = user.address;

  newUser.address.city = city;

  return newUser;
}

const updatedUser = changeCity(user, "Batumi");

console.log(user.address.city);
console.log(updatedUser.address.city);

console.log(user === updatedUser);
console.log(user.address === updatedUser.address);
