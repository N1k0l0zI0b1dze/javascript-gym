// მოცემულია სპორტსმენის ვარჯიშების ისტორია.

// დაწერე ფუნქცია:
// function getTrainingSummary(sessions, minDuration = 0) {

// }

// პირობები
// - გაითვალისწინე მხოლოდ დასრულებული ვარჯიშები.
// - ვარჯიშის ხანგრძლივობა უნდა იყოს minDuration-ის ტოლი ან მეტი.
// - გამოთვალე ვარჯიშების რაოდენობა.
// - გამოთვალე ჯამური ხანგრძლივობა წუთებში.
// - დააბრუნე შესაბამისი ვარჯიშების ტიპების მასივი იმავე თანმიმდევრობით.
// - თავდაპირველი მასივი არ უნდა შეიცვალოს.

const sessions = [
  { type: "Gi", duration: 90, completed: true },
  { type: "No-Gi", duration: 120, completed: true },
  { type: "Wrestling", duration: 60, completed: false },
  { type: "Gi", duration: 45, completed: true },
  { type: "Open Mat", duration: 180, completed: true },
  { type: "No-Gi", duration: 30, completed: false },
];

function getTrainingSummary(sessions, minDuration = 0) {
  const obj = { count: 0, totalDuration: 0, types: [] };

  for (let i = 0; i < sessions.length; i++) {
    if (sessions[i].completed === true && sessions[i].duration >= minDuration) {
      obj.count += 1;
      obj.totalDuration += sessions[i].duration;
      obj.types.push(sessions[i].type);
    }
  }

  return obj;
}

console.log(getTrainingSummary(sessions, 90));

// {
//   count: 3,
//   totalDuration: 390,
//   types: ["Gi", "No-Gi", "Open Mat"]
// }
