# Wesley Silva (`BitNers`) — Back-End Engineering Portfolio

Portfólio profissional estático publicado via **GitHub Pages**, projetado para alta legibilidade técnica, performance imediata e manutenção simples sem etapa de build.

- **Versão em Português (PT-BR):** https://bitners.github.io/portfolio/
- **English Version (EN):** https://bitners.github.io/portfolio/global/

---

## Arquitetura & Decisões Técnicas / Architecture

- **Zero dependências pesadas:** HTML5 semântico, CSS moderno com Custom Properties (`assets/css/style.css`), ícones SVG inline e Vanilla ES6 JS (`assets/js/app.js`).
- **Bilíngue nativo & SEO-friendly:** `index.html` (PT-BR) e `global/index.html` (EN) pré-renderizados no HTML estático (indexáveis sem JavaScript), com alternância instantânea `PT / EN` no cabeçalho.
- **Tema escuro e claro:** paleta dark grafite (`#0B0F17`) como padrão com alternância para light mode (`#F8FAFC`) persistida em `localStorage`.
- **Estudos de Caso interativos:** filtros por domínio técnico e modais acessíveis (`<dialog>`) com fluxo arquitetural no formato *Problema → Decisões Técnicas → Stack → Resultado*.
- **Contato sem atrito:** cópia de e-mail em 1 clique + links diretos para LinkedIn, GitHub e download de CV em PDF.

## Estrutura / Structure

```text
.
├── index.html               # Entrada principal (PT-BR) + toggle PT/EN
├── global/
│   └── index.html           # Entrada em inglês (EN) + toggle PT/EN
└── assets/
    ├── css/style.css        # Design system (dark/light + responsivo)
    ├── js/app.js            # i18n, tema, filtros, modais e copy email
    ├── docs/                # Currículos em PDF (PT e EN)
    └── images/              # Favicon SVG, avatar e mídia dos cases
```
