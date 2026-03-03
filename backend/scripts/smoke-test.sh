#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:4000}"
API="$BASE_URL/api"

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "❌ Missing required command: $1"
    exit 1
  fi
}

require_cmd curl

extract_json_field() {
  local json="$1"
  local field="$2"
  if command -v jq >/dev/null 2>&1; then
    echo "$json" | jq -r "$field"
  else
    # Lightweight fallback for flat fields like .token
    echo "$json" | sed -n "s/.*\"${field#.}\":\"\([^\"]*\)\".*/\1/p"
  fi
}

echo "[1/6] Checking health endpoint..."
curl -fsS "$BASE_URL/health" >/dev/null

echo "[2/6] Logging in as seeded student..."
LOGIN_RESPONSE=$(curl -fsS -X POST "$API/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"student@napp.edu.ph","password":"Password123!"}')
TOKEN=$(extract_json_field "$LOGIN_RESPONSE" '.token')

if [[ -z "${TOKEN:-}" || "$TOKEN" == "null" ]]; then
  echo "❌ Could not extract token from login response"
  echo "$LOGIN_RESPONSE"
  exit 1
fi

echo "[3/6] Reading student announcements..."
curl -fsS "$API/announcements" -H "Authorization: Bearer $TOKEN" >/dev/null

echo "[4/6] Reading student's own tickets..."
curl -fsS "$API/tickets/me" -H "Authorization: Bearer $TOKEN" >/dev/null

echo "[5/6] Creating a new ticket..."
curl -fsS -X POST "$API/tickets" \
  -H 'Content-Type: application/json' \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"category":"IT","description":"Projector in Room A1 is not turning on.","photoUrl":null}' >/dev/null

echo "[6/6] Reading campus map pins..."
curl -fsS "$API/map/pins" -H "Authorization: Bearer $TOKEN" >/dev/null

echo "✅ Smoke test passed. Core student flow is working."
