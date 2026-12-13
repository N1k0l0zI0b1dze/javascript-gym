// მოცემულია გლობალური ცვლადი:
// var environment = "development";

// შენი დავალებაა შექმნა config ობიექტი სპეციალური ფუნქციის დახმარებით.
// მოთხოვნები
// - ფუნქცია შექმნისთანავე უნდა შესრულდეს.
// - ფუნქციის შიგნით შექმენი ლოკალური ცვლადი environment, მნიშვნელობით "production".
// - ფუნქციამ დააბრუნოს ობიექტი, რომელიც შეიცავს environment და debug Properties-ს.
// - თუ ლოკალური environment არის "production", debug უნდა იყოს false, სხვა შემთხვევაში — true.
// - ფუნქციის დაბრუნებული ობიექტი შეინახე config ცვლადში.
// - გლობალური environment უცვლელი უნდა დარჩეს.

var environment = "development";

const config = (function createConfig() {
  const environment = "production";

  return {
    environment: environment,
    debug: environment === "production" ? false : true,
  };
})();

console.log(config);
// { environment: "production", debug: false }

console.log(environment);
// "development"

console.log(typeof config);
// "object"
