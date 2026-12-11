// შექმენი ფუნქცია calculateTotal, რომელიც მიიღებს ნებისმიერი რაოდენობის რიცხვს და დააბრუნებს მათ ჯამს.

// მოთხოვნები:
// - ფუნქციას შეუძლია მიიღოს ნებისმიერი რაოდენობის Argument.
// - თუ არცერთი Argument არ გადაეცა, დააბრუნოს 0.
// - ჯამში მხოლოდ Number ტიპის მნიშვნელობები გაითვალისწინოს.
// - სხვა ტიპის მნიშვნელობები გამოტოვოს.

function calculateTotal(...args) {
  let sum = 0;

  for (let i = 0; i < args.length; i++) {
    if (typeof args[i] === "number") {
      sum += args[i];
    }
  }

  return sum;
}

console.log(calculateTotal(10, 20, 30));
// 60

console.log(calculateTotal(100, 50));
// 150

console.log(calculateTotal());
// 0

console.log(calculateTotal(10, "20", 30));
// 40

console.log(calculateTotal(10, false, null, 5));
// 15

console.log(calculateTotal(0, -10, 20));
// 10
