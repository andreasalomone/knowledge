#!/usr/bin/env bash
# wiki-search: search the wiki for a term
# Usage: ./scripts/search.sh "query term"
# Options:
#   -f  show filenames only (default: show matching lines with context)
#   -t  filter by type: entity | concept | source | output

set -euo pipefail

WIKI_DIR="$(cd "$(dirname "$0")/.." && pwd)/wiki"
QUERY=""
FILES_ONLY=false
TYPE_FILTER=""

usage() {
  echo "Usage: $0 [-f] [-t <type>] <query>"
  echo "  -f  filenames only"
  echo "  -t  filter by frontmatter type (entity|concept|source|output)"
  exit 1
}

while getopts "ft:" opt; do
  case $opt in
    f) FILES_ONLY=true ;;
    t) TYPE_FILTER="$OPTARG" ;;
    *) usage ;;
  esac
done
shift $((OPTIND - 1))

[[ $# -eq 0 ]] && usage
QUERY="$*"

# Build file list
if [[ -n "$TYPE_FILTER" ]]; then
  MATCHES=$(grep -rl "^type: $TYPE_FILTER" "$WIKI_DIR" --include="*.md" 2>/dev/null || true)
else
  MATCHES=$(find "$WIKI_DIR" -name "*.md" 2>/dev/null || true)
fi

if [[ -z "$MATCHES" ]]; then
  echo "No wiki pages found."
  exit 0
fi

if $FILES_ONLY; then
  echo "$MATCHES" | xargs grep -li "$QUERY" 2>/dev/null | sed "s|$WIKI_DIR/||" || echo "(no matches)"
else
  echo "$MATCHES" | xargs grep -in --color=always -C 1 "$QUERY" 2>/dev/null \
    | sed "s|$WIKI_DIR/||" \
    || echo "(no matches)"
fi
