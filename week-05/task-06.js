// მოცემულია ობიექტი:
// const player = {
//   name: "Nick",
//   stats: {
//     wins: 10,
//     losses: 3,
//     draws: 2,
//   },
// };

// შექმენი ფუნქცია updatePlayerStats(player, stat, amount).
// პირობები
// - დააბრუნოს ახალი ობიექტი.
// - მითითებული სტატისტიკა გაზარდოს amount-ით.
// - თუ amount არ გადაეცა, გამოიყენოს 1.
// - თუ შესაბამისი სტატისტიკა არ არსებობს, შექმნას და მიანიჭოს amount.
// - თავდაპირველი ობიექტი და მისი stats უცვლელი დარჩეს.

const player = {
  name: "Nick",
  stats: {
    wins: 10,
    losses: 3,
    draws: 2,
  },
};

function updatePlayerStats(player, stat, amount = 1) {
  const updatedPlayer = { ...player };
  updatedPlayer.stats = { ...player.stats };

  if (typeof updatedPlayer.stats[stat] === "undefined") {
    updatedPlayer.stats[stat] = amount;
  } else {
    updatedPlayer.stats[stat] += amount;
  }

  return updatedPlayer;
}

const updated = updatePlayerStats(player, "wins", 5);

console.log(updated);
// { name: "Nick", stats: { wins: 15, losses: 3, draws: 2 } }

console.log(updatePlayerStats(player, "losses"));
// { name: "Nick", stats: { wins: 10, losses: 4, draws: 2 } }

console.log(updatePlayerStats(player, "knockouts", 3));
// { name: "Nick", stats: { wins: 10, losses: 3, draws: 2, knockouts: 3 } }

console.log(player.stats.wins); // 10

console.log(player === updated); // false
console.log(player.stats === updated.stats); // false
