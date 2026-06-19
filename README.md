<div align="center">

# 🌱 AgroCount

### Controle as contas da sua roça — de um jeito simples, direto do celular

*Saiba se a sua roça está dando lucro. Sem caderno, sem complicação.*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA Ready](https://img.shields.io/badge/Offline-Ready-2E7D32?style=for-the-badge&logo=pwa&logoColor=white)

![Status](https://img.shields.io/badge/status-protótipo-success)
![Idioma](https://img.shields.io/badge/idioma-PT--BR-blue)
![Foco](https://img.shields.io/badge/feito%20para-o%20produtor%20do%20campo-brightgreen)
![Licença](https://img.shields.io/badge/licença-MIT-lightgrey)

<br>

![AgroCount — página inicial](docs/img/index.png)

</div>

---

## 📖 Sobre o projeto

O **AgroCount** é um aplicativo web de **controle financeiro para pequenos e médios produtores rurais**. A maioria deles não tem um controle do dinheiro que entra e sai da propriedade — e, por isso, decide "no escuro", perde anotações no caderno e tem dificuldade de conseguir crédito no banco.

O AgroCount resolve isso sendo **tão fácil quanto mandar uma mensagem**: botões grandes, letras grandes, cores que explicam tudo (🟢 verde = entrou, 🔴 vermelho = saiu) e um passo a passo guiado para quem tem pouco contato com tecnologia.

> 💡 **Proposta de valor:** transformar o caderno bagunçado da roça em controle de verdade, para o produtor saber se está tendo lucro, planejar a próxima safra e ter os papéis prontos para o banco.

---

## 📑 Índice

- [O problema](#-o-problema)
- [A solução](#-a-solução)
- [Funcionalidades](#-funcionalidades)
- [Galeria de telas](#-galeria-de-telas)
- [Mapa de páginas](#-mapa-de-páginas)
- [Planos e preços](#-planos-e-preços)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Destaque: tutorial guiado](#-destaque-tutorial-guiado)
- [Acessibilidade](#-acessibilidade)
- [Licença](#-licença)

---

## 🟤 O problema

A dificuldade de quem planta se resume em três dores reais:

| 🔎 Decidir no escuro | 📓 Caderno que se perde | 🏦 Empréstimo difícil |
|:---|:---|:---|
| Sem anotar as contas, fica difícil saber se a safra deu lucro ou prejuízo. | As anotações no caderno molham, rasgam ou somem — e o controle vai embora. | O banco pede os papéis das contas. Sem organização, é difícil conseguir crédito. |

![Tela: O Problema](docs/img/problema.png)

---

## 🌱 A solução

Anotar uma conta acontece em **3 passos simples**:

```
   ┌─────────────┐     ┌──────────────────────┐     ┌──────────────┐
   │  1. Toque    │ ──▶ │ 2. Entrou ou saiu?   │ ──▶ │  3. Salve     │
   │  no botão     │     │    Digite o valor    │     │  Pronto! Ele  │
   │  verde        │     │                      │     │  soma sozinho │
   └─────────────┘     └──────────────────────┘     └──────────────┘
```

![Tela: Como Ajuda](docs/img/solucao.png)

**O que o produtor ganha com isso:**
- ✅ Saber a qualquer hora quanto entrou e quanto saiu
- ✅ Planejar melhor a próxima safra
- ✅ Ter os papéis prontos para pedir empréstimo no banco
- ✅ Nunca mais perder a conta no caderno

---

## ⚡ Funcionalidades

| | Funcionalidade | Descrição |
|:--:|:---|:---|
| 🟢 | **Anota rápido** | Registre um gasto ou uma venda em poucos segundos. |
| 📊 | **Mostra em desenho** | Gráficos simples mostram quanto você ganhou e gastou. |
| 📄 | **Gera papel para o banco** | Documentos em PDF prontos para empréstimo ou financiamento. |
| 🔔 | **Avisa o que foge do normal** | Se um gasto subir demais, você recebe um aviso. |
| 📶 | **Funciona sem internet** | Anote no meio da roça; o app atualiza sozinho depois. |
| 🔠 | **Letras e botões grandes** | Tudo grande e fácil de enxergar e tocar. |

![Tela: Funcionalidades](docs/img/funcionalidades.png)

---

## 🖼 Galeria de telas

<table>
  <tr>
    <td width="50%">
      <p align="center"><b>🏠 Painel (Início)</b></p>
      <img src="docs/img/dashboard.png" alt="Painel inicial">
    </td>
    <td width="50%">
      <p align="center"><b>➕ Anotar conta</b></p>
      <img src="docs/img/novo-lancamento.png" alt="Anotar nova conta">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <p align="center"><b>📋 Minhas contas (histórico)</b></p>
      <img src="docs/img/historico.png" alt="Histórico de contas">
    </td>
    <td width="50%">
      <p align="center"><b>📄 Relatórios em PDF</b></p>
      <img src="docs/img/relatorios.png" alt="Relatórios">
    </td>
  </tr>
</table>

---

## 🗺 Mapa de páginas

O projeto se divide em **páginas institucionais** (apresentam o produto) e **páginas do aplicativo** (a área logada do produtor).

### 🌐 Institucionais

| Página | Arquivo | Função |
|:---|:---|:---|
| Início | [`index.html`](index.html) | Apresentação e chamada para ação |
| O Problema | [`problema.html`](problema.html) | As dores do produtor |
| Como Ajuda | [`solucao.html`](solucao.html) | A solução em 3 passos |
| O que faz | [`funcionalidades.html`](funcionalidades.html) | Lista de funcionalidades |
| Preços | [`precos.html`](precos.html) | Planos de assinatura |
| Entrar | [`login.html`](login.html) | Acesso à conta |
| Cadastro | [`cadastro.html`](cadastro.html) | Criação de conta |

### 📱 Aplicativo (área logada)

| Página | Arquivo | Função |
|:---|:---|:---|
| Painel | [`dashboard.html`](dashboard.html) | Resumo do mês, gráfico e avisos |
| Anotar Conta | [`novo-lancamento.html`](novo-lancamento.html) | Formulário simples de lançamento |
| Minhas Contas | [`historico.html`](historico.html) | Lista com filtros por plantação e mês |
| Relatórios | [`relatorios.html`](relatorios.html) | Geração e histórico de PDFs |

---

## 💰 Planos e preços

| Plano | Preço | Inclui |
|:---|:---|:---|
| **Grátis** | R$ 0 | Anotar contas · 1 plantação |
| **Produtor** ⭐ | R$ 19,90/mês | Plantações sem limite · Gráficos e avisos · PDFs para o banco |
| **Cooperativa** | R$ 199/mês | Vários produtores · Painel conjunto · Atendimento prioritário |

![Tela: Preços](docs/img/precos.png)

---

## 🛠 Tecnologias

- **HTML5** semântico
- **CSS3** puro (variáveis CSS, grid e flexbox, design responsivo *mobile-first*)
- **JavaScript** *vanilla* — sem frameworks nem dependências de build
- **Font Awesome 6** (ícones) e **Google Fonts** (Montserrat + Open Sans)
- **`localStorage`** para lembrar se o tutorial já foi visto
- ✅ **Zero dependências de servidor** — basta abrir os arquivos no navegador

---

## 📁 Estrutura do projeto

```
extensao/
├── index.html              # 🌐 Página inicial
├── problema.html           # 🌐 O problema
├── solucao.html            # 🌐 Como ajuda
├── funcionalidades.html    # 🌐 O que faz
├── precos.html             # 🌐 Planos e preços
├── login.html              # 🌐 Entrar
├── cadastro.html           # 🌐 Criar conta
├── dashboard.html          # 📱 Painel (área logada)
├── novo-lancamento.html    # 📱 Anotar conta
├── historico.html          # 📱 Minhas contas
├── relatorios.html         # 📱 Relatórios
├── style.css               # 🎨 Estilos de todo o sistema
├── tutorial.js             # 🧭 Tutorial guiado passo a passo
└── docs/
    └── img/                # 🖼 Capturas de tela (este README)
```

---

## ▶ Como executar

Não precisa instalar nada. É um site estático.

**Opção 1 — abrir direto:**
```bash
# basta abrir o arquivo no navegador
start index.html        # Windows
```

**Opção 2 — servidor local (recomendado):**
```bash
# com Python
python -m http.server 8000

# ou com Node
npx serve .
```
Depois acesse **http://localhost:8000** no navegador.

> 📱 Dica: abra as ferramentas de desenvolvedor (F12) e ative o modo dispositivo móvel para ver o layout pensado para o celular, com o menu inferior e botões grandes.

---

## 🧭 Destaque: tutorial guiado

Na **primeira vez** que o produtor entra no painel, um passo a passo aparece sozinho: acende uma "luz" em cada parte importante da tela e explica com texto grande e simples. Pode ser revisto a qualquer hora pelo botão **"Ajuda (?)"**.

Foi feito **sem bibliotecas externas** e **funciona offline** — ideal para quem tem pouco contato com tecnologia.

![Tutorial guiado no painel](docs/img/dashboard-tutorial.png)

---

## ♿ Acessibilidade

O AgroCount foi desenhado para o público do campo, com atenção a quem não tem intimidade com tecnologia:

- 🔠 **Letras e botões grandes**, fáceis de tocar
- 🎨 **Código de cores consistente:** 🟢 verde = entrou · 🔴 vermelho = saiu · 🟡 amarelo = saldo
- 🗣 **Linguagem simples**, sem termos técnicos ("Anotar conta" em vez de "lançamento financeiro")
- 📱 **Menu inferior fixo** no celular, com os atalhos principais sempre à mão
- 🧭 **Tutorial guiado** reativável a qualquer momento

---

## 📜 Licença

Distribuído sob a licença **MIT**. Sinta-se livre para usar, estudar e adaptar.

---

<div align="center">

**AgroCount** — *Ajudando o produtor a cuidar do dinheiro do campo.* 🌾

</div>
