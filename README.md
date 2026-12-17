# Guia do Calouro — UNEB Campus II (Alagoinhas)

> Portal informativo, acessível e independente para orientar ingressantes da **Universidade do Estado da Bahia (UNEB) — Campus II (Alagoinhas)** sobre vida acadêmica, grade curricular, aulas online, departamentos, pesquisa e extensão (NUPE), acessibilidade (NAIs/SAIN), assistência estudantil, moradia e benefícios vinculados ao vínculo discente.

- **Branch ativa:** `feat-gabriel-jacob`
- **Status na Pipeline:** **Fases 1 a 6 concluídas** — site completo implementado em HTML5, CSS3 e JavaScript puro (100% WebP, zero vídeos, SSOT JSON e customizações em `.agents/`).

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
- **Customizações e Skills:** [`AGENTS.md`](./AGENTS.md) e [`.agents/skills/`](./.agents/skills/) (`editorial-a11y-css`, `webp-media-pipeline`, `uneb-source-curator`).
- **Design System, JS Puro, Fontes e Imagens 100% WebP:** [`assets/`](./assets/) (`css/`, `js/`, `data/`, `fonts/`, `img/`).
- **Parciais e Automação SSOT (Node 22 sem dependências):** [`partials/`](./partials/) e [`scripts/`](./scripts/) (`build-static.mjs`, `validate-assets.mjs`, `setup-windows11.ps1`).
- **Workflows GitHub Actions:** [`.github/workflows/`](./.github/workflows/) (`ci-quality.yml`, `check-links.yml`, `deploy-pages.yml`).
- **Pesquisa Verificada e Arquitetura Revisada:** [`ideias/`](./ideias/) (`00` a `06`) e [`arquitetura/`](./arquitetura/) (`00` a `03`).

---

## Manutenção Semestral e Validação Local

Sempre que atualizar dados em [`assets/data/*.json`](./assets/data/) ou os parciais em [`partials/`](./partials/), execute:

```bash
node scripts/build-static.mjs
node scripts/build-static.mjs --check
node scripts/validate-assets.mjs
```

Para publicar online via GitHub Pages quando quiser: faça merge da branch `feat-gabriel-jacob` para `main` e ative **Settings → Pages → Build and deployment → GitHub Actions**.