
const express = require("express");
const OpenAI = require("openai");
const config = require("../config");

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const { message, provider, model } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Message is required"
      });
    }

    const selectedProvider =
      provider || config.ai.defaultProvider;

    const selectedModel =
      model || config.ai.defaultModel;

    const providerConfig =
      config.providers[selectedProvider];

    if (!providerConfig?.apiKey) {
      return res.status(400).json({
        success: false,
        error: "Provider API key is not configured"
      });
    }

    const client = new OpenAI({
      apiKey: providerConfig.apiKey
    });

    const completion =
      await client.chat.completions.create({
        model: selectedModel,
        messages: [
          {
            role: "user",
            content: message
          }
        ]
      });

    res.json({
      success: true,
      provider: selectedProvider,
      model: selectedModel,
      response: completion.choices[0].message.content
    });

  } catch (error) {
    console.error("NOVA AI Error:", error.message);

    res.status(500).json({
      success: false,
      error: "AI request failed"
    });
  }
});

module.exports = router;
