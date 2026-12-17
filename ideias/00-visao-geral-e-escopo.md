# Visão Geral e Escopo — Guia do Calouro UNEB (Campus II — Alagoinhas)

> **Projeto:** Guia do Calouro — Universidade do Estado da Bahia (UNEB), Campus II (Alagoinhas/BA)  
> **Branch ativa:** `feat-gabriel-jacob`  
> **Fase atual:** Fase 1 — Pesquisa Verificada, Arquitetura e Revisão (antes de iniciar o código)  
> **Data de referência:** Dezembro de 2026

---

## 1. Objetivo do Projeto

Construir um portal web informativo, direto e acolhedor para guiar quem está ingressando (ou recém-chegado) na **Universidade do Estado da Bahia (UNEB) — Campus II, em Alagoinhas**. O guia concentra, em linguagem acessível e sem jargões obscuros, tudo o que o estudante tem direito, como funciona a vida acadêmica no campus e onde acessar rapidamente os sistemas e portais oficiais da universidade.

---

## 2. Público-Alvo e Diretriz de Experiência

- **Público intergeracional ("dos mais novos até os mais velhos")**: o site deve ser igualmente fácil para um calouro jovem vindo direto do ensino médio, um estudante trabalhador que retorna aos estudos, pessoas mais velhas em sua primeira ou segunda graduação e familiares que acompanham a matrícula ou assistência estudantil.
- **Conteúdo separado e pouco denso**: cada grande assunto deve viver em uma área/página própria e bem delimitada (ex.: uma área exclusiva para o NUPE, uma para os NAIs, uma para Benefícios com subcategorias separadas, uma para Campus II por departamento, uma para Aulas Online, etc.).
- **Direcionamento oficial imediato**: sempre que o tema existir em um sistema ou site oficial da UNEB (portal do NUPE, aulas online / AVA / UNEAD / Teams, Sagres, PRAES, SGTI), a seção deve trazer botão/link direto e contextualizado para o destino exato.
- **Design autoral e não-genérico**: interface editorial limpa, acolhedora e distinta — evitando estética genérica de dashboards ou templates padronizados.

---

## 3. Escopo Temático e Premissas Técnicas Obrigatórias

### 3.1 Decisões de Escopo Confirmadas
1. **Cobertura igualitária dos 3 departamentos do Campus II (Alagoinhas)**:
   - **DCET II** — Departamento de Ciências Exatas e da Terra II
   - **DEDC II** — Departamento de Educação II
   - **DLLARTES II** — Departamento de Linguística, Literatura e Artes II
   - Navegação separada e tratamento equilibrado para todos os cursos, departamentos, NUPEs, NAIs e pós-graduações do campus.
2. **Aulas Online da UNEB**: mapeamento completo e direcionamento exato para todos os ambientes oficiais de ensino virtual e suporte digital (Portal UNEAD, AVA Moodle / UNEB Digital, Cursos Livres Online, Microsoft Teams com e-mail institucional, Letramento Digital).
3. **Benefícios com o e-mail institucional da UNEB** (dividido em subcategorias claras):
   - Como ativar e usar o e-mail institucional;
   - Subcategoria Microsoft, Windows e Azure (separando rigorosamente o que é convênio oficial confirmado pela UNEB/SGTI vs. elegibilidade via verificação acadêmica do domínio `@uneb.br`);
   - Subcategoria Desenvolvimento, Cloud e Tecnologia;
   - Subcategoria Design, Produtividade e Pesquisa;
   - Subcategoria Descontos Promocionais e Direitos Estudantis.
4. **Vida Acadêmica e Grade Curricular**: matrícula de calouro vs. matrícula web semestral (Sagres), como ler fluxograma, montar a grade, pré-requisitos, obrigatórias vs. optativas, ACC, colegiado, trancamento e calendário.
5. **Pós-Graduação no Campus II**: explicação detalhada do **PPGMSB** (Modelagem e Simulação de Biossistemas — mestrado no DCET II, esclarecendo a ausência de doutorado no programa) e mapeamento completo dos demais programas *stricto sensu* e *lato sensu* nos 3 departamentos.
6. **NUPE e NAIs (SAIN)**: o que são, para que servem, como o calouro participa ou solicita apoio, contatos exatos no Campus II e links diretos.
7. **Assistência Estudantil, Residência e Incentivos**: PRAES, dormitório/Residência Universitária do Campus II (e Bolsa Auxílio Residência), Programa **Mais Futuro** (perfis, faixas de renda máxima per capita, distância exigida, valores e manutenção) e demais auxílios/incentivos.

### 3.2 Premissas Técnicas Obrigatórias
- **Stack:** **HTML5, CSS3 e JavaScript puro** (sem frameworks como React, Vue, Next.js ou Tailwind).
- **Mídia:** **apenas imagens em formato WebP** (otimizadas e leves). **Zero vídeos** embutidos no site.
- **Rigor Factual:** nenhuma URL, valor de bolsa, critério de renda ou benefício pode ser inventado. Toda informação depende de verificação em fontes oficiais (`.uneb.br`, `.ba.gov.br`, portais Microsoft/programas estudantis) com indicação de edital/data de referência quando aplicável.

---

## 4. Índice da Pasta `ideias/`

| Arquivo | Tema e Responsabilidade |
| :--- | :--- |
| `00-visao-geral-e-escopo.md` | Visão geral, premissas confirmadas e índice da pesquisa |
| `01-beneficios-email-institucional.md` | E-mail UNEB, Windows/Azure/Microsoft 365, dev, design e descontos estudantis |
| `02-campus-ii-estrutura-academica.md` | Campus II, DCET II / DEDC II / DLLARTES II, grade curricular, PPGMSB/Pós e Aulas Online |
| `03-nupe-nais-e-apoio-institucional.md` | NUPE, NAIs/SAIN e núcleos de acolhimento e suporte do Campus II |
| `04-assistencia-estudantil-moradia-e-auxilios.md` | PRAES, Residência Universitária, Mais Futuro, faixas de renda e auxílios |
| `05-skills-plugins-e-boas-praticas.md` | Skills recomendadas, práticas editoriais não-genéricas, acessibilidade e pipeline WebP |
| `06-diretorio-links-oficiais.md` | Diretório curado e verificado de URLs oficiais por seção do site |

---

## 5. Relação com a Pasta `arquitetura/`

Os insumos consolidados em `ideias/` alimentam diretamente os documentos da pasta [`../arquitetura/`](../arquitetura/00-pipeline.md), onde são definidos a pipeline ponta a ponta, a arquitetura do site em HTML/CSS/JS puro, a revisão crítica independente e a arquitetura consolidada para aprovação antes de qualquer linha de código do site ser escrita.
