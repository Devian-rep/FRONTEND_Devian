const http = require("http");

http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "https://devian-rep.github.io");
  res.setHeader("Content-Type", "application/json");

  if (req.url !== "/token") {
    res.writeHead(404);
    return res.end("{}");
  }

  try {
    const r = await fetch("https://directline.botframework.com/v3/directline/tokens/generate", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.DIRECTLINE_SECRET}` }
    });
    const data = await r.json();
    res.writeHead(r.status);
    res.end(JSON.stringify({ token: data.token }));
  } catch (e) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: "falha ao gerar token" }));
  }
}).listen(process.env.PORT || 3000);