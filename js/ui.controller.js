const UIController = {
  init(onPromptClick) {
    this.container = document.getElementById("messagesContainer");
    this.typing = document.getElementById("typingIndicator");
    this.statusBadge = document.getElementById("pipelineStatus");
    this.renderQuickPrompts(onPromptClick);
  },

  renderQuickPrompts(onPromptClick) {
    const list = document.getElementById("quickPrompts");
    list.innerHTML = "";
    AGENT_CONFIG.quickPrompts.forEach(item => {
      const btn = document.createElement("button");
      btn.className = "prompt-btn";
      btn.innerHTML = `<small>${item.tag}</small>${item.label}`;
      btn.onclick = () => onPromptClick(item.text);
      list.appendChild(btn);
    });
  },

  addMessage(text, sender = "bot") {
    const div = document.createElement("div");
    div.className = `message ${sender}`;
    div.innerHTML = sender === "bot" ? MarkdownParser.format(text) : text;
    this.container.appendChild(div);
    this.container.scrollTop = this.container.scrollHeight;
  },

  setTyping(show) {
    this.typing.classList.toggle("hidden", !show);
  },

  updatePipelineStatus(label, isError = false) {
    const color = isError ? "#ef4444" : "#10b981";
    this.statusBadge.innerHTML = `<span class="dot" style="background:${color}"></span> ${label}`;
  },

  clearChat() {
    this.container.innerHTML = "";
  }
};