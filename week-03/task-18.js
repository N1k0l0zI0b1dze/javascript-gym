// შექმენი ფუნქცია analyzeScores, რომელიც მიიღებს ნებისმიერი რაოდენობის არგუმენტს და დააბრუნებს შედეგებს ობიექტის სახით.
// მოთხოვნები
// - გაითვალისწინე მხოლოდ number ტიპის მნიშვნელობები.
// - გამოთვალე ქულების ჯამი (total).
// - დაითვალე ვალიდური ქულების რაოდენობა (count).
// - გამოთვალე საშუალო არითმეტიკული (average).
// - თუ არცერთი ვალიდური ქულა არ გადაეცა, სამივე მნიშვნელობა უნდა იყოს 0.

function analyzeScores(...args) {
  const obj = { total: 0, count: 0, average: 0 };
  for (let i = 0; i < args.length; i++) {
    if (typeof args[i] === "number") {
      obj.total += args[i];
      obj.count += 1;
    }
  }
  if (obj.count) obj.average = obj.total / obj.count;

  return obj;
}

console.log(analyzeScores(10, 20, 30));
// { total: 60, count: 3, average: 20 }

console.log(analyzeScores(10, "20", 30, true));
// { total: 40, count: 2, average: 20 }

console.log(analyzeScores(0, 10));
// { total: 10, count: 2, average: 5 }

console.log(analyzeScores());
// { total: 0, count: 0, average: 0 }

console.log(analyzeScores("Hello", false));
// { total: 0, count: 0, average: 0 }
