# Guia do Calouro — UNEB Campus II (Alagoinhas)

> Portal informativo, acessível e independente para orientar ingressantes da **Universidade do Estado da Bahia (UNEB) — Campus II (Alagoinhas)** sobre vida acadêmica, grade curricular, aulas online, departamentos, pesquisa e extensão (NUPE), acessibilidade (NAIs/SAIN), assistência estudantil, moradia e benefícios vinculados ao vínculo discente.

- **Site oficial ao vivo (GitHub Pages):** https://gabrieljacob512.github.io/guia-calouro/
- **Branch ativa de desenvolvimento:** `feat-gabriel-jacob` (publicação na `main` via Pull Request e GitHub Actions)
- **Stack:** HTML5 semântico, CSS3 em `@layer` e Vanilla JS clássico (`<script defer>` com IIFE, sem `type="module"`), 100% WebP, zero vídeos e orçamento `<= 265 KB` por página na 1ª carga fria.

---

## Principais Recursos e Padrão Editorial

- **Identidade editorial institucional (Portal UNEB):** layout limpo em coluna de leitura única com índice lateral, menu hierárquico por temas, link único por destino e paridade rigorosa entre os 3 departamentos do Campus II (**DCET II**, **DEDC II** e **DLLARTES II**), seguindo prioritariamente as skills instaladas `hallmark` e `frontend-design-uneb`.
- **Vida Acadêmica (`vida-academica.html`):** matrícula no Sagres, regras de frequência (75%) e média (7,0), **calculadora interativa da Prova Final** (`Mf = (7×Mm + 3×Ef) / 10 >= 5`), dicas práticas de certificados de **ACC**, guia do **Currículo Lattes (CNPq)**, protocolo no **SEI Bahia** e marcos do Calendário Acadêmico 2027.
- **Acolhimento, Inclusão e Assistência (`index.html`, `nais-inclusao.html`, `assistencia-estudantil.html`):** checklist imprimível dos primeiros 5 passos, bloco explícito de **combate ao trote abusivo** com canais da **Ouvidoria UNEB**, **Ouvidoria da Mulher Unebiana**, **Sistema TAG (OGE-BA)**, **EMAE / Projeto Dois Altos**, **Direito ao Nome Social (Res. CONSU nº 1.094/2014)**, simulador educativo de renda per capita e regras de permanência sem estigma.
- **Busca offline e portais (`index.html`, `portais-e-contatos.html`):** busca instantânea local (`assets/data/busca-indice.js`), diretório filtrável de portais verificados e glossário completo de siglas, funcionando tanto no GitHub Pages quanto via `file://`.

---

## Como Abrir e Organizar no Seu Windows 11 (`projetos pessoais\guia\guia-calouro`)

### Opção 1 — Comando único no PowerShell do Windows 11
Abra o **PowerShell** e cole o comando abaixo (cria `projetos pessoais\guia`, clona a branch `feat-gabriel-jacob` e abre `index.html` no navegador):

```powershell
New-Item -ItemType Directory -Force -Path "$HOME\projetos pessoais\guia" | Out-Null; Set-Location "$HOME\projetos pessoais\guia"; git clone -b feat-gabriel-jacob https://github.com/Gabrieljacob512/guia-calouro.git guia-calouro; Start-Process "$HOME\projetos pessoais\guia\guia-calouro\index.html"
```

### Opção 2 — Usar o script pronto incluído no repositório
Depois de clonar ou atualizar, você também pode executar [`scripts/setup-windows11.ps1`](./scripts/setup-windows11.ps1) no PowerShell.

*(Todos os scripts do site usam JS clássico sem `type="module"` e índice `busca-indice.js`, funcionando diretamente ao abrir `index.html` via `file://` no navegador ou publicado no GitHub Pages.)*

---

## Estrutura do Projeto

- **Páginas HTML5 estáticas (raiz):** `index.html`, `campus-ii.html`, `vida-academica.html`, `aulas-online.html`, `nupe.html`, `nais-inclusao.html`, `beneficios.html`, `assistencia-estudantil.html`, `pos-graduacao.html`, `portais-e-contatos.html` e `404.html`.
- **Regras, Skills e Agentes Permanentes:** [`AGENTS.md`](./AGENTS.md) e [`.agents/skills/`](./.agents/skills/):
  - **Design e Front-end (prioridade em conflitos de design):** `hallmark` e `frontend-design-uneb`;
  - **Diretrizes base, Mídia e Curadoria:** `editorial-a11y-css`, `webp-media-pipeline` e `uneb-source-curator`;
  - **Agentes Supervisores:** `supervisor-padrao-calouro` e `supervisor-organizacao-ux`;
  - **Fluxo Git/GitHub:** `committer-feat-gabriel` (Agente 1) e `pr-revisor-merge-main` (Agente 2).
- **Design System, JS Puro, Fontes e Imagens 100% WebP:** [`assets/`](./assets/) (`css/`, `js/`, `data/`, `fonts/`, `img/`).
- **Parciais e Automação SSOT (Node sem dependências externas):** [`partials/`](./partials/) e [`scripts/`](./scripts/) (`build-static.mjs`, `validate-assets.mjs`, `setup-windows11.ps1`).
- **Workflows GitHub Actions:** [`.github/workflows/`](./.github/workflows/) (`ci-quality.yml`, `check-links.yml`, `deploy-pages.yml`).
- **Pesquisa Verificada, Benchmark e Arquitetura:** [`ideias/`](./ideias/) (`00` a `07`, incluindo [`ideias/07-benchmark-guias-calouro-universidades.md`](./ideias/07-benchmark-guias-calouro-universidades.md)) e [`arquitetura/`](./arquitetura/) (`00` a `03`).

---

## Manutenção Semestral e Validação Local

Sempre que atualizar dados em [`assets/data/*.json`](./assets/data/) ou os parciais em [`partials/`](./partials/), execute:

```bash
node scripts/build-static.mjs
node scripts/build-static.mjs --check
node scripts/validate-assets.mjs
```

Para publicar online via GitHub Pages: envie commits para `feat-gabriel-jacob`, abra o Pull Request para `main` e aguarde o workflow `Auditoria de Qualidade e SSOT` antes do merge (que aciona automaticamente `Publicar no GitHub Pages`).
