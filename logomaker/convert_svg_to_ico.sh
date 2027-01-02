#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")"
workdir=$(mktemp -d)
trap 'rm -rf "$workdir"' EXIT

# Render only from the current SVG. A failed export must never reuse logo_tmp.png.
inkscape logo.svg --export-type=png --export-filename="$workdir/logo.png" \
  -w 256 -h 256 --export-area-page --export-background-opacity=0

converter=convert
if command -v magick >/dev/null; then
  converter=magick
fi
"$converter" "$workdir/logo.png" -define icon:auto-resize=16,32,48,64,128,256 "$workdir/favicon.ico"

cp "$workdir/logo.png" logo_tmp.png
cp "$workdir/favicon.ico" favicon.ico
cp logo.svg ../static/img/logo.svg
cp logo.svg ../static/img/favicon.svg
cp favicon.ico ../static/img/favicon.ico
