
class ModelRouter {
  constructor() {
    this.models = [];
  }

  register(provider, model, capabilities = []) {
    this.models.push({
      provider,
      model,
      capabilities,
      enabled: true
    });
  }

  findBest(task) {
    const available = this.models.filter(
      item =>
        item.enabled &&
        item.capabilities.includes(task)
    );

    return available[0] || null;
  }

  listModels() {
    return this.models;
  }

  disable(provider, model) {
    const target = this.models.find(
      item =>
        item.provider === provider &&
        item.model === model
    );

    if (target) target.enabled = false;
  }
}

module.exports = ModelRouter;
