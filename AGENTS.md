# Building shows for Skyfolk

Instructions for anyone, person or tool, who builds a batch of shows on a
branch of this repository and hands it back for review. The maintainer
plans each batch, reviews it, fixes what the review finds, merges and
releases. You build, test and report.

Skyfolk is a Home Assistant dashboard card: a weather sky behind the
dashboard, and small pixel-art **shows** that play on the dashboard's cards
around holidays and react to the real weather, daylight and temperature.
In the code a show is a `season`; in every public text it is a "show".

## Read first, in this order

1. **The batch brief** you were given. It names your branch, the shows,
   their dates and lengths, the research to build from, and any limits.
   Where the brief and this file differ, the brief wins for that batch.
2. `dev/SEASONS.md`, all of it: the file contract, the season object, date
   rules, the about file, the toolkit, and testing. This file only
   summarizes it; SEASONS.md is the reference.
3. `docs/DECISIONS.md`, at least "Rules for every show", "Content rules",
   "Calendar" and "Entries". It is the source of truth for product and
   design rules.
4. `tests/README.md` ("Running", "Waits on a loaded machine") and
   `tools/README.md` ("Shooting a test link", "Privacy check").
5. Two or three existing shows that the brief names as models, in
   `src/seasons/`, with their tests and about files. Skim them for scale and
   idiom; do not copy them.

## Where you work

- Work only on the branch the brief names, `test/<batch>`, made from
  `main` at the commit the brief gives.
- Never commit to `main`, push to `main`, rewrite pushed history,
  force-push, create tags or releases, open or merge pull requests, or
  change issues, labels, the project board or repository settings. The
  maintainer does all of that.
- Push only to your own `test/<batch>` branch, and only through the
  privacy check (below, "Privacy").

## A show is five new files

| File | What |
| --- | --- |
| `src/seasons/<id>.js` | the show: art, story, `defineSeason({...})`; first line `// <id>: <one-line summary>` |
| `src/about/<id>.json` | the "what's on today" text (`dev/SEASONS.md`, "The about file") |
| `tests/unit/seasons/<id>.test.mjs` | the story's pure logic: dates, which scene on which day and phase, looks |
| `tests/browser/seasons/<id>.test.mjs` | the story on the mock dashboard: what each part shows |
| `tools/links/<id>.txt` | review links, one `label \| tokens` line per moment worth checking by eye (`tools/README.md`) |

(`dev/SEASONS.md` lists the first four; the links file is the fifth, for
the review by eye.)

An **entry** (an existing show listed again under another holiday's name
and date, `dev/SEASONS.md`, "An entry") is two new files:
`src/entries/<id>.json` and `src/about/<id>.json`, plus its lines in
`tools/links/`.

Nothing else changes:

- **Do not edit** anything in `src/core/`, `src/helpers/`, `src/card/`,
  `src/header.js`, `tests/fixtures/`, `tests/browser/lib/`,
  `tests/browser/mock/`, `tests/tools/`, `tools/`, any existing show, any
  doc, `README.md` or `CHANGELOG.md`. Shared behaviour is fixed once, in the
  core, by the maintainer.
- **Need a shared helper that is missing?** Write the smallest version
  inside your own show file, use it, and list it under "Promote" in your
  report. Do not change the core to get it.
- **Never commit `dist/`.** The tests build `src/` into `tests/.build/`
  themselves. If you ran `npm run build`, run `git checkout -- dist/` and
  delete any new `dist/skyfolk-show-<id>.js` and `dist/skyfolk-about-<id>.js`.
- The id is the file name: the holiday's own name plus its country's code,
  lowercase letters, digits and hyphens (`koningsdag-nl`).
- `since` is the release named in the brief. `cultures`, `region`, the date
  rule and `parts` are exactly as the brief gives them.
- Keep a show file under 50 KB (most are 25 to 45 KB).

## Facts come from the research only

The brief points to the approved research for your batch: one entry per
holiday, with its date rule and checked sample dates, a sourced timeline,
the customs and props, and a sensitivity block.

- Every custom, prop and scene you draw or write must be in that entry.
  Nothing from memory. Where the research marks something unverified, leave
  it out.
- Obey the entry's sensitivity block strictly: figures it keeps out stay
  out, and the about file never names them.
- A beat the show invents is the show's own and the about file says so; it
  is never presented as a custom.
- If the research does not cover something the show needs (a phase of the
  day, a weather), keep the scene simple and list the gap in your report.

## Building one show

1. Write a short design note first, in the hand-back folder (not in the
   repository): id, public name, the `DATE` call, the parts, the research
   facts used, the content check, the dates for the next five years and any
   clashes with shows already on `main`, the cast and sprites, the story per
   part and per phase of the day, what changes in each weather and
   temperature band.
2. `cp src/seasons/_template.js src/seasons/<id>.js`, replace `my-holiday`
   with your id, and build the show from your design
   (`dev/SEASONS.md`, "Step by step").
3. Try it on the mock dashboard: `node dev/build.mjs --test`, serve the repo
   root (`python3 -m http.server`) and open
   `tests/browser/mock/index.html?src=/tests/.build/skyfolk.js&cfg={"seasonal_preview":"<id>:lead"}`.
4. Write the unit and browser tests (below).
5. Write the about file once the story is settled.
6. Write `tools/links/<id>.txt`: one line for each part, each scene of the
   day, and the key weather variants (rain, snow, fog, heat, night).
7. Shoot the links and look at every picture (below, "Look at it").

## Product rules (most are tested; all are reviewed)

- **The host stays idle.** Read only what the show's context gives you
  (`ctx`: weather, sun phase, temperature, date). No `fetch`, no Home
  Assistant calls, no storage of any kind, no timers or listeners of your
  own, no imports, no URLs. All art is original pixel art embedded in the
  show file.
- **Time of day from the sun, never the clock.** Use `ctx.phase`,
  `ctx.rising`, `ctx.noon`, `evening(ctx)`, `smallHours(ctx)`,
  `lampsLit(ctx)`. `getHours()` and the like fail a unit test.
- **Every weather, any latitude.** Snow on a summer holiday and heat on a
  winter one are normal. Nothing assumes the weather from the date. A
  phase that never comes that day (polar day or night) means its scene does
  not play; nothing waits for a phase. Pick a scene for every phase at the
  start of a sequence.
- **Looks come from `LOOKS`** (umbrella, snow on the head, sunglasses,
  lantern glow, hurry, slip, breath, sweat) and wind from `windOf`/`sway`.
  No costumes redrawn for unusual weather.
- **Nothing flashes**, and nothing a show adds changes full-screen
  brightness. Glows are soft and slow. Animate `transform` and `opacity`
  only.
- **Card-tied things fade on scroll and return; screen-fixed things ignore
  scroll.** Taps pass through. Reduced motion: nothing plays. A hidden tab
  stops everything. A dialog hides card-tied things. The toolkit
  (`cardPass`, `castPass`, `groupPass`, `dropOnCards`, `run.decorate`,
  `flyby`) does all of this for you: use it rather than placing elements
  yourself.
- **Keep clear of the weather strip.** Nothing covers it or reaches above
  it; the toolkit handles this when you use it.
- **A tall decoration stands where the card above is empty**: use
  `pickCard` and the decoration helpers, which measure it.
- **A small story over several days:** a different beat in the lead-up, on
  the day, and in the afterglow, with the lengths the brief gives.

## Content rules

- Always a character. Keep it light and charming.
- Religious and traditional figures, symbols and pageant roles that are part
  of how the holiday is celebrated are in scope, drawn respectfully, never
  as the joke; the rite itself is not acted out. A stand-in only where the
  research's sensitivity block asks for one, and never mistakable for what
  it replaces.
- Always out: any helper of St Nicholas, any darkened face, mock clergy, a
  human figure on a fire, drawn faces for figures whose depiction a faith
  forbids, Christ or God as an acting character, Islamic figures and prayer.
- No copyrighted characters, no real people, no brands, no text or letters
  on screen, no flag but the show's own country's (and only where the brief
  allows it).
- Drink that belongs to a custom is a plain jug, bottle or glass; nobody
  drunk.
- Code comments, the about file and commit messages are public: write them
  for users and contributors, and never mention a figure the show leaves out
  on purpose (simply do not draw it).

## Tests

### Your unit test (`tests/unit/seasons/<id>.test.mjs`)

- The dates: resolve with your show alone and check every sample date the
  research gives (at least five years), plus the first and last day of the
  lead-up and the afterglow.
- The story: for each part, day and phase, the scene your planning function
  picks. Expose planning functions in `internals`; the conformance suite
  calls every one whose first parameter is `ctx` in every weather.
- Keep it independent of other shows: resolve with `[S]` and use
  `only("<id>")` whenever the card resolves dates.

### Your browser test (`tests/browser/seasons/<id>.test.mjs`)

- One test per part at least: the actors or decorations that part must
  show, found by their `data-sf-actor` or decoration id.
- One test on a real date of the show (`preview: { date }` with
  `only("<id>")`).
- Wait for states with `until(...)`, never for times; count only what is
  visible (opacity above 0.5 and on screen); see `tests/README.md`, "Waits
  on a loaded machine".

### The conformance suites

They run against every show with no code of yours: shape, dates for
1950 to 2100, overlaps, sprites, source rules, every part in every weather,
cleanup, scrolling, dialogs, reduced motion, the keep-clear zone. Your show
must pass them unchanged.

### Commands

Once after cloning: `npm ci`, `npm run test:setup` (Playwright's Chromium)
and `npm run hooks` (the privacy check on every push). Node 22 or newer.

```sh
node dev/build.mjs --test                                   # build into tests/.build/
npm run test:quiet -- tests/unit/seasons/<id>.test.mjs tests/unit/about.test.mjs   # while working
SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet               # all unit tests, before you hand back
SF_SEASON=<id> npm run test:quiet -- tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs
SF_SEASON=<id> npm run test:quiet -- tests/browser/keep-clear-shows.test.mjs tests/browser/phases.test.mjs
```

- Run the tests with these quiet commands: they print only the totals and
  each failure in full (name, location, error, the failing file's last
  output), not a line per passing test (`tests/README.md`, "Quiet runs").
  Options go before the files.

- `SF_SEASON` takes several ids at once: `SF_SEASON=<id1>,<id2>`. A show's
  conformance run takes a few minutes.
- `SF_SKIP_BUILT_CHECK=1` skips only the checks that `dist/` is current,
  which fail on every branch that does not rebuild it. Every other unit test
  must pass.
- To repeat one failing file or test: `npm run test:quiet -- <file>`, or
  `npm run test:quiet -- --test-name-pattern="<name>" <file>`. A failing browser test leaves a
  screenshot in `tests/artifacts/`.
- Do not change a shared test, a timeout or a ceiling to make your show
  pass. Do not skip, disable or mark a test `todo`.

### The full run

`npm run test:full` runs everything the GitHub workflow runs (the build
check, the unit tests, then the whole browser suite cut into shards that run
side by side) and writes a summary and one log per shard to
`test-results/full-run/<date>_<time>/` (`tests/README.md`, "The local full
run"). Add `--no-post` so it sets no commit status on GitHub. After a
failure, read `summary.md`, then the failing shard's log, and repeat that
shard with `npm run test:shard -- <n>/<count> --quiet`.

### Look at it

Shoot every line of your links file and look at every picture yourself:

```sh
node tools/shoot.mjs "<tokens>" <out-folder>          # desktop, 1280 px
node tools/shoot.mjs "<tokens>" <out-folder> 390      # phone width
```

For each link: does the scene the label promises appear; does it read at
about 30 px on white and on dark cards; is anything off a card, under the
weather strip, overlapping, blank, or flashing; any page error in
`info.json`. Fix what reads badly. Keep the pictures in the hand-back
folder, never in the repository.

## Privacy

This repository is public, and its history is public too.

- Commit with a GitHub noreply address (`…@users.noreply.github.com`) as
  author and committer. Check with `git log -1 --format='%an %ae %cn %ce'`.
- Nothing committed may mention a person's home, devices, network, host
  names, IP addresses, local paths, accounts or other repositories, or how
  the work was produced. No session links, no co-author or tool trailers in
  commit messages.
- No binary files, images included, in commits. Screenshots stay out of the
  repository.
- Install the pre-push hook (`npm run hooks`); it runs
  `tools/privacy-check.sh` on everything a push sends. Before every push,
  also run it by hand and read the output:

  ```sh
  bash tools/privacy-check.sh --commit HEAD --range "origin/main..HEAD"
  ```

  "MUST BE EMPTY" must print nothing.
- The check needs the private word list `.privacy-local` in the repository
  root. It is never committed, copied or printed. Where you work without it
  (a fresh clone, a hosted environment), commit there but do not push: hand
  the commits back (the branch as a bundle or patch series, as the brief
  says), and they are checked and pushed from a clone that has the list.
- Never use `git push --no-verify`, `SF_PRIVACY_NO_LOCAL` or
  `SF_PRIVACY_ALLOW_BINARY`. If the check blocks a push, fix the cause; if
  you cannot, stop and report it.

## Commits

- One commit per show: `Add the <Public name> show (<Country>)`, with a
  short body saying what plays in each part. For an entry:
  `Add the <Public name> entry (<Country>)`.
- Fixes after the first commit are separate commits on the same branch,
  each saying what changed.
- No `Fixes #N` line unless the brief gives the issue number.

## Before you hand back

- [ ] Each show is exactly its five files (an entry its two, plus its
      links); `git diff --stat origin/main...HEAD` lists nothing else.
- [ ] `dist/` is unchanged.
- [ ] `SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet` passes.
- [ ] For every show of the batch, the conformance suites, its own browser
      suite, `keep-clear-shows` and `phases` pass with `SF_SEASON` set.
- [ ] Every link was shot and looked at, at desktop and for some at phone
      width.
- [ ] Each show file is under 50 KB.
- [ ] Commits carry a noreply address and plain messages.
- [ ] The privacy check prints nothing under "MUST BE EMPTY".
- [ ] The branch is pushed to `test/<batch>` through the hook, or, where
      the word list is missing, handed back unpushed as the brief says.
- [ ] The test output (the summary lines of each run) and the report are
      saved in the hand-back folder.

## The report

Write `REPORT.md` in the hand-back folder, under 400 words a show:

1. The branch and the commit of each show; each show file's size.
2. The story: what each part shows, per phase, and how it reacts to
   weather, daylight and temperature; the character, or the stand-in and
   why.
3. Dates: the rule, the lead-up and afterglow lengths, the sample dates
   checked, any clash with shows on `main`.
4. Tests: the commands run and their totals; any failure left and why.
5. What you looked at in the pictures and what you changed after.
6. **Promote:** helpers written inside a show that look shared (name, what
   it does, which shows could use it).
7. Gaps in the research, deviations from the brief and why, and anything
   you could not do within these rules.
