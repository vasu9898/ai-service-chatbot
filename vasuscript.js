const chatWindow = document.getElementById("chatWindow");
const form = document.getElementById("chatForm");
const input = document.getElementById("inputMessage");

function appendMessage(text, who = "bot") {
  const div = document.createElement("div");
  div.className = who;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(userText) {
  const t = userText.toLowerCase();

  // --- Existing intents ---
  if (t.includes("demo"))
    return "📅 Let’s book a demo! Please share your company name and time.";
  if (t.includes("support") || t.includes("error") || t.includes("api"))
    return "🛠️ Please describe your issue. I can also log a ticket for you.";
  if (t.includes("pricing") || t.includes("cost") || t.includes("plan"))
    return "💰 Our plans start with a free tier. Do you want a full comparison?";
  if (t.includes("faq") || t.includes("help"))
    return "📖 FAQ: Authentication, Pricing, Webhooks. Which one interests you?";
  if (t.includes("human") || t.includes("agent"))
    return "⏳ Escalating to a human agent (simulation). Please wait…";

  // --- Extra intents ---
  if (t.includes("start") || t.includes("onboard") || t.includes("setup"))
    return "🚀 To get started: 1) Sign up, 2) Generate an API key, 3) Integrate with your app.";
  if (t.includes("secure") || t.includes("privacy") || t.includes("gdpr"))
    return "🔒 Yes, we are GDPR-compliant. All data is encrypted in transit and at rest.";
  if (t.includes("doc") || t.includes("guide") || t.includes("manual"))
    return "📚 You can read our documentation here: https://example.com/docs";
  if (t.includes("contact") || t.includes("email") || t.includes("phone"))
    return "📞 You can reach us at support@example.com or +1-234-567-890.";
  if (
    t.includes("slack") ||
    t.includes("whatsapp") ||
    t.includes("integration")
  )
    return "🌐 We support Slack, WhatsApp, and API integrations. Which one do you need help with?";
  if (t.includes("hi") || t.includes("hello") || t.includes("hey"))
    return "👋 Hello there! How can I assist you today?";
  if (t.includes("thanks") || t.includes("thank you"))
    return "🙏 You’re welcome! Happy to help.";

  // --- Fallback ---
  return "🤔 Sorry, I didn’t get that. Try asking about demo, pricing, support, docs, or onboarding.";
}

// Greet user
appendMessage(
  "👋 Welcome! I can help with demos, onboarding, docs, support, pricing, and more. What do you need?",
  "bot"
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value;
  if (!text) return;
  appendMessage(text, "user");
  input.value = "";

  // Simulate bot typing delay
  setTimeout(() => {
    const reply = getBotReply(text);
    appendMessage(reply, "bot");
  }, 600);
});
