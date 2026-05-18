# FIXTURE_MUNDIAL_SPEC.md

# Spec Version: 1.0

# Fecha de creación: 2026-05-18

# Última actualización: 2026-05-18

---

## 1. Identidad del Proyecto

- **Nombre:** Fixture Mundial
- **Tipo:** frontend (SSG — Static Site Generation)
- **Categoría:** Landing page
- **Descripción:** Sitio estático de una page que va mostrar tablas de resultados y fixture del mundial 2026, generado en build time. React se usa exclusivamente como Islands para interactividad explícita. Tailwind solo en componentes; layouts y páginas usan CSS nativo con custom properties.
- **URL de producción:** [a definir]
- **Deploy target:** Coolify

---

## 2. Stack Técnico (NO NEGOCIABLE)

### Runtime & Language

- Node.js: 24 LTS
- Language: TypeScript 5.x (strict mode)
- Package manager: Bun — solo como package manager (`bun install`, `bun run`, `bunx`)

### Framework

- Astro: 5.x
- Output: `static` (SSG — todas las páginas se generan en build time)
- Rendering: Client-Side Hydration solo donde se usa directiva `client:*`

### UI & Styling

- **React**: 19.x — solo como Islands con directiva `client:*`, jamás como full-page renderer
- **Tailwind CSS**: 4.x — SOLO en `src/components/`\*\* (.astro y .tsx)
- **CSS nativo**: custom properties (`src/styles/_tokens.css`) — SOLO en `src/layouts/`** y `src/pages/**`
- **Iconos**: `astro-icon` + `@iconify-json/[set]` (ej: `@iconify-json/lucide`)
- **Fuentes**: `@fontsource/`\* o Google Fonts via `<link>` en BaseLayout

### Contenido

- Content Collections de Astro 5 (Content Layer API) con schemas Zod
- Markdown / MDX para contenido editorial (posts, casos de estudio)
- JSON para datos estructurados (testimonios, FAQs, features, precios)

### Imágenes

- `@astrojs/image` / componente `<Image />` nativo de Astro (optimización automática)
- Formatos: WebP como salida principal, con fallback JPEG/PNG
- NUNCA `<img>` raw sin pasar por el sistema de imágenes de Astro

### SEO & Meta

- Componente centralizado `src/components/seo/Seo.astro`
- `@astrojs/sitemap` — genera sitemap.xml automáticamente en build
- Open Graph + Twitter Cards via Seo.astro
- Canonical URL siempre presente

### Analytics (opcional, configurar si se necesita)

- Opción A: `@astrojs/partytown` + Google Analytics (offthread)
- Opción B: Plausible (privacy-friendly, sin cookies)

### Tooling

- Linter: `eslint` + `eslint-plugin-astro` + `@typescript-eslint` + `eslint-plugin-react-hooks`
- Formatter: `prettier` + `prettier-plugin-astro` + `prettier-plugin-tailwindcss`
- Git hooks: `husky` 9.x
- Staged: `lint-staged` 16.x

### Testing

- Unit / Component: `vitest` + Container API de Astro (para componentes .astro)
- E2E: `playwright` con `@playwright/test`
- Estructura: `tests/unit/**/*.test.ts` y `tests/e2e/**/*.spec.ts`

---

## 3. Dependencias Aprobadas

### Producción

```
astro@^5                        — framework core
@astrojs/react@^4               — integración React Islands
@astrojs/tailwind@^5            — integración Tailwind CSS
@astrojs/sitemap@^3             — sitemap.xml automático
@astrojs/mdx@^4                 — soporte MDX en content collections
react@^19                       — UI Islands
react-dom@^19                   — rendering React
astro-icon@^1                   — sistema de iconos declarativo
@iconify-json/lucide@latest     — set de iconos (reemplazar por el preferido)
date-fns@^4                     — formateo de fechas (si hay fechas en contenido)
```

### Desarrollo

```
typescript@^5                   — tipado estático
tailwindcss@^4                  — utility classes (solo en components/)
@tailwindcss/typography@^0.5    — prose styles para contenido MDX
prettier@^3                     — formatter
prettier-plugin-astro@^0.14     — soporte .astro en Prettier
prettier-plugin-tailwindcss@^0.6 — ordena clases Tailwind automáticamente
eslint@^9                       — linter
eslint-plugin-astro@^1          — reglas específicas de Astro
@typescript-eslint/eslint-plugin — reglas TS estrictas
eslint-plugin-react-hooks@^5    — reglas de hooks React
eslint-config-prettier@^10      — desactiva reglas ESLint que conflictúan con Prettier
husky@^9                        — git hooks
lint-staged@^16                 — lint solo en staged files
vitest@^3                       — test runner (unit + component)
@playwright/test@^1             — E2E testing
happy-dom@^16                   — DOM virtual para Vitest
```

### PROHIBIDAS (nunca instalar)

```
next, nuxt, remix          — otros frameworks (este proyecto ES Astro)
tailwindcss en layouts/    — solo en components/ (no es una dep, es una regla)
axios                      — usar fetch nativo (ya disponible en Node 22)
lodash                     — usar métodos nativos ES2024+
moment                     — usar date-fns
@ngrx/*, zustand, jotai   — no hay estado global complejo en un sitio estático
framer-motion              — usar View Transitions API nativa de Astro 5
gsap                       — solo si el PM lo aprueba explícitamente
styled-components          — este proyecto usa Tailwind + CSS nativo
emotion                    — ídem
bootstrap, bulma           — conflictan con Tailwind
karma, jasmine, jest       — reemplazados por Vitest + Playwright
```

---

## 4. Estructura del Proyecto

```
proyecto/
├── AGENTS.md                       # Lean index para agentes IA
├── astro.config.mjs                # Config de Astro (integrations, output, alias)
├── tailwind.config.mjs             # Config Tailwind (content paths acotados a components/)
├── tsconfig.json                   # TypeScript strict + path aliases
├── eslint.config.js                # Flat config ESLint (NO .eslintrc)
├── .prettierrc                     # Config Prettier
├── .prettierignore
├── vitest.config.ts                # Vitest con getViteConfig() de Astro
├── playwright.config.ts            # Playwright E2E
├── package.json
│
├── .husky/
│   ├── pre-commit                  # npx lint-staged
│   └── pre-push                   # bun run build
│
├── docs/
│   ├── FIXTURE_MUNDIAL_SPEC.md             # Este archivo
│   └── MEMORY.md                   # Log de decisiones
│
├── public/                         # Assets estáticos sin procesar
│   ├── favicon.svg
│   ├── robots.txt
│   └── og-default.jpg             # OG image por defecto
│
├── src/
│   ├── components/                 # ← TAILWIND PERMITIDO AQUÍ
│   │   ├── seo/
│   │   │   └── Seo.astro          # Meta tags, OG, canonical, Twitter Cards
│   │   ├── ui/                    # Primitivos reutilizables
│   │   │   ├── Button.astro
│   │   │   ├── Button.tsx         # Si necesita estado/interactividad
│   │   │   ├── Badge.astro
│   │   │   └── Card.astro
│   │   ├── sections/              # Secciones de la landing
│   │   │   ├── Hero.astro
│   │   │   ├── Features.astro
│   │   │   ├── Testimonials.astro
│   │   │   ├── Pricing.astro
│   │   │   ├── Faq.astro
│   │   │   └── Cta.astro
│   │   ├── navigation/
│   │   │   ├── Header.astro
│   │   │   ├── MobileMenu.tsx     # Island: client:load (requiere JS)
│   │   │   └── Footer.astro
│   │   └── forms/
│   │       └── NewsletterForm.tsx # Island: client:idle
│   │
│   ├── layouts/                   # ← SOLO CSS NATIVO (NO Tailwind)
│   │   ├── BaseLayout.astro       # HTML shell, <head>, fuentes, meta base
│   │   └── PageLayout.astro       # Wrapper con Header + Footer + <slot />
│   │
│   ├── pages/                     # Rutas file-based — sin lógica pesada
│   │   ├── index.astro            # /
│   │   ├── about.astro            # /about
│   │   ├── blog/
│   │   │   ├── index.astro        # /blog
│   │   │   └── [slug].astro       # /blog/:slug
│   │   └── 404.astro
│   │
│   ├── content/                   # Content Collections
│   │   ├── config.ts              # Schemas Zod de todas las collections
│   │   ├── blog/                  # Posts (Markdown / MDX)
│   │   │   └── ejemplo-post.md
│   │   ├── testimonials/          # JSON
│   │   │   └── data.json
│   │   └── faqs/                  # JSON o MD
│   │       └── data.json
│   │
│   ├── styles/                    # CSS global — custom properties, reset
│   │   ├── _tokens.css            # Design tokens: colores, spacing, tipografía
│   │   ├── _reset.css             # CSS reset moderno
│   │   └── global.css             # Entry point: importa tokens + reset
│   │
│   └── lib/                       # Utilidades TypeScript puras
│       ├── formatters.ts          # date, price, string helpers
│       └── content.ts             # Helpers para queries de Content Collections
│
└── tests/
    ├── unit/                      # Vitest
    │   ├── components/            # Container API tests
    │   └── lib/                   # Tests de utilidades puras
    └── e2e/                       # Playwright
        ├── home.spec.ts
        └── blog.spec.ts
```

---

## 5. Convenciones de Código

### Naming

- Archivos: `kebab-case` (hero-section.astro, mobile-menu.tsx)
- Componentes: `PascalCase` en imports y definiciones
- Variables/funciones: `camelCase`
- Constantes: `UPPER_SNAKE_CASE`
- Interfaces / Types: `PascalCase` sin prefijo `I` (Props, TestimonialEntry, NO IProps)
- Collections: singular lowercase (blog, testimonial, faq)

### Componentes Astro

- Props tipadas con interface local: `interface Props { title: string; ... }`
- Usar `Astro.props` desestructurado
- Estilos locales en `<style>` scoped si son específicos del componente y no hay Tailwind
- Si el componente tiene Tailwind, no mezclar con `<style>` scoped
- Slots nombrados cuando el componente tiene múltiples áreas de contenido

### Componentes React (Islands)

- Funcionales con TypeScript estricto
- Props tipadas con interface explícita
- Solo `useState`, `useEffect`, `useRef` básicos — nada de estado global
- Exportar como `export default` para que Astro los reconozca correctamente
- El archivo `.tsx` vive en el mismo directorio que su contraparte `.astro` cuando existe

### Content Collections

- Schema Zod definido en `src/content/config.ts` para cada collection
- Frontmatter de Markdown siempre validado contra el schema
- Usar `getCollection()` y `getEntry()` desde `src/lib/content.ts` (no inline en pages)
- Dates siempre como `z.date()` en el schema — Astro las parsea automáticamente

### CSS / Tailwind

- **Layouts**: custom properties definidas en `_tokens.css`, aplicadas en `<style>` del layout
- **Componentes**: Tailwind utility classes directamente en el template
- **No mezclar**: un componente usa Tailwind O CSS scoped, no ambos
- Breakpoints de Tailwind deben coincidir con los tokens de `_tokens.css`
- Orden de clases Tailwind: gestionado automáticamente por `prettier-plugin-tailwindcss`

### Imports

- Path aliases siempre (jamás `../../components`)
- Orden: Astro built-ins → terceros → proyecto (via aliases)
- En archivos .astro: imports en el frontmatter (`---`) únicamente

---

## 6. Reglas de SEO

El SEO es crítico en un sitio de marketing. Estas reglas son no negociables:

### Componente Seo.astro

Debe aceptar y renderizar:

- `<title>` — formato: `"Página | Nombre Sitio"`
- `<meta name="description">` — 150-160 caracteres
- `<link rel="canonical">` — URL absoluta
- Open Graph: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Twitter Cards: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
- `<meta name="robots">` — `index, follow` por defecto, configurable por página

### Uso en pages

```astro
---
import PageLayout from '@layouts/PageLayout.astro';
---

<PageLayout
  title="Sobre nosotros | Mi Empresa"
  description="Conocé al equipo detrás de Mi Empresa..."
  ogImage="/og-about.jpg"
>
  <!-- contenido -->
</PageLayout>
```

### Sitemap

- `@astrojs/sitemap` genera `sitemap-index.xml` automáticamente en `bun run build`
- Excluir páginas de error (404) y páginas privadas via `filter` en `astro.config.mjs`

### Performance (Lighthouse target: 95+)

- Imágenes: siempre `<Image />` con `width`, `height` y `alt` explícitos
- Fuentes: `font-display: swap` siempre
- No scripts third-party en `<head>` sin `async` o `defer` (o Partytown)
- JS mínimo: preferir `client:visible` y `client:idle` sobre `client:load`

---

## 7. Arquitectura de Islands

### Principio fundamental

> "Si no necesita JavaScript en el cliente, es un componente Astro. Si necesita JavaScript en el cliente, es un React Island."

### Cuándo crear un Island

| Componente     | ¿Island? | Directiva        | Razón                    |
| -------------- | -------- | ---------------- | ------------------------ |
| Header         | ❌       | —                | Estático, sin estado     |
| MobileMenu     | ✅       | `client:load`    | Necesita toggle JS       |
| HeroText       | ❌       | —                | Solo contenido estático  |
| NewsletterForm | ✅       | `client:idle`    | Submit async, validación |
| Carousel       | ✅       | `client:visible` | Interacción, below-fold  |
| FAQ Accordion  | ✅       | `client:visible` | Toggle JS                |
| PricingTable   | ❌       | —                | Generalmente estático    |
| PricingToggle  | ✅       | `client:idle`    | Switch mensual/anual     |
| Footer         | ❌       | —                | Estático                 |

### Patrón recomendado: Progressive Enhancement

```astro
<!-- El componente Astro provee la versión estática -->
<details class="faq-item">
  <summary>{pregunta}</summary>
  <p>{respuesta}</p>
</details>

<!-- Si se necesita animación/estado: Island encima -->
<FaqAccordion client:visible items={faqs} />
```

---

## 8. Code Quality Pipeline

### Flujo

```
git add .
    ↓
git commit -m "feat: ..."
    ↓
[pre-commit — Husky]
    ↓
[lint-staged: solo archivos staged]
    ├── *.{astro}           → eslint --fix → prettier --write
    ├── *.{ts,tsx}          → eslint --fix → prettier --write
    ├── *.{css,scss}        → prettier --write
    └── *.{json,md,mdx}    → prettier --write
    ↓
¿Pasó? → commit ✓
¿Falló? → commit bloqueado ✗
    ↓
[pre-push — Husky]
    ↓
bun run build (verifica que el build estático no rompe)
```

### lint-staged (en package.json)

```json
{
  "lint-staged": {
    "src/**/*.astro": ["eslint --fix --max-warnings=0", "prettier --write"],
    "src/**/*.{ts,tsx}": ["eslint --fix --max-warnings=0", "prettier --write"],
    "src/**/*.css": ["prettier --write"],
    "*.{json,md,mdx}": ["prettier --write"]
  }
}
```

### Prettier (.prettierrc)

```json
{
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  "overrides": [{ "files": "*.astro", "options": { "parser": "astro" } }]
}
```

### Husky — configuración completa

#### Setup inicial (ejecutar una sola vez al clonar el repo)

```bash
# 1. Instalar dependencias (incluye husky y lint-staged)
bun install

# El script "prepare" en package.json corre husky automáticamente.
# Si no corrió, ejecutar manualmente:
bun exec husky init
```

#### Hooks

```
.husky/
├── pre-commit    # Corre lint-staged sobre archivos staged
└── pre-push      # Corre build de producción para verificar que compila
```

`**.husky/pre-commit**`

```sh
#!/bin/sh
npx lint-staged
```

`**.husky/pre-push**`

```sh
#!/bin/sh
bun run build
```

> `bun run build` en pre-push corre `astro build`, que además de compilar ejecuta
> `astro check` (TypeScript + tipos de .astro). Si hay un type error en un
> componente Astro, el push queda bloqueado antes de llegar al CI.

#### Cómo se instalan los hooks en una máquina nueva

El campo `"prepare": "husky"` en `package.json` hace que Husky se inicialice
automáticamente después de cada `bun install`. No hay pasos manuales para
colaboradores nuevos.

#### Bypass de emergencia (usar con criterio)

```bash
# Saltear pre-commit (NO recomendado en código de producción)
git commit --no-verify -m "wip: ..."

# Saltear pre-push
git push --no-verify
```

> El agente NUNCA debe sugerir `--no-verify` como solución a un error de lint.
> Si lint falla, la solución es corregir el código.

#### Archivos ignorados (.prettierignore)

```
node_modules/
dist/
.astro/
coverage/
playwright-report/
test-results/
```

### ESLint (eslint.config.js — flat config)

- Extender: `eslint-plugin-astro/recommended` + `@typescript-eslint/recommended` + `eslint-plugin-react-hooks/recommended`
- `eslint-config-prettier` al final (siempre último)
- `--max-warnings=0` en lint-staged: cualquier warning bloquea el commit

### TypeScript (tsconfig.json)

```json
{
  "extends": "astro/tsconfigs/strictest",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@content/*": ["src/content/*"],
      "@lib/*": ["src/lib/*"],
      "@styles/*": ["src/styles/*"]
    }
  }
}
```

---

## 9. Comandos Base

### Scripts en package.json

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "typecheck": "astro check",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest run --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "lint": "eslint src/",
    "lint:fix": "eslint src/ --fix",
    "format": "prettier --write \"src/**/*.{astro,ts,tsx,css,md,mdx,json}\"",
    "format:check": "prettier --check \"src/**/*.{astro,ts,tsx,css,md,mdx,json}\"",
    "prepare": "husky"
  }
}
```

---

## 10. Restricciones del Agente

### NUNCA hacer

- Usar Tailwind en archivos de `src/layouts/**` o `src/pages/**`
- Importar componentes React sin directiva `client:*`
- Usar `<img>` raw sin pasar por `<Image />` de Astro
- Escribir meta tags SEO directamente en pages (siempre via Seo.astro)
- Usar `fetch` en el cliente para datos que pueden ser estáticos (usar getCollection)
- Instalar `framer-motion` — usar View Transitions API de Astro 5
- Crear rutas dinámicas SSR (`export const prerender = false`) sin aprobación explícita
- Cambiar `output` de `static` a `server` sin aprobación
- Usar `any` en TypeScript
- Agregar dependencias no listadas en la sección 3
- Usar `.eslintrc` (deprecated) — siempre `eslint.config.js` (flat config)
- Hacer commit con `--no-verify`
- Instalar `@astrojs/lit` (removido en Astro 5)
- Usar `output: 'hybrid'` (mergeado en `output: 'static'` en Astro 5)

### SIEMPRE hacer

- Validar props de componentes con TypeScript estricto
- Definir schema Zod para cada Content Collection antes de usar los datos
- Incluir `alt` descriptivo en todas las imágenes (accesibilidad + SEO)
- Usar `client:visible` o `client:idle` como primera opción (antes de `client:load`)
- Pasar título, description y ogImage a cada PageLayout desde la page
- Usar path aliases (`@components/`, `@layouts/`, etc.) — nunca rutas relativas entre capas
- Verificar que `bun run build` pase sin errores antes de presentar código
- Respetar `.prettierrc` en todo código generado (orden de clases Tailwind incluido)
