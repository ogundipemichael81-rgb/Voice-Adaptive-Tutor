#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

if [[ ! -d node_modules ]]; then
  echo "node_modules missing, restoring dependencies..."
  if [[ -f package-lock.json ]]; then
    npm ci --include=dev --prefer-offline --no-audit --progress=false
  else
    npm install --include=dev --prefer-offline --no-audit --progress=false
  fi
fi
