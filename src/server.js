const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env")
});

console.log("ENV LOADED");

console.log(">>> importing app.js <<<");
const app = require("./app.js"); // 👈 .js explicitly
console.log(">>> app imported <<<");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
