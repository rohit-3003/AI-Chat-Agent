const WEBHOOK_URL = "https://rohittests1.app.n8n.cloud/webhook/ai-agent";

// Session Management
let sessions = JSON.parse(localStorage.getItem("sessions") || "{}");
let currentSession = localStorage.getItem("currentSession");

// Initialize
if (!currentSession || !sessions[currentSession]) {
  newChat();
}

// Create new chat session
function newChat() {
  currentSession = "chat_" + Date.now();
  sessions[currentSession] = [];
  localStorage.setItem("currentSession", currentSession);
  saveSessions();
  renderChats();
  renderMessages();
  document.getElementById("input").focus();
}

// Save sessions to localStorage
function saveSessions() {
  localStorage.setItem("sessions", JSON.stringify(sessions));
}

// Render chat list in sidebar
function renderChats() {
  const list = document.getElementById("chatList");
  list.innerHTML = "";

  const chatIds = Object.keys(sessions).reverse();
  
  if (chatIds.length === 0) {
    list.innerHTML = '<div class="empty-chats">No chats yet</div>';
    return;
  }

  chatIds.forEach(id => {
    const div = document.createElement("div");
    div.className = "chat-item" + (id === currentSession ? " active" : "");
    
    const title = document.createElement("span");
    const date = new Date(parseInt(id.split("_")[1]));
    title.textContent = date.toLocaleDateString() + " " + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "Delete chat";
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      if (confirm("Delete this chat?")) {
        delete sessions[id];
        saveSessions();
        if (id === currentSession) newChat();
        else renderChats();
      }
    };
    
    div.appendChild(title);
    div.appendChild(deleteBtn);
    
    div.onclick = () => {
      currentSession = id;
      localStorage.setItem("currentSession", currentSession);
      renderChats();
      renderMessages();
    };
    
    list.appendChild(div);
  });
}

// Render messages from current session
function renderMessages() {
  const chat = document.getElementById("chat");
  chat.innerHTML = "";
  
  const messages = sessions[currentSession] || [];
  
  if (messages.length === 0) {
    chat.innerHTML = '<div class="empty-state">👋 Start a conversation!</div>';
    return;
  }

  messages.forEach(msg => {
    displayMessage(msg.text, msg.sender, false);
  });
}

// Display message in chat
function displayMessage(text, sender, save = true) {
  const chat = document.getElementById("chat");
  
  if (chat.querySelector(".empty-state")) {
    chat.innerHTML = "";
  }

  const messageDiv = document.createElement("div");
  messageDiv.className = "message " + sender;

  const contentDiv = document.createElement("div");
  contentDiv.className = "message-content";
  
  if (sender === "bot") {
    contentDiv.innerHTML = marked.parse(text);
    
    // Add copy button
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.innerHTML = "📋 Copy";
    copyBtn.onclick = () => {
      navigator.clipboard.writeText(text);
      copyBtn.innerHTML = "✓ Copied";
      setTimeout(() => copyBtn.innerHTML = "📋 Copy", 2000);
    };
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(copyBtn);
  } else {
    contentDiv.textContent = text;
    messageDiv.appendChild(contentDiv);
  }

  chat.appendChild(messageDiv);
  setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 50);

  // Save message to session
  if (save) {
    if (!sessions[currentSession]) {
      sessions[currentSession] = [];
    }
    sessions[currentSession].push({ text, sender });
    saveSessions();
  }
}

// Show typing indicator
function showTyping() {
  const chat = document.getElementById("chat");
  const messageDiv = document.createElement("div");
  messageDiv.id = "typing";
  messageDiv.className = "message bot";
  
  const contentDiv = document.createElement("div");
  contentDiv.className = "message-content typing-indicator";
  contentDiv.innerHTML = '<div class="typing-bubble"></div><div class="typing-bubble"></div><div class="typing-bubble"></div>';
  
  messageDiv.appendChild(contentDiv);
  chat.appendChild(messageDiv);
  setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 50);
}

// Remove typing indicator
function removeTyping() {
  const typing = document.getElementById("typing");
  if (typing) typing.remove();
}

// Send message
async function send() {
  const input = document.getElementById("input");
  const sendBtn = document.querySelector(".send-btn");
  const message = input.value.trim();

  if (!message) return;

  displayMessage(message, "user");
  input.value = "";
  renderChats(); // Update sidebar
  
  // Disable send button while sending
  sendBtn.disabled = true;
  sendBtn.style.opacity = "0.6";

  showTyping();

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_input: message,
        sessionId: currentSession
      })
    });

    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    const data = await res.json();
    removeTyping();

    const response = data.output || data.reply || "No response received";
    displayMessage(response, "bot");
    renderChats(); // Update sidebar

  } catch (err) {
    removeTyping();
    displayMessage(`⚠️ Error: ${err.message || 'Connection failed'}`, "bot");
    console.error(err);
  }
  
  // Re-enable send button
  sendBtn.disabled = false;
  sendBtn.style.opacity = "1";
  input.focus();
}

// Enter key support
document.getElementById("input").addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    send();
  }
});

// Initialize
renderChats();
renderMessages();
document.getElementById("input").focus();