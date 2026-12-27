# Arquitectura

## Vista general

```
navegador ──► apps/web (Vite + React) ──/api──► apps/api (Fastify) ──► Postgres (Drizzle)
                         ▲                              ▲
                         └──── packages/shared (tipos) ─┘
```

En desarrollo, Vite hace proxy de `/api/*` a la api en `localhost:3000`.

## apps/api

| Archivo / carpeta             | Responsabilidad                                                      |
| ----------------------------- | -------------------------------------------------------------------- |
| `src/server.ts`               | Punto de entrada: arma dependencias reales, levanta el servidor      |
| `src/app.ts`                  | `buildApp(deps)`: define rutas. No conoce Drizzle, recibe interfaces |
| `src/<dominio>/repository.ts` | Interfaz del repositorio + implementación con Drizzle                |
| `src/db/schema.ts`            | Esquema de tablas (fuente para migraciones)                          |
| `src/db/client.ts`            | Conexión a Postgres                                                  |
| `drizzle/`                    | Migraciones SQL generadas. No se editan a mano una vez aplicadas     |

**Regla clave:** las rutas dependen de interfaces (`NotesRepository`, `HealthCheck`), no de la base de datos. Así los tests unitarios usan fakes en memoria y no necesitan Postgres.

Validación de entrada con JSON Schema de Fastify en cada ruta que recibe body o params.

## apps/web

| Archivo        | Responsabilidad                                                        |
| -------------- | ---------------------------------------------------------------------- |
| `src/main.tsx` | Monta la app con el cliente HTTP real                                  |
| `src/api.ts`   | Interfaz `Api` + cliente HTTP. Los componentes reciben `Api` por props |
| `src/App.tsx`  | Componente raíz                                                        |
| `e2e/`         | Tests Playwright contra el stack completo                              |

## packages/shared

Contratos (tipos) de la API. Si cambias la forma de una respuesta, cambias el tipo acá y el compilador marca lo que hay que actualizar en web y api.

## Ejemplo incluido

`notes` (listar y crear) existe solo para demostrar el flujo completo: esquema → repositorio → ruta → tipos → UI → tests. Las apps nuevas lo reemplazan.
