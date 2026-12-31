#!/usr/bin/env bash
# Upload local screenshots to GitHub user-attachments and inject them into a PR description.
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  pr-attach-screenshots.sh <pr-number> --step "<heading>" <image-file> [--step "<heading>" <image-file> ...]

Options:
  --step <heading> <file>   One test-plan step heading plus a PNG/JPEG/WebP/GIF path (repeatable).
  --replace-proof           Replace an existing <details> Visual proof block (default: append if missing).
  -h, --help                Show this help.

Requires: gh (authenticated), curl, jq, python3.

Example:
  ./dev-tooling/pr-attach-screenshots.sh 19 \
    --step "Dashboard chat shows the dots loader" ~/shots/chat.png \
    --step "Knowledge Base lists ingest cost" ~/shots/kb.png
EOF
}

if [[ $# -lt 1 ]]; then
  usage >&2
  exit 1
fi

PR_NUMBER="$1"
shift

REPLACE_PROOF=0
declare -a STEP_HEADINGS=()
declare -a STEP_FILES=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    -h | --help)
      usage
      exit 0
      ;;
    --replace-proof)
      REPLACE_PROOF=1
      shift
      ;;
    --step)
      if [[ $# -lt 3 ]]; then
        echo "error: --step needs a heading and a file path" >&2
        exit 1
      fi
      STEP_HEADINGS+=("$2")
      STEP_FILES+=("$3")
      shift 3
      ;;
    *)
      echo "error: unknown argument: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ ${#STEP_FILES[@]} -eq 0 ]]; then
  echo "error: pass at least one --step" >&2
  exit 1
fi

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"
if [[ -z "$ROOT" ]]; then
  echo "error: run from inside a git repository" >&2
  exit 1
fi
cd "$ROOT"

if ! command -v gh >/dev/null 2>&1; then
  echo "error: gh is not installed" >&2
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "error: gh is not logged in (run gh auth login)" >&2
  exit 1
fi

REPO_JSON="$(gh api repos/{owner}/{repo} --jq '{id: .id, full_name: .full_name}')"
REPO_ID="$(jq -r '.id' <<<"$REPO_JSON")"
REPO_FULL="$(jq -r '.full_name' <<<"$REPO_JSON")"
TOKEN="$(gh auth token)"

upload_image() {
  local file_path="$1"
  if [[ ! -f "$file_path" ]]; then
    echo "error: file not found: $file_path" >&2
    exit 1
  fi

  local name mime query response url
  name="$(basename "$file_path")"
  mime="$(file -b --mime-type "$file_path")"

  case "$mime" in
    image/png | image/jpeg | image/gif | image/webp) ;;
    *)
      echo "error: unsupported image type $mime for $file_path" >&2
      exit 1
      ;;
  esac

  query="$(
    python3 - "$name" "$mime" "$REPO_ID" <<'PY'
import sys
import urllib.parse

name, mime, repo_id = sys.argv[1], sys.argv[2], sys.argv[3]
params = urllib.parse.urlencode(
    {"name": name, "content_type": mime, "repository_id": repo_id}
)
print(params)
PY
  )"

  response="$(
    curl -fsS -X POST \
      -H "Authorization: Bearer ${TOKEN}" \
      -H "Accept: application/vnd.github+json" \
      -H "Content-Type: application/octet-stream" \
      --data-binary "@${file_path}" \
      "https://uploads.github.com/user-attachments/assets?${query}"
  )"

  url="$(jq -r '.url // empty' <<<"$response")"
  if [[ -z "$url" ]]; then
    echo "error: upload failed for $file_path: $response" >&2
    exit 1
  fi

  printf '%s' "$url"
}

PROOF_HTML="<details>
<summary>Visual proof</summary>
"

for i in "${!STEP_FILES[@]}"; do
  heading="${STEP_HEADINGS[$i]}"
  file_path="${STEP_FILES[$i]}"
  # Expand ~ in paths
  file_path="${file_path/#\~/$HOME}"
  url="$(upload_image "$file_path")"
  PROOF_HTML+="
### ${heading}
<img alt=\"${heading}\" src=\"${url}\" width=\"320\" />
"
done

PROOF_HTML+="
</details>"

CURRENT_BODY="$(gh pr view "$PR_NUMBER" --json body --jq .body)"
NEW_BODY=""

PROOF_FILE="$(mktemp)"
BODY_IN_FILE="$(mktemp)"
BODY_FILE="$(mktemp)"
trap 'rm -f "$BODY_FILE" "$PROOF_FILE" "$BODY_IN_FILE"' EXIT
printf '%s' "$PROOF_HTML" >"$PROOF_FILE"
printf '%s' "$CURRENT_BODY" >"$BODY_IN_FILE"

if grep -q '<summary>Visual proof</summary>' <<<"$CURRENT_BODY"; then
  if [[ "$REPLACE_PROOF" -eq 1 ]]; then
    NEW_BODY="$(
      python3 - "$BODY_IN_FILE" "$PROOF_FILE" <<'PY'
import re
import sys
from pathlib import Path

body = Path(sys.argv[1]).read_text()
proof = Path(sys.argv[2]).read_text()
pattern = re.compile(
    r"<details>\s*<summary>Visual proof</summary>.*?</details>",
    re.DOTALL | re.IGNORECASE,
)
if pattern.search(body):
    print(pattern.sub(proof, body, count=1))
else:
    print(body.rstrip() + "\n\n" + proof)
PY
    )"
  else
    echo "error: PR already has a Visual proof block; pass --replace-proof to overwrite it" >&2
    exit 1
  fi
else
  NEW_BODY="${CURRENT_BODY}"$'\n\n'"${PROOF_HTML}"
fi

printf '%s' "$NEW_BODY" >"$BODY_FILE"

gh pr edit "$PR_NUMBER" --body-file "$BODY_FILE" >/dev/null

echo "Updated PR #${PR_NUMBER} on ${REPO_FULL} with ${#STEP_FILES[@]} screenshot(s)."