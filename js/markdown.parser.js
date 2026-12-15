const MarkdownParser = {
  format(text) {
    if (!text) return "";
    let html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Negrito (**texto**)
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    // Links Markdown [texto](url) -> destaca links .onrender.com como botão
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
      const isApp = url.includes("onrender.com");
      const cls = isApp ? ' class="app-launch-btn"' : "";
      return `<a href="${url}" target="_blank" rel="noopener noreferrer"${cls}>${isApp ? "🚀 " + label : label}</a>`;
    });

    // URLs soltas (https://...)
    html = html.replace(/(^|[^"'>])(https?:\/\/[^\s<]+)/g, (_, prefix, url) => {
      const isApp = url.includes("onrender.com");
      const cls = isApp ? ' class="app-launch-btn"' : "";
      return `${prefix}<a href="${url}" target="_blank" rel="noopener noreferrer"${cls}>${isApp ? "🚀 Abrir Aplicação (" + url + ")" : url}</a>`;
    });

    // Listas e quebras de linha
    html = html.replace(/^\s*[-*]\s+(.*)$/gm, "<li>$1</li>");
    html = html.replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>");
    html = html.replace(/\n/g, "<br>");
    return html;
  }
};