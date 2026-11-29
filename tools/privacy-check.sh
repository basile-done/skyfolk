#!/bin/bash
# Privacy check: run before every push. Prints every line of the repository
# that looks like it reveals a person, a home, a network or a secret.
# "MUST BE EMPTY" has to print nothing.
#
#   bash tools/privacy-check.sh            # checks the repository it lives in
#   bash tools/privacy-check.sh <folder>   # checks another folder
#   bash tools/privacy-check.sh --commit <sha> [--range "<revs>"] [--ref <name>]...
#       checks what a push sends. <revs> are git rev-list arguments, for
#       example "<old>..<new>" or "<new> --not --remotes=origin" (default:
#       <sha> alone). It checks:
#       - the tree of <sha> (git grep), and its file list (file-name rules);
#       - every line ADDED by every commit in <revs> (git log -p -m, so a
#         leak added and removed again within the range, or on a merged side
#         branch, is found too), and each commit's file list;
#       - the messages, author and committer names and e-mails of those
#         commits; every e-mail must be a GitHub noreply address
#         (...@users.noreply.github.com, or noreply@github.com for commits
#         made on github.com);
#       - when <sha> is an annotated tag: its message, tagger name and
#         tagger e-mail (the same rules), and its name;
#       - the ref names given with --ref (the pushed branch or tag).
#       Exits 1 when "MUST BE EMPTY" is not empty, 2 when the check could not
#       run (a bad commit or range, an invalid pattern in .privacy-local, no
#       .privacy-local). The pre-push hook (tools/pre-push, installed by
#       npm run hooks) runs this for every push.
#
# Your own words to look for (names, host names, places, device names) go in
# a file called .privacy-local in the repository root, one extended regular
# expression per line, matched without regard to case; start a line with cs:
# to match the case exactly; lines starting with # are comments. That file is
# git-ignored and must never be committed: it is itself a list of what you
# want to keep private. They are matched against the file contents, the added
# lines, the commit and tag messages, the file paths, the author, committer
# and tagger names, and the ref names. In a linked worktree the file of the
# main worktree is used. With --commit a missing file blocks (exit 2), unless
# SF_PRIVACY_NO_LOCAL=1 is set to check with the generic rules only.
COMMIT="" RANGE="" REFS=()
usage() { echo "usage: privacy-check.sh [<folder>] | --commit <sha> [--range <revs>] [--ref <name>]..." >&2; exit 2; }
if [ "$1" = "--commit" ]; then
  [ $# -ge 2 ] || usage
  COMMIT="$2"; shift 2
  while [ $# -gt 0 ]; do
    [ $# -ge 2 ] || usage
    case "$1" in
      --range) RANGE="$2";;
      --ref) REFS+=("$2");;
      *) usage;;
    esac
    shift 2
  done
  [ -n "$COMMIT" ] || usage
  ROOT="$(cd "$(dirname "$0")/.." && pwd)"
else
  ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
fi
cd "$ROOT" || exit 2

# .privacy-local: in this worktree, else in the main worktree
LOCAL="$ROOT/.privacy-local"
if [ ! -f "$LOCAL" ] && common=$(git rev-parse --git-common-dir 2>/dev/null) && main=$(cd "$common/.." 2>/dev/null && pwd) && [ -f "$main/.privacy-local" ]; then
  LOCAL="$main/.privacy-local"
fi
if [ -n "$COMMIT" ] && [ ! -f "$LOCAL" ]; then
  if [ "$SF_PRIVACY_NO_LOCAL" = 1 ]; then
    echo "(SF_PRIVACY_NO_LOCAL=1 and no .privacy-local: only the generic rules are checked)" >&2
  else
    echo "privacy-check: BLOCKED: no .privacy-local (looked in $ROOT and in the main worktree)," >&2
    echo "  so your own words cannot be checked. Create it, or, to check with the generic" >&2
    echo "  rules only, run again with SF_PRIVACY_NO_LOCAL=1 (for example" >&2
    echo "  SF_PRIVACY_NO_LOCAL=1 git push ...)." >&2
    exit 2
  fi
fi

TMP=$(mktemp -d) || exit 2
trap 'rm -rf "$TMP"' EXIT
FAILS="$TMP/fails"; : > "$FAILS"
CUR="a built-in rule"
WHAT="the working tree"

# G <grep options and pattern>: searches the current source ($SRC) and prints
# its hits. tree: the tree of $COMMIT; work: the working tree; any other
# value: the located list $TMP/<SRC> (one text per line) whose line n is
# described by line n of $TMP/<SRC>.loc. A search that fails (exit status
# above 1, for example an invalid pattern) is recorded and makes the whole
# check fail: it never counts as "no hit".
G() {
  local out st
  case "$SRC" in
    tree) out=$(git grep -nIE "$@" "$COMMIT" -- . ':!.privacy-local' ':!tools/privacy-check.sh' 2>/dev/null); st=$? ;;
    work) out=$(grep -rnIE --exclude-dir=.git --exclude-dir=node_modules --exclude=.privacy-local --exclude=privacy-check.sh "$@" . 2>/dev/null); st=$? ;;
    *) out=$(grep -naE "$@" "$TMP/$SRC" 2>/dev/null); st=$? ;;
  esac
  if [ "$st" -gt 1 ]; then
    if [ "$CUR" = "a built-in rule" ]; then
      echo "privacy-check: a built-in rule failed to search $WHAT (grep exit status $st)" >> "$FAILS"
    else
      echo "privacy-check: $CUR is not a valid extended regular expression (the search failed); fix that line" >> "$FAILS"
    fi
    return 0
  fi
  [ -n "$out" ] || return 0
  case "$SRC" in
    tree) printf '%s\n' "$out" | sed "s/^$COMMIT://" ;;
    work) printf '%s\n' "$out" ;;
    *) printf '%s\n' "$out" | awk 'NR == FNR { loc[FNR] = $0; next } { n = $0; sub(/:.*/, "", n); sub(/^[0-9]+:/, ""); print loc[n] ": " $0 }' "$TMP/$SRC.loc" - ;;
  esac | cut -c1-200
}
Gi() { G -i "$@"; }
# on <source> <description> <function>...: runs the functions on that source
on() { local s="$SRC" w="$WHAT"; SRC="$1" WHAT="$2"; shift 2; for f in "$@"; do "$f"; done; SRC="$s" WHAT="$w"; }

# The line rules, applied to whatever G searches.
line_rules() {
  # network: private IPv4 ranges, MAC addresses, local host names
  G '\b(10\.[0-9]{1,3}|192\.168|172\.(1[6-9]|2[0-9]|3[01]))\.[0-9]{1,3}\.[0-9]{1,3}\b|([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b'
  Gi '[a-z0-9-]+\.(local|lan|home|internal)\b(:[0-9]+)?/' | grep -vE '127\.0\.0\.1|localhost'
  # e-mail addresses (GitHub noreply addresses are fine)
  G '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' | grep -vE 'users\.noreply\.github\.com|(^|[^A-Za-z0-9._%+-])noreply@github\.com|@(media|keyframes|font-face|supports|import|param|returns?|type|example)\b'
  # paths on somebody's machine
  G '\b[A-Za-z]:\\\\?Users\\|/Users/[A-Za-z]|/home/[a-z][a-z0-9_-]*/|/root/|\b[A-Z]:\\\\[A-Za-z]'
  # secrets
  Gi '(api[_-]?key|secret|passw(or)?d|authorization|access[_-]?token|refresh[_-]?token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{8,}'
  Gi 'bearer [A-Za-z0-9._-]{16,}'
  G 'eyJ[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY'
}
# the file-name rules, applied to a list of paths
name_rules() {
  G '(^|/)([^/]*\.(bundle|map|zip|tgz|jpg|png)|secrets[^/]*\.yaml|\.env[^/]*|preview\.build\.html)$' | grep -vE ': docs/images/[^/]*\.png$'
  G '(^|/)\.git/|^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
}
# your own words, from .privacy-local (the last line counts without a final
# newline too)
own_words() {
  [ -f "$LOCAL" ] || return 0
  local pat n=0
  while IFS= read -r pat || [ -n "$pat" ]; do
    n=$((n + 1))
    pat="${pat%$'\r'}"
    case "$pat" in ''|'#'*) continue;; esac
    CUR="line $n of .privacy-local"
    case "$pat" in cs:*) G -e "${pat#cs:}";; *) Gi -e "$pat";; esac
  done < "$LOCAL"
  CUR="a built-in rule"
}
# fails: prints the recorded search failures (once each) and exits 2
fails() {
  [ -s "$FAILS" ] || return 0
  awk '!seen[$0]++' "$FAILS" >&2
  echo "privacy-check: BLOCKED: the check could not run completely (see above)." >&2
  exit 2
}
# located list <name>, from "<location>\t<text>" lines on stdin
located() { awk -F'\t' -v t="$TMP/$1" -v l="$TMP/$1.loc" '{ loc = $1; sub(/^[^\t]*\t/, ""); print >> t; print loc >> l }'; : >> "$TMP/$1"; : >> "$TMP/$1.loc"; }

if [ -z "$COMMIT" ]; then
  echo "== MUST BE EMPTY =="
  SRC=work
  line_rules
  # files that must not be in the repository
  find . \( -name .git -o -name node_modules \) -prune -o \( -name '*.bundle' -o -name '*.map' -o -name '*.zip' -o -name '*.tgz' -o -name 'secrets*.yaml' -o -name '.env*' -o -name 'preview.build.html' -o \( -name '*.png' -not -path './docs/images/*.png' \) -o -name '*.jpg' \) -print | grep -vE '^\./tests/(\.build|artifacts)/'
  find . -mindepth 2 -name .git -print
  git ls-files 2>/dev/null | grep -E '^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
  own_words
  # your own words in the file paths
  git -c core.quotepath=false ls-files --cached --others --exclude-standard 2>/dev/null | sed 's/^/path\t/' | located paths
  on paths "the file paths" own_words
  [ -f "$LOCAL" ] || echo "(no .privacy-local file: only the generic rules were checked)" >&2
  fails
  echo "== last commit (check the author and the message) =="
  git log --format='%an <%ae> | %cn <%ce>%n%B' -1 2>/dev/null | head -12
  exit 0
fi

# --commit: what a push sends.
OBJ=$(git rev-parse -q --verify "$COMMIT") || { echo "privacy-check: no commit $COMMIT" >&2; exit 2; }
COMMIT=$(git rev-parse -q --verify "$OBJ^{commit}") || { echo "privacy-check: no commit $OBJ" >&2; exit 2; }
[ -n "$RANGE" ] || RANGE="$COMMIT -1"
MAILOK='^([A-Za-z0-9._+-]+@users\.noreply\.github\.com|noreply@github\.com)$'
SEP=$(printf '\001')
BAD="$TMP/badmail"; : > "$BAD"

# annotated tags (a tag of a tag too): message, tagger, name
: > "$TMP/msgs"; : > "$TMP/msgs.loc"; : > "$TMP/names"; : > "$TMP/names.loc"
o="$OBJ"
while [ "$(git cat-file -t "$o" 2>/dev/null)" = tag ]; do
  body=$(git cat-file tag "$o") || exit 2
  hdr=$(printf '%s\n' "$body" | sed '/^$/q')
  tname=$(printf '%s\n' "$hdr" | sed -n 's/^tag //p')
  tagger=$(printf '%s\n' "$hdr" | sed -n 's/^tagger //p')
  printf 'tag name\t%s\n' "$tname" | located names
  if [ -n "$tagger" ]; then
    printf 'tagger of tag %s\t%s\n' "$tname" "${tagger%% <*}" | located names
    mail=$(printf '%s\n' "$tagger" | sed -n 's/.*<\([^>]*\)>.*/\1/p')
    [[ $mail =~ $MAILOK ]] || echo "e-mail of the tagger of tag $tname: $mail" >> "$BAD"
  fi
  printf '%s\n' "$body" | sed '1,/^$/d' | sed -E '/^-----BEGIN (PGP|SSH) SIGNATURE-----$/,/^-----END (PGP|SSH) SIGNATURE-----$/d' | awk -v t="$tname" '{ print "tag message " t "\t" $0 }' | located msgs
  o=$(printf '%s\n' "$hdr" | sed -n 's/^object //p')
done
for r in "${REFS[@]}"; do printf 'ref name\t%s\n' "$r" | located names; done

# shellcheck disable=SC2086  # RANGE is a list of rev-list arguments
N=$(git rev-list --count $RANGE 2>/dev/null) || { echo "privacy-check: bad range $RANGE" >&2; exit 2; }
# commit messages
# shellcheck disable=SC2086
git log --format="%x01%H%n%B" $RANGE > "$TMP/log" || exit 2
awk -v m="$SEP" 'index($0, m) == 1 { c = substr($0, 2, 10); next } { print "message " c "\t" $0 }' "$TMP/log" | located msgs
# authors and committers
# shellcheck disable=SC2086
git log --format='%H%x09%ae%x09%ce%x09%an%x09%cn' $RANGE > "$TMP/people" || exit 2
while IFS=$'\t' read -r c ae ce an cn; do
  [[ $ae =~ $MAILOK ]] || echo "e-mail in ${c:0:10}: $ae" >> "$BAD"
  [[ $ce =~ $MAILOK ]] || echo "e-mail in ${c:0:10}: $ce" >> "$BAD"
  printf 'author of %s\t%s\ncommitter of %s\t%s\n' "${c:0:10}" "$an" "${c:0:10}" "$cn" | located names
done < "$TMP/people"
# every added line of every commit (each parent of a merge too)
# shellcheck disable=SC2086
git -c core.quotepath=false log -p -m --root --no-color --no-ext-diff --no-textconv --src-prefix=a/ --dst-prefix=b/ --format="%x01%H" $RANGE > "$TMP/diff" || exit 2
awk -v m="$SEP" '
  index($0, m) == 1 { c = substr($0, 2, 10); h = 0; next }
  /^diff / { h = 0; p = ""; old = ""; next }
  !h && /^--- / { old = substr($0, 5); sub(/^"?a\//, "", old); next }
  !h && /^\+\+\+ / { p = substr($0, 5); if (p == "/dev/null") p = old; else sub(/^"?b\//, "", p); next }
  /^@@/ { h = 1; next }
  h && /^\+/ { if (p != ".privacy-local" && p != "tools/privacy-check.sh") print "added in " c " " p "\t" substr($0, 2) }
' "$TMP/diff" | located added
rm -f "$TMP/diff" "$TMP/log"
# file lists: the tree of the pushed commit, and each commit's added or
# changed files
git -c core.quotepath=false ls-tree -r --name-only "$COMMIT" | sed "s/^/path in ${COMMIT:0:10}\t/" | located paths
# shellcheck disable=SC2086
git -c core.quotepath=false log -m --root --no-renames --diff-filter=d --name-only --format="%x01%H" $RANGE > "$TMP/files" || exit 2
awk -v m="$SEP" 'index($0, m) == 1 { c = substr($0, 2, 10); next } NF { print "path in " c "\t" $0 }' "$TMP/files" | located paths

check() {
  on tree "the tree of ${COMMIT:0:10}" line_rules own_words
  on added "the added lines" line_rules own_words
  on msgs "the messages" line_rules own_words
  on paths "the file paths" name_rules own_words
  on names "the names" own_words
  cat "$BAD"
}

echo "== MUST BE EMPTY (commit ${COMMIT:0:10}, $N new commits, $(wc -l < "$TMP/added") added lines, $(wc -l < "$TMP/paths") paths) =="
check > "$TMP/out"
cat "$TMP/out"
fails
[ ! -s "$TMP/out" ]
