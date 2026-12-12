
require("dotenv").config();

const config = {
  app: {
    name: "NOVA AI",
    environment: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 3000
  },

  ai: {
    defaultProvider: process.env.DEFAULT_PROVIDER || "openai",
    defaultModel: process.env.DEFAULT_MODEL || "gpt-4o-mini"
  },

  providers: {
    openai: {
      apiKey: process.env.OPENAI_API_KEY || ""
    },

    anthropic: {
      apiKey: process.env.ANTHROPIC_API_KEY || ""
    },

    google: {
      apiKey: process.env.GOOGLE_API_KEY || ""
    }
  }
};

module.exports = config;
