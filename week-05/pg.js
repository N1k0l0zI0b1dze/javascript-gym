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

  return typeof updatedPlayer.stats[stat];
}

const updated = updatePlayerStats(player, "ex", 5);

console.log(updated);
