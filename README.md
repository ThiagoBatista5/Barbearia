# 💈 Nh Barbearia

Site institucional da **Nh Barbearia**, desenvolvido para apresentar os serviços, valores e permitir o agendamento de horários de forma prática e moderna.

---

## 📋 Sobre o Projeto

Este é um site one-page para uma barbearia localizada em Recife, PE. O objetivo é oferecer uma experiência visual elegante e intuitiva, permitindo que os clientes conheçam os serviços e façam agendamentos diretamente pelo site.

### ✨ Funcionalidades

- **Apresentação da Barbearia** — Identidade visual com logo e localização
- **Serviços e Preços** — Cards com os principais serviços (Corte Clássico, Barba Completa, Corte + Barba)
- **Agendamento Online** — Formulário para marcar horário com confirmação por WhatsApp
- **Design Responsivo** — Layout adaptável para diferentes dispositivos
- **Navegação Suave** — Scroll automático para as seções do site

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Descrição |
|------------|-----------|
| [React](https://react.dev/) | Biblioteca JavaScript para construção de interfaces |
| [Vite](https://vitejs.dev/) | Build tool rápida e moderna |
| [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS) | Estilização customizada com design elegante |

---

## 📁 Estrutura do Projeto

```
barbearia-site/
├── public/                 # Arquivos públicos
├── src/
│   ├── Components/
│   │   ├── Inicio/
│   │   │   ├── Header.jsx      # Cabeçalho com título da barbearia
│   │   │   ├── header.css      # Estilos do header
│   │   │   └── Logo.png        # Logo da barbearia
│   │   ├── Container-1/
│   │   │   ├── Section-1.jsx   # Seção inicial (logo, localização, botões)
│   │   │   ├── section1.css    # Estilos da seção inicial
│   │   │   └── assets/         # Imagens da galeria
│   │   ├── Container-2/
│   │   │   ├── Servicos.jsx    # Cards de serviços e preços
│   │   │   └── Servicos.css    # Estilos dos serviços
│   │   ├── Container-3/
│   │   │   ├── Form.jsx        # Formulário de agendamento
│   │   │   └── form.css        # Estilos do formulário
│   │   └── Container-4/
│   │       ├── Footer.jsx      # Rodapé com informações
│   │       └── footer.css      # Estilos do rodapé
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos globais do App
│   ├── main.jsx            # Ponto de entrada da aplicação
│   ├── index.css           # Reset e estilos base
│   └── back.png            # Imagem de fundo
├── index.html              # HTML principal
├── package.json            # Dependências e scripts
├── vite.config.js          # Configuração do Vite
└── eslint.config.js        # Configuração do ESLint
```

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Passo a passo

1. **Clone o repositório:**

```bash
git clone https://github.com/seu-usuario/barbearia-site.git
cd barbearia-site
```

2. **Instale as dependências:**

```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

4. **Acesse no navegador:**

```
http://localhost:5173
```

---

## 📦 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Executa a verificação de código com ESLint |

---

## 🎨 Seções do Site

| Seção | Descrição |
|-------|-----------|
| **Header** | Título estilizado da barbearia |
| **Início** | Logo, localização (Recife, PE), botões de ação |
| **Serviços** | Três cards com preços: Corte Clássico (R$ 19,99), Barba Completa (R$ 14,99), Corte + Barba (R$ 34,99) |
| **Agendamento** | Formulário com nome, WhatsApp, serviço, data e horário |
| **Footer** | Informações de copyright e créditos |

---

## 🖼️ Preview

O site possui um design elegante com tipografia estilizada, utilizando fontes decorativas que remetem à tradição das barbearias clássicas.

---

## 👨‍💻 Autor

**Thiago Batista**

- 💈 Projeto: Nh Barbearia
- 📍 Localização: Recife, PE
- © 2024 — Todos os direitos reservados

---

## 📄 Licença

Este projeto é de uso privado e todos os direitos são reservados à Nh Barbearia.

