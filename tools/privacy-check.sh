#!/bin/bash
# Privacy check: run before every push. Prints every line of the repository
# that looks like it reveals a person, a home, a network or a secret.
# "MUST BE EMPTY" has to print nothing.
#
#   bash tools/privacy-check.sh            # checks the repository it lives in
#   bash tools/privacy-check.sh <folder>   # checks another folder
#   bash tools/privacy-check.sh --commit <sha> [--range "<revs>"]
#       checks what a push sends: the tree of commit <sha> (git grep, and the
#       same file-name rules on its file list), plus the messages and the
#       author and committer e-mails of the commits in <revs> (git rev-list
#       arguments, for example "<old>..<new>" or "<new> --not --remotes";
#       default: <sha> alone). Every e-mail must be a GitHub noreply address.
#       Exits 1 when "MUST BE EMPTY" is not empty. The pre-push hook
#       (tools/pre-push, installed by npm run hooks) runs this for every push.
#
# Your own words to look for (names, host names, places, device names) go in
# a file called .privacy-local in the repository root, one extended regular
# expression per line, matched without regard to case; start a line with cs:
# to match the case exactly; lines starting with # are comments. That file is
# git-ignored and must never be committed: it is itself a list of what you
# want to keep private.
COMMIT="" RANGE=""
if [ "$1" = "--commit" ]; then
  COMMIT="$2"; shift 2
  if [ "$1" = "--range" ]; then RANGE="$2"; shift 2; fi
  [ -n "$COMMIT" ] || { echo "usage: privacy-check.sh --commit <sha> [--range <revs>]" >&2; exit 2; }
  ROOT="$(cd "$(dirname "$0")/.." && pwd)"
else
  ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
fi
cd "$ROOT" || exit 2
LOCAL="$ROOT/.privacy-local"
if [ -n "$COMMIT" ]; then
  WANT="$COMMIT"
  COMMIT=$(git rev-parse -q --verify "$WANT^{commit}") || { echo "privacy-check: no commit $WANT" >&2; exit 2; }
  # lines of the commit's tree, as path:line:text
  G() { git grep -nIE "$@" "$COMMIT" -- . ':!.privacy-local' ':!tools/privacy-check.sh' | sed "s/^$COMMIT://" | cut -c1-200; }
else
  G() { grep -rnIE --exclude-dir=.git --exclude-dir=node_modules --exclude=.privacy-local --exclude=privacy-check.sh "$@" . | cut -c1-200; }
fi
Gi() { G -i "$@"; }

# The line rules, applied to whatever G searches.
line_rules() {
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
}
# your own words, from .privacy-local
own_words() {
  if [ -f "$LOCAL" ]; then
    while IFS= read -r pat; do
      pat="${pat%$'\r'}"
      case "$pat" in ''|'#'*) continue;; esac
      case "$pat" in cs:*) G -e "${pat#cs:}";; *) Gi -e "$pat";; esac
    done < "$LOCAL"
  fi
}

if [ -z "$COMMIT" ]; then
  echo "== MUST BE EMPTY =="
  line_rules
  # files that must not be in the repository
  find . \( -name .git -o -name node_modules \) -prune -o \( -name '*.bundle' -o -name '*.map' -o -name '*.zip' -o -name '*.tgz' -o -name 'secrets*.yaml' -o -name '.env*' -o -name 'preview.build.html' -o \( -name '*.png' -not -path './docs/images/*.png' \) -o -name '*.jpg' \) -print | grep -vE '^\./tests/(\.build|artifacts)/'
  find . -mindepth 2 -name .git -print
  git ls-files 2>/dev/null | grep -E '^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
  own_words
  [ -f "$LOCAL" ] || echo "(no .privacy-local file: only the generic rules were checked)" >&2
  echo "== last commit (check the author and the message) =="
  git log --format='%an <%ae> | %cn <%ce>%n%B' -1 2>/dev/null | head -12
  exit 0
fi

# --commit: what a push sends.
[ -n "$RANGE" ] || RANGE="$COMMIT -1"
# shellcheck disable=SC2086  # RANGE is a list of rev-list arguments
REVS=$(git rev-list $RANGE) || { echo "privacy-check: bad range $RANGE" >&2; exit 2; }
MSGS=$(mktemp) || exit 2
trap 'rm -f "$MSGS"' EXIT
for c in $REVS; do git log -1 --format='%B' "$c" | sed "s/^/message ${c:0:10}: /"; done > "$MSGS"

check() {
  line_rules
  # files that must not be in the repository (the same names as above)
  git ls-tree -r --name-only "$COMMIT" | grep -E '(^|/)([^/]*\.(bundle|map|zip|tgz|jpg|png)|secrets[^/]*\.yaml|\.env[^/]*|preview\.build\.html)$' | grep -vE '^docs/images/[^/]*\.png$'
  git ls-tree -r --name-only "$COMMIT" | grep -E '(^|/)\.git/|^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
  own_words
  # the commit messages, through the same line rules and words
  ( G() { grep -IE "$@" "$MSGS" | cut -c1-200; }; line_rules; own_words )
  # every author and committer: a GitHub noreply address
  for c in $REVS; do
    git log -1 --format='%ae%n%ce' "$c" | grep -vE '^[A-Za-z0-9._+-]+@users\.noreply\.github\.com$' | sed "s/^/e-mail in ${c:0:10}: /"
  done
}

echo "== MUST BE EMPTY (commit ${COMMIT:0:10}, $(echo "$REVS" | grep -c .) new commits) =="
OUT=$(check)
[ -n "$OUT" ] && echo "$OUT"
[ -f "$LOCAL" ] || echo "(no .privacy-local file: only the generic rules were checked)" >&2
[ -z "$OUT" ]
