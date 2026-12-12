
/* =================================
   NOVA AI - Core JavaScript
   ================================= */

document.addEventListener("DOMContentLoaded", () => {
    console.log("NOVA AI System Initialized");

    const sendButton = document.getElementById("sendBtn");
    const messageInput = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    if (!sendButton || !messageInput || !chatBox) {
        console.warn("NOVA AI: Chat elements not found.");
        return;
    }

    function sendMessage() {
        const message = messageInput.value.trim();

        if (!message) return;

        const userMessage = document.createElement("div");
        userMessage.className = "message user-message";
        userMessage.textContent = message;

        chatBox.appendChild(userMessage);
        messageInput.value = "";

        chatBox.scrollTop = chatBox.scrollHeight;
    }

    sendButton.addEventListener("click", sendMessage);

    messageInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });
});
