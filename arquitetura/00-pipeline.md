# Pipeline do Projeto — Guia do Calouro UNEB (Campus II — Alagoinhas)

> **Propósito:** Documentar a linha de produção ponta a ponta do projeto, desde a pesquisa verificada até a implementação em HTML5, CSS3 e JavaScript puro, auditoria de acessibilidade/WebP e publicação.

---

## Visão Geral da Pipeline

```text
[Fase 1: Pesquisa + Arquitetura + Revisão]           -> CONCLUÍDA
                  │
                  ▼  (GATE 1: Aprovação do Gabriel)    -> APROVADA
[Fase 2: Push Inicial & Estrutura Windows 11]          -> CONCLUÍDA
                  │
                  ▼
[Fase 3: Customizações (.agents/skills + AGENTS.md)]   -> CONCLUÍDA
                  │
                  ▼
[Fase 4: Design System AAA + Fontes + Imagens WebP]    -> CONCLUÍDA
                  │
                  ▼
[Fase 5: Site Modular (11 HTMLs + SSOT JSON + JS)]     -> CONCLUÍDA
                  │
                  ▼
[Fase 6: Auditoria Automática + Teste Real Navegador]  -> CONCLUÍDA
                  │
                  ▼
[Fase 7: Publicação GitHub Pages & Manutenção Semestral]
```

---

## Fases Detalhadas

### Fase 1 — Pesquisa Verificada, Ideias e Arquitetura Revisada *(CONCLUÍDA)*
- Pesquisa paralela e auditoria em [`ideias/`](../ideias/) (`00` a `06`) e [`arquitetura/`](./) (`01` a `03`).

### Fase 2 — Gate de Aprovação Humana & Setup Windows 11 *(CONCLUÍDA)*
- Commit da Fase 1 enviado para `origin/feat-gabriel-jacob` e criação do script [`scripts/setup-windows11.ps1`](../scripts/setup-windows11.ps1) para organizar `projetos pessoais\guia\guia-calouro` no Windows 11.

### Fase 3 — Customização do Workspace (`AGENTS.md` e `.agents/skills/`) *(CONCLUÍDA)*
- Criação das regras permanentes em [`AGENTS.md`](../AGENTS.md) e das 3 skills sob demanda: `editorial-a11y-css`, `webp-media-pipeline` e `uneb-source-curator`.

### Fase 4 — Design System Portal UNEB, Fontes `.woff2` & Mídia 100% WebP *(CONCLUÍDA)*
- CSS modular com `@layer` em [`assets/css/`](../assets/css/) (`tokens.css`, `base.css`, `layout.css`, `components.css`, `themes.css`), identidade institucional Portal UNEB (`#FFFFFF`/`#F7FAFF`/`#2A4993`/`#CF2E2E`/`#F5B731`), fonte `Poppins`, escala compacta (`15px`) e destaque no hover do menu.
- Fontes `Poppins` (`400`, `600`, `700`) auto-hospedadas em [`assets/fonts/`](../assets/fonts/) (`23,1 KB` total).
- Ilustrações autorais, diagramas em PT-BR e logos oficiais 100% em `.webp` em [`assets/img/`](../assets/img/) (zero vídeos).

### Fase 5 — Desenvolvimento Modular em HTML5, CSS3 e JS Puro *(CONCLUÍDA)*
- 6 arquivos JSON SSOT em [`assets/data/`](../assets/data/), parciais em [`partials/`](../partials/), scripts JS clássicos compatíveis com `file://` (incluindo transições laterais em `transitions.js`) e 11 páginas HTML5 na raiz sincronizadas por [`scripts/build-static.mjs`](../scripts/build-static.mjs).

### Fase 6 — Auditoria de Acessibilidade, Orçamento WebP e Teste Real *(CONCLUÍDA)*
- Auditoria estática automática via [`scripts/validate-assets.mjs`](../scripts/validate-assets.mjs) + inspeção funcional e visual real das páginas, filtros, busca, transições laterais, logos e micro-calculadora em navegador desktop e mobile + workflows CI em [`.github/workflows/`](../.github/workflows/).

### Fase 7 — Publicação e Rotina de Atualização Semestral *(PRÓXIMA ETAPA DE OPERAÇÃO)*
- Quando desejar publicar o site online gratuitamente, fazer merge de `feat-gabriel-jacob` para `main` e ativar **GitHub Pages (GitHub Actions)** via `.github/workflows/deploy-pages.yml`.
- A cada início de semestre (`.1` e `.2`), revisar os JSONs em `assets/data/`, rodar `node scripts/build-static.mjs && node scripts/validate-assets.mjs` e verificar os links mensais no workflow `check-links.yml`.
