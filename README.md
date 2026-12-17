# Guia do Calouro — UNEB Campus II (Alagoinhas)

> Portal informativo, acessível e independente para orientar ingressantes da **Universidade do Estado da Bahia (UNEB) — Campus II (Alagoinhas)** sobre vida acadêmica, grade curricular, aulas online, departamentos, pesquisa e extensão (NUPE), acessibilidade (NAIs/SAIN), assistência estudantil, moradia e benefícios vinculados ao vínculo discente.

- **Branch ativa:** `feat-gabriel-jacob`
- **Status na Pipeline:** **Fase 1 concluída** (Pesquisa verificada + Diretório de links + Arquitetura inicial + Auditoria do Revisor + Arquitetura consolidada) — aguardando revisão e aprovação humana antes do `git push` e do início do código.
- **Stack planejada para o site:** **HTML5, CSS3 e JavaScript puro** (sem frameworks), **100% imagens WebP**, **zero vídeos** e design editorial acessível para todas as idades.

---

## Estrutura Atual do Repositório

### Pasta [`ideias/`](./ideias/) — Pesquisa Verificada e Curadoria de Conteúdo
| Arquivo | Conteúdo |
| :--- | :--- |
| [00-visao-geral-e-escopo.md](./ideias/00-visao-geral-e-escopo.md) | Visão geral, premissas confirmadas (3 departamentos, aulas online, WebP, zero vídeos) e índice |
| [01-beneficios-email-institucional.md](./ideias/01-beneficios-email-institucional.md) | GERINF, login `[matrícula]@uneb.br` vs. comprovante Sagres, Microsoft 365/Windows/Azure, Dev, Design e Descontos |
| [02-campus-ii-estrutura-academica.md](./ideias/02-campus-ii-estrutura-academica.md) | Campus II, DCET II / DEDC II / DLLARTES II, grade curricular, Sagres, Pós-Graduação (PPGMSB e mais 5 programas) e Aulas Online |
| [03-nupe-nais-e-apoio-institucional.md](./ideias/03-nupe-nais-e-apoio-institucional.md) | NUPE (pesquisa/extensão), NAIs/SAIN (acessibilidade e inclusão), Biblioteca, Protocolo, Ouvidoria e EMAE |
| [04-assistencia-estudantil-moradia-e-auxilios.md](./ideias/04-assistencia-estudantil-moradia-e-auxilios.md) | PRAES/SISBA, Casa de Estudantes, Bolsa Auxílio Complementar, Mais Futuro, Parental, AFIRMATIVA e transporte local |
| [05-skills-plugins-e-boas-praticas.md](./ideias/05-skills-plugins-e-boas-praticas.md) | Skills recomendadas (`.agents/`), práticas editoriais não-genéricas, WCAG 2.2/eMAG e pipeline WebP |
| [06-diretorio-links-oficiais.md](./ideias/06-diretorio-links-oficiais.md) | 233 URLs únicas verificadas, organizadas por seção do site, com alertas editoriais críticos |

### Pasta [`arquitetura/`](./arquitetura/) — Pipeline, Design e Revisão Independente
| Arquivo | Conteúdo |
| :--- | :--- |
| [00-pipeline.md](./arquitetura/00-pipeline.md) | Pipeline completa em 7 fases com gates de aprovação |
| [01-arquitetura-site.md](./arquitetura/01-arquitetura-site.md) | Proposta inicial do Arquiteto (sitemap, estética editorial, HTML/CSS/JS puro e pontos em aberto) |
| [02-revisao-arquitetura.md](./arquitetura/02-revisao-arquitetura.md) | Auditoria independente do Revisor com 12 ajustes obrigatórios (`AO-01` a `AO-12`) e melhorias |
| [03-arquitetura-consolidada.md](./arquitetura/03-arquitetura-consolidada.md) | **Arquitetura definitiva consolidada** pós-revisão e pós-curadoria de links, pronta para implementação após aprovação |

---

## Como Organizar no Seu Computador (`projetos pessoais/guia/guia-calouro`)

> Execute estes comandos após a aprovação e o `git push` da branch `feat-gabriel-jacob`.

### Linux / macOS (Bash / Zsh)
```bash
mkdir -p "projetos pessoais/guia"
cd "projetos pessoais/guia"
git clone -b feat-gabriel-jacob https://github.com/Gabrieljacob512/guia-calouro.git guia-calouro
cd guia-calouro
git status
```

### Windows (PowerShell)
```powershell
New-Item -ItemType Directory -Force -Path "projetos pessoais\guia" | Out-Null
Set-Location "projetos pessoais\guia"
git clone -b feat-gabriel-jacob https://github.com/Gabrieljacob512/guia-calouro.git guia-calouro
Set-Location "guia-calouro"
git status
```

---

## Próximos Passos (Gate 1)
1. Revisar os documentos em [`ideias/`](./ideias/) e [`arquitetura/03-arquitetura-consolidada.md`](./arquitetura/03-arquitetura-consolidada.md).
2. Aprovar as decisões finais (como uso de micro-ícones SVG inline vs. Unicode/CSS, micro-calculadora de renda e criação das skills/regras em `.agents/`).
3. Autorizar o `git push` na branch `feat-gabriel-jacob` e o início das Fases 3 a 5.