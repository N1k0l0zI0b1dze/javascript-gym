// ექსპერიმენტი №3 — გავაუმჯობესოთ extend()
// ახლა შენი ფუნქცია მხოლოდ ორ ობიექტს იღებს. Underscore.js-ის მსგავსად, გვინდა ნებისმიერი რაოდენობის ობიექტის მიღება შეეძლოს.
// მოსალოდნელი შედეგი
// {
//   name: "Nick",
//   age: 22,
//   wins: 10,
//   losses: 5,
//   sport: "Grappling",
//   country: "Georgia"
// }

const nick = {
  name: "Nick",
  age: 22,
};

const stats = {
  wins: 10,
  losses: 5,
};

const details = {
  sport: "Grappling",
  country: "Georgia",
};

function extend(target, ...sources) {
  for (let i = 0; i < sources.length; i++) {
    for (const key in sources[i]) {
      if (sources[i].hasOwnProperty(key)) {
        target[key] = sources[i][key];
      }
    }
  }

  return target;
}

extend(nick, stats, details);
