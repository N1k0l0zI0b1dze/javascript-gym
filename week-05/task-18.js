// მოცემულია ორი ობიექტი.

// დავალება
// 1. დააყენე athlete ობიექტი fighter-ის Prototype-ად.
// 2. გამოიძახე getProfile() მეთოდი fighter-იდან.
// 3. შეცვალე fighter-ის sport მნიშვნელობა "Wrestling"-ით ისე, რომ athlete.sport უცვლელი დარჩეს.
// 4. შეამოწმე, არის თუ არა getProfile უშუალოდ fighter-ის საკუთარი Property.
// 5. წაშალე fighter-ის საკუთარი sport Property.
// 6. ხელახლა გამოიძახე getProfile().

const athlete = {
  sport: "Grappling",
  country: "Georgia",

  getProfile() {
    return `${this.name} | ${this.sport} | ${this.country}`;
  },
};

const fighter = {
  name: "Nick",
  age: 22,
};

Object.setPrototypeOf(fighter, athlete);

console.log(fighter.getProfile());

fighter.sport = "Wrestling";
console.log(fighter.sport);

console.log(fighter.hasOwnProperty("getProfile"));

delete fighter.sport;

console.log(fighter.getProfile());
