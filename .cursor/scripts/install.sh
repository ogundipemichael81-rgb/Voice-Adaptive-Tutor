#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

if ! command -v npm >/dev/null 2>&1; then
  echo "npm is required but was not found in PATH." >&2
  exit 1
fi

if [[ -f package-lock.json ]]; then
  npm ci --include=dev --prefer-offline --no-audit --progress=false
else
  npm install --include=dev --prefer-offline --no-audit --progress=false
fi

# Warm TypeScript + Vite caches so lint/build are immediately runnable.
npm run lint
npm run build
