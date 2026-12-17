---
name: webp-media-pipeline
description: Pipeline obrigatória de imagens 100% WebP (zero vídeos), geração de variantes responsivas, atributos anti-CLS e orçamento de performance <= 265 KB por página.
---

# Skill: Pipeline de Mídia 100% WebP

Use esta skill sempre que adicionar, converter, substituir ou auditar imagens e elementos visuais no projeto.

## 1. Regras Inegociáveis
- Todos os arquivos em `assets/img/` devem usar extensão `.webp`.
- **Proibido** manter `.png`, `.jpg`, `.jpeg` ou `.gif` dentro de `assets/img/` (arquivos intermediários devem ficar fora do repositório).
- **Proibido** `<video>`, `<source>` de vídeo ou `<iframe>` de streaming (YouTube/Vimeo).

## 2. Presets de Conversão (Pillow ou `cwebp`)
- **Fotos e ilustrações editoriais:** `WEBP` lossy (`quality=78`, `method=6`).
  - Variantes recomendadas: `480w` (celular), `800w` (tablet/card) e `1200w` (apenas hero).
- **Diagramas didáticos com texto:** `WEBP` lossless (`lossless=True`, `method=6`) ou `near-lossless` nítido para evitar artefatos ao redor das letras.
  - Nunca usar `@squoosh/cli` (descontinuado).

## 3. Marcação HTML e Orçamento de Peso
- Toda `<img>` deve conter:
  - `width="..."` e `height="..."` reais da imagem principal;
  - `alt="..."` descritivo (ou `alt=""` se decorativa);
  - `decoding="async"` e `loading="lazy"` abaixo da dobra (usar `loading="eager" fetchpriority="high"` apenas na imagem hero principal da Home).
- **Orçamento máximo por página (1ª carga fria):**
  - Hero `.webp`: `<= 70 KB`
  - Imagem/diagrama interno `.webp`: `<= 50 KB`
  - Total de imagens na página: `<= 130 KB`
  - Total geral da página (HTML + CSS + JS + 3 `.woff2` + imagens `.webp`): **`<= 265 KB`** (meta ideal `<= 200 KB`).
- Validar sempre com `node scripts/validate-assets.mjs`.
