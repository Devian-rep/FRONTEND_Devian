class DirectLineService {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.client = null;
    this.userId = "demoday-user-" + Math.floor(Math.random() * 10000);
  }

  async connect(onMessageCallback) {
    const res = await fetch(this.endpoint);
    if (!res.ok) throw new Error(`HTTP ${res.status} ao obter token`);
    const { token } = await res.json();
    this.client = new DirectLine.DirectLine({ token });
   this.client.activity$
  .filter(a => a.type === "message" && a.from.id !== this.userId)
  .subscribe(a => {
    console.log("ATIVIDADE:", a);
    let texto = a.text || "";
    (a.attachments || []).forEach(att => {
      if (att.contentUrl) {
        texto += `\n📎 ${att.name || "Arquivo"}: ${att.contentUrl}`;
      }
    });
    if (texto) onMessageCallback(texto);
  });
}

  sendMessage(text) {
    if (!this.client) return;
    this.client.postActivity({
      from: { id: this.userId, name: "Usuário Negócio" },
      type: "message",
      text
    }).subscribe();
  }
}