# AGENTS.md

Guía para agentes de IA (y personas) que trabajan en este repo. Es un **mapa**: el detalle vive en `docs/`.

## Qué es

Plantilla de app web full-stack en TypeScript, base de la software factory.
Monorepo con pnpm workspaces:

| Ruta              | Qué hay                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------- |
| `apps/web`        | Frontend: Vite + React. Tests unitarios con Vitest + Testing Library, E2E con Playwright (`apps/web/e2e`) |
| `apps/api`        | Backend: Fastify + Drizzle ORM sobre Postgres. Tests con Vitest usando `app.inject`                       |
| `packages/shared` | Tipos compartidos entre web y api. **Solo tipos**, sin código de runtime                                  |
| `docs/`           | Arquitectura, convenciones, ADRs y specs. Es la fuente de verdad                                          |

## Comandos (siempre desde la raíz)

| Comando            | Para qué                                                                        |
| ------------------ | ------------------------------------------------------------------------------- |
| `pnpm bootstrap`   | Instala, levanta Postgres (Docker) y migra. Primer paso en un entorno nuevo     |
| `pnpm dev`         | Levanta api (:3000) y web (:5173)                                               |
| `pnpm check`       | lint + typecheck + tests unitarios + build. **Debe pasar antes de cada commit** |
| `pnpm e2e`         | Tests E2E (requiere Postgres arriba y migrado)                                  |
| `pnpm format`      | Corrige formato y orden de imports con Biome                                    |
| `pnpm db:generate` | Genera una migración a partir de `apps/api/src/db/schema.ts`                    |
| `pnpm db:migrate`  | Aplica migraciones                                                              |

## Cómo trabajar

1. **Parte de una spec.** Todo cambio no trivial tiene una spec en `docs/specs/` (plantilla: `docs/specs/_template.md`). Si no existe, pídela o escríbela y espera aprobación antes de implementar.
2. **Lee antes de cambiar:** `docs/ARCHITECTURE.md` y `docs/CONVENTIONS.md`.
3. **Incrementos chicos.** Una tarea a la vez, con su test. Cada commit deja el repo con `pnpm check` en verde.
4. **Tests primero cuando se pueda.** Lógica nueva = test unitario. Flujo de usuario nuevo = test E2E.
5. **Registra el progreso** en la sección "Progreso" de la spec que estás implementando.
6. **Decisiones de arquitectura** = un ADR nuevo en `docs/adr/`.

## Límites

- No edites migraciones ya aplicadas: genera una nueva.
- No agregues dependencias sin justificarlo en el PR.
- No leas ni escribas `.env` ni secretos. Usa `.env.example` como referencia.
- No desactives reglas de Biome, tests ni chequeos de CI para que algo pase.
- Cambios en auth, pagos o datos sensibles: siempre con revisión humana.

## Índice de docs

- `docs/ARCHITECTURE.md`: capas, flujo de una request, dónde va cada cosa
- `docs/CONVENTIONS.md`: estilo, nombres, tests, errores, commits
- `docs/adr/`: decisiones de arquitectura
- `docs/specs/`: specs de features (una por feature)
