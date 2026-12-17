# Arquitetura do Site — Guia do Calouro UNEB (Campus II — Alagoinhas)

> **Documento:** `arquitetura/01-arquitetura-site.md`  
> **Papel:** Especificação Arquitetural Inicial (Fase 1)  
> **Branch de referência:** `feat-gabriel-jacob`  
> **Base documental:** `ideias/00-visao-geral-e-escopo.md` e `arquitetura/00-pipeline.md`  
> **Status:** Aguardando consolidação das pesquisas (`ideias/01` a `06`) e auditoria do Revisor de Arquitetura (`arquitetura/02-revisao-arquitetura.md`)

---

## 1. Visão Arquitetural & Princípios de Design

O **Guia do Calouro — UNEB Campus II (Alagoinhas)** nasce como um **guia editorial universitário estático, leve e intergeracional**, projetado para acolher desde quem acabou de sair do ensino médio até pessoas mais velhas retomando os estudos, trabalhadores em turnos noturnos e familiares que acompanham matrícula ou seleção de auxílios.

Em vez de concentrar dezenas de assuntos em uma página infinita ou imitar painéis corporativos complexos, o sistema adota uma arquitetura **multi-página temática, progressiva e 100% livre de frameworks**.

### 1.1 Sete Pilares Arquiteturais Inegociáveis

1. **Stack 100% Puro (Zero Frameworks):** Apenas **HTML5 semântico**, **CSS3 puro** (com Custom Properties, Grid e Flexbox nativos) e **JavaScript Vanilla** (ES Modules / scripts leves progressivos). Sem React, Vue, Next.js, Tailwind, Bootstrap, jQuery ou *bundlers* pesados em runtime.
2. **Separação Temática e Baixa Densidade Cognitiva:** Cada grande assunto vive em uma página própria, curta e escaneável (máximo de 1 tema central por página, blocos com respiro generoso, linguagem direta sem jargão acadêmico solto).
3. **Direcionamento Oficial Imediato ("Acesso Oficial Direto"):** Toda página ou seção correspondente a um serviço oficial da UNEB ou do Governo da Bahia traz um componente padronizado de **Acesso Oficial Direto**, identificando o portal exato de destino, para que ele serve e qual formato de acesso/login o estudante precisa usar antes de clicar.
4. **Igualdade Estrutural entre os 3 Departamentos do Campus II:** **DCET II** (Ciências Exatas e da Terra II), **DEDC II** (Educação II) e **DLLARTES II** (Linguística, Literatura e Artes II) recebem exatamente o mesmo peso visual, profundidade informacional e atalhos dedicados — tanto na página do Campus II quanto em NUPE, NAIs e Pós-Graduação.
5. **Rigor Factual e Transparência Editorial:** Nenhuma URL, valor de bolsa, faixa de renda, curso ou benefício é inventado. Benefícios com o e-mail `@uneb.br` exibem selos explícitos separando **convênio institucional confirmado** de **elegibilidade acadêmica externa**; pós-graduações diferenciam de forma inequívoca **Mestrado** e **Doutorado** (com destaque explícito para o **PPGMSB** no DCET II, que oferta apenas Mestrado); auxílios exibem data de referência e edital vigente.
6. **Mídia 100% WebP e Proibição Absoluta de Vídeos:** Zero tags `<video>` e zero embeds de YouTube/Vimeo. Todo conteúdo visual fotográfico, ilustrativo ou esquemático é entregue exclusivamente em `.webp`, com dimensões explícitas e orçamento rigoroso de bytes para redes móveis 3G/4G da região de Alagoinhas e zona rural.
7. **Design Autoral Baiano / Alagoinhense (Não-Genérico):** Estética de almanaque/caderno universitário acolhedor — fundo papel quente, tipografia humanista de altíssimo contraste (WCAG AAA >= 7:1 no corpo de texto), azul institucional baiano e acentos terrosos de laterita/terracota.

### 1.2 Lista Explícita de Clichês Visuais Proibidos

Durante toda a Fase 4 e Fase 5, ficam **formalmente proibidos**:
- ❌ Estética genérica de "dashboard SaaS" (barra lateral fixa escura, cartões de KPI com métricas fictícias, gráficos decorativos).
- ❌ Gradientes neon (roxo/rosa/ciano), tema escuro obrigatório, *glow* futurista ou *glassmorphism* com desfoque sobre imagens que prejudica a leitura de idosos e pessoas com baixa visão.
- ❌ "Paredes de cartões" (*bento grids* densos) com excesso de bordas aninhadas e 4–6 etiquetas coloridas competindo por atenção no mesmo bloco.
- ❌ Uso de ícones ou emojis isolados como único indicador de significado sem rótulo textual claro.
- ❌ Carrosséis automáticos (*sliders*), modais de boas-vindas bloqueando a leitura, notificações *toast* intrusivas ou *chatbots* simulados.
- ❌ Links genéricos como `"Clique aqui"` ou `"Saiba mais"` (todo link deve dizer para onde vai).
- ❌ Qualquer tag `<video>`, `<source>` de vídeo ou `<iframe>` de streaming.

---

## 2. Mapa do Site (Sitemap) & Fluxos de Navegação Intergeracional

### 2.1 Sitemap Plano de 10 Páginas

Para evitar caminhos quebrados no GitHub Pages (onde repositórios de projeto rodam em subdiretório como `/guia-calouro/`) e permitir também abertura direta local (`file://`), **todas as 10 páginas HTML vivem na raiz do projeto**, mantendo profundidade máxima de **1 a 2 cliques** a partir da página inicial:

```text
index.html (Início & Primeiros Passos)
├── campus-ii.html              → O Campus II (Alagoinhas), DCET II, DEDC II e DLLARTES II
│     ├── #dcet-ii
│     ├── #dedc-ii
│     └── #dllartes-ii
├── vida-academica.html         → Matrícula, Sagres, Grade, Fluxograma, ACC e Colegiado
├── aulas-online.html           → AVA Moodle (UNEB Digital), UNEAD, CLOn e Microsoft Teams
├── nupe.html                   → NUPE (Pesquisa e Extensão) nos 3 Departamentos
├── nais-inclusao.html          → NAIs e SAIN (Acessibilidade, Inclusão e Apoio)
├── beneficios.html             → E-mail @uneb.br e 5 Subcategorias de Benefícios Digitais
│     ├── #email-uneb
│     ├── #microsoft-azure
│     ├── #dev-cloud
│     ├── #design-estudo
│     └── #descontos-direitos
├── assistencia-estudantil.html → PRAES, Residência Universitária, Faixas de Renda e Mais Futuro
├── pos-graduacao.html          → Pós-Graduação Campus II (PPGMSB, PPGH, Pós-Crítica e Lato Sensu)
└── portais-e-contatos.html     → Central de Portais Oficiais, Glossário de Siglas e Contatos
```

### 2.2 Estratégia de Menu e Orientação ("Impossível se Perder")

Pessoas mais jovens costumam explorar rapidamente por filtros e busca; pessoas mais velhas ou familiares tendem a preferir menus literais, trilhas guiadas passo a passo e botões de "Próximo passo" ao final da leitura. A navegação atende os dois perfis simultaneamente:

1. **Cabeçalho Principal (Desktop e Mobile) sem armadilhas de *hover*:**
   - **Faixa de Utilidade Discreta (topo):** Identificação do campus (`Guia do Calouro · UNEB Campus II — Alagoinhas`) + Barra de Acessibilidade (`A−`, `A`, `A+`, `Alto Contraste`) + atalho direto para `Portais Oficiais`.
   - **Barra de Navegação Principal (6 entradas claras + Botão "Menu Completo"):**
     1. `Início` (`index.html`)
     2. `Campus e Cursos` (painel expansível por **clique** + link direto para `campus-ii.html`, `vida-academica.html` e `pos-graduacao.html`)
     3. `Aulas Online` (`aulas-online.html`)
     4. `Apoio (NUPE e NAIs)` (painel expansível por **clique** para `nupe.html` e `nais-inclusao.html`)
     5. `Benefícios` (`beneficios.html`)
     6. `Assistência e Moradia` (`assistencia-estudantil.html`)
   - **Sub-barra contextual dentro de grupos:** Ao entrar em `campus-ii.html`, `vida-academica.html` ou `pos-graduacao.html`, aparece logo abaixo do cabeçalho uma trilha de abas irmãs (`Campus II e Departamentos` | `Vida Acadêmica e Grade` | `Pós-Graduação`). O mesmo ocorre entre `NUPE` e `NAIs/SAIN`. Assim, mesmo quem ignora submenus no topo encontra as páginas irmãs visíveis na tela.
   - **Menu Mobile / Gaveta Completa:** Botão explícito `Menu` (48×48px, ícone + texto `"Menu"`) que abre lista plana vertical com todas as 10 páginas em ordem lógica e alvos grandes.
2. **Trilha de Migalhas (*Breadcrumb*) em todas as páginas internas:**
   - Ex.: `Início › Núcleos de Apoio › NUPE (Pesquisa e Extensão)`.
3. **Navegação Guiada de Rodapé de Conteúdo ("Qual o próximo passo?"):**
   - Ao final de cada página, 2 botões amplos contextualizados (ex.: em `campus-ii.html` -> `Próximo passo: Entender Matrícula e Grade Curricular` + `Ver Portais do seu Departamento`).
4. **Rodapé Institucional Unificado:** Lista as 10 páginas agrupadas em 3 colunas simples (*Primeiros Passos*, *Apoio e Direitos*, *Portais e Transparência*), evitando links escondidos.

### 2.3 Fluxos Primários de Uso (User Journeys)

```text
Fluxo A — Calouro Recém-Aprovado (17–22 anos, celular):
[index.html: Roteiro Primeiros 7 Dias]
   ├──► [vida-academica.html] (entende matrícula + abre Sagres)
   ├──► [beneficios.html#email-uneb] (ativa @uneb.br → acessa subcategorias Microsoft/Dev/Design)
   └──► [aulas-online.html] (entra no AVA Moodle Campus II / Teams)

Fluxo B — Estudante Trabalhador / Mais Velho Retornando aos Estudos:
[index.html: "Precisa de ajuda simples?"]
   ├──► [campus-ii.html] (escolhe DCET II / DEDC II / DLLARTES II, turno e onde fica cada setor)
   ├──► [nais-inclusao.html] (conhece apoio pedagógico e acessibilidade sem burocracia)
   └──► [portais-e-contatos.html#glossario] (traduz siglas como ACC, NUPE, Sagres, PRAES)

Fluxo C — Familiar ou Estudante de Outro Município Buscando Moradia/Bolsa:
[index.html: "Moradia, Renda e Auxílios"]
   └──► [assistencia-estudantil.html]
          ├──► Entende Residência Universitária (Casas de Estudantes)
          ├──► Calcula renda familiar por pessoa em 3 passos visuais
          └──► Confere perfis do Mais Futuro + clica em Acesso Oficial Direto (PRAES / Mais Futuro)

Fluxo D — Graduando/Egresso Olhando Continuidade Acadêmica:
[campus-ii.html] ou [index.html] ──► [pos-graduacao.html]
   ├──► Compara DCET II (PPGMSB: só Mestrado), DEDC II (PPGH) e DLLARTES II (Pós-Crítica: Mestrado e Doutorado)
   └──► Clica no portal oficial do programa / Editais UNEB
```

---

## 3. Estrutura das Páginas e Wireframe Textual / Anatomia de Seções

**Regra anti-densidade aplicada a todas as páginas:**
- Largura máxima de leitura contínua: `65ch` (~720px) para parágrafos; contêiner global máximo de `1120px`.
- Máximo de **3 cartões por linha** no desktop (1 coluna no celular) e **nunca mais que 3 pontos-chave dentro de um cartão resumido**.
- Listas longas de cursos, benefícios ou portais usam **filtro simples por departamento/categoria** ou **acordeão nativo `<details>/<summary>`** para não alongar a tela desnecessariamente.
- Toda página possui no mínimo **1 bloco destacado de Acesso Oficial Direto** quando vinculada a sistema oficial da UNEB/Governo.

### 3.1 `index.html` — Início (Porta de Entrada & Primeiros Passos)
- **Propósito:** Orientar quem acabou de chegar sem despejar todo o conteúdo do site na Home.
- **Anatomia de Seções:**
  1. **Cabeçalho Editorial de Boas-Vindas (sem hero gigante):** Título acolhedor (`Bem-vindo(a) ao Campus II da UNEB em Alagoinhas`), subtítulo claro explicando que este é um guia independente em linguagem simples + imagem leve WebP do campus/ilustração editorial (`<= 90KB`).
  2. **Busca Rápida por Assunto ou Sigla:** Campo único com rótulo visível (`"O que você procura hoje? Ex.: e-mail, Sagres, residência, PPGMSB, NUPE"`).
  3. **Atalhos por Situação ("Qual é a sua necessidade agora?"):** Grade limpa de 6 cartões amplos (1-2 frases cada):
     - *Acabei de passar: matrícula, Sagres e grade* → `vida-academica.html`
     - *Ativar e-mail `@uneb.br` e benefícios* → `beneficios.html`
     - *Conhecer meu departamento (DCET II, DEDC II, DLLARTES II)* → `campus-ii.html`
     - *Aulas Online (AVA, UNEAD e Teams)* → `aulas-online.html`
     - *Moradia estudantil, Mais Futuro e auxílios* → `assistencia-estudantil.html`
     - *Pesquisa, extensão e acessibilidade (NUPE e NAIs)* → `nupe.html` / `nais-inclusao.html`
  4. **Linha do Tempo "Seus Primeiros 7 Passos na UNEB":** Lista numerada visual (1 a 5/7 passos curtos com checkboxes de progresso local opcional em `localStorage`).
  5. **Faixa "Acesso Oficial Direto — Sistemas Mais Usados":** 4 botões diretos com destino explícito (Sagres, Acesso/UnebMail, AVA Moodle Campus II, PRAES) + link para a Central completa (`portais-e-contatos.html`).

### 3.2 `campus-ii.html` — O Campus II e os 3 Departamentos
- **Propósito:** Apresentar o Campus de Alagoinhas e garantir cobertura idêntica aos 3 departamentos.
- **Anatomia de Seções:**
  1. **Localização e Panorama do Campus II:** Endereço oficial (Rodovia Alagoinhas/Salvador, BR-110, Km 03), horários gerais, mapa esquemático ilustrativo em `.webp` (prédios/setores sem inventar salas) e orientações de chegada/transporte (a preencher com dados verificados de `ideias/02`).
  2. **Seletor Igualitário dos 3 Departamentos:** 3 abas/âncoras de destaque (`DCET II` | `DEDC II` | `DLLARTES II`) que rolam suavemente ou filtram o foco sem esconder o conteúdo de quem navega sem JS.
  3. **Três Blocos Departamentais Simétricos** (mesmos campos obrigatórios para cada um):
     - **DCET II** (*Departamento de Ciências Exatas e da Terra II*) — Graduações (Lic. em Ciências Biológicas, Lic. em Matemática, Bach. em Engenharia de Software, Bach. em Engenharia Ambiental e Sanitária — turnos conforme `ideias/02`), resumo do Colegiado, links para `NUPE DCET II`, `NAI` e `PPGMSB`, + **Acesso Oficial Direto** (`dcet.alagoinhas.uneb.br`).
     - **DEDC II** (*Departamento de Educação II*) — Graduações (Lic. em Educação Física, Lic. em História, Lic. em Pedagogia — turnos conforme `ideias/02`), resumo do Colegiado, links para `NUPE DEDC II`, `NAI` e `PPGH`, + **Acesso Oficial Direto** (`dedc.alagoinhas.uneb.br`).
     - **DLLARTES II** (*Departamento de Linguística, Literatura e Artes II*) — Graduações (Lic. em Letras Vernáculas, Lic. em Letras Língua Inglesa e Literaturas, Lic. em Letras Língua Francesa e Literaturas — turnos conforme `ideias/02`), resumo do Colegiado, links para `NUPE DLLARTES II`, `NAI` e `Pós-Crítica`, + **Acesso Oficial Direto** (`dllartes2.uneb.br`).
  4. **Biblioteca e Espaços Comuns do Campus:** Pergamum / Minha Biblioteca + **Acesso Oficial Direto** ao catálogo da biblioteca.

### 3.3 `vida-academica.html` — Vida Acadêmica, Matrícula e Grade Curricular
- **Propósito:** Traduzir a burocracia universitária do 1º semestre em passo a passo visual.
- **Anatomia de Seções:**
  1. **Matrícula de Calouro vs. Matrícula Web (Semestral):** Quadro comparativo simples explicando que no 1º semestre a entrada costuma seguir o fluxo inicial de ingresso e, a partir do 2º semestre, o estudante escolhe disciplinas no **Sagres**.
  2. **Acesso Oficial Direto — Sagres (Portal Acadêmico e Matrícula):** Destaque imediato para `portalacademico.uneb.br` explicando o que se faz lá (comprovante de matrícula, notas, frequência, histórico, matrícula web).
  3. **Como Ler o Fluxograma e Montar sua Grade (Guia Visual em WebP + Passos):**
     - O que é componente **Obrigatório** vs. **Optativo**;
     - O que é **Pré-requisito** e **Correquisito** (com exemplo visual simples, sem código complexo);
     - Como evitar **choque de horário** e equilibrar carga horária semestral (especialmente para quem trabalha).
  4. **Glossário Prático da Rotina Acadêmica (em `<details>` expansíveis):**
     - **Colegiado do Curso** (quando procurar e o que resolve);
     - **ACC** (*Atividades Acadêmico-Científico-Culturais* / Atividades Complementares — guardar certificados desde o 1º semestre);
     - **Trancamento de disciplina / de matrícula** e **Calendário Acadêmico** (+ **Acesso Oficial Direto** ao Calendário Oficial da UNEB).

### 3.4 `aulas-online.html` — Aulas Online, AVA, UNEAD e Microsoft Teams
- **Propósito:** Eliminar a confusão entre os diferentes portais digitais de ensino da UNEB.
- **Anatomia de Seções:**
  1. **Mapa Rápido "Qual plataforma usar?" (Tabela Simples 3 Colunas):** *Sistema | Para que serve | Como entro?* cobrindo **AVA Moodle (UNEB Digital)**, **Portal UNEAD**, **Cursos Livres Online (CLOn)** e **Microsoft Teams**.
  2. **Blocos Individuais com "Acesso Oficial Direto":**
     - **AVA Moodle / UNEB Digital (`avate.uneb.br`):** Destaca que o Campus II possui categoria própria (`Campus II - Alagoinhas` para DCET II, DEDC II e DLLARTES II) e orienta o padrão de acesso oficial divulgado pela UNEAD (`[matrícula]@uneb.br` + senha do Sagres, sujeito a validação final em `ideias/02`/`06`).
     - **Portal UNEAD (`unead.uneb.br`):** Unidade Acadêmica de Educação a Distância, polos, suporte pedagógico e tutoriais oficiais.
     - **Cursos Livres Online — CLOn (`extensaounead.uneb.br`):** Destaca trilhas de **Letramento Digital** e *Moodle para Estudante* (excelentes para quem tem pouca familiaridade com computador e ótimo para horas complementares/ACC!).
     - **Microsoft Teams com E-mail Institucional:** Aulas síncronas, reuniões com professores/grupos e link direto para o guia de ativação em `beneficios.html#email-uneb`.
  3. **Guia Rápido para Quem Está Começando no Digital:** Dicas acessíveis (baixar app Moodle/Teams, testar áudio/microfone, onde pedir ajuda técnica se a senha falhar — **SGTI / Acesso UNEB**).

### 3.5 `nupe.html` — NUPE (Núcleo de Pesquisa e Extensão)
- **Propósito:** Mostrar ao calouro que pesquisa e extensão não são "só para veteranos" e dar acesso direto ao NUPE de cada departamento.
- **Anatomia de Seções:**
  1. **O que é o NUPE em Linguagem Direta:** Explicação prática (Iniciação Científica, Grupos de Pesquisa, Projetos de Extensão com a comunidade de Alagoinhas/região, eventos e emissão de certificados).
  2. **Como o Calouro Participa (Passo a Passo 1 → 4):** Conversar com docentes → acompanhar chamadas no SGE / site do departamento → inscrever-se como voluntário ou bolsista → registrar horas para ACC.
  3. **Os 3 NUPEs do Campus II (Cartões Simétricos com Acesso Oficial Direto):**
     - **NUPE DCET II** → botão direto `dcet.alagoinhas.uneb.br/nucleo-de-pesquisa-e-extensao/` + contato oficial (via `ideias/03`/`06`).
     - **NUPE DEDC II** → botão direto `dedc.alagoinhas.uneb.br/nucleo-de-pesquisa-e-extensao/` + contato oficial.
     - **NUPE DLLARTES II** → botão direto `dllartes2.uneb.br/nucleo-de-pesquisa-e-extensao/` + contato oficial.
  4. **Acesso Oficial Direto — SGE (Sistema Gerenciador de Eventos da UNEB):** Para inscrições e certificados de eventos acadêmicos e jornadas de pesquisa/extensão.

### 3.6 `nais-inclusao.html` — NAIs e SAIN (Acessibilidade e Inclusão)
- **Propósito:** Garantir acolhimento claro, digno e sem barreiras burocráticas para estudantes com deficiência, neurodivergência ou demandas de acessibilidade.
- **Anatomia de Seções:**
  1. **O que são a SAIN e os NAIs:** Diferenciação simples entre a **SAIN** (Secretaria de Acessibilidade e Inclusão da UNEB, coordenação geral em `sain.uneb.br`) e os **NAIs** (Núcleos Departamentais de Acessibilidade e Inclusão presentes no Campus II para atendimento próximo nos departamentos).
  2. **Quem Pode Procurar e Que Apoios Existem:** Lista objetiva (pessoas com deficiência física, visual, auditiva, intelectual, TEA/autismo, altas habilidades/superdotação, demandas de tradução em Libras, audiodescrição, materiais adaptados, adaptações avaliativas e programas como o PRONAI, conforme detalhado em `ideias/03`).
  3. **Como Solicitar Acolhimento no Campus II (Passo a Passo Simples):** Contatos dos NAIs/direções departamentais no DCET II, DEDC II e DLLARTES II + orientações para levar documentação/laudo ou conversar previamente com o colegiado.
  4. **Blocos de Acesso Oficial Direto:** Portal da **SAIN** (`sain.uneb.br`), **Mapa da Rede NAI UNEB** (`mapas.uneb.br`) e **Normativas/Resoluções CONSU de Inclusão**.

### 3.7 `beneficios.html` — E-mail Institucional UNEB e Benefícios em Subcategorias
- **Propósito:** Ensinar a ativar o `@uneb.br` e organizar ferramentas e direitos em 5 subcategorias nítidas, sem promessas falsas.
- **Anatomia de Seções:**
  1. **Como Ativar e Usar seu E-mail Institucional (`@uneb.br`):** Passo a passo claro + **Acesso Oficial Direto** para **Acesso UNEB (`acesso.uneb.br`)**, **UnebMail** e **SGTI / Central de Serviços UNEB**.
  2. **Legenda Obrigatória dos Selos de Verificação** (sempre visível antes das listas):
     - 🟢 **Convênio Oficial UNEB/SGTI:** Serviço contratado/disponibilizado diretamente pela UNEB.
     - 🔵 **Elegível via Domínio `@uneb.br`:** Benefício concedido por terceiros após verificação acadêmica de matrícula/e-mail institucional (sujeito às regras do fornecedor).
     - 🟡 **Direito / Desconto Estudantil Geral:** Benefício por vínculo estudantil regular (pode exigir comprovante de matrícula ou carteira estudantil em vez do e-mail).
  3. **Filtro Simples por Subcategoria + Busca Local:** Botões de filtro com `aria-pressed` (Todos + as 5 subcategorias):
     - **Subcategoria 1 — E-mail UNEB & Identidade Digital** (`#email-uneb`)
     - **Subcategoria 2 — Microsoft, Windows e Azure** (`#microsoft-azure`) — separando rigorosamente o que é confirmado pelo convênio UNEB/SGTI vs. elegibilidade estudantil (ex.: Azure for Students, Microsoft 365 Education, licenças Windows — detalhamento validado em `ideias/01`).
     - **Subcategoria 3 — Desenvolvimento, Cloud e Tecnologia** (`#dev-cloud`) — GitHub Student Developer Pack, IDEs, cloud credits, etc. (conforme `ideias/01`).
     - **Subcategoria 4 — Design, Estudo e Pesquisa** (`#design-estudo`) — ferramentas de design, organização, bases científicas (Minha Biblioteca, Periódicos CAPES), conforme `ideias/01`.
     - **Subcategoria 5 — Descontos Promocionais e Direitos Estudantis** (`#descontos-direitos`) — meia-entrada cultural, ID Jovem / DNE, tarifas educacionais, conforme `ideias/01`.
  4. **Controle de Densidade:** Máximo de 3 informações por cartão visível (*Nome + Selo de Verificação + O que oferece + Link Oficial*); detalhes de "Como solicitar passo a passo" ficam dentro de um `<details>` no próprio cartão.

### 3.8 `assistencia-estudantil.html` — Assistência Estudantil, Residência e Mais Futuro
- **Propósito:** Explicar permanência estudantil de forma visual e acessível também para pais, mães e responsáveis que ajudam a reunir documentos.
- **Anatomia de Seções:**
  1. **O que é a PRAES (Pró-Reitoria de Assistência Estudantil):** Explicação breve + **Acesso Oficial Direto** (`praes.uneb.br` e editais/SISBA conforme `ideias/04` e `06`).
  2. **Residência Universitária (Casas de Estudantes) no Campus II e Bolsa Auxílio Residência / Complementar:**
     - Quem pode concorrer (estudantes de fora de Alagoinhas, vulnerabilidade socioeconômica, primeira graduação conforme edital vigente);
     - Como funciona a seleção semestral e principais documentos que costumam ser pedidos.
  3. **Programa Mais Futuro (Governo da Bahia — SEC):**
     - Cartões comparativos visuais para os perfis (Básico, Moradia e Complementar — critérios exatos de distância em km, valores atuais e manutenção acadêmica preenchidos estritamente de `ideias/04`);
     - **Acesso Oficial Direto** ao portal oficial **Mais Futuro 2.0** (`maisfuturo2.educacao.ba.gov.br`).
  4. **Guia Visual de Faixas de Renda ("Como Calcular a Renda Por Pessoa da Família"):**
     - Explicação passo a passo ilustrada (diagrama leve em `.webp` + calculadora didática simples e opcional em JS puro — 100% offline/client-side, sem enviar nenhum dado a servidor! — ou exemplo aritmético claro: *Passo 1: Somar rendas brutas da casa → Passo 2: Dividir pelo número de moradores → Passo 3: Comparar com o teto em salários mínimos do edital vigente*).
  5. **Outros Auxílios e Editais de Permanência:** Restaurante/alimentação, transporte, inclusão/PRONAI ou auxílios eventuais (conforme verificado em `ideias/04`).

### 3.9 `pos-graduacao.html` — Pós-Graduação no Campus II
- **Propósito:** Deixar cristalino quais programas existem nos 3 departamentos do Campus II e **evitar o erro comum de confundir Mestrado com Doutorado**.
- **Anatomia de Seções:**
  1. **Panorama Rápido: Graduação × Especialização (*Lato Sensu*) × Mestrado × Doutorado (*Stricto Sensu*):** Quadro explicativo em linguagem comum (sem pressupor que o calouro já sabe o que significa *stricto sensu*).
  2. **Quadro Comparativo por Departamento (com Selos Explícitos `Mestrado` vs. `Doutorado`):**
     - **DCET II — Destaque Especial para o PPGMSB** (*Programa de Pós-Graduação em Modelagem e Simulação de Biossistemas*):
       - Selo destacado: **APENAS MESTRADO (24 meses) — Não possui Doutorado**;
       - Resumo das linhas/áreas, duração, contato e **Acesso Oficial Direto** (`ppgmsb.uneb.br` e editais).
     - **DEDC II — PPGH** (*Programa de Pós-Graduação em História*):
       - Selo explícito de titulação ofertada (Mestrado — confirmando eventual status em `ideias/02`), linhas de pesquisa e **Acesso Oficial Direto** (`poshistoria.uneb.br`).
     - **DLLARTES II — Pós-Crítica** (*Programa de Pós-Graduação em Crítica Cultural*):
       - Selo explícito: **MESTRADO E DOUTORADO**;
       - Resumo, linhas e **Acesso Oficial Direto** (`poscritica.uneb.br`).
  3. **Especializações (*Lato Sensu*) e Residências no Campus II:** Lista filtrada por departamento (populada estritamente com dados verificados de `ideias/02`, indicando quais estão ativas ou com seleção periódica).
  4. **Como um Calouro Pode se Preparar Desde Já:** Ponte direta com iniciação científica e **NUPE** (`nupe.html`).

### 3.10 `portais-e-contatos.html` — Central de Portais Oficiais, Glossário e Contatos
- **Propósito:** Funcionar como índice de bolso de todo o ecossistema UNEB e glossário anti-jargão.
- **Anatomia de Seções:**
  1. **Diretório Rápido de Portais Oficiais (com filtro por categoria e busca instantânea):** Agrupado em *Acadêmico & Biblioteca*, *Aulas Online*, *E-mail & TI (SGTI)*, *Assistência & Editais*, *Campus II (Departamentos, NUPEs, NAIs e Pós)*.
  2. **Glossário Completo de Siglas da UNEB (`#glossario`):** Todas as siglas utilizadas no site em ordem alfabética (ACC, AVA, CLOn, DCET II, DEDC II, DLLARTES II, NAI, NUPE, PPGH, PPGMSB, Pós-Crítica, PRAES, SAGRES, SAIN, SEI, SGE, SGTI, SISBA, UNEAD, UNEB).
  3. **Nota de Transparência e Canal de Correção:** Aviso claro de projeto guia informativo não-oficial, semestre de referência da última revisão e link para reportar URLs quebradas ou editais novos no repositório GitHub.

---

## 4. Identidade Visual, Design Tokens & Acessibilidade

### 4.1 Conceito Visual: "Caderno Universitário Baiano"

A identidade evita a frieza impessoal de interfaces SaaS e remete a **guias impressos de acolhimento acadêmico combinados com a luz e a materialidade de Alagoinhas e da Bahia**: superfícies em papel marfim suave (zero ofuscamento de branco puro), tinta escura de alta nitidez, azul institucional profundo para confiança acadêmica e terracota queimada (barro/laterita baiana) para ações de destaque e identidade local.

### 4.2 Paleta de Cores e Contraste Verificado (WCAG AAA como Padrão Base)

Todos os pares abaixo foram validados matematicamente quanto à luminância relativa:

| Token CSS | Hexadecimal | Papel Semântico | Contraste no Fundo Alvo | Nível WCAG |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#FAF7F2` | Fundo principal (Papel Marfim Quente) | Base | — |
| `--color-bg-surface` | `#F2ECE1` | Superfície secundária (destaques suaves) | Base secundária | — |
| `--color-bg-card` | `#FFFFFF` | Cartões principais de leitura | Base cartão | — |
| `--color-border-subtle` | `#D8CFC2` | Divisórias suaves de layout | Decorativo | — |
| `--color-border-strong` | `#6F6A62` | Bordas de inputs, controles e caixas de foco | **5.02:1** (sobre `#FAF7F2`) | AA >= 3:1 (UI) |
| `--color-ink-primary` | `#1A1E24` | Texto corrido e títulos principais | **15.66:1** (`#FAF7F2`) / **16.73:1** (`#FFFFFF`) | **AAA** |
| `--color-ink-muted` | `#464E58` | Subtítulos, metadados e legendas | **7.89:1** (`#FAF7F2`) / **7.17:1** (`#F2ECE1`) | **AAA** |
| `--color-brand-blue` | `#123C69` | Links principais, cabeçalho, Azul Baía | **10.47:1** (`#FAF7F2`) | **AAA** |
| `--color-brand-blue-ink` | `#FFFFFF` | Texto sobre botão azul `#123C69` | **11.19:1** | **AAA** |
| `--color-accent-terracotta` | `#943416` | Acento Alagoinhas, anel de foco, CTA secundário | **7.11:1** (`#FAF7F2`) | **AAA** |
| `--color-accent-terracotta-ink` | `#FFFFFF` | Texto sobre botão terracota `#943416` | **7.60:1** | **AAA** |
| `--color-badge-official-bg` / `-fg` | `#EAF5EE` / `#145334` | Selo `Convênio / Portal Oficial` | **8.11:1** | **AAA** |
| `--color-badge-eligible-bg` / `-fg` | `#EBF3FC` / `#154375` | Selo `Elegível via @uneb.br` | **8.97:1** | **AAA** |
| `--color-badge-edital-bg` / `-fg` | `#FFF4DB` / `#6E4200` | Selo `Edital / Atenção` | **7.87:1** | **AAA** |

#### Modo Alto Contraste (`[data-contrast="high"]`)
Quando ativado pelo usuário na barra de acessibilidade:
- `--color-bg-canvas`: `#0B0D10`, `--color-bg-card`: `#0B0D10`, `--color-bg-surface`: `#14181F`
- `--color-ink-primary`: `#FFFFFF` (**19.46:1**), `--color-ink-muted`: `#E5E7EB`
- `--color-brand-blue` / links e destaques: `#FFE600` sobre `#0B0D10` (**15.35:1**)
- Todas as bordas de cartões, botões e inputs passam a `2px solid #FFFFFF` (garantia total de separação visual para baixa visão severa).

### 4.3 Tipografia Legível para Todas as Idades

- **Estratégia de Fontes Auto-hospedadas (`.woff2` em `assets/fonts/`):** Zero dependência de CDN externa (Google Fonts) — protege privacidade, evita latência extra em 3G e funciona offline/localmente.
  - **Corpo e Interface:** `Atkinson Hyperlegible` (desenhada pelo Braille Institute especificamente para distinguir `I`, `l`, `1` e `O`, `0` com clareza máxima para todas as idades), fallback: `'Atkinson Hyperlegible', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif`.
  - **Títulos Editoriais (`h1`, `h2`):** `Source Serif 4` (peso `600` e `700`, subset latino enxuto), fallback: `'Source Serif 4', Georgia, 'Times New Roman', serif`.
- **Escala Tipográfica Confortável (`tokens.css`):**
  - Base do `html`: **`18px` (`1.125rem`)** como padrão (nunca `14px` ou `12px` para leitura).
  - Parágrafos: `1rem` (18px), `line-height: 1.65`, medida máxima `65ch`, margem inferior `1.15em`.
  - Textos auxiliares / rodapés / etiquetas: mínimo **`0.9rem` (~16px)**; proibido qualquer texto menor que `14.5px`.
  - Escala fluida moderada com `clamp()` para títulos:
    - `h1`: `clamp(1.85rem, 1.4rem + 1.8vw, 2.65rem)` (`line-height: 1.18`)
    - `h2`: `clamp(1.45rem, 1.2rem + 1vw, 1.9rem)` (`line-height: 1.25`)
    - `h3`: `clamp(1.2rem, 1.08rem + 0.5vw, 1.4rem)` (`line-height: 1.3`)

### 4.4 Barra de Acessibilidade, Alvos Táteis e Regras Semânticas

1. **Barra de Acessibilidade Discreta (no topo do `<header>`):**
   - Controles nativos `<button type="button">` com rótulo textual claro e `aria-pressed`:
     - `A−` (diminuir fonte até `16px`) | `A` (padrão `18px`) | `A+` (`20px`) | `A++` (`22px`), aplicando escala em `document.documentElement` e salvando em `localStorage`;
     - `Alto Contraste` (alterna `[data-contrast="high"]`, salvo em `localStorage`);
     - Link `Ir para o conteúdo` (`skip-link` visível ao receber foco via `Tab`).
2. **Alvos Táteis e Espaçamento:**
   - Todos os botões, links de menu, abas de departamento, filtros e controles `<summary>` possuem **`min-height: 48px` e `min-width: 48px`** (com `padding: 0.75rem 1.1rem` no desktop/mobile).
   - Distância mínima entre elementos clicáveis adjacentes: **`12px` (`0.75rem`)**.
3. **Foco Visível e Movimento Reduzido:**
   - `:focus-visible { outline: 3px solid var(--color-accent-terracotta); outline-offset: 3px; }` (ou `#FFE600` no modo alto contraste).
   - Respeito obrigatório a `@media (prefers-reduced-motion: reduce)` anulando transições e rolagens suaves.
4. **Tratamento Rigoroso de Siglas e Linguagem:**
   - **Primeira ocorrência na página:** sempre por extenso seguida da sigla entre parênteses — ex.: *Núcleo de Pesquisa e Extensão (NUPE)*, *Pró-Reitoria de Assistência Estudantil (PRAES)*.
   - **Markup semântico:** `<abbr title="Núcleo de Pesquisa e Extensão">NUPE</abbr>` estilizado com sublinhado pontilhado discreto; nunca depender apenas de hover no `title` para explicar um termo (pois celular e leitores de tela frequentemente ignoram `title`).
   - **Link imediato para o Glossário** sempre que a página usar 3 ou mais siglas institucionais.

### 4.5 Anatomia do Componente Obrigatório "Acesso Oficial Direto"

Todo serviço oficial da UNEB/Estado usa o componente `.official-access-card`:

```text
+-------------------------------------------------------------------------+
| [SELO: PORTAL OFICIAL UNEB]                    Domínio: avate.uneb.br   |
| Ambiente Virtual de Aprendizagem — AVA Moodle (Campus II - Alagoinhas)  |
| Para acessar salas das disciplinas, fóruns e envio de atividades.       |
| Como entrar: use [sua matrícula]@uneb.br e a mesma senha do Sagres.     |
|                                                                         |
|  [  Acessar AVA Moodle da UNEB (abre site oficial) ↗  ]                 |
+-------------------------------------------------------------------------+
```

- Botão `<a>` com `target="_blank" rel="noopener noreferrer"` e texto explícito incluindo contexto de saída externa (além de `<span class="sr-only">(abre site oficial externo em nova aba)</span>`).

---

## 5. Arquitetura Técnica em HTML/CSS/JS Puro

### 5.1 Árvore Completa de Pastas e Arquivos

Todos os arquivos de produção permanecem organizados sem dependências externas de runtime, e todas as páginas HTML ficam na raiz para compatibilidade universal com GitHub Pages de projeto (`/guia-calouro/`), domínio próprio ou `file://`:

```text
guia-calouro/
├── .github/
│   └── workflows/
│       ├── ci-quality.yml               # Checa WebP-only, zero vídeos, JSON, HTML e orçamento
│       ├── check-links.yml              # Auditoria agendada de links oficiais .uneb.br / .ba.gov.br
│       └── deploy-pages.yml             # Publicação estática gratuita no GitHub Pages
├── .agents/                             # Customizações futuras aprovadas na Fase 3
├── ideias/                              # Pesquisas verificadas (Fase 1)
├── arquitetura/                         # Pipeline, arquitetura, revisão e consolidado (Fase 1)
├── scripts/                             # Automação leve em Node 22 / Python 3 stdlib (zero npm bloat)
│   ├── sync-partials.mjs                # Sincroniza header/footer canônicos nos 10 HTMLs (e modo --check)
│   ├── validate-assets.mjs              # Auditoria WebP-only, zero <video>, width/height e budget KB
│   └── build-search-index.mjs           # Gera busca-indice.json + busca-indice.js a partir dos dados
├── partials/                            # Fonte canônica de cabeçalho e rodapé compartilhados
│   ├── header.html
│   └── footer.html
├── index.html                           # Página 1: Início & Primeiros Passos
├── campus-ii.html                       # Página 2: Campus II (DCET II, DEDC II, DLLARTES II)
├── vida-academica.html                  # Página 3: Matrícula, Sagres, Grade, ACC e Colegiado
├── aulas-online.html                    # Página 4: AVA Moodle, UNEAD, CLOn e Teams
├── nupe.html                            # Página 5: NUPE por Departamento
├── nais-inclusao.html                   # Página 6: NAIs e SAIN (Acessibilidade e Inclusão)
├── beneficios.html                      # Página 7: E-mail @uneb.br e 5 Subcategorias de Benefícios
├── assistencia-estudantil.html          # Página 8: PRAES, Residência, Renda e Mais Futuro
├── pos-graduacao.html                   # Página 9: Pós-Graduação (PPGMSB, PPGH, Pós-Crítica, Lato)
├── portais-e-contatos.html              # Página 10: Central de Portais, Glossário e Contatos
├── 404.html                             # Página amigável de erro 404 para GitHub Pages
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    │   ├── tokens.css                   # Cores AAA, tipografia, espaçamentos, foco, alto contraste
    │   ├── base.css                     # Reset mínimo, tipografia base >=18px, landmarks, skip-link
    │   ├── layout.css                   # Header, nav intergeracional, breadcrumbs, grid responsivo, footer
    │   └── components.css               # Acesso Oficial Direto, selos, filtros, acordeões, busca, timeline
    ├── js/
    │   ├── accessibility.js             # Barra A-/A+/Alto Contraste com localStorage (carregado cedo para evitar flash)
    │   ├── navigation.js                # Menu mobile, submenus por clique (Esc/aria-expanded) e aba ativa
    │   ├── filters.js                   # Filtros acessíveis em benefícios, departamentos, pós e portais
    │   ├── search.js                    # Busca client-side normalizada (sem acentos) em busca-indice
    │   └── renda-helper.js              # Calculadora didática opcional de renda per capita (100% local)
    ├── data/
    │   ├── calendario-editais.json      # Semestre vigente, datas-chave e referências de editais
    │   ├── departamentos.json           # DCET II, DEDC II, DLLARTES II, cursos, colegiados, NUPEs e NAIs
    │   ├── beneficios.json              # E-mail UNEB e itens das 5 subcategorias com selos de verificação
    │   ├── pos-graduacao.json           # PPGMSB (só Mestrado), PPGH, Pós-Crítica e Lato Sensu
    │   ├── assistencia-estudantil.json  # PRAES, Residência Campus II, faixas de renda e Mais Futuro
    │   ├── portais-oficiais.json        # Diretório mestre de URLs oficiais verificadas + glossário
    │   ├── busca-indice.json            # Índice leve pré-computado para busca rápida
    │   └── busca-indice.js              # Espelho UMD/global opcional para busca funcionar até via file://
    ├── fonts/
    │   ├── atkinson-hyperlegible-400.woff2
    │   ├── atkinson-hyperlegible-700.woff2
    │   ├── source-serif-4-600.woff2
    │   └── source-serif-4-700.woff2
    └── img/                             # 100% arquivos .webp (zero jpg/png/gif, zero vídeos)
        ├── campus/
        ├── diagramas/
        └── ilustracoes/
```

### 5.2 Estratégia de Reuso de Cabeçalho e Rodapé (Sem Frameworks, Sem Quebrar SEO/CLS/Acessibilidade)

Usar `fetch()` em runtime para injetar `<header>` e `<footer>` dentro de um `<div id="header"></div>` vazio **prejudica SEO, atrasa a navegação para leitores de tela, gera salto visual (CLS) e falha completamente quando aberto via `file://`**. Por outro lado, editar manualmente 10 arquivos HTML toda vez que um link de menu muda gera inconsistência.

**Solução Arquitetural Adotada — "Parciais Pré-Sincronizados em HTML Estático Puro":**
1. O cabeçalho (`partials/header.html`) e o rodapé (`partials/footer.html`) são mantidos como fragmentos HTML canônicos e únicos.
2. Cada página `.html` na raiz contém marcadores explícitos:
   `<!-- @partial:header --> ... <!-- @endpartial:header -->`
   `<!-- @partial:footer --> ... <!-- @endpartial:footer -->`
3. O script leve `scripts/sync-partials.mjs` (Node 22 puro, zero pacotes externos) replica o cabeçalho e o rodapé diretamente **dentro dos arquivos `.html` estáticos** antes de commitar, ajustando automaticamente `aria-current="page"` conforme o nome do arquivo.
4. **Benefícios simultâneos:**
   - Em produção e localmente, cada página entregue é **HTML 100% completo e autossuficiente** (funciona sem JavaScript, indexa perfeitamente em buscadores, tem CLS = 0 no cabeçalho e abre normalmente via `file://`).
   - Em desenvolvimento/CI, `node scripts/sync-partials.mjs --check` garante no GitHub Actions que nenhuma das 10 páginas divergiu do cabeçalho/rodapé oficial.

### 5.3 Arquitetura da Camada de Dados (`assets/data/*.json`) e Progressive Enhancement

Para conciliar a premissa de **Progressive Enhancement** (*HTML legível mesmo sem JS*) com a premissa de **manutenção semestral via `assets/data/*.json`**, adotamos o padrão **"HTML Baseline Verificado + Hidratação/Filtro Progressivo"**:

1. **HTML Estático Sempre Completo:** Todo conteúdo essencial (cursos dos 3 departamentos, regras de assistência, lista de benefícios e portais) existe semanticamente em HTML puro dentro da página. Se o usuário estiver com JS bloqueado ou abrir em rede muito lenta, o site permanece 100% legível.
2. **Papel dos Arquivos JSON (`assets/data/*.json`):**
   - São a **fonte estruturada oficial para manutenção semestral** (ex.: atualizar valor do Mais Futuro, status de edital ou link do NUPE em um JSON padronizado).
   - Via `fetch('assets/data/...')` (quando servido via HTTP/HTTPS no GitHub Pages ou servidor local), `filters.js` e um pequeno sincronizador de banners atualizam metadados voláteis (ex.: tag de `"Edital 2026.2 — verificar abertura"` e data de revisão) e alimentam filtros dinâmicos por atributos `data-*`.
   - Em abertura direta `file://` (onde `fetch()` de JSON local sofre bloqueio CORS nos navegadores), o conteúdo estático em HTML e os atributos `data-category` / `data-department` já presentes no DOM garantem que os filtros e a leitura continuem funcionando normalmente!

#### Contratos Resumidos dos Schemas JSON

- **`beneficios.json`**:
  ```json
  {
    "ultimaRevisao": "AAAA-MM",
    "subcategorias": ["email-uneb", "microsoft-azure", "dev-cloud", "design-estudo", "descontos-direitos"],
    "itens": [
      {
        "id": "string",
        "titulo": "string",
        "subcategoria": "microsoft-azure",
        "seloVerificacao": "convenio-uneb | elegivel-dominio | direito-estudantil",
        "resumo": "string (máx 160 chars)",
        "comoAcessar": ["passo 1", "passo 2"],
        "urlOficial": "https://...",
        "fonteVerificada": "string",
        "dataVerificacao": "AAAA-MM-DD"
      }
    ]
  }
  ```
- **`departamentos.json`**: Array simétrico com os 3 objetos (`dcet-ii`, `dedc-ii`, `dllartes-ii`), contendo `sigla`, `nomeCompleto`, `urlDepartamento`, `urlNupe`, `naiContato`, `cursosGraduacao[]` (`nome`, `grau`, `turno`, `semestres`) e `colegiados[]`.
- **`pos-graduacao.json`**: Lista por departamento contendo `sigla`, `nome`, `departamento`, `nivel` (`"mestrado"`, `"doutorado"`, `"mestrado-e-doutorado"`, `"especializacao"`), `possuiDoutorado` (`boolean` explícito — `false` no PPGMSB), `duracaoMeses`, `urlPortal`, `urlEditais`.
- **`assistencia-estudantil.json`**: Metadados do edital de referência (`editalRef`, `dataVigencia`), `residenciaCampusII` (regras, perfil), `maisFuturo` (`perfis[]` com `nome`, `distanciaMinKm`, `valorBolsa`, `tetoRendaPerCapita`), `faixasRenda` e `urlPortalPraes`, `urlMaisFuturo`.
- **`portais-oficiais.json`**: Catálogo mestre (`id`, `nome`, `categoria`, `url`, `loginEsperado`, `paginaGuiaRelacionada`, `ultimaVerificacao`) + array `glossarioSiglas[]` (`sigla`, `extenso`, `definicaoSimples`).

### 5.4 Busca e Filtro Client-Side em JS Vanilla

1. **Filtros (`assets/js/filters.js`):**
   - Utilizam botões semânticos com `aria-pressed="true|false"` (ex.: em `beneficios.html`, filtrar por uma das 5 subcategorias ou por selo de verificação; em `campus-ii.html` e `pos-graduacao.html`, filtrar por `DCET II`, `DEDC II`, `DLLARTES II`).
   - Os cartões já estão no HTML com `data-dept="dcet-ii"` ou `data-subcat="dev-cloud"`; o script apenas alterna o atributo nativo `hidden` e atualiza uma região `aria-live="polite"` anunciando `"Mostrando X itens para DCET II"`.
2. **Busca Rápida (`assets/js/search.js`):**
   - Presente na Home (`index.html`) e na Central (`portais-e-contatos.html`).
   - Lê `assets/data/busca-indice.json` via `fetch` em HTTP(S), com *graceful fallback* para `assets/data/busca-indice.js` (que expõe apenas um array estático leve caso seja aberto em `file://`).
   - Normaliza acentos e caixa (`String.prototype.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()`), buscando por título, siglas, palavras-chave e sinônimos cotidianos (ex.: buscar `"dormitório"` ou `"casa do estudante"` encontra *Residência Universitária*; buscar `"moodle"` encontra *Aulas Online / AVA*; buscar `"doutorado exatas"` mostra a página de Pós explicando que o PPGMSB é apenas Mestrado).
   - Exibe até 6 resultados diretos com rótulo da página de destino (sem telas intermediárias complexas).

---

## 6. Política de Mídia 100% WebP e Orçamento de Performance

### 6.1 Regras Estritas de Mídia

1. **Zero Vídeos no Produto:** É proibida qualquer tag `<video>`, `<source>` de mídia em movimento, autoplay animado ou `<iframe>` apontando para YouTube, Vimeo ou redes sociais. Tutoriais são resolvidos com **diagramas leves WebP + passos numerados em texto claro**.
2. **100% WebP para Imagens e Ilustrações:**
   - Toda fotografia do Campus II, ilustração editorial e diagrama de fluxo/renda/grade deve existir em `assets/img/` exclusivamente com extensão `.webp` (nível de qualidade alvo `q=78–82` para fotos e `lossless` ou `q=85` para diagramas com texto).
   - Proibido publicar `.jpg`, `.jpeg`, `.png` ou `.gif` em `assets/img/`.
3. **Prevenção de Salto Visual (CLS = 0) e Acessibilidade de Imagem:**
   - Todo elemento `<img>` deve declarar explicitamente `width="..."` e `height="..."` correspondentes à proporção real do `.webp`.
   - Imagens informativas possuem `alt` descritivo em português claro (descrevendo inclusive números de diagramas de renda ou fluxograma); ilustrações puramente ornamentais usam `alt=""` e `aria-hidden="true"`.
   - Uso de `srcset` e `sizes` responsivos (versões `-480w.webp`, `-800w.webp`, `-1200w.webp` quando aplicável), `loading="lazy"` e `decoding="async"` em imagens abaixo da dobra, e `fetchpriority="high"` apenas na imagem principal da Home (se houver).

### 6.2 Orçamento de Performance (Performance Budget)

Pensado para estudantes que acessam em celulares de entrada e redes 3G/4G instáveis na região de Alagoinhas:

| Recurso / Métrica | Orçamento Máximo | Justificativa |
| :--- | :--- | :--- |
| HTML por página | `<= 45 KB` (não comprimido) | Carregamento instantâneo e baixo consumo de dados |
| CSS total compartilhado (`tokens + base + layout + components`) | `<= 40 KB` (`~9 KB` gzip) | Zero CSS morto de frameworks; cache único entre as 10 páginas |
| JavaScript total por página | `<= 25 KB` (`~7 KB` gzip) | Interatividade leve sem travar aparelhos de 2 GB de RAM |
| Fontes `.woff2` auto-hospedadas | `<= 90 KB` no total (4 arquivos subset) | Zero requisições de terceiros + máxima legibilidade |
| Imagem WebP principal / mapa | `<= 90 KB` (desktop) / `<= 45 KB` (mobile) | Evita gargalo de LCP |
| Ilustração / diagrama WebP secundário | `<= 60 KB` por arquivo | Mantém página total enxuta |
| **Peso total inicial por página** | **`<= 280 KB`** (com cache frio) | Carrega em < 1,8s mesmo em 3G rápido |
| **Core Web Vitals alvo** | **LCP <= 1,8s · CLS <= 0,01 · INP <= 100ms** | Fluidez intergeracional sem saltos na tela |
| **Lighthouse alvo** | **Perf >= 95 · A11y = 100 · BP = 100 · SEO = 100** | Qualidade verificável objetivamente |

---

## 7. Estratégia de Hospedagem Gratuita, Manutenção Semestral e Automação Leve

### 7.1 Hospedagem Gratuita em GitHub Pages

- **Plataforma:** **GitHub Pages** (gratuito, HTTPS nativo via Let's Encrypt, CDN global, sem servidor/banco de dados para administrar).
- **Modo de Publicação:** GitHub Actions (`actions/deploy-pages@v4`) a partir da branch `main` após aprovação e merge, garantindo que apenas artefatos validados cheguem ao ar.
- **Portabilidade de Caminhos:** Como todas as 10 páginas HTML vivem na raiz e referenciam `assets/...` via caminhos relativos, o site funciona de forma idêntica em:
  - `https://<usuario>.github.io/guia-calouro/` (subdiretório de projeto);
  - domínio próprio futuro (raiz `/`);
  - pasta local do computador do Gabriel (`projetos pessoais/guia/guia-calouro/`).

### 7.2 Rotina de Manutenção Semestral (Início de Cada Semestre Letivo UNEB)

A cada abertura dos semestres `.1` e `.2` da UNEB, o mantenedor revisa apenas **6 pontos objetivos** antes de atualizar o selo `"Última revisão: AAAA.S"` no rodapé e nos JSONs:

| Arquivo JSON a Revisar | O que Conferir nas Fontes Oficiais | Páginas Impactadas |
| :--- | :--- | :--- |
| `assets/data/calendario-editais.json` | Datas de matrícula web no Sagres, semana de integração e link do Calendário Acadêmico vigente | `index.html`, `vida-academica.html` |
| `assets/data/assistencia-estudantil.json` | Editais novos da PRAES (Residência Campus II / Bolsa Auxílio) e valores/regras do Edital SEC Mais Futuro | `assistencia-estudantil.html` |
| `assets/data/pos-graduacao.json` | Editais anuais/semestrais de PPGMSB, PPGH, Pós-Crítica e eventuais especializações abertas | `pos-graduacao.html` |
| `assets/data/departamentos.json` | E-mails de secretarias, coordenações de NUPE, pontos focais de NAI e novos cursos no Campus II | `campus-ii.html`, `nupe.html`, `nais-inclusao.html` |
| `assets/data/beneficios.json` | Status do convênio SGTI/Microsoft e validade de programas estudantis via `@uneb.br` | `beneficios.html` |
| `assets/data/portais-oficiais.json` | Conferência de eventuais mudanças de domínio/subdomínio em portais `.uneb.br` e `.ba.gov.br` | `portais-e-contatos.html` e blocos de Acesso Direto |

*(Nota operacional: após editar um `.json`, roda-se `node scripts/build-search-index.mjs` e verifica-se o HTML correspondente antes do commit).*

### 7.3 Automação Leve em GitHub Actions (Sem Dependências Pesadas)

Dois fluxos enxutos de CI mantêm o projeto saudável com custo zero:

1. **Workflow de Qualidade em Pull Requests e Pushes (`ci-quality.yml`):**
   - Executa `node scripts/sync-partials.mjs --check` (garante cabeçalho e rodapé 100% sincronizados nos 10 HTMLs).
   - Executa `node scripts/validate-assets.mjs` verificando automaticamente:
     - **0 tags `<video>` e 0 iframes de vídeo**;
     - **0 imagens não-WebP** em `assets/img/` e nenhuma referência `<img src="...">` sem `.webp`;
     - Presença de `width`, `height` e `alt` em todas as `<img>`;
     - Presença de `<main>`, um único `<h1>`, `lang="pt-BR"` e skip-link em cada página;
     - Validade sintática dos arquivos `assets/data/*.json` e respeito aos limites do Performance Budget (tamanho de CSS/JS/WebP).
2. **Workflow Agendado de Links Oficiais (`check-links.yml` — mensal e sob demanda):**
   - Verifica os URLs cadastrados em `assets/data/portais-oficiais.json` e nos HTMLs sem bloquear PRs comuns (pois portais públicos da Bahia/UNEB podem passar por janelas de manutenção noturna ou filtros anti-bot). Em caso de erro persistente (`404` ou DNS inválido), gera resumo no Actions para revisão humana.

---

## 8. Pontos em Aberto para o Revisor de Arquitetura Auditar

Para a etapa independente de revisão (`arquitetura/02-revisao-arquitetura.md`), destacam-se **7 decisões arquiteturais e dependências** que merecem escrutínio crítico:

1. **Equilíbrio entre Sincronização de Parciais (`sync-partials.mjs`) vs. Edição Manual Direta:**
   - O modelo proposto injeta `partials/header.html` e `partials/footer.html` estaticamente nos 10 HTMLs via script Node 22 sem dependências, preservando HTML puro em runtime e `file://`. O Revisor deve avaliar se essa automação mínima de build é o ponto ideal para o fluxo do Gabriel ou se prefere restrições extras para evitar que edições manuais acidentais nos HTMLs sejam sobrescritas.
2. **Camada de Dados `assets/data/*.json` vs. HTML Estático e Compatibilidade `file://`:**
   - Como o Gabriel também organizará e testará localmente (`projetos pessoais/guia/guia-calouro/`), `fetch()` sobre JSON falha via protocolo `file://`. A proposta usa HTML estático já completo + `busca-indice.js` espelhado para a busca funcionar mesmo em `file://`. O Revisor deve auditar se manter HTML estático + JSON gera risco de dessincronização na manutenção semestral — e se vale incluir um script simples `sync-data-check` para alertar divergências entre JSON e HTML.
3. **Ícones Pequenos de Interface (`<svg>` inline vs. Exclusividade `.webp`):**
   - A premissa do projeto estabelece *100% WebP para imagens e ilustrações*. Esta arquitetura adota `.webp` para todas as imagens, fotos, diagramas e ilustrações (`<img>`), mantendo apenas pequenos ícones vetoriais de UI (`<= 24px`, como seta de link externo, lupa e marcador de selo) em `<svg aria-hidden="true">` inline (para nitidez absoluta no Modo Alto Contraste sem requisições HTTP). O Revisor deve validar se essa distinção atende estritamente à regra de mídia do Gabriel ou se ícones também devem virar sprites/CSS puro.
4. **Inclusão ou Não do Widget VLibras sob Demanda:**
   - Portais da própria UNEB utilizam o widget **VLibras**. Porém, carregá-lo automaticamente em todas as páginas viola o orçamento de performance e traz scripts de terceiros. Como alternativa, pode-se adotar um botão opcional **"Ativar tradução em Libras (VLibras)"** que só injeta o script externo quando clicado, ou apenas orientar o usuário na página de NAIs/SAIN. O Revisor deve opinar sobre o melhor caminho para acessibilidade em Libras sem sacrificar leveza.
5. **Dependência das Pesquisas Paralelas da Fase 1 (`ideias/01` a `06`):**
   - Esta arquitetura definiu a estrutura das páginas antes do fechamento final das pesquisas. O preenchimento factual na Fase 5 depende obrigatoriamente do que for validado em:
     - `ideias/01`: distinção exata entre benefícios confirmados via SGTI/UNEB (Microsoft 365/Windows/Azure) vs. elegibilidade externa por domínio `@uneb.br`;
     - `ideias/02`: turnos/semestres exatos dos cursos de DCET II, DEDC II e DLLARTES II, confirmação final de nível do PPGH e lista verificada de *lato sensu* ativos no Campus II;
     - `ideias/03`: contatos e fluxos específicos dos NAIs e NUPEs no Campus II;
     - `ideias/04`: critérios atuais do Mais Futuro (faixas de renda, distância mínima, valores) e regras do último edital de Residência/PRAES;
     - `ideias/06`: diretório final de URLs oficiais testadas.
6. **Calculadora Didática de Renda Per Capita em `assistencia-estudantil.html`:**
   - Avaliar se vale incluir uma micro-calculadora educativa offline (`renda-helper.js` — soma rendas ÷ moradores, com aviso claro de que não substitui a análise documental da PRAES/SEC) ou manter apenas exemplos visuais estáticos para minimizar qualquer interpretação errônea por familiares.
7. **Links de Menu Agrupados vs. Lista Plana no Cabeçalho Desktop:**
   - O desenho atual usa **6 itens principais no desktop** (com 2 painéis expansíveis por clique para *Campus/Estudos* e *NUPE/NAIs*) + sub-barra irmã dentro das páginas agrupadas. O Revisor deve auditar se 2 submenus clicáveis introduzem atrito para usuários idosos e se seria preferível exibir abas diretas em todas as telas sem nenhum dropdown no cabeçalho.
