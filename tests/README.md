# Tests for Skyfolk

The card is built from `src/` (`npm run build`, see
`dev/SEASONS.md` for the layout and for adding a holiday): the core
`dist/skyfolk.js`, one show file per show, `dist/skyfolk-show-<id>.js`, and
one helper file per family of shared helpers that only some shows use,
`dist/skyfolk-helpers-<family>.js`.
**The tests never load the committed `dist/`**: they first build the
sources into `tests/.build/` (git-ignored; `node dev/build.mjs --test` or
`npm run build:test`, done by the npm scripts and by the test harnesses
themselves, except where `SF_PREBUILT=1` says they are written already).
Each test build is a folder like an install: the core, its show and helper
files and a copy of `dist/skyfolk-selftest.js` (the card loads them all from
its own folder; `tests/.build/` also holds `.inputs.json`, the stamp that
lets the review tools reuse it, `tools/README.md`):

- `tests/.build/`: `skyfolk.js` and its show and helper files, the shipped set of
  seasons (byte for byte what `npm run build` writes to `dist/`);
- `tests/.build/fixtures/`: the same plus the test-only seasons in
  `tests/fixtures/seasons/` (used by the conformance suites): `test-hello`
  (a season picked up with no edit anywhere else), `test-tree-sleigh`
  (the `tree` and `sleigh` helper families, proven before any show uses
  them; their own suites run on this build too) and
  `test-midnight-fireworks` (the `midnight` and `fireworks` families, the
  same way);
  and the test-only entry in `tests/fixtures/entries/`, `test-sundays-rs`
  (test-hello's code on the two Sundays before 7 July, with a variant:
  `tests/unit/entries.test.mjs`);
- `tests/.build/dev/`: the dev build, `skyfolk-dev.js` with its
  `skyfolk-dev-show-<id>.js` and `skyfolk-dev-helpers-<family>.js` files and
  its self-test, stamped `+test`.

Three unit checks look at `dist/` itself: that it holds exactly what the
build produces (the core and every show and helper file), that
`npm run build:check` says so, and that its file names are the build's.
**Holiday branches do not commit a rebuilt
`dist/`** (it would conflict on every merge; the
reviewer rebuilds after merging), so they run `SF_SKIP_BUILT_CHECK=1 npm run test:unit`,
which skips only those. (The CI workflow always checks it: a holiday
branch is tested on CI after the reviewer's rebuild.)

Three layers, one command for the first two:

| Layer | What | Where | Time |
| --- | --- | --- | --- |
| Unit | Pure logic in plain Node (`node --test`), no browser, no dependencies | `tests/unit/` | < 1 s |
| Browser | The real card on a mock Home Assistant dashboard in headless Chrome (Playwright) | `tests/browser/` | ~2 h 15 min locally two at a time; with `npm run test:full` (one shard for every file and show, 40 at a time, the first 40 20 s apart, GPU) estimated at about 20–25 min after the unit tests; ~1–1¼ h on CI (40 shards in two rounds, an estimate) |
| Live self-test | Checks the deployed card on the real dashboard, on any device | `dist/skyfolk-selftest.js` | ~15–60 s |

**The full run is local: `npm run test:full`** (`tests/tools/full-run.mjs`,
details in "The local full run"). It does what the GitHub Actions workflow
does, as a plain script on your own machine: "dist/ is what src/ builds", the
unit tests, then the whole browser suite cut by the workflow's plan into 300
shards (the workflow's has 20; about 250 hold tests, one file or one show
each, and the empty ones are skipped and not counted; each with two
browsers, or one for a shard of one file (`laneCount`), a 55-minute limit per shard counted from the shard's own start,
every shard runs even when another fails), at most 40 at a time with the GPU
(`--jobs` sets another number), one per three CPU threads without it. Run it
before a merge to `main` or a release.

How many run at once, and why:

- The first 40 start 20 s apart, so their browsers do not all start in the
  same second; after that a shard that ends makes room for the next at once
  (shards end at different times).
- A shard's test concurrency is two, or one for a shard of one file
  (`laneCount`), so no idle lane exists; node starts a file's process, and
  the file its browser, only for a file it runs. GitHub's 60 shards always
  hold several files, so they keep two lanes.
- The limit is in browsers: 40 one-file shards are about the 40 browsers of
  the earlier 20 shards of several files (~39% CPU, passed); 20 of them held
  only ~9–13% (6 December 2026, chosen by the maintainer). With the GPU, all
  32 shards of an earlier plan at once held a 24-thread machine's CPU at
  ~100% and failed seven timing checks that pass on a quieter machine, while
  6 at once used ~17% (about 0.8 GB of RAM a shard at its peak). A shard's
  time is mostly the shows' own playing time (about 13 minutes whether 6 or
  32 run). The measurements in full: below, "Decisions on the runs"
  (the "Shards" entry).
- Without the GPU the timing checks (frame times, fades after a scroll, page
  loads) need spare CPU: with Playwright's Chromium on 24 threads, 16 shards
  at once failed many of them, each passing alone.
- At 40 at a time the browser part's floor is the longest single file (~12
  minutes), and a failed shard is one file or one show, rerun alone in 1 to
  13 minutes.

The test builds are written once before the first shard starts ("The test
builds are written once a run", below). While it runs it samples CPU, RAM and
GPU every 2 s (below).

**GitHub Actions runs only for merges to `main`**: `.github/workflows/tests.yml`
runs on every pull request to `main` (every push to one runs again) and when
started by hand (Actions tab → Skyfolk tests → Run workflow); never on a push
to `main` or to a `test/<name>` branch (pushing one only keeps the work on
GitHub). It runs the same steps on runners: the unit tests in 20 shards
(`.github/workflows/unit.yml`, their one definition, which the release
workflow calls too; `tests/tools/unit-shards.mjs`: the files balanced by
their measured time; `npm run test:unit-shard -- 3/20` repeats one), then the
browser suite in 60 (Playwright's Chromium; GitHub starts 20 at once; each
runner writes its own test builds). Its last job, "Skyfolk tests", passes
only when every unit shard and every browser shard passed: it is the check a
pull request to `main` must pass, and a release tag is refused unless a
successful run tested its files. A failing shard uploads its screenshots as
the artefact `skyfolk-test-artifacts-shard-<n>`.

**While working** run the unit tests and the browser suites your change touches
(see Running).

### The local full run

```sh
npm run test:full                    # everything: a shard for every file and show, 40 at a time, the first 40 20 s apart
npm run test:full -- --count 60      # another shard count (60: the workflow's)
npm run test:full -- --compare test-results/full-run/<date>_<time>   # also: totals against that earlier run
npm run test:full -- --compare <run> --per-shard   # and every shard side by side
npm run test:full -- --jobs 8        # at most 8 shards at once (default 40)
npm run test:full -- --no-post       # no commit status on GitHub
node tests/tools/post-status.mjs test-results/full-run/<date>_<time>   # report a run after pushing its commit
npm run test:full -- --shards 3,7    # only these shards, after the unit tests
npm run test:full -- --skip-unit     # the browser shards only
npm run test:full -- --unit          # the unit tests too, even when they passed on this commit
```

**The unit tests run once per commit.** When they pass in a full run on a
clean tree (no change the commit does not hold: staged, unstaged or
untracked), the run records the commit in `test-results/unit-passed.json`
(git-ignored). The next full run skips them only when `HEAD` is that commit
and the tree is still clean, and says so on its first lines ("unit tests:
skipped: passed on this commit (…) with a clean tree") and in `summary.md`
("skipped (passed on this commit before)"). Any other case runs them as
before, and the console says why. The build check (`npm run build:check`)
runs every time. `--unit` runs the unit tests anyway. GitHub Actions does
not use the record: it runs them on every pull request to `main`.

It writes `test-results/full-run/<date>_<time>/` (git-ignored):

- `summary.json`: every step (build check, unit tests, each shard that
  ran; the empty shards are counted, not listed) with passed or failed, when
  it started (minutes after the run began), minutes (and each shard's estimate), test counts and the names of
  the failing tests; the tests that took over 80% of their timeout or passed
  it; and the resources the run used (average, median, 95th percentile and
  peak of CPU, RAM, GPU and the Chrome and node processes, and the average
  while the most shards ran);
- `summary.md`: the same, flat: the totals (shards run, empty, passed,
  failed, timed out, slow; tests passed; the longest shard and all shards
  summed), a row for each step before the shards and only for the shards
  that failed, timed out or were slow (1.25× their estimate, or 25 minutes),
  and each failure in at most 10 lines with its log; a passing shard is a
  number in the totals;
- one log per step: `build-check.log` and `unit.log` (neither with
  `--skip-unit`, and no `unit.log` when the unit tests are skipped as passed
  on this commit), `test-build.log`, `shard-001.log`, `shard-002.log`, … (the
  full test output; the number is as wide as the count);
- `telemetry.csv`: one row every ~2 s from the start of the run: time,
  shards running, CPU %, RAM used and total, GPU 3D, copy, video and compute
  %, GPU dedicated memory, Chrome and node processes
  (`tests/tools/telemetry.mjs`). CPU and RAM come from Node itself. On
  Windows the GPU columns and the process counts come from one PowerShell
  process left running for the whole run (the counters
  `\GPU Engine(*)\Utilization Percentage`, the busiest engine of each type as the Task Manager shows them, and
  `\GPU Adapter Memory(*)\Dedicated Usage`; no `nvidia-smi` needed); on Linux
  from `nvidia-smi` when there is one, and the processes from `/proc`;
  elsewhere, or without those counters, the GPU columns stay empty and the
  summary says so;
- `timings-001.jsonl` … `timings-300.jsonl`: every browser test's time and
  timeout, and every file's time (the harness writes them when the run sets
  `SF_TIMINGS`), for the timing tables below;
- `compare.md` with `--compare`: this run against the earlier one;
- `artifacts/`: the screenshots of the tests that failed in this run.

**Comparing two runs (a benchmark).** `node tests/tools/compare-runs.mjs
<earlier run> [<later run>]` prints the totals (whole run, unit tests, all
shards summed, the longest shard, failures and timeouts, average CPU and GPU,
peak RAM and GPU memory) and the steps that failed in the later run; with
`--per-shard` also every step's minutes side by side with the change; a
run is its folder or its `summary.json`, and the later one defaults to the
latest run. With different shard counts the shard rows do not match:
compare the totals. `npm run test:full -- --compare <earlier run>` writes the
same into the new run's `compare.md`.

The console is flat: a header, one line per step before the shards, a
progress line every 5 minutes while the shards run, a line only for a shard
that failed or timed out, and one totals line ("full run PASSED in … min;
… shards run (… empty, skipped): … passed, … failed, … timed out; …/… tests
passed"). A watcher needs to wake only on a failure and at the end. The exit
code is 0 only when everything passed. The steps run in the workflow's
order: when the build check or the unit tests fail, no shard runs; then the
step "test builds" (below).

The browser is Playwright's Chromium (`npm run test:setup` once after
`npm ci`) drawing with the GPU, as users' browsers do (the run sets
`SF_BROWSER=chromium-gpu`): the frame-time checks of `screens.test.mjs` then
measure real drawing, 4K and 6K included. Without Chromium the run stops at
once and says so. `SF_BROWSER=chromium npm run test:full` runs it as GitHub
Actions does instead: the headless shell without a GPU, and `CI=true`, so
those frame-time checks only report (a 4K page takes about 100 ms a frame
there) and fail only on a stalled page. `summary.md` says which browser
ran. The test server never takes a port the browser refuses
(`net::ERR_UNSAFE_PORT`, such as 6665; `tests/browser/lib/server.mjs`).

**It stays in step with the workflow.** The commands it runs are the
workflow's own, word for word (`WORKFLOW` in `tests/tools/full-run.mjs`:
`npm run build:check`, `npm run test:shard -- <n>/<count>`, the same shard
plan from `tests/tools/shards.mjs`), but for the unit tests, which the
workflow runs in shards (`npm run test:unit-shard -- <n>/20`) and the full
run all at once (`npm run test:unit`, the same files); only the setup each
runner does (`npm ci`, installing Chromium) is done once by hand.

**The counts and time limits are set in one place,
`tests/ci-config.json`:** the unit shards and their limit
(`unit.shards`, `unit.shardMinutes`), the whole unit suite's limit
(`unit.wholeMinutes`: the local full run, which runs it in one go),
the browser shards and their limit (`browser.shards`,
`browser.shardMinutes`). The scripts read it; the workflows cannot read a
file for a matrix or a `timeout-minutes`, so they write the values out, and
`tests/unit/shards.test.mjs` fails when a workflow's `run:` lines, a matrix
or a limit differs, naming the file to change and the key.

**The test builds are written once a run.** `npm run test:unit`, a unit
shard, a browser shard and the full run write `tests/.build/` before any
test file starts and run the files with `SF_PREBUILT=1`; a test file takes
the builds from `testBuilds()` (`dev/build.mjs`), which writes nothing
then (and at most once a process otherwise). In the full run the step "test
builds" writes `tests/.build/` once (`npm run build:test`) before the first
shard, and every shard runs with `SF_PREBUILT=1`: `npm run test:shard` and
the test harness then write nothing, so shards running side by side never
disturb each other and their starts cost no build. Why: builds in every unit
file (106 a run) took about 77 of the unit suite's 92 summed minutes (44
minutes on GitHub's four-core runner), and when each of 16 shards built its
own, the CPU was held for over two minutes before any browser opened.

**It reports on GitHub.** After a whole run (not `--shards` or `--skip-unit`;
a run that skipped the unit tests because they passed on the same commit is
a whole run, and its status says "unit tests from an earlier run")
it sets the commit status `local-full-suite` on the tested commit, success or
failure with a one-line description, through the `gh` command line and the
account signed in there (no token is stored; `tests/tools/post-status.mjs`).
For a failed run the status links a secret gist (not listed, readable by
whoever has the link) holding `summary.md` alone, and only when
`tools/privacy-check.sh` finds nothing in it (with the repository's word
list; without one the check does not run and the summary is withheld);
otherwise the status says the summary was withheld. Nothing is posted for a
run with uncommitted changes or for a commit GitHub does not have yet: push it, then run
`node tests/tools/post-status.mjs <the run's folder>`. The status is
information; the check a pull request must pass is still "Skyfolk tests".

After a failure, read `summary.md`, then the failing shard's log; repeat one
shard with `npm run test:shard -- <n>/<count>` (the number and count from the
summary).

## Running

Needs Node 22 or newer, then once `npm ci` and `npm run test:setup`
(Playwright and its Chromium).

```sh
npm ci                  # once: installs Playwright (dev dependency only; nothing is deployed)
npm run test:setup      # once: Playwright's Chromium, the browser of the workflow and of test:full
npm run hooks           # once: the pre-push hook (the privacy check, below)
npm run build           # src/ -> dist/skyfolk.js + dist/skyfolk-show-<id>.js (reviewer / main branch)
npm run build:check     # exit 1 when any file of dist/ is not what src/ builds
npm run test:unit       # always, before every push (builds tests/.build/ first)
node --test tests/browser/caps.test.mjs   # the browser suites your change touches
SF_SEASON=<id> node --test tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs   # one season
SF_SKIP_BUILT_CHECK=1 npm run test:unit   # in a holiday branch (dist/ is not rebuilt there)
npm run test:full       # the full run: unit, then the browser shards side by side (see above)
npm test                # everything, unit then browser, one file pair at a time (over 2 h)
npm run test:browser    # the whole browser suite
```

An agent (a coding agent, a builder, a script reading the output) uses the quiet forms
of the unit and targeted browser commands (next section); `npm test`,
`npm run test:browser` and `npm run test:full` have none (the full run's
console is short already).

### Quiet runs (agents use these)

The commands above print a line per test (Node's spec reporter): a whole
unit run is over 5,000 lines. A run whose output an agent reads uses the
quiet form instead. It prints the totals and each failure in full and
nothing for a passing test:

```sh
npm run test:unit:quiet                   # the unit tests (npm run test:unit, quiet)
SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet   # the same in a holiday branch
npm run test:quiet -- tests/browser/caps.test.mjs   # the browser suites your change touches
npm run test:quiet -- --test-name-pattern="fling" tests/browser/scroll.test.mjs   # one test
SF_SEASON=<id> npm run test:quiet -- tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs   # one season
npm run test:shard -- 3/60 --quiet        # one CI shard
SF_QUIET=1 npm run test:unit              # SF_QUIET=1 makes test:unit, test:unit-shard and test:shard quiet too
```

`npm run test:quiet -- <args>` (`tests/tools/quiet.mjs`) is `node --test`
with the quiet reporter: every argument goes to `node --test` as given
(options before the files: Node ignores an option after the first file), and
the environment (`SF_SEASON`, `SF_BROWSER`, …) passes through. Each runs the
same tests as its plain form, with the same exit code (0 only when
everything passed); only the printing differs. People keep the plain
commands.

What it prints (`tests/tools/quiet-reporter.mjs`), in the spec reporter's
own words:

- on success, eight lines: `ℹ tests …`, `ℹ suites …`, `ℹ pass …`, `ℹ fail 0`,
  `ℹ cancelled …`, `ℹ skipped …`, `ℹ todo …`, `ℹ duration_ms …` (the unit
  runner adds a line about the test builds before them);
- on a failure, before the totals, a `✖ failing tests:` block with, for each
  failing test as it fails (so a run stopped by a time limit still shows the
  failures before it), `test at <file>:<line>:<col>`,
  `✖ <suite> › <test> (<ms>ms)` (and `in <test file>` when the test was
  declared in a helper file) and its error in full (message, actual and
  expected, the stack without Node's own frames); a file that fails to load,
  throws after its tests or exits early is a failing test named after the
  file, with its exit code or signal; a test that failed only through its
  subtests is not listed (its subtests are), but `ℹ fail` counts it, and a
  line says how many such tests there were;
- under them, for each failing file, its last 40 lines of output
  (`console.log`, `console.error`, its diagnostics, such as an error thrown
  after its tests ended); a passing file's output is not printed.

The full run (`npm run test:full`) keeps every log whole: it ignores
`SF_QUIET`, and its console is short already. The log parser it uses reads
the quiet output too (`tests/unit/quiet-reporter.test.mjs`).

The shards:

```sh
node tests/tools/shards.mjs          # the CI plan (60 shards): files and estimated minutes per shard; both plans' longest shard and total
node tests/tools/shards.mjs --add-shows tables      # the plan with the shows the tables time but this branch has not
node tests/tools/shards.mjs --extra-shows 16:250   # the plan as if 16 made-up shows came, 250 s each
node tests/tools/timings.mjs test-results/full-run/<date>_<time>   # the timing tables, refreshed from that run
npm run test:shard -- 3/60           # repeat one CI shard locally (writes the test builds first)
git push origin HEAD:test/<name>     # keeps the work on GitHub (starts no run)
```

Every push, a `test/<name>` branch included, first passes the pre-push hook
(`npm run hooks` once after cloning, and again when `tools/pre-push` or `tools/pre-commit` changes):
the privacy check of `tools/README.md`, which blocks the push on any hit
(what it reads, from the pushed files to the e-mails, which must be GitHub
noreply addresses: `dev/DEVELOPER.md`, "Tests").

The shards come from `tests/tools/shards.mjs`: it finds every
`tests/browser/**/*.test.mjs` file and every show, splits the files that loop
over every show by show (the two conformance files, `keep-clear-shows.test.mjs`
and `phases.test.mjs`: each shard runs them with `SF_SEASON=<its shows>`, and
the tests of phases not about one show run in one shard, named by
`SF_SHARED`; `tests/browser/lib/split.mjs`) and balances the shards by the
durations in its tables (a file or show missing from them gets a default
estimate, so nothing is left out; `tests/unit/shards.test.mjs` checks that
every file lands in exactly one shard and every show of a split file in
exactly one shard that runs it). The keep-clear tests not about one show stay
in `keep-clear.test.mjs` (~1.5 min), an ordinary file. The tables may time files and shows this branch has not (measured on a branch
with more shows): they are ignored until those are merged, and `--add-shows
tables` shows the plan with them.

The model: a file takes its tests' time plus 30 s (`START`: its browser,
its page), a shard the longer of its two lanes plus 60 s (`SHARD_START`).
On a measured run (5 December 2026) it erred by a median of +3%, at most
+12%. The shard counts are there: `CI_COUNT` (60), the workflow's matrix,
in three rounds (GitHub's Free plan starts 20 jobs at once, and
the shards start once the unit job has ended), and `LOCAL_COUNT`, the local
full run's, 40 at a time: `localCount()` counts the plan's units (every file
not split by show, and every show), so each shard holds one file or one
show, none is empty, and the longest shard is the longest file alone. It
grows with the shows by itself; there is no number to raise.
New files and shows are placed by the plan at either count; nothing is
planned by hand. `tests/unit/shards.test.mjs` checks that the workflow's
matrix has `CI_COUNT` entries, that the local run runs the workflow's
commands and steps with the same time limits, and that the workflow runs
only for pull requests to `main` and by hand. The limit is the shard's
timeout, 55 minutes (`SHARD_MINUTES`, the workflow's `timeout-minutes`): the
unit test fails when the CI plan's longest estimate raised by the model's
worst error, 12% (`MARGIN`), passes it, with this branch's shows and with
the shows the tables add, and prints a line when that estimate passes 25
minutes (`WARN_MINUTES`), so growth shows early (then raise `CI_COUNT` and
the matrix). `node tests/tools/shards.mjs` prints both plans' longest shard
and total, and the fewest shards that stay within the limit. With 60
shards the longest is estimated at ~27 minutes with this branch's 239 shows
(~31 with the margin; the tables time no show this branch lacks), and ~13
in the local plan: the longest file alone.

**Refreshing the timing tables.** After a local full run, `node
tests/tools/timings.mjs test-results/full-run/<date>_<time>` reads its
`timings-*.jsonl` and prints `FILE_SECONDS`, `SEASON_SECONDS`, `SHOW_SECONDS`
and `SHARED_SECONDS` with that run's times (a file's own time less the 30 s
the plan adds, a show's tests summed per split file, `SEASON_SECONDS` as
[conformance-parts, conformance-rules, keep-clear-shows], rounded; whatever the
run did not measure keeps its value), followed by the tests near their
timeout. Paste them over the tables in `shards.mjs`, run
`node --test tests/unit/shards.test.mjs`, and look at the new plan.

Options (environment variables):

| Variable | Effect |
| --- | --- |
| `SF_SKIP_BUILT_CHECK=1` | skip the three "dist/ is current" unit checks (the top of this file) |
| `SF_SEASON=<id>` | the files split by show (the conformance suites, `keep-clear-shows.test.mjs`, `phases.test.mjs`) check only that season (or several: `SF_SEASON=craciun-ro,paste-ro`; an unknown id is an error); phases' tests not about one show then run only with `SF_SHARED` |
| `SF_SHARED=phases` | with `SF_SEASON`: phases also runs its tests not about one show (the shard plan sets it in one shard) |
| `SF_PREBUILT=1` | browser tests and `npm run test:shard`: the test builds are written already, so nothing builds them again (the local full run writes them once and sets it for every shard) |
| `SF_TIMINGS=<file.jsonl>` | browser tests: the harness appends every test's time and timeout, and every file's time, there (the full run sets it per shard) |
| `SF_CONFORMANCE_CONCURRENCY=n` | seasons checked at the same time by the browser conformance suites (default 1) |
| `SF_BROWSER` | which browser, below |
| `SF_CPU_THROTTLE=<n>` | browser tests: every page runs n times slower (Chrome's CPU throttling), to check a suite on a loaded machine (see "Waits on a loaded machine") |
| `SF_TV_THROTTLE=<n>` | `tv.test.mjs`: how many times slower its pages run (default 6, the television profile's CPU); with `SF_CPU_THROTTLE` too, the larger of the two applies |
| `SF_MODULE=<file>` | the unit tests load that build instead of `tests/.build/skyfolk.js` (its show files next to it) |
| `SF_LAZY=1` | the unit tests' `env.mjs` loads no show file (by default it loads every show file of the build, and so every helper file, before the suites start, so each season's code is there) |

Browser choice (`SF_BROWSER`):

- unset / `auto`: the system Google Chrome (`channel: "chrome"`) if it can be
  launched, else Playwright's bundled Chromium;
- `chrome`: only the system Chrome;
- `chromium`: only the bundled Chromium's headless shell, which draws without
  a GPU (install it once with `npm run test:setup`; the CI workflow uses this
  one);
- `chromium-gpu`: the bundled Chromium in its full headless mode, which draws
  with the GPU (`npm run test:full` uses this one).

Every test file first opens one throwaway mock page and fades its caps once
(`warmPage` in `tests/browser/lib/browser.mjs`): with a GPU, the first fade
in a new browser stays pending for about 200 ms (every later one starts at
once), which made the first timed fade of a file late.

The mock dashboard (`tests/browser/mock/index.html`; its options are listed
at the top of the file) loads every calendar file and every show file of the
card before the page is ready, so the suites start as on a page that has
every show. With `lazy=1` in its address it leaves them to the card, which
loads the calendar files it follows at start and each show file when the
show is due, as on a real dashboard (`show-files.test.mjs`,
`calendar-files.test.mjs` and the baseline tool use it). With
`shows=<id>,<id>` it loads every calendar file but only those show files:
`tv.test.mjs` opens its slowed-down pages so, because loading every show
there takes longer with each show added. The unit tests'
`env.mjs` loads every calendar file before the show files too. In the harness (`tests/browser/lib/browser.mjs`),
`openMock(env, { onPage })` calls `onPage(page)` before the page loads (to
listen to its requests from the first one), and `harness({ aliases })` has
the test server answer extra paths with given files (a missing file is a
404).

One file or one test: `node --test tests/browser/caps.test.mjs` (the harness
builds `tests/.build/` itself),
`node --test --test-name-pattern="fling" tests/browser/scroll.test.mjs`. The
browser files run two at a time (`--test-concurrency=2`); every test opens a
fresh page. A failing browser test leaves a screenshot in `tests/artifacts/`
(git-ignored).

### Waits on a loaded machine

A browser suite shares the machine with other browsers (two files at a time
locally, two per CI runner), so the page, the compositor and the test runner
can each be late by seconds. The suites hold up because they wait for
conditions, never for times:

- **Wait for the state, then check it.** `until(p, fn, arg, timeout)` (in
  the page: `T.until(fn, ms)`) polls a condition. Its deadline only ends a
  wait that will never succeed, so it is generous: `SOON` (10 s, from
  `lib/helpers.mjs`) for what follows at once or after a short fade on an
  idle machine (a fade, a dialog's effect, a re-measure, a teardown), `LATER`
  (30 s) for what comes at the show's own pace (the next pass, a periodic
  check). `capsSettled(p)` and `santaOnCard(p)` default to `LATER`. A
  cleanup check waits for the clean state with a deadline and then asserts
  it: a leak never clears, so it still fails.
- **Read and act in one step** when the state can change in between: a
  change and the check of its effect go in one `p.evaluate`; something that
  is true only for a moment (the caps' build-up) is recorded as it happens
  (an init script with a `MutationObserver`), not polled for later.
- **Before a screenshot**, wait for frames (`frames(p, n)`, in the page
  `T.frames(n)`), and check that what the picture needs (Santa, the caps)
  was there before and after it; take it again if not.
- **Settle after a weather change** with `T.decorSettled()` (caps there and
  still when the season wants them, the overlay gone when not), not a
  fixed sleep.
- **A test that needs several passes** gives its window room: breaks with
  a longer `play_minutes`, or `sfTest.SHOW.runMs = () => 600000` in the
  page, so the window cannot end in the middle on a slow machine.
- **The mock page plays with breaks** (`breaks: true`) unless the test's
  config says `breaks` itself: the card's own default is continuous play,
  and the suites were written for a window followed by a rest. A window
  shorter than a minute comes from `rhythm(run, pause)` in
  `lib/helpers.mjs`: the card takes whole minutes only, so it shortens the
  page's minute instead (`test_minute`, which the mock sets on
  `SHOW.MINUTE` and never hands to the card).
- **A grace period of the card** (the 300 ms teardown grace) is waited out
  with a timer in the page (`T.sleep`), which fires after the card's own,
  not with a wait in the test runner.
- **Timing assertions stay only where the rule is about time** (things
  hide at once on scroll: under 600 ms; gifts fade in under 400 ms), with
  room of several times the nominal duration.

To try a suite under load: `SF_CPU_THROTTLE=4 node --test
tests/browser/<file>.test.mjs`, or run it while a few CPU burners run
(`node -e "for(;;){}"` in two or three background processes; stop them
afterwards).


## Decisions on the runs

The maintainer's decisions on how the runs are split and run, with their reasons, moved here from `docs/DECISIONS.md` ("Tests"), which they still bind like any other decision there: a change here is a decision change.

- **The full run is local; GitHub Actions runs only for merges to `main`** (December 2026). `npm run test:full` (`tests/tools/full-run.mjs`) runs the workflow's steps and its shard plan (same files, the same plan cut into one shard for every file and show where GitHub Actions has 40, same limits; with the GPU at most 40 shards at once, the first 40 started 20 s apart after one build of the test builds, one per three CPU threads without it) as a plain script on the developer's machine, and writes a summary and one log per shard; it is the run before a merge or a release, and only a failure calls for reading the logs. `.github/workflows/tests.yml` runs on a pull request to `main` and by hand, never on a push to `main` or to a `test/**` branch (pushing a `test/**` branch only keeps the work on GitHub). That GitHub run stays **the gate** for a merge to `main` and a release: its last job, named "Skyfolk tests", passes only when the unit tests and every browser shard passed, and is the check the gate names. The local run draws with the GPU (Playwright's Chromium in its full headless mode, `SF_BROWSER=chromium-gpu`), as users' browsers do, so its frame-time checks measure real drawing; GitHub Actions stays without a GPU. The local run goes back to GitHub's way (`SF_BROWSER=chromium`) only when a difference between the two makes a pull request's run fail and no reasonable fix exists. The runner runs the workflow's own commands with the same plan and limits, and a unit test fails when the workflow and the runner differ. A whole local run sets the commit status `local-full-suite` on the tested commit through the signed-in `gh` (no stored token); a failed run's summary goes into a secret gist only after the privacy check passes on it. Why: one full run per branch push on GitHub repeated what the local run already showed, and the local run needs nothing watching it. **The unit tests run once per commit locally** (6 December 2026, chosen by the maintainer): a full run that passes them on a clean tree records the commit (`test-results/unit-passed.json`, git-ignored), and the next full run skips them only on that same commit with a clean tree, saying so; `--unit` runs them anyway, and GitHub Actions runs them on every pull request as before. Why: they take ~10 minutes and fill the CPU, and a second run on an unchanged commit (often a browser rerun) learns nothing from them. While working: the unit tests and the browser suites a change touches.
- **Shards** (since 6 December 2026, chosen by the maintainer, **20 on GitHub Actions and 200 locally**; **300 locally** since 8 December 2026, when the plan passed 200 units, so that a shard still holds one file or one show). The browser suite runs in **20 shards on GitHub Actions** (`CI_COUNT` in `tests/tools/shards.mjs`, the workflow's matrix), all in **one round**: the Free plan runs 20 jobs at once, and the shards start only after the unit job (`needs: unit`), so none waits for a free runner (25 ran in two waves). **Locally it runs in 300** (`LOCAL_COUNT`), 40 at a time: more shards than the plan has units, so a shard holds one file or one show (a second one only in its free lane), the longest shard is the longest file alone (~13 minutes), and a failure is one file or show, rerun alone in 1 to 13 minutes instead of a 14-minute shard. About 50 shards are empty; the full run skips them, does not start or count them as run, and reports how many. Start-up is small (measured ~1.5 s a file for its server, browser and first page, ~1.5 s a shard), so the extra shards cost little: the first run at 200, 20 at a time, passed in 52.4 minutes, its browser part 41 (29 with 32 shards of several files), because 20 one-file shards are only ~20 browsers; hence 40 at a time (below), its browser part estimated at 20–25 minutes. Both are cuts of the same plan; new test files and shows are placed by `shards.mjs` at either count with no manual re-planning. **The plan's model** was refitted to that benchmark: a file takes its tests' measured time plus 30 s (`START`), a shard the longer of its two lanes plus 60 s (`SHARD_START`); on the measured run it erred by a median of +3%, at most +12%. The timing tables are that run's (76 shows, the 16 Portuguese ones included: an entry for a file or show a branch has not is ignored until it is merged); `whats-on.test.mjs` and `open-page.test.mjs` keep the default (their measured 2 s is not their time). The limit is the real one: a unit test fails when the CI plan's longest shard, its estimate raised by the model's worst error (12%), passes the shard's 55-minute timeout, with the shows here and with the shows the tables add, and reports when that estimate passes 25 minutes, so growth shows before it fails (then raise `CI_COUNT` and the matrix). At the decision, with 20 shards the longest shard was estimated at ~21 minutes with 60 shows and ~23 with the 76 measured (~24 and ~26 with the margin); with 300, ~13, the longest file alone (`node tests/tools/shards.mjs`, `--add-shows tables`, prints both); `--extra-shows <n>:<seconds>` shows the plan with made-up shows. The current plan, with 122 shows in 20 shards, is ~39 minutes, ~44 with the margin (`node tests/tools/shards.mjs` prints it): above the 25-minute report, under the 55-minute limit. **Every file that loops over every show is split by show**: the two conformance files, `keep-clear-shows.test.mjs` (every show's main part with the strip lower down, moved out of `keep-clear.test.mjs`, whose other tests, ~1.5 minutes, run as an ordinary file) and `phases.test.mjs` run in a shard with `SF_SEASON=<its shows>`, and the tests of phases not about one show run in one shard (`SF_SHARED`), so no single file sets the shortest possible run. A show's seconds are `[conformance-parts, conformance-rules, keep-clear-shows]` in `SEASON_SECONDS`; phases was measured only whole (907 s), so its per-show times are an estimate (an even split) until a run measures them. Phases stays split: whole, it alone sets the plan's floor (~16.6 minutes in one shard), which would be the longest local shard; split, the floor no longer grows with every new show (at 25 shards, the count it was measured at, split and whole were within ~0.3 minutes). The timing tables (per file, per show of each split file, the shared tests) are refreshed from a local full run's own records (`node tests/tools/timings.mjs <run>`). **Locally the test builds are written once**, before any shard starts, and the shards and their test files build nothing (`SF_PREBUILT=1`): when each of 16 shards started together ran its own build, the CPU was held for over two minutes before any browser opened. **Locally the first wave starts 20 s apart** (10 s until 10 December 2026, when the maintainer widened it after a run whose 40 shards held the CPU at 100% and lost 18 shards to pages timing out; still 40 at a time; each shard's limit counts from its own start), so dozens of browsers do not start in the same second; after it a shard starts as soon as one ends (since 6 December 2026, chosen by the maintainer: with 168 shards a 10 s gap before every start alone took 28 minutes, and later shards end at different times anyway); GitHub Actions starts its jobs as it does, each runner writing its own builds. **The local run records its telemetry**: CPU, RAM, GPU and the Chrome and node processes every ~2 s (`telemetry.csv`; on Windows from the GPU performance counters through one PowerShell process left running, no `nvidia-smi`; without counters the GPU is left out), each shard's start and minutes, and the tests that took over 80% of their timeout or passed it, summarized in the run's `summary.md`; `node tests/tools/compare-runs.mjs <earlier run>` compares a run with an earlier one in total (`--per-shard`: shard by shard too). **The local run reports flat** (6 December 2026, with the 200 shards): the console shows a header, the steps before the shards, a progress line every 5 minutes, a line only for a shard that failed or timed out, and one totals line; `summary.md` gives the totals and a row only for the steps before the shards and the shards that failed, timed out or were slow (1.25× their estimate, or 25 minutes), each failure in at most 10 lines with its log; `summary.json` keeps every shard that ran. A passing shard is a number in the totals, so nothing needs to wake for it. **Locally at most 40 shards run at once** (`LOCAL_JOBS`, `defaultJobs`; 40 since the first run at 200 shards, 6 December 2026, chosen by the maintainer; `--jobs` sets another number): a shard that ends makes room for the next. The limit is really in browsers: a shard runs its files on two lanes, so a shard of several files is about two browsers and a shard of one file one. 20 shards of several files (~40 browsers) held ~39% CPU and passed; 20 shards of one file (~20 browsers) held ~9–13%, the PC half idle; so 40 shards of one file are the same ~40 browsers. All 32 at once held the CPU at ~100% (RAM ~40 GB, GPU 3D ~30%) and failed seven timing checks that passed when the same 6 shards ran alone (~17% CPU); a shard takes about 13 minutes either way, since its time is mostly the shows' own playing time, so a limit on how many run at once costs a few minutes and leaves the timing checks spare CPU. GitHub Actions is unchanged but for the count. Why: the run's limit is time, not the machine (the 16-shard run used ~30% CPU and a fifth of the RAM), a model checked against a measured run predicts where the margin is, and a run that reports its own resources and slow tests tells where the margin went. **The browser shard limit is 55 minutes** (11 December 2026, chosen by the maintainer while releasing 0.3.0; 35 before): with 95 shows the conformance file alone took 31 minutes in one GitHub shard and that shard passed 35 minutes twice, so the limit was raised and the count kept at 20, all in one round (more shards would wait for a second round on the Free plan).
- **60 shards on GitHub Actions** (31 December 2026, chosen by the maintainer; 40 before). About 77 more everyday shows are planned, and 40 shards were already estimated at ~40 minutes at the longest (44 with the margin, of 55). The Free plan runs the 60 in three rounds of 20. The next entry's local plan stays.
- **40 shards on GitHub Actions, and one for every file and show locally** (24 December 2026, chosen by the maintainer; this replaces the two counts of the entry above, 20 and 300). **GitHub:** with about 66 more shows, 20 jobs would take an estimated 67 minutes at the longest, past the 55-minute limit; 40 jobs take about 35. The Free plan still starts 20 at once, so the 40 run in two rounds and the whole browser run takes about as long as before (~75 minutes instead of ~70, estimated), while a failure reruns a job half the size. More jobs do not help: each spends its first minutes installing, and a run may have at most 256. The 55-minute limit stays. **Locally:** the count was typed in (200, then 300) and had to be raised whenever the shows passed it. Now `localCount()` counts the files and shows on disk, and on equal estimates the plan takes an empty shard first, so each shard holds exactly one of them. 40 at a time, as before. The numbers of the local shards therefore change when a file or show is added: rerun a shard (`--shards`, `test:shard`) with the count its own run printed.
- **Unit tests in 20 shards on GitHub Actions, built once a run, every count and limit in one file** (6 December 2026, chosen by the maintainer, while releasing 0.2.8). The unit job passed its 25-minute limit on GitHub's four-core runner and then took 44.7 of 45 minutes, against 9 minutes on a 24-thread machine. The cause: every unit file built every show on import (`env.mjs`), and six built twice, so a run made 106 full builds, about 77 of the suite's 92 summed file-minutes; parallel files hid it locally. Now `npm run test:unit` and each shard write the test builds once and run the files with `SF_PREBUILT=1`; a file takes the builds from `testBuilds()` (`dev/build.mjs`), which writes nothing then and at most once a process otherwise, and a unit test fails if a unit file calls `writeTestBuilds()` itself. The files then sum to ~15 minutes locally, five build-heavy files making most of it. On GitHub the unit job runs in **20 shards** (`tests/tools/unit-shards.mjs`: the files, longest first, each on the emptiest shard, timed by `UNIT_SECONDS`, each file in a process of its own; a file not in the table counts 1 s), each within **15 minutes**; the browser shards start when every unit shard has passed. The local full run runs the same files at once (`npm run test:unit`). **`tests/ci-config.json` is the one place for the counts and limits**: `unit.shards`, `unit.shardMinutes`, `unit.wholeMinutes` (60: the whole suite in one go, the local full run), `browser.shards`, `browser.shardMinutes`. The scripts read it (`tests/tools/ci-config.mjs`); GitHub Actions cannot read a file for a matrix or a `timeout-minutes` without an extra job, so the workflows write the values out and `tests/unit/shards.test.mjs` fails, naming the workflow file and the key, when one differs. Why: the 45-minute run failed only because the workflow's limit and the local runner's were two numbers in two files; one source and a test that names the file make that drift a local failure, caught before a push.
- **A build's time does not grow with shows times core names** (22 December 2026). With 138 shows the shard that runs `build.test.mjs` alone passed its 15 minutes on GitHub: that file makes over a dozen full builds, and each took about 46 seconds there. The cause was one line of `dev/build.mjs` that read and searched every show file again for each core name; it now does so once for all of them (and once for all the helper families), the built files are byte for byte the same, and a build takes about 2 seconds instead of 42 on the same machine (about 4 with twice the shows). The 20 shards and the 15 minutes stay, and no test file was split: a show's own unit tests are already one file per show, spread over the shards, so the files that build everything were the ones that grew. `build.test.mjs` counts the reads and searches of one build and fails when they pass a few a file, so the growth cannot come back unseen; `frame.test.mjs` no longer waits two real minutes for its two windows; `UNIT_SECONDS` was measured again (three files at a time on four cores).
- **One unit job for pull requests and releases** (6 December 2026, chosen by the maintainer after releasing 0.2.8): the unit shards are defined once, in `.github/workflows/unit.yml` (`on: workflow_call`): its matrix, its limit and its commands. `tests.yml` calls it as its job `unit` (the browser shards and the gate need it), and `release.yml` calls it as its job `unit` too; `publish` needs it and the checks job `check`, which no longer runs unit tests of its own. A unit test fails when either workflow stops calling it or runs `npm run test:unit` itself. Why: the release ran the whole suite in one job with a limit of its own while pull requests ran 20 shards, two definitions to keep in step; now a change to the unit tests' setup is made in one file and both paths run it.

## The regression baseline

`tests/fixtures/render-baseline.json` holds what the card renders with **no
season and no preview** for 533 scenes (`tests/browser/lib/matrix.mjs`): the 14
presets of `dev/preview.html` × dark × feels-like, every condition × time of day
× band, and the options, clamps, units and missing-data cases. Per scene: the
layer key, class, gradient and HTML, the strip text and icon, the preview tag
and the CSS variables on `<html>`. `render.test.mjs` fails on any difference and
prints the first ten.

The scenes render with `seasonal: false`, so the baseline does not depend on
which seasons a build contains: adding a season never changes it (if it
fails in a holiday branch, shared code was changed). It is taken on the mock
with `lazy=1`: the sky only, no show file is loaded.

Regenerate it **only on purpose**, after a deliberate change to the sky, and
review the JSON diff in the commit:

```sh
npm run baseline        # from the test build of src/ (tests/.build/skyfolk.js)
node tests/tools/make-baseline.mjs --file some/other.js --out /tmp/b.json   # compare another version
```

## What each layer covers

The index of what each test layer and file covers, for finding the test of a behaviour, is in [`tests/COVERAGE.md`](COVERAGE.md).

## Reviewing a holiday on a tablet or phone

No console needed: open the dashboard with `sf_preview` in the address
(details in `dev/DEVELOPER.md`, "Preview from the page address"). Prefer the
hash form; Home Assistant sometimes rewrites the query.

1. Pick the season and beat (`<id>`, `<id>:lead|day|after`, plus a day index)
   and, if you like, the weather, the time of day and a temperature.
2. Open, for example:
   - `http://homeassistant.local/<dashboard>/<view>#sf_preview=craciun-ro:day:0,night` (Santa, live weather)
   - `http://homeassistant.local/<dashboard>/<view>#sf_preview=paste-ro:day:1,snowy,night,-5`
   - `http://homeassistant.local/<dashboard>/<view>#sf_preview=sf-andrei-ro:lead:1,dusk,force`
     (`force`: plays even with animations switched off on the device, for example a desktop with animations turned off)
   - `http://homeassistant.local/<dashboard>/<view>#sf_preview=night,rising,clear-night` (the small hours; `rising:0` is the evening)
3. The strip shows `PREVIEW` and the spec, so you know what is forced. The
   show starts ~2 s after the card appears and repeats every few minutes.
   Switching views keeps the preview; open `#sf_preview=off` or reload the
   plain address to return to normal.

Tests: `tests/unit/url-preview.test.mjs` (parser, the `rising` token, memory, precedence) and
`tests/browser/url-preview.test.mjs` (on the mock).

## Live self-test on the real dashboard

`dist/skyfolk-selftest.js` is a separate file (not part of the card's
size). The card loads it only on demand, from its own folder (derived from
the card module's URL) and with the same query string (cache tag) as itself,
the same rule as for the show files. **It ships with the card**: a
Marketplace install downloads every file of the release into one folder; for
a manual install copy every `.js` file of the release into the same folder
(`www/skyfolk/` in the Home Assistant configuration folder, served as
`/local/skyfolk/`). The Marketplace adds its own cache tag; for a manual
install bump the resource's `?v=N`, and every file is fetched fresh.

The self-test loads the show file of the season it tests first, whether or
not that show is due (self-test API 5: the card may list a show whose file
is not loaded yet).

Start it in one of two ways:

- **URL flag** (phone, tablet, desktop; no console needed): open the dashboard
  with `?sf_selftest=1` at the end of the address, e.g.
  `http://homeassistant.local/<dashboard>/<view>?sf_selftest=1`. With
  `?sf_selftest=force` it also runs the show checks on a device set to reduce
  motion (for this run only). Add `&sf_season=<id>` to test one season
  (`&sf_season=snowman`, `&sf_season=craciun-ro:lead`); without it the season
  active now is tested, else Christmas. If the address already has a `?`, add
  `&sf_selftest=1`. The flag works on the page load; the test starts about a
  second after the card appears.
  - iPhone (Safari or the Companion app's browser): type the address in
    Safari. In the Companion app there is no address bar;
    use Safari.
  - Kiosk tablet (a kiosk app or a browser): set the start URL with the flag
    once, reload, then remove it again.
- **Console**: `skyfolkFind()[0].runSelfTest()` (see `dev/DEVELOPER.md` for
  `skyfolkFind`); `runSelfTest({ panel: false })` skips the panel,
  `runSelfTest({ force: true })` overrides reduced motion,
  `runSelfTest({ season: "snowman" })` tests that season.

A progress line shows at the top while it runs (15 s to a minute; do not
scroll or tap meanwhile). Then a panel lists each check as PASS, FAIL or SKIP
with one line of detail, a summary line, **Copy report** (copies the JSON; on
`http://` pages it selects the JSON in the box below for you to copy) and
**Close**. The same JSON is the result of the Promise and of
`await window.skyfolkSelfTest`.

Checks, the basics: module, self-test and show file versions match (the
self-test API, the cache tag, and the show file of the season under test
loaded, with the helper files it names);
card configured and its entities exist; sky layer present and covering the
layout viewport; **sky actually visible** (at empty spots between the cards
it walks the paint stack through the shadow roots and fails if anything
opaque, including a `::before`/`::after` backdrop, sits above the sky, naming
the element and the CSS variable behind its background); background
variables applied; reduced-motion state; the season under test; the forced
preview (the season's weather and a date on which it is active) shows the
PREVIEW tag. Then what the season's `selftest` descriptor asks for (Christmas:
snow caps on every card top; caps hide on scroll and come back aligned, it
scrolls the real scroller by 120 px and back; Santa on a card top; Santa hops
off on scroll; sleigh seen; Santa returns. The snowman: the caps, and the
snowman decoration on a card, hidden on scroll and back). For every season:
nothing of the show (characters with their glows, particles, decorations)
covers the weather strip or reaches into the zone, and no turning rig lacks
a declared reach (12 s sampled). Last: the weather
more-info dialog hides what is on the cards and closing brings it back; the
card's listeners and elements are cleaned up after the show is stopped; no
errors from the card. Each check has its own time limit; a check whose
prerequisite did not pass is skipped, the others still run. Scroll steps wait
for the browser to deliver the scroll event (up to 3 s) and SKIP with "page
did not deliver scroll events (background tab?)" when it never comes: keep
the tab in front while it runs.

It is read-only for the home: it never taps or clicks anything, calls no
Home Assistant API and creates nothing; it reads `hass.states` already in the
page. The only dialog it opens is the more-info of the card's own weather
entity, and it closes it again (with `history.back()` while the URL carries
HA's `more-info-entity-id`, as HA 2026.11 needs; never otherwise), also when
a check failed. Afterwards it restores the preview (any YAML
`preview:` applies again), stops the show it started (the normal pause
follows), restores the scroll position and the reduced-motion setting, and
removes the panel when you close it.

## The visual editor on a real Home Assistant (manual checklist)

The live self-test cannot open a dialog, so the editor is checked by hand on
the test channel (dev build) after a change to it, and once on a Marketplace
and a manual install:

1. The card is in the card picker ("Skyfolk"); adding it writes only
   `type: custom:skyfolk-card`.
2. The editor opens. The browser console has one line saying whether
   Home Assistant's form or the editor's own drew the options.
3. The weather entity picker lists only weather entities; the sun picker only
   sun entities.
4. Untick a holiday, Save: the code editor shows
   `shows: { holidays: { <id>: false } }`. Switch to the code editor and
   back: both agree. Tick it again: the line goes.
5. A card with the old `seasons:`: open the editor and close it without a
   change: nothing changes. Change something: `seasons:` has moved into
   `shows:`.
6. Pick a preview (▶, a part), close the dialog: that show plays one window
   on the dashboard; nothing plays while the dialog is open. Again, then
   open a dialog on top (an entity picker's dialog, if one opens) and
   close it, and switch to the code editor: nothing plays until Save or
   Cancel closes the card dialog. Again, and close the card dialog with the
   browser's Back (or the phone's back button): the pick plays.
7. In the dialog's two columns (a window 1000 px wide or more): ▶ and a
   part play the show in the preview half, under the card, on a model
   dashboard (a top bar, a strip, five plain cards), with "Playing in the
   preview" and Stop in the row and the panel; Stop takes it away; closing
   the dialog afterwards plays nothing more. The network panel shows the
   core and the show's files loaded once more for the frame, answered from
   the browser's cache (or a 304), and nothing else. The same in Firefox,
   Safari and the companion apps where they show two columns. In one
   column (a phone): the pick waits for the dialog to close, as before.
8. With reduced motion on the device: the note at the bottom; the ▶ buttons
   still work (the preview plays with motion forced).
9. Delete `skyfolk-editor.js` from a test install and reload: the editor
   says it could not be loaded, the card still draws, the code editor works.

## Shows without the sky on a real Home Assistant (manual checklist)

`sky: false` (`docs/DECISIONS.md`, "Shows without the sky"). On the test
channel:

1. A view with a background image and a custom theme (its own top bar and
   heading colours): with the sky off both show untouched, by day and at
   night; the weather strip sits on them with its translucent box.
2. In the editor, switch "Sky and weather" off and Save: the sky goes at
   once, without a reload, and the view's own background and colours are
   back. Switch it on and Save: the sky is painted at once.
3. The night shows on a light and on a dark theme with the sky off (New
   Year's fireworks, the fireflies, Martinstag's lanterns, Christmas Eve's
   sleigh, with `#sf_preview=<id>:day,night,sky:0`): note what reads badly
   as backlog entries; nothing is fixed in the shows for it.
4. A phone: the strip, a show on the cards and no sky.
5. `?sf_selftest=1` with the sky off: "No sky layer" and "View variables
   untouched" pass, "Sky actually visible" is skipped.
6. A view with a background image and the sky on: the view's image covers
   the sky (it wins, 10 December 2026), and the editor's Sky section says
   so under its switch; `?sf_selftest=1` skips "Sky actually visible" with
   "the view has its own background image, which covers the sky (remove
   it in the view's settings to see the sky)" instead of failing it.
   Removing the image in the view's settings brings the sky back, the line
   goes and the check passes again.

## The "what's on today" card on a real Home Assistant (manual checklist)

Run on a real Home Assistant for 0.3.1. On the test channel:

1. The card picker lists "Skyfolk: what's on today"; adding it writes only
   its `type`.
2. On a view with the Skyfolk card, its line names today's show; a tap opens
   the explanation over the dashboard in the theme's colours (light and
   dark), and snow caps, puddles and characters are gone until it closes.
3. Close, Escape and leaving the view close it; the dashboard comes back.
   On a television whose app turns the remote into a mouse, on a day with a
   long text: the arrows at the foot scroll it to the end and Close, always
   in view, closes it.
4. The network panel shows `skyfolk-today.js` once, from the card's folder,
   and nothing else from the card until the dialog opens; opening it on a
   day (Nicolinas, 29 November to 7 December, with Portugal followed) shows
   `skyfolk-about-<id>.js` once for the page, the dialog's text matches what
   the cards play now, and a source link opens in a new tab.
5. Edit the today card: a few lines of text open, no settings: "This card
   has no settings of its own" and where the Skyfolk card is (this view, the
   card with the weather strip). Save stays off; Cancel asks nothing and
   nothing changes. The network panel shows no `skyfolk-editor.js`.
6. Edit the Skyfolk card (the weather strip), add a calendar, Save: one
   save of the dashboard. One undo in Home Assistant's edit mode takes it
   back. No "externally updated" message appears.
7. Look at the today card's YAML in its code editor: it holds only its
   `type`. A leftover block from 0.3.0 is ignored; delete it by hand.
8. With no Skyfolk card on the dashboard the today card's editor says how
   to add one; with the Skyfolk card on another view, it names that view.

## After a release with skyfolk.zip (manual checklist)

Once, after the first release that carries `skyfolk.zip`, on a Home
Assistant updated to 2026.12 or later, installed from the Marketplace:

1. The release's assets list `skyfolk.zip` beside every `.js` file.
2. Update Skyfolk in the Marketplace (or install it). Its log names
   `skyfolk.zip` as downloaded, with no "is not usable" warning; the
   install folder holds every `.js` file of the release, no `skyfolk.zip`
   and no subfolder.
3. Reload the dashboard: the card draws its sky and `Skyfolk <version>`
   in the console names the new release.
4. Open a show with a forced preview link (`#sf_preview=<id>` with `force`):
   it plays. In the browser's network panel, no request to the install
   folder answers 404 (core, show, helper and about files).
5. `?sf_selftest=1`: all PASS.

## After a Home Assistant update (manual checklist)

1. Open your dashboard with `?sf_selftest=1` in a desktop browser: all PASS?
   A FAIL on "Sky actually visible" names the new backdrop and its variable:
   add that variable to `_layer()` / `_remove()` in the card (as was done for
   `--ha-panel-background` in 2026.11), add it to the mock and to the tests.
2. Same on a tablet and a phone.
3. By eye, a minute on the dashboard: the sky matches the weather and time of
   day; the strip text is right; night turns the header light; the headings
   read over the sky (light or dark) by day and at night.
4. In season (or with `seasonal_preview: craciun-ro`, or `?sf_selftest=1&sf_season=<id>`
   for each season): Santa walks on the card tops, not under the header; caps
   sit on the card tops; scrolling hides them and they come back; the
   more-info dialog covers everything.
5. Leave the dashboard for Settings: the normal theme comes back (no sky).
6. Browser console: no errors from `skyfolk`.
7. Puddles: in the browser's network panel, filter the websocket frames for
   `history`, load the dashboard once: exactly one
   `history/history_during_period` frame for the weather entity, and its
   answer has the shape `{ "<entity>": [{ "s": …, "lu": … }, …] }`; no
   second one over ten minutes, a view change and a dialog.
