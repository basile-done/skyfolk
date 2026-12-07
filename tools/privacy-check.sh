#!/bin/bash
# Privacy check: run before every push. Prints every line of the repository
# that looks like it reveals a person, a home, a network or a secret.
# "MUST BE EMPTY" has to print nothing.
#
#   bash tools/privacy-check.sh            # checks the repository it lives in
#   bash tools/privacy-check.sh <folder>   # checks another folder, with the
#       word list of the repository the script lives in (below)
#   bash tools/privacy-check.sh --local <file> ...   # (first, in either mode)
#       uses <file> as the word list instead; it must exist
#   bash tools/privacy-check.sh --commit <sha> [--range "<revs>"] [--rev <arg>]... [--ref <name>]...
#       checks what a push sends. <revs> are git rev-list arguments, split at
#       blanks, for example "<old>..<new>" or "<new> --not --remotes=origin";
#       --rev adds one rev-list argument as it is (the hook uses that, so
#       nothing it passes is split). Default: <sha> alone. It checks:
#       - the tree of <sha> (git grep --text), and its file list (file-name
#         rules);
#       - every line ADDED by every commit in <revs> (git log -p -m --text, so
#         a leak added and removed again within the range, or on a merged
#         side branch, or in a merge itself, is found too), and each commit's
#         file list;
#       - text files in UTF-16 (a byte-order mark, or NUL bytes between the
#         characters), decoded with iconv, in the tree and in the range;
#       - (the tree search above skips docs/images/*.png and *.webp: their
#         bytes are not text; a WebP is judged when it is added or changed,
#         as a binary file of the range, below)
#       - the text chunks (tEXt, iTXt, zTXt; their ASCII strings) of the
#         images allowed in the repository, docs/images/*.png, and of the
#         sprites (a PNG or GIF of at most 128x128 pixels, from its header;
#         GIF: comment and application extensions) of the range;
#       - any other binary file added or changed in the range, a larger
#         image included, blocks, naming it, unless its path is listed
#         (separated by blanks) in
#         SF_PRIVACY_ALLOW_BINARY for that one push, for example
#         SF_PRIVACY_ALLOW_BINARY="docs/a.pdf" git push ...;
#       - the messages, author and committer names and e-mails of those
#         commits; every e-mail must be a GitHub noreply address
#         (...@users.noreply.github.com, or noreply@github.com for commits
#         made on github.com);
#       - when <sha> is an annotated tag (a tag of a tag too): its message,
#         tagger name and tagger e-mail (the same rules), and its name;
#       - the ref names given with --ref (the pushed branch or tag).
#       Exits 1 when "MUST BE EMPTY" is not empty, 2 when the check could not
#       run (a bad commit or range, an invalid or malformed .privacy-local, no
#       .privacy-local, a step whose output is missing or inconsistent).
#       Folder mode exits 2 the same way for a missing or malformed word list. The
#       pre-push hook (tools/pre-push, installed by npm run hooks) runs this
#       for every push.
#
# Your own words to look for (names, host names, places, device names) go in
# a file called .privacy-local in the repository root, one extended regular
# expression per line, matched without regard to case; start a line with cs:
# to match the case exactly; lines starting with # are comments. That file is
# git-ignored and must never be committed: it is itself a list of what you
# want to keep private. They are matched against the file contents, the added
# lines, the commit and tag messages, the file paths, the author, committer
# and tagger names, and the ref names. The file is always the one of the
# repository the script lives in, whatever folder is checked (a .privacy-local
# inside a checked folder is neither used nor searched); in a linked worktree
# the file of the main worktree is used; --local <file> names another one. In
# both modes a missing file blocks (exit 2), unless SF_PRIVACY_NO_LOCAL=1 is
# set to check with the generic rules only. The file
# must be UTF-8 (a byte-order mark is ignored) with LF or CRLF line ends;
# blanks at the end of a line are ignored; a line that starts with a blank,
# or ends with a tab, UTF-16, NUL bytes or CR-only line ends stop the check
# (exit 2, naming the line).

# A UTF-8 locale, the same by hand and in the hook, so that -i matches
# non-ASCII words without regard to case; the caller's locale if none is
# found.
for l in C.UTF-8 C.utf8 en_US.UTF-8 en_US.utf8; do
  if [ "$(LC_ALL=$l locale charmap 2>/dev/null)" = UTF-8 ]; then export LC_ALL="$l"; break; fi
done
# git replace must not show the check other objects than the ones pushed
export GIT_NO_REPLACE_OBJECTS=1

die() { echo "privacy-check: BLOCKED: $*" >&2; exit 2; }
# a remote URL in a message without its user name and password
redact() { sed -E 's#([A-Za-z][A-Za-z0-9+.-]*://)[^/@[:space:]]*@#\1#g'; }

COMMIT="" RANGE=() REFS=() GIVEN=""
usage() { echo "usage: privacy-check.sh [--local <file>] [<folder>] | [--local <file>] --commit <sha> [--range <revs>] [--rev <arg>]... [--ref <name>]..." >&2; exit 2; }
# the repository the script lives in: its word list is used whatever is checked
REPO="$(cd "$(dirname "$0")/.." && pwd)" || exit 2
if [ "$1" = "--local" ]; then
  [ $# -ge 2 ] && [ -n "$2" ] || usage
  GIVEN="$2"; shift 2
  case "$GIVEN" in /*|[A-Za-z]:[/\\]*) ;; *) GIVEN="$PWD/$GIVEN";; esac
fi
if [ "$1" = "--commit" ]; then
  [ $# -ge 2 ] || usage
  COMMIT="$2"; shift 2
  while [ $# -gt 0 ]; do
    [ $# -ge 2 ] || usage
    case "$1" in
      --range) read -r -a words <<< "$2"; RANGE+=("${words[@]}");;
      --rev) RANGE+=("$2");;
      --ref) REFS+=("$2");;
      *) usage;;
    esac
    shift 2
  done
  [ -n "$COMMIT" ] || usage
  ROOT="$REPO"
else
  [ $# -le 1 ] || usage
  ROOT="${1:-$REPO}"
fi

# .privacy-local: the one given with --local, else the repository's (this
# worktree, else the main worktree), never the checked folder's
if [ -n "$GIVEN" ]; then
  [ -f "$GIVEN" ] || { echo "privacy-check: BLOCKED: the word list given with --local is not a file" >&2; exit 2; }
  LOCAL="$GIVEN" WHERE="the file given with --local"
else
  LOCAL="$REPO/.privacy-local" WHERE="$REPO and in its main worktree"
  if [ ! -f "$LOCAL" ] && common=$(git -C "$REPO" rev-parse --path-format=absolute --git-common-dir 2>/dev/null) && main=$(cd "$common/.." 2>/dev/null && pwd) && [ -f "$main/.privacy-local" ]; then
    LOCAL="$main/.privacy-local"
  fi
fi
cd "$ROOT" || exit 2
# the word list's path inside the checked folder, if it is there: never
# searched, so its contents are never printed
SELF=""
if [ -f "$LOCAL" ]; then
  ldir=$(cd "$(dirname "$LOCAL")" && pwd -P) && here=$(pwd -P) && case "$ldir/" in "$here"/*) SELF="./${ldir#"$here"}/$(basename "$LOCAL")"; SELF="${SELF/.\/\//./}";; esac
fi
if [ ! -f "$LOCAL" ]; then
  if [ "$SF_PRIVACY_NO_LOCAL" = 1 ]; then
    echo "(SF_PRIVACY_NO_LOCAL=1 and no .privacy-local: only the generic rules are checked)" >&2
  else
    echo "privacy-check: BLOCKED: no .privacy-local (looked in $WHERE)," >&2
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
TAB=$(printf '\t')

# .privacy-local, checked and cleaned once: $TMP/words holds
# "<line number><tab><pattern>" for every pattern line. Its contents are never
# printed, only line numbers.
: > "$TMP/words"
if [ -f "$LOCAL" ]; then
  case "$(head -c 2 "$LOCAL" | od -An -tx1 | tr -d ' \n')" in
    fffe|feff) die ".privacy-local is UTF-16; save it as UTF-8";;
  esac
  [ "$(LC_ALL=C tr -d '\000' < "$LOCAL" | wc -c)" -eq "$(wc -c < "$LOCAL")" ] || die ".privacy-local contains NUL bytes; save it as UTF-8 text"
  n=0
  while IFS= read -r pat || [ -n "$pat" ]; do
    n=$((n + 1))
    [ "$n" -eq 1 ] && pat="${pat#$'\xef\xbb\xbf'}"
    pat="${pat%$'\r'}"
    case "$pat" in *$'\r'*) die "line $n of .privacy-local contains a carriage return: the file has CR-only line ends (or a stray CR); save it with LF or CRLF line ends";; esac
    while [ "${pat% }" != "$pat" ]; do pat="${pat% }"; done
    case "$pat" in ''|'#'*) continue;; esac
    body="${pat#cs:}"
    case "$body" in
      ''|' '*|"$TAB"*|*"$TAB") die "line $n of .privacy-local starts with a blank, ends with a tab or is empty after cs:, so it would not match what you mean; fix that line";;
    esac
    printf '%s\t%s\n' "$n" "$pat" >> "$TMP/words"
  done < "$LOCAL"
fi

# G <grep options and pattern>: searches the current source ($SRC) and prints
# its hits. tree: the tree of $COMMIT; work: the working tree; any other
# value: the located list $TMP/<SRC> (one text per line) whose line n is
# described by line n of $TMP/<SRC>.loc. A search that fails (exit status
# above 1, for example an invalid pattern) is recorded and makes the whole
# check fail: it never counts as "no hit". With EX set (an extended regular
# expression), the hits that end in a match of EX are dropped: the rules
# that set it search with -o, so each match is judged on its own, not the
# whole line.
G() {
  local out st
  case "$SRC" in
    tree) out=$(git grep --no-column -naE "$@" "$COMMIT" -- . ':!.privacy-local' ':!tools/privacy-check.sh' ':(exclude,glob)docs/images/*.png' ':(exclude,glob)docs/images/*.webp' 2>/dev/null); st=$? ;;
    work) out=$(grep -rnIE --exclude-dir=.git --exclude-dir=node_modules --exclude=.privacy-local --exclude=privacy-check.sh "$@" . 2>/dev/null); st=$?
          [ -n "$SELF" ] && [ -n "$out" ] && out=$(printf '%s\n' "$out" | SELF="$SELF:" awk 'index($0, ENVIRON["SELF"]) != 1') ;;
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
  [ -n "$EX" ] && [ -n "$out" ] && out=$(printf '%s\n' "$out" | grep -viE "$EX")
  [ -n "$out" ] || return 0
  case "$SRC" in
    tree) printf '%s\n' "$out" | sed "s/^$COMMIT://" ;;
    work) printf '%s\n' "$out" ;;
    *) printf '%s\n' "$out" | awk 'NR == FNR { loc[FNR] = $0; next } { n = $0; sub(/:.*/, "", n); sub(/^[0-9]+:/, ""); print loc[n] ": " $0 }' "$TMP/$SRC.loc" - ;;
  esac | LC_ALL=C tr '\000-\010\013-\037\177' '?' | cut -c1-200
}
Gi() { G -i "$@"; }
# on <source> <description> <function>...: runs the functions on that source
on() { local s="$SRC" w="$WHAT"; SRC="$1" WHAT="$2"; shift 2; for f in "$@"; do "$f"; done; SRC="$s" WHAT="$w"; }

# The line rules, applied to whatever G searches.
line_rules() {
  # network: private IPv4 ranges, MAC addresses, local host names
  G '\b(10\.[0-9]{1,3}|192\.168|172\.(1[6-9]|2[0-9]|3[01]))\.[0-9]{1,3}\.[0-9]{1,3}\b|([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b'
  EX=':localhost\.[a-z]+(:[0-9]+)?/$' Gi -o '[a-z0-9-]+\.(local|lan|home|internal)\b(:[0-9]+)?/'
  # e-mail addresses, any case (GitHub noreply addresses and the
  # documentation domains are fine; the address itself is judged, not its
  # line)
  EX=':[A-Za-z0-9._%+-]*@users\.noreply\.github\.com$|:noreply@github\.com$|:[^:]*@(example\.(com|org|net)|(media|keyframes|font-face|supports|import|param|returns?|type)\.[^:]*)$' \
    G -o '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
  # paths on somebody's machine
  G '\b[A-Za-z]:\\\\?Users\\|/Users/[A-Za-z]|/home/[a-z][a-z0-9_-]*/|/root/|\b[A-Z]:\\\\[A-Za-z]'
  # secrets
  Gi '(api[_-]?key|secret|passw(or)?d|authorization|access[_-]?token|refresh[_-]?token)["'"'"' ]*[:=] *["'"'"'][^"'"'"']{8,}'
  Gi 'bearer [A-Za-z0-9._-]{16,}'
  G 'eyJ[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY'
}
# the file-name rules, applied to a list of paths
name_rules() {
  # (a PNG is judged by its contents: see the images below)
  G '(^|/)([^/]*\.(bundle|map|zip|tgz|jpg)|secrets[^/]*\.yaml|\.env[^/]*|preview\.build\.html)$'
  G '(^|/)\.git/|^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
}
# your own words, from .privacy-local
own_words() {
  local n pat
  while IFS="$TAB" read -r n pat; do
    CUR="line $n of .privacy-local"
    case "$pat" in cs:*) G -e "${pat#cs:}";; *) Gi -e "$pat";; esac
  done < "$TMP/words"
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
located() { awk -F'\t' -v t="$TMP/$1" -v l="$TMP/$1.loc" '{ loc = $1; sub(/^[^\t]*\t/, ""); print >> t; print loc >> l }' || die "could not build the list $1"; : >> "$TMP/$1"; : >> "$TMP/$1.loc"; }

if [ -z "$COMMIT" ]; then
  echo "== MUST BE EMPTY =="
  SRC=work
  line_rules
  # files that must not be in the repository
  find . \( -name .git -o -name node_modules \) -prune -o \( -name '*.bundle' -o -name '*.map' -o -name '*.zip' -o -name '*.tgz' -o -name 'secrets*.yaml' -o -name '.env*' -o -name 'preview.build.html' -o -name '*.jpg' \) -print | grep -vE '^\./tests/(\.build|artifacts)/'
  find . -mindepth 2 -name .git -print
  git ls-files 2>/dev/null | grep -E '^(node_modules|tests/\.build|tests/artifacts)/|^\.privacy-local$'
  own_words
  # your own words in the file paths
  git -c core.quotepath=false ls-files --cached --others --exclude-standard 2>/dev/null | awk '{ print "path\t" $0 }' | located paths
  on paths "the file paths" own_words
  fails
  echo "== last commit (check the author and the message) =="
  git log --no-show-signature --format='%an <%ae> | %cn <%ce>%n%B' -1 2>/dev/null | head -12
  exit 0
fi

# --commit: what a push sends.
OBJ=$(git rev-parse -q --verify "$COMMIT") || { echo "privacy-check: no commit $COMMIT" >&2; exit 2; }
COMMIT=$(git rev-parse -q --verify "$OBJ^{commit}") || { echo "privacy-check: no commit $OBJ" >&2; exit 2; }
[ ${#RANGE[@]} -gt 0 ] || RANGE=("$COMMIT" -1)
MAILOK='^([A-Za-z0-9._+-]+@users\.noreply\.github\.com|noreply@github\.com)$'
SEP=$(printf '\001')
US=$(printf '\037')
EMPTY=$(git hash-object -t tree /dev/null) || exit 2
BAD="$TMP/badmail"; : > "$BAD"
HITS="$TMP/hits"; : > "$HITS"
for f in msgs names added paths utf16 pngtext; do : > "$TMP/$f"; : > "$TMP/$f.loc"; done
# the paths approved for this push only, one per line
read -r -a approved <<< "$SF_PRIVACY_ALLOW_BINARY"
printf '%s\n' "${approved[@]}" > "$TMP/approved" || die "could not write the approved paths"
export SF_APPROVED="$TMP/approved"
# shared by the awk programs: the allowed images, and the files whose
# contents are not searched as they are (the list itself, the check itself,
# the images, the approved binaries)
AWKLIB='
  function allowed(p) { return p ~ /^docs\/images\/[^\/]*\.png$/ }
  function approved(p,   l) { if (!aploaded) { while ((getline l < ENVIRON["SF_APPROVED"]) > 0) if (l != "") ap[l] = 1; aploaded = 1 } return p in ap }
  function skip(p) { return p == ".privacy-local" || p == "tools/privacy-check.sh" || allowed(p) || approved(p) }
'

# annotated tags (a tag of a tag too): message, tagger, name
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

# commits already public before this check existed, accepted as they are
# (docs/DECISIONS.md): left out of every range, so a push to a new remote
# does not block on them
for pub in 11e78c829af9492e5063263a2484c5776bb92535; do
  # first, so a later --not in the range cannot flip it into an include
  git cat-file -e "$pub^{commit}" 2>/dev/null && RANGE=("^$pub" "${RANGE[@]}")
done
N=$(git rev-list --count "${RANGE[@]}" 2>/dev/null) || { echo "privacy-check: bad range $(printf '%s ' "${RANGE[@]}" | redact)" >&2; exit 2; }
LOG=(git -c core.quotepath=false log --no-show-signature --no-color --no-relative --no-ext-diff --no-textconv --no-renames -m --root)

# 1. messages, authors and committers, in one pass
"${LOG[@]}" --no-patch --format="%x01%H%x1f%ae%x1f%ce%x1f%an%x1f%cn%n%B" "${RANGE[@]}" > "$TMP/log" || die "git log failed (messages)"
MAILOK="$MAILOK" awk -v m="$SEP" -v fs="$US" -v d="$TMP/" '
  index($0, m) == 1 {
    k++; split(substr($0, 2), f, fs); c = substr(f[1], 1, 10)
    if (f[2] !~ ENVIRON["MAILOK"]) print "e-mail of the author of " c ": " f[2] >> (d "badmail")
    if (f[3] !~ ENVIRON["MAILOK"]) print "e-mail of the committer of " c ": " f[3] >> (d "badmail")
    print f[4] >> (d "names"); print "author of " c >> (d "names.loc")
    print f[5] >> (d "names"); print "committer of " c >> (d "names.loc")
    next
  }
  { print >> (d "msgs"); print "message " c >> (d "msgs.loc") }
  END { print k + 0 > (d "log.count") }
' "$TMP/log" || die "could not read the messages (awk failed)"
[ "$(cat "$TMP/log.count")" = "$N" ] || die "the messages of the $N commits could not be read consistently"

# 2. every added line of every commit (each parent of a merge too), binary
# files as text
"${LOG[@]}" -p --text --src-prefix=a/ --dst-prefix=b/ --format="%x01%H" "${RANGE[@]}" > "$TMP/diff" || die "git log failed (added lines)"
LC_ALL=C awk -v m="$SEP" -v d="$TMP/" "$AWKLIB"'
  index($0, m) == 1 { c = substr($0, 2, 10); h = 0; k++; next }
  /^diff / { h = 0; p = ""; old = ""; files++; next }
  !h && /^--- / { old = substr($0, 5); sub(/^"?a\//, "", old); next }
  !h && /^\+\+\+ / { p = substr($0, 5); if (p == "/dev/null") p = old; else sub(/^"?b\//, "", p); next }
  /^@@/ { h = 1; next }
  h && /^\+/ {
    if (!skip(p)) { print substr($0, 2) >> (d "added"); print "added in " c " " p >> (d "added.loc"); n++ }
    # a UTF-16 byte-order mark without NUL bytes: decoded below
    if (/^\+(\377\376|\376\377)/) print c "\t" p >> (d "bom")
  }
  END { print k + 0, files + 0, n + 0 > (d "diff.count") }
' "$TMP/diff" || die "could not read the added lines (awk failed)"
rm -f "$TMP/diff"
: >> "$TMP/bom"

# 3. each commit's file list, its binary files and the blobs to decode
"${LOG[@]}" --raw --numstat --no-abbrev --format="%x01%H" "${RANGE[@]}" > "$TMP/files" || die "git log failed (file lists)"
awk -F'\t' -v m="$SEP" -v d="$TMP/" "$AWKLIB"'
  BEGIN { while ((getline l < (d "bom")) > 0) bom[l] = 1 }
  index($0, m) == 1 { c = substr($0, 2, 10); full = substr($0, 2); split("", st); split("", bl); k++; next }
  /^:/ {
    raw++; split($1, a, " ")
    if (substr(a[5], 1, 1) != "D") {
      print $2 >> (d "paths"); print "path in " c >> (d "paths.loc")
      st[$2] = 1; bl[$2] = a[4]
      if (allowed($2)) print a[4] "\t" $2 " (in " c ")\timage" >> (d "blobs")
      if ((c "\t" $2) in bom) print a[4] "\t" $2 " (in " c ")\ttext" >> (d "blobs")
    }
    next
  }
  NF == 3 && $1 ~ /^([0-9]+|-)$/ && $2 ~ /^([0-9]+|-)$/ {
    if (!($3 in st)) next
    if ($1 == "-") { if (!allowed($3)) print bl[$3] "\t" $3 " (in " c ")\t" (approved($3) ? "approved" : "binary") >> (d "blobs") }
    else if (!skip($3)) want += $1
  }
  END { print k + 0, raw + 0, want + 0 > (d "files.count") }
' "$TMP/files" || die "could not read the file lists (awk failed)"
rm -f "$TMP/files"
read -r dk dfiles dadded < "$TMP/diff.count" && read -r fk fraw fwant < "$TMP/files.count" || die "the counts of the range are missing"
[ "$dk" -ge "$N" ] && [ "$fk" -ge "$N" ] || die "the diffs of the $N commits could not be read ($dk, $fk)"
[ "$dfiles" -eq "$fraw" ] || die "the added lines and the file lists of the range do not agree ($dfiles and $fraw files)"
[ "$dadded" -ge "$fwant" ] || die "only $dadded of the $fwant added lines of the range could be read"

# 4. the tree of the pushed commit: its file list, its images and its UTF-16
# files
git -c core.quotepath=false ls-tree -r --full-tree "$COMMIT" > "$TMP/tree" || die "git ls-tree failed"
git -c core.quotepath=false diff-tree -r --no-renames --numstat "$EMPTY" "$COMMIT" > "$TMP/treebin" || die "git diff-tree failed"
if [ "$(git rev-parse "$COMMIT^{tree}")" != "$EMPTY" ] && [ ! -s "$TMP/tree" ]; then die "the file list of $COMMIT is empty"; fi
awk -F'\t' -v d="$TMP/" -v c="${COMMIT:0:10}" "$AWKLIB"'
  NR == FNR { split($1, a, " "); if (a[2] == "blob") { bl[$2] = a[3]; if (allowed($2)) print a[3] "\t" $2 " (in the tree of " c ")\timage" >> (d "blobs") }
              print $2 >> (d "paths"); print "path in " c >> (d "paths.loc"); next }
  $1 == "-" && ($3 in bl) && !allowed($3) { print bl[$3] "\t" $3 " (in the tree of " c ")\ttree" >> (d "blobs") }
' "$TMP/tree" "$TMP/treebin" || die "could not read the tree (awk failed)"
: >> "$TMP/blobs"
LC_ALL=C git grep -I -l -E $'^(\xff\xfe|\xfe\xff)' "$COMMIT" -- . ':!.privacy-local' 2>/dev/null | sed "s/^$COMMIT://" > "$TMP/treebom"
awk -F'\t' -v d="$TMP/" -v c="${COMMIT:0:10}" 'NR == FNR { bl[$2] = substr($1, index($1, "blob ") + 5); next } $0 in bl { print bl[$0] "\t" $0 " (in the tree of " c ")\ttext" >> (d "blobs") }' "$TMP/tree" "$TMP/treebom" || die "could not read the tree (awk failed)"

# 5. the blobs found above, once each: UTF-16 text is decoded and searched;
# the images' text chunks are searched; any other binary file of the range
# blocks unless it is approved for this push
# kind <blob>: utf16 (with the iconv encoding), text, or binary
kind() {
  git cat-file blob "$1" 2>/dev/null | head -c 8000 > "$TMP/head" || true
  local b; b=$(head -c 4 "$TMP/head" | od -An -tx1 | tr -d ' \n')
  case "$b" in
    fffe*|feff*) echo "utf16 UTF-16"; return;;
    ??00??00|??00) [ "${b:0:2}" != 00 ] && { echo "utf16 UTF-16LE"; return; };;
    00??00??|00??) [ "${b:2:2}" != 00 ] && { echo "utf16 UTF-16BE"; return; };;
  esac
  if [ "$(LC_ALL=C tr -d '\000' < "$TMP/head" | wc -c)" -eq "$(wc -c < "$TMP/head")" ]; then echo text; else echo "binary $b"; fi
}
INSPECT="inspect this file and get the maintainer's approval before allowing it (then SF_PRIVACY_ALLOW_BINARY=\"<path>\" for that one push)"
export INSPECT
awk -F'\t' '!seen[$1 FS $3]++' "$TMP/blobs" > "$TMP/blobs1"
: > "$TMP/images"
while IFS="$TAB" read -r blob where how; do
  if [ "$how" = image ]; then printf '%s\t%s\timage\n' "$blob" "$where" >> "$TMP/images"; continue; fi
  set -- $(kind "$blob")
  case "$1" in
    utf16)
      if command -v iconv > /dev/null && git cat-file blob "$blob" | iconv -f "$2" -t UTF-8 > "$TMP/dec" 2>/dev/null; then
        awk -v w="$where" -v d="$TMP/" '{ sub(/\r$/, ""); print >> (d "utf16"); print "UTF-16 text of " w >> (d "utf16.loc") }' "$TMP/dec" || die "could not read a decoded file (awk failed)"
      else
        echo "UTF-16 text that could not be decoded (save it as UTF-8): $where" >> "$HITS"
      fi;;
    text) ;; # marked binary by .gitattributes, but text: searched with the added lines
    *)
      case "$how" in
        binary)
          case "$2" in
            # a PNG or GIF: a sprite of at most 128x128 pixels passes after its text scan (below)
            89504e47|47494638) printf '%s\t%s\tsprite\n' "$blob" "$where" >> "$TMP/images";;
            *) echo "binary file: $where: $INSPECT" >> "$HITS";;
          esac;;
        approved) echo "(binary file approved for this push by SF_PRIVACY_ALLOW_BINARY: $where)" >&2;;
      esac;;
  esac
done < "$TMP/blobs1"
# the images: the printable runs of each PNG tEXt, iTXt and zTXt chunk and of
# each GIF comment and application extension (XMP), one per line, without
# decompressing anything; a PNG or GIF outside docs/images must also be a
# sprite of at most 128x128 pixels
if [ -s "$TMP/images" ]; then
  awk -F'\t' '!seen[$1]++ { print $1 }' "$TMP/images" | git cat-file --batch > "$TMP/batch" || die "git cat-file failed (images)"
  LC_ALL=C od -An -v -tu1 "$TMP/batch" | LC_ALL=C awk -v list="$TMP/images" -v d="$TMP/" '
    BEGIN { FS = "\t"; while ((getline l < list) > 0) { split(l, f, "\t"); if (!(f[1] in where)) { where[f[1]] = f[2]; mode[f[1]] = f[3] } }; FS = " "
            for (i = 32; i < 256; i++) chr[i] = sprintf("%c", i); chr[127] = "" }
    function out(s) { if (s != "") { print s >> (d "pngtext"); print "text of the image " where[sha] >> (d "pngtext.loc") } }
    function bad(why) { print "image " where[sha] ": " why ": " ENVIRON["INSPECT"] >> (d "hits") }
    function sized(w, h) { if (mode[sha] == "sprite" && (w > 128 || h > 128)) bad(w "x" h " pixels, larger than a 128x128 sprite") }
    # the printable runs of b[from..to), carried on in s
    function runs(from, to,   i, v) { for (i = from; i < to; i++) { v = b[i]; if (v >= 32 && v != 127) s = s chr[v]; else { out(s); s = "" } } }
    function png(   p, len, type) {
      if (n < 24) { bad("truncated"); return }
      sized(b[16] * 16777216 + b[17] * 65536 + b[18] * 256 + b[19], b[20] * 16777216 + b[21] * 65536 + b[22] * 256 + b[23])
      for (p = 8; p + 12 <= n; p += len + 12) {
        len = b[p] * 16777216 + b[p + 1] * 65536 + b[p + 2] * 256 + b[p + 3]
        type = chr[b[p + 4]] chr[b[p + 5]] chr[b[p + 6]] chr[b[p + 7]]
        if (p + 12 + len > n) { bad("truncated"); return }
        if (type == "tEXt" || type == "iTXt" || type == "zTXt") { s = ""; runs(p + 8, p + 8 + len); out(s) }
        if (type == "IEND") { if (p + 12 != n) bad("data after the end of the image"); return }
      }
      bad("truncated (no IEND chunk)")
    }
    # flag byte -> the size of the colour table that follows it
    function table(f) { return f >= 128 ? 3 * 2 ^ (f % 8 + 1) : 0 }
    function blocks(text) { s = ""; while (p < n && b[p] != 0) { if (text) runs(p + 1, p + 1 + b[p]); p += b[p] + 1 } if (text) out(s); p++ }
    function gif(   lab) {
      if (n < 13) { bad("truncated"); return }
      sized(b[6] + 256 * b[7], b[8] + 256 * b[9])
      p = 13 + table(b[10])
      while (p < n) {
        if (b[p] == 59) { if (p + 1 != n) bad("data after the end of the image"); return }
        if (b[p] == 33) { lab = b[p + 1]; p += 2; blocks(lab == 254 || lab == 255); continue }
        if (b[p] == 44) { p += 10 + table(b[p + 9]) + 1; blocks(0); continue }
        bad("not a valid GIF file"); return
      }
      bad("truncated (no trailer)")
    }
    function image() {
      if (n >= 8 && b[0] == 137 && b[1] == 80 && b[2] == 78 && b[3] == 71) png()
      else if (mode[sha] == "sprite" && n >= 6 && b[0] == 71 && b[1] == 73 && b[2] == 70 && b[3] == 56) gif()
      else bad("not a PNG file")
      split("", b)
    }
    {
      for (j = 1; j <= NF; j++) {
        v = $j
        if (state == 0) {
          if (v != 10) { hdr = hdr chr[v]; continue }
          split(hdr, h, " "); sha = h[1]; size = h[3] + 0; hdr = ""; n = 0
          if (h[2] != "blob") bad("could not be read")
          else if (size == 0) { image(); state = 2 }
          else state = 1
        }
        else if (state == 1) { b[n++] = v; if (n == size) { image(); state = 2 } }
        else state = 0
      }
    }
  ' || die "could not read the images (awk failed)"
  rm -f "$TMP/batch"
fi

check() {
  on tree "the tree of ${COMMIT:0:10}" line_rules own_words
  on added "the added lines" line_rules own_words
  on utf16 "the UTF-16 files" line_rules own_words
  on pngtext "the image text chunks" line_rules own_words
  on msgs "the messages" line_rules own_words
  on paths "the file paths" name_rules own_words
  on names "the names" own_words
  cat "$BAD" "$HITS"
}

echo "== MUST BE EMPTY (commit ${COMMIT:0:10}, $N new commits, $(wc -l < "$TMP/added" | tr -d ' ') added lines, $(wc -l < "$TMP/paths" | tr -d ' ') paths) =="
check > "$TMP/out" || die "could not write the result of the check"
[ -f "$TMP/out" ] || die "the result of the check is missing"
cat "$TMP/out" || die "could not read the result of the check"
fails
[ ! -s "$TMP/out" ]
