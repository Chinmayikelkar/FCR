require("dotenv").config();
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const hostelModel = require("./models/hostelModel");

const app = express();

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Test database connection on startup
hostelModel.testConnection().then((success) => {
  if (success) {
    console.log("✅ Database connection established");
  } else {
    console.log("❌ Database connection failed");
  }
});

// Routes
app.use("/", require("./routes/index"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
