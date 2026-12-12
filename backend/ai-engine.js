
const OpenAI = require("openai");

class NovaAIEngine {
  constructor() {
    this.providers = new Map();
  }

  addProvider(name, config) {
    this.providers.set(name, config);
  }

  async generate(provider, model, prompt) {
    const config = this.providers.get(provider);

    if (!config) {
      throw new Error("Provider not configured");
    }

    const client = new OpenAI({
      apiKey: config.apiKey,
      baseURL: config.baseURL
    });

    const response = await client.chat.completions.create({
      model,
      messages: [
        { role: "user", content: prompt }
      ]
    });

    return response.choices[0].message.content;
  }
}

module.exports = NovaAIEngine;
