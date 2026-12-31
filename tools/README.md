# Review tools

Helpers for looking at a show by eye. They are not part of the card and are
not shipped.

## Shooting a test link

<!-- builder: tests -->

`tools/links/<id>.txt` lists the review links of one show, one per line:

```
<label> | <tokens>
```

The label says what the moment should show; the tokens go into
`sf_preview`. To look at a show, shoot its whole links file in one command
on the test mock dashboard (needs `npm ci` once, for Playwright), three of
its lines also at phone width:

```sh
node tools/shoot.mjs --links=<id> /tmp/shots/<id> --phone=<n,n,n>
```

After a fix, shoot again only the lines the fix touched, in one command
(their numbers counted from 1, as in the file):

```sh
node tools/shoot.mjs --links=<id> /tmp/shots/<id> --only=<n,n,…>
```

Not one command per link. The one-link form is for a token string that is
not in the file yet:

```sh
node tools/shoot.mjs "craciun-ro:day:0,snowy,night,freezing,-8" /tmp/shots/christmas-night
node tools/shoot.mjs "unu-iunie-ro:day,windy,afternoon" /tmp/shots/kite 390 3,7,12   # phone width
```

<!-- /builder -->

Arguments: the tokens, an output folder, then optionally the width (default
1280), the seconds after load at which to shoot (default `3,7,12,18,26`) and
the number of tile columns per section of the plain look. Flags, accepted
anywhere:

| Flag | Default | Effect |
| --- | --- | --- |
| `--look=demo\|plain` | `demo` (`plain` when `cols` is given) | `demo`: the realistic demo dashboard; `plain`: the empty tiles of the test suites |
| `--demo=home\|outside\|gallery` | `home` | which demo view |
| `--amb=auto\|day\|night\|snow\|night-snow` | `auto` | the camera pictures' ambience (auto follows the tokens) |
| `--height=<px>` | `800` | viewport height |
| `--scale=<n>` | `1` | device pixel ratio |

An unknown flag or value stops the helper with a message.

```sh
node tools/shoot.mjs "unu-iunie-ro:day,sunny,afternoon,22" /tmp/shots/kite --demo=outside
node tools/shoot.mjs "craciun-ro:day:0,snowy,night,freezing,-8" /tmp/shots/plain --look=plain
```

<!-- builder: tests -->

It builds the card first (`tests/.build/skyfolk.js`, about half a minute)
only when `src/`, `dist/skyfolk-selftest.js`, `package.json` or the build
code changed since the build that is there, or something else wrote over
it (a content hash in `tests/.build/.inputs.json`); otherwise it reuses
that build. It prints which in one line (`shoot.mjs` on stderr, so that
one link's stdout stays its info JSON). `SF_PREBUILT=1` uses the
build there as it is, unchecked.

**A whole links file in one run** (`--links=<id>`, or a path): the card is
built at most once and every line is shot in a fresh page of the same
browser, each into `<outDir>/<nn>-<label>/` (the line's number and the start
of its label):

```sh
node tools/shoot.mjs --links=hanukkah-us /tmp/shots/hanukkah                  # every link
node tools/shoot.mjs --links=hanukkah-us /tmp/shots/hanukkah --only=2,5 390   # two, at phone width
node tools/shoot.mjs --links=hanukkah-us /tmp/shots/hanukkah --phone=4,7,16   # every link, three also at 390
```

The positional width, times and `cols` and the other flags apply to every
scene. With `--links` also:

| Flag | Default | Effect |
| --- | --- | --- |
| `--only=<n,n,…>` | every line | only those lines (counted from 1, blank and `#` lines skipped) |
| `--phone=<n,n,…>` | none | those lines also at 390 px, in the same folder (`w390-*.png`, `info-w390.json`) |
| `--jobs=<n>` | `1` | scenes playing at once, each in its own page. Keep 1 for review pictures: the shows run on the real clock, and with 4 at once on a four-core machine about one picture in eight lands at another moment of the story than with 1 (a walker further along, the rain at another step) |

It prints one line per scene (its info file, `ok` or its first error) as
it finishes. A scene takes as long as its last time (26 s by default), so
a links file of 16 lines plus 3 at phone width takes about 8 minutes, in
one browser.

Each run writes one PNG per time and `info.json` (look, view, viewport, scale,
the font the demo was set in, and the strip text, actors, things fixed to the
screen and decorations seen at each time, and any page errors). Compare each
picture with the link's label. A beat shorter than a few seconds can fall
between two shots: check the code before calling it missing. On the demo,
characters on a card top overlap the bottom of the card above (as on a real
dashboard); use `--look=plain` for a clean view of a sprite.

<!-- /builder -->

## Reviewing a show from pictures

For someone (or a program that reads pictures) who judges a show without
running it. Two commands per show, into a folder outside the repository (the
git-ignored `show-review/` is the one place inside it that they accept):

```sh
node tools/shoot.mjs --links=a-festa-pt ../reviews --dense=30   # the pictures
node tools/review-prompt.mjs a-festa-pt ../reviews              # the questions
```

`--dense=<seconds>` plays each review link on the phone-sized demo (390 × 844
at pixel ratio 2) and writes 4 pictures a second to
`<folder>/<id>/stills/<nn>/t12.25.png`, cropped to where the show plays, with
the time written above. A picture equal to the one before it is left out. The
`info.json` beside them holds the link, the crop, the show's version, the card's
version and a hash of the show's sources; a link photographed already from the
same sources is skipped, so a run that stopped goes on where it was. A link
takes its seconds plus a few more and about 13 MB; `--only=<n,n,…>` and
`--jobs=<n>` work as above.

`review-prompt.mjs` writes `<folder>/<id>/prompt-<nn>.txt` for each
photographed link: `tools/review-rules.md` (the question, the rules every show
keeps, how shows normally look) with the link's label and the show's scenario
filled in. The scenario is `<folder>/<id>/scenario.md`, the design notes the
show was built from; when there is none, the script puts together what the
repository says of the show (`scenario-thin.md`). `--folder=<path>` is where
the reviewer finds the pictures, when that is not where they are. The answer
ends with one `FINDING | …` line per fault. They are findings, not facts: check
each one in the code and on screen.

## README screenshots

`tools/readme-shots.mjs` takes the candidates for the README images on the
demo dashboard:

```sh
node tools/readme-shots.mjs /tmp/readme            # all of them
node tools/readme-shots.mjs /tmp/readme storm-sky   # one
```

The list inside the script gives, per image, the demo view, the viewport
(desktop 1920 × 1080, phone 390 × 844 at device scale 2), the `sf_preview`
tokens and what the chosen frame must show, plus first-screen and full-page
views without a show (`frame-*`, `overview-*`) for planning a crop. `hideTag`
hides the strip's PREVIEW tag. A still entry gets a frame every 2 s (or every
`every` s) from 4 s to 40 s in `<outDir>/<name>/tNN.png` and an `info.json`
with what each frame shows. Choosing a frame: read `info.json` for the frames
that have the right actors and decorations, then look at those and take the
one where the moment reads best (a character standing on a card top rather
than mid-jump, nothing over the strip, no name, state or heading hidden behind
a character). Desktop stills for the README's two-up row are 720 × 405 CSS px
crops of the 1080p screen (1440 × 810 at scale 2), cut by hand around the
action with the crop edges in the gutters where possible. The chosen still is
saved as a WebP (quality 88).

An entry with `loop` records a screencast instead (lossless frames with their
timestamps, in `<outDir>/<name>/loop/`). `tools/readme-webp.mjs` cuts it into
the README's animated WebP (needs ffmpeg with libwebp):

```sh
node tools/readme-webp.mjs /tmp/readme/christmas-night-loop docs/images/christmas-night.webp \
  --from 14 --seconds 8 --fps 12 --crop 0,56,1280,720 --q 75
```

`--from` counts from the first recorded frame; `--crop` is in frame pixels;
`--width` scales down with an area filter. Keep each loop under about 2 MB:
lower `--q`, then `--fps`, then the size. A 1:1 crop of the 1080p screen reads
better than the whole screen scaled down, since the pixel art stays sharp.

The scripts never write into `docs/images/` by themselves: an approved frame or
loop is copied there by hand, then `bash tools/privacy-check.sh` must print
nothing under "MUST BE EMPTY". A `.webp` is not one of the image kinds the
check passes on its own, so each new or changed loop is inspected (its
frames, by eye) and approved for its push (`SF_PRIVACY_ALLOW_BINARY`). The
check itself reads its chunks, approved or not: only `VP8X`, `ANIM`, `ANMF`
(holding `VP8 `, `VP8L`, `ALPH`), `VP8 `, `VP8L` and `ALPH` pass, every frame
inside the canvas; `EXIF`, `XMP `, `ICCP` or any other chunk blocks, so strip
them. Its compressed frame data is never searched as text, so random bytes in
a loop cannot match a word of `.privacy-local`; once in the repository, the
tree search skips `docs/images/*.webp` as it skips the PNGs.

The same tokens work on a real dashboard: open it with
`#sf_preview=<tokens>` at the end of the address.

## Token grammar

- Comma-separated, any order, at most one of each kind; `<id>[:lead|day|after[:index]]` picks the show and its beat.
- A weather state (`sunny`, `snowy`, `fog`, …), a time of day (`night` … `dusk`), a band (`freezing` … `hot`), a number (temperature) or a date `YYYY-MM-DD` forces that input.
- `puddles[:0-4]` forces the puddles' level (the shows' `ctx.wet`), `rising[:0|1]` the sun rising or setting, `noon[:0|1]` the hour after solar noon (the shows' `ctx.noon`), `last:dusk|afternoon|night` the phase the date ends in (`ctx.lastPhase`: `last:dusk` is a day without a night).
- `force` plays even under reduced motion; `off` alone clears. Full table: `dev/DEVELOPER.md`, "Preview from the page address".

## Wiki pages

`node tools/wiki.mjs <holidays.json> <output folder>` writes one page per
calendar and one per holiday from the country's research and the shows' about
files; `node tools/wiki.mjs --home <folder>` then writes the front page from the
calendar pages in that folder. The pages say "calendar" for a set of holidays,
never "country". The pages are only ever written by the script: a change made in the
wiki by hand is lost at the next run.

`tools/wiki/<country>.json` holds what a country's pages need by hand: an
introduction, clearer wording, what stays off the pages, and the holidays
decided against as shows (`no_show`: they get no page, `docs/DECISIONS.md`, "The
wiki"; a holiday that could still get a show says "Not yet"). The script stops
when a text still reads like a research note, and names it. The wording fits
the newest research, which can be ahead of the copy in `research/`.

A correction goes like this:

1. Someone follows "Suggest a correction" on a page, which opens the *Holiday
   correction* form with the page filled in.
2. When it is accepted, correct the research, and add it to
   `tools/wiki/corrections.json` under the show's id:
   `"koningsdag-nl": [{ "issue": 123, "what": "What changed.", "show": null }]`.
   Run the script again: the page goes up one version, with its box empty
   (☐, update due). A holiday without a show has no box.
3. Correct the show and its about file ("Fixes #123"), and replace `null` with
   the show's new version, or with `"no change"` when the show never drew or
   said it. The next run ticks the box (☑). The script refuses a version the
   show does not have.

### Guide pages

The wiki's guides (settings, troubleshooting, the list of shows and so on) have
their source in `docs/guide/`, one file per page. Links between them are written
as `Settings.md`; the script turns them into wiki links, and links to files of
the repository into full addresses:

```sh
node tools/wiki-guides.mjs <clone of the wiki>   # writes the guides and _Sidebar.md
```

It writes only those files and leaves the holiday pages alone. A new guide also
needs a line in `docs/guide/_Sidebar.md`. Run the text check and the
privacy check on the clone, then commit and push it. Publish after the change is merged; publish a page the
README newly links to before.

### After a merge that adds or changes a show

Whoever made the pull request does this once it is merged, for new shows and
reworked ones alike. The maintainer has agreed to it in general
(`docs/DECISIONS.md`, "The wiki"), so nobody asks again each time.

1. Update to the merged `main`, and clone the wiki next to the repository, or
   update the clone. The wiki's branch is `master`.

   ```sh
   git clone https://github.com/basile-done/skyfolk.wiki.git <wiki folder>
   ```

2. Take the **newest** research of each calendar that has a changed show. The
   copy in `research/` can be older, and would bring old text back. Include a
   calendar whose holiday plays a changed show of another calendar
   (`src/entries/`). When unsure, take all calendars.
3. Write the pages into the wiki folder, one calendar at a time, then the
   front page. When the script stops on a text, give that text its wording in
   `tools/wiki/<country>.json` first.

   ```sh
   node tools/wiki.mjs <holidays.json> <wiki folder>
   node tools/wiki.mjs --home <wiki folder>
   ```

4. Compare with what is public: `git -C <wiki folder> add -A`, then
   `git -C <wiki folder> diff --cached`. Expected are the pages of the merged
   shows (the version, "On your dashboard", its sources) and, for a new show,
   the calendar page and the front page with their counts. **Anything else,
   such as changed dates or customs from newer research, or a page that appears
   or goes, is not covered:** take it out of the commit
   (`git -C <wiki folder> restore --staged --worktree <page>`; a new page:
   `git -C <wiki folder> rm -f <page>`) and ask the maintainer about it.
5. Run the privacy check on the folder and read its output. The wiki has no
   hook, so nothing else stops a leak. Two hits are known and harmless, both
   inside a link: `Portugal-Entrudo-Chocalheiro.md` and `Romania-Pitarai.md`.
   Any other one is fixed before the push.

   ```sh
   bash tools/privacy-check.sh <wiki folder>
   ```

6. Commit with a GitHub noreply address and a message that names the shows,
   and push: `git -C <wiki folder> push origin HEAD:master`. Never force-push.
7. Open each changed page at
   `https://github.com/basile-done/skyfolk/wiki/<page>` and check that it loads
   and shows the show's new version.

## Privacy check

Every push goes through it, test branches included. Install the hooks once
after cloning (the pre-commit hook, which raises a changed show's own version,
comes with them: `dev/SEASONS.md`, "version"):

```sh
npm run hooks           # copies tools/pre-push and tools/pre-commit to .git/hooks/
```

Run `npm run hooks` again whenever one of the two changes: the installed
copies do not update themselves.

<!-- builder: privacy -->

The hook then checks what each push sends and **blocks the push** when
"MUST BE EMPTY" is not empty, or when the check cannot run. The new commits
are those since the remote branch, or, for a new branch or tag, every commit
not on a remote-tracking branch of the remote being pushed to. It checks:

- the files of the pushed commit, and **every line added by every new
  commit** (merged side branches included), so a leak added and removed again
  before the push is still caught: the history is published too;
- the file names of the pushed commit and of every new commit;
- the new commits' messages, author and committer names, and their e-mails,
  which must be GitHub noreply addresses (`…@users.noreply.github.com`, or
  `noreply@github.com` for commits made on github.com);
- for an annotated tag, its message, tagger name and tagger e-mail (the same
  rules);
- the pushed ref names (against your own words in `.privacy-local`);
- text in UTF-16 or UTF-32 (with or without a byte-order mark; decoded with
  `iconv`) as text; a file that only looks like it (it decodes to control
  characters, or does not decode) is a binary file;
- the structure of the images allowed in `docs/images/*.png`, and of
  sprites: a PNG or GIF of **at most 128×128 pixels** (read from its header)
  and at most 64 KB passes without approval when it holds only what draws
  the picture. A PNG
  may hold only the `IHDR`, `PLTE`, `tRNS`, `IDAT` and `IEND` chunks: text
  (`tEXt`, `iTXt`, `zTXt`, compressed or not), `eXIf`, content credentials
  (`caBX`) and any other chunk block, so strip them before committing. A GIF
  may hold only frames inside its own size, colour tables, graphic control
  extensions and the `NETSCAPE2.0` looping extension: a comment, a plain text
  or any other extension blocks. A truncated image, data after its end, or a
  symbolic link where an image belongs blocks too. The README animations, `docs/images/*.webp`, are judged the
  same way (see [README screenshots](#readme-screenshots)) and also need approval.

- the texts people read: a new or changed text of the "what's on today" card
  or of the wiki blocks until it was checked for copied material (next
  section).

<!-- /builder -->

**Any other binary file** (a larger image included) added or changed by the new commits blocks the
push, naming it. A file is binary when it holds a control byte (a NUL, or
any other below a space except tab, line feed, vertical tab, form feed and
carriage return, or DEL) anywhere in it, whatever `.gitattributes` says
and however late in the file. It is inspected before anyone approves it: for an image,
the picture itself (no visible host names, URLs, device, entity or dashboard
names) and its metadata; for another binary, what the file is. The
inspection is reported to the maintainer, who then approves that file for
that one push only, by listing its path (blank-separated) in
`SF_PRIVACY_ALLOW_BINARY`, for example
`SF_PRIVACY_ALLOW_BINARY="docs/guide.pdf" git push`. There is no blanket switch.
An approved file is still searched as text, like any added line (only the
images above are judged by their structure instead), so a word of yours in it
still blocks.

Known and deliberate:

- `git replace` cannot hide a pushed object: the check runs with `GIT_NO_REPLACE_OBJECTS=1`.
- The PGP or SSH signature block of a tag message is not searched (it is not text anyone wrote).
- `tools/privacy-check.sh` does not search its own contents (its rules would match themselves); its changes are read in review.

<!-- builder: privacy -->

- A commit message trailer that carries an e-mail address other than a noreply address blocks the push, by design.

<!-- /builder -->

- The only e-mail addresses allowed besides the noreply ones are at `example.com`, `example.org` and `example.net`, and image names such as `icon@2x.png`; any other domain blocks, whatever it looks like (CSS `@media` and `@import` rules have no address before them, so they never match).
- Local host names block, with one exception: `http://homeassistant.local/`, the address Home Assistant's own documentation gives everyone. Any other name ending in `.local`, `.lan`, `.home` or `.internal` blocks.
- `SF_PRIVACY_ALLOW_BINARY` is split at blanks, so a binary whose path holds a blank cannot be approved: rename it.
- A hit prints at most the first 200 characters of its line, and only the first 1000 bytes of a line are kept while checking: on a very long line (a minified file) the hit may be further along than what is printed.
- Exit status: 1 means the check ran and found something; 2 means it could not run (a bad range, an unreadable file or blob, counts that do not agree, an invalid word list). The hook blocks on both, and says "could not run (exit 2)" for the second.

Deleting a remote branch is not checked. An invalid regular expression in
`.privacy-local` blocks the push (the message names its line number). A
missing `.privacy-local` blocks it too (in a linked worktree the main
worktree's file is used); to push with the generic rules only, set
`SF_PRIVACY_NO_LOCAL=1` for that push.

<!-- builder: privacy -->

**A show builder never pushes with `SF_PRIVACY_NO_LOCAL`** (20 December
2026, chosen by the maintainer): without the word list a push cannot be
checked for the maintainer's own words. A builder without `.privacy-local`
commits but does not push, and hands the commits back to be checked and
pushed from a clone that has it.

<!-- /builder -->

<!-- builder: privacy -->

**The explicit escape** is `git push --no-verify`, which skips the hook. It is
never used for this repository without the maintainer's say-so. The hook only
covers pushes from a clone where it is installed: a push from another clone,
or an edit or merge made on GitHub, is not checked by it.

<!-- /builder -->

<!-- builder: privacy -->

The same check by hand:

```sh
bash tools/privacy-check.sh                                # the working tree
bash tools/privacy-check.sh <folder>                       # any other folder
bash tools/privacy-check.sh --commit HEAD --range "origin/main..HEAD"   # what a push of HEAD sends
```

<!-- /builder -->

Whatever folder it checks, it uses the `.privacy-local` of the repository the
script lives in (in a linked worktree, the main worktree's), never one inside
the checked folder; `--local <file>`, given first, names another word list.
In every mode a missing word list stops the check (exit 2) before it prints
any result; `SF_PRIVACY_NO_LOCAL=1` checks with the generic rules only. The
word list is never searched or printed, even when it sits inside the checked
folder.

<!-- builder: privacy -->

It lists every line that looks like a private network address, a local host
name, an e-mail address, a path on somebody's machine or a secret, and files
that should not be in the repository. The section "MUST BE EMPTY" has to print
nothing. Without arguments it then shows the last commit's author and message,
so you can check which address it carries.

<!-- /builder -->

### Text check

<!-- builder: privacy -->

**No public text holds copied material.** The privacy check stops every new or
changed text of the "what's on today" card (`src/about/`) and of the wiki
(`docs/guide/`, `tools/wiki/`, and the pages of a wiki clone) until somebody
has read it beside its sources and recorded that:

```sh
node tools/text-check.mjs                      # the texts, compared with the pages they cite
node tools/text-check.mjs --ok "<what they were read against>"
```

1. The first command prints each new text and compares it with the addresses
   its file cites. Eight words or more in a row that a source also has are
   shown as SHARED.
2. Read each text beside its sources. The comparison finds copied words only:
   a close translation, a paraphrase that follows the source sentence by
   sentence, a text copied from a page that is not cited and a source marked
   NOT COMPARED are for the reader. Open those pages in a browser; the saved
   text of one can be compared with `--source <url>=<file>`.
3. Rewrite what is too close, and run the first command again.
4. Record the rest with `--ok`. A text that still shares a passage is recorded
   only when `--keep <id>` names it: for an official name, a title or a date
   that has no other wording, with the reason in the note.

<!-- /builder -->

It needs Node.js. For the wiki, run both commands with the clone's folder
(`node tools/text-check.mjs <clone of the wiki>`), before the commit there.
A text counts as new when its words are neither on `origin/main` nor in the
published wiki, so fetch both first; layout, punctuation and capitals do not
count, nor do texts of fewer than six words and the list of sources. A card
text that is on `main` needs no second check when it reaches the wiki.

The records stay in the clone (`.git/skyfolk-text-checks`, shared by its
worktrees) and are never pushed, so the clone that pushes is the one that
checks. A check that cannot run blocks the push.

Put your own words (names, host names, places, device names) in a file called
`.privacy-local` in the repository root, one extended regular expression per
line (case-insensitive, non-ASCII letters too; `cs:` at the start matches
the case exactly; `#` starts a comment). It must be UTF-8 with LF or CRLF
line ends; a line that starts with a blank or ends with a tab, NUL bytes,
UTF-16 or CR-only line ends stop the check, naming the line. They are matched against the contents, the messages, the
file paths, the people's names and the ref names. That file is git-ignored:
it is itself a list of what you want to keep private.

A line `merged-name:<name>` in it is the one exception it can hold: that exact
name (the whole name, same case) passes as the author or committer of a merge
commit already on `origin/main`. GitHub writes the profile name into the merges
it makes, and merging `main` into a branch puts them in the pushed range. The
name still blocks everywhere else, and an ordinary commit never passes with it.
