# 0001. Stack base de la plantilla TypeScript

- Estado: aceptada
- Fecha: 2026-12-26

## Contexto

La software factory necesita un stack fijo y conocido para que los agentes trabajen con convenciones estables, comandos únicos y verificación automática.

## Decisión

- Monorepo con pnpm workspaces (`apps/web`, `apps/api`, `packages/shared`)
- Frontend: Vite + React
- Backend: Fastify
- Base de datos: Postgres + Drizzle ORM (driver `postgres`)
- Tests: Vitest (unitarios) y Playwright (E2E)
- Lint y formato: Biome
- CI: GitHub Actions

## Alternativas consideradas

- Next.js full-stack: descartado a favor de Vite + React con backend separado.
- NestJS / Hono: Fastify por ser liviano, tipado y con poca magia.
- Prisma: Drizzle por SQL explícito y menor peso.
- ESLint + Prettier: Biome por ser una sola herramienta y más rápida.
- Repos separados: monorepo para compartir tipos y dar a los agentes el contexto completo.

## Consecuencias

- Front y back comparten contratos en `packages/shared`.
- Otros stacks se agregarán como paquetes de stack aparte, sin cambiar este.
