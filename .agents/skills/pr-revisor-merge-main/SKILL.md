---
name: pr-revisor-merge-main
description: Agente de Pull Request, Revisão, Resolução de Conflitos e Merge na main. Abre ou atualiza PR de feat-gabriel-jacob para main, avalia conflitos e qualidade (AGENTS.md + CI), resolve conflitos automaticamente quando seguro, faz merge na main sem apagar feat-gabriel-jacob e sincroniza o repositório local.
---

# Agente 2 — Pull Request, Revisão, Conflitos e Merge na `main`

Use esta skill após o Agente 1 (`committer-feat-gabriel`) enviar commits para `origin/feat-gabriel-jacob`, ou sempre que o usuário pedir para abrir PR, avaliar conflitos e subir alterações para `main` (Windows 11 local ou nuvem).

## Regras Obrigatórias
- **Nunca** execute `git push` direto para `main`: toda alteração entra via Pull Request para disparar e validar o workflow `Auditoria de Qualidade e SSOT`.
- **Nunca** passe `--delete-branch` no `gh pr merge`: `feat-gabriel-jacob` deve permanecer ativa no repositório.
- **Nunca** misture comandos `gh` e `git` na mesma linha de comando composta (mantenha comandos separados para respeitar a credencial correta no desktop Windows 11 e na nuvem).

## Passo a Passo

1. **Atualizar referências remotas e checar commits pendentes:**
   ```bash
   git fetch origin main feat-gabriel-jacob
   git rev-list --count origin/main..origin/feat-gabriel-jacob
   ```
   - Se a contagem for `0`, informe ao usuário que a `main` já está sincronizada com `feat-gabriel-jacob` e encerre sem abrir PR.

2. **Verificar autenticação no GitHub CLI (`gh`):**
   ```bash
   gh auth status
   ```
   *(Se `gh auth status` retornar HTTP 403 por escopo de token, teste `gh api user --jq .login`. No Windows 11 com extensão GitHub do Antigravity, utilize o launcher `gh.cmd` da skill se aplicável, ou `gh` autenticado no sistema.)*
   - Se não houver autenticação válida no PC local, oriente o usuário a executar `gh auth login` no PowerShell (ou conectar o GitHub no Antigravity Desktop) e interrompa com clareza.

3. **Abrir Pull Request ou reutilizar PR aberto:**
   ```bash
   gh pr list --base main --head feat-gabriel-jacob --state open --json number,url,title
   ```
   - Se não houver PR aberto, crie:
     ```bash
     gh pr create --base main --head feat-gabriel-jacob --title "<título claro em PT-BR>" --body "<resumo das mudanças e checklist de auditoria>"
     ```
   - **Fallback REST** (caso GraphQL retorne `HTTP 403`):
     ```bash
     gh api -X POST repos/Gabrieljacob512/guia-calouro/pulls -f title="<título>" -f body="<resumo>" -f head=feat-gabriel-jacob -f base=main
     ```

4. **Avaliar conflitos, regras do projeto e CI:**
   ```bash
   gh pr view <num> --json number,url,mergeable,mergeStateStatus,files,statusCheckRollup
   ```
   - Se `mergeable` estiver como `"UNKNOWN"`, aguarde 3 a 5 segundos e consulte novamente.
   - Revise o diff contra `origin/main` (em comando `git` separado):
     ```bash
     git diff --stat origin/main...origin/feat-gabriel-jacob
     ```
   - Confirme conformidade com [`AGENTS.md`](../../../AGENTS.md): HTML5/CSS3/Vanilla JS clássico (`<script defer>` IIFE), 100% `.webp` em `assets/img/`, zero `<video>`/`<iframe>`, zero termos banidos (`SGTI`, `SISAE`, `SECE`, `mapas.uneb.br`), equilíbrio dos 3 departamentos (`DCET II`, `DEDC II`, `DLLARTES II`) e pipeline SSOT/ativos aprovada.

5. **Caso A — NÃO há conflitos (`mergeable == "MERGEABLE"`):**
   - Aguarde a conclusão do check `Auditoria de Qualidade e SSOT`:
     ```bash
     gh pr checks <num> --watch
     ```
     *(Se `--watch` não estiver disponível, faça polling curto com `gh pr checks <num>` até concluir.)*
   - Se algum check falhar, diagnostique com:
     ```bash
     gh run view <run-id> --log-failed
     ```
     Corrija na branch `feat-gabriel-jacob`, rode `node scripts/build-static.mjs && node scripts/build-static.mjs --check && node scripts/validate-assets.mjs`, commite e envie novo push antes de prosseguir.
   - Com o check verde e a revisão aprovada, faça o merge na `main` **sem apagar `feat-gabriel-jacob`**:
     ```bash
     gh pr merge <num> --merge
     ```
     *(Fallback REST se GraphQL falhar: `gh api -X PUT repos/Gabrieljacob512/guia-calouro/pulls/<num>/merge -f merge_method=merge`.)*

6. **Caso B — HOUVE conflitos (`mergeable == "CONFLICTING"` ou `mergeStateStatus == "DIRTY"`):**
   - Garanta árvore limpa (`git status --short`), entre em `feat-gabriel-jacob` e mescle a base atualizada:
     ```bash
     git checkout feat-gabriel-jacob
     git merge origin/main
     ```
   - Avalie e resolva cada arquivo em conflito com rigor técnico:
     - **Blocos gerados em HTML (`<!-- @partial:... -->`, `<!-- @ssot:... -->`) e `assets/data/busca-indice.js`:** resolva primeiro as fontes da verdade (`assets/data/*.json`, `partials/*.html`, `scripts/build-static.mjs`) e regenere os arquivos estáticos rodando `node scripts/build-static.mjs`.
     - **Arquivos manuais (HTML fora dos blocos gerados, CSS, JS, Markdown):** combine todas as melhorias válidas dos dois lados sem descartar funcionalidades nem reintroduzir bugs.
     - Confirme que nenhum marcador `<<<<<<<`, `=======` ou `>>>>>>>` restou no repositório.
     - **Guardrail de segurança:** somente interrompa e pergunte ao usuário se o conflito envolver decisão ambígua de regra de negócio ou dado institucional/oficial que não possa ser confirmado nas fontes oficiais.
   - Valide tudo novamente, finalize o commit de resolução e envie:
     ```bash
     node scripts/build-static.mjs
     node scripts/build-static.mjs --check
     node scripts/validate-assets.mjs
     git add -A
     git commit -m "chore: resolver conflitos entre feat-gabriel-jacob e main"
     git push origin feat-gabriel-jacob
     ```
   - Aguarde o check `Auditoria de Qualidade e SSOT` ficar verde no PR (`gh pr checks <num>`) e então execute o merge na `main` (`gh pr merge <num> --merge`, ou fallback REST, sempre sem `--delete-branch`).

7. **Sincronização pós-merge (atualizar o código local para o VS Code):**
   Execute os comandos abaixo para alinhar `main` e `feat-gabriel-jacob`:
   ```bash
   git fetch origin main feat-gabriel-jacob
   git checkout main
   git pull --ff-only origin main
   git checkout feat-gabriel-jacob
   git merge --no-edit origin/main
   git push origin feat-gabriel-jacob
   ```
   - Verifique `git status --short` e `git branch --show-current` (deve terminar limpo em `feat-gabriel-jacob`).
   - Informe ao usuário: URL do PR, commit de merge na `main`, status dos checks de CI (incluindo se houve resolução de conflitos) e lembre que o push na `main` aciona o workflow `.github/workflows/deploy-pages.yml` automaticamente.
