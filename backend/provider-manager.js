
class ProviderManager {
  constructor() {
    this.providers = new Map();
  }

  add(name, config) {
    if (!config.apiKey) {
      throw new Error("API Key is required");
    }

    this.providers.set(name, {
      ...config,
      enabled: true
    });

    return { success: true, provider: name };
  }

  remove(name) {
    return this.providers.delete(name);
  }

  get(name) {
    return this.providers.get(name) || null;
  }

  list() {
    return Array.from(this.providers.entries()).map(
      ([name, config]) => ({
        name,
        enabled: config.enabled,
        baseURL: config.baseURL
      })
    );
  }
}

module.exports = ProviderManager;
