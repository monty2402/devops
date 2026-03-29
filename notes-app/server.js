const express = require("express");
const app = express();

app.use(express.json());

let notes = [];

// Health check
app.get("/health", (req, res) => {
  res.send("OK");
});

// Get all notes
app.get("/notes", (req, res) => {
  res.json(notes);
});

// Add note
app.post("/notes", (req, res) => {
  const note = {
    id: notes.length + 1,
    text: req.body.text || "Empty note"
  };
  notes.push(note);
  res.json(note);
});

// Users endpoint
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Monty" },
    { id: 2, name: "DevOps Learner" }
  ]);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
