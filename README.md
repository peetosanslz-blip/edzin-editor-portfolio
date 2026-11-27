<div align="center">

<img src="images/mascote.webp" alt="Mascote do Edzin" width="180">

# Edzin's Basement

**Portfólio de edição de vídeo · MMV · Motion Design**

*editando do porão pro mundo*

[![HTML5](https://img.shields.io/badge/HTML5-0b0b09?style=for-the-badge&logo=html5&logoColor=f2b32c)](#-tecnologias)
[![CSS3](https://img.shields.io/badge/CSS3-0b0b09?style=for-the-badge&logo=css3&logoColor=f2b32c)](#-tecnologias)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES_Modules-0b0b09?style=for-the-badge&logo=javascript&logoColor=f2b32c)](#-tecnologias)
[![GSAP](https://img.shields.io/badge/GSAP-0b0b09?style=for-the-badge&logo=greensock&logoColor=f2b32c)](#-tecnologias)
[![Netlify](https://img.shields.io/badge/Netlify-0b0b09?style=for-the-badge&logo=netlify&logoColor=f2b32c)](https://edzinxyz.netlify.app/)

🔗 **Site no ar:** [edzinxyz.netlify.app](https://edzinxyz.netlify.app/)

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [O que o site apresenta](#-o-que-o-site-apresenta)
- [Páginas e seções](#-páginas-e-seções)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como funciona (por dentro)](#-como-funciona-por-dentro)
- [Como rodar localmente](#-como-rodar-localmente)
- [Como editar o conteúdo](#-como-editar-o-conteúdo)
- [Design](#-design)
- [Autor](#-autor)

---

## 🎬 Sobre o projeto

**Edzin's Basement** é o portfólio pessoal de **Edzin**, editor de vídeo focado em **MMV** (Manga Music Video), **motion design** e **edição autoral**.

O site é uma *single page* (uma página só, com rolagem por seções). Ele reúne os trabalhos do editor, conta quem ele é e oferece canais de contato para freelas, collabs e comissões.

---

## 🖼️ O que o site apresenta

| Conteúdo | Descrição |
|---|---|
| **Identidade visual** | Nome da marca, mascote cartoon e estilo "doodle" (traço desenhado à mão) em carvão e dourado |
| **Reel em destaque** | Vídeo principal do editor, aberto direto na tela inicial |
| **Portfólio de trabalhos** | Grade de vídeos do YouTube, com filtro por categoria (MMV, Motion, Edit) |
| **Sobre o editor** | Três "capítulos": quem é, ferramentas e estilo de edição |
| **Kit de ferramentas** | After Effects, Premiere Pro, DaVinci Resolve, Photoshop e Audition |
| **Contato** | Instagram, YouTube, Discord e X (Twitter) |

---

## 🧭 Páginas e seções

O site tem **uma única página** (`index.html`), dividida em seções navegáveis por âncoras:

| Seção | Âncora | Conteúdo |
|---|---|---|
| **Tela de carregamento** | — | Loader com frases temáticas ("Abrindo a porta...", "Descendo o porão...") |
| **Início (Hero)** | `#inicio` | Título "Edzin's Basement", tagline, botão "Ver trabalhos", reel em destaque e mascote animado |
| **Marquee** | — | Faixa de texto em movimento: MMV · Motion Design · Edit · Kinetic Type · VFX · Color Grade |
| **Trabalhos** | `#trabalhos` | Filtros por categoria + grade de cards de vídeo |
| **Sobre** | `#sobre` | Capítulos *quem*, *ferramentas* e *estilo* + kit principal |
| **Contato** | `#contato` | Chamada "Vamos criar algo?" + cartões de redes sociais |
| **Rodapé** | — | Copyright com ano automático e botão "voltar ao topo" |
| **Lightbox** | — | Janela modal com o player do YouTube |

---

## ✨ Funcionalidades

### Conteúdo e navegação
- 🎞️ **Portfólio dinâmico:** os cards são gerados a partir de `data/projects.json`.
- 🏷️ **Filtro por categoria:** Todos, MMV, Motion e Edit, sem recarregar a página.
- ▶️ **Player em lightbox:** abre o vídeo do YouTube (`youtube-nocookie.com`) em uma janela sobre a página. Fecha com o botão, clicando fora ou com a tecla `Esc`.
- 🧭 **Navegação por âncoras** com rolagem suave até cada seção.
- 📱 **Menu mobile:** botão hambúrguer com menu em tela cheia.
- 📋 **Copiar Discord:** um clique copia o usuário e mostra "copiado!". Se a Clipboard API falhar, há um *fallback* com `execCommand`.

### Idiomas
- 🌐 **Site bilíngue (PT / EN):** o botão alterna o idioma sem recarregar.
- 💾 **Idioma lembrado:** a escolha fica salva no `localStorage`.
- 📝 **Textos em JSON:** todas as traduções ficam em `data/i18n.json`.
- ♿ **Acessibilidade traduzida:** atributos como `aria-label` e `alt` também mudam de idioma.

### Animações e efeitos
- ⏳ **Loader animado** com tempo mínimo de exibição e *failsafe* em CSS.
- 🎬 **Intro do hero com GSAP:** as linhas do título sobem de dentro de uma máscara, em sequência.
- 🌀 **Scroll suave** com **Lenis**.
- 🧲 **Parallax no hero:** o conteúdo se move e esmaece ao rolar.
- 🔤 **Text scramble** no nome da marca (`EDZIN`) ao carregar e ao passar o mouse.
- 👁️ **Reveal on scroll:** os elementos aparecem ao entrar na tela, usando `IntersectionObserver`.
- 🎞️ **Marquee infinito** de especialidades.
- 🐾 **Mascote flutuante** em loop.
- 📺 **Cards com cara de player de vídeo:** barra de progresso, ícones e botão de play.
- 🎞️ **Grain e scanlines:** camadas sobrepostas que dão textura de filme antigo.

### Acessibilidade, SEO e desempenho
- ♿ Respeita `prefers-reduced-motion`, reduzindo ou desligando as animações.
- ⌨️ Cards acessíveis pelo teclado (`Tab`, `Enter` e `Espaço`).
- 🎯 `:focus-visible` estilizado, `aria-label` nos botões e ícones decorativos com `aria-hidden`.
- 🔍 Meta tags de SEO, **Open Graph** e **Twitter Card** (com imagem de capa `og-cover.png`).
- 📲 Favicon, `apple-touch-icon` e `theme-color` configurados.
- 🖼️ Imagens com `loading="lazy"` e `decoding="async"`.
- 📐 Layout **responsivo** (3 colunas → 2 → 1) em *breakpoints* de 1080px, 860px e 640px.
- 🧪 Atributos `data-testid` nos elementos principais, prontos para testes automatizados.

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica da página |
| **CSS3** | Variáveis (custom properties), Grid, Flexbox, animações, `clamp()` e `aspect-ratio` |
| **JavaScript (ES Modules)** | Lógica do site, dividida em módulos (`import` / `export`) |
| **[GSAP 3.12.5](https://gsap.com/)** | Animação de entrada do hero (via CDN) |
| **[Lenis 1.1.14](https://lenis.darkroom.engineering/)** | Rolagem suave (via CDN) |
| **YouTube (nocookie)** | Player de vídeo incorporado |
| **Google Fonts** | Anton, Sora, Instrument Serif e IBM Plex Mono |
| **Road Rage** | Fonte display local (`.otf`) |
| **Netlify** | Hospedagem |

---

## 🗂️ Estrutura do projeto

```text
edzins-basement/
├── index.html                 # Página única do site
├── favicon.ico                # Ícone da aba
├── apple-touch-icon.png       # Ícone para iOS
├── README.md
│
├── css/
│   ├── reset.css              # Reset básico de estilos
│   ├── variables.css          # Paleta, tipografia, layout, motion e sombras
│   ├── fonts.css              # @font-face (Road Rage) e utilitários de texto
│   └── style.css              # Estilos do site + camada "Doodle Remix"
│
├── js/
│   ├── main.js                # Ponto de entrada: loader, Lenis, GSAP, menu, parallax
│   ├── portfolio.js           # Cards, filtros e lightbox de vídeo
│   ├── i18n.js                # Sistema de tradução PT/EN
│   ├── reveal.js              # Animação de entrada ao rolar (IntersectionObserver)
│   └── scramble.js            # Efeito "text scramble" da marca
│
├── data/
│   ├── projects.json          # Lista de trabalhos do portfólio
│   └── i18n.json              # Textos em português e inglês
│
├── fonts/
│   └── RoadRage.otf           # Fonte display local
│
└── images/
    ├── mascote.webp           # Mascote do hero
    └── og-cover.png           # Imagem de compartilhamento (1200×630)
```

---

## ⚙️ Como funciona (por dentro)

### Ordem de carregamento
1. O `index.html` carrega os CSS na ordem `reset` → `variables` → `fonts` → `style`.
2. GSAP e Lenis entram via CDN.
3. O `main.js` é carregado como módulo e importa os outros arquivos de `js/`.
4. O `main.js` mostra o loader, aguarda o carregamento da página e então dispara a animação do hero.
5. O `initI18n()` carrega as traduções e, em seguida, o `initPortfolio()` monta a grade de vídeos.

### Responsabilidade de cada módulo

| Módulo | O que faz |
|---|---|
| `main.js` | Orquestra tudo: Lenis, âncoras, menu mobile, header ao rolar, parallax, loader, intro do hero e botão de copiar Discord |
| `portfolio.js` | Busca `projects.json`, desenha os cards, aplica filtros e controla o lightbox |
| `i18n.js` | Troca textos e atributos marcados com `data-i18n` e `data-i18n-attr`, e salva o idioma |
| `reveal.js` | Marca elementos com `data-reveal` como visíveis quando entram na tela |
| `scramble.js` | Classe `TextScramble`, que embaralha caracteres e revela o texto final |

### Sistema de tradução
Basta marcar o elemento no HTML:

```html
<h2 data-i18n="works.title">Trabalhos</h2>
<div data-i18n-attr="aria-label:nav.lang.aria"></div>
```

E criar a chave nos dois idiomas em `data/i18n.json`. Se faltar uma tradução, o site usa o inglês como reserva e, em último caso, mostra a própria chave.

---

## 🚀 Como rodar localmente

Como o site usa **módulos ES** e `fetch` para ler arquivos JSON, ele precisa de um **servidor local**. Abrir o `index.html` direto no navegador (`file://`) não funciona.

**Passo 1.** Baixe ou clone o projeto.

**Passo 2.** Abra a pasta no terminal e inicie um servidor estático. Escolha uma das opções:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .

# VS Code
# Extensão "Live Server" → botão "Go Live"
```

**Passo 3.** Acesse `http://localhost:8000` no navegador.

> 💡 **Para publicar:** é só enviar a pasta para o Netlify, GitHub Pages ou qualquer hospedagem estática. Não há etapa de build.

---

## ✏️ Como editar o conteúdo

### Adicionar um novo trabalho
Abra `data/projects.json` e acrescente um objeto à lista:

```json
{
  "id": "meu-novo-video",
  "titulo": "Título do Vídeo",
  "categoria": "mmv",
  "youtubeId": "ID_DO_VIDEO",
  "descricao": {
    "pt": "Descrição em português.",
    "en": "Description in English."
  }
}
```

| Campo | O que é |
|---|---|
| `id` | Identificador único do projeto |
| `titulo` | Nome exibido no card |
| `categoria` | `mmv`, `motion` ou `edit` (precisa bater com os filtros) |
| `youtubeId` | Código depois de `v=` na URL do YouTube |
| `descricao` | Texto curto em cada idioma |

A miniatura do card é buscada automaticamente no YouTube.

### Trocar textos
Edite `data/i18n.json`, nos blocos `pt` e `en`.

### Mudar cores e fontes
Edite `css/variables.css`. Todas as cores do site saem de lá.

---

## 🎨 Design

O visual mistura o clima **underground** de um "porão" com um traço **doodle**, desenhado à mão.

**Paleta: carvão + dourado**

| Cor | Hex | Uso |
|---|---|---|
| Fundo | `#0b0b09` | Fundo principal |
| Superfície | `#131310` | Cards e blocos |
| Texto | `#f2efe4` | Texto principal |
| Texto suave | `#9b978a` | Textos secundários |
| Acento | `#f2b32c` | Destaques, botões e detalhes |

**Tipografia**

| Fonte | Uso |
|---|---|
| **Road Rage** | Títulos principais, no estilo pincelada |
| **Anton** | Títulos de seção e cards |
| **Sora** | Texto corrido |
| **Instrument Serif** (itálico) | Destaques e capítulos |
| **IBM Plex Mono** | Rótulos, menus e detalhes técnicos |

**Elementos de estilo**
- Bordas irregulares, que imitam traço à mão.
- Sombras duras e deslocadas, como adesivos (*stickers*).
- Elementos levemente rotacionados.
- Linhas onduladas (*squiggles*) em SVG.
- Grain e scanlines por cima de tudo.

---

## 👤 Autor

Desenvolvido por **Ednardo Sousa Cantanhede Filho**.

🐙 GitHub: [github.com/peetosanslz-blip](https://github.com/peetosanslz-blip)

---

<div align="center">

*feito no porão* 🖤💛

</div>
