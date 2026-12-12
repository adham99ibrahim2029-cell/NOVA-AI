
/* =====================================
   NOVA AI — HYBRID INTELLIGENCE CORE
   ===================================== */

window.NOVA_AI = (() => {

  const CONFIG = {
    name: "NOVA AI",
    version: "1.0.0",
    mode: "hybrid",
    endpoint: "/api/chat"
  };

  const providers = [
    "openai",
    "nvidia"
  ];

  let status = "initialized";

  async function sendMessage(message) {

    if (!message || !message.trim()) {
      throw new Error("Please enter a message.");
    }

    status = "processing";

    try {
      const response = await fetch(CONFIG.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message.trim(),
          mode: CONFIG.mode,
          providers: providers
        })
      });

      if (!response.ok) {
        throw new Error("AI server unavailable: " + response.status);
      }

      const data = await response.json();

      status = "ready";

      return {
        success: true,
        reply: data.reply,
        provider: data.provider || "hybrid"
      };

    } catch (error) {
      status = "error";
      throw error;
    }
  }

  function getStatus() {
    return {
      name: CONFIG.name,
      version: CONFIG.version,
      mode: CONFIG.mode,
      status: status,
      providers: [...providers]
    };
  }

  return {
    sendMessage,
    getStatus
  };

})();

console.log("NOVA AI Hybrid Core Initialized");
