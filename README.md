# template-ts

Plantilla de app web full-stack en TypeScript para la software factory de agentes IA.

**Stack:** monorepo pnpm · Vite + React · Fastify · Postgres + Drizzle · Vitest · Playwright · Biome · GitHub Actions.

## Empezar

Requisitos: Node 22+, pnpm 10 (`corepack enable`) y Docker.

```bash
cp .env.example .env
pnpm bootstrap   # instala, levanta Postgres y migra
pnpm dev         # web en http://localhost:5173, api en http://localhost:3000
```

Antes de un PR:

```bash
pnpm check       # lint + typecheck + tests + build
pnpm e2e         # tests E2E con Playwright
```

## Trabajar con agentes

- `AGENTS.md`: mapa del repo y reglas para cualquier agente (Claude Code, Codex, etc.).
- `CLAUDE.md`: importa `AGENTS.md` y agrega lo específico de Claude Code.
- `.devcontainer/`: entorno aislado (contenedor + Postgres) donde corre el agente.
- `docs/`: arquitectura, convenciones, ADRs y specs.

## Crear una app nueva desde la plantilla

Usa "Use this template" en GitHub y reemplaza el ejemplo `notes` por tu dominio, partiendo de una spec en `docs/specs/`.
