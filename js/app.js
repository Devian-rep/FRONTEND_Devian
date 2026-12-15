document.addEventListener("DOMContentLoaded", async () => {
  const service = new DirectLineService(AGENT_CONFIG.tokenEndpoint);
  const input = document.getElementById("userInput");
  const btnSend = document.getElementById("btnSend");
  const btnReset = document.getElementById("btnReset");

  const handleSend = (customText = null) => {
    const text = (customText || input.value).trim();
    if (!text) return;

    UIController.addMessage(text, "user");
    if (!customText) input.value = "";
    UIController.setTyping(true);
    UIController.updatePipelineStatus("Executando agente...");
    service.sendMessage(text);
  };

  UIController.init(promptText => handleSend(promptText));

  try {
    await service.connect(botReply => {
      UIController.setTyping(false);
      UIController.updatePipelineStatus("Online • Pronto");
      UIController.addMessage(botReply, "bot");
    });
    UIController.addMessage(
      "Olá! Sou o **Devian**, assistente de engenharia de software do Safra. Descreva o que você gostaria de criar ou escolha um cenário ao lado.",
      "bot"
    );
  } catch (err) {
    UIController.updatePipelineStatus("Falha na conexão", true);
    UIController.addMessage(`Erro ao conectar ao Copilot Studio: ${err.message}`, "bot");
  }

  btnSend.addEventListener("click", () => handleSend());
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });
  btnReset.addEventListener("click", () => location.reload());
});