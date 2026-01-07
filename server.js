const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

app.use("/", require("./routes/auth"));
app.use("/admin", require("./routes/admin"));
app.use("/certificate", require("./routes/certificate"));

app.listen(process.env.PORT, () =>
  console.log("Server running on port " + process.env.PORT)
);
