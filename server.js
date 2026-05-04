const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// This allows the Frontend to talk to the Backend
app.use(cors());

// This is the message the website will "grab"
app.get('/', (req, res) => {
  res.json({ message: "Hello Jay! Your server is working." });
});

app.listen(PORT, () => {
  console.log(`Kitchen is open on Port ${PORT}`);
});