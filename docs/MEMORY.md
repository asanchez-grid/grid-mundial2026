# MEMORY.md

Registro de decisiones, problemas resueltos y patrones descubiertos durante el desarrollo.
Este archivo es consultado por el agente para no repetir errores ni contradecir decisiones previas.

---

## Decisiones de Arquitectura

| Fecha | Decisión | Razón |
|-------|----------|-------|
| 2026-05-18 | Tailwind solo en components/, CSS nativo en layouts/ | Layouts son estructurales y long-lived; Tailwind en layouts genera acoplamiento visual difícil de mantener |
| 2026-05-18 | React Islands (no Svelte/Vue) | Ecosistema más amplio, reutilización de componentes con otras partes del stack si escala |
| 2026-05-18 | SSG output: static | Sitio de marketing sin datos personalizados por usuario; SSG da máxima performance y Lighthouse score |
| 2026-05-18 | Vitest + Playwright (no Jest + Cypress) | Vitest es Vite-native (cero config extra con Astro), Playwright es más rápido y moderno que Cypress |
| 2026-05-18 | Content Collections para testimonios/FAQs aunque sean JSON | Type-safety automática con Zod, queries consistentes, fácil migración a CMS headless |
| 2026-05-18 | astro-icon + Iconify (no inline SVG manual) | Bundle optimizado: solo se incluyen los iconos usados; soporte TypeScript para nombres |
| 2026-05-18 | prettier-plugin-tailwindcss incluido | Ordena clases automáticamente en pre-commit, evita diffs cosméticos en PRs |

---

## Problemas Resueltos

| Fecha | Problema | Solución |
|-------|----------|----------|
| | | |

---

## Patrones Descubiertos

| Contexto | Patrón |
|----------|--------|
| | |

---

## Islands: Particularidades

| Área | Particularidad |
|------|----------------|
| | |

---

## NO Hacer (aprendido por experiencia)

| Qué se intentó | Por qué falló |
|-----------------|---------------|
| | |
