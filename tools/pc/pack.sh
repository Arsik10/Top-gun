#!/usr/bin/env bash
# Packs the browser version for PC into one zip: OUT=/where/PullingGs-PC.zip bash tools/pc/pack.sh   (npm run build first)
set -euo pipefail; cd "$(dirname "$0")/../.."; OUT="${OUT:-$PWD/dist/PullingGs-PC.zip}"; V="$(node -p "require('./package.json').version.split('.').slice(0,2).join('.')")"; W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT
mkdir "$W/PullingGs"; cp -r www/. "$W/PullingGs/"; sed "s/@VERSION@/$V/g" "tools/pc/HOW TO PLAY.txt" > "$W/PullingGs/HOW TO PLAY.txt"; rm -f "$OUT"; (cd "$W" && zip -q -r "$OUT" PullingGs); echo "Built $OUT ($(du -h "$OUT" | cut -f1))"
