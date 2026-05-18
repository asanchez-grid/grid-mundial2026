# AGENTS.md

## Proyecto

Landing page / sitio marketing — Astro 5.x, SSG estático.
React Islands solo para interactividad explícita. Tailwind solo en componentes.
Spec completa: docs/FIXTURE_MUNDIAL_SPEC.md

## Stack (no negociable)

- Astro 5.x + TypeScript strict mode
- React 19.x — solo como Islands (client:load / client:visible / client:idle)
- Tailwind CSS 4.x — SOLO en componentes .tsx y .astro de components/
- CSS nativo (custom properties) — SOLO en layouts/ y styles/
- Bun (`bun install`, `bun run` — NUNCA npm, pnpm ni yarn)
- Vitest — unit / component tests (Container API)
- Playwright — E2E tests
- Output: static (SSG, sin servidor)

## Reglas críticas

- Tailwind SOLO en src/components/** — NUNCA en src/layouts/** ni src/pages/\*\*
- Layouts usan CSS con custom properties definidas en styles/\_tokens.css
- React SOLO con directiva client:\* — ningún componente React se importa sin directiva
- NUNCA usar React para contenido estático — usar .astro siempre que no haya interactividad
- src/pages/ define rutas, NO contiene lógica de negocio ni estilos inline
- Content Collections para cualquier contenido repetible (posts, testimonios, faqs, etc.)
- Imágenes siempre con <Image /> de @astrojs/image o getImage() — NUNCA <img> raw
- SEO siempre via componente src/components/seo/Seo.astro — NUNCA meta tags inline en pages
- NO instalar dependencias fuera de las aprobadas en docs/FIXTURE_MUNDIAL_SPEC.md
- NO usar 'any' en TypeScript — tipar siempre las props de componentes y collections

## Estructura

```
src/
├── components/    # .astro y .tsx — AQUÍ va Tailwind
├── layouts/       # .astro — CSS nativo con custom properties, SIN Tailwind
├── pages/         # Rutas file-based, sin lógica pesada
├── content/       # Collections (Markdown/MDX/JSON) con schema Zod
├── styles/        # _tokens.css, _reset.css, global.css
└── lib/           # Utilidades TS puras (helpers, formatters)
```

## Convención Tailwind / CSS

```
layouts/BaseLayout.astro     → CSS custom properties, sin Tailwind
components/Hero.astro        → Tailwind OK
components/ui/Button.tsx     → Tailwind OK (React Island)
pages/index.astro            → SIN clases Tailwind, solo estructura
```

## Islands: cuándo usar cada directiva

- client:load → interactividad crítica above-the-fold (nav móvil, hero CTA)
- client:idle → widgets no urgentes (chat, newsletter form)
- client:visible → componentes below-the-fold (carousels, accordions)
- client:media → componentes que solo se necesitan en cierto breakpoint

## Setup inicial (una vez por máquina)

```bash
bun install   # también inicializa Husky via "prepare" script
```

Si los hooks no se crearon: `bun exec husky init`
Los hooks viven en `.husky/` — NO modificar sin aprobación.

## Comandos

- `bun run dev` → dev (puerto 4321)
- `bun run build` → build estático en dist/
- `bun run preview` → preview del build
- `bun run test` → Vitest (unit + components)
- `bun run test:e2e` → Playwright
- `bun run test:coverage` → Vitest con coverage
- `bun run lint` → ESLint
- `bun run lint:fix` → ESLint con auto-fix
- `bun run format` → Prettier (todo el proyecto)
- `bun run format:check` → verificar formato sin escribir
- `bun run typecheck` → astro check (tipos + .astro)

## Path aliases (tsconfig.json)

- @components/_ → src/components/_
- @layouts/_ → src/layouts/_
- @content/_ → src/content/_
- @lib/_ → src/lib/_
- @styles/_ → src/styles/_

## Gestión de MEMORY.md

### Durante la sesión (reactivo)

Después de resolver un problema no trivial o tomar una decisión de arquitectura:

1. Sugerir al desarrollador si se debe registrar en docs/MEMORY.md
2. Esperar aprobación explícita ("sí", "dale", "registralo")
3. Escribir la entrada en la tabla correspondiente (una línea, concisa)

### Al cierre de sesión

Si el dev dice "revisá la sesión" o "actualizá el memory":

1. Revisar el contexto completo de la conversación
2. Proponer entradas agrupadas por sección
3. Esperar aprobación antes de escribir

### Qué registrar

- Bugs que tomaron más de 15 min resolver
- Decisiones donde había alternativas válidas
- Patrones que se repitieron 3+ veces
- Cosas que se intentaron y fallaron (con client:\* o hidratación especialmente)

## Referencia

- Spec completa: docs/FIXTURE_MUNDIAL_SPEC.md
- Decisiones y aprendizajes: docs/MEMORY.md
