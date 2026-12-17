# Arquitetura Consolidada e Definitiva — Guia do Calouro UNEB (Campus II — Alagoinhas)

> **Documento:** `arquitetura/03-arquitetura-consolidada.md`  
> **Papel:** Especificação Arquitetural Definitiva e Autocontida (Fase 1 → Gate 1)  
> **Branch de referência:** `feat-gabriel-jacob`  
> **Fontes consolidadas:** `ideias/00` a `ideias/06` (verificação ativa em `17/12/2026`), `arquitetura/00-pipeline.md`, `arquitetura/01-arquitetura-site.md` e `arquitetura/02-revisao-arquitetura.md`  
> **Status:** Pronta para revisão humana do Gabriel (**Gate 1** → Fases 2, 3, 4 e 5)

---

## Parte I — Matriz de Resolução (Achados do Revisor e do Curador → Decisões Aplicadas)

Esta seção documenta integralmente como cada ajuste obrigatório (`AO-01` a `AO-12`), melhoria recomendada (`MR-01` a `MR-08`), ponto em aberto da arquitetura inicial e alerta crítico do Curador de Links ([`ideias/06-diretorio-links-oficiais.md`](../ideias/06-diretorio-links-oficiais.md)) foi resolvido nesta arquitetura consolidada.

### 1.1 Ajustes Obrigatórios (`AO-01` a `AO-12`)

| ID | Achado do Revisor / Curador | Resolução Aplicada nesta Arquitetura | Onde Impacta |
| :---: | :--- | :--- | :--- |
| **`AO-01`** | **"SGTI" não existe na UNEB; discentes não têm caixa `UnebMail` por padrão; chave externa é Comprovante do Sagres.** | Erradicado `"SGTI"` e o atalho `"UnebMail"` de todo o projeto. Adotados os órgãos reais **GERINF (Gerência de Informática — UDO)** (`gerinf.uneb.br`, Service Desk `sd@uneb.br`, `(71) 3117-2216`/`2218`), **CSUneb** (`centraldeservicos.uneb.br`, exigindo rede interna ou VPN `acessovpn.uneb.br`) e **Coordenações de TI locais** do Campus II (`gabaraujo@uneb.br`, `dljunior@uneb.br`, `tccerqueira@uneb.br`). Em `beneficios.html#email-uneb`, explicita-se que `[matrícula]@uneb.br` autentica no **Portal 365** (`portal365.uneb.br`), sem caixa postal ativa por padrão, e que a verificação em programas externos (SheerID, UNiDAYS, GitHub) usa o **Comprovante de Matrícula do Sagres com assinatura eletrônica**. Glossário ampliado com `GERINF`, `UDO`, `CSUneb`, `PROAF`, `PROGRAD`, `PROEX`, `PPG`, `CONSU`, `CONSEPE`, `CPS`, `PPGBVeg`, `PPGEM`, `PGMEALE`, `SSPPG`, `SonIC`, `SISPROEX`, `SPGU`, `SMTT`, `EMAE`, `DNE/CIE`, `CadÚnico` e `SISB`. | `index.html`, `beneficios.html`, `aulas-online.html`, `portais-e-contatos.html`, `departamentos.json`, `portais-oficiais.json` |
| **`AO-02`** | **Credenciais erradas para `avate.uneb.br` e ausência de quadro unificado de login/senhas.** | Corrigido o login do **AVA Moodle (`avate.uneb.br`)**: usuário = **apenas `[número de matrícula]` (sem `@uneb.br`)**, senha inicial do Campus II = **`12345`** (ou `123456` / `1234567`; e `1234` em salas AVA EaD UNEAD). Separado claramente do padrão **`Aa@1234567`** (1ª letra do nome maiúscula + 2ª minúscula + `@` + 7 primeiros dígitos do CPF; com nota de comunicados antigos citando 6 dígitos) usado no **Sagres**, **Portal 365** (`[matrícula]@uneb.br`) e **Minha Biblioteca**, gerenciados via `acesso.uneb.br`. Proibido incorporar qualquer vídeo de `unead.uneb.br/tutoriais-discentes/` (apenas link externo descritivo). | `aulas-online.html`, `vida-academica.html`, `portais-oficiais.json`, padrão `.official-access-card` |
| **`AO-03`** | **Benefícios precisavam de 4 selos verificados, separação de itens indisponíveis e remoção de emojis isolados.** | Adotados **4 selos textuais semânticos** no HTML e em `beneficios.json` (`confirmado-uneb`, `elegivel-academico`, `requer-comprovante`, `indisponivel-restrito`), removendo emojis circulares soltos. Incluída subseção explícita de transparência (**Mito vs. Realidade**) para **Windows 10/11 Education** (sem convênio público UNEB confirmado), **Office Desktop** (fora da licença A1), **Canva Educação** (restrito a K-12), **Miro Education** (suspenso em nov/2026; alternativa FigJam), e **Amazon Prime Student** (inexistente no Brasil). Detalhado o caminho `GitHub Student Pack → Notion Education Plus / Azure` e o alerta de cobrança do **Google AI Plus / Gemini** (`R$ 24,99/mês` após 12 meses; janela de resgate divulgada até `31/12/2026`). | `beneficios.html`, `beneficios.json`, `components.css` |
| **`AO-04`** | **`campus-ii.html` omitia cursos, turnos reais, alertas nos sites dos departamentos, Biblioteca e ônibus.** | Garantida igualdade e completude factual dos 3 departamentos: **DCET II** (4 cursos: Ciências Biológicas, Matemática, Engenharia de Software [Res. CONSEPE 2.256/2024], Engenharia Ambiental e Sanitária [nos editais *Sanitária e Ambiental*]); **DEDC II** (3 cursos: Educação Física Licenciatura e Bacharelado [16+16 no Vest. 2027], História Noturno + Vespertino [Vest. 2027], Pedagogia Noturno com nota transparente de ausência de novas vagas regulares 2025–2027); **DLLARTES II** (4 cursos: Letras Vernáculas, Inglês, Francês [Vespertino nos editais vs. Matutino desatualizado no site; ausente no Vest. 2027] e **Letras — Língua Chinesa, Portuguesa e Literaturas** [Integral, estreado em 2026, ainda sem página própria no site departamental]). Incluído endereço unificado (`Av. Governador Landulfo Alves / BR-110, Km 03 [Km 342], Bairro Riacho do Mel, CEP 48005-880`), alerta contra erro `"BR 101"` no DLLARTES II e textos inacabados nos sites departamentais. Detalhada a **Biblioteca Carlos Drummond de Andrade (`BIB - ALAGOINHAS`)** (`bibliotecacampus2.uneb.br`, quiz online, ativação presencial, recadastramento semestral, 3 livros/7 dias, **bloqueio de matrícula por atraso**, Pergamum, Minha Biblioteca, SaberAberto e contatos `manoelavieira@uneb.br` / `(75) 3163-3545` e `rcsbarreto@uneb.br` / `(75) 3422-1139`, alertando sobre texto herdado de Salvador e e-mail errado de outro campus no DLLARTES II) e seção de **Transporte** (linhas **5135 – UNEB** e **06**, horário estendido até **23h**, **All Card / KIM+ [SMTT]** com meia **R$ 2,30** [inteira R$ 4,60] e **Tarifa Zero** domingos e feriados). | `campus-ii.html`, `departamentos.json` |
| **`AO-05`** | **Pós-graduação incompleta (faltavam 3 programas, desambiguação PPGH/PPGHIS, SSPPG e uso impróprio de `"Residências"`).** | Mapeados integralmente os **6 programas verificados do Campus II**: **DCET II** — **PPGMSB** (**apenas Mestrado Acadêmico**, CAPES 3, 24m, 50 créditos/750h com aviso sobre erro `"750 credits"` na página em inglês, **sem Doutorado**), **PPGBVeg** (consórcio II/VII/VIII, **apenas Mestrado Acadêmico**, CAPES 3, **sem Doutorado**) e **PPGEM** (*Especialização Lato Sensu* em Educação Matemática, 16m, 450h, 30 cr, **URL obrigatória com `www.`**); **DEDC II** — **PPGH** (**apenas Mestrado Acadêmico**, CAPES 3, 34 cr, distinto do PPGHIS do Campus V); **DLLARTES II** — **Pós-Crítica / PPGCC** (**Mestrado e Doutorado Acadêmicos**, CAPES 4, **único programa com Doutorado sediado no Campus II**) e **PGMEALE** (*Especialização Lato Sensu* em Metodologia do Ensino-Aprendizagem de Línguas Estrangeiras). Adicionada desambiguação de `PROFHISTÓRIA`/`PROFLETRAS` (outros campi), Acesso Oficial Direto ao **SSPPG (`https://www.ssppg.uneb.br/`)** e removida totalmente a palavra `"Residências"`. | `pos-graduacao.html`, `pos-graduacao.json` |
| **`AO-06`** | **`assistencia-estudantil.html` usava nome extinto `BAR`, não negava RU nem auxílio-transporte/alimentação externos e omitia Parental/AFIRMATIVA/Emergencial.** | Inserida **Faixa de Transparência no topo**: Campus II **não tem Restaurante Universitário (RU)** (RUs existem apenas em Salvador), **a antiga BAR foi extinta** (não existe auxílio-aluguel externo) e **não há auxílio-alimentação/transporte mensal universal da PRAES** para quem mora fora das Casas. Detalhados: **Casa de Estudantes** (`<= 1,5 SM per capita` [`R$ 2.431,50`], `corecampus2@uneb.br`, Alimenta UNEB, veda criança na Casa); **Bolsa Auxílio Complementar** (`R$ 700/mês`, exclusiva de moradores das Casas, via **SISBA** `https://www.sisba.uneb.br/login/index`, nunca `SISAE`, inacumulável com Mais Futuro); **Mais Futuro** (`<= 1/2 SM per capita` [`R$ 810,50`], renda total `<= 3 SM` [`R$ 4.863,00`], CadÚnico `<= 2 anos`: Básico R$ 400 `<= 100 km`/8m, Moradia R$ 800 `> 100 km`/12m + Anexo III/30 dias sem "Auxílio Mudança" avulso, Complementar, Estágio R$ 667, cancelamento por `> 4` reprovações/trancamentos, saque 90 dias, conta do Mais Futuro incompatível com PRAES); **Auxílio Parental** (`R$ 400/mês`, `<= 1/2 SM per capita`, criança até 11a11m29d, acumula com Mais Futuro, +20 pts calouros); **Programa AFIRMATIVA / PROAF** (`https://www.afirma.uneb.br/`, `R$ 700/mês`, cotistas desde 1º sem., acumula com Mais Futuro e PRAES); **Auxílio Emergencial** (`SEI` / `BA.GOV.BR`), **Inclusão Digital**, **Apoio a Viagens/Eventos**, **Bolsa Permanência** (somente revalidação), **Monitoria** (`R$ 700`, 2º sem.+), **PIBID** (`R$ 700`, Biologia/Ed. Física/Letras Português no Campus II), **Partiu Estágio** (`>= 50%` do curso, `R$ 607` + transporte, inacumulável com Mais Futuro), quadro **"O que pode acumular com o quê"** e encaminhamento ao **EMAE/PRAES** e **Projeto Dois Altos**. | `assistencia-estudantil.html`, `assistencia-estudantil.json`, `renda-helper.js` |
| **`AO-07`** | **Contatos fictícios no site do NUPE DLLARTES II, omissão de `SonIC`/`SISPROEX`/`SPGU`, URL não verificada `mapas.uneb.br` e lacunas em NAIs/Saúde Mental.** | Em `nupe.html`, incluído aviso editorial explícito nos dados do **NUPE DLLARTES II** remetendo aos contatos reais de `dllartes2.uneb.br/estrutura/` (`restrela@uneb.br`, `(75) 3422-1139`, secretaria `ltoliveira@uneb.br`), sem replicar dados fictícios da página defeituosa. Integrados **SonIC (`https://www.sonic.uneb.br/`)**, **SISPROEX (`https://www.sisproex.uneb.br/` — emissão de certificados)**, **SPGU (`https://spgu.uneb.br/`)**, **PICIN/PIBIC/FAPESB**, **PROIEX (29 bolsas no Campus II)**, **Curricularização da Extensão (10%)** e **AFIRMATIVA**. Em `nais-inclusao.html`, **removida a URL `mapas.uneb.br`**; contemplado todo o público da **Res. CONSU nº 1.700/2025** (PcD, TEA/TGD, Altas Habilidades, **TDAH, dislexia, disortografia, discalculia e condições temporárias**), **PEI**, **APEAL**, **Monitor(a) Apoiador(a) PROSAIN (`R$ 700/mês`)** e os e-mails oficiais (`naidcet2@uneb.br`, `naidedc2@uneb.br`, `listanaidllartes2@uneb.br`, `sain@uneb.br`); incluída seção de **Apoio Psicossocial e Escuta Institucional** (**EMAE/PRAES** `(71) 99682-5771`, **Projeto Dois Altos** `(71) 99600-2672`, **CVV 188**, **Ouvidoria UNEB**, **Sistema TAG** e **Ouvidoria da Mulher Unebiana** `(71) 99627-9362`, esclarecendo que o SMOS presencial fica apenas em Salvador). | `nupe.html`, `nais-inclusao.html`, `departamentos.json`, `portais-oficiais.json` |
| **`AO-08`** | **`vida-academica.html` omitia regras numéricas de aprovação, frequência, bloqueio do 1º sem., 10% extensão, SEI e Calendário 2027 (e usava `SECE` em `ideias` antigo).** | Incluídos blocos curtos para: **Frequência mínima 75% e Média ≥ 7,0 (Final ≥ 5,0)** (`Res. CONSU nº 966/2013`); **bloco fechado no 1º sem.**, **proibição de trancamento parcial/total no 1º sem.** (salvo saúde excepcional), piso de **1/3 da carga semestral** a partir do 2º sem. e limite de **2 semestres** de trancamento total (`IN nº 02/2007`); **Curricularização da Extensão (10%)** separada das **ACC** (`Res. CONSEPE nº 2.251/2024` e `2.252/2024` com barema resumido); **Protocolo & SEI Bahia usuário externo** (`https://www.portalseibahia.saeb.ba.gov.br`); marcos do **Calendário 2027.1/2027.2 (`Res. CONSEPE nº 2.337/2026`)** e uso exclusivo de **CPS** (`vestibular.uneb.br`) em vez de `"SECE"`. | `vida-academica.html`, `calendario-editais.json` |
| **`AO-09`** | **Cabeçalho sobrecarregado com dropdowns, botão duplicado `"Menu Completo"`, sub-barra fixa extra e divergência `A+`/`A++`.** | Eliminados **100% dos dropdowns** e o botão duplicado no desktop. Adotada **barra de navegação plana de nível único** com **8 links diretos** bem espaçados (`flex-wrap`) e **1 único botão `"Menu"` no mobile (`< 48rem`)** abrindo lista plana de acesso rápido às páginas. Máximo de **3 faixas no topo antes do `<h1>`** (Faixa Utilitária + Navegação Principal + Breadcrumb). Links entre páginas irmãs movidos para dentro do `<main>`. Controles de tamanho de fonte unificados para **3 botões claros** em toda a especificação: **`A−`**, **`Padrão`**, **`A+`** (`16px / 18px / 22px`). | `partials/header.html`, `layout.css`, `navigation.js`, `accessibility.js` |
| **`AO-10`** | **Alto Contraste com branco sobre amarelo (`1,25:1`), terracota `#943416` abaixo de 7:1 em superfície `#F2ECE1` (`6,47:1`) e falta de `@layer` / `forced-colors`.** | Separados tokens de link dos tokens de botão (`--color-btn-primary-bg`, `--color-btn-primary-fg`) com redefinição completa em `[data-contrast="high"]`: botão primário `#FFE600` com texto `#0B0D10` (**15,35:1**), botão secundário `#0B0D10` com texto `#FFFFFF` e borda `2px solid #FFFFFF` (**19,46:1**), foco `#FFE600` e sobrescrita explícita de todos os **4 selos `--color-badge-*`** (`#14181F`, texto `#FFFFFF`/`#FFE600`, borda `2px solid #FFFFFF`). Ajustado `--color-accent-terracotta` para **`#8B3013`** (**7,77:1** em `#FAF7F2`, **7,06:1** em `#F2ECE1`, **8,30:1** com `#FFFFFF` — 100% AAA). Cascata organizada com `@layer reset, tokens, base, layout, components, utilities, themes;` mais `@media (prefers-contrast: more)` e `@media (forced-colors: active)`. | `tokens.css`, `themes.css`, `components.css` |
| **`AO-11`** | **Risco de dessincronização entre HTML estático e JSONs (`fetch` apenas em HTTP), esquecimento de `404.html` (11 HTMLs) e proveniência irregular.** | Elevados os `assets/data/*.json` à **Fonte Única de Verdade (SSOT)** real: `scripts/build-static.mjs` sincroniza tanto os parciais (`header`/`footer`) quanto os blocos estruturados (`<!-- @data:... -->`) diretamente nos **11 arquivos HTML estáticos** (10 páginas + `404.html`), garantindo leitura sem JS e compatibilidade total em `file://` sem `fetch()` em runtime. Padronizados em todos os JSONs os 4 campos obrigatórios (`reference_period`, `verified_at`, `source_url`, `source_title`). Busca simplificada usando **apenas `assets/data/busca-indice.js`** gerado automaticamente na compilação estática. | `scripts/build-static.mjs`, `assets/data/*.json`, `assets/data/busca-indice.js`, `ci-quality.yml`, os 11 HTMLs |
| **`AO-12`** | **Soma dos tetos do Performance Budget chegava a 350 KB (acima dos 280 KB declarados), faltava snippet anti-flash e pendência de `ideias/06`.** | Orçamento corrigido matematicamente para teto real **`<= 265 KB` na 1ª carga fria** (ideal `<= 200 KB`): HTML `<= 25 KB`, CSS `<= 25 KB`, JS `<= 20 KB`, Fontes `<= 65 KB` (3 `.woff2` subset PT-BR: `Atkinson Hyperlegible` 400/700 + `Source Serif 4` 700), Imagens por página `<= 130 KB` (`25+25+20+65+130 = 265 KB`). Definido micro-script síncrono inline no `<head>` (`< 500 bytes`, com `try/catch` em `localStorage`) para aplicar `data-contrast` e `--font-scale` antes do CSS ser pintado. Todos os URLs cruzados com [`ideias/06-diretorio-links-oficiais.md`](../ideias/06-diretorio-links-oficiais.md). | Seção 4, Seção 5, Seção 6, `<head>` dos 11 HTMLs |

---

### 1.2 Melhorias Recomendadas (`MR-01` a `MR-08`) — Decisões Consolidadas

Todas as 8 melhorias recomendadas pelo Revisor foram **aceitas e incorporadas** à especificação definitiva:

| ID | Melhoria Incorporada | Decisão de Implementação |
| :---: | :--- | :--- |
| **`MR-01`** | **Sumário local `"Nesta página"` e atalhos eMAG** | Inserir sumário curto de 3 a 6 âncoras no início do `<main>` nas páginas extensas (`campus-ii.html`, `vida-academica.html`, `beneficios.html`, `assistencia-estudantil.html`, `nais-inclusao.html`) e padronizar os links de salto (`Ir para o conteúdo [1]`, `Ir para o menu [2]`, `Glossário [3]`). |
| **`MR-02`** | **Resiliência de `404.html` em subrotas profundas** | Embutir CSS mínimo inline dentro de `404.html` e link de retorno inteligente para `index.html` (detectando `/guia-calouro/` vs. raiz `/` em JS com fallback seguro), evitando quebra visual caso alguém acesse URL inexistente com subpastas. |
| **`MR-03`** | **Checagem de links tolerante a WAF com `lychee`** | Configurar `lycheeverse/lychee-action@v2` em `check-links.yml` com `.lycheeignore` e tratamento explícito de códigos `403`/`429` comuns em WAFs da UNEB, `.ba.gov.br`, Microsoft, Figma e CAPES, gerando relatório mensal/semestral para revisão humana sem bloquear PRs válidos. |
| **`MR-04`** | **Timeline da Home fechada em 5 passos reais** | Padronizada definitivamente em **5 passos sequenciais objetivos** (*1. Conferir matrícula e Sagres → 2. Emitir Comprovante + Ativar Portal 365/AVA → 3. Cadastrar na Biblioteca e Cartão de Ônibus → 4. Avaliar Moradia, Mais Futuro, Parental e AFIRMATIVA → 5. Conhecer NUPE e NAI do seu departamento*), com marcação **explicitamente opcional** ("lista opcional salva apenas neste aparelho") para não confundir usuários mais velhos. |
| **`MR-05`** | **Subsets `.woff2` em 3 arquivos (`<= 65 KB`)** | Reduzido o conjunto de fontes de 4 para **3 arquivos `.woff2` subset PT-BR**: `Atkinson Hyperlegible` (`400` e `700`) e `Source Serif 4` (`700` apenas para títulos principais `h1`/`h2`), garantindo economia de ~25–30 KB em 3G/4G. |
| **`MR-06`** | **Mini-glossário contextual `<details>` por página** | Páginas com alta densidade de siglas (`vida-academica.html`, `nupe.html`, `nais-inclusao.html`, `assistencia-estudantil.html`) incluem bloco recolhível discreto *"Siglas usadas nesta página"* logo abaixo da introdução, complementando a expansão obrigatória por extenso na primeira ocorrência e o glossário completo. |
| **`MR-07`** | **Padrão visual *"Atenção / Fato Verificado"*** | Adotado componente único sem caixas aninhadas (borda lateral esquerda espessa de `4px` em `#8B3013` ou `#6E4200` + título direto, inspirado no *Warning Text* do GOV.UK) para alertas vitais (*Sem RU no Campus II*, *Sem UnebMail*, *BAR extinta*, *PPGMSB sem Doutorado*, *Alerta no AVA e no site do DLLARTES II*). |
| **`MR-08`** | **Regras de Linguagem Simples e links em `validate-assets.mjs`** | O script de auditoria automática checa também: ausência de textos genéricos de link (`"clique aqui"`, `"saiba mais"`), presença de `rel="noopener noreferrer"` em todo `target="_blank"`, existência de apenas um `<h1>`, `lang="pt-BR"`, aviso de teto de palavras por página e varredura proibindo marcadores inacabados. |

---

### 1.3 Resolução dos 7 Pontos em Aberto + Alertas Críticos do Curador de Links (`ideias/06`)

#### Respostas Definitivas aos 7 Pontos em Aberto
1. **Sincronização de parciais (`sync-partials` → `build-static.mjs`):** Aprovada e unificada com a geração SSOT de dados nos **11 HTMLs** (`partials/header.html`, `partials/footer.html` e blocos `<!-- @data:... -->`), com avisos explícitos *"GERADO AUTOMATICAMENTE — NÃO EDITAR AQUI"* e validação rigorosa no CI (`--check`).
2. **Camada `assets/data/*.json` vs. HTML Estático e `file://`:** Rejeitado o modelo híbrido parcial com `fetch()` em runtime. Adotado **SSOT em JSON** compilado estaticamente nos HTMLs (`build-static.mjs`), + `busca-indice.js` único para busca instantânea em `http(s)://` e `file://`.
3. **Ícones de UI (`<svg>` inline `<= 24px`) vs. exclusividade `.webp`:** Consolidado que **100% dos arquivos em `assets/img/` e toda foto, mapa, diagrama ou ilustração (`> 24px`) são exclusivamente `.webp`**, admitindo micro-ícones decorativos de interface (`<= 24px`, `aria-hidden="true"`, herdando `currentColor` no Alto Contraste) — **sinalizado para aval final do Gabriel no Gate 1**, com fallback imediato para glifos Unicode + texto caso prefira zero `<svg>` no DOM.
4. **Widget VLibras:** Não embutido automaticamente nas páginas para proteger o orçamento 4G e o funcionamento offline/`file://`. Na página `nais-inclusao.html` (e via link de acessibilidade no rodapé), orienta-se o uso da **extensão/aplicativo oficial gratuito VLibras (`https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras`)** e dos serviços presenciais/acadêmicos de intérpretes de Libras via **NAIs / SAIN**.
5. **Fechamento com `ideias/01`–`06`:** Todas as pesquisas paralelas e o diretório curado `06-diretorio-links-oficiais.md` foram integralmente cruzados e incorporados nesta arquitetura.
6. **Calculadora didática de renda (`renda-helper.js`):** Aprovada com escopo estrito de **2 campos numéricos** (*renda bruta total da casa* + *número de moradores*), abaixo da explicação visual estática em `.webp`, exibindo a base oficial do Salário Mínimo vigente (**R$ 1.621,00 — ref. 2026**), sem persistir valores no navegador e com **aviso legal explícito** (*"cálculo educativo; não substitui a análise socioeconômica oficial da PRAES/SEC"*) — **sinalizado para confirmação final do Gabriel no Gate 1**.
7. **Navegação desktop:** Rejeitados todos os dropdowns; barra única de nível plano com **8 links diretos** e `Portais e Siglas` na faixa utilitária.

#### Alertas Críticos do Curador de Links (`ideias/06`) Tratados na Arquitetura
1. **ALERTA CRÍTICO DE SEGURANÇA — `https://avate.uneb.br/` (AVA Moodle):** Durante verificação ao vivo em `17/12/2026`, `06-diretorio-links-oficiais.md` detectou **injeção de palavras-chave de spam de apostas/cassino** (`MVP189`, `LEO777`, `JAVABET99`, `slot88` etc.) no topo do texto da página inicial do `avate.uneb.br`, embora o Moodle funcione para alunos.
   - **Resolução na arquitetura:** Em `aulas-online.html` e nos blocos de Acesso Oficial Direto, o encaminhamento **principal e seguro** aponta para o hub oficial da UNEAD (**`https://unead.uneb.br/salas-suporte-pedagogico/`**), acompanhado de um bloco de alerta transparente explicando que a URL direta `avate.uneb.br` exibiu conteúdo suspeito em `12/2026` e orientando confirmar o link exato da sala com o professor/Colegiado e reportar ocorrências à GERINF (`sd@uneb.br`).
2. **Desambiguação PPGEM (conflito `02` vs. `06` resolvido):** Verificação direta no portal oficial `https://www.ppgemalagoinhas.uneb.br/` confirma que o título oficial do curso é **Pós-Graduação *Lato Sensu* — Especialização em Educação Matemática** (40 vagas, 16 meses, 450h, 30 créditos, conforme [`ideias/02`](../ideias/02-campus-ii-estrutura-academica.md)), corrigindo a menção isolada a "Mestrado Profissional" em uma linha da tabela de `06`.
3. **Subdomínios sensíveis a `www.` e sufixos de URL:**
   - **PPGEM exige `www.`:** usar exclusivamente `https://www.ppgemalagoinhas.uneb.br/` (sem `www.` falha).
   - **Seleção UNEB exige ausência de `www.`:** usar exclusivamente `https://uneb.selecao.net.br/informacoes/6/` (com `www.` falha).
   - **Regimento Geral UNEB:** usar a URL indexada oficial com sufixo `-2.pdf` (`https://conselhos.uneb.br/wp-content/uploads/2023/07/Regimento-Geral-da-UNEB-em-vigor-2.pdf`).
4. **Protocolos HTTP vs. HTTPS e Conteúdo Misto:**
   - Normalizados para **HTTPS**: `https://www.afirma.uneb.br/`, `https://maisfuturo2.educacao.ba.gov.br/acessoestudante` e `https://vestibular2027.uneb.br/`.
   - PDFs legados servidos apenas em `http://` (como `http://vestibular2027.uneb.br/wp-content/uploads/2026/09/edital-082-2026-Republicacao.pdf`) devem abrir sempre em nova aba (`target="_blank" rel="noopener noreferrer"`) ou priorizar a página oficial em HTTPS (`https://editais.uneb.br/`), evitando também citar editais exemplificativos de outros campi (como `dcht19`/Camaçari) como se fossem do Campus II.
5. **Portais com Restrição de Rede, VPN ou SPA:**
   - **CSUneb (`https://centraldeservicos.uneb.br/`):** funciona somente na rede interna dos campi ou via **VPN UNEB (`https://acessovpn.uneb.br`)** — avisar explicitamente no card para o calouro não achar que o site quebrou em casa.
   - **Partiu Estágio (`ba.gov.br/servico/saeb/...`):** roteamento SPA redireciona para a capa genérica do `ba.gov.br` fora de sessões/janelas ativas; alertar para consultar durante edital aberto (e observar requisito de `>= 50%` do curso).
   - **Domínios com proteção WAF (`gerinf`, `prograd`, `ppg`, `proex`, `sain`, `praes`, `proaf`, `conselhos`, `saberaberto`, `periodicos.capes`, `cadunico`, `figma`):** confirmados legítimos na busca e tratados no `.lycheeignore`/regra `403`/`429` do `check-links.yml`.
6. **Dados inacabados / incorretos em sites oficiais do Campus II:** Todo aviso sobre erros reais encontrados nos portais oficiais (`BR 101` no rodapé do DLLARTES II; `"0 semestres"` em cursos do DCET II/DEDC II; `"Lorem ipsum"` e contatos fictícios nas páginas de Letras/NUPE do DLLARTES II; contatos errados `.brr` no DCET II; texto da Biblioteca de Salvador em `bibliotecacampus2.uneb.br` e e-mail do Campus XVI no DLLARTES II) ganha sinalização transparente para proteger o estudante.

---

## Parte II — Arquitetura Consolidada e Definitiva do Sistema

## 2. Sitemap Fechado e Fluxos de Navegação Intergeracional

### 2.1 Topologia Plana Definitiva (11 Arquivos HTML na Raiz)

Todos os arquivos `.html` vivem na raiz do projeto, garantindo caminhos relativos universais (`assets/...`) em **GitHub Pages (`/guia-calouro/`)**, domínio próprio e abertura direta no computador (`file://`):

```text
/ (raiz)
├── index.html                    (1) Início, Busca Rápida e Primeiros 5 Passos
├── campus-ii.html                (2) Campus II (DCET II, DEDC II, DLLARTES II), Biblioteca e Ônibus
├── vida-academica.html           (3) Matrícula, Sagres, Grade, Notas/Faltas, ACC/Extensão e SEI
├── aulas-online.html             (4) Salas UNEAD, AVA Moodle, CLOn, Teams e Letramento Digital
├── nupe.html                     (5) NUPE por Departamento, IC (SonIC), Extensão (SISPROEX) e SGE
├── nais-inclusao.html            (6) NAIs, SAIN (Res. 1.700/2025), Apoio Psicossocial e Ouvidoria
├── beneficios.html               (7) Identidade @uneb.br, Comprovante Sagres e 5 Subcategorias (4 Selos)
├── assistencia-estudantil.html   (8) PRAES, Casas de Estudantes, Renda, Mais Futuro, Parental e AFIRMATIVA
├── pos-graduacao.html            (9) Pós-Graduação do Campus II (6 Programas, Mestrado vs. Doutorado)
├── portais-e-contatos.html      (10) Central de Portais Oficiais, Contatos Campus II e Glossário Completo
└── 404.html                     (11) Página de erro amigável resiliente a qualquer subcaminho
```

### 2.2 Navegação Plana de Nível Único (Sem Dropdowns)

- **Faixa Utilitária Superior (discreta):**
  - Links de salto: `Ir para o conteúdo` (`#conteudo-principal`), `Ir para o menu` (`#menu-principal`) e atalho `Portais e Siglas` (`portais-e-contatos.html`).
  - Controles de acessibilidade: **`A−`**, **`Padrão`**, **`A+`** e **`Alto Contraste`**.
- **Barra Principal no Desktop (8 links diretos com `flex-wrap`, zero painéis ocultos):**
  1. `Início` (`index.html`)
  2. `Campus II` (`campus-ii.html`)
  3. `Vida Acadêmica` (`vida-academica.html`)
  4. `Aulas Online` (`aulas-online.html`)
  5. `NUPE e NAIs` (`nupe.html` — com destaque visível para `nais-inclusao.html` no topo do `<main>` e no menu mobile)
  6. `Benefícios` (`beneficios.html`)
  7. `Assistência` (`assistencia-estudantil.html`)
  8. `Pós-Graduação` (`pos-graduacao.html`)
  *(Nota: `NUPE` e `NAIs` apontam claramente no mobile em itens separados dentro da gaveta de 10 páginas; no desktop, `nupe.html` e `nais-inclusao.html` exibem alternância visível imediata no início do `<main>`, ou pode-se exibir `NUPE` e `NAIs / Apoio` caso o espaço de `1120px` acomode confortavelmente os itens sem quebra excessiva — mantendo sempre 1 clique = 1 página, zero dropdowns).*
- **Menu Mobile (`< 48rem` / 768px):** Um único botão **`Menu`** (`48×48px`) abrindo lista vertical plana com todas as **10 páginas temáticas** em ordem lógica.
- **Breadcrumb antes do `<main>`** (em todas as páginas internas, exceto Home e `404.html`): `Início › Tema Atual`.
- **Bloco de Continuidade no fim do `<main>` (*"Qual é o próximo passo?"*):** 2 botões claros guiando a jornada linear de quem lê página por página.
- **Rodapé Institucional Unificado:** 3 colunas listando todas as 10 páginas, data da última revisão (`2026.2 — Dezembro/2026`), nota de guia informativo independente e link para reportar correções.

### 2.3 Fluxos Intergeracionais Principais

```text
[Calouro(a) Recém-Aprovado(a)]
  index.html (5 Passos) ─► vida-academica.html (Matrícula, Sagres, 75% freq / 7,0 média)
                         ─► beneficios.html (Login Portal 365 + Comprovante Sagres + 4 selos)
                         ─► aulas-online.html (Salas UNEAD -> AVA matrícula/12345 + CLOn + Teams)

[Estudante Trabalhador / Retomando Estudos / Pessoa Idosa]
  index.html (Busca ou Menu direto) ─► campus-ii.html (Ônibus 5135/06 23h, All Card, Biblioteca, Deptos)
                                    ─► nais-inclusao.html (NAIs, TDAH/dislexia/PcD/temporário, EMAE/Dois Altos)
                                    ─► portais-e-contatos.html#glossario (Tradução de todas as siglas)

[Familiares / Estudante de Outro Município]
  assistencia-estudantil.html ─► Alerta "Sem RU e BAR extinta"
                              ─► Casas de Estudantes (<= 1,5 SM) + Complementar (R$ 700, SISBA)
                              ─► Mais Futuro (<= 1/2 SM + <= 3 SM, R$ 400 vs R$ 800, CadÚnico)
                              ─► Guia visual + Micro-calculadora de 2 campos (renda-helper.js)
                              ─► Auxílio Parental (R$ 400) + AFIRMATIVA (R$ 700 cotistas)
```

---

## 3. Especificação das 11 Páginas (Conteúdo, Baixa Densidade e Acessos Oficiais)

Regras globais de redação e layout para todas as páginas:
- **Linguagem Simples (Lei nº 15.263/2025):** frases curtas em ordem direta, parágrafos com no máximo 3–4 linhas, largura de leitura `<= 65ch`, alinhamento sempre à esquerda.
- **Siglas:** sempre por extenso na 1ª ocorrência da página + `<abbr title="...">` + mini-glossário `<details>` nas páginas com 4+ siglas.
- **Baixa densidade:** máximo de 3 cartões por linha no desktop (1 no celular), máximo de 3 blocos curtos por cartão, uso de `<details>` para documentação longa ou baremas, e componente único **`.official-access-card`** para links oficiais.

### 3.1 `index.html` — Início, Busca Rápida e Primeiros 5 Passos
- **Entrada acolhedora:** Título claro (`Guia do Calouro — UNEB Campus II (Alagoinhas)`), subtítulo explicando que o site traduz sistemas, direitos e rotinas do campus em linguagem simples + imagem principal `.webp` do Campus II/ilustração editorial (`<= 70 KB`).
- **Busca Rápida Client-Side:** Campo único com rótulo visível (`Pesquise por assunto, serviço ou sigla — ex.: Sagres, moradia, biblioteca, PPGMSB`).
- **6 Cartões de Entrada por Necessidade:** (1) Matrícula, Sagres e Grade; (2) Campus II, Cursos, Biblioteca e Ônibus; (3) Aulas Online (UNEAD, AVA, Teams); (4) Portal 365, Comprovante e Benefícios; (5) Moradia, Mais Futuro e Auxílios; (6) NUPE, Inclusão (NAIs) e Apoio Psicossocial.
- **Roteiro "Seus Primeiros 5 Passos na UNEB":**
  1. Conferir sua matrícula e acessar o **Sagres** (`Aa@1234567`);
  2. Emitir o **Comprovante de Matrícula** com assinatura eletrônica + ativar acesso ao **Portal 365** (`[matrícula]@uneb.br`) e conhecer as **Salas Virtuais (UNEAD/AVA)**;
  3. Fazer o quiz de cadastro na **Biblioteca Carlos Drummond de Andrade** e solicitar o cartão estudantil **All Card / KIM+** em Alagoinhas;
  4. Conferir prazos do **CadÚnico**, **Mais Futuro**, **Casa de Estudantes**, **Auxílio Parental** e **Programa AFIRMATIVA**;
  5. Conhecer o **Colegiado**, o **NUPE** e o **NAI** do seu departamento (**DCET II**, **DEDC II** ou **DLLARTES II**).
  *(Checkboxes opcionais com aviso visível: "Marcação apenas para sua organização neste aparelho — não envia dados para a UNEB").*
- **Faixa "Acesso Oficial Direto — Sistemas Mais Usados":** **Sagres (`portalacademico.uneb.br`)**, **Acesso UNEB (`acesso.uneb.br`)**, **Salas Virtuais UNEAD (`unead.uneb.br/salas-suporte-pedagogico/`)** e **Portal de Editais UNEB (`editais.uneb.br`)**.

### 3.2 `campus-ii.html` — O Campus II (Alagoinhas), os 3 Departamentos, Biblioteca e Ônibus
- **Sumário `"Nesta página"`:** *Onde fica e ônibus* | *DCET II* | *DEDC II* | *DLLARTES II* | *Biblioteca* | *Espaços do Campus*.
- **Endereço Unificado + Ônibus Municipais:**
  - **Local único dos 3 departamentos:** **Av. Governador Landulfo Alves, Rodovia BR-110, Km 03 (Km 342), Bairro Riacho do Mel — CEP 48005-880, Alagoinhas/BA**. Funcionamento geral: seg–sex `7h30–22h`, sáb `7h30–11h30`.
  - **Bloco Atenção:** explica que os 3 sites departamentais mostram grafias diferentes e alerta que o rodapé do site do **DLLARTES II** traz `"BR 101"` por erro de digitação (o correto é **BR-110**).
  - **Transporte Público:** linhas municipais **5135 – UNEB** e **06** (viagem noturna estendida até **23h**); **Cartão Estudantil All Card / app KIM+ (SMTT)** com **meia-passagem a R$ 2,30** (tarifa inteira R$ 4,60, ref. jan/2026) e **Tarifa Zero aos domingos e feriados**.
- **3 Blocos Departamentais Simétricos (gerados de `departamentos.json`):**
  - **DCET II** (*Ciências Exatas e da Terra II*): Ciências Biológicas (Lic., Mat./Diu., 8 sem.), Matemática (Lic., Mat./Diu., 8 sem.), Engenharia de Software (Bach., Diu., 8 sem., Res. CONSEPE 2.256/2024), Engenharia Ambiental e Sanitária (nos editais: *Eng. Sanitária e Ambiental*, Bach., Not., 10 sem.). Contatos de Direção, Coordenação Acadêmica, Protocolo, TI (`gabaraujo@uneb.br`) e Colegiados + Acesso Oficial Direto (`https://dcet.alagoinhas.uneb.br/`).
  - **DEDC II** (*Educação II*): Educação Física (Licenciatura e Bacharelado, Diu., 8 sem. — separação 16+16 no Vest. 2027), História (Lic., Noturno + nova turma Vespertino no Vest. 2027, 8 sem.), Pedagogia (Lic., Not., 8 sem. — **nota transparente:** colegiado e turmas ativos, sem abertura de novas vagas regulares em 2025–2027). Contatos reais (`dljunior@uneb.br`, Protocolo, Coordenação Acadêmica, Colegiados) + Acesso Oficial Direto (`https://dedc.alagoinhas.uneb.br/`).
  - **DLLARTES II** (*Linguística, Literatura e Artes II*): Letras Vernáculas / Língua Portuguesa e Literaturas (Lic., Vespertino nos editais, 8 sem.), Letras Língua Inglesa e Literaturas (Lic., Vespertino nos editais, 8 sem.), Letras Língua Francesa e Literaturas (Lic., Vespertino no SiSU 2026; ausente no Vest. 2027, 8 sem.), e **Licenciatura em Letras com Dupla Habilitação em Língua Chinesa, Portuguesa e Literaturas** (Integral, implantada em 2026 em parceria com Embaixada da China/Instituto Confúcio — ainda sem página individual no site do DLLARTES II). **Bloco Atenção:** alerta sobre `"Lorem ipsum"`, turno genérico `"Matutino"` e contato fictício nas páginas individuais de Letras do portal departamental, remetendo sempre ao edital vigente (`vestibular2027.uneb.br`) e à Secretaria (`ltoliveira@uneb.br`, `(75) 3422-1139`) + Acesso Oficial Direto (`https://www.dllartes2.uneb.br/`).
  - *Nota comum sobre bug de template:* alerta sobre o bug `"Duração do curso: 0 semestres"` visível nos sites do DCET II e DEDC II.
- **Biblioteca Carlos Drummond de Andrade (`BIB - ALAGOINHAS`):** Passo a passo (quiz online em `https://bibliotecacampus2.uneb.br/` → validação 2ª/3ª/5ª → ativação presencial com comprovante de matrícula + residência + foto → recadastramento semestral), limites (3 livros/7 dias graduação; 15 dias pós *stricto sensu*; 2 renovações), **aviso de bloqueio de matrícula no Sagres por atraso**, contatos reais (`manoelavieira@uneb.br` / `(75) 3163-3545` e `rcsbarreto@uneb.br` / `(75) 3422-1139`, alertando sobre texto herdado de Salvador no site da biblioteca e e-mail do Campus XVI no DLLARTES II) + Acessos Oficiais Diretos para **Pergamum Web (`https://pergamum.uneb.br/pergamumweb/`)**, **Minha Biblioteca (`https://dliportal.zbra.com.br/`)**, **SaberAberto (`https://www.saberaberto.uneb.br/`)** e **Biblioteca Acessível SISB (`https://www.biblioteca.uneb.br/pesquisa_acessibilidade`)**.

### 3.3 `vida-academica.html` — Matrícula, Sagres, Grade, Notas e SEI
- **Sumário `"Nesta página"`** + **Mini-glossário `<details>`** (*CPS, PROGRAD, Sagres, ACC, PPC, SEI*).
- **Matrícula Inicial (CPS / Vestibular / SiSU) vs. Matrícula WEB (Sagres):**
  - 1º semestre entra em **bloco fechado** (sem escolha de disciplinas e **proibido trancamento parcial/total no 1º semestre**, salvo exceção de saúde);
  - Do 2º semestre em diante: Matrícula WEB no **Sagres** (`https://www.portalacademico.uneb.br/` e `ProxyServer` mobile), piso obrigatório de **1/3 da carga horária semestral**, emissão de **Comprovante de Matrícula com assinatura eletrônica** e **Ajuste Residual**;
  - Aclaramento terminológico: ingressos/vestibulares são do **CPS (`https://www.vestibular.uneb.br/`)**, nunca `"SECE"`.
- **Regras de Aprovação e Frequência (`Res. CONSU nº 966/2013`):**
  - **75% de frequência mínima obrigatória** (abaixo disso reprova por falta mesmo com média 10);
  - **Média ≥ 7,0** para aprovação direta; quem fica abaixo faz **Verificação Final**, exigindo **média final ≥ 5,0**.
- **Guia Visual da Grade e Fluxograma (Diagrama `.webp` + Passo a Passo):** Obrigatórias vs. Optativas, Pré-requisito vs. Correquisito, choque de horário e equilíbrio de carga para quem trabalha.
- **Trancamento (`IN nº 02/2007`), ACC (`Res. CONSEPE 2.251 e 2.252/2024`) e Curricularização da Extensão (10%):** Diferencia claramente **ACC** (barema resumido em `<details>`) dos **10% obrigatórios de Extensão**; explica limite de 2 semestres de trancamento total e janela dos primeiros 25% do semestre para trancamento parcial.
- **Habilitação no SEI Bahia (Usuário Externo) + Calendário Acadêmico 2027 (`Res. CONSEPE nº 2.337/2026`):** Marcos de 2027.1 e 2027.2 lidos de `calendario-editais.json` + Acesso Oficial Direto para **Sagres**, **Portal SEI Bahia (`https://www.portalseibahia.saeb.ba.gov.br`)**, **PROGRAD (`https://prograd.uneb.br/`)** e **Calendário Acadêmico (`https://agenciadecomunicacao.uneb.br/tag/calendario-academico/`)**.

### 3.4 `aulas-online.html` — Ambientes Virtuais, Credenciais Corretas e Letramento Digital
- **Quadro Unificado de Credenciais (Fim da Confusão de Senhas):**
  - **Sagres / Portal 365 / Minha Biblioteca:** senha inicial `Aa@1234567` (1ª maiúscula + 2ª minúscula + `@` + 7 primeiros dígitos do CPF; nota de 6 dígitos em avisos antigos); usuário `[matrícula]` no Sagres/Biblioteca e **`[matrícula]@uneb.br`** no Portal 365 (`https://portal365.uneb.br/`). Gestão de senha via **`https://acesso.uneb.br/`**.
  - **AVA Moodle (`avate.uneb.br`):** usuário = **apenas `[número de matrícula]` (sem `@uneb.br`)**; senha inicial documentada no Campus II = **`12345`** (ou `123456` / `1234567`; e `1234` no AVA EaD UNEAD).
  - **CLOn (`extensaounead.uneb.br`):** cadastro próprio no portal de extensão online.
- **Alerta Crítico de Segurança no `avate.uneb.br`:** Bloco de destaque transparente orientando o acesso pelas **Salas de Suporte Pedagógico da UNEAD (`https://unead.uneb.br/salas-suporte-pedagogico/`)**, avisando sobre a injeção de texto spam observada na capa do `avate.uneb.br` em `12/2026` e indicando confirmar o link da disciplina com o Colegiado e reportar à GERINF (`sd@uneb.br`).
- **4 Blocos com Acesso Oficial Direto:**
  1. **Salas de Suporte Pedagógico UNEAD / UNEB Digital** (`https://unead.uneb.br/salas-suporte-pedagogico/` e `https://unead.uneb.br/`);
  2. **Microsoft Teams & Portal 365** (`https://portal365.uneb.br/`);
  3. **Cursos Livres Online — CLOn** (`https://extensaounead.uneb.br/` — certificados úteis para ACC);
  4. **Letramento Digital para Ingressantes e Tutoriais Discentes** (`https://unead.uneb.br/curso-de-letramento-digital-para-ingressantes-do-vestibular/` e `https://unead.uneb.br/tutoriais-discentes/`, sem nenhum embed de vídeo).

### 3.5 `nupe.html` — NUPE (Pesquisa, Extensão, Inovação e Certificados)
- **Trilha irmã no `<main>`:** `Você está em: NUPE (Pesquisa e Extensão) · Ver também: NAIs e Apoio Psicossocial`.
- **O que é o NUPE e como o calouro participa desde o 1º semestre:** Explicação clara (Res. CONSU 1.361/2019), Iniciação Científica (**PICIN, PIBIC, PIBITI, FAPESB**), Extensão (**PROIEX R$ 700 — 29 bolsas no Campus II**, PROAPEX, PROBRINQ, PROUATI), **Programa AFIRMATIVA** (`https://www.afirma.uneb.br/`), **Curricularização da Extensão (10%)** e conversão em **ACC**.
- **Os 3 NUPEs do Campus II com igualdade visual:**
  - **NUPE DCET II:** Coord. José Roberto (`jfontoura@uneb.br`), Sec. Sandra (`nupedcet2@uneb.br`), `(75) 3163-3516` → `https://dcet.alagoinhas.uneb.br/nucleo-de-pesquisa-e-extensao/`.
  - **NUPE DEDC II:** Coord. Rafael Estrela (`rlestrela@uneb.br`), Sec. Karla (`kreis@uneb.br`), `(75) 3422-1139` → `https://dedc.alagoinhas.uneb.br/nucleo-de-pesquisa-e-extensao/` (com nota de que a tabela de projetos no site contém uma linha-modelo vazia).
  - **NUPE DLLARTES II:** **Bloco Atenção obrigatório** alertando que a subpágina `/nucleo-de-pesquisa-e-extensao/` e `/grupos-de-pesquisa/` do DLLARTES II exibem dados fictícios não preenchidos — direcionar prioritariamente para **`https://www.dllartes2.uneb.br/estrutura/`** (`restrela@uneb.br`, `(75) 3422-1139`, secretaria `ltoliveira@uneb.br`).
- **Sistemas Oficiais de Pesquisa e Extensão (Acesso Oficial Direto):** **SonIC (`https://www.sonic.uneb.br/`)** (+ manual Wiki GERINF), **SISPROEX (`https://www.sisproex.uneb.br/` — emissão de certificados)**, **SGE (`https://sge.uneb.br/`)**, **SPGU (`https://spgu.uneb.br/`)**, **PPG (`https://ppg.uneb.br/`)** e **PROEX (`https://proex.uneb.br/`)**.

### 3.6 `nais-inclusao.html` — NAIs, SAIN, Apoio Psicossocial e Ouvidoria
- **Trilha irmã no `<main>`:** `Você está em: NAIs, Inclusão e Escuta · Ver também: NUPE (Pesquisa e Extensão)`.
- **SAIN e NAIs (`Res. CONSU nº 1.700/2025`):** Explicação clara do singular **NAI** (*Núcleo de Acessibilidade e Inclusão*) e da **SAIN** (*Secretaria de Acessibilidade e Inclusão*, `https://sain.uneb.br/`, `sain@uneb.br`) — **sem nenhuma citação à URL não verificada `mapas.uneb.br`**.
- **Quem tem direito (condições permanentes ou temporárias, ingresso por cota ou ampla concorrência):** PcD (física, visual, auditiva/surdez, intelectual, surdocegueira, múltipla), TEA/TGD, Altas Habilidades/Superdotação, **TDAH, dislexia, disortografia, discalculia e impedimentos temporários de saúde/tratamento hospitalar**.
- **Serviços e Oportunidades:** **PEI** (*Plano Educacional Individualizado*), **APEAL** (*Atenção Pedagógica Especializada*), materiais em Braille/fonte ampliada/tátil 3D, intérpretes de Libras, tecnologias assistivas e bolsa **Monitor(a) Apoiador(a) PROSAIN (`R$ 700/mês`, 20h/sem)** como apoio recebido e como oportunidade remunerada.
- **Contatos Reais dos NAIs no Campus II** (sem hotsites próprios — atendimento direto por e-mail departamental): **DCET II:** `naidcet2@uneb.br` · **DEDC II:** `naidedc2@uneb.br` · **DLLARTES II:** `listanaidllartes2@uneb.br` · **SAIN:** `sain@uneb.br` / `(71) 3117-2398` / `99614-1927`. Inclui orientação sobre a **extensão/app VLibras (`vlibras.gov.br`)** sem pesar o site.
- **Seção Dedicada — Apoio Psicossocial, Escuta e Ouvidoria:**
  - **EMAE / PRAES** (psicologia, psicopedagogia e serviço social para todos os campi): WhatsApp `(71) 99682-5771` · `emaepraes@uneb.br`;
  - **Projeto Dois Altos** (escuta emergencial online para campi do interior): WhatsApp `(71) 99600-2672` (seg 13h–17h; ter–sex 8h–12h e 13h–17h);
  - **CVV:** ligação gratuita 24h pelo **`188`**; *(nota transparente: o **SMOS** presencial atende em Salvador)*;
  - **Ouvidoria Especializada da UNEB (`https://ouvidoria.uneb.br/`)**, **Sistema TAG OGE-BA (`https://www.tag.ouvidoriageral.ba.gov.br/tag/NovaManif.dll/`)**, **BA.GOV.BR Ouvidoria (`https://www.ba.gov.br/ouvidoria/114/uneb`)** e **Ouvidoria da Mulher Unebiana** (WhatsApp `(71) 99627-9362`, com nota de que "UNEB Contra o Assédio" é canal para servidores).

### 3.7 `beneficios.html` — Identidade `@uneb.br`, Comprovante Sagres e 5 Subcategorias (4 Selos)
- **Aviso Inicial Obrigatório (`#email-uneb`):** Explica que `[matrícula]@uneb.br` + senha do Sagres dá acesso ao **Portal 365 (`https://portal365.uneb.br/`)** e à rede institucional (`https://acesso.uneb.br/`), **mas discentes não possuem caixa de entrada UnebMail habilitada por padrão**. Para quase todos os benefícios externos, a chave é o **PDF do Comprovante de Matrícula com assinatura eletrônica emitido no Sagres**. Suporte de TI central: **GERINF (`sd@uneb.br` / `(71) 3117-2216`)** e TI local do Campus II (**CSUneb** requer campus/VPN `https://acessovpn.uneb.br`).
- **4 Selos Verificados (Legenda fixa no topo, com classes semânticas, sem emojis isolados):**
  1. **Confirmado UNEB** (`Portal 365 A1` web/Teams/OneDrive 100 GB, `Periódicos CAPES via Rede CAFe`, `Minha Biblioteca`);
  2. **Elegível via conta/domínio acadêmico** (`Azure for Students US$ 100`, `Google Skills 200 créditos`, `Notion Education Plus` com caminho oficial via **GitHub Student Pack**);
  3. **Requer Comprovante de Matrícula (Sagres)** (`GitHub Student Pack`, `JetBrains Student Pack`, `Google AI Plus / Gemini 1 ano grátis` com alerta de prazo `31/12/2026` e cobrança `R$ 24,99/mês` após 12 meses, `Figma for Education`, `Autodesk Education`, `Spotify R$ 12,90`, `YouTube R$ 16,90`, `Apple Music R$ 12,90 + Apple TV` / `Apple Store Edu`, `DNE/CIE R$ 50 + frete` e `ID Jovem` gratuito via CadÚnico);
  4. **Não disponível / Restrito (Mito vs. Realidade)** (`Windows 10/11 Education` sem convênio público UNEB confirmado; `Office Desktop` fora da licença A1; `Canva Educação` restrito a K-12; `Miro Education` suspenso em nov/2026 — indicando FigJam; `Amazon Prime Student` inexistente no Brasil).
- **Filtro acessível por 5 Subcategorias + Selo:** (1) Identidade UNEB & Acesso Digital (`#email-uneb`), (2) Microsoft, Windows e Azure (`#microsoft-azure`), (3) Dev, Cloud e Tecnologia (`#dev-cloud`), (4) Design, Estudo e Pesquisa (`#design-estudo`), (5) Descontos Promocionais e Direitos (`#descontos-direitos`). Cada item exibe no máximo título, selo, resumo curto, botão direto oficial e `<details>` com o passo a passo.

### 3.8 `assistencia-estudantil.html` — PRAES, Residência, Renda, Mais Futuro, Parental e AFIRMATIVA
- **Faixa de Transparência no Topo (Padrão Atenção):**
  1. O **Campus II (Alagoinhas) NÃO possui Restaurante Universitário (RU)** (RUs existem apenas em Salvador) nem paga auxílio-alimentação ou auxílio-transporte mensal universal a discentes externos;
  2. A antiga **Bolsa Auxílio-Residência (BAR) foi extinta** e não existe "auxílio-aluguel" da PRAES para quem mora fora das Casas.
- **PRAES & SISBA:** Acesso Oficial Direto para **Portal PRAES (`https://praes.uneb.br/`)**, **SISBA (`https://www.sisba.uneb.br/login/index` — mesma senha do Sagres; nunca `"SISAE"`)** e **Editais UNEB (`https://editais.uneb.br/`)**.
- **Casas de Estudantes (Residência Universitária Campus II) & Bolsa Auxílio Complementar:**
  - Casa: graduação presencial, 1ª graduação, **renda per capita `<= 1,5 SM`** (`R$ 2.431,50` em 2026), prioridade para menor renda / sem parentes de 1º grau em Alagoinhas / `> 100 km` / zona rural sem transporte; poucas vagas ociosas semestrais (`corecampus2@uneb.br`), inclui **Alimenta UNEB** (cestas básicas) e veda permanência com criança na Casa.
  - **Bolsa Auxílio Complementar:** **R$ 700,00/mês** (até 12 parcelas, via **SISBA**), **exclusiva de moradores das Casas**, CadÚnico `<= 2 anos`, sem vínculo/MEI, inacumulável com Mais Futuro.
- **Programa Mais Futuro (`https://www.ba.gov.br/educacao/mais-futuro` e `https://maisfuturo2.educacao.ba.gov.br/acessoestudante`):**
  - Critérios: **renda per capita `<= 1/2 SM` (`R$ 810,50`)** + **renda familiar total `<= 3 SM` (`R$ 4.863,00`)** + **CadÚnico atualizado `<= 2 anos`**, 1ª graduação presencial, sem vínculo empregatício.
  - **Perfil Básico:** `<= 100 km`, **R$ 400,00/mês** (8 meses/ano). **Perfil Moradia:** `> 100 km` com mudança de domicílio (ou Anexo III + envio do novo endereço em até **30 dias**), **R$ 800,00/mês** (12 meses/ano — sem parcela extra de "Auxílio Mudança"). **Perfil Complementar** e **Estágio Mais Futuro (`R$ 667/mês`)**.
  - Alertas: cancela com `> 4` reprovações ou `> 4` trancamentos; saque até 90 dias; **conta bancária do Mais Futuro não pode receber bolsas PRAES**.
- **Guia Visual de Renda Per Capita (Diagrama `.webp` + Passo a Passo + Micro-Calculadora Opcional de 2 Campos `renda-helper.js`):**
  - Passo 1: somar rendas brutas da casa → Passo 2: dividir por moradores → Passo 3: comparar com `R$ 810,50` (0,5 SM) e `R$ 2.431,50` (1,5 SM) — referência SM 2026 `R$ 1.621,00` vinda do JSON.
- **Demais Auxílios & Matriz "O que pode acumular":**
  - **Auxílio Parental** (`R$ 400/mês`, `<= 1/2 SM per capita`, criança até 11a11m29d, **acumula com Mais Futuro**, +20 pts calouros — `https://praes.uneb.br/auxilio-parental/` + CadÚnico + Meu SUS Digital);
  - **Programa AFIRMATIVA / PROAF** (`https://www.afirma.uneb.br/`, **R$ 700/mês**, exclusivo cotistas desde o 1º sem., **acumula com Mais Futuro e PRAES**);
  - **Auxílio Emergencial** (`https://www.ba.gov.br/servico/uneb/solicitar-auxilio-emergencial-uneb` / SEI), **Inclusão Digital**, **Apoio a Viagens/Eventos**, **Bolsa Permanência** (apenas revalidação), **Monitoria de Ensino (`R$ 700`)**, **PIBID (`R$ 700`)** e **Partiu Estágio (`>= 50%` do curso, `R$ 607` + transporte, inacumulável com Mais Futuro)**.

### 3.9 `pos-graduacao.html` — Pós-Graduação no Campus II (6 Programas Verificados)
- **Explicação Simples:** Diferencia Graduação, Especialização (*Lato Sensu*), Mestrado Acadêmico e Doutorado (*Stricto Sensu*), com Acesso Oficial Direto ao **SSPPG (`https://www.ssppg.uneb.br/`)** (inscrições) e **Editais UNEB (`https://editais.uneb.br/`)**.
- **Destaque PPGMSB + Tabela Comparativa dos 6 Programas (alimentada por `pos-graduacao.json`):**
  1. **PPGMSB (DCET II):** *Modelagem e Simulação de Biossistemas* — **APENAS Mestrado Acadêmico** (`CAPES 3`, 24 meses, 50 créditos / 750h; **não possui Doutorado**; alerta contra erro `"750 credits"` na página em inglês) → `https://ppgmsb.uneb.br/` e `https://ppgmsb.uneb.br/selecao/selecaoPPGMSB.html`.
  2. **PPGBVeg (DCET II, consórcio II/VII/VIII):** *Biodiversidade Vegetal* — **APENAS Mestrado Acadêmico** (`CAPES 3`, ref. 24m, 24 créditos; **não possui Doutorado**) → `https://www.ppgbveg.uneb.br/`.
  3. **PPGEM (DCET II):** *Especialização em Educação Matemática* — ***Lato Sensu* (Especialização)** (16 meses, 450h, 30 créditos, 40 vagas) → **`https://www.ppgemalagoinhas.uneb.br/`** (URL exige `www.`).
  4. **PPGH (DEDC II):** *História* — **APENAS Mestrado Acadêmico** (`CAPES 3`, ref. 24m, 34 créditos; **não possui Doutorado**; desambiguação: **PPGH** fica no Campus II e **PPGHIS** no Campus V) → `https://www.poshistoria.uneb.br/`.
  5. **Pós-Crítica / PPGCC (DLLARTES II):** *Crítica Cultural* — **Mestrado E Doutorado Acadêmicos** (`CAPES 4`, Mestrado 30 cr/450h e Doutorado 49 cr/735h — **único programa com Doutorado sediado no Campus II**) → `https://www.poscritica.uneb.br/`.
  6. **PGMEALE (DLLARTES II):** *Especialização em Metodologia do Ensino-Aprendizagem de Línguas Estrangeiras* — ***Lato Sensu* (Especialização)** → `https://www.dllartes2.uneb.br/especializacao-em-metodologia-do-ensino-aprendizagem-de-linguas-estrangeiras/`.
- **Desambiguação:** Nota clara explicando que **PROFHISTÓRIA** e **PROFLETRAS** têm sede em outros campi (Salvador / Santo Antônio de Jesus), não em Alagoinhas, e ausência de programas de residência *lato sensu* no Campus II.

### 3.10 `portais-e-contatos.html` — Central de Portais, Contatos Campus II e Glossário
- **Diretório Filtrável de Portais Oficiais** (gerado de `portais-oficiais.json`, alimentado 100% por [`ideias/06-diretorio-links-oficiais.md`](../ideias/06-diretorio-links-oficiais.md)): agrupado em *Identidade e TI (GERINF/Acesso/Portal 365)*, *Vida Acadêmica e Biblioteca*, *Aulas Online (UNEAD/CLOn)*, *Campus II (Departamentos, NUPEs, NAIs e Pós)* e *Assistência, Saúde Mental e Ouvidoria*.
- **Glossário Alfabético Completo de Siglas (`#glossario`):** `ACC`, `AFIRMATIVA`, `APEAL`, `AVA`, `CadÚnico`, `CAPES/CAFe`, `CLOn`, `CONSEPE`, `CONSU`, `CPS`, `CSUneb`, `DCET II`, `DEDC II`, `DLLARTES II`, `DNE/CIE`, `EMAE`, `GERINF`, `ID Jovem`, `NAI / NAIs`, `NUPE`, `PEI`, `PGMEALE`, `PIBID`, `Pós-Crítica (PPGCC)`, `PPG`, `PPGBVeg`, `PPGEM`, `PPGH`, `PPGMSB`, `PRAES`, `PROAF`, `PROEX`, `PROGRAD`, `PROIEX`, `PROSAIN`, `PRONAI`, `Sagres`, `SAIN`, `SEI Bahia`, `SGE`, `SISB`, `SISBA`, `SISPROEX`, `SMTT`, `SonIC`, `SPGU`, `SSPPG`, `UDO`, `UNEAD`, `UNEB`.
- **Transparência e Correções:** Nota de iniciativa independente sem vínculo administrativo oficial, data da última revisão e link para reportar ajustes via GitHub Issues.

### 3.11 `404.html` — Página de Erro Resiliente
- Inclui cabeçalho/rodapé sincronizados para navegação em raiz, **CSS crítico inline no `<head>`** para nunca ficar sem estilo caso acessada de URL com subpastas (ex.: `/guia-calouro/pasta/errada`), título claro (*"Página não encontrada"*), script leve de normalização de link de volta ao `index.html` e atalhos diretos para Início, Campus II e Portais Oficiais.

---

## 4. Sistema Visual Editorial, Design Tokens & Acessibilidade

### 4.1 Identidade Visual "Caderno Universitário Baiano" e Vetos

Estética editorial clara, acolhedora e sem ofuscamento, inspirada em cadernos universitários baianos. **Ficam proibidos:** dashboards SaaS, gradientes neon, modo escuro padrão obrigatório, *glassmorphism*, paredes de cartões aninhados (*bento grids*), carrosséis automáticos, pop-ups, links `"clique aqui"`, emojis isolados sem texto e qualquer vídeo.

### 4.2 Design Tokens CSS Definitivos (`tokens.css` & `themes.css`)

Cascata declarada na primeira linha de entrada CSS:
```css
@layer reset, tokens, base, layout, components, utilities, themes;
```

Todos os pares abaixo atingem **WCAG AAA (`>= 7,0:1`)** em texto e **`>= 3,0:1`** em bordas de interface:

| Token | Valor Tema Claro | Contraste Verificado | Valor `[data-contrast="high"]` | Contraste HC |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#FAF7F2` | Base (Papel Marfim) | `#0B0D10` | Base |
| `--color-bg-surface` | `#F2ECE1` | Base secundária | `#14181F` | Superfície |
| `--color-bg-card` | `#FFFFFF` | Base cartão | `#0B0D10` | Cartão (`+2px #FFF`) |
| `--color-border-subtle` | `#D8CFC2` | Divisória sutil | `#FFFFFF` | `19,46:1` |
| `--color-border-strong` | `#6F6A62` | **5,02:1** sobre `#FAF7F2` | `#FFFFFF` | `19,46:1` |
| `--color-ink-primary` | `#1A1E24` | **15,66:1** (`#FAF7F2`) / **16,73:1** (`#FFF`) | `#FFFFFF` | **19,46:1** |
| `--color-ink-muted` | `#464E58` | **7,89:1** (`#FAF7F2`) / **7,17:1** (`#F2ECE1`) | `#E5E7EB` | **16,0:1+** |
| `--color-link` | `#123C69` | **10,47:1** (`#FAF7F2`) | `#FFE600` | **15,35:1** |
| `--color-btn-primary-bg` / `-fg` | `#123C69` / `#FFFFFF` | **11,19:1** | `#FFE600` / `#0B0D10` | **15,35:1** |
| `--color-btn-secondary-bg` / `-fg` | `#8B3013` / `#FFFFFF` | **8,30:1** | `#0B0D10` / `#FFFFFF` *(borda `2px #FFF`)* | **19,46:1** |
| `--color-accent-terracotta` | `#8B3013` | **7,77:1** (`#FAF7F2`) / **7,06:1** (`#F2ECE1`) | `#FFE600` | **15,35:1** |
| `--color-focus-ring` | `#8B3013` | `outline: 3px solid` + `3px offset` | `#FFE600` | **15,35:1** |
| `--color-badge-official-bg` / `-fg` | `#EAF5EE` / `#145334` | **8,11:1** | `#14181F` / `#FFFFFF` *(borda `2px #FFF`)* | **17,79:1** |
| `--color-badge-eligible-bg` / `-fg` | `#EBF3FC` / `#154375` | **8,97:1** | `#14181F` / `#FFE600` *(borda `2px #FFE600`)* | **14,04:1** |
| `--color-badge-comprovante-bg` / `-fg` | `#FFF4DB` / `#6E4200` | **7,87:1** | `#14181F` / `#FFFFFF` *(borda `2px #FFF`)* | **17,79:1** |
| `--color-badge-restrito-bg` / `-fg` | `#FDF0F0` / `#7E1E1E` | **9,04:1** | `#14181F` / `#FFE600` *(borda `2px #FFE600`)* | **14,04:1** |

- Inclui suporte automático a `@media (prefers-contrast: more)` e `@media (forced-colors: active)` dentro da camada `@layer themes`.

### 4.3 Tipografia, Controles de Acessibilidade e Prevenção de Flash

- **Fontes Auto-Hospedadas (3 arquivos `.woff2` subset PT-BR `<= 65 KB`):**
  - `Atkinson Hyperlegible` (`400` e `700`) para corpo e UI (`font-display: swap`).
  - `Source Serif 4` (`700`) para títulos editoriais `h1` e `h2`.
- **Escala Base & Alvos:** Base `18px` (`1.125rem`), `line-height: 1.65`, medida `<= 65ch`, mínimo `16px` em legendas/etiquetas; alvos táteis **`>= 48×48px`** com `12px` de espaçamento.
- **Controles de Escala Padronizados (`A−` / `Padrão` / `A+`):** Alternam `--font-scale` entre `0.89` (~16px), `1.0` (18px) e `1.22` (~22px), respeitando zoom do navegador até 200%–400%.
- **Micro-script Anti-Flash no `<head>` (`< 500 bytes`):** Executado síncrono antes do primeiro render para aplicar `data-contrast` e `data-font-scale` salvos em `localStorage`, dentro de `try/catch` (protegido contra bloqueio de cookies/storage privado):

```html
<script>
try {
  var r = document.documentElement;
  var c = localStorage.getItem('guia-contrast');
  var s = localStorage.getItem('guia-font-scale');
  if (c === 'high') r.dataset.contrast = 'high';
  if (s === 'sm' || s === 'lg') r.dataset.fontScale = s;
} catch (e) {}
</script>
```

---

## 5. Arquitetura Técnica em HTML5, CSS3 e JS Puro

### 5.1 Árvore Definitiva de Pastas e Arquivos (Pós-Fase 4/5)

```text
guia-calouro/
├── .github/workflows/
│   ├── ci-quality.yml               # Sync check, WebP-only, zero vídeo, budget, a11y e links HTML
│   ├── check-links.yml              # Lychee mensal/semestral tolerante a 403/429 (MR-03)
│   └── deploy-pages.yml             # Publicação estática no GitHub Pages
├── .lycheeignore                    # Exceções WAF documentadas (MR-03)
├── .agents/                         # Skills/regras locais aprovadas (Fase 3)
├── ideias/                          # Pesquisas 00 a 06 (Fase 1)
├── arquitetura/                     # Documentos 00 a 03 (Fase 1)
├── partials/
│   ├── header.html                  # Cabeçalho único (faixa utilitária + nav plana 8 links)
│   └── footer.html                  # Rodapé único (10 páginas + data revisão + transparência)
├── scripts/
│   ├── build-static.mjs             # SSOT: injeta parciais + dados JSON nos 11 HTMLs e gera busca-indice.js
│   └── validate-assets.mjs          # Auditoria: WebP-only, zero <video>, budgets, linguagem simples e sem marcadores inacabados
├── index.html                       # (1) Início
├── campus-ii.html                   # (2) Campus II, 3 Departamentos, Biblioteca e Ônibus
├── vida-academica.html              # (3) Vida Acadêmica, Sagres, Grade, Notas e SEI
├── aulas-online.html                # (4) Salas UNEAD, AVA, CLOn e Teams
├── nupe.html                        # (5) NUPE por Departamento, SonIC, SISPROEX e SGE
├── nais-inclusao.html               # (6) NAIs, SAIN, EMAE, Projeto Dois Altos e Ouvidoria
├── beneficios.html                  # (7) @uneb.br, Comprovante Sagres e 5 Subcategorias
├── assistencia-estudantil.html      # (8) PRAES, Residência, Renda, Mais Futuro, Parental e AFIRMATIVA
├── pos-graduacao.html               # (9) Pós-Graduação Campus II (6 Programas)
├── portais-e-contatos.html          # (10) Central de Portais, Contatos e Glossário
├── 404.html                         # (11) Erro 404 resiliente a subcaminhos
├── robots.txt
├── sitemap.xml
└── assets/
    ├── css/
    │   ├── tokens.css               # @layer declaração + tokens claros AAA
    │   ├── base.css                 # @layer reset, base (tipografia >=18px, skip-link, abbr)
    │   ├── layout.css               # @layer layout (header plano, menu mobile, grid, footer)
    │   ├── components.css           # @layer components (Acesso Direto, 4 selos, warning text, details)
    │   └── themes.css               # @layer themes ([data-contrast="high"], prefers-contrast, forced-colors)
    ├── js/
    │   ├── accessibility.js         # Eventos A−/Padrão/A+ e Alto Contraste + persistência
    │   ├── navigation.js            # Menu mobile (Esc, foco, aria-expanded) e checklist opcional Home
    │   ├── filters.js               # Filtros em benefícios, departamentos, pós e portais (DOM hidden + aria-live)
    │   ├── search.js                # Busca normalizada sem acentos lendo assets/data/busca-indice.js
    │   └── renda-helper.js          # Micro-calculadora didática de 2 campos (100% client-side)
    ├── data/
    │   ├── calendario-editais.json  # Semestre, datas 2027, editais vigentes
    │   ├── departamentos.json       # DCET II, DEDC II, DLLARTES II (cursos, colegiados, NUPEs, NAIs, Biblioteca)
    │   ├── beneficios.json          # 5 subcategorias + 4 selos verificados + itens
    │   ├── pos-graduacao.json       # 6 programas Campus II + desambiguação
    │   ├── assistencia-estudantil.json # SM vigente, Residência, Mais Futuro, Parental, AFIRMATIVA e acúmulo
    │   ├── portais-oficiais.json    # Diretório mestre normalizado de 06 + glossário completo
    │   └── busca-indice.js          # Gerado pelo build-static.mjs a partir dos JSONs e HTMLs
    ├── fonts/
    │   ├── atkinson-hyperlegible-400.woff2
    │   ├── atkinson-hyperlegible-700.woff2
    │   └── source-serif-4-700.woff2
    └── img/                         # 100% arquivos .webp (campus/, diagramas/, ilustracoes/)
```

### 5.2 Modelo SSOT Real: JSON → HTML Estático + Busca Única (`file://` e HTTPS)

Para evitar qualquer divergência entre dados JSON e HTML estático e eliminar `fetch()` de dados em runtime:
1. Todos os dados voláteis (datas, valores de bolsas, listas de cursos, os 6 programas de pós, itens de benefícios, contatos dos 3 departamentos e links oficiais) são editados **exclusivamente em `assets/data/*.json`**, com proveniência padronizada em todos os arquivos:
   ```json
   {
     "reference_period": "2026.2 / 2027.1",
     "verified_at": "2026-12-17",
     "source_url": "https://...",
     "source_title": "Órgão ou Edital Oficial"
   }
   ```
2. Antes do commit, `node scripts/build-static.mjs` (Node 22 puro, zero dependências externas):
   - Injeta `partials/header.html` e `partials/footer.html` nos **11 arquivos HTML** (marcando `aria-current="page"` automaticamente e omitindo `aria-current` na `404.html`);
   - Renderiza os blocos marcados (`<!-- @data:nome-do-bloco — GERADO DE assets/data/arquivo.json, NÃO EDITAR AQUI -->`) diretamente em HTML semântico nos arquivos finais;
   - Gera `assets/data/busca-indice.js` (expondo `window.GUIA_SEARCH_INDEX = [...]`) para que a busca funcione instantaneamente tanto no GitHub Pages quanto via `file://` no navegador, sem precisar de servidor nem de `fetch()`.
3. Em CI (`ci-quality.yml`), `node scripts/build-static.mjs --check` falha o build caso qualquer HTML esteja desatualizado em relação a `partials/` ou `assets/data/*.json`.

---

## 6. Política de Mídia 100% WebP e Orçamento de Performance Fechado

### 6.1 Regras de Mídia e Conversão

- **Zero vídeos:** Proibição absoluta de `<video>`, `<source>` e `<iframe>` de streaming (YouTube/Vimeo).
- **100% `.webp` em `assets/img/`:** Todas as fotos, mapas e diagramas educacionais (como fluxograma acadêmico e cálculo visual de renda) são convertidos com `cwebp` (`-q 78 -m 6` para fotos; `-lossless -z 9` ou `-near_lossless 60` para diagramas com texto) ou Python Pillow (`13.0.0`, já presente na VM).
- **Atributos obrigatórios:** `width` e `height` explícitos (`CLS <= 0,01`), `srcset`/`sizes` (`480w`, `800w`, `1200w`), `loading="lazy" decoding="async"` abaixo da dobra, `fetchpriority="high"` apenas na imagem principal da Home e `alt` descritivo (ou `alt=""` se decorativa).
- **Micro-ícones UI (`<= 24px`):** Podem usar `<svg aria-hidden="true" focusable="false">` inline com `currentColor` (sujeito à confirmação do Gabriel no Gate 1), nunca armazenados em `assets/img/`.

### 6.2 Orçamento de Performance Matematicamente Coerente (`<= 265 KB`)

Ajustado conforme `AO-12` para garantir compatibilidade real com conexões 3G/4G no interior da Bahia:

| Recurso na 1ª Carga Fria | Teto Máximo por Página | Observação |
| :--- | :---: | :--- |
| HTML da página | `<= 25 KB` | Reforça páginas enxutas e separadas |
| CSS total (`tokens + base + layout + components + themes`) | `<= 25 KB` | Cacheado após a 1ª visita (`~7 KB` gzip) |
| JavaScript total por página | `<= 20 KB` | Apenas módulos necessários na página |
| Fontes `.woff2` (3 arquivos subset PT-BR) | `<= 65 KB` | Cacheado após a 1ª visita |
| Imagens `.webp` por página | `<= 130 KB` | Hero `<= 70 KB`; diagrama interno `<= 50 KB` |
| **Soma Máxima Absoluta (1ª Carga Fria)** | **`<= 265 KB`** | **Meta ideal de operação: `<= 200 KB`** |
| **Métricas Alvo (Lighthouse / CWV)** | **LCP <= 1,8s · CLS <= 0,01 · INP <= 100ms** | **Perf >= 95 · A11y = 100 · BP = 100 · SEO = 100** |

---

## 7. Hospedagem Gratuita, Automação Leve e Rotina Semestral

### 7.1 Publicação no GitHub Pages

- **Hospedagem:** **GitHub Pages** via `actions/deploy-pages@v4` a partir de `main`, com HTTPS forçado e custo zero.
- **Portabilidade total:** Sem caminhos absolutos iniciados em `/` para assets/links internos; todas as referências relativas (`assets/css/...`, `campus-ii.html`) funcionam tanto em `https://gabrieljacob512.github.io/guia-calouro/` quanto em domínio customizado ou pasta local.

### 7.2 Automação no GitHub Actions

1. **`ci-quality.yml` (em todo PR e push):**
   - `node scripts/build-static.mjs --check` (valida sincronização SSOT nos **11 HTMLs**);
   - `node scripts/validate-assets.mjs` (bloqueia `<video>`, `iframe` de streaming, arquivos não-`.webp` em `assets/img/`, imagens sem `width`/`height`/`alt`, links `"clique aqui"`/`"saiba mais"`, `target="_blank"` sem `rel="noopener noreferrer"`, múltiplos `<h1>`, erros de schema JSON, orçamento acima de `265 KB` e marcadores inacabados).
2. **`check-links.yml` (mensal e antes de cada semestre via `workflow_dispatch`):**
   - Executa `lycheeverse/lychee-action@v2` em HTMLs e `portais-oficiais.json`, ignorando falsos positivos WAF (`403`/`429`) listados em `.lycheeignore` e gerando sumário para conferência humana.

### 7.3 Rotina Semestral de Atualização (Início de `.1` e `.2`)

1. Conferir os 6 arquivos em `assets/data/` contra os portais listados em `06-diretorio-links-oficiais.md`:
   - `calendario-editais.json` (datas Matrícula WEB, Semana de Integração, trancamento);
   - `assistencia-estudantil.json` (Salário Mínimo do ano, editais PRAES Casas/Complementar/Parental, Edital SEC Mais Futuro, AFIRMATIVA, tarifa SMTT);
   - `pos-graduacao.json` (editais PPGMSB, PPGBVeg, PPGEM, PPGH, Pós-Crítica, PGMEALE);
   - `departamentos.json` (eventuais novas coordenações, cursos, correção de páginas do DLLARTES II ou saída do aviso do `avate.uneb.br` quando a GERINF sanar o incidente);
   - `beneficios.json` (revalidação de ofertas como Google AI Plus pós-2026 e convênios UNEB/GERINF);
   - `portais-oficiais.json` (novas URLs e glossário).
2. Atualizar `reference_period` e `verified_at` nos JSONs editados.
3. Rodar `node scripts/build-static.mjs` e `node scripts/validate-assets.mjs`.
4. Verificar localmente e abrir PR/push para publicação automática no GitHub Pages.

---

## 8. Checklist de Prontidão para o Gate 1 (Aprovação do Gabriel → Fases 2 a 5)

### 8.1 Itens Validados nesta Consolidação
- [x] `AO-01` a `AO-12` integralmente resolvidos e rastreados na Matriz da Parte I.
- [x] `MR-01` a `MR-08` incorporados ao desenho técnico, visual e de automação.
- [x] `ideias/01` a `ideias/06` cruzados, incluindo alertas críticos de segurança (`avate.uneb.br`), bugs nos sites dos 3 departamentos/biblioteca, desambiguação `PPGEM` (*Lato Sensu*), subdomínios `www.` sensíveis e normalização HTTPS.
- [x] Zero termos errados (`SGTI`, `SISAE`, `SECE`, `BAR` ativa, `UnebMail` discente padrão, `RU no Campus II`, `"Residências"`, `mapas.uneb.br`).
- [x] Paleta clara WCAG AAA (`#FAF7F2` / `#1A1E24` / `#123C69` / `#8B3013`) e Modo Alto Contraste corrigido (`>= 14:1`), além de orçamento fechado `<= 265 KB`.

### 8.2 Decisões Pontuais para Confirmação do Gabriel no Gate 1
1. **Micro-ícones de UI em `<svg>` inline (`<= 24px`):** Confirmar se está aprovado o uso pontual de `<svg aria-hidden="true">` inline apenas para pequenos ícones de interface (seta externa, lupa, marcador de selo), mantendo **100% de `.webp`** para todas as fotos, diagramas e ilustrações em `assets/img/` — ou se prefere substituí-los por caracteres Unicode + CSS puro.
2. **Micro-calculadora educativa de Renda Per Capita (`renda-helper.js`):** Confirmar se deseja manter na página de Assistência Estudantil a calculadora offline de 2 campos (abaixo da explicação visual estática e com aviso legal claro) ou apenas o guia visual em `.webp` + exemplo numérico estático.
3. **Estrutura proposta para a Fase 3 (`.agents/`):** Aprovar a criação enxuta de `AGENTS.md` + 3 skills sob demanda (`editorial-a11y-css`, `webp-media-pipeline`, `uneb-source-curator`) conforme proposto em [`ideias/05-skills-plugins-e-boas-praticas.md`](../ideias/05-skills-plugins-e-boas-praticas.md).
