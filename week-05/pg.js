const settings = [
  { key: "theme", value: "dark" },
  { key: "volume", value: 0 },
  { key: "notifications", value: false },
  { key: "username", value: "" },
  { key: "language" },
  { key: "country", value: null },
];

function normalizeSettings(settings, defaultValue = "Not specified") {
  const obj = [];

  for (let i = 0; i < settings.length; i++) {
    obj.push(typeof settings[i].value);
  }

  return obj;
}

console.log(normalizeSettings(settings));
