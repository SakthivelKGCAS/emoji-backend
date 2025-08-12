// File: server.js (Backend)
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let emojiCounts = {
  like: 0,
  love: 0,
  laugh: 0,
  wow: 0,
  sad: 0,
  angry: 0
};

app.get("/reactions", (req, res) => {
  res.json(emojiCounts);
});

app.post("/react", (req, res) => {
  const { emoji } = req.body;
  if (emoji in emojiCounts) {
    emojiCounts[emoji]++;
    res.json({ success: true, emojiCounts });
  } else {
    res.status(400).json({ success: false, message: "Invalid emoji" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
