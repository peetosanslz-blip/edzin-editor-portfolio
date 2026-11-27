# Edzin's Basement — Portfólio

Site estático (HTML + CSS + JS vanilla, GSAP e Lenis via CDN). Sem build, sem npm.

## Rodar localmente
Abra com um servidor local (fetch de JSON não funciona em `file://`):
- VSCode: extensão **Live Server** → botão direito em `index.html` → "Open with Live Server"
- ou terminal: `python3 -m http.server 8080` dentro desta pasta → http://localhost:8080

## Editar conteúdo
- **Vídeos do portfólio**: edite `data/projects.json` — copie um bloco, troque `titulo`, `categoria` (`mmv` | `motion` | `edit`) e o `youtubeId` (o código depois de `watch?v=`). Thumbs carregam automaticamente do YouTube.
- **Textos PT/EN**: edite `data/i18n.json`. Se faltar uma chave em PT, o site usa o EN como fallback.
- **Links sociais**: troque os `href` e handles na seção `Contato` do `index.html` (os atuais são placeholders `@edzinsbasement`).
- **Cores/tipografia**: tudo em `css/variables.css`.

## Deploy (Vercel)
1. Suba esta pasta num repositório do GitHub.
2. Na Vercel: "Add New → Project" → importe o repo → framework "Other" → Deploy. Sem comando de build.
3. Depois ajuste o domínio real em `sitemap.xml` e `robots.txt`.

Alternativas: Netlify (drag-and-drop da pasta) ou GitHub Pages.
