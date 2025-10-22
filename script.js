// 🎯 Get UI Elements
const chatbotIcon = document.getElementById("chatbot-icon");
const chatbotContainer = document.getElementById("chatbot-container");
const closeBtn = document.getElementById("close-btn");
const sendBtn = document.getElementById("send-btn");
const inputField = document.getElementById("chatbot-input");
const messagesContainer = document.getElementById("chatbot-messages");

// 📦 Open/Close chatbot
chatbotIcon.addEventListener("click", () => {
  chatbotContainer.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  chatbotContainer.classList.add("hidden");
});

// ⌨️ Send on Enter key
inputField.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

// 🖱️ Send on button click
sendBtn.addEventListener("click", sendMessage);

// 💬 Append message to UI
function appendMessage(sender, text, type = "user") {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerHTML = `<strong>${sender}:</strong> <span class="msg-text">${text}</span>`;
  messagesContainer.appendChild(msg);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  saveChat();
}

// 🟡 Show typing animation
function showTyping() {
  const msg = document.createElement("div");
  msg.classList.add("message", "bot", "typing");
  msg.innerHTML = `<strong>Bot:</strong> <span class="msg-text">Typing...</span>`;
  messagesContainer.appendChild(msg);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  return msg;
}

// 🧠 Smart mock response based on input
function getMockReply(input) {
  const message = input.toLowerCase();

  if (["hi", "hello", "hey", "yo", "good morning", "good evening"].some(g => message.includes(g))) {
    return "Hello! 👋 How can I assist you today?";
  }

  if (message.includes("how are you")) {
    return "I'm just a bot, but I'm doing great! Thanks for asking 😊";
  }

  if (message.includes("your name")) {
    return "I'm your friendly chatbot assistant. You can call me ChatBuddy 🤖";
  }

  if (message.includes("what can you do") || message.includes("help")) {
    return "I can chat with you, answer questions, and help with tasks — even though I'm a demo!";
  }

  if (message.includes("thank")) {
    return "You're very welcome! 😊";
  }

  if (message.includes("bye")) {
    return "Goodbye! Have a great day ahead! 👋";
  }

  // Default fallback
  const fallback = [
    "Hmm, I’m not sure how to respond to that yet 🤔",
    "Interesting! Tell me more.",
    "That's a good one. Let me think...",
    "Can you rephrase that? I’m still learning!"
  ];
  return fallback[Math.floor(Math.random() * fallback.length)];
}

// 🚀 Send user message and bot reply
function sendMessage() {
  const userInput = inputField.value.trim();
  if (!userInput) return;

  appendMessage("You", userInput, "user");
  inputField.value = "";

  const typingBubble = showTyping();

  setTimeout(() => {
    const reply = getMockReply(userInput);
    typingBubble.classList.remove("typing");
    typingBubble.querySelector(".msg-text").textContent = reply;
    saveChat();
  }, 1000); // Simulate delay
}

// 💾 Save chat history
function saveChat() {
  localStorage.setItem("chatHistory", messagesContainer.innerHTML);
}

// 🧹 Clear chat messages
function clearChat() {
  messagesContainer.innerHTML = "";
  saveChat();
}

// 🗑️ Delete chat history from storage
function deleteChat() {
  localStorage.removeItem("chatHistory");
  messagesContainer.innerHTML = "";
}

// 📥 Load chat on refresh
function loadChat() {
  const history = localStorage.getItem("chatHistory");
  if (history) messagesContainer.innerHTML = history;
}
loadChat();

/* 🎤 Microphone Voice Input */
const micBtn = document.createElement("button");
micBtn.id = "mic-btn";
micBtn.textContent = "🎤";
document.getElementById("chatbot-input-container").appendChild(micBtn);

micBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = (event) => {
    const speech = event.results[0][0].transcript;
    inputField.value = speech;
    sendMessage();
  };

  recognition.onerror = () => {
    alert("Voice input failed. Try again.");
  };
});

/* 💾 Save / Clear / Delete Buttons */
const controlBar = document.createElement("div");
controlBar.style.display = "flex";
controlBar.style.justifyContent = "space-between";
controlBar.style.padding = "8px 12px";
controlBar.style.borderTop = "1px solid #ccc";
controlBar.style.backgroundColor = "#f5f5f5";

["Save", "Clear", "Delete"].forEach((action) => {
  const btn = document.createElement("button");
  btn.className = "control-btn";
  btn.textContent = action;
  btn.onclick = () => {
    if (action === "Save") saveChat();
    if (action === "Clear") clearChat();
    if (action === "Delete") deleteChat();
  };
  controlBar.appendChild(btn);
});

chatbotContainer.appendChild(controlBar);
