// მოცემულია გლობალური ცვლადი:
// const multiplier = 10;

// შექმენი ფუნქცია, რომელიც შექმნისთანავე შესრულდება და გამოთვლის რიცხვების ჯამს, შემდეგ კი გაამრავლებს ლოკალურ multiplier-ზე.
// მოთხოვნები
// - ფუნქციამ მიიღოს ნებისმიერი რაოდენობის რიცხვი.
// - ფუნქციის შიგნით შექმენი ლოკალური multiplier, მნიშვნელობით 2.
// - გამოთვალე გადაცემული რიცხვების ჯამი.
// - მიღებული ჯამი გაამრავლე ლოკალურ multiplier-ზე.
// - დაბრუნებული შედეგი შეინახე result ცვლადში.
// - ფუნქცია შექმნისთანავე გამოიძახე არგუმენტებით 5, 10, 15.
// - გლობალური multiplier უცვლელი დატოვე.

const multiplier = 10;

const result = (function (...args) {
  const multiplier = 2;
  let sum = 0;

  for (let i = 0; i < args.length; i++) {
    sum += args[i];
  }

  return sum * multiplier;
})(5, 10, 15);

console.log(result);
// 60

console.log(multiplier);
// 10

console.log(typeof result);
// "number"
