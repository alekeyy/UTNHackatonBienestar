---
name: spec-workflow
description: Run the Bene Stare spec process end to end - refine a spec draft on main, move it to specs/done when complete, branch from dev named spec/<titulo-corto>, implement, open a PR into dev and merge it when asked. Use when the user names a spec number to take, refine, finish or ship (e.g. "tomá la spec 22", "cerrá la spec 21", "abrí el PR de la spec 21").
---

# Flujo de specs (Bene Stare)

Remoto `origin`. Specs viven en `main` (fuente de verdad). El código sale de `dev`.

Script: `.claude/skills/spec-workflow/spec.sh` (Git Bash, desde cualquier carpeta del repo). Úsalo en vez de repetir los comandos a mano.

## Reglas

- **Refinar** solo cambia el `.md` de la spec en `main`. Nada de código.
- **Implementar** va en la rama `spec/<titulo-corto>`, que sale de `dev`.
- Una spec terminada pasa de `specs/NN-*.md` a `specs/done/NN-*.md` en `main`.
- Antes de cualquier push a `origin/main` o a `dev`, pedir OK al usuario. Nunca hacer `--force`.
- Mergear el PR solo si el usuario lo pide explícitamente.
- Si la spec tiene "BORRADOR" o una pregunta bloqueante sin respuesta, no implementar.
- Usar términos de `CONTEXT.md` y nombres descriptivos en español (AGENTS.md).
- Commits y PRs terminan con las líneas de atribución que pida el sistema: `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>` en commits y `🤖 Generated with [Claude Code](https://claude.com/claude-code)` en el PR.

## Pasos

1. **Tomar** (`spec.sh tomar NN titulo-corto`)
   - `git fetch origin`.
   - Crea `spec/titulo-corto` desde `origin/dev` (falla si ya existe).
   - Muestra la spec desde `origin/main` (`specs/NN-*.md`) para leerla.
2. **Refinar** (`spec.sh refinar NN`)
   - Crea una worktree de `main` en `.git/spec-worktrees/NN`, en `origin/main` (en modo detached: el commit se publica con `HEAD:main`, sin tocar la rama `main` local).
   - Editar ahí `specs/NN-*.md`. Mostrar el `git diff` al usuario.
   - Con OK del usuario: `spec.sh refinar-commit NN "mensaje"` (commit local en main) y después `spec.sh refinar-publicar NN` (push a `origin/main`, con OK).
3. **Cerrar la spec** (cuando el refinamiento esté completo y el usuario lo pida)
   - En la worktree: `git mv specs/NN-*.md specs/done/`, cambiar el encabezado a "IMPLEMENTADA" y el estado a "PR #N". Commit y push con OK.
   - Se hace después de implementar, no antes.
4. **Implementar** (rama `spec/titulo-corto`)
   - Cambiar solo lo que pide la spec.
   - Desde `app/`: `npm run build`, `npm run lint`, `npm test`. Reportar avisos de lint preexistentes sin arreglarlos si están en archivos ajenos.
   - Commit en la rama.
5. **PR** (`spec.sh pr titulo-corto NN "titulo"`)
   - Push de la rama con `-u`.
   - `gh pr create --base dev`. El cuerpo incluye qué cambia, qué queda fuera, verificación y lo no probado.
6. **Mergear** (solo si el usuario lo pidió): `gh pr merge N --merge`.
7. **Limpiar**: `spec.sh limpiar NN` quita la worktree.

## Errores comunes

- Worktree de `main` ya existente para la spec: usar `spec.sh limpiar NN` primero.
- `main` local detrás de `origin/main`: `spec.sh` lo actualiza solo si es avance directo (fast-forward). Si no lo es, parar y avisar.
- Si `npm run lint` falla por avisos de archivos no tocados, reportarlo y no bloquear.
