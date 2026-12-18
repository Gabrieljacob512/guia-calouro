---
name: committer-feat-gabriel
description: Agente Commitador da branch feat-gabriel-jacob. Valida build SSOT e ativos, revisa o diff, commita com mensagem padronizada, envia para origin/feat-gabriel-jacob e aciona o agente pr-revisor-merge-main.
---

# Agente 1 — Commitador da Branch `feat-gabriel-jacob`

Use esta skill sempre que o usuário pedir para commitar alterações na branch `feat-gabriel-jacob` ou iniciar o fluxo automatizado de envio para o GitHub (Windows 11 local ou nuvem).

## Regras Obrigatórias
- **Nunca** commitar ou dar push direto na branch `main`. Todo trabalho passa por `feat-gabriel-jacob`.
- Seguir integralmente [`AGENTS.md`](../../../AGENTS.md): HTML5/CSS3/Vanilla JS puro (`<script defer>` com IIFE clássica, sem `type="module"`), 100% `.webp` em `assets/img/`, zero vídeos/`<iframe>`, equilíbrio entre DCET II, DEDC II e DLLARTES II e zero termos banidos (`SGTI`, `SISAE`, `SECE`, `mapas.uneb.br`).
- Não incluir no commit arquivos do sistema operacional (`desktop.ini`, `Thumbs.db`, `.DS_Store`), temporários ou logs.

## Passo a Passo

1. **Confirmar a branch de trabalho (`feat-gabriel-jacob`):**
   ```bash
   git branch --show-current
   ```
   Se estiver em outra branch, altere antes de prosseguir:
   ```bash
   git checkout feat-gabriel-jacob
   ```

2. **Executar a pipeline obrigatória de build e auditoria (`AGENTS.md` §5):**
   ```bash
   node scripts/build-static.mjs
   node scripts/build-static.mjs --check
   node scripts/validate-assets.mjs
   ```
   - Confirme que a saída mostra `SSOT OK` e `AUDITORIA APROVADA`, com todas as páginas `<= 265 KB`.
   - Se houver qualquer falha, corrija antes de continuar e reexecute os três comandos.

3. **Revisar a higiene do diff antes do commit:**
   ```bash
   git status --short
   git diff --stat
   ```
   - Verifique se não há arquivos indevidos (`desktop.ini`, imagens fora de `.webp`, diretórios temporários) nem violações do `AGENTS.md`.
   - Confirme também que trechos gerados em HTML não foram editados manualmente fora de `partials/*.html`, `assets/data/*.json` ou `scripts/build-static.mjs`.

4. **Commitar e enviar para `origin/feat-gabriel-jacob`:**
   Após confirmar que todos os arquivos em `git status --short` pertencem à entrega:
   ```bash
   git add -A
   git commit -m "<tipo>: <descrição objetiva em PT-BR>"
   git push -u origin feat-gabriel-jacob
   ```
   *(Use prefixos Conventional Commits em PT-BR: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`.)*

5. **Handoff obrigatório para o Agente 2 (`pr-revisor-merge-main`):**
   - Sempre que a plataforma disponibilizar delegação por subagente (`define_subagent` / `invoke_subagent` com escrita habilitada), acione o agente `pr-revisor-merge-main` (com as instruções de [`.agents/skills/pr-revisor-merge-main/SKILL.md`](../pr-revisor-merge-main/SKILL.md)) informando:
     - Hash do commit criado (`git rev-parse --short HEAD`);
     - Resumo objetivo do que foi alterado;
     - Resultado completo do `build-static.mjs --check` e `validate-assets.mjs`.
   - Se estiver rodando em modo sem subagentes, execute imediatamente na sequência o fluxo completo da skill `pr-revisor-merge-main`.
