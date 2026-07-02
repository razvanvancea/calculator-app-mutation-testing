const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Optional explicit homepage route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/calculate", (req, res) => {
  const { number1, number2 } = req.body;

  const n1 = Number(number1);
  const n2 = Number(number2);

  if (isNaN(n1) || isNaN(n2)) {
    return res.status(400).json({
      error: "Both inputs must be valid numbers"
    });
  }

  res.json({
    sum: n1 + n2
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});