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
- **Modo Alto Contraste (`[data-contrast="high"]`):**
  - Fundo `#0B0D10`, superfície `#14181F`, texto `#FFFFFF` (19,46:1)
  - **Botão primário:** fundo `#FFE600` com texto `#0B0D10` (**15,35:1** — nunca texto branco sobre amarelo!)
  - **Botão secundário:** fundo `#0B0D10` com texto `#FFFFFF` e borda `2px solid #FFFFFF`
  - **Todos os 4 selos (`confirmado-uneb`, `elegivel-academico`, `requer-comprovante`, `indisponivel-restrito`):** fundo `#14181F`, texto `#FFFFFF` ou `#FFE600` e borda `2px solid` (>= 14:1).
- Suportar `@media (prefers-contrast: more)` e `@media (forced-colors: active)`.

## 3. Acessibilidade Intergeracional & Vetos Anti-Clichê
- Tipografia: `Atkinson Hyperlegible` (400/700) e `Source Serif 4` (700 para `h1`/`h2`), base `18px` (`1.125rem`), `line-height: 1.65`, medida `<= 65ch`.
- Controles padronizados na faixa utilitária: **`A−`**, **`Padrão`**, **`A+`** e **`Alto Contraste`**, aplicados por script síncrono anti-flash no `<head>`.
- Alvos clicáveis `>= 48×48px` e foco visível (`3px solid var(--color-focus-ring)` com `outline-offset: 3px`).
- Navegação plana de nível único no cabeçalho (sem dropdowns ocultos no desktop); mobile `< 48rem` com botão único `Menu`.
- **Proibido:** dashboards SaaS, gradientes em títulos, roxo neon sobre escuro, *glassmorphism*, cartões super-aninhados, carrosséis automáticos e pop-ups.
