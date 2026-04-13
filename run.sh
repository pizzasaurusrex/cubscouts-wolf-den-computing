#!/usr/bin/env bash
# Run the Wolf Scout story TUI
# Usage: ./run.sh  (from inside this folder)
set -e

# Install deps if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

npx tsx story.tsx
