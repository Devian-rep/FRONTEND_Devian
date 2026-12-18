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
