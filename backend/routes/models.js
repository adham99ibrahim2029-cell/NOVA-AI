
const express = require("express");

const router = express.Router();

const models = {
  openai: [
    {
      id: "gpt-4o",
      name: "GPT-4o",
      capabilities: ["chat", "vision"]
    },
    {
      id: "gpt-4o-mini",
      name: "GPT-4o Mini",
      capabilities: ["chat"]
    }
  ],

  anthropic: [
    {
      id: "claude-sonnet-4-5",
      name: "Claude Sonnet",
      capabilities: ["chat", "coding"]
    }
  ],

  google: [
    {
      id: "gemini-2.5-flash",
      name: "Gemini Flash",
      capabilities: ["chat", "vision"]
    }
  ]
};

// Get all models
router.get("/", (req, res) => {
  const result = Object.entries(models).flatMap(
    ([provider, items]) =>
      items.map(model => ({
        provider,
        ...model
      }))
  );

  res.json({
    success: true,
    total: result.length,
    models: result
  });
});

// Get models by provider
router.get("/:provider", (req, res) => {
  const provider = req.params.provider;

  if (!models[provider]) {
    return res.status(404).json({
      success: false,
      error: "Provider not found"
    });
  }

  res.json({
    success: true,
    provider,
    models: models[provider]
  });
});

module.exports = router;
