
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "src/public")));

app.use("/", require("./src/routes"));

app.listen(PORT, "0.0.0.0", () => {
    console.log(`CloudOps running at http://localhost:${PORT}`);
});

module.exports = app;
