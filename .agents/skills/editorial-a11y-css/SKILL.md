---
name: editorial-a11y-css
description: Padrão visual institucional alinhado ao Portal UNEB (Poppins + branco/#F7FAFF/azul #2A4993/vermelho #CF2E2E/dourado #F5B731) e acessibilidade WCAG AA/AAA em Vanilla CSS com @layer.
---

# Skill: Visual Institucional Portal UNEB & Acessibilidade CSS

Use esta skill sempre que criar ou ajustar folhas de estilo em `assets/css/` ou componentes HTML/JS de interface.

## 1. Arquitetura CSS em Camadas
Todo CSS deve seguir a ordem declarada em `assets/css/tokens.css`:
```css
@layer reset, tokens, base, layout, components, utilities, themes;
```

## 2. Paleta Oficial Portal UNEB (WCAG AA/AAA)
- **Tema Claro Institucional:**
  - `--color-bg-canvas`: `#FFFFFF` (fundo principal)
  - `--color-bg-surface`: `#F7FAFF` (rodapé e painéis institucionais)
  - `--color-bg-hero`: `#EEF4FC` (destaque suave do hero e cabeçalhos de tabela)
  - `--color-ink-primary`: `#263038` e `--color-ink-muted`: `#4F5655`
  - `--color-heading`: `#2A4993` e `--color-heading-deep`: `#0D4D99`
  - `--color-btn-primary-bg`: `#1D4FA8` e `--color-btn-secondary-bg`: `#B51A24`
  - `--color-accent-blue`: `#2156B8`, `--color-accent-red`: `#CF2E2E`, `--color-accent-gold`: `#F5B731`
- **Suporte nativo do sistema:** suportar `@media (prefers-contrast: more)` e `@media (forced-colors: active)` diretamente nos tokens em `assets/css/themes.css` (sem botões manuais de contraste ou escala de fonte na barra superior).

## 3. Tipografia, Movimento e Logos Oficiais
- Tipografia: `Poppins` (`400`, `600`, `700`) em títulos e corpo de texto, base compacta `15px` (`0.9375rem`), `line-height: 1.65`, medida `<= 66ch`.
- Faixa tricolor no topo do cabeçalho, barra dupla azul/vermelha sob os `h2` de seção, cartões com cantos `12px` e sombra leve (`--shadow-card`).
- Alvos clicáveis `>= 48×48px` e foco visível (`3px solid var(--color-focus-ring)` com `outline-offset: 3px`).
- Navegação plana de nível único no cabeçalho (sem dropdowns ocultos no desktop), exibindo logo oficial da UNEB (`assets/img/logos/logo-uneb.webp`), destaque suave no `:hover` (`scale(1.11) translateY(-1px)` + sublinhado animado em vermelho `#CF2E2E`); mobile `< 48rem` com botão único `Menu`.
- Transições entre páginas em `assets/js/transitions.js` + CSS: deslize lateral horizontal suave (entrada/saída conforme ordem das páginas) funcionando tanto em `https://` quanto em `file://` (respeitando `prefers-reduced-motion: reduce`).
- **Proibido:** dashboards SaaS, roxo neon sobre escuro, *glassmorphism*, carrosséis automáticos e pop-ups.
