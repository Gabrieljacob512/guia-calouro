---
name: uneb-source-curator
description: Curadoria factual e atualização semestral de dados institucionais da UNEB Campus II (Alagoinhas) em assets/data/*.json com hierarquia de fontes e prevenção de termos errados.
---

# Skill: Curador de Fontes Oficiais UNEB Campus II

Use esta skill antes de editar dados em `assets/data/*.json`, links em `portais-oficiais.json` ou conteúdos institucionais das 11 páginas.

## 1. Hierarquia de Fontes
1. **Normas e Diário Oficial:** Resoluções CONSU/CONSEPE (`conselhos.uneb.br`), DOE/BA, leis federais/estaduais.
2. **Portais Oficiais UNEB e Governo da Bahia:** `*.uneb.br`, `*.ba.gov.br`, `editais.uneb.br`, `praes.uneb.br`, `sisba.uneb.br`.
3. **Parceiros Externos Oficiais (Benefícios):** Microsoft Education/Azure, GitHub Education, Google, Figma, Autodesk, Spotify, YouTube, Apple, DNE, ID Jovem — **sempre distinguindo** entre convênio confirmado UNEB, elegibilidade acadêmica via conta/comprovante e serviços indisponíveis.
4. Blogs não oficiais nunca são fonte única.

## 2. Contrato SSOT de Proveniência (`assets/data/*.json`)
Todo arquivo em `assets/data/*.json` deve declarar:
- `reference_period` (ex.: `"2026.2 / 2027.1"`)
- `verified_at` (data ISO `YYYY-MM-DD`)
- `source_url` (URL oficial principal)
- `source_title` (órgão/edital oficial)

Após alterar qualquer JSON, rodar obrigatoriamente:
```bash
node scripts/build-static.mjs
node scripts/validate-assets.mjs
```

## 3. Alertas Críticos e Armadilhas Conhecidas (Campus II)
- **Siglas corretas:** **GERINF** (não `SGTI`), **SISBA** (não `SISAE`), **CPS** (não `SECE`). Não usar `mapas.uneb.br`.
- **Login & E-mail:** `[matrícula]@uneb.br` autentica no Portal 365 (`portal365.uneb.br`), mas alunos não têm caixa UnebMail ativa por padrão; para descontos externos usar **Comprovante de Matrícula do Sagres**. No **AVA Moodle**, o login é `[matrícula]` (sem `@uneb.br`) com senha inicial `12345`.
- **Segurança no AVA:** se `avate.uneb.br` ainda apresentar injeção de spam na capa, manter encaminhamento principal pelas **Salas de Suporte Pedagógico da UNEAD (`https://unead.uneb.br/salas-suporte-pedagogico/`)** com alerta transparente.
- **Páginas departamentais com falhas conhecidas:** `dllartes2.uneb.br/nucleo-de-pesquisa-e-extensao/` e páginas de Letras contêm placeholders (*"Fulana Maria da Silva"*, *"Lorem ipsum"*) e endereço `"BR 101"`; priorizar contatos verificados de `dllartes2.uneb.br/estrutura/` (`restrela@uneb.br`, `ltoliveira@uneb.br`).
- **URLs sensíveis:** `PPGEM` exige `www.` (`https://www.ppgemalagoinhas.uneb.br/`); `Seleção` exige sem `www.` (`https://uneb.selecao.net.br/informacoes/6/`).
- **Transparência Social:** Campus II **não tem RU**; antiga **BAR foi extinta** (substituída pela Bolsa Auxílio Complementar paga só a moradores das Casas de Estudantes); **PPGMSB** oferta apenas Mestrado; **Pós-Crítica/PPGCC** é o único com Doutorado no Campus II.
