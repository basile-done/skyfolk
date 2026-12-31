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
#       - text files in UTF-16 or UTF-32 (a byte-order mark, or NUL bytes
#         between the characters), decoded with iconv, in the tree and in
#         the range; one that decodes to control characters is a binary file;
#       - (the tree search above skips docs/images/*.png and *.webp: their
#         bytes are not text; a WebP is judged when it is added or changed,
#         below)
#       - the structure of the images allowed in the repository,
#         docs/images/*.png, and of the sprites (a PNG or GIF of at most
#         128x128 pixels, from its header) of the range: a PNG may hold only
#         IHDR, PLTE, tRNS, IDAT and IEND chunks; a GIF only frames inside its
#         size, colour tables, graphic control and NETSCAPE2.0 looping
#         extensions; anything else (text, metadata, comments), a truncated
#         image or data after its end blocks;
#       - a new or changed docs/images/*.webp: only the VP8X, ANIM, ANMF,
#         VP8, VP8L and ALPH chunks, every frame inside its canvas, and it
#         needs approval (below) like a binary file; its bytes are not
#         searched as text;
#       - any other binary file added or changed in the range (a control
#         byte anywhere in it, whatever .gitattributes says), a larger image
#         included, blocks, naming it, unless its path is listed (separated
#         by blanks) in SF_PRIVACY_ALLOW_BINARY for that one push, for
#         example SF_PRIVACY_ALLOW_BINARY="docs/a.pdf" git push ...; an
#         approved file is still searched as text;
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
#       - the texts of the "what's on today" card and of the wiki
#         (src/about, docs/guide, tools/wiki) in the tree and in the range: a
#         new or changed one blocks until it was checked for copied material
#         and recorded (tools/text-check.mjs; it needs Node.js). Folder mode
#         lists them too, also for a clone of the wiki.
#
# Your own words to look for (names, host names, places, device names) go in
# a file called .privacy-local in the repository root, one extended regular
# expression per line, matched without regard to case; start a line with cs:
# to match the case exactly; lines starting with # are comments. A line
# "merged-name:<name>" is not a word to look for: that exact name (the whole
# name, same case) passes as the author or committer of a merge commit that is
# already on origin/main, and nowhere else. That file is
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
: > "$TMP/mergednames"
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
    case "$pat" in merged-name:*)
      body="${pat#merged-name:}"
      case "$body" in ''|' '*|"$TAB"*|*"$TAB") die "line $n of .privacy-local has no name right after merged-name:, or a blank around it; fix that line";; esac
      printf '%s\n' "$body" >> "$TMP/mergednames"; continue;;
    esac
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
# whole line. Only the first 1000 bytes of a hit are kept (the first 200
# are printed): a minified file's line of several megabytes is never held
# in a shell variable.
G() {
  local out st
  case "$SRC" in
    tree) out=$(git grep --no-column -naE "$@" "$COMMIT" -- . ':!.privacy-local' ':!tools/privacy-check.sh' ':(exclude,glob)docs/images/*.png' ':(exclude,glob)docs/images/*.webp' 2>/dev/null | cut -b1-1000; exit "${PIPESTATUS[0]}"); st=$? ;;
    work) out=$(grep -rnIE --exclude-dir=.git --exclude-dir=node_modules --exclude=.privacy-local --exclude=privacy-check.sh "$@" . 2>/dev/null | cut -b1-1000; exit "${PIPESTATUS[0]}"); st=$?
          [ -n "$SELF" ] && [ -n "$out" ] && out=$(printf '%s\n' "$out" | SELF="$SELF:" awk 'index($0, ENVIRON["SELF"]) != 1') ;;
    *) out=$(grep -naE "$@" "$TMP/$SRC" 2>/dev/null | cut -b1-1000; exit "${PIPESTATUS[0]}"); st=$? ;;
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
  # (a host label is at most 63 characters: the bound keeps -o linear on a
  # long run of letters, such as inline base64 data; the one local name let
  # through is the address Home Assistant's own documentation gives everyone)
  EX=':localhost\.[a-z]+(:[0-9]+)?/$|:homeassistant\.local/$' Gi -o '[a-z0-9-]{1,63}\.(local|lan|home|internal)(:[0-9]+)?/'
  # e-mail addresses, any case (GitHub noreply addresses and the
  # documentation domains are fine; the address itself is judged, not its
  # line)
  EX=':[A-Za-z0-9._%+-]*@users\.noreply\.github\.com$|:noreply@github\.com$|:[^:]*@example\.(com|org|net)$|:[^:]*@[0-9]+(\.[0-9]+)?x\.(png|jpe?g|gif|webp|svg|avif)$' \
    G -o '[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,}'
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
# (it often runs at the end of a pipeline, in a subshell: a failure is
# recorded in $FAILS, which stops the check at its end, never swallowed)
located() { awk -F'\t' -v t="$TMP/$1" -v l="$TMP/$1.loc" '{ loc = $1; sub(/^[^\t]*\t/, ""); print >> t; print loc >> l }' || { echo "privacy-check: could not build the list $1" >> "$FAILS"; return 1; }; : >> "$TMP/$1"; : >> "$TMP/$1.loc"; }

# texts <folder> | texts --commit <sha> <revs>...: the public texts nobody has
# checked for copied material yet; a check that cannot run is recorded
texts() {
  local out
  out=$(node "$REPO/tools/text-check.mjs" --pending "$@" 2>"$TMP/texterr") || { echo "privacy-check: the text check could not run (it needs Node.js): $(head -c 300 "$TMP/texterr")" >> "$FAILS"; return 0; }
  case "$out" in *"text check: complete") ;; *) echo "privacy-check: the text check did not finish" >> "$FAILS"; return 0;; esac
  printf '%s\n' "$out" | sed '$d'
}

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
  if [ -d src/about ] || [ -d docs/guide ] || [ -d tools/wiki ] || [ -f Home.md ]; then texts .; fi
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
for f in msgs names added paths utf16; do : > "$TMP/$f"; : > "$TMP/$f.loc"; done
# the paths approved for this push only, one per line
read -r -a approved <<< "$SF_PRIVACY_ALLOW_BINARY"
printf '%s\n' "${approved[@]}" > "$TMP/approved" || die "could not write the approved paths"
export SF_APPROVED="$TMP/approved"
# shared by the awk programs: the allowed images (judged by their structure,
# docs/images/*.png), the README animations (docs/images/*.webp: judged by
# their structure too, and a new or changed one needs approval), and the
# files whose contents are not searched as they are (the list itself, the
# check itself, those images). An approved binary is still searched.
AWKLIB='
  function allowed(p) { return p ~ /^docs\/images\/[^\/]*\.png$/ }
  function webp(p) { return p ~ /^docs\/images\/[^\/]*\.webp$/ }
  function approved(p,   l) { if (!aploaded) { while ((getline l < ENVIRON["SF_APPROVED"]) > 0) if (l != "") ap[l] = 1; aploaded = 1 } return p in ap }
  # a path of a diff header as --raw and --numstat write it: without its
  # a/ or b/ prefix, still C-quoted when git quotes it (a quote, a backslash,
  # a control character), and without the tab git adds after a name with a
  # blank
  function gitpath(s, pre) {
    sub(/\t$/, "", s)
    if (substr(s, 1, 3) == "\"" pre) return "\"" substr(s, 4)
    if (substr(s, 1, 2) == pre) return substr(s, 3)
    return s
  }
  function skip(p) { return p == ".privacy-local" || p == "tools/privacy-check.sh" || allowed(p) || webp(p) }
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

# the merge commits already on origin/main: public, so a name the word list
# gives as merged-name: passes as their author or committer (only there)
: > "$TMP/merged"
if [ -s "$TMP/mergednames" ] && git rev-parse -q --verify "refs/remotes/origin/main^{commit}" > /dev/null; then
  git rev-list --merges refs/remotes/origin/main > "$TMP/merged" || die "could not list the merge commits of origin/main"
fi

# 1. messages, authors and committers, in one pass
"${LOG[@]}" --no-patch --format="%x01%H%x1f%ae%x1f%ce%x1f%an%x1f%cn%n%B" "${RANGE[@]}" > "$TMP/log" || die "git log failed (messages)"
MAILOK="$MAILOK" awk -v m="$SEP" -v fs="$US" -v d="$TMP/" '
  BEGIN { while ((getline l < (d "merged")) > 0) pub[l] = 1; while ((getline l < (d "mergednames")) > 0) ok[l] = 1 }
  index($0, m) == 1 {
    k++; split(substr($0, 2), f, fs); c = substr(f[1], 1, 10); p = f[1] in pub
    if (f[2] !~ ENVIRON["MAILOK"]) print "e-mail of the author of " c ": " f[2] >> (d "badmail")
    if (f[3] !~ ENVIRON["MAILOK"]) print "e-mail of the committer of " c ": " f[3] >> (d "badmail")
    if (!(p && (f[4] in ok))) { print f[4] >> (d "names"); print "author of " c >> (d "names.loc") }
    if (!(p && (f[5] in ok))) { print f[5] >> (d "names"); print "committer of " c >> (d "names.loc") }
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
  !h && /^--- / { old = gitpath(substr($0, 5), "a/"); next }
  !h && /^\+\+\+ / { p = gitpath(substr($0, 5), "b/"); if (p == "/dev/null") p = old; next }
  /^@@/ { h = 1; next }
  h && /^\+/ {
    if (!skip(p)) { print substr($0, 2) >> (d "added"); print "added in " c " " p >> (d "added.loc"); n++ }
    # a UTF-16 byte-order mark without NUL bytes: decoded below
    if (/^\+(\377\376|\376\377)/) print c "\t" p >> (d "bom")
    # a control byte (a NUL included) anywhere in the file, whatever its
    # .gitattributes say: judged as a binary file below
    if (/[\000-\010\016-\037\177]/ && !((c "\t" p) in ctl)) { ctl[c "\t" p] = 1; print c "\t" p >> (d "ctl") }
  }
  END { print k + 0, files + 0, n + 0 > (d "diff.count") }
' "$TMP/diff" || die "could not read the added lines (awk failed)"
rm -f "$TMP/diff"
: >> "$TMP/bom"; : >> "$TMP/ctl"

# 3. each commit's file list, its binary files and the blobs to decode
"${LOG[@]}" --raw --numstat --no-abbrev --format="%x01%H" "${RANGE[@]}" > "$TMP/files" || die "git log failed (file lists)"
awk -F'\t' -v m="$SEP" -v d="$TMP/" "$AWKLIB"'
  BEGIN { while ((getline l < (d "bom")) > 0) bom[l] = 1; while ((getline l < (d "ctl")) > 0) ctl[l] = 1 }
  index($0, m) == 1 { c = substr($0, 2, 10); full = substr($0, 2); split("", st); split("", bl); k++; next }
  /^:/ {
    # a type change (a file to a symbolic link, say) is a deletion and an
    # addition in the diffs: two of them
    raw++; split($1, a, " "); if (substr(a[5], 1, 1) == "T") raw++
    if (substr(a[5], 1, 1) != "D") {
      print $2 >> (d "paths"); print "path in " c >> (d "paths.loc")
      st[$2] = 1; bl[$2] = a[4]
      # a symbolic link or a submodule: its target was read with the added
      # lines, unless it sits where an image belongs (those are not searched)
      if (a[2] !~ /^100/) { if (allowed($2) || webp($2)) print "not a regular file: " $2 " (in " c "), where an image belongs: " ENVIRON["INSPECT"] >> (d "hits"); next }
      if (allowed($2)) print a[4] "\t" $2 " (in " c ")\timage" >> (d "blobs")
      else if (webp($2)) print a[4] "\t" $2 " (in " c ")\t" (approved($2) ? "webp-approved" : "webp") >> (d "blobs")
      else if ((c "\t" $2) in ctl) print a[4] "\t" $2 " (in " c ")\t" (approved($2) ? "approved" : "binary") >> (d "blobs")
      if ((c "\t" $2) in bom) print a[4] "\t" $2 " (in " c ")\ttext" >> (d "blobs")
    }
    next
  }
  NF == 3 && $1 ~ /^([0-9]+|-)$/ && $2 ~ /^([0-9]+|-)$/ {
    if (!($3 in st)) next
    if ($1 == "-") { if (!allowed($3) && !webp($3)) print bl[$3] "\t" $3 " (in " c ")\t" (approved($3) ? "approved" : "binary") >> (d "blobs") }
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
  $1 == "-" && ($3 in bl) && !allowed($3) && !webp($3) { print bl[$3] "\t" $3 " (in the tree of " c ")\ttree" >> (d "blobs") }
' "$TMP/tree" "$TMP/treebin" || die "could not read the tree (awk failed)"
: >> "$TMP/blobs"
# the tree's text files with a UTF-16 byte-order mark or a control byte: a
# file that is UTF-16 or UTF-32 without NUL bytes is decoded and searched
LC_ALL=C git grep -I -l -E $'^(\xff\xfe|\xfe\xff)|[\x01-\x08\x0e-\x1f\x7f]' "$COMMIT" -- . ':!.privacy-local' > "$TMP/treebom" 2>/dev/null
[ $? -le 1 ] || die "git grep failed (the tree's UTF-16 files)"
sed -i "s/^$COMMIT://" "$TMP/treebom" || die "could not read the tree's UTF-16 files"
awk -F'\t' -v d="$TMP/" -v c="${COMMIT:0:10}" "$AWKLIB"'NR == FNR { bl[$2] = substr($1, index($1, "blob ") + 5); next } ($0 in bl) && !allowed($0) && !webp($0) { print bl[$0] "\t" $0 " (in the tree of " c ")\ttree" >> (d "blobs") }' "$TMP/tree" "$TMP/treebom" || die "could not read the tree (awk failed)"

# 5. the blobs found above, once each: UTF-16 and UTF-32 text is decoded and
# searched; the images are judged by their structure; any other binary file
# of the range blocks unless it is approved for this push
# kind <blob>: sets KIND to utf (with the iconv encoding), text, or binary
# (with its first four bytes); the whole blob is read, so a control byte late
# in a file counts too. A blob that cannot be read stops the check (kind runs
# in this shell, never in a subshell, so its die ends the check).
kind() {
  git cat-file blob "$1" > "$TMP/blob" 2>/dev/null || die "could not read the blob $1"
  local b; b=$(head -c 4 "$TMP/blob" | od -An -tx1 | tr -d ' \n')
  case "$b" in
    fffe0000) KIND="utf UTF-32LE"; return;;
    0000feff) KIND="utf UTF-32BE"; return;;
    fffe*) KIND="utf UTF-16LE"; return;;
    feff*) KIND="utf UTF-16BE"; return;;
    ??000000) [ "${b:0:2}" != 00 ] && { KIND="utf UTF-32LE"; return; };;
    000000??) [ "${b:6:2}" != 00 ] && { KIND="utf UTF-32BE"; return; };;
  esac
  case "$b" in
    ??00??00|??00) [ "${b:0:2}" != 00 ] && { KIND="utf UTF-16LE"; return; };;
    00??00??|00??) [ "${b:2:2}" != 00 ] && { KIND="utf UTF-16BE"; return; };;
  esac
  if plain "$TMP/blob"; then KIND=text; else KIND="binary ${b:-empty}"; fi
}
# plain <file>: true when it has no control byte other than tab, line feed,
# vertical tab, form feed and carriage return (and no NUL)
plain() { [ "$(LC_ALL=C tr -d '\000-\010\016-\037\177' < "$1" | wc -c)" -eq "$(wc -c < "$1")" ]; }
INSPECT="inspect this file and get the maintainer's approval before allowing it (then SF_PRIVACY_ALLOW_BINARY=\"<path>\" for that one push)"
export INSPECT
awk -F'\t' '!seen[$1 FS $3]++' "$TMP/blobs" > "$TMP/blobs1"
: > "$TMP/images"
while IFS="$TAB" read -r blob where how; do
  case "$how" in
    image) printf '%s\t%s\timage\n' "$blob" "$where" >> "$TMP/images"; continue;;
    webp|webp-approved)
      # a README animation: its structure is judged (below), and a new or
      # changed one needs approval
      printf '%s\t%s\twebp\n' "$blob" "$where" >> "$TMP/images"
      if [ "$how" = webp ]; then echo "binary file: $where: $INSPECT" >> "$HITS"
      else echo "(binary file approved for this push by SF_PRIVACY_ALLOW_BINARY: $where)" >&2; fi
      continue;;
  esac
  kind "$blob"; set -- $KIND
  if [ "$1" = utf ]; then
    # decoded, BOM dropped; text that decodes to control bytes is not text
    if command -v iconv > /dev/null && iconv -f "$2" -t UTF-8 < "$TMP/blob" 2>/dev/null | LC_ALL=C sed '1s/^\xef\xbb\xbf//' > "$TMP/dec" && [ "${PIPESTATUS[0]}" -eq 0 ] && plain "$TMP/dec"; then
      awk -v w="$where" -v e="${2%[LB]E}" -v d="$TMP/" '{ sub(/\r$/, ""); print >> (d "utf16"); print e " text of " w >> (d "utf16.loc") }' "$TMP/dec" || die "could not read a decoded file (awk failed)"
      continue
    fi
    # not UTF-16 or UTF-32 after all: a binary file like any other
    [ "$how" = text ] && how=binary
    set -- binary "$(head -c 4 "$TMP/blob" | od -An -tx1 | tr -d ' \n')"
  fi
  case "$1" in
    text) ;; # marked binary by .gitattributes, but text: searched with the added lines
    *)
      case "$how" in
        binary)
          case "$2" in
            # a PNG or GIF: a sprite of at most 128x128 pixels passes after its check (below)
            89504e47|47494638) printf '%s\t%s\tsprite\n' "$blob" "$where" >> "$TMP/images";;
            *) echo "binary file: $where: $INSPECT" >> "$HITS";;
          esac;;
        approved) echo "(binary file approved for this push by SF_PRIVACY_ALLOW_BINARY: $where)" >&2;;
      esac;;
  esac
done < "$TMP/blobs1"
rm -f "$TMP/blob" "$TMP/dec"
# the images, judged by their structure without decompressing anything:
# - a PNG may hold only the IHDR, PLTE, tRNS, IDAT and IEND chunks (text,
#   metadata and any other chunk blocks: strip it);
# - a GIF only image frames inside its own size, colour tables, graphic
#   control extensions and the looping extension (comments, plain text and
#   any other extension block);
# - a WebP (docs/images/*.webp) only the VP8, VP8L, VP8X, ALPH, ANIM and ANMF
#   chunks, its frames inside its canvas (EXIF, XMP, ICC profiles and any
#   other chunk block);
# - a PNG or GIF outside docs/images must also be a sprite of at most
#   128x128 pixels.
if [ -s "$TMP/images" ]; then
  awk -F'\t' '!seen[$1]++ { print $1 }' "$TMP/images" | git cat-file --batch > "$TMP/batch" || die "git cat-file failed (images)"
  LC_ALL=C od -An -v -tu1 "$TMP/batch" | LC_ALL=C awk -v list="$TMP/images" -v d="$TMP/" '
    BEGIN { FS = "\t"; while ((getline l < list) > 0) { split(l, f, "\t"); if (!(f[1] in where) || (f[3] == "sprite" && mode[f[1]] != "sprite")) { where[f[1]] = f[2]; mode[f[1]] = f[3] } }; FS = " "
            for (i = 32; i < 127; i++) chr[i] = sprintf("%c", i) }
    function bad(why) { print "image " where[sha] ": " why ": " ENVIRON["INSPECT"] >> (d "hits") }
    function sized(w, h) { if (mode[sha] == "sprite" && (w > 128 || h > 128)) bad(w "x" h " pixels, larger than a 128x128 sprite") }
    function u32(p) { return b[p] * 16777216 + b[p + 1] * 65536 + b[p + 2] * 256 + b[p + 3] }
    function le(p, k,   v, i) { v = 0; for (i = k - 1; i >= 0; i--) v = v * 256 + b[p + i]; return v }
    function name(p,   i, s) { s = ""; for (i = p; i < p + 4; i++) s = s ((b[i] in chr) ? chr[b[i]] : "?"); return s }
    function png(   p, len, type, seen) {
      if (n < 33) { bad("truncated"); return }
      if (name(12) != "IHDR") { bad("its first chunk is not IHDR"); return }
      sized(u32(16), u32(20))
      for (p = 8; p + 12 <= n; p += len + 12) {
        len = u32(p); type = name(p + 4)
        if (p + 12 + len > n) { bad("truncated"); return }
        if ((type == "PLTE" && len > 768) || (type == "tRNS" && len > 256) || (type == "IHDR" && len != 13)) bad("a " type " chunk of " len " bytes, larger than it can be")
        if (type !~ /^(IHDR|PLTE|tRNS|IDAT|IEND)$/ && !(type in seen)) { seen[type] = 1; bad("a " type " chunk (only IHDR, PLTE, tRNS, IDAT and IEND are allowed: strip the others)") }
        if (type == "IEND") { if (p + 12 != n) bad("data after the end of the image"); return }
      }
      bad("truncated (no IEND chunk)")
    }
    # flag byte -> the size of the colour table that follows it
    function table(f) { return f >= 128 ? 3 * 2 ^ (f % 8 + 1) : 0 }
    function blocks() { while (p < n && b[p] != 0) p += b[p] + 1; p++ }
    function gif(   lab, W, H, x, y, w, h) {
      if (n < 13) { bad("truncated"); return }
      W = le(6, 2); H = le(8, 2); sized(W, H)
      p = 13 + table(b[10])
      while (p < n) {
        if (b[p] == 59) { if (p + 1 != n) bad("data after the end of the image"); return }
        if (b[p] == 33) {
          lab = b[p + 1]
          # the looping extension: "NETSCAPE2.0", then exactly 03 01 <count> 00;
          # graphic control: exactly 04 <4 bytes> 00
          if (lab == 255 && b[p + 2] == 11 && name(p + 3) name(p + 7) == "NETSCAPE" && b[p + 11] == 50 && b[p + 12] == 46 && b[p + 13] == 48 && b[p + 14] == 3 && b[p + 15] == 1 && b[p + 18] == 0) ;
          else if (lab == 249 && b[p + 2] == 4 && b[p + 7] == 0) ;
          else bad("an extension block of type " lab " (only graphic control and the NETSCAPE2.0 looping extension are allowed: strip the others, comments included)")
          p += 2; blocks(); continue
        }
        if (b[p] == 44) {
          if (p + 10 > n) break
          x = le(p + 1, 2); y = le(p + 3, 2); w = le(p + 5, 2); h = le(p + 7, 2)
          if (x + w > W || y + h > H) bad("a frame of " w "x" h " at " x "," y ", outside its " W "x" H " size")
          p += 10 + table(b[p + 9]) + 1; blocks(); continue
        }
        bad("not a valid GIF file"); return
      }
      bad("truncated (no trailer)")
    }
    function webpimg(   p, len, type, end, q, sl, W, H, fl, seen) {
      if (n < 20 || name(8) != "WEBP") { bad("not a WebP file"); return }
      if (le(4, 4) + 8 != n) { bad(le(4, 4) + 8 < n ? "data after the end of the image" : "truncated"); return }
      W = -1
      for (p = 12; p < n; p += 8 + len + len % 2) {
        if (p + 8 > n) { bad("truncated"); return }
        type = name(p); len = le(p + 4, 4)
        if (p + 8 + len > n) { bad("truncated"); return }
        if (type == "VP8X") {
          if (len < 10) { bad("truncated"); return }
          fl = b[p + 8]; W = le(p + 12, 3) + 1; H = le(p + 15, 3) + 1
          if (int(fl / 32) % 2 || int(fl / 8) % 2 || int(fl / 4) % 2) bad("its header announces an ICC profile, EXIF or XMP metadata (strip them)")
        } else if (type == "ANMF") {
          if (len < 16) { bad("truncated"); return }
          if (W < 0) { bad("a frame before its VP8X header"); return }
          if ((le(p + 8, 3) * 2 + le(p + 14, 3) + 1 > W || le(p + 11, 3) * 2 + le(p + 17, 3) + 1 > H)) bad("a frame outside its " W "x" H " canvas")
          end = p + 8 + len
          for (q = p + 24; q < end; q += 8 + sl + sl % 2) {
            if (q + 8 > end) { bad("truncated"); return }
            sl = le(q + 4, 4)
            if (q + 8 + sl > end) { bad("truncated"); return }
            if (name(q) !~ /^(VP8 |VP8L|ALPH)$/ && !(("frame " name(q)) in seen)) { seen["frame " name(q)] = 1; bad("a " name(q) " chunk in a frame (only VP8, VP8L and ALPH are allowed)") }
          }
        } else if (type !~ /^(VP8 |VP8L|ALPH|ANIM)$/ && !(type in seen)) { seen[type] = 1; bad("a " type " chunk (only VP8, VP8L, VP8X, ALPH, ANIM and ANMF are allowed: strip the others)") }
      }
    }
    function image() {
      judged++
      if (mode[sha] == "sprite" && n > 65536) bad(n " bytes, more than a 64 KB sprite")
      if (mode[sha] == "webp") { if (n >= 4 && name(0) == "RIFF") webpimg(); else bad("not a WebP file") }
      else if (n >= 8 && b[0] == 137 && b[1] == 80 && b[2] == 78 && b[3] == 71) png()
      else if (mode[sha] == "sprite" && n >= 6 && b[0] == 71 && b[1] == 73 && b[2] == 70 && b[3] == 56) gif()
      else bad("not a PNG file")
      split("", b)
    }
    {
      for (j = 1; j <= NF; j++) {
        v = $j
        if (state == 0) {
          if (v != 10) { hdr = hdr sprintf("%c", v); continue }
          split(hdr, h, " "); sha = h[1]; size = h[3] + 0; hdr = ""; n = 0
          if (h[2] != "blob") bad("could not be read")
          else if (size == 0) { image(); state = 2 }
          else state = 1
        }
        else if (state == 1) { b[n++] = v; if (n == size) { image(); state = 2 } }
        else state = 0
      }
    }
    END { if (state == 1 || hdr != "") exit 1; print judged + 0 > (d "images.count") }
  '
  [ "${PIPESTATUS[0]}${PIPESTATUS[1]}" = 00 ] || die "could not read the images (od or awk failed)"
  [ "$(cat "$TMP/images.count" 2>/dev/null)" = "$(awk -F'\t' '!seen[$1]++' "$TMP/images" | wc -l | tr -d ' ')" ] || die "the images could not all be read"
  rm -f "$TMP/batch"
fi

check() {
  on tree "the tree of ${COMMIT:0:10}" line_rules own_words
  on added "the added lines" line_rules own_words
  on utf16 "the UTF-16 files" line_rules own_words
  on msgs "the messages" line_rules own_words
  on paths "the file paths" name_rules own_words
  on names "the names" own_words
  if grep -qE '^(src/about|tools/wiki)/[^/]+\.json$|^docs/guide/[^/]+\.md$' "$TMP/paths"; then texts --commit "$COMMIT" "${RANGE[@]}"; fi
  cat "$BAD" "$HITS"
}

echo "== MUST BE EMPTY (commit ${COMMIT:0:10}, $N new commits, $(wc -l < "$TMP/added" | tr -d ' ') added lines, $(wc -l < "$TMP/paths" | tr -d ' ') paths) =="
check > "$TMP/out" || die "could not write the result of the check"
[ -f "$TMP/out" ] || die "the result of the check is missing"
cat "$TMP/out" || die "could not read the result of the check"
fails
[ ! -s "$TMP/out" ]
