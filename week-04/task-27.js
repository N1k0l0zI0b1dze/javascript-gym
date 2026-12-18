// შექმენი ფუნქცია createFormatter(prefix, suffix), რომელიც დააბრუნებს ახალ ფუნქციას.

// მოთხოვნები:
// - prefix — ტექსტის დასაწყისში დასამატებელი მნიშვნელობა (Default: "").
// - suffix — ტექსტის ბოლოში დასამატებელი მნიშვნელობა (Default: "").
// - დაბრუნებულმა ფუნქციამ უნდა მიიღოს ნებისმიერი რაოდენობის არგუმენტი.
// - დაამუშაოს მხოლოდ string ტიპის მნიშვნელობები.
// - თითოეულ ტექსტს დაუმატოს შესაბამისი prefix და suffix.
// - დააბრუნოს დამუშავებული ტექსტების მასივი.
// - არ გამოიყენო გლობალური ცვლადები.

function createFormatter(prefix = "", suffix = "") {
  return function (...args) {
    const arr = [];
    for (let i = 0; i < args.length; i++) {
      if (typeof args[i] === "string") {
        arr.push(prefix + args[i] + suffix);
      }
    }

    return arr;
  };
}

const formatWarning = createFormatter("[WARNING] ", "!");
const formatSuccess = createFormatter("[SUCCESS] ", ".");
const formatNormal = createFormatter();

console.log(formatWarning("Low battery", "Connection lost"));
// ["[WARNING] Low battery!", "[WARNING] Connection lost!"]

console.log(formatSuccess("Saved", 25, false, "Updated"));
// ["[SUCCESS] Saved.", "[SUCCESS] Updated."]

console.log(formatNormal("Hello", "World"));
// ["Hello", "World"]

console.log(formatWarning());
// []

console.log(formatNormal(10, false, null));
// []
