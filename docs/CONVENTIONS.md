# Convenciones

## Código

- TypeScript estricto. Prohibido `any` y el operador `!` de non-null (Biome lo marca).
- Formato y lint: Biome (`pnpm format`). No se discute estilo en revisiones.
- Código, nombres y tests en inglés; documentación y specs en español.
- Imports relativos dentro de `apps/api` con extensión `.js` (requisito de ESM en Node).
- Funciones chicas; dependencias por parámetro (inyección) en vez de importar singletons.

## Nombres

- Archivos: `kebab-case.ts`; componentes React: `PascalCase.tsx`.
- Tipos e interfaces: `PascalCase`. Funciones fábrica: `createX`.

## Tests

- Unitarios junto al código: `foo.ts` → `foo.test.ts`.
- API: `buildApp(fakes)` + `app.inject`. Sin red ni base de datos.
- Web: Testing Library, consultas por rol o label (como lo haría un usuario), con `Api` fake.
- E2E: un test por flujo de usuario importante, en `apps/web/e2e`.
- Un bug corregido lleva un test que lo reproduce.

## Errores

- La API responde errores como `{ "error": "mensaje" }` con el código HTTP correcto.
- No tragar errores en silencio: o se manejan con un mensaje al usuario, o se propagan.

## Commits y PRs

- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`.
- Un PR = una spec o una tarea de la spec. Descripción con: qué, por qué, cómo se probó.
- `pnpm check` en verde antes de abrir el PR; la CI corre además los E2E.
