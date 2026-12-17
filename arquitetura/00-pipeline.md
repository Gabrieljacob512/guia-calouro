# Pipeline do Projeto — Guia do Calouro UNEB (Campus II — Alagoinhas)

> **Propósito:** Definir a linha de produção completa do projeto antes do início da codificação, garantindo pesquisa verificada, arquitetura revisada, validação humana e entrega sustentável em HTML, CSS e JavaScript puro.

---

## Visão Geral da Pipeline

```text
[Fase 1: Pesquisa + Arquitetura + Revisão]
                  │
                  ▼  (GATE 1: Revisão do Gabriel + push feat-gabriel-jacob)
[Fase 2: Aprovação & Organização Local (projetos pessoais/guia/guia-calouro)]
                  │
                  ▼
[Fase 3: Customização do Workspace (.agents/ skills e regras aprovadas)]
                  │
                  ▼
[Fase 4: Design System Editorial & Conversão de Imagens para WebP]
                  │
                  ▼
[Fase 5: Implementação Modular em HTML5 + CSS3 + JS Puro]
                  │
                  ▼  (GATE 2: Auditoria WCAG AA/AAA, Links e WebP)
[Fase 6: Validação de Acessibilidade, Performance e Links Oficiais]
                  │
                  ▼
[Fase 7: Publicação Estática & Rotina Semestral de Atualização]
```

---

## Fases Detalhadas

### Fase 1 — Pesquisa Verificada, Ideias e Arquitetura Revisada *(EM ANDAMENTO)*
- **Objetivo:** Levantar fatos verificados sobre o Campus II da UNEB e projetar a arquitetura ideal do site antes de escrever código.
- **Agentes envolvidos:**
  1. `Pesquisador de Beneficios UNEB` → `ideias/01-beneficios-email-institucional.md`
  2. `Pesquisador Campus II UNEB` → `ideias/02-campus-ii-estrutura-academica.md`
  3. `Pesquisador NUPE e NAIs UNEB` → `ideias/03-nupe-nais-e-apoio-institucional.md`
  4. `Pesquisador Assistencia Estudantil UNEB` → `ideias/04-assistencia-estudantil-moradia-e-auxilios.md`
  5. `Pesquisador Skills e Design Web` → `ideias/05-skills-plugins-e-boas-praticas.md`
  6. `Arquiteto do Site Guia Calouro` → `arquitetura/01-arquitetura-site.md`
  7. `Curador de Links Oficiais` → `ideias/06-diretorio-links-oficiais.md`
  8. `Revisor de Arquitetura` → `arquitetura/02-revisao-arquitetura.md`
  9. Consolidação (`Arquiteto` + ajustes do `Revisor`) → `arquitetura/03-arquitetura-consolidada.md`
- **Critério de saída:** Todos os arquivos de `ideias/` e `arquitetura/` revisados, sem links inventados, sem código prematuro e prontos para inspeção do Gabriel.

---

### Fase 2 — Gate de Aprovação Humana, Push e Organização Local *(PRÓXIMO PASSO)*
- **Objetivo:** Apresentar ao Gabriel toda a pesquisa e a arquitetura consolidada para revisão crítica antes de publicar no GitHub e iniciar a implementação.
- **Entradas:** Documentos da Fase 1 na branch `feat-gabriel-jacob`.
- **Ações neste gate:**
  1. Gabriel revisa pesquisas, links oficiais, diretrizes visuais e arquitetura consolidada;
  2. Após aprovação, executar `git push` na branch `feat-gabriel-jacob`;
  3. No computador do Gabriel, estruturar a pasta mãe local:
     `projetos pessoais/guia/guia-calouro/` (clonando o repositório e fazendo checkout na branch `feat-gabriel-jacob`).
- **Critério de saída:** Aprovação explícita do Gabriel para avançar para customização e design/desenvolvimento.

---

### Fase 3 — Customização do Workspace (`.agents/`)
- **Objetivo:** Criar no repositório apenas as skills e regras aprovadas pelo Gabriel (baseadas em `ideias/05-skills-plugins-e-boas-praticas.md`) para padronizar a qualidade durante toda a construção e futuras manutenções.
- **Exemplos previstos (sujeitos à aprovação na Fase 2):**
  - Skill editorial de design acessível em HTML/CSS/JS puro (tokens, sem clichês visuais);
  - Skill/checklist de mídia 100% WebP e verificação de acessibilidade intergeracional;
  - Regra de curadoria de links/editais da UNEB (nunca inventar valores ou URLs, sempre registrar fonte/edital).
- **Critério de saída:** Estrutura `.agents/` enxuta e documentada na branch `feat-gabriel-jacob`.

---

### Fase 4 — Design System Editorial & Produção de Imagens WebP
- **Objetivo:** Definir identidade visual autoral (não-genérica) e preparar todas as imagens otimizadas em WebP antes da montagem das páginas.
- **Entregas:**
  - `assets/css/tokens.css` (cores com contraste WCAG >= 7:1 no texto principal, escala tipográfica confortável a partir de 18px, espaçamentos, foco visível);
  - Wireframes/layouts das páginas principais e componentes (cartões sem excesso de aninhamento, barra discreta de acessibilidade, avisos de edital, botões diretos para portais);
  - Imagens do Campus II, ilustrações editoriais ou diagramas leves convertidos exclusivamente para `.webp` (sem vídeos), com dimensões explícitas (`width`/`height`) e textos alternativos (`alt`) descritivos.
- **Critério de saída:** Protótipo visual validado e acervo de imagens WebP dentro do orçamento de peso definido na arquitetura consolidada.

---

### Fase 5 — Desenvolvimento Modular em HTML5, CSS3 e JavaScript Puro
- **Objetivo:** Construir as páginas separadas e pouco densas do Guia do Calouro seguindo a arquitetura consolidada.
- **Premissas técnicas:**
  - HTML semântico completo e legível mesmo sem JavaScript (*Progressive Enhancement*);
  - Separação clara entre estrutura (`*.html`), estilos (`assets/css/`), comportamentos progressivos (`assets/js/`) e dados atualizáveis (`assets/data/*.json`);
  - Páginas dedicadas por tema: Home, Campus II (com tratamento igualitário para DCET II, DEDC II e DLLARTES II), Vida Acadêmica & Grade, Aulas Online, NUPE, NAIs/SAIN, Benefícios (com subcategorias), Assistência Estudantil & Moradia, Pós-Graduação (PPGMSB e demais programas) e Central de Portais.
- **Critério de saída:** Site navegável ponta a ponta localmente sem erros no console e 100% funcional em desktop e celular.

---

### Fase 6 — Auditoria de Acessibilidade, Links Oficiais e Performance WebP
- **Objetivo:** Validar que qualquer pessoa ("dos mais novos até os mais velhos") consiga usar o site com autonomia e baixo consumo de dados.
- **Verificações obrigatórias:**
  - Navegação completa por teclado (`Tab`, `Shift+Tab`, `Enter`), skip link e foco visível;
  - Contraste mínimo AA/AAA, ajuste de tamanho de fonte e modo alto contraste funcionais;
  - Auditoria de 100% das imagens em `.webp`, zero vídeos, zero layouts quebrados e zero CLS;
  - Validação HTML/CSS e conferência de todos os links externos para portais da UNEB, NUPE, NAIs, AVA/UNEAD, PRAES e Mais Futuro.
- **Critério de saída:** Checklist de auditoria 100% aprovado.

---

### Fase 7 — Publicação e Rotina de Atualização Semestral
- **Objetivo:** Disponibilizar o Guia do Calouro online gratuitamente e manter dados voláteis (editais, calendário, valores de bolsas) sempre atualizados.
- **Entregas:**
  - Publicação estática (GitHub Pages a partir do repositório ou alternativa estática equivalente sem custo);
  - Guia rápido de manutenção semestral indicando quais arquivos `.json` revisar a cada início de semestre da UNEB (Calendário Acadêmico, Editais PRAES/Residência, Mais Futuro, seleção PPGMSB e contatos de departamentos/NAIs/NUPEs).
