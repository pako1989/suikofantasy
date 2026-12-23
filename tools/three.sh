#!/bin/sh
# Ricrea src/vendor/three.js: solo le parti di three.js usate dal gioco, in un file.
# Uso: sh tools/three.sh /cartella/con/node_modules (three ed esbuild installati)
set -e
cd "$(dirname "$0")/.."
NODE_PATH="$1/node_modules" "$1/node_modules/.bin/esbuild" tools/three-entra.js --bundle --minify --format=esm --legal-comments=inline --outfile=src/vendor/three.js
