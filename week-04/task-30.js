// შექმენი ფუნქცია createScoreTracker(playerName), რომელიც დააბრუნებს ობიექტს სამი მეთოდით:
// - addScore(...scores) — მიიღებს ნებისმიერი რაოდენობის მნიშვნელობას, შეკრებს მხოლოდ number ტიპის მნიშვნელობებს და დააბრუნებს განახლებულ ქულას.
// - getScore() — დააბრუნებს ობიექტს მოთამაშის სახელითა და მიმდინარე ქულით.
// - reset() — გაანულებს მოთამაშის ქულას და დააბრუნებს 0-ს.
// დამატებითი მოთხოვნები
// - საწყისი ქულა არის 0.
// - მოთამაშის ნაგულისხმევი სახელია "Guest".
// - თითოეულ მოთამაშეს დამოუკიდებელი მდგომარეობა უნდა ჰქონდეს.
// - ქულა გარედან პირდაპირ ხელმისაწვდომი არ უნდა იყოს.
// - არ გამოიყენო გლობალური ცვლადები ან Function Properties.

function createScoreTracker(playerName = "Guest") {
  let score = 0;
  const obj = {
    addScore: function addScore(...scores) {
      for (let i = 0; i < scores.length; i++) {
        if (typeof scores[i] === "number") {
          score += scores[i];
        }
      }
      return score;
    },
    getScore: function getScore() {
      const playerObj = {
        name: playerName,
        score: score,
      };

      return playerObj;
    },
    reset: function reset() {
      score = 0;

      return score;
    },
  };

  return obj;
}

const playerA = createScoreTracker("Nick");
const playerB = createScoreTracker();

console.log(playerA.addScore(10, 20, "30", false));
// 30

console.log(playerB.addScore(5, 10));
// 15

console.log(playerA.addScore(20));
// 50

console.log(playerA.getScore());
// { name: "Nick", score: 50 }

console.log(playerB.getScore());
// { name: "Guest", score: 15 }

console.log(playerA.reset());
// 0

console.log(playerA.getScore());
// { name: "Nick", score: 0 }

console.log(playerB.getScore());
// { name: "Guest", score: 15 }

console.log(playerA.score);
// undefined
