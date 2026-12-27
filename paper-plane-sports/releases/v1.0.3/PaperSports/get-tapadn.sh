#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
mkdir -p app/libs
file=dirichlet_ad_5.3.5.13.aar
sha=d926dc7b4fa2dd5e4734b23daab8ef5eb4e674640d474d5d88316b51d090871d
temp=$(mktemp "app/libs/.download.XXXXXXXX")
trap 'rm -f "$temp"' EXIT
curl --fail --location --proto '=https' --proto-redir '=https' --retry 2 --max-time 120 -o "$temp" "https://tapad-platform.tapimg.com/sdk/dirichlet_ad/$file"
if command -v sha256sum >/dev/null; then
 printf "%s  %s\n" "$sha" "$temp" | sha256sum -c -
else
 printf "%s  %s\n" "$sha" "$temp" | shasum -a 256 -c -
fi
mv "$temp" "app/libs/$file"
