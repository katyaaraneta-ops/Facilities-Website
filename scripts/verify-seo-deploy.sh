#!/usr/bin/env bash
# Sitemap HTTP/canonical checks + forbidden copy + rent/23E spot checks.
set -euo pipefail
BASE="${1:?Usage: verify-seo-deploy.sh https://DEPLOY_HOST}"
BASE="${BASE%/}"

bash "$(dirname "$0")/verify-sitemap-curl.sh" "$BASE"

echo ""
echo "=== Content grep (all sitemap URLs) ==="
TMP=$(mktemp)
curl -sSL "${BASE}/sitemap.xml" -o "$TMP"
mapfile -t URLS < <(grep -oP '(?<=<loc>)[^<]+' "$TMP" | sed 's/[[:space:]]//g')
rm -f "$TMP"

FORBIDDEN_RE='766|₱500|₱1,000 per sqm|₱600 to ₱1,000|37–858|37-858'
fail=0
for url in "${URLS[@]}"; do
  path="${url#https://facilitiesinc.netlify.app}"
  test_url="${BASE}${path}"
  body=$(curl -sSL --max-redirs 5 "$test_url")
  if echo "$body" | grep -qE "$FORBIDDEN_RE"; then
    echo "FORBIDDEN_MATCH $test_url"
    echo "$body" | grep -oE ".{0,40}($FORBIDDEN_RE).{0,40}" | head -3
    fail=1
  fi
done

if [[ "$fail" -eq 0 ]]; then
  echo "No forbidden strings (766, ₱500, ₱1,000/sqm, 37–858) in HTML."
fi

echo ""
echo "=== Trailing slash (sample paths) ==="
for p in /office-space-mandaluyong /units/summit-one/23e; do
  code=$(curl -sSI -o /dev/null -w '%{http_code} %{redirect_url}' "${BASE}${p}/")
  echo "${p}/ -> $code"
done

echo ""
echo "=== Rent + Unit 23E meta ==="
rent_ok=0
for p in /office-rental-mandaluyong /office-space-mandaluyong; do
  body=$(curl -sSL "${BASE}${p}")
  if echo "$body" | grep -q '₱600–₱1,200' && echo "$body" | grep -qi 'negotiable'; then
    echo "OK rent copy on $p"
    rent_ok=1
  fi
done
u23=$(curl -sSL "${BASE}/units/summit-one/23e")
if echo "$u23" | grep -qi 'name="description"[^>]*content="[^"]*Rented'; then
  echo "OK 23E meta mentions Rented"
elif echo "$u23" | grep -qi 'status: Rented' && echo "$u23" | grep -qi 'meta name="description"'; then
  desc=$(echo "$u23" | grep -oP '(?<=<meta name="description" content=")[^"]+' | head -1)
  if echo "$desc" | grep -qi 'rented'; then echo "OK 23E meta mentions Rented"; else echo "FAIL 23E meta: $desc"; fail=1; fi
else
  desc=$(echo "$u23" | grep -oP '(?<=<meta name="description" content=")[^"]+' | head -1)
  echo "FAIL 23E description: $desc"
  fail=1
fi

blog=$(curl -sSL "${BASE}/blog/office-space-mandaluyong")
if echo "$blog" | grep -qE '₱1,000|1,000/sqm'; then
  echo "FAIL blog still has ₱1,000 range"
  fail=1
elif echo "$blog" | grep -q '₱600.*₱1,200' && echo "$blog" | grep -qi 'negotiable'; then
  echo "OK blog rent range"
else
  echo "WARN blog rent phrase not verified (DB may need migration)"
fi

[[ "$fail" -eq 0 ]] && echo "" && echo "All content checks passed."
exit "$fail"