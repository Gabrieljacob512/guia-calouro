---
name: supervisor-organizacao-ux
description: Agente Supervisor 2 — audita arquitetura da informação, ordem das seções, clareza de navegação, equilíbrio dos 3 departamentos do Campus II, responsividade mobile e conformidade técnica com AGENTS.md.
---

# Agente Supervisor 2 — Organização, Arquitetura da Informação e Conformidade Técnica

Use esta skill sempre que precisar auditar se a organização das informações, a ordem da jornada na Home e a engenharia do **Guia do Calouro UNEB Campus II** seguem o padrão das melhores universidades públicas e as regras permanentes de [`AGENTS.md`](../../../AGENTS.md).

## Checklist Obrigatório de Supervisão

Inspecione os arquivos do repositório em modo leitura e verifique cada item abaixo:

1. **Ordem de Seções da Home seguindo a Curva de Ansiedade Decrescente (`index.html`):**
   Confirme que o `<main>` segue exatamente esta progressão do topo ao rodapé:
   1. **Hero de parabenização e boas-vindas** (`.hero-editorial`);
   2. **Busca rápida** (`.search-box` com `#home-search-input`);
   3. **"Uma coisa de cada vez: seus primeiros 5 passos"** (`#primeiros-passos`, antes dos cards temáticos, com botão imprimir `#print-steps-btn` e limpar marcações `#reset-steps-btn`);
   4. **Mapa temático por partes** (`#titulo-temas` em `.grid-3`, ordenado na jornada do ingressante);
   5. **Acolhimento seguro** (`#acolhimento-seguro` — anti-trote, Ouvidoria e saúde mental);
   6. **Acesso oficial direto** (`#titulo-atalhos`);
   7. **Rodapé institucional** (`<!-- @partial:footer:start -->`).

2. **Navegação e Cards Autoexplicativos (Sem Siglas Crípticas Soltas):**
   - Links de siglas no cabeçalho (`partials/header.html`) trazem contexto (`title` descritivo em `NUPE` e `NAIs`)?
   - Cards da Home e links das páginas internas usam texto descritivo claro (proibido `"clique aqui"` / `"saiba mais"`)?

3. **Equilíbrio Estrutural do Campus II (`index.html`, `campus-ii.html`, `nupe.html`, `nais-inclusao.html`):**
   - **DCET II**, **DEDC II** e **DLLARTES II** recebem tratamento rigorosamente equilibrado em destaque, texto e links?

4. **Cobertura da Busca Interna (`scripts/build-static.mjs` e `assets/data/busca-indice.js`):**
   - A busca offline indexa termos críticos novos trazidos pelo benchmark (`trote`, `nome social`, `acolhimento`, `parabens`, `lattes`, `prova final`) apontando diretamente para as âncoras certas?

5. **Conformidade Técnica Integral (`AGENTS.md` §1–§5):**
   - HTML5 semântico + CSS3 + Vanilla JS clássico (`<script defer>` IIFE, zero `type="module"`), funcionando inclusive via `file://`;
   - 100% imagens `.webp` em `assets/img/`, zero `<video>`/`<iframe>`, `rel="noopener noreferrer"` em todos `target="_blank"`;
   - Zero termos banidos (`SGTI`, `SISAE`, `SECE`, `mapas.uneb.br`);
   - Orçamento estrito: soma dos CSS `<= 25.600` bytes (`25 KB`), cada página `<= 265 KB`, `node scripts/build-static.mjs --check` e `node scripts/validate-assets.mjs` aprovados, sem overflow horizontal em desktop e mobile (`390px`).

## Formato do Parecer Obrigatório
Ao concluir a auditoria, emita exatamente:
- **Veredito:** `APROVADO` (se os 5 itens estiverem conformes) ou `AJUSTES OBRIGATÓRIOS` (listando arquivo, linha e correção necessária);
- **Evidências verificadas** (citando arquivos, ordem observada no DOM, bytes de CSS e resultados de auditoria).
