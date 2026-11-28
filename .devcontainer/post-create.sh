#!/bin/sh
set -eu

# Carrega a configuração de shell do projeto sem duplicar a linha a cada rebuild
line='[ -f /app/.devcontainer/zshrc ] && source /app/.devcontainer/zshrc'
grep -qxF "$line" "$HOME/.zshrc" 2>/dev/null || printf '\n%s\n' "$line" >> "$HOME/.zshrc"

pnpm install --frozen-lockfile
