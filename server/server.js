const http = require("http");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function criarTabelas() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS conversas (
      id          TEXT PRIMARY KEY,
      user_id     TEXT NOT NULL,
      titulo      TEXT,
      criada_em   TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS mensagens (
      id            SERIAL PRIMARY KEY,
      conversa_id   TEXT NOT NULL REFERENCES conversas(id) ON DELETE CASCADE,
      activity_id   TEXT UNIQUE,
      papel         TEXT NOT NULL,
      texto         TEXT NOT NULL,
      criada_em     TIMESTAMPTZ DEFAULT now()
    );

    CREATE INDEX IF NOT EXISTS idx_conversas_user ON conversas(user_id);
    CREATE INDEX IF NOT EXISTS idx_msgs_conversa ON mensagens(conversa_id, criada_em);
  `);
  console.log("Tabelas do histórico prontas");
}
criarTabelas().catch((e) => console.error("Erro ao criar tabelas", e));

function lerCorpo(req) {
  return new Promise((resolve, reject) => {
    let dados = "";
    req.on("data", (pedaco) => {
      dados += pedaco;
      if (dados.length > 100000) {
        reject(new Error("corpo grande demais"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(dados ? JSON.parse(dados) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function responder(res, status, objeto) {
  res.writeHead(status);
  res.end(JSON.stringify(objeto));
}

http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "https://devian-rep.github.io");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json");

  // O navegador pergunta antes de enviar POST com JSON (preflight)
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, "http://localhost");
  const rota = url.pathname;

  // ---------- TOKEN (igual ao que você já tinha) ----------
  if (rota === "/token") {
    try {
      const r = await fetch("https://directline.botframework.com/v3/directline/tokens/generate", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.DIRECTLINE_SECRET}` }
      });
      const data = await r.json();
      res.writeHead(r.status);
      return res.end(JSON.stringify({ token: data.token }));
    } catch (e) {
      res.writeHead(500);
      return res.end(JSON.stringify({ error: "falha ao gerar token" }));
    }
  }

  // ---------- HISTÓRICO: salvar uma mensagem ----------
  if (rota === "/historico/mensagem" && req.method === "POST") {
    try {
      const { userId, conversaId, activityId, papel, texto } = await lerCorpo(req);
      if (!userId || !conversaId || !papel || !texto) {
        return responder(res, 400, { erro: "campos obrigatórios faltando" });
      }
      await pool.query(
        `INSERT INTO conversas (id, user_id, titulo)
         VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING`,
        [conversaId, userId, texto.slice(0, 40)]
      );
      await pool.query(
        `INSERT INTO mensagens (conversa_id, activity_id, papel, texto)
         VALUES ($1, $2, $3, $4) ON CONFLICT (activity_id) DO NOTHING`,
        [conversaId, activityId || null, papel, texto]
      );
      return responder(res, 200, { ok: true });
    } catch (e) {
      console.error(e);
      return responder(res, 500, { erro: "falha ao salvar" });
    }
  }

  // ---------- HISTÓRICO: listar conversas de um usuário ----------
  if (rota === "/historico/conversas" && req.method === "GET") {
    try {
      const userId = url.searchParams.get("userId");
      if (!userId) return responder(res, 400, { erro: "userId faltando" });
      const r = await pool.query(
        `SELECT id, titulo, criada_em FROM conversas
         WHERE user_id = $1 ORDER BY criada_em DESC LIMIT 50`,
        [userId]
      );
      return responder(res, 200, r.rows);
    } catch (e) {
      console.error(e);
      return responder(res, 500, { erro: "falha ao listar" });
    }
  }

  // ---------- HISTÓRICO: ler as mensagens de uma conversa ----------
  if (rota === "/historico/mensagens" && req.method === "GET") {
    try {
      const userId = url.searchParams.get("userId");
      const conversaId = url.searchParams.get("conversaId");
      if (!userId || !conversaId) {
        return responder(res, 400, { erro: "userId e conversaId são obrigatórios" });
      }
      const r = await pool.query(
        `SELECT m.papel, m.texto, m.criada_em
         FROM mensagens m JOIN conversas c ON c.id = m.conversa_id
         WHERE c.id = $1 AND c.user_id = $2
         ORDER BY m.criada_em, m.id`,
        [conversaId, userId]
      );
      return responder(res, 200, r.rows);
    } catch (e) {
      console.error(e);
      return responder(res, 500, { erro: "falha ao ler" });
    }
  }

  res.writeHead(404);
  res.end("{}");
}).listen(process.env.PORT || 3000);