
/* =====================================
   NOVA AI — CORE INTERACTION ENGINE
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {
  console.log("✦ NOVA AI SYSTEM ONLINE");

  const startBtn = document.getElementById("startBtn");

  // Launch NOVA AI
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const features = document.getElementById("features");

      if (features) {
        features.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  }

  // Card interaction
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3");

      if (title) {
        console.log("NOVA AI Module:", title.textContent);
      }
    });
  });

  // Platform status
  console.log("NOVA AI Platform Initialized");
  console.log("AI Assistant: Ready");
  console.log("Coding Agent: Ready");
  console.log("Multi-Agent System: Ready");
  console.log("Business Automation: Ready");
});
