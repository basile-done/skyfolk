#!/bin/bash
# Privacy check: run before every push. Prints every line of the repository
# that looks like it reveals a person, a home, a network or a secret.
# "MUST BE EMPTY" has to print nothing.
#
#   bash tools/privacy-check.sh            # checks the repository it lives in
#   bash tools/privacy-check.sh <folder>   # checks another folder
#
# Your own words to look for (names, host names, places, device names) go in
# a file called .privacy-local in the repository root, one extended regular
# expression per line, matched without regard to case; start a line with cs:
# to match the case exactly; lines starting with # are comments. That file is
# git-ignored and must never be committed: it is itself a list of what you
# want to keep private.
ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
cd "$ROOT" || exit 2
LOCAL="$ROOT/.privacy-local"
G() { grep -rnIE --exclude-dir=.git --exclude-dir=node_modules --exclude=.privacy-local --exclude=privacy-check.sh "$@" . | cut -c1-200; }
Gi() { G -i "$@"; }

echo "== MUST BE EMPTY =="
# network: private IPv4 ranges, MAC addresses, local host names
G '\b(10\.[0-9]{1,3}|192\.168|172\.(1[6-9]|2[0-9]|3[01]))\.[0-9]{1,3}\.[0-9]{1,3}\b|([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b'
Gi '[a-z0-9-]+\.(local|lan|home|internal)\b(:[0-9]+)?/' | grep -vE '127\.0\.0\.1|localhost'
# e-mail addresses (GitHub noreply addresses are fine)
G '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' | grep -vE 'users\.noreply\.github\.com|@(media|keyframes|font-face|supports|import|param|returns?|type|example)\b'
# paths on somebody's machine
G '\b[A-Za-z]:\\\\?Users\\|/Users/[A-Za-z]|/home/[a-z][a-z0-9_-]*/|/root/|\b[A-Z]:\\\\[A-Za-z]'
# secrets
Gi '(api[_-]?key|secret|passw(or)?d|authorization|access[_-]?token|refresh[_-]?token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{8,}'
Gi 'bearer [A-Za-z0-9._-]{16,}'
G 'eyJ[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY'
# files that must not be in the repository
find . \( -name .git -o -name node_modules \) -prune -o \( -name '*.bundle' -o -name '*.map' -o -name '*.zip' -o -name '*.tgz' -o -name 'secrets*.yaml' -o -name '.env*' -o -name 'preview.build.html' -o \( -name '*.png' -not -path './docs/images/*.png' \) -o -name '*.jpg' \) -print | grep -vE '^\./tests/(\.build|artifacts)/'
find . -mindepth 2 -name .git -print
git ls-files 2>/dev/null | grep -E '^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
# your own words
if [ -f "$LOCAL" ]; then
  while IFS= read -r pat; do
    case "$pat" in ''|'#'*) continue;; esac
    case "$pat" in cs:*) G -e "${pat#cs:}";; *) Gi -e "$pat";; esac
  done < "$LOCAL"
else
  echo "(no .privacy-local file: only the generic rules were checked)" >&2
fi
echo "== last commit (check the author and the message) =="
git log --format='%an <%ae> | %cn <%ce>%n%B' -1 2>/dev/null | head -12
