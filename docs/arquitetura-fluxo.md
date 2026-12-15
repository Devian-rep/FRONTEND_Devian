# Arquitetura do Ecossistema Devian
1. **Frontend Customizado (HTML/CSS/JS):** Interface web conectada via Direct Line API ao Copilot Studio.
2. **Orquestração & Governança (Copilot Studio):** Aplica políticas de segurança (SEC-001 a SEC-007) e arquitetura (ARC-002 a ARC-004)[cite: 10].
3. **Esteira de Código & CI (GitHub / Devian-rep):** Gera código a partir do `template-node-api` e valida testes automáticos (`npm test`)[cite: 10].
4. **Deploy em Nuvem (Render):** Publica a aplicação web automaticamente após aprovação nos testes[cite: 10].
5. **Aprovação Humana (Power Automate):** Exige aceite formal do gestor antes da liberação definitiva[cite: 10].