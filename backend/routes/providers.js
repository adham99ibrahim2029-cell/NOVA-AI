
const express = require("express");
const config = require("../config");

const router = express.Router();

const providers = {
  openai: {
    name: "OpenAI",
    baseURL: "https://api.openai.com/v1"
  },

  anthropic: {
    name: "Anthropic",
    baseURL: "https://api.anthropic.com"
  },

  google: {
    name: "Google AI",
    baseURL: "https://generativelanguage.googleapis.com"
  }
};

// List available providers
router.get("/", (req, res) => {
  res.json({
    success: true,
    providers: Object.entries(providers).map(
      ([id, provider]) => ({
        id,
        name: provider.name,
        configured: Boolean(
          config.providers[id]?.apiKey
        )
      })
    )
  });
});

// Check provider configuration
router.get("/:id", (req, res) => {
  const provider = providers[req.params.id];

  if (!provider) {
    return res.status(404).json({
      success: false,
      error: "Provider not found"
    });
  }

  res.json({
    success: true,
    id: req.params.id,
    name: provider.name,
    configured: Boolean(
      config.providers[req.params.id]?.apiKey
    )
  });
});

module.exports = router;
