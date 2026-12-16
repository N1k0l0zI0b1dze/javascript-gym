// მოცემულია მოთამაშის ობიექტი:
// const player = {
//   name: "Nick",
//   wins: 0,
//   losses: 0,

//   play: function (result) {
//     // Your code here
//   },

//   getStats: function () {
//     // Your code here
//   }
// };

// მოთხოვნები
// - play("win") — გაზარდოს მოგებების რაოდენობა და დააბრუნოს "Victory!".
// - play("loss") — გაზარდოს წაგებების რაოდენობა და დააბრუნოს "Defeat!".
// - ნებისმიერი სხვა მნიშვნელობის შემთხვევაში დააბრუნოს "Invalid result" და სტატისტიკა არ შეცვალოს.
// - getStats() — დააბრუნოს ახალი ობიექტი, რომელიც შეიცავს მოგებების, წაგებებისა და ჩატარებული თამაშების საერთო რაოდენობას.
// - მეთოდების შიგნით პირდაპირ არ გამოიყენო ობიექტის სახელი player.

const player = {
  name: "Nick",
  wins: 0,
  losses: 0,

  play: function (result) {
    if (result === "win") {
      this.wins += 1;
      this.total += 1;

      return "Victory";
    } else if (result === "loss") {
      this.losses += 1;
      this.total += 1;

      return "Defeat!";
    } else {
      return "Invalid result";
    }
  },

  getStats: function () {
    return { wins: this.wins, losses: this.losses, total: this.total };
  },
};
player.total = 0;

console.log(player.play("win"));
// "Victory!"

console.log(player.play("loss"));
// "Defeat!"

console.log(player.play("win"));
// "Victory!"

console.log(player.play("draw"));
// "Invalid result"

console.log(player.getStats());
// { wins: 2, losses: 1, total: 3 }
