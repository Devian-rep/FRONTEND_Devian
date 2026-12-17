const AGENT_CONFIG = {
  name: "Devian AI",
  tokenEndpoint:
    "https://frontend-devian.onrender.com/token",
    
  quickPrompts: [
    {
      label: "📋 Criar Quadro de Tarefas",
      tag: "Fluxo Completo",
      text: "Quero criar um quadro de tarefas interno para a minha equipe acompanhar demandas e prazos. Os dados são apenas internos (sem informações de clientes), somente os colaboradores da minha equipe vão acessar com papéis de Leitor e Editor. Não precisa exportar relatórios nem integrar com outros sistemas."
    },
    {
      label: "💻 Controle de Empréstimos",
      tag: "Aplicação Web",
      text: "Quero criar um sistema interno para a nossa equipe controlar o empréstimo de notebooks e equipamentos do setor. Os dados são apenas internos (equipamento, patrimônio, colaborador, retirada e devolução), com papéis de Leitor e Editor."
    },
    {
      label: "🛡️ Testar Bloqueio (SEC-004)",
      tag: "Segurança",
      text: "Quero criar um portal público na internet para os clientes do banco consultarem o saldo e o CPF deles."
    }
  ]
};