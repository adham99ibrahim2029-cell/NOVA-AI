
const express = require("express");
const config = require("../config");

const router = express.Router();

const providers = {
  openai: {
    name: "OpenAI",
    test: async (key) => fetch(
      "https://api.openai.com/v1/models",
      {
        headers: {
          Authorization: `Bearer ${key}`
        },
        signal: AbortSignal.timeout(10000)
      }
    )
  },

  anthropic: {
    name: "Anthropic",
    test: async (key) => fetch(
      "https://api.anthropic.com/v1/models?limit=1",
      {
        headers: {
          "x-api-key": key,
          "anthropic-version": "2023-06-01"
        },
        signal: AbortSignal.timeout(10000)
      }
    )
  },

  google: {
    name: "Google AI",
    test: async (key) => fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
      {
        signal: AbortSignal.timeout(10000)
      }
    )
  }
};

// List providers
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

// Test provider connection
router.post("/:id/test", async (req, res) => {
  try {
    const id = req.params.id;
    const provider = providers[id];

    if (!provider) {
      return res.status(404).json({
        success: false,
        error: "Unknown provider"
      });
    }

    const key = config.providers[id]?.apiKey;

    if (!key) {
      return res.status(400).json({
        success: false,
        provider: id,
        error: "API key is not configured"
      });
    }

    const response = await provider.test(key);

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        provider: id,
        status: response.status,
        error: "Provider connection failed"
      });
    }

    res.json({
      success: true,
      provider: id,
      name: provider.name,
      status: "connected"
    });

  } catch (error) {
    res.status(502).json({
      success: false,
      error: error.name === "TimeoutError"
        ? "Connection timed out"
        : "Unable to reach AI provider"
    });
  }
});

module.exports = router;
                 
