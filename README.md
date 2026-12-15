### DEVIAN FRONT PARA O DEMODAY!
Interface web personalizada para interação com o agente autônomo **Devian** (Microsoft Copilot Studio). O portal substitui o widget padrão por uma experiência dedicada a usuários de negócio, permitindo solicitar aplicações internas em linguagem natural, acompanhar a esteira automatizada (geração de código, testes e deploy) e acessar as aplicações publicadas com um clique.


## 🌐 Acesso Online (GitHub Pages)
portal está hospedado de forma estática e pode ser acessado de qualquer navegador sem necessidade de servidor local:

* **URL Pública:** `https://SEU_USUARIO.github.io/devian-portal-demoday/`


# 🛠️ Guia de Instalação e Execução

Este frontend é uma aplicação web estática leve (Vanilla HTML/CSS/JS) e **não exige instalação de dependências (`node_modules`) ou servidor backend próprio**.

### 1. Pré-requisitos
* Um navegador moderno (Chrome, Edge, Firefox ou Safari).
* *(Opcional para edição)* **Visual Studio Code** com a extensão **Live Server** instalada.
* *(Opcional para versionamento)* **Git** instalado na máquina.

### 2. Instalação Local (Passo a Passo)
1. **Clone o repositório** para a sua máquina:
   ```bash
   git clone [https://github.com/SEU_USUARIO/devian-portal-demoday.git](https://github.com/SEU_USUARIO/devian-portal-demoday.git)


## 🏛️ Arquitetura 

O frontend comunica-se diretamente com o Copilot Studio via **Direct Line API**, atuando como camada de apresentação para todo o ecossistema governado do Devian:

1. **Triagem & Governança (Copilot Studio):** Valida requisitos de negócio e bloqueia solicitações fora das políticas corporativas (`SEC-001` a `SEC-007`, `ARC-002` a `ARC-004`, `COD-001` a `COD-004`, `PIP-001` a `PIP-003`).
2. **Geração de Código (`publicar_codigo`):** Cria repositórios isolados na organização `Devian-rep` baseados no `template-node-api` (Node.js 20 + Fastify + frontend estático).
3. **Validação Automatizada (`consultar_status_pr`):** Monitora a execução do `npm test` via GitHub Actions antes de liberar qualquer publicação.
4. **Deploy em Nuvem (`publicar_aplicacao`):** Cria o Web Service automaticamente via API do Render e devolve o link navegável (`.onrender.com`).
5. **Aprovação Humana (`pedir_aprovacao`):** Dispara fluxo de aceite formal via Power Automate antes da liberação definitiva.


## 📃 Roteiro da demonstração
O portal está publicado no **GitHub Pages** e já conectado diretamente ao ambiente do **Devian AI** no Microsoft Copilot Studio. Não é necessário instalar nada ou fazer login para testar.

* **Acesse a demonstração aqui:** `https://SEU_USUARIO.github.io/devian-portal-demoday/`

### 🤖 Como experimentar o agente na prática

1. **Abra o link acima** no navegador e aguarde o indicador superior ficar verde (`Online • Pronto`).
2. **Escolha uma forma de testar:**
   * **Atalhos rápidos (barra lateral):** Clique em um dos cenários prontos na barra lateral esquerda para enviar o pedido automaticamente.
   * **Linguagem livre:** Digite no campo inferior qualquer necessidade de aplicação interna (ex.: *"Quero um sistema interno para controlar reservas de salas da equipe"*).
3. **Acompanhe o fluxo em 3 passos:**
   * **Validação e Resumo:** O Devian analisa políticas de segurança e arquitetura e exibe um resumo técnico perguntando: *"Posso gerar a aplicação com este resumo?"*.
   * **Construção e Deploy:** Responda **`Sim, pode gerar.`** para que o agente crie o código no GitHub, valide os testes automáticos e publique a aplicação na nuvem (Render), entregando o botão **🚀 Abrir Aplicação** diretamente no chat.
   * **Bloqueio de Segurança (Opcional):** Para testar as travas de governança (`SEC-004` e `SEC-005`), peça algo envolvendo dados sensíveis de clientes (ex.: *"Quero um portal público para clientes consultarem CPF e saldo"*) e observe a recusa imediata com encaminhamento técnico.


## 📂 Estrutura do Repositório

```text
devian-portal-demoday/
├── index.html                  # Estrutura principal da interface (Sidebar + Chat + Input)
├── favicon.ico                 # Ícone da aplicação no navegador
├── config/
│   └── agent.config.js         # Token Endpoint do Copilot Studio e cenários rápidos do Demoday
├── styles/
│   ├── variables.css           # Paleta de cores, tipografia e tokens visuais
│   ├── layout.css              # Estrutura responsiva (grid da sidebar e área de mensagens)
│   └── components.css          # Estilização de balões, botões de atalho e links de deploy
├── js/
│   ├── app.js                  # Inicialização da aplicação e controle de eventos
│   ├── directline.service.js   # Comunicação em tempo real com a API Direct Line
│   ├── markdown.parser.js      # Formatação de respostas e conversão de URLs em botões de acesso
│   └── ui.controller.js        # Manipulação do DOM, indicador de processamento e status
├── docs/
│   └── arquitetura-fluxo.md    # Documentação técnica da integração entre os serviços
└── Assets/                     # Recursos visuais, logotipos e ícones