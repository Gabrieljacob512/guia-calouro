# Regras Permanentes — Guia do Calouro UNEB (Campus II — Alagoinhas)

Estas regras governam qualquer alteração ou expansão futura neste repositório.

## 1. Stack Obrigatória
- Utilizar **exclusivamente HTML5 semântico, CSS3 e JavaScript puro (Vanilla JS)**.
- **Não** introduzir frameworks ou bibliotecas externas (React, Vue, Next.js, Tailwind, Bootstrap, jQuery).
- Todo script JS nas páginas HTML deve usar `<script defer>` clássico com IIFE `(() => { ... })();` (sem `type="module"`), garantindo funcionamento pleno inclusive via `file://` no Windows 11.

## 2. Política de Mídia (100% WebP e Zero Vídeos)
- Todo arquivo de imagem em `assets/img/` deve estar no formato **`.webp`**.
- **Proibido** inserir `<video>`, `<source>` de vídeo ou `<iframe>` de streaming (YouTube, Vimeo etc.). Quando houver tutoriais em vídeo no site oficial da UNEB, fornecer apenas link externo descritivo com aviso.
- Toda `<img>` deve declarar `width`, `height` e `alt` descritivo (ou `alt=""` se puramente decorativa).
- Micro-ícones de interface (`<= 24px`) podem usar `<svg aria-hidden="true" focusable="false">` inline com `currentColor`.

## 3. Equilíbrio do Campus II & Linguagem Simples
- Tratar os **3 departamentos do Campus II (Alagoinhas)** com o mesmo peso estrutural e visual: **DCET II**, **DEDC II** e **DLLARTES II**.
- Seguir a **Política Nacional de Linguagem Simples (Lei nº 15.263/2025)** e diretrizes **WCAG 2.2 AA/AAA + eMAG 3.1**:
  - Escrever a sigla por extenso na primeira menção de cada página (ex.: *Núcleo de Pesquisa e Extensão (NUPE)*);
  - Evitar parágrafos longos, jargões não explicados e links genéricos como `"clique aqui"` ou `"saiba mais"`;
  - Manter alvos interativos com no mínimo `48×48px`.

## 4. Rigor Factual & Fontes Oficiais
- **Nunca inventar** URLs, valores de bolsas, critérios de renda ou contatos.
- Consultar e respeitar sempre [`ideias/06-diretorio-links-oficiais.md`](./ideias/06-diretorio-links-oficiais.md) e [`arquitetura/03-arquitetura-consolidada.md`](./arquitetura/03-arquitetura-consolidada.md).
- **Termos banidos** (não utilizar como nomenclatura da UNEB): `SGTI` (usar **GERINF**), `SISAE` (usar **SISBA**), `SECE` (usar **CPS**), `mapas.uneb.br`.
- Todo dado volátil (editais, bolsas, salários mínimos, calendários, cursos) deve residir em `assets/data/*.json` com os campos `reference_period`, `verified_at`, `source_url` e `source_title`.

## 5. Pipeline Obrigatória Antes de Cada Commit
1. Editar dados em `assets/data/*.json` ou parciais em `partials/*.html` (nunca editar manualmente trechos gerados dentro dos HTMLs).
2. Executar:
   ```bash
   node scripts/build-static.mjs
   node scripts/build-static.mjs --check
   node scripts/validate-assets.mjs
   ```
3. Confirmar orçamento de 1ª carga fria `<= 265 KB` por página e zero erros de auditoria.

## 6. Fluxo Automatizado de Commit, PR e Merge (Dois Agentes)
Sempre que o usuário pedir para **commitar na `feat-gabriel-jacob`**, **subir alterações**, **abrir Pull Request** ou **publicar na `main`**, executar obrigatoriamente o fluxo em duas etapas com agentes separados:
1. **Agente 1 (`committer-feat-gabriel`):** seguir [`.agents/skills/committer-feat-gabriel/SKILL.md`](./.agents/skills/committer-feat-gabriel/SKILL.md) — validar SSOT/ativos, revisar o diff, commitar e enviar para `origin/feat-gabriel-jacob`.
2. **Agente 2 (`pr-revisor-merge-main`):** seguir [`.agents/skills/pr-revisor-merge-main/SKILL.md`](./.agents/skills/pr-revisor-merge-main/SKILL.md) — abrir/atualizar PR para `main`, avaliar conflitos e qualidade, resolver conflitos quando existirem, fazer merge na `main` (preservando a branch `feat-gabriel-jacob`) e sincronizar `main` e `feat-gabriel-jacob` localmente.
