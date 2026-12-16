// შექმენი ფუნქცია analyzeText, რომელიც მიიღებს ნებისმიერი რაოდენობის არგუმენტს.
// მოთხოვნები
// - გაითვალისწინე მხოლოდ String ტიპის არგუმენტები.
// - დაითვალე მათი რაოდენობა.
// - გამოთვალე მათი სიმბოლოების საერთო რაოდენობა.
// - იპოვე ყველაზე გრძელი String.
// - თუ თანაბარი სიგრძის ტექსტები შეგხვდა, შეინარჩუნე პირველი.
// - შედეგი დააბრუნე ობიექტის სახით.

function analyzeText(...args) {
  const obj = { total: 0, totalCharacters: 0, longest: "" };

  for (let i = 0; i < args.length; i++) {
    if (typeof args[i] === "string") {
      obj.total += 1;
      obj.totalCharacters += args[i].length;
      if (args[i].length > obj.longest.length) {
        obj.longest = args[i];
      }
    }
  }

  return obj;
}

console.log(analyzeText("Hello", "JavaScript", "Hi"));
// { count: 3, totalLength: 17, longest: "JavaScript" }

console.log(analyzeText("Nick", 25, true, "Developer"));
// { count: 2, totalLength: 13, longest: "Developer" }

console.log(analyzeText("cat", "dog"));
// { count: 2, totalLength: 6, longest: "cat" }

console.log(analyzeText());
// { count: 0, totalLength: 0, longest: "" }

console.log(analyzeText(10, false, null));
// { count: 0, totalLength: 0, longest: "" }
