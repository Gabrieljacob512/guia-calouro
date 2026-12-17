# Skills, Plugins e Boas Práticas de Design Web, Acessibilidade, Mídia WebP e Pesquisa Institucional

> **Projeto:** Guia do Calouro — Universidade do Estado da Bahia (UNEB), Campus II (Alagoinhas/BA)  
> **Documento:** Pesquisa técnica de infraestrutura de agentes, design editorial, acessibilidade intergeracional, pipeline WebP e método de curadoria institucional  
> **Data de referência:** Dezembro de 2026  
> **Status:** Pesquisa da Fase 1 (nenhuma customização em `.agents/` foi criada ainda — seção 6 apresenta proposta para aprovação humana antes da Fase 3)

---

## 1. Diagnóstico das Skills, Plugins e Customizações no Ambiente Atual

### 1.1 Estado atual do repositório e da VM
A inspeção do ambiente em `/home/antigravity/Gabrieljacob512/guia-calouro` (branch `feat-gabriel-jacob`) confirma que o repositório ainda está em etapa pré-código:

- **Estrutura presente no repositório:** `README.md`, `LICENSE`, [`ideias/00-visao-geral-e-escopo.md`](./00-visao-geral-e-escopo.md) e [`arquitetura/00-pipeline.md`](../arquitetura/00-pipeline.md).
- **Customizações locais:** não existem ainda diretórios `.agents/`, `AGENTS.md`, `GEMINI.md` nem `.agents/environment.json`.
- **Ferramentas e runtimes disponíveis na VM:**
  - `python3` (v3.12) com **Pillow 13.0.0** instalado e suporte a WebP ativo (`webp: True`, sem necessidade de instalação extra para conversões básicas);
  - `node` (v22), `npm` e `npx`;
  - `gh` (`/opt/antigravity/bin/gh`, autenticado na conta `Gabrieljacob512`), `git`, `rg` e `jq`;
  - **Não instalados por padrão na VM (disponíveis via `apt` no Ubuntu 24.04 Noble ou `npm`):** `cwebp` (pacote `webp` `1.3.2`), `imagemagick` (`6.9.12`) e `sharp` (via `npm`).

### 1.2 Como funcionam Skills, Rules, Plugins e Hooks no Antigravity
Conforme a documentação oficial interna do sistema (`/opt/antigravity/builtin/skills/agy-customizations/`), o ecossistema de customizações segue cinco mecanismos complementares:

1. **Rules (`GEMINI.md` / `AGENTS.md`):** carregadas hierarquicamente do diretório de trabalho até a raiz do repositório (`.git`). Aplicam-se sempre ao escopo de diretório onde residem. Possuem limite de **24 KB (24.000 bytes) por arquivo** e compartilham um orçamento agregado de **20.000 tokens**; regras que excedam esse orçamento passam a ser carregadas apenas por ponteiro de arquivo.
2. **Skills (`.agents/skills/<nome>/SKILL.md`):** usam **divulgação progressiva (*progressive disclosure*)** — apenas `name` e `description` ficam no contexto inicial; o corpo do `SKILL.md` só é carregado quando a tarefa corresponde à descrição. Podem conter subpastas `scripts/`, `references/`, `examples/` e `resources/` para evitar inchaço de contexto.
3. **Configurações JSON (`.agents/skills.json` e `.agents/plugins.json`):** permitem declarar ou herdar diretórios adicionais de skills/plugins dentro do repositório usando caminhos relativos ao projeto.
4. **Hooks (`.agents/hooks.json`):** executam scripts locais em eventos do ciclo de vida do agente (`SessionStart`, `PreToolUse`, `PostToolUse`, `PreInvocation`, `PostInvocation`, `Stop`), úteis futuramente se houver automação de validação (como verificação de links ou orçamento de imagens), mas dispensáveis na fase inicial para manter o fluxo simples.
5. **Ordem de precedência (da maior para a menor):** Workspace do projeto (`.agents/`, `AGENTS.md`, `GEMINI.md`) > Configs declaradas (`skills.json`/`plugins.json`) > Global (`~/.gemini/config/`) > Skills integradas (*built-in*) > Configs globais declaradas.

### 1.3 Inventário de Skills *Built-in* e Plugins no Ambiente

#### A. Skills *built-in* ativas nesta sessão
| Skill | Papel atual | Como aproveitar no Guia do Calouro | Pontos de atenção / ajustes necessários |
| :--- | :--- | :--- | :--- |
| **`web-app-development`** | Define fluxo de desenvolvimento web em **HTML + Vanilla CSS + JS puro**, proíbe TailwindCSS por padrão, lista clichês visuais proibidos (*purple on dark*, *bento boxes* cheios de ícones, *gradient keywords*, *grid backgrounds*, *over-nested cards*, *headline biscuit pills*, *dashboard overuse*) e exige SEO semântico (`<title>`, `<meta name="description">`, único `<h1>`). | Excelente base para as Fases 4 e 5: já alinha a stack sem frameworks, a estrutura por tokens CSS (`index.css` / `tokens.css`) e o veto a visuais genéricos de IA/SaaS. | Exige cuidado em 3 pontos: **(1)** sugere Google Fonts, mas devemos limitar pesos e usar fallback métrico/local para não pesar no 4G; **(2)** sugere micro-animações, que precisam respeitar `@media (prefers-reduced-motion: reduce)` e nunca distrair idosos; **(3)** fala em "não usar placeholders e gerar imagens com `generate_image`", o que exige conversão posterior obrigatória para `.webp` (já que a geração produz PNG). |
| **`agy-customizations`** | Referência oficial de estrutura, limites e boas práticas para criar `AGENTS.md`, `SKILL.md`, `hooks.json` e `environment.json`. | Base normativa para construir a pasta `.agents/` na Fase 3 sem duplicar instruções nem estourar orçamento de contexto. | Seguir estritamente o princípio *No Duplication*: não repetir regras gerais de HTML/CSS que o agente já domina, focando apenas nas regras específicas da UNEB/Campus II, acessibilidade intergeracional e pipeline WebP. |
| **`github`** | Opera PRs, branches, issues e Actions via `/opt/antigravity/bin/gh` com a conta conectada `Gabrieljacob512`. | Usada no Gate da Fase 2 (push da branch `feat-gabriel-jacob`), eventuais PRs, e configuração futura de checagem periódica de links no GitHub Actions / GitHub Pages (Fase 7). | Nunca usar `gh auth setup-git` nem baixar outro binário `gh`; comandos destrutivos/escritas públicas só após aprovação do Gabriel. |
| **`generative_ui`** | Gera widgets HTML interativos para visualização **dentro do chat** (usa script allowlisted do Tailwind via `gstatic.com`). | Útil apenas se precisarmos mostrar alguma prévia interativa ou diagrama rápido no chat durante a revisão (Fase 2/4). | **Não confundir com a stack do site final.** O portal do Guia do Calouro é 100% HTML/CSS/JS puro e sem Tailwind ou scripts externos de CDN. |
| **`env-setup`** | Configura ambiente repetível em `.agents/environment.json` ou `/home/antigravity/env-setup.sh`. | Na Fase 3/4, pode registrar a instalação automática de `webp` (`cwebp`) ou dependências de checagem de acessibilidade/links caso sejam adotadas no repositório. | Manter `.agents/environment.json` enxuto e idempotente somente se o projeto passar a exigir ferramentas CLI adicionais na VM. |

#### B. Plugins em `/opt/antigravity/plugins/` vs. plugins conectados
- O único plugin **efetivamente conectado** nesta sessão é **`github`** (conta `Gabrieljacob512`).
- Embora existam dezenas de diretórios em `/opt/antigravity/plugins/` (como `modern-web-guidance-plugin` e `chrome-devtools-plugin`), **eles não estão conectados/ativos nesta sessão** e não devem ser assumidos como disponíveis automaticamente. Como a skill `modern-web-guidance` é apenas um pacote de referência acessado via `npx -y modern-web-guidance@latest`, qualquer regra crítica de HTML/CSS moderno, acessibilidade e WebP que queiramos garantida em todas as sessões futuras do projeto deve ser consolidada diretamente nas **skills e regras locais do repositório (`.agents/`)** na Fase 3.

---

## 2. Boas Práticas para Design Web Autoral em HTML/CSS/JS Puro

### 2.1 Como fugir do "visual genérico de IA/SaaS"
O Guia do Calouro atende estudantes, trabalhadores e familiares de Alagoinhas e região acessando uma universidade pública baiana — não é um produto SaaS de tecnologia. Combinando a lista de clichês vetados pela skill `web-app-development` com princípios de design editorial público (como **GOV.UK Design System**, **USWDS** e a filosofia *Every Layout / CUBE CSS* de Andy Bell e Heydon Pickering), o projeto deve seguir cinco decisões autorais:

1. **Estética editorial de serviço público acolhedor (não "painel futurista"):**
   - Superfícies claras e quentes (*off-white* suave ou papel marfim de baixo ofuscamento — evita o branco puro `#FFFFFF` excessivamente brilhante sobre fundo extenso para leitores sensíveis à luz, mantendo contraste ≥ 7:1 com tinta grafite/carvão profunda);
   - Acentos cromáticos com propósito semântico e inspiração institucional/territorial sóbria (ex.: azul institucional profundo para ações e links confiáveis, terracota/ocre quente para destaques acadêmicos locais e verde/âmbar com ícone+texto para avisos e prazos), **nunca** roxo neon em modo escuro, gradientes em palavras-chave de títulos, grades/partículas decorativas no fundo ou "pílulas" pulsantes acima de títulos.
2. **Hierarquia pela tipografia, ritmo e espaço — não por caixas aninhadas:**
   - Evitar "card dentro de card dentro de card" (*over-nested cards*) e grids *bento* cheios de ícones decorativos soltos;
   - Usar filetes horizontais sutis, espaçamento vertical generoso, listas numeradas para passos sequenciais e caixas de destaque únicas (máximo 1 nível de contêiner) apenas para **alertas de edital/prazo**, **explicação de siglas** ou **blocos de acesso direto ao portal oficial**.
3. **Alinhamento consistente à esquerda e largura de leitura confortável:**
   - Alinhar todo texto corrido à esquerda (nunca justificado, para evitar "rios" de espaço em branco que prejudicam pessoas com dislexia e baixa visão — diretriz do GOV.UK e WCAG 1.4.8);
   - Limitar colunas de leitura a **`60ch`–`72ch`** (abaixo do teto AAA de `80ch`), usando `text-wrap: balance` em títulos e `text-wrap: pretty` em parágrafos.
4. **Ilustração e fotografia com função real:**
   - Zero imagens genéricas decorativas: cada arquivo `.webp` deve cumprir função informativa (fachada/mapa de acesso do Campus II, localização dos blocos dos 3 departamentos, esquema visual de fluxo de matrícula ou acesso ao Sagres/AVA).
5. **Progressive Enhancement como regra de base:**
   - Conforme a abordagem *"Be the browser's mentor, not its micromanager"* (*Build Excellent Websites* / *Every Layout*), toda informação crítica, link oficial e navegação deve funcionar **100% em HTML semântico puro mesmo sem JavaScript**. O JS atua apenas como camada progressiva para controles de acessibilidade (fonte e alto contraste persistidos), busca/filtro rápido client-side e confirmação amigável de glossário/acordeões.

### 2.2 Arquitetura CSS Moderna Sem Build Obrigatório
Em 2026, CSS nativo suportado amplamente pelos navegadores (*Baseline Widely Available*) elimina a necessidade de pré-processadores (Sass) ou frameworks utilitários (Tailwind):

| Recurso nativo CSS | Suporte / Status | Aplicação recomendada no Guia do Calouro |
| :--- | :--- | :--- |
| **`@layer` (Cascade Layers)** | Baseline (desde mar/2022) | Organizar a cascata de forma determinística sem guerra de especificidade nem `!important`: `@layer reset, tokens, base, layout, components, utilities, themes;` — com `themes` ao final para que o modo Alto Contraste sobrescreva qualquer cor de componente com segurança. |
| **CSS Custom Properties (`--token`)** | Universal | Definir paleta semântica (`--bg-page`, `--bg-surface`, `--text-primary`, `--link-color`, `--focus-ring`), escala tipográfica, espaçamentos e bordas em `assets/css/tokens.css`, permitindo alternância instantânea de tema (padrão / alto contraste) e escala de fonte sem reescrever regras. |
| **`clamp()` para tipografia e espaço fluido** | Universal | Escalar títulos e espaçamentos suavemente entre celular (320–360px) e desktop sem dezenas de `@media` queries, ancorando o corpo base em `rem` (ex.: `clamp(1.125rem, 1.05rem + 0.35vw, 1.25rem)`, garantindo base ≥ 18px e respeitando o zoom do navegador até 200%+). |
| **Propriedades Lógicas (`inline` / `block`)** | Baseline | Usar `margin-inline: auto`, `max-inline-size`, `padding-block`, `border-inline-start` (como recomenda MDN/web.dev/Piccalilli), evitando colisões com fluxos verticais e simplificando layouts responsivos. |
| **Grid intrínseco e Flexbox sem breakpoints rígidos** | Universal | Usar `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` para grades de cursos/departamentos (DCET II, DEDC II, DLLARTES II) que se adaptam naturalmente sem quebra horizontal em telas de 320px. |
| **`@container` (Container Queries)** | Baseline | Permitir que cartões de departamento, blocos de aviso ou barras de portal adaptem sua disposição conforme a largura do bloco pai, e não apenas da janela. |
| **`:has()`, CSS Nesting e `text-wrap`** | Baseline (Nesting/text-wrap 2023–2024) | Usar `:has()` com parcimônia para estados estruturais (ex.: destacar bloco contendo aviso urgente ou estilizar grupo de formulário/filtro ativo) e `text-wrap: balance` em cabeçalhos `h1`–`h3` para evitar palavras órfãs feias. |

**Estrutura sugerida de folhas de estilo sem build:**
- Um único ponto de entrada ou carregamento modular enxuto (`tokens.css` → `base.css` → `layout.css` → `components.css` → `themes.css`), mantendo o peso total de CSS transferido bem abaixo de **15–25 KB** (para referência, a mediana da web no Web Almanac 2025 é de ~77–82 KB).

### 2.3 Padrões de Navegação Simples para Conteúdo Separado e Pouco Denso
Seguindo a diretriz de separar cada grande assunto em páginas próprias e pouco densas (conforme `00-visao-geral-e-escopo.md`) e os padrões validados do **GOV.UK Design System** e **eMAG**:

1. **Menu principal raso (5 a 7 destinos de topo no máximo):** agrupar páginas relacionadas sob entradas óbvias (`Início`, `Campus II`, `Vida Acadêmica`, `Aulas Online`, `Apoio & Inclusão`, `Assistência & Moradia`, `Benefícios`, `Portais Oficiais`) e evitar submenus cascata complexos com *hover* (que falham no toque e confundem pessoas com baixa destreza motora ou pouca prática digital).
2. **Trilha de navegação (*Breadcrumbs*) em todas as páginas internas:** colocada antes do `<main>` (como orienta o GOV.UK Design System, para que o link *"Ir para o conteúdo"* pule inclusive a trilha), iniciando em `Início`, passando pela área temática e encerrando na página atual marcada com `aria-current="page"`.
3. **Sumário local ("Nesta página") + divisões curtas:** no topo de cada página temática, listar de 3 a 6 âncoras diretas para os blocos daquela página, mantendo cada página focalizada em um único assunto para evitar páginas gigantescas de rolagem infinita.
4. **Padrão Passo a Passo (*Step-by-step navigation*) para fluxos burocráticos:** usar listas numeradas visuais com contexto essencial antes do link externo em tarefas como *"Ativar e-mail institucional `@uneb.br`"*, *"Fazer a primeira matrícula / matrícula web no Sagres"* ou *"Solicitar Residência Universitária / Mais Futuro"*.
5. **Bloco de "Acesso Oficial Imediato" padronizado:** em cada seção temática, oferecer botão/link de saída claro e contextualizado (ex.: `Acessar Portal do Sagres (sistema acadêmico da UNEB)` em vez de `"Clique aqui"` ou `"Acessar"` genérico), acompanhado de indicação discreta de destino externo.

---

## 3. Acessibilidade Intergeracional ("dos Mais Novos aos Mais Velhos")

### 3.1 Referenciais Normativos e Evidências de Pesquisa
Para atender desde jovens recém-saídos do ensino médio até estudantes maduros, pessoas idosas (70+) e familiares com baixa familiaridade digital, o projeto deve combinar quatro pilares normativos e empíricos:

- **W3C WCAG 2.2 (Recomendação oficial, out/2023):** adotar **Nível AA como piso obrigatório** e **Nível AAA nos critérios ligados à leitura e ao toque**. Importante: o antigo critério `4.1.1 Parsing` foi removido da WCAG 2.2, e entraram novos critérios cruciais para idosos e usuários de teclado/toque (`2.4.11 Focus Not Obscured`, `2.4.13 Focus Appearance`, `2.5.7 Dragging Movements`, `2.5.8 Target Size Minimum`, `3.2.6 Consistent Help`, `3.3.7 Redundant Entry`, `3.3.8 Accessible Authentication`).
- **eMAG 3.1 (Modelo de Acessibilidade em Governo Eletrônico — Brasil):** referência nacional obrigatória em órgãos públicos, universidades federais e adotada como parâmetro em universidades estaduais. Define padrão de barra de acessibilidade, atalhos de teclado e modo de alto contraste.
- **W3C WAI — *Developing Websites for Older People* e pesquisa da Nielsen Norman Group (NN/g):**
  - A velocidade de leitura cai progressivamente com a idade (a NN/g recomenda inclusive cortar cerca de **11% mais palavras** para públicos acima de 50 anos e evitar forçar usuários a escolherem fontes complexas por conta própria);
  - Usuários mais velhos perdem sensibilidade ao contraste, têm mais dificuldade com movimentos finos/tremores (exigindo alvos grandes e zero gestos de arrastar) e frequentemente **leem a página inteira em ordem linear**, ficando desorientados com pop-ups inesperados ou mudanças bruscas de aba.
- **Lei Federal nº 15.263, de 14 de novembro de 2025 (Política Nacional de Linguagem Simples):** válida para toda a administração pública (União, Estados, DF e Municípios). Seu **Art. 5º** codifica exatamente o que o Guia do Calouro precisa praticar: frases curtas em ordem direta e voz ativa, uma ideia por parágrafo, uso de palavras comuns, explicação de termos técnicos/jargões, **nome completo antes das siglas (inciso VIII)**, organização esquemática em listas/tabelas e informação mais importante primeiro (inciso X).

### 3.2 Matriz Prática de Requisitos (WCAG 2.2 AA/AAA + eMAG + Uso Intergeracional)

| Dimensão | Critério / Referência | Meta adotada no Guia do Calouro | Implementação técnica direta |
| :--- | :--- | :--- | :--- |
| **Contraste de texto** | WCAG `1.4.3` (AA ≥ 4.5:1) e **`1.4.6` (AAA ≥ 7:1)** | **≥ 7:1 no corpo de texto** (e ≥ 4.5:1 em textos grandes e botões; ≥ 3:1 em bordas/ícones — WCAG `1.4.11`) | Paleta padrão com tinta escura sobre fundo claro suave (evitando cinza claro em texto secundário ou datas de edital). |
| **Modo Alto Contraste** | **eMAG 3.1 (Seção Padrão eGov)** | Alternância em 1 clique + respeito automático a `@media (prefers-contrast: more)` e `forced-colors` | Tema `[data-contrast="high"]` com fundo `#000000`, texto `#FFFFFF`, links sublinhados em `#FFF333` e bordas brancas visíveis (`≥ 7:1`, seguindo o padrão eMAG), salvo em `localStorage`. |
| **Tamanho de texto e zoom** | WCAG `1.4.4` (AA 200%) e WAI Older People | Base padrão confortável (**18px / `1.125rem`**) + controle explícito **A- / A / A+** e suporte total a zoom até 200%–400% sem rolagem horizontal (`1.4.10 Reflow`) | Usar exclusivamente `rem`/`em` (nunca `px` fixo para texto nem altura fixa em caixas de texto). Botões de escala ajustam variável `--font-scale` (`1.0`, `1.15`, `1.3`) aplicada ao conteúdo sem quebrar o layout. |
| **Espaçamento e legibilidade** | WCAG `1.4.8` (AAA) e **`1.4.12` (AA Text Spacing)** | `line-height` mínimo `1.5`–`1.65`, largura `≤ 72ch`, alinhamento à esquerda, sem itálico longo nem caixa-alta extensa | Garantir que nenhum contêiner corte texto (`overflow: hidden` proibido em blocos textuais) se o usuário ampliar espaçamento de linha para `1.5×`, parágrafo para `2×`, letras para `0.12em` e palavras para `0.16em`. |
| **Alvos táteis e espaçamento** | WCAG `2.5.8` (AA 24px) e **`2.5.5` (AAA 44px)** | **Mínimo de 44×44px (ideal 48×48px)** para todos os botões, links de menu, controles de acessibilidade e cartões clicáveis, com ≥ 8px de folga entre alvos | `min-block-size: 48px; min-inline-size: 44px;` em botões e links de navegação. Links dentro de parágrafo seguem exceção *inline*, mas ganham `padding-block: 2px` e sublinhado permanente. |
| **Foco por teclado e barra de atalhos** | WCAG `2.1.1`, `2.4.1`, `2.4.7`, **`2.4.11`**, **`2.4.13`** + **eMAG 3.1** | Navegação integral via `Tab`/`Shift+Tab`/`Enter`, *skip link* visível no foco e barra eMAG discreta no topo | `:focus-visible` com contorno sólido ≥ `3px`, contraste ≥ 3:1 e `outline-offset: 3px`. Garantir `scroll-margin-top` para que cabeçalho fixo (se houver) nunca cubra o elemento focado (`2.4.11`). Barra superior com links diretos: *Ir para o conteúdo [1]*, *Ir para o menu [2]*, *Ir para a busca/índice [3]*, *Alto contraste* e *Tamanho do texto*. |
| **Siglas e linguagem clara** | WCAG `3.1.3` / `3.1.4` (AAA) e **Lei 15.263/2025 (Art. 5º)** | **Zero sigla solta sem explicação** | Na primeira ocorrência de cada página, escrever por extenso + sigla (ex.: *Núcleo de Pesquisa e Extensão (NUPE)*, *Núcleo de Acessibilidade e Inclusão (NAI)*, *Pró-Reitoria de Assistência Estudantil (PRAES)*, *Atividades Complementares Curriculares (ACC)*, *Sistema Acadêmico Sagres*). Usar `<abbr title="...">` como reforço semântico e manter um **Glossário Rápido** acessível no site (já que `<abbr>` puro não aparece em telas sensíveis ao toque nem é lido uniformemente por leitores de tela). |
| **Previsibilidade e ausência de armadilhas** | WCAG `2.2.2`, `2.5.7`, `3.2.5`, `3.2.6` | Zero movimento automático sem pausa, zero arrastar-e-soltar, zero abertura surpresa de aba sem aviso | Respeitar `@media (prefers-reduced-motion: reduce)`, nunca usar carrosséis automáticos, manter ajuda/contatos no mesmo lugar em todas as páginas (`3.2.6`) e sinalizar claramente links externos no texto/rótulo acessível em vez de forçar pop-ups inesperados. |

### 3.3 Controles Úteis e Simples (Sem Poluição Visual)
Para pessoas com pouca familiaridade digital, uma barra de acessibilidade cheia de 15 botões confunde mais do que ajuda. A recomendação é uma **faixa utilitária limpa e discreta no topo** (antes do cabeçalho principal), contendo apenas 4 ações essenciais:
1. Link de salto direto **`Ir para o conteúdo`** (visível ao focar pelo teclado ou sempre acessível no topo, padrão eMAG);
2. **`Texto: A- / Padrão / A+`** (controle real e simples com `aria-pressed` / estado anunciado por `aria-live="polite"`);
3. **`Alto contraste`** (alternador único e claro, padrão eMAG);
4. **`Glossário de siglas`** ou **`Mapa / Índice do Guia`** (atalho direto para quem se perdeu ou não entendeu um termo da UNEB).

---

## 4. Pipeline de Mídia 100% WebP (Zero Vídeos)

### 4.1 Premissa do Projeto e Justificativa Baseada em Dados
Conforme `00-visao-geral-e-escopo.md`, o site utilizará **exclusivamente imagens em formato `.webp`** e **zero vídeos**. Os dados do **Web Almanac 2025 (HTTP Archive)** reforçam por que essa decisão é vital para estudantes acessando no **4G/3G em Alagoinhas e municípios vizinhos**:
- A página inicial mediana no celular em 2025 atingiu **2.559 KB (~2,56 MB)**, sendo **911 KB só de imagens** (e quando há vídeo, o peso mediano explode com mais 512 KB, chegando a 6,1 MB no percentil 90, além de múltiplos downloads duplicados por *range requests* em conexões móveis instáveis);
- Na comparação por formato na página inicial (Web Almanac 2025), imagens **JPG e PNG chegam a 278 KB no percentil 90**, enquanto **WebP fica entre 1 KB (p10) e 97 KB (p90)** (mediana de resposta WebP entre 16 KB e 20 KB);
- Segundo a documentação oficial do **Google WebP (`developers.google.com/speed/webp`)**, WebP sem perdas (*lossless*) é **26% menor que PNG**, e WebP com perdas (*lossy*) é **25% a 34% menor que JPEG** no mesmo índice de qualidade visual SSIM, mantendo suporte nativo universal em Chrome, Firefox, Safari, Edge e navegadores móveis Android/iOS.

### 4.2 Ferramentas Gratuitas / CLI Recomendadas (e Alerta sobre Squoosh)

| Ferramenta | Status e disponibilidade na VM | Quando usar | Parâmetros técnicos recomendados |
| :--- | :--- | :--- | :--- |
| **`cwebp` (`libwebp`)** | **Recomendada (padrão ouro CLI).** Disponível no Ubuntu via `sudo apt-get install -y webp` (v1.3.2). | Conversão em lote de PNG/JPEG originais, fotos do Campus II e gráficos de interface na Fase 4. | **Fotos:** `cwebp -q 78 -m 6 -af -mt -resize <largura> 0 input.jpg -o out.webp` (`-m 6` = melhor compressão; `-af` = filtro automático; `-mt` = multithread; remove metadados EXIF/XMP por padrão).<br>**Gráficos/capturas de tela/diagramas com texto:** `cwebp -lossless -z 9 input.png -o out.webp` ou `-near_lossless 60 -m 6` (evita borrões em letras pequenas). |
| **`sharp` (Node.js / `libvips`)** | **Recomendada para automação Node.** Instalável via `npm` (`sharp` v0.35.x). Até 25× mais rápida que alternativas Wasm. | Script automatizado que gera múltiplas larguras responsivas (`400w`, `800w`, `1200w`) de uma só vez e valida dimensões (`width`/`height`) gerando manifesto JSON. | `.webp({ quality: 78, effort: 6, smartSubsample: true })` para fotos; `.webp({ lossless: true, effort: 6, preset: 'text' })` ou `nearLossless: true` para capturas de sistemas (Sagres/AVA). Remove metadados por padrão. |
| **Python `Pillow` (13.0.0)** | **Já instalada na VM atual** com `webp: True`. | Conversão imediata sem instalar pacotes extras (ex.: transformar PNGs gerados em testes/ilustrações para `.webp`). | `img.save(out, format="WEBP", quality=78, method=6)` (para fotos) ou `lossless=True, method=6` (para ícones/diagramas). |
| **`ImageMagick` (`magick` / `convert`)** | Disponível via `sudo apt-get install -y imagemagick`. | Útil quando já é necessário redimensionar, recortar e aplicar `-strip` em lote antes de salvar como `.webp`. | `convert input.png -strip -resize 1200x\> -define webp:method=6 -quality 78 out.webp`. |
| **`@squoosh/cli` / `libsquoosh`** | **DESCONTINUADO (*deprecated*)** pelo GoogleChromeLabs no GitHub (apenas a interface web `https://squoosh.app` segue mantida). | Apenas inspeção visual pontual humana no navegador (`squoosh.app`), **nunca** em scripts CLI de build ou CI do projeto. | Substituir integralmente por `cwebp` ou `sharp`. |

> **Cuidado técnico da FAQ oficial do WebP:** nunca converter um JPEG já muito comprimido usando WebP `-lossless` ou qualidade muito alta (`-q 95`), pois o arquivo resultante ficará **maior** que o JPEG original; também evitar converter gráficos planos/poucas cores para WebP *lossy* (YUV 4:2:0 borra bordas nítidas e às vezes aumenta o arquivo) — para diagramas ou capturas de tela de sistemas, usar **WebP lossless ou near-lossless**, ou **SVG inline/otimizado** quando for ícone/diagrama puramente vetorial.

### 4.3 Boas Práticas de Marcação HTML e Carregamento para 4G
Com base em `web.dev/learn/design/responsive-images` e na documentação do elemento `<img>` na MDN:

1. **Prevenção absoluta de CLS (*Cumulative Layout Shift*):** declarar sempre os atributos intrínsecos `width` e `height` no `<img>` combinados no CSS com `img { max-inline-size: 100%; block-size: auto; }` — assim o navegador reserva a proporção exata antes do download, evitando que o texto "pule" durante a leitura no celular.
2. **Separação entre imagem acima da dobra (Hero / LCP) e imagens abaixo da dobra:**
   - **Imagem principal/hero (se houver acima da dobra):** **NÃO** usar `loading="lazy"`; usar `loading="eager"` (ou omitir `loading`) com `fetchpriority="high"` e `decoding="sync"` (ou padrão) para acelerar o *Largest Contentful Paint (LCP)*;
   - **Todas as demais imagens da página:** usar `loading="lazy" decoding="async"`.
3. **Responsividade real com `<picture>` / `srcset` e `sizes`:** gerar pelo menos 2 a 3 larguras (`480w`, `800w`, `1200w`) para fotos maiores que 400px, informando `sizes="(min-width: 60rem) 46rem, 92vw"` para que um celular em tela estreita no 4G não baixe uma imagem de 1200px destinada ao desktop.
4. **Texto alternativo (`alt`) útil ou decorativo explícito:**
   - Imagens informativas (ex.: captura anotada da tela do Sagres ou fachada do Campus II): `alt` descritivo e objetivo (sem começar com *"Imagem de..."*);
   - Imagens meramente ilustrativas: `alt=""` obrigatório (nunca omitir o atributo `alt`).
   - Imagens nunca devem substituir texto corrido (WCAG `1.4.5`): informações, prazos e links precisam existir em HTML textual, nunca apenas dentro de banners ou flyers `.webp`.

### 4.4 Orçamento de Desempenho (*Performance Budget*) para 4G em Alagoinhas e Região
Ancorado nas recomendações do `web.dev/articles/your-first-performance-budget` e ficando **abaixo do percentil 10** das páginas medidas pelo Web Almanac 2025 (onde p10 móvel é 516 KB):

| Recurso por página | Teto máximo (Orçamento) | Observação prática |
| :--- | :--- | :--- |
| **HTML** | ≤ 25 KB (transferido) | Markup semântico limpo e sem JS inline pesado. |
| **CSS total** | ≤ 25 KB (transferido) | CSS modular puro com tokens e tema alto contraste incluído. |
| **JavaScript total** | ≤ 20 KB (transferido) | Apenas utilitários progressivos (fonte, contraste, busca/filtro simples, acordeão acessível). |
| **Fontes web (se usadas)** | ≤ 60 KB (ou **0 KB** usando pilha do sistema) | Se optar por webfont editorial (ex.: `Atkinson Hyperlegible` ou `Public Sans`/`Inter` via WOFF2 local subset PT-BR), limitar a no máximo 2 pesos; caso contrário, `system-ui` zera custo de rede. |
| **Cada arquivo `.webp`** | **Foto hero:** ≤ 80 KB (`1200w`) / ≤ 40 KB (`480w`)<br>**Foto/ilustração interna:** ≤ 50 KB<br>**Miniatura / ícone raster:** ≤ 15 KB | Auditar tamanho real antes do commit; rejeitar qualquer `.webp` acima de 120 KB. |
| **Total de imagens por página** | ≤ 180 KB (Home) / ≤ 120 KB (páginas internas) | Como páginas internas são separadas e pouco densas, várias terão 0 a 2 imagens. |
| **Peso total da página (1ª carga)** | **≤ 300 KB (ideal ≤ 200 KB)** | Mais de **8× mais leve** que a mediana mobile global de 2025 (2,56 MB) — abre em menos de 1,5s mesmo em 4G fraco ou 3G rural. |
| **Vídeos** | **0 KB / 0 arquivos** | Proibido embutir MP4, WebM, GIF pesado ou iframes de player de vídeo. |

---

## 5. Método para Pesquisa Institucional Confiável (UNEB e Setor Público)

### 5.1 Hierarquia de Fontes (Regra de Autoridade)
Nenhuma informação institucional, valor de auxílio, critério de renda, e-mail de setor ou URL do Guia do Calouro pode ser inferida por memória ou copiada de fonte informal sem validação. A pesquisa e manutenção devem obedecer à seguinte ordem estrita de confiabilidade:

1. **Nível 1 — Normativos Primários e Atos Oficiais:**
   - Resoluções do **CONSU** (Conselho Universitário) e do **CONSEPE** (ex.: `conselhos.uneb.br`), Estatuto e Regimento Geral da UNEB, editais oficiais publicados em `portal.uneb.br`, **PRAES** (`praes.uneb.br`), **Diário Oficial do Estado da Bahia (DOE/BA)** e legislação federal/estadual (`planalto.gov.br`, `.ba.gov.br` para o Programa Mais Futuro e políticas de acesso à informação como a Lei nº 12.527/2011).
2. **Nível 2 — Portais Institucionais de Órgãos, Departamentos e Sistemas da UNEB:**
   - Domínios e subdomínios oficiais `*.uneb.br` (`portal.uneb.br`, `portalacademico.uneb.br` / Sagres, `sgti.uneb.br`, `unead.uneb.br` / AVA Moodle / UNEB Digital, páginas oficiais do **Campus II / DCET II / DEDC II / DLLARTES II**, **NUPE**, **NAI/SAIN**, **PPGMSB** e **SERDIC/SGC**), além dos portais oficiais da **SEC-BA** (`.ba.gov.br`).
3. **Nível 3 — Portais Oficiais de Programas Parceiros Externos (exclusivo para benefícios estudantis):**
   - Documentação oficial de elegibilidade acadêmica (ex.: páginas oficiais da Microsoft Education / Azure for Students, GitHub Education, JetBrains, Canva, Figma, ID Jovem / Gov.br), **sempre separando com clareza**: *(a)* o que é convênio/licença oficial mantida e confirmada pela UNEB/SGTI vs. *(b)* o que é benefício de terceiros obtido por verificação do domínio acadêmico `@uneb.br`.
4. **Nível 4 — Fontes Proibidas como Evidência Única (uso apenas como pista para buscar a fonte oficial):**
   - Blogs pessoais, páginas antigas de diretórios acadêmicos sem atualização, posts de Instagram/WhatsApp/Reddit, wikis não oficiais ou sites agregadores de bolsas. **Regra absoluta:** se uma informação encontrada em blog/rede social não puder ser confirmada em fonte de Nível 1–3, ela **não entra** no guia (ou fica registrada como pendência de confirmação na secretaria/colegiado).

### 5.2 Política de Versionamento Temporal e Dados Voláteis
Informações universitárias mudam a cada semestre (datas de matrícula, valores de bolsas, faixas de salário mínimo, coordenações de colegiado e links de editais). Para que o Guia do Calouro nunca induza um estudante a erro com dado vencido:

- **Carimbo obrigatório de vigência em toda informação volátil:** exibir junto ao dado a referência exata (ex.: *"Referência: Edital PRAES nº XX/2026 — verificado em dez/2026"* ou *"Valores conforme Resolução CONSU nº ... — sujeitos a atualização anual pelo salário mínimo"*).
- **Separação entre conteúdo perene e dados voláteis:** conforme previsto em `arquitetura/00-pipeline.md`, manter dados que mudam semestralmente (calendário, editais abertos, valores de auxílios, contatos de departamentos/NUPE/NAI e diretório de URLs) isolados em arquivos estruturados (`assets/data/*.json`) com campos padronizados:
  - `source_url` (URL oficial verificada);
  - `source_title` (órgão/edital/resolução);
  - `reference_period` (ex.: `2026.2` ou `Edital 045/2026`);
  - `verified_at` (data ISO `YYYY-MM-DD`).
- **Regra de transparência na dúvida:** quando um edital do ano corrente ainda não tiver sido aberto na data de consulta, declarar explicitamente: *"Edital de [ano] ainda não publicado até [mês/ano]; regras abaixo referem-se ao último edital vigente ([edital/ano]) e devem ser confirmadas no portal oficial da PRAES antes da inscrição"*.

### 5.3 Checagem Contínua de Links Quebrados e Mudanças de Portal
Sites universitários frequentemente mudam caminhos de URL (`/wp-content/...`, troca de CMS, certificados TLS ou migração de subdomínios). Boas práticas para a Fase 6 e a manutenção semestral da Fase 7:

1. **Verificador automatizado gratuito em CLI e GitHub Actions:**
   - **`lychee`** (`github.com/lycheeverse/lychee` + `lycheeverse/lychee-action@v2`): escrito em Rust, extremamente rápido, verifica links em arquivos `.html`, `.md` e `.json`, suporta cache de resultados, exclusões configuráveis (`.lycheeignore`) e execução agendada via `cron` semanal/mensal no GitHub Actions.
   - **Alternativa Node.js:** **`linkinator`** (`npx linkinator`), útil caso o fluxo opte por manter tudo em Node.js durante auditorias locais.
2. **Triagem inteligente (não editar links cegamente):** conforme as boas práticas de automação com `lychee`, códigos HTTP `429` (rate limit), `403` (bloqueio de bot/WAF comum em alguns portais públicos ou Microsoft/Cloudflare), *timeouts* temporários ou redirecionamentos `301`/`302` devem gerar **alerta de revisão humana** — nunca substituição automática sem conferência no navegador/fonte oficial.
3. **Rotina semestral alinhada ao calendário da UNEB:** executar conferência completa de links e editais **2 vezes ao ano** (antes das matrículas de `.1` e `.2`, por volta de janeiro/fevereiro e julho/agosto), além da conferência automática semanal no GitHub Actions após a publicação estática.

---

## 6. Proposta Enxuta de Skills e Regras Locais para a Fase 3 (`.agents/`)

> **Status:** Proposta para revisão e **aprovação explícita do Gabriel na Fase 2** antes de criar qualquer arquivo em `.agents/` ou `AGENTS.md` na Fase 3.

Seguindo o princípio *No Duplication* de `agy-customizations/docs/skills.md` e o orçamento de contexto (`rules` ≤ 24 KB), recomenda-se um conjunto mínimo e cirúrgico de **1 regra global do repositório + 3 skills sob demanda** (total de 4 customizações):

| # | Nome sugerido e caminho | Tipo | Quando acionar | O que garante na prática |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **`AGENTS.md`** *(raiz do repositório)* | **`rule`** *(sempre ativa)* | Em qualquer sessão ou tarefa dentro de `guia-calouro`. | Consolida os **invariantes inegociáveis** do projeto em formato ultra-enxuto (< 4 KB): **(a)** stack estrita HTML5 + CSS3 + JS puro (proibindo React, Next, Vite, Tailwind ou vídeo); **(b)** cobertura igualitária dos 3 departamentos do Campus II (`DCET II`, `DEDC II`, `DLLARTES II`); **(c)** proibição absoluta de inventar URLs, valores de bolsa ou normas da UNEB; **(d)** exigência de Linguagem Simples (Lei 15.263/2025) com expansão na primeira ocorrência de siglas acadêmicas. |
| 2 | **`editorial-a11y-css`** *(`.agents/skills/editorial-a11y-css/SKILL.md`)* | **`skill`** *(sob demanda)* | Ao criar ou alterar qualquer página `.html`, folha `.css` ou componente JS do site (Fases 4 e 5). | Complementa a skill built-in `web-app-development` com as diretrizes específicas do projeto: uso de `@layer` e tokens em `tokens.css`, contraste AAA ≥ 7:1 no corpo, barra discreta eMAG (atalhos `1/2/3`, `A-/A/A+`, alto contraste `#000`/`#FFF`/`#FFF333`), alvos táteis ≥ 44–48px (`WCAG 2.5.5`), `:focus-visible` robusto (`WCAG 2.4.11`/`2.4.13`), *breadcrumbs*, vetos anti-clichê e *Progressive Enhancement* sem dependência de JS para leitura. Pode conter `references/tokens-checklist.md` se necessário. |
| 3 | **`webp-media-pipeline`** *(`.agents/skills/webp-media-pipeline/SKILL.md`)* | **`skill`** *(sob demanda)* | Sempre que imagens forem adicionadas, geradas, redimensionadas ou auditadas no site (Fases 4, 5 e 6). | Garante mídia **100% `.webp`** e **zero vídeos**: fornece fluxo com `cwebp` / Pillow / `sharp` (incluindo script auxiliar em `scripts/to-webp.py` ou `.sh` para gerar versões `480w`/`800w`/`1200w`), presets distintos para fotos vs. diagramas com texto, checagem de orçamento por página (≤ 300 KB total / ≤ 80 KB hero) e validação de atributos `width`, `height`, `loading`, `decoding`, `fetchpriority` e `alt` no HTML. |
| 4 | **`uneb-source-curator`** *(`.agents/skills/uneb-source-curator/SKILL.md`)* | **`skill`** *(sob demanda)* | Ao pesquisar, atualizar ou auditar links oficiais, editais, prazos, valores de auxílios, contatos ou dados em `assets/data/*.json` (Fases 1, 5, 6 e 7). | Garante rigor factual e manutenção semestral: impõe a hierarquia de 4 níveis (`.uneb.br`, `.ba.gov.br`, CONSU/PRAES vs. terceiros), obriga o carimbo temporal (`reference_period`, `verified_at`, `source_url`) nos arquivos `.json`, proíbe misturar convênio institucional SGTI/UNEB com benefício via verificação acadêmica de domínio, e padroniza a checagem de links quebrados (`lychee`/checagem HTTP) antes de publicar atualizações. |

**Por que não criar `hooks.json` nem plugin próprio agora?**
- Para um site estático modular em HTML/CSS/JS puro, 1 `AGENTS.md` enxuto + 3 skills locais resolvem 100% da governança com zero sobrecarga de execução por ferramenta (hooks `PreInvocation`/`PreToolUse` rodam em todo passo do modelo e só fazem sentido se o time sentir necessidade de bloqueio automático em fase avançada). Se no futuro a Fase 6/7 precisar de verificação contínua de links, um workflow simples do **GitHub Actions** com `lychee` cumpre esse papel fora do loop do agente sem adicionar latência às sessões.

---

## 7. Referências e Links Consultados

### Documentação Interna do Ambiente Antigravity (inspecionada localmente)
- Antigravity Customization System Guide, Rules, Skills, Plugins, Hooks e JSON Configs: `/opt/antigravity/builtin/skills/agy-customizations/SKILL.md` e `docs/{rules.md,skills.md,plugins.md,hooks.md,json_configs.md,mcp_servers.md}`
- Skill `web-app-development`: `/opt/antigravity/builtin/skills/web-app-development/SKILL.md`
- Skill `github`: `/opt/antigravity/builtin/skills/github/SKILL.md`
- Skill `generative_ui`: `/opt/antigravity/builtin/skills/generative_ui/SKILL.md`
- Skill `env-setup`: `/opt/antigravity/builtin/skills/env-setup/SKILL.md`
- Escopo e Pipeline do Projeto: [`ideias/00-visao-geral-e-escopo.md`](./00-visao-geral-e-escopo.md) e [`arquitetura/00-pipeline.md`](../arquitetura/00-pipeline.md)

### Design Web Autoral e CSS Moderno Sem Build
- MDN Web Docs — *@layer CSS at-rule*: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer
- MDN Web Docs — *Introduction to the CSS cascade*: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction
- MDN Web Docs — *Specificity*: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity
- MDN Web Docs — *CSS containment & Container queries*: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment
- web.dev — *5 CSS snippets every front-end developer should know in 2024* (`:has()`, `subgrid`, nesting, `text-wrap: balance`, container units): https://web.dev/articles/5-css-snippets-every-front-end-developer-should-know-in-2024
- Build Excellent Websites (*Every Layout* / *CUBE CSS* / Progressive Enhancement): https://buildexcellentwebsit.es/
- Piccalilli — *CSS Topic Archive* (CUBE CSS e fluid typography): https://piccalil.li/category/css/
- GOV.UK Design System (Breadcrumbs, Step-by-step navigation, Warning text, Accessibility strategy): https://design-system.service.gov.uk/ · https://design-system.service.gov.uk/components/breadcrumbs/ · https://design-system.service.gov.uk/patterns/step-by-step-navigation/ · https://design-system.service.gov.uk/components/warning-text/
- U.S. Web Design System (USWDS) — *Getting started for designers*: https://designsystem.digital.gov/documentation/getting-started-for-designers/

### Acessibilidade Intergeracional, Legislação Brasileira e Linguagem Simples
- W3C — *Web Content Accessibility Guidelines (WCAG) 2.2*: https://www.w3.org/TR/WCAG22/
- W3C WAI — *What's New in WCAG 2.2*: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C WAI — *Understanding SC 2.5.5 Target Size (Enhanced)*: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced
- W3C WAI — *Understanding SC 1.4.12 Text Spacing*: https://www.w3.org/WAI/WCAG21/Understanding/text-spacing
- W3C WAI — *Developing Websites for Older People: How WCAG Applies*: https://www.w3.org/WAI/older-users/developing/
- Nielsen Norman Group (NN/g) — *Best Font for Online Reading: No Single Answer*: https://www.nngroup.com/articles/best-font-for-online-reading/
- Governo Digital (Gov.br) — *Modelo de Acessibilidade em Governo Eletrônico (eMAG 3.1)*: https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade
- Curso eMAG / Desenvolvedor — *Padrão de Acessibilidade Digital do Governo (Barra, Atalhos e Alto Contraste)*: https://emag.governoeletronico.gov.br/cursodesenvolvedor/desenvolvimento-web/praticas-web-acessivel-padrao-acessibilidade-digital-governo.html
- Padrão Digital de Governo (Design System Gov.br) — *Acessibilidade*: https://www.gov.br/ds/acessibilidade
- Presidência da República (Planalto) — **Lei nº 15.263, de 14 de novembro de 2025** (*Política Nacional de Linguagem Simples*): https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15263.htm
- Ministério da Gestão e da Inovação em Serviços Públicos — *Manual de Linguagem Simples*: https://www.gov.br/gestao/pt-br/acesso-a-informacao/estrategia-e-governanca/estrutura-de-governanca/arquivos/Manualdelinguagemsimples_comoplanejardesenvolveretestartextosquefuncionam.pdf

### Pipeline WebP, Imagens Responsivas e Orçamento de Performance
- Google for Developers — *WebP (visão geral e compressão)*: https://developers.google.com/speed/webp
- Google for Developers — *`cwebp` CLI Documentation*: https://developers.google.com/speed/webp/docs/cwebp
- Google for Developers — *WebP Frequently Asked Questions*: https://developers.google.com/speed/webp/faq
- sharp — *Output options (`webp`)*: https://sharp.pixelplumbing.com/api-output/
- GoogleChromeLabs/squoosh (e aviso de descontinuação da CLI): https://github.com/GoogleChromeLabs/squoosh · https://github.com/GoogleChromeLabs/squoosh/issues/1104
- web.dev — *Responsive images* (`width`/`height`, `loading`, `fetchpriority`, `srcset`, `sizes`): https://web.dev/learn/design/responsive-images
- MDN Web Docs — *`<img>`: The Image Embed element*: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
- web.dev — *Your first performance budget*: https://web.dev/articles/your-first-performance-budget
- HTTP Archive — *Web Almanac 2025: Page Weight* e *2024: Media*: https://almanac.httparchive.org/en/2025/page-weight · https://almanac.httparchive.org/en/2024/media

### Pesquisa Institucional Confiável e Checagem de Links
- Portal Institucional da UNEB: https://portal.uneb.br/
- Conselhos Superiores UNEB (exemplos de resoluções CONSU): https://conselhos.uneb.br/wp-content/uploads/2021/05/1017-consu-Res.-Regimento-Departamentos.pdf · https://conselhos.uneb.br/wp-content/uploads/2023/11/966-consu-Res.-Regimentos-SGC-e-SERDIC.pdf
- Presidência da República (Planalto) — **Lei nº 12.527/2011** (*Lei de Acesso à Informação*): https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- Presidência da República (Planalto) — **Lei nº 14.129/2021** (*Lei do Governo Digital*): https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14129.htm
- Lychee & Lychee GitHub Action (checagem automatizada de links): https://github.com/lycheeverse/lychee · https://github.com/lycheeverse/lychee-action
- Linkinator (checagem de links via Node.js): https://github.com/JustinBeckwith/linkinator
