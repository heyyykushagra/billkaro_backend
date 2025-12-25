console.log(">>> app.js file START <<<");

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

console.log(">>> calling connectDB <<<");
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));

console.log(">>> app.js EXPORT <<<");

module.exports = app;
app.use("/api/party", require("./routes/party.routes"));
