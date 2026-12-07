#!/bin/sh
# Render each Dark Star log PDF to one WebP per page for the log viewer.
# Rerun after replacing a PDF:  sh scripts/render-log-pages.sh
set -eu
cd "$(dirname "$0")/.."
root="assets/logs/pages"
mkdir -p "$root"
for pdf in assets/logs/pdf/*.pdf; do
  id=$(basename "$pdf" .pdf)
  dest="$root/$id"
  rm -rf "$dest"
  mkdir -p "$dest"
  tmp=$(mktemp -d)
  pdftoppm -png -r 150 "$pdf" "$tmp/page"
  for png in "$tmp"/page-*.png; do
    base=$(basename "$png" .png)
    cwebp -quiet -q 76 "$png" -o "$dest/$base.webp"
  done
  rm -rf "$tmp"
  count=$(find "$dest" -name 'page-*.webp' | wc -l | tr -d ' ')
  echo "$id $count"
done
