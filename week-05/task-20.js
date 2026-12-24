// დაწერე ფუნქცია, რომელიც ობიექტის საკუთარ და მემკვიდრეობით მიღებულ ჩამოთვლად (Enumerable) Properties-ს ერთმანეთისგან გამოყოფს.

// პირობები
// - own მასივში მოათავსე საკუთარი Property Keys.
// - inherited მასივში მოათავსე მემკვიდრეობით მიღებული Property Keys.
// - მეთოდებიც გაითვალისწინე.
// - დააბრუნე ახალი ობიექტი.
// - თავდაპირველი ობიექტი არ შეცვალო.

const athlete = {
  sport: "Grappling",
  country: "Georgia",
  getSport() {
    return this.sport;
  },
};

const fighter = {
  name: "Nick",
  age: 22,
  wins: 10,
};

Object.setPrototypeOf(fighter, athlete);

function inspectProperties(obj) {
  const object = {
    own: [],
    inherited: [],
  };

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      object.own.push(key);
    } else {
      object.inherited.push(key);
    }
  }

  return object;
}

console.log(inspectProperties(fighter));

// {
//   own: ["name", "age", "wins"],
//   inherited: ["sport", "country", "getSport"]
// }
