
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authenticate = require("./middleware/auth");
const errorHandler = require("./middleware/error");

const aiRoutes = require("./routes/ai");
const providerRoutes = require("./routes/providers");
const modelRoutes = require("./routes/models");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/", (req, res) => {
  res.json({
    name: "NOVA AI",
    engine: "Hybrid AI Engine",
    status: "online",
    version: "1.0.0"
  });
});

// Protected API routes
app.use("/api", authenticate);

app.use("/api/ai", aiRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/models", modelRoutes);

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NOVA AI running on port ${PORT}`);
});
