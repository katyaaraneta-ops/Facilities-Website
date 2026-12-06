#!/usr/bin/env bash
# Verify sitemap URLs on a Netlify deploy: HTTP 200, no redirect loops, canonical matches.
set -euo pipefail
BASE="${1:?Usage: verify-sitemap-curl.sh https://DEPLOY_HOST (no trailing slash)}"
BASE="${BASE%/}"
TMP=$(mktemp)
curl -sSL "${BASE}/sitemap.xml" -o "$TMP"
mapfile -t URLS < <(grep -oP '(?<=<loc>)[^<]+' "$TMP" | sed 's/[[:space:]]//g')
rm -f "$TMP"

echo "Base: $BASE"
echo "URLs in sitemap: ${#URLS[@]}"
echo ""

fail=0
for url in "${URLS[@]}"; do
  path="${url#https://facilitiesinc.netlify.app}"
  path="${path#http://facilitiesinc.netlify.app}"
  # Hit same path on deploy host
  if [[ "$path" == "" || "$path" == "/" ]]; then
    test_url="${BASE}/"
  else
    test_url="${BASE}${path}"
  fi

  headers=$(curl -sSI -L --max-redirs 5 "$test_url" 2>&1) || true
  status=$(echo "$headers" | awk '/^HTTP/{code=$2} END{print code+0}')
  loc=$(echo "$headers" | awk -F': ' '/^[Ll]ocation:/{print $2}' | tr -d '\r' | tail -1)
  final=$(echo "$headers" | awk '/^HTTP/{code=$2} END{print code}')

  body=$(curl -sSL --max-redirs 5 "$test_url")
  canon=$(echo "$body" | grep -oP '(?<=<link rel="canonical" href=")[^"]+' | head -1 || true)

  if [[ -z "$canon" ]]; then
    canon_ok="MISSING"
  elif [[ "$canon" == "$url" ]]; then
    canon_ok="yes"
  else
    canon_ok="NO(expected $url got $canon)"
  fi

  slash_issue=""
  if [[ "$loc" == */ ]] && [[ "$test_url" != */ ]] && [[ "$loc" == "${test_url}/" ]]; then
    slash_issue=" TRAILING_SLASH_REDIRECT"
  fi

  if [[ "$final" != "200" ]] || [[ "$canon_ok" != "yes" ]] || [[ -n "$slash_issue" ]]; then
    fail=1
    echo "FAIL $test_url -> HTTP $final canon=$canon_ok$slash_issue"
  else
    echo "OK   $test_url -> HTTP $final canon=$canon_ok"
  fi
done

echo ""
if [[ "$fail" -eq 0 ]]; then echo "All ${#URLS[@]} URLs passed."; else echo "One or more URLs failed."; exit 1; fi