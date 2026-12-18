---
name: editorial-a11y-css
description: Padrão visual editorial "Caderno Universitário Baiano" e regras de acessibilidade intergeracional WCAG AAA / eMAG 3.1 em Vanilla CSS com @layer e Alto Contraste validado.
---

# Skill: Editorial A11y CSS ("Caderno Universitário Baiano")

Use esta skill sempre que criar ou ajustar folhas de estilo em `assets/css/` ou componentes HTML/JS de interface.

## 1. Arquitetura CSS em Camadas
Todo CSS deve seguir a ordem declarada em `assets/css/tokens.css`:
```css
@layer reset, tokens, base, layout, components, utilities, themes;
```

## 2. Paleta Verificada (WCAG AAA >= 7:1)
- **Tema Claro Padrão:**
  - `--color-bg-canvas`: `#FAF7F2` (Papel Marfim)
  - `--color-bg-surface`: `#F2ECE1`
  - `--color-bg-card`: `#FFFFFF`
  - `--color-ink-primary`: `#1A1E24` (15,66:1 sobre `#FAF7F2`)
  - `--color-ink-muted`: `#464E58` (7,17:1+ sobre `#F2ECE1`)
  - `--color-link` / `--color-btn-primary-bg`: `#123C69` (10,47:1+)
  - `--color-accent-terracotta` / `--color-btn-secondary-bg`: `#8B3013` (7,06:1+ sobre `#F2ECE1`)
- **Suporte nativo do sistema:** suportar `@media (prefers-contrast: more)` e `@media (forced-colors: active)` diretamente nos tokens em `assets/css/themes.css` (sem botões manuais de contraste ou escala de fonte na barra superior).

## 3. Acessibilidade Intergeracional, Movimento e Logos Oficiais
- Tipografia: `Atkinson Hyperlegible` (400/700) e `Source Serif 4` (700 para `h1`/`h2`), base compacta `15px` (`0.9375rem`), `line-height: 1.6`, medida `<= 65ch`.
- Alvos clicáveis `>= 48×48px` e foco visível (`3px solid var(--color-focus-ring)` com `outline-offset: 3px`).
- Navegação plana de nível único no cabeçalho (sem dropdowns ocultos no desktop), exibindo logo oficial da UNEB (`assets/img/logos/logo-uneb.webp`), destaque suave no `:hover` (`scale(1.11) translateY(-1px)` + sublinhado animado); mobile `< 48rem` com botão único `Menu`.
- Transições entre páginas em `assets/js/transitions.js` + CSS: deslize lateral horizontal suave (entrada/saída conforme ordem das páginas) funcionando tanto em `https://` quanto em `file://` (respeitando `prefers-reduced-motion: reduce`).
- **Proibido:** dashboards SaaS, gradientes em títulos, roxo neon sobre escuro, *glassmorphism*, cartões super-aninhados, carrosséis automáticos e pop-ups.
