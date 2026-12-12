
/* =====================================
   NOVA AI — CHAT INTERFACE ENGINE
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("chatForm");
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");
  const sendBtn = document.getElementById("sendBtn");

  if (!form || !input || !chatBox || !sendBtn) {
    console.warn("NOVA AI: Chat interface not found.");
    return;
  }

  function addMessage(text, type) {
    const message = document.createElement("div");

    message.className = `message ${type}`;
    message.textContent = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;

    return message;
  }

  async function handleMessage(event) {
    event.preventDefault();

    const message = input.value.trim();

    if (!message) return;

    addMessage(message, "user-message");

    input.value = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "Thinking...";

    const loading = addMessage(
      "NOVA AI is processing your request...",
      "assistant-message"
    );

    try {
      if (!window.NOVA_AI) {
        throw new Error("NOVA AI engine is not loaded.");
      }

      const result = await window.NOVA_AI.sendMessage(message);

      loading.textContent = result.reply || "No response received.";

    } catch (error) {
      loading.textContent =
        "Connection unavailable. Please try again later.";

      console.error("NOVA AI Error:", error);

    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = "Send ↗";
      input.focus();
    }
  }

  form.addEventListener("submit", handleMessage);

  console.log("NOVA AI Chat Interface Ready.");

});
