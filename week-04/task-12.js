// მოცემულია თანამშრომლების მასივი:
// const employees = [
//   { name: "Nick", salary: 2000 },
//   { name: "Anna", salary: 3000 },
//   { name: "John", salary: 1500 }
// ];

// შექმენი ფუნქცია generateReport, რომელიც თანამშრომლების ხელფასების შესახებ ინფორმაციას დააბრუნებს.
// მოთხოვნები
// - გაითვალისწინე მხოლოდ ის თანამშრომლები, რომელთა ხელფასი მინიმალურ მოთხოვნილ ხელფასზე მეტია ან მისი ტოლია.
// - თუ მინიმალური ხელფასი არ გადაეცა, გამოიყენე 0.
// - გამოთვალე შერჩეული თანამშრომლების ხელფასების ჯამი.
// - დაითვალე მათი რაოდენობა.
// - იპოვე შერჩეულ თანამშრომლებს შორის ყველაზე მაღალი ხელფასი.
// - თუ არცერთი თანამშრომელი არ აკმაყოფილებს პირობას, სამივე მნიშვნელობა იყოს 0.
// - თავდაპირველი მასივი არ შეცვალო.

const employees = [
  { name: "Nick", salary: 2000 },
  { name: "Anna", salary: 3000 },
  { name: "John", salary: 1500 },
];

function generateReport(employees, minSalary = 0) {
  const obj = { total: 0, count: 0, highest: 0 };

  for (let i = 0; i < employees.length; i++) {
    if (employees[i].salary >= minSalary) {
      obj.total += employees[i].salary;
      obj.count += 1;
      obj.highest = Math.max(obj.highest, employees[i].salary);
    }
  }

  return obj;
}

console.log(generateReport(employees));
// { total: 6500, count: 3, highest: 3000 }

console.log(generateReport(employees, 2000));
// { total: 5000, count: 2, highest: 3000 }

console.log(generateReport(employees, 3000));
// { total: 3000, count: 1, highest: 3000 }

console.log(generateReport(employees, 5000));
// { total: 0, count: 0, highest: 0 }

console.log(generateReport([]));
// { total: 0, count: 0, highest: 0 }
