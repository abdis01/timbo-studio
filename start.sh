#!/usr/bin/env bash
# Start timbo studio locally.
set -e
cd "$(dirname "$0")"

# Node 22 is installed in the home folder because the system Node (18) is too
# old for Vite 8.
export PATH="$HOME/.local/node22/bin:$PATH"

if [ ! -d node_modules ]; then
  echo "Installing dependencies for the first time..."
  npm install --no-audit --no-fund
fi

PORT="${PORT:-3000}" exec npm run dev
