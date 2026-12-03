#!/usr/bin/env bash
# Flujo de specs de Bene Stare. Ver SKILL.md en esta carpeta.
# Uso: spec.sh tomar|refinar|refinar-commit|refinar-publicar|cerrar|pr|limpiar ...
set -euo pipefail

COAUTOR="Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>"
PIE="🤖 Generated with [Claude Code](https://claude.com/claude-code)"
# Funciona desde cualquier carpeta dentro del repo de cualquier persona del equipo.
cd "$(git rev-parse --show-toplevel)"

uso() { echo "Uso: spec.sh tomar NN titulo | refinar NN | refinar-commit NN mensaje | refinar-publicar NN | cerrar NN | pr titulo-rama NN titulo | limpiar NN" >&2; exit 1; }
[ $# -ge 2 ] || uso

cmd=$1; shift
# Worktrees dentro de .git/, así no ensucian el árbol de trabajo ni dependen del usuario.
wt() { echo "$(cd "$(git rev-parse --git-common-dir)" && pwd)/spec-worktrees/$1"; }
# Archivo de la spec NN en origin/main (specs/NN-*.md, no done/).
archivo() {
  git ls-tree --name-only origin/main specs/ | grep "^specs/$1-" | head -1
}

case "$cmd" in
  tomar)
    nn=$1; slug=$2
    git fetch -q origin
    if git show-ref --verify --quiet "refs/heads/spec/$slug"; then
      echo "La rama spec/$slug ya existe." >&2; exit 1
    fi
    git switch -c "spec/$slug" origin/dev
    echo "Rama spec/$slug creada desde origin/dev."
    echo "Spec $nn en origin/main: $(archivo "$nn")"
    ;;

  refinar)
    nn=$1
    git fetch -q origin
    w=$(wt "$nn")
    if [ ! -d "$w" ]; then
      mkdir -p "$(dirname "$w")"
      git worktree add --detach "$w" origin/main
    fi
    echo "Worktree de main: $w"
    echo "Editá: $w/$(archivo "$nn")"
    git -C "$w" status -sb | head -1
    ;;

  refinar-commit)
    nn=$1; msg=$2; w=$(wt "$nn")
    [ -d "$w" ] || { echo "No hay worktree para $nn. Corré refinar primero." >&2; exit 1; }
    git -C "$w" add specs/
    git -C "$w" commit -q -m "$msg" -m "$COAUTOR"
    git -C "$w" log --oneline -1
    ;;

  refinar-publicar)
    nn=$1; w=$(wt "$nn")
    [ -d "$w" ] || { echo "No hay worktree para $nn." >&2; exit 1; }
    # push de HEAD a main: sin --force, falla si no es avance directo
    git -C "$w" push origin HEAD:main
    ;;

  cerrar)
    nn=$1; w=$(wt "$nn")
    [ -d "$w" ] || { echo "No hay worktree para $nn. Corré refinar primero." >&2; exit 1; }
    f=$(git -C "$w" ls-tree --name-only HEAD specs/ | grep "^specs/$nn-" | head -1)
    [ -n "$f" ] || { echo "No encuentro specs/$nn-* en la worktree." >&2; exit 1; }
    mkdir -p "$w/specs/done"
    git -C "$w" mv "$f" specs/done/
    echo "Movida a specs/done/. Actualizá el encabezado (IMPLEMENTADA, PR #N) antes de commitear."
    ;;

  pr)
    slug=$1; nn=$2; titulo=$3
    git push -u origin "spec/$slug"
    cuerpo="Implementa la spec $nn (\`specs/done/\`). Ver la spec en \`main\` para qué cambia y qué queda fuera.

$PIE"
    gh pr create --base dev --head "spec/$slug" --title "$titulo" --body "$cuerpo"
    ;;

  limpiar)
    nn=$1; w=$(wt "$nn")
    if [ -d "$w" ]; then git worktree remove "$w"; echo "Worktree $nn quitada."; else echo "No hay worktree para $nn."; fi
    ;;

  *) uso ;;
esac
