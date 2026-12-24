#!/bin/zsh
# Sobe só o número do build (CURRENT_PROJECT_VERSION) antes de cada envio ao
# App Store Connect. A versão da loja (MARKETING_VERSION) fica como está.
# Uso: scripts/bump-build.sh   (ou scripts/bump-build.sh 7 para um número exato)
set -euo pipefail
cd "$(dirname "$0")/.."

current=$(sed -nE 's/^ *CURRENT_PROJECT_VERSION: "([0-9]+)"/\1/p' project.yml)
next=${1:-$((current + 1))}
sed -i '' -E "s/^( *CURRENT_PROJECT_VERSION: )\"[0-9]+\"/\1\"$next\"/" project.yml
xcodegen generate --quiet

version=$(sed -nE 's/^ *MARKETING_VERSION: "([^"]+)"/\1/p' project.yml)
echo "Livre $version (build $next) — antes era o build $current."
