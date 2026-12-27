# Specs

Una spec por feature, en `docs/specs/NNNN-nombre-corto.md`, a partir de `_template.md`.

Flujo:

1. **Spec**: qué y por qué, criterios de aceptación. La aprueba una persona.
2. **Plan**: cómo, dentro de la misma spec. Lo aprueba una persona.
3. **Tareas**: lista chica y ordenada; cada una con su test.
4. **Implementación**: una tarea por commit, registrando el avance en "Progreso".
5. **Verificación**: `pnpm check` + `pnpm e2e` + criterios de aceptación revisados.

La spec se actualiza si la implementación cambia algo de lo acordado.
