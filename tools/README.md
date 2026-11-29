# Review tools

Helpers for looking at a show by eye. They are not part of the card and are
not shipped.

## Shooting a test link

`tools/links/<id>.txt` lists the review links of one show, one per line:

```
<label> | <tokens>
```

The label says what the moment should show; the tokens go into
`sf_preview`. To take screenshots of one link on the test mock dashboard
(needs `npm ci` once, for Playwright):

```sh
node tools/shoot.mjs "christmas:day,snowy,night,freezing,-8" /tmp/shots/christmas-night
node tools/shoot.mjs "unu-iunie:day,windy,afternoon" /tmp/shots/kite 390 3,7,12   # phone width
```

Arguments: the tokens, an output folder, then optionally the width (default
1280; the height is 800), the seconds after load at which to shoot (default
`3,7,12,18,26`) and the number of tile columns per section of the mock. Each
run writes one PNG per time and `info.json` (strip text, actors, things fixed
to the screen and decorations seen at each time, and any page errors). Compare
each picture with the link's label. A beat shorter than a few seconds can fall
between two shots: check the code before calling it missing.

The same tokens work on a real dashboard: open it with
`#sf_preview=<tokens>` at the end of the address.

## Token grammar

- Comma-separated, any order, at most one of each kind; `<id>[:lead|day|after[:index]]` picks the show and its beat.
- A weather state (`sunny`, `snowy`, `fog`, …), a time of day (`night` … `dusk`), a band (`freezing` … `hot`), a number (temperature) or a date `YYYY-MM-DD` forces that input.
- `force` plays even under reduced motion; `off` alone clears. Full table: `dev/DEVELOPER.md`, "Preview from the page address".

## Privacy check

Every push goes through it, test branches included. Install the pre-push hook
once after cloning:

```sh
npm run hooks           # copies tools/pre-push to .git/hooks/pre-push
```

The hook then checks what each push sends and **blocks the push** when
"MUST BE EMPTY" is not empty: the files of the pushed commit, the messages of
the new commits (since the remote branch, or every commit not on a remote
branch yet for a new one), and their author and committer e-mails, which must
be GitHub noreply addresses (`…@users.noreply.github.com`). Deleting a remote
branch is not checked. The same check by hand:

```sh
bash tools/privacy-check.sh                                # the working tree
bash tools/privacy-check.sh --commit HEAD --range "origin/main..HEAD"   # what a push of HEAD sends
```

It lists every line that looks like a private network address, a local host
name, an e-mail address, a path on somebody's machine or a secret, and files
that should not be in the repository. The section "MUST BE EMPTY" has to print
nothing. Without arguments it then shows the last commit's author and message,
so you can check which address it carries.

Put your own words (names, host names, places, device names) in a file called
`.privacy-local` in the repository root, one regular expression per line. That
file is git-ignored: it is itself a list of what you want to keep private.
