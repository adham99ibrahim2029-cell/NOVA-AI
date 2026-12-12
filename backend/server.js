const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    engine: "Hybrid AI Engine",
    status: "Online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NOVA AI running on port ${PORT}`);
});
