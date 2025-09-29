// server.js
const express = require("express");
const app = express();

// Root route ("/")
app.get("/", (req, res) => {
  res.send("Welcome to my backend API! 🚀");
});

// About route ("/about")
app.get("/about", (req, res) => {
  res.send("This is the About page of my backend.");
});

// Contact route ("/contact")
app.get("/contact", (req, res) => {
  res.send("You can contact me at: contact@example.com");
});

// Users route ("/users")
app.get("/users", (req, res) => {
  res.send([
    { id: 1, name: "Najim Alam" },
    { id: 2, name: "Murena" },
  ]);
});

// Services route ("/services")
app.get("/services", (req, res) => {
  res.send("We provide Web Development and Business Solutions!");
});

// Start server
app.listen(8000, () => {
  console.log(`Server running on http://localhost:8000`);
});

