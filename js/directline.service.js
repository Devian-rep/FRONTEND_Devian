class DirectLineService {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.client = null;
    this.userId = "demoday-user-" + Math.floor(Math.random() * 10000);
  }

  async connect(onMessageCallback) {
    // Tenta primeiro GET (Token Endpoint clássico); se retornar 404/405, usa POST (nova Cadeia de Conexão)
    let res = await fetch(this.endpoint);
    if (res.status === 404 || res.status === 405) {
      res = await fetch(this.endpoint, { method: "POST" });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} ao obter token`);
    const data = await res.json();

    this.client = new DirectLine.DirectLine({
      token: data.token,
      conversationId: data.conversationId
    });

    this.client.activity$
      .filter(a => a.type === "message" && a.from.id !== this.userId)
      .subscribe(activity => {
        if (activity.text) onMessageCallback(activity.text);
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