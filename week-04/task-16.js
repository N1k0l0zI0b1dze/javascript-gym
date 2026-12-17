// წარმოიდგინე ონლაინ მაღაზია, რომელსაც სხვადასხვა მომხმარებლისთვის განსხვავებული ფასდაკლების სისტემა აქვს.

// შექმენი ფუნქცია createPriceCalculator.
// მოთხოვნები
// - ფუნქციამ მიიღოს ფასდაკლების პროცენტი (discount).
// - თუ პროცენტი არ გადაეცა, გამოიყენოს 0.
// - ფუნქციამ დააბრუნოს სხვა ფუნქცია, რომელიც მიიღებს პროდუქტის ფასს და გამოთვლის საბოლოო ფასს ფასდაკლების გათვალისწინებით.
// - შესაძლებელი უნდა იყოს რამდენიმე დამოუკიდებელი ფასის კალკულატორის შექმნა.
// - თითოეულ კალკულატორს საკუთარი ფასდაკლების პროცენტი უნდა ჰქონდეს.
// - არ გამოიყენო გლობალური ცვლადი ფასდაკლების შესანახად.

function createPriceCalculator(discount = 0) {
  return function (price) {
    let priceCalculator = price * (discount / 100);

    return price - priceCalculator;
  };
}

const regularPrice = createPriceCalculator();
const memberPrice = createPriceCalculator(10);
const vipPrice = createPriceCalculator(20);

console.log(regularPrice(100));
// 100

console.log(memberPrice(100));
// 90

console.log(vipPrice(100));
// 80

console.log(memberPrice(500));
// 450

console.log(vipPrice(500));
// 400

console.log(regularPrice(500));
// 500

console.log(typeof vipPrice);
// "function"
