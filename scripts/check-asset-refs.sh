#!/usr/bin/env bash
# Fail the build when a template or stylesheet references a local asset that is
# not present in public/.
#
# Angular copies public/** into the build root, so a reference to
# "assets/logo.svg" ships as /assets/logo.svg. When the file is missing the
# build still succeeds and production serves a broken image / 404 - the failure
# is invisible until someone opens the site. This turns it into a red build that
# names the missing path.
#
# Skipped by design: absolute URLs (http(s), protocol-relative, data: URIs) and
# anything that looks like an Angular interpolation instead of a literal path.
set -uo pipefail

referenced=$(
  grep -rhoE "[\"'(][A-Za-z0-9_./-]+\.(svg|png|jpe?g|webp|gif|ico|avif|woff2?|ttf)[\"')]" \
    --include='*.ts' --include='*.html' --include='*.scss' src 2>/dev/null \
    | tr -d "\"')(" \
    | sort -u
)

if [ -z "$referenced" ]; then
  echo "ok: no local asset references found in src/"
  exit 0
fi

missing=0
while IFS= read -r ref; do
  case "$ref" in
    http://*|https://*|data:*|//*|'{{'*|'${'*) continue ;;
  esac
  rel="${ref#./}"
  rel="${rel#/}"
  if [ ! -f "public/$rel" ]; then
    echo "ERROR: '${ref}' is referenced but public/${rel} does not exist" >&2
    echo "       Angular copies public/** to the build root; add the file or fix the reference." >&2
    missing=1
  fi
done <<< "$referenced"

if [ "$missing" -ne 0 ]; then
  exit 1
fi

echo "ok: every local asset reference exists in public/"
