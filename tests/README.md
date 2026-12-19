# Tests for Skyfolk

The card is built from `src/` (`npm run build`, see
`dev/SEASONS.md` for the layout and for adding a holiday): the core
`dist/skyfolk.js`, one show file per show, `dist/skyfolk-show-<id>.js`, and
one helper file per family of shared helpers that only some shows use,
`dist/skyfolk-helpers-<family>.js`.
**The tests never load the committed `dist/`**: they first build the
sources into `tests/.build/` (git-ignored; `node dev/build.mjs --test` or
`npm run build:test`, done by the npm scripts and by the test harnesses
themselves, except where `SF_PREBUILT=1` says they are written already). Each test build is a folder like an install: the core, its show
and helper files and a copy of `dist/skyfolk-selftest.js` (the card loads
them all from its own folder):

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
| Browser | The real card on a mock Home Assistant dashboard in headless Chrome (Playwright) | `tests/browser/` | ~2 h 15 min locally two at a time; with `npm run test:full` (300 shards, 40 at a time, the first 40 20 s apart, GPU) estimated at about 20–25 min after the unit tests (41 min measured at 20 at a time); ~35–40 min on CI (20 shards in one round) |
| Live self-test | Checks the deployed card on the real dashboard, on any device | `dist/skyfolk-selftest.js` | ~15–60 s |

**The full run is local: `npm run test:full`** (`tests/tools/full-run.mjs`).
It does what the GitHub Actions workflow does, as a plain script on your own
machine: "dist/ is what src/ builds", the unit tests, then the whole browser
suite cut by the workflow's plan into 300 shards (the workflow's has 20;
about 170 hold tests, one file or one show each, and the empty ones are
skipped and not counted; each with two browsers, a 55-minute limit per shard counted from the shard's own
start, every shard runs even when another fails), at most 40 at a time
with the GPU (`--jobs` sets another number), one per three CPU threads
without it. The first 40 start 20 s apart, so their browsers do not all
start in the same second; after that a shard that ends makes room for the
next at once (shards end at different times). A shard of one file uses one
browser, its second lane idle, so 40 of them are about the 40 browsers of
the earlier 20 shards of several files (~39% CPU, passed); 20 of them held
only ~9–13% (6 December 2026, chosen by the maintainer). A shard's test
concurrency is two, or one for a shard of one file (`laneCount`), so no
idle lane exists; node starts a file's process, and the file its browser,
only for a file it runs, so the second lane of a one-file shard never
started a browser either (its Chrome processes were about half those of a
two-file shard). GitHub's 20 shards always hold several files, so they keep
two lanes. The test builds are written once before the first shard starts, and no shard or test file
builds again (`SF_PREBUILT=1`): when each of 16 shards built its own, the
CPU was held for over two minutes before any browser opened. With the GPU,
all 32 at once held a 24-thread machine's CPU at ~100% and failed seven
timing checks that pass on a quieter machine, while 6 at once used ~17%
(6 December 2026; about 0.8 GB of RAM a shard at its peak). A shard's time
is mostly the shows' own playing time (about 13 minutes whether 6 or 32
run), so 20 at a time leaves the timing checks spare CPU. With 200 shards
(since 6 December 2026, chosen by the maintainer) the first run, 20 at a
time, took 52.4 minutes, its browser part 41 (all 168 shards passed): 20
shards of one file are only ~20 browsers. At 40 at a time the browser part
is estimated at about 20–25 minutes, its floor the longest single file
(~12 minutes), and a
failed shard is one file or one show, rerun alone in 1 to 13 minutes. Without the GPU the timing checks (frame times, fades
after a scroll, page loads) need spare CPU: with Playwright's Chromium on
24 threads, 16 shards at once failed many of them, each passing alone. While it runs it samples CPU, RAM and GPU every
2 s (below). Run it before a merge to `main` or a release. Pushing a `test/<name>`
branch only keeps the work on GitHub; it starts no run.

**GitHub Actions runs only for merges to `main`**: `.github/workflows/tests.yml`
runs on every pull request to `main` (every push to one runs again) and when
started by hand (Actions tab → Skyfolk tests → Run workflow); never on a push
to `main` or to a `test/<name>` branch. It runs the same steps on runners:
the unit tests in 20 shards (`.github/workflows/unit.yml`, their one
definition, which the release workflow calls too; `tests/tools/unit-shards.mjs`: the files
balanced by their measured time; `npm run test:unit-shard -- 3/20` repeats
one), then the browser suite in 20 (Playwright's Chromium; GitHub starts 20
at once; each runner writes its own test builds). Its last job,
"Skyfolk tests", passes only when every unit shard and every browser shard
passed: it is
the check a pull request to `main` must pass, and a release tag is refused
unless a successful run tested its files. A failing shard uploads its screenshots
as the artefact `skyfolk-test-artifacts-shard-<n>`.

**While working** run the unit tests and the browser suites your change touches
(see Running).

### The local full run

```sh
npm run test:full                    # everything: the plan cut into 300 shards, 40 at a time, the first 40 20 s apart
npm run test:full -- --count 20      # another shard count (20: the workflow's)
npm run test:full -- --compare test-results/full-run/<date>_<time>   # also: totals against that earlier run
npm run test:full -- --compare <run> --per-shard   # and every shard side by side
npm run test:full -- --jobs 8        # at most 8 shards at once (default 20)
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
  ran; the empty shards are counted, not listed) with passed or failed, when it started (minutes after the run
  began), minutes (and each shard's estimate), test counts and the names of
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
- one log per step: `build-check.log`, `unit.log` (or `test-build.log` with
  `--skip-unit`),
  `test-build.log`, `shard-001.log` … `shard-300.log` (the full test output; the number is as wide as the count);
- `telemetry.csv`: one row every ~2 s from the start of the run: time,
  shards running, CPU %, RAM used and total, GPU 3D, copy, video and compute
  %, GPU dedicated memory, Chrome and node processes
  (`tests/tools/telemetry.mjs`). CPU and RAM come from Node itself. On
  Windows the GPU columns and the process counts come from one PowerShell
  process left running for the whole run (the counters `\GPU Engine(*)\Utilization Percentage`,
  the busiest engine of each type as the Task Manager shows them, and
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
`--per-shard` also every step's minutes side by side with the change; a run is its folder or its `summary.json`, and the later one defaults
to the latest run. With different shard counts the shard rows do not match:
compare the totals. `npm run test:full -- --compare <earlier run>` writes the
same into the new run's `compare.md`.

The console is flat: a header, one line per step before the shards, a
progress line every 5 minutes while the shards run, a line only for a shard
that failed or timed out, and one totals line ("full run PASSED in … min;
… shards run (… empty, skipped): … passed, … failed, … timed out; …/… tests
passed"). A watcher needs to wake only on a failure and at the end. The exit
code is 0 only when everything passed. The steps run in the workflow's
order: when the build check or the unit tests fail, no shard runs. Then the
step "test builds" writes `tests/.build/` once (`npm run build:test`), and
every shard runs with `SF_PREBUILT=1`: `npm run test:shard` and the test
harness then write nothing, so shards running side by side never disturb
each other and their starts cost no build.
The browser is Playwright's Chromium (`npm run test:setup` once after
`npm ci`) drawing with the GPU, as users' browsers do (the run sets
`SF_BROWSER=chromium-gpu`): the frame-time checks of `screens.test.mjs` then
measure real drawing, 4K and 6K included. Without Chromium the run stops at
once and says so. `SF_BROWSER=chromium npm run test:full` runs it as GitHub
Actions does instead: the headless shell without a GPU, and `CI=true`, so
those frame-time checks only report (a 4K page takes about 100 ms a frame
there) and fail only on a stalled page. `summary.md` says which browser ran. The test server never takes a port the browser refuses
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
then (and at most once a process otherwise). Until 6 December 2026 every
unit file built every show on import, some twice: 106 builds a run, about
77 of the suite's 92 summed minutes, hidden on a 24-thread machine (9
minutes) and 44 minutes on GitHub's four-core runner.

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
otherwise the status says the summary was withheld. Nothing is posted for a run with uncommitted changes or
for a commit GitHub does not have yet: push it, then run
`node tests/tools/post-status.mjs <the run's folder>`. The status is
information; the check a pull request must pass is still "Skyfolk tests".

After a failure, read `summary.md`, then the failing shard's log; repeat one
shard with `npm run test:shard -- <n>/25` (the number and count from the
summary).

## Running

Needs Node 22 or newer, then once `npm ci` and `npm run test:setup` (Playwright and its Chromium).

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

An automated run (one whose whole output a tool or a script reads) uses the quiet forms
of the unit and targeted browser commands (next section); `npm test`,
`npm run test:browser` and `npm run test:full` have none (the full run's
console is short already).

### Quiet runs (for automated runs)

The commands above print a line per test (Node's spec reporter): a whole
unit run is over 5,000 lines. An automated run (its whole output read by a
tool or a script) uses the quiet form instead. It prints the totals and each failure in full and
nothing for a passing test:

```sh
npm run test:unit:quiet                   # the unit tests (npm run test:unit, quiet)
SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet   # the same in a holiday branch
npm run test:quiet -- tests/browser/caps.test.mjs   # the browser suites your change touches
npm run test:quiet -- --test-name-pattern="fling" tests/browser/scroll.test.mjs   # one test
SF_SEASON=<id> npm run test:quiet -- tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs   # one season
npm run test:shard -- 3/20 --quiet        # one CI shard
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
node tests/tools/shards.mjs          # the CI plan (20 shards): files and estimated minutes per shard; both plans' longest shard and total
node tests/tools/shards.mjs --add-shows tables      # the plan with the shows the tables time but this branch has not
node tests/tools/shards.mjs --extra-shows 16:250   # the plan as if 16 made-up shows came, 250 s each
node tests/tools/timings.mjs test-results/full-run/<date>_<time>   # the timing tables, refreshed from that run
npm run test:shard -- 3/20           # repeat one CI shard locally (writes the test builds first)
git push origin HEAD:test/<name>     # keeps the work on GitHub (starts no run)
```

Every push, a `test/<name>` branch included, first passes the pre-push hook
(`npm run hooks` once after cloning, and again when `tools/pre-push` changes):
the privacy check of `tools/README.md` on the pushed files, every line the new
commits add, their file names, messages, names and author and committer
e-mails (GitHub noreply addresses only), annotated tags and the ref names. A
hit blocks the push.

The shards come from `tests/tools/shards.mjs`: it finds every
`tests/browser/**/*.test.mjs` file and every show, splits the files that loop
over every show by show (the two conformance files, `keep-clear-shows.test.mjs`
and `phases.test.mjs`: each shard runs them with `SF_SEASON=<its shows>`, and
the tests of phases not about one show run in one shard, named by
`SF_SHARED`; `tests/browser/lib/split.mjs`) and balances the shards by the
durations in its tables (a file or show missing from them gets a default
estimate, so nothing is left out; `tests/unit/shards.test.mjs` checks that
every file lands in exactly one shard and every show of a split file in
exactly one shard that runs it). `keep-clear-shows.test.mjs` is every show's
main part with the weather card lower down; the keep-clear tests not about
one show stay in `keep-clear.test.mjs` (~1.5 min), an ordinary file. The
tables may time files and shows this branch has not (measured on a branch
with more shows): they are ignored until those are merged, and `--add-shows
tables` shows the plan with them.

The model: a file takes its tests' time plus 30 s (`START`: its browser,
its page), a shard the longer of its two lanes plus 60 s (`SHARD_START`).
On a measured run (5 December 2026) it erred by a median of +3%, at most
+12%. The shard counts are there: `CI_COUNT` (20), the workflow's matrix,
all at once in one round (GitHub's Free plan starts 20 jobs at once, and
the shards start once the unit job has ended), and `LOCAL_COUNT` (300; 200 from 6 December 2026, chosen by the maintainer, 300 since 8 December 2026 when the plan passed 200 units), the local full run's,
40 at a time: more shards than the plan has units, so a shard holds one
file or one show (two in its two lanes when the second fits beside the
first), about 30 are empty and skipped, and the longest shard is the
longest file alone.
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
and total, and the fewest shards that stay within the limit. With 20
shards the longest is estimated at ~21 minutes with this branch's 60 shows
and ~23 with the 16 Portuguese shows the tables already time (~13 with 200:
the longest file alone).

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
| `SF_SKIP_BUILT_CHECK=1` | skip the "dist/ is current" unit checks (the core and every show and helper file, `npm run build:check`, and the names of the files in `dist/`) |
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
at the top of the file) loads every show file of the card before the page is
ready, so the suites start as on a page that has every show. With `lazy=1`
in its address it leaves them to the card, which loads each one when the
show is due, as on a real dashboard (`show-files.test.mjs` and the baseline
tool use it). In the harness (`tests/browser/lib/browser.mjs`),
`openMock(env, { onPage })` calls `onPage(page)` before the page loads (to
listen to its requests from the first one), and `harness({ aliases })` has
the test server answer extra paths with given files (a missing file is a
404).

One file or one test: `node --test tests/browser/caps.test.mjs` (the harness
builds `tests/.build/` itself),
`node --test --test-name-pattern="fling" tests/browser/scroll.test.mjs`.
The browser files run two at a time (`--test-concurrency=2`); every test opens a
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
fails in a holiday branch, shared code was changed).

Regenerate it **only on purpose**, after a deliberate change to the sky, and
review the JSON diff in the commit:

It is taken on the mock with `lazy=1`: the sky only, no show file is
loaded.

```sh
npm run baseline        # from the test build of src/ (tests/.build/skyfolk.js)
node tests/tools/make-baseline.mjs --file some/other.js --out /tmp/b.json   # compare another version
```

The committed baseline was generated
before the test hook and the self-test loader were added; it still matches,
which is the proof that those edits, and the later move to `src/` with the
season refactor, did not change the rendered output.

## What each layer covers

**Unit** (`tests/unit/`, the module imported in Node through a small stub
environment in `env.mjs`; see "Test hook" in `dev/DEVELOPER.md`):
feels-like and wind units, bands and the 0.5 °C hysteresis at every boundary,
custom bands, phases at every sun threshold, the sun computed without
`sun.sun` (`SF.sunAt` against NOAA's calculator at eleven places and times,
the next solar midnight, every phase in order on an ordinary day, polar day
and night; the card's fallback from a missing or unavailable entity to the
home's location, and without either: the clock sun, `SF.clockSunAt`, its
curve at 01:00, 07:00, 13:00 and 19:00 and the civil twilights, `rising`,
the next 01:00, the phases through `SF.phase`, `SF.homePlace` with (0, 0),
missing and non-numeric locations, the clock sun also with a sun entity
when there is no location (0, 0 included: the date from its 01:00, never
the entity's), a real location still on the entity, else `SF.sunAt`),
the 15 conditions → families,
colour mixing, `sky()` and `layersFor()`, config defaults and clamps
(`intensity`, `band_strength`, `phase_strength` as whole percents of
version 2, a decimal of before ignored; `breaks`, `play_minutes`,
`break_minutes` and the `bands` as whole numbers), the settings' versions
(a bumped version resets its setting), the scene from states (°F, mph, missing data), strip text,
preview merge rules, the effective date (several time zones, `Date` input,
midnight, the solar day from sun.sun's `next_midnight` before and after the
clock's midnight, the last usable value kept while the entity has none), an
idle card's next look (`SHOW.nudge`: what is due changed, not the weather), `seasonFor()` / `playSeasonal(id)` selection, the `seasons:`
switches, weather moments and early exits, the season context and the beat,
card measurement (`perches()`: shadow roots, header rule, innermost cards,
clamps, the strip never a card), the keep-clear zone (`keepClear`,
`platforms` and their stand-ins on one row, a strip lower on the screen, `zoneHits`, `keepBelow`, `keepAbove`, `headroom` with glows, `rigReach` and `turnsOf` for turning rigs, `clearPath`), decoration zones, route planning with a seeded random source, the
snow-cap outline, the calendar facts and the show file loader (with a
stand-in importer: nothing is fetched), the built files and their size
budget. `env.mjs` loads every show file of the build before the suites start
(`SF_LAZY=1`: none). Files:

| File | Covers |
| --- | --- |
| `calendar.test.mjs` | day numbers through DST and midnight in four time zones; Orthodox Easter (known dates, 1900–2099 range), Western Easter, offsets; fixed days and ranges across New Year, n-th weekday, custom rules; the three-part beats; the overlap rules and shows that take turns (8 Martie and Mărțișor, Rusalii and 1 Iunie, Caloianul and Paparuda, the three-way 1 May 2031, from their designed facts), whose turn it is (the first from the clock), a window that stays due when its turn-mate's file is missing or the turn is stale; the Dec–Jan sequence of hypothetical Romanian holidays (28 Nov – 9 Jan); forced beats and the preview syntax; phases; snow caps on by default for every show, whatever its date; `agenda` (what plays on each day: parts, shows taking turns, what is hidden behind; the resolver in a loop) |
| `build.test.mjs` | `dist/` is current, the core and every show and helper file (skippable); deterministic; the core is one module, one export, no imports; seasons auto-discovered and sorted, `_template.js` and fixtures not shipped; the header's list of show ids; each show file a module of its own (its version, id and helper families), its code a block; `--single` (one file with every show, for the preview only); a new season folder builds with no other edit; the template builds as a season; the first-line rule; `dev/build-preview.py` |
| `show-files.test.mjs` | the size budget: the core at most 900 KB raw, no gzipped limit (1 KB = 1024 bytes; a failure), a warning for a show file above 100 KB and for a helper file above 40 KB; the file names of the release and dev builds (show files, then helper files) and the version each states; a build removes show and helper files it no longer has (not the other build's); `--check` names a changed, missing or left-over file, and `npm run build:check` covers every file of `dist/`; the toolkit handed to show and helper files; the test builds are folders like an install; helper files: each show file names exactly the families its code uses (not for a comment line or a name of its own) and gets their names, every family is named by a show (a shipped one or a test-only one) and has names of its own and uses only core names, the core uses no helper, a helper file keeps the host idle (no network, storage, Home Assistant calls, imports, own timers or listeners), the test toolkit gains each family's names once loaded |
| `loader.test.mjs` | the show file address (same folder and query string as the card for every kind of install, hash dropped, `sf_retry=<n>` on a retry); loaded once, two calls share one import; the toolkit a show gets; another version refused (one console line, never asked again); a file that throws, defines another show or none is off; a missing file retried with growing gaps, then not until the next day; helper files (their address; loaded after the show file and before its code runs, which gets their names; shared by two shows, loaded once; a missing one: the show waits, one console line, retried; another version or a broken one: every show that needs it off); nothing with `seasonal: false` or reduced motion; the everyday shows; the preload at the end of a window (both of two shows taking turns, neither's art released while they share a day); painted art released and painted again |
| `facts.test.mjs` | the calendar facts in the core: one entry per show file, in file order, each equal to the show's own `defineSeason`; date rules as data, made again in the core; a custom date rule or a computed default refused; a region for every holiday (a list of names, checked; "nationwide" for the 18 nationwide Romanian ones, Armindeni among them; none for the snowman); a season known only from its facts resolves like the show; each show loaded once, defining one twice is an error; the README's show lists: "The shows" lists every holiday of the build under each of its calendars (once each; Martinstag under both) and the everyday shows under theirs, and the calendar table at the top counts each calendar's holidays and regional ones from the same facts; the table and the show lists are in `CALENDAR_ORDER`, with the number of holiday shows in its first lines |
| `puddles.test.mjs` | puddles after rain: the rain table, the wet log's replay (filling, drying, the 4-hour rule, the gap counted as dry), the drying rate, the history answer (shape, clamps, anything unreadable), the one request (its exact message; asked once; not with reduced motion, `seasonal: false`, `puddles: false`, a hidden tab, no entity or no `callWS`; failures and a late answer ignored), a quiet install (an update every 20 minutes), a tab hidden at load, a page that was not fed, one log per entity, forced levels and the address tokens, the layout, the art (not held by any show); the core, the card and the helper files call Home Assistant exactly once (`callWS` in `core/55-puddles.js`); with the sky off no request, nothing drawn and `ctx.wet` 0 unless `puddles: true` (`puddlesOn`) |
| `conformance.test.mjs` | every season of the fixtures build (also the test-only one): shape (a region for every holiday), date rule 1950–2100, resolved on every main day 2026–2035 (alone or taking turns), shows that take turns never starved in any phase of the day, each preview part, the `seasons:` switch, sprite data, the self-test descriptor, every weather (its planning functions of the context, `plan`, `weatherOf` and the like, called for every condition × band × phase on every day of every part without throwing), source rules (no network, storage, HA calls, own timers or listeners) |
| `tree.test.mjs` | the `tree` helper family (fixtures build): the fir's frames by stage (bare, lights, baubles, the topper: a star, none or the show's pixels), coloured lights or warm candles (a twinkle never turns a light dark), baubles, gifts and wrappings in the show's colours (letters or `#rrggbb`), snow; painted once per set of options; the tree made once per window on the second upper wide card, glowing only when lamps are lit (dusk, night, fog), twinkling faster then; `treeDress` one step at a time; what stands under it on its card or another; the wrappings on the tree's card first; every name prefixed |
| `sleigh.test.mjs` | the `sleigh` helper family (fixtures build): the sleigh's frames (0–2 reindeer, the show's rider in the seat behind the body, the show's colours, no figure of its own), painted once; where a bringer stops (up to n new stops a pass, on the walked part of its legs, waiting ones visited, filled ones not); the passes go through the core (`flyby`, `castPass`); every name prefixed |
| `fireworks.test.mjs`, `midnight.test.mjs` | the `fireworks` and `midnight` helper families (fixtures build): every limit inside the family (a burst once, radius at most 62 px, bloom at most 0.3 and never white, ramps of 400 ms or more, two rockets or bursts alive at most, nothing full-screen, the room under the strip, a rocket's start above a lower strip, never over the given spots nor through them: rockets from beside or above a wide crowd, dropped ones counted, a watcher who walked under a burst's place), the weather rule (none in a storm or exceptional weather, glows in fog, every third rocket fizzles in rain, also a forced sky), the show's colours checked before anything flies, `fwRects`, the optional bursts with the defaults unchanged (one colour without a bloom, three colours in turn, streak tails, several fog glows together at 0.5 at most); the clock's frames and strike (its sparks' colour or none, the show's own picture), confetti or paper and its sweep (kept through redraws, redrawn with a new density), falling confetti (slow, in its band, card-tied or fixed), the popper, `midnightBeat` by part, phase and `rising`; every name prefixed, no top-level `let`, only core names |
| `seasons/craciun-ro.test.mjs` | Christmas's window (21–24 lead, 25 day, 26–28 after) date by date, midnight, UTC+14, 2026–2040, preview beats, caps; Santa / sleigh / gift sprites |
| `toolkit.test.mjs` | the toolkit's pure helpers: building frames (`blank`, `stamp`, `dots`, `mirror`, `padTo`), `snowTop`, drawing pictures (`frameHtml`, `imgHtml`), picking cards (`byTop`, `upperCards`, `keepChoice`, `pickCard`, `boxesOf`, `firstBox`); wind (`windOf`, `sway`), tile strips along a card edge, the directed puff; a group on a route (`groupPass` and the route helpers, on a stand-in stage manager: trail and line, stops, `who`, bounded waits, the bottom edge); the shared looks table (`looks`); `evening`, `smallHours` and `lampsLit` (lamps lit at dusk, unlike a character's lantern); the shared firefly (`lampCycle`: every ramp at least 2 s, never out, 6.5–11.6 s; its picture and lamp; `swarmBand`, `swarmPath`); the ember fire (its fade run on stand-ins: a call during a fade, a redraw mid-fade; the smoke; the glow's headroom); what the Portuguese shows share (`line`, `eyesOf`, `shadesAt`, `pinOn`, `basilPot`, `CLAY_JUG`, `cell`, `WILD`, `skyLook`, `onCardEl`, `bob`, `nod`, `rise`'s `frame`, `op` and `clear`, `fadeFrame`, `C.pose`'s laden walk, `C.wear`, `setTile`, a mirrored spot, `seaOn`, `cruise`); a halt cancels card-tied moves, never a flyby's flight (`ShowRun.move`, `halt`) |
| `seasons/snowman.test.mjs` | when the snowman plays (snow, no holiday), its switches, its 8 build steps, the card choice |
| `seasons/fireflies.test.mjs` | when the fireflies play (a clear or partly cloudy night in the mild, warm or hot band, no holiday; never with the snowman; no night, no fireflies), their switch, the count, the story of a window, the cat's 13 frames |
| `heading-text.test.mjs` | the heading colours over the sky (`SF.headingText`, #118) and the sky as drawn (`SF.drawn`): the model follows the row colours measured in Chromium (frost, sun and haze, clouds, fog, storm, the low sun's glow, the dark theme's tint) within 8 per channel; the bare gradient with each theme's tint; `SF.ratio`. Over every condition, band, phase, theme and three screens: always light or dark; a colour that reaches 3:1 everywhere is taken whenever there is one; no colour reads everywhere on under 6 % of skies, all light-theme nights; the #118 cases; hysteresis (the colour before stays while it reads, goes once the other reads and it does not); no flicker (the choice given back is chosen again); a split sky keeps the colour chosen before |
| `phases.test.mjs` | a phase that may never come (#2): simulated days in the card's own phases (a: night only; b: morning and afternoon only; c: night, dawn, dusk, night; d: dawn, morning, afternoon, dusk; plus a dawn without a dusk and a dusk without a dawn); every holiday on every date of its lead-up, day and afterglow may play at every step, its own beat too, and its plan gives a scene; test holidays whose day plays only at dawn or only at dusk play exactly in that phase, not at the other one, their lead-up and afterglow all day, a window ends when its phase does and a look outside it returns at once; `phases` must name the card's phases |
| `clock.test.mjs` | the time of day comes from the sun, never the clock: a scan of `src/` (core, card and every show) fails on code that reads the hour (`getHours`, `getUTCHours`, `getMinutes`, `toLocaleTimeString`, an Intl `hour` option, a timestamp modulo a day, …) outside its allow-list (only `SF.clockSunAt`'s clock reads, the fixed day's sun), where each entry names the file, the pattern, the count and a reason (a stale entry fails too); under a fake clock at nine hours of the day, the phase, `rising` and, for every show on its lead-up, day and afterglow, the beat, whether it may play and its context follow the sun alone. The clock may decide the calendar day and animation timing |
| `selftest.test.mjs` | the live self-test's season choice (an id from before 0.3.0, `{ season }` or `&sf_season=`, tests its new show with the part kept) and the date it previews |
| `dev-build.test.mjs` | the dev build: both builds load in one page without a registration error, three elements and two picker entries; no shared element id, keyframe, global or self-test name; both sky layers coexist; one build leaving keeps `<html>` variables for the other's sky; the banner `Skyfolk dev <version>+<commit>`; the dev text is the release text with two lines swapped; no page name outside `src/core/01-names.js`; the dev self-test file; `dist-dev/` out of git, the release and the Marketplace; `rivalOnView()` |
| `module.test.mjs` | what the module registers (`skyfolk-card`, the `weather-background` alias, one card picker entry), the version (source, class, `package.json`, one console line), `selfTestUrl()` for `/local/`, Marketplace and test-server URLs, the test hook |
| `config.test.mjs` | config defaults and clamps, the optional `entity` and the default weather entity (first `weather.*` alphabetically, none at all: a clear sky and "No weather entity"), the scene, the strip text, preview merging |
| `shows.test.mjs` | which shows are on (`showsOn`, `seasonOn`): `shows.cultures`, `holidays`, `everyday`, the old `seasons:`, the default calendar (the home's: the unit tests' home is in Romania, `env.mjs` `setHome`); the groups (`<calendar>`, `<calendar>/national`, `<calendar>/regional`, national or regional from `region`, a holiday in two calendars, entries that are not groups, `cultures: []`); a holiday a later release adds (each row of the selection plan's table, made here) and `since` with "New in"; the smallest stable `shows` (`showsCanonical`: `cultures` written for a calendar choice or hand entries, a card with holiday entries and no `cultures` read as Romania), switching groups (`showsFollow`: unticks dropped, hand ticks absorbed), `showsSet`, `showsClear`; the settings' versions (a bumped version in a test table resets that setting only, the parts of `shows` one by one, a downgrade, the `versions` map); every holiday names its calendars, a culture must be known; a holiday that names cultures may not set `defaultOn: false` (it would be ignored: the build fails); `setConfig` refuses a malformed `shows`, one table of defaults, a change of shows re-arms the scheduler |
| `editor.test.mjs` | the visual editor: the shell from `getConfigElement()` imports nothing until shown, finds `skyfolk-editor.js` next to the card, loads it once, retries a failed import at another address, refuses another version; the picker's documentation link, the weather suggestion built but off; the picker's starting config (a weather entity, nothing about the shows); the home's calendar (`defaultCultures` from `hass.config.country`: a bare card follows it, or none for a country without one; none and "this home" when no country is set or it is not a two-letter code; a card with `shows.holidays` or `seasons:` entries but no `cultures` keeps Romania (a German home's `karneval-de: true, paste-ro: false` card, before and after a save); `cultures` written whenever the card has a choice (`[]` and the home's own too) or names holidays by hand, a bare card left bare, a bare card's first hand switch or calendar change pinning the home's calendar, Reset all bare; the card, the editor's shell and the today card take it from each hass); the country named in a language (`countryName`); "Add a calendar" in `CALENDAR_ORDER`; the uncovered home's summary and hint (`noneText`); what the card needs and does not find (`missing`: no `weather.*`, a missing or unavailable sun entity, and with no usable location the clock sun, `clock`, a sun entity or not) and the warnings' words (the `…Clock` texts, `noPlaceClock` with the sun entity there: a fixed day of 07:00 to 19:00, Settings, System, General); the frame's hass gets a `config` only when the dashboard's has one; every change the editor hands on writes `shows.cultures` down (`pinned`: the home's calendar or `[]` on a bare card), "Reset all" leaves it out; a card with only `shows.everyday` entries keeps 0.3.0's Romania; a preview pick waits for dialogs and editors to close, plays once, is forgotten two minutes after they closed (never while one is open), and tells the editor when it ends; the editor's pure functions with the real core: the canonical YAML (round trip, the card behaves the same, minimal, stable text), the changes (tick off and on, the four checkbox states, the calendar switches and "Add a calendar", the group line, calendars keep or drop hand-made changes, Clear my changes, Reset all keeping Home Assistant's layout keys, options and defaults, the whole-number fields and the bands, the old `seasons:` moved and `seasonal_run`/`seasonal_pause` dropped on the first change, settings reset by an update, what this version does not know), what it cannot read left byte for byte, the summary, the filters (the Calendar choice "Followed": inherited, added and "switched off by you" in, off out; no group line), the preview link (edit mode dropped, the rest of the query kept), the rows (no `about` in a row: the list reads the about file's summary through the core's `ABOUT`, handed to the editor and called only for an opened row; next main day around New Year and both Easters, days before and after, phases in words, ON NOW on every show taking turns, the "they take turns" note, everyday shows in words, search without accents), "Coming up" (the next 30 days from the core's `agenda`: runs of days, turns, what hides behind, only ticked shows, nothing with Shows off); the editor file's build; scans of `src/editor/` for storage, requests and colours written as numbers; a view's own background: the line's and the closed header's words, the tooltip's two ways out in Home Assistant's own words (five steps, never "opacity to 0"), nothing written to the page (the rule itself is the core's, `view-background.test.mjs`); calendars, not countries: no text of the editor, the today card or its pointer, and no picker entry, says country |
| `about.test.mjs` | the about files (`src/about/<id>.json`, one for every show: the build fails without it, and no season carries a short `about`): the build's rules (`aboutProblems`: keys, summary 120–600 and scenes 80–500 characters, weather at most 200 for the file and for an entry of `days`, plain text, every scene named exists and every scene is used, the match fields, the weather families and feel bands, `sources` with a plain publisher and title and an `https://` url); every part, day and phase the show's date rule gives (2027–2030, even and odd years) resolves to an entry; the guard against drift: `days` gives the scenes the show's code plays (its `plan` with its opener, else `sceneOf`, through the per-show maps `CALLS`, `RENAME`, `ADAPT`, and `HAND` for the nine shows without one, `NO_PLAN`) for every part, day and phase, `KNOWN_MISMATCH` apart (each entry must still occur); its text scenes are the code's scene names or the names `RENAME` maps them to; the build (one module per file after the helper files, version, id, the data as default export, the dev names; a file above 10 KB reported, as the build warns; no `ABOUT_FILES` in the core; a show without its file, a file whose id is not a show, one that is not JSON or one that breaks a rule fails the build); the core's loader (`ABOUT`: next to the card with its query string, once per page, kept; a failure: null, one console line per show per page, tried again at another address; another version or another show refused; only the today card's file calls it); the dialog's text (matching by part, day, range, toDay, fromDay and year; `all`, `small` as night, `null`; only neighbouring phases merged, the phase now marked; before dawn first when given, folded into the one Night when left out; each scene told once per show, Nicolinas on 30 November and Oud en Nieuw on 31 December; shows taking turns, a block each in the agenda's order; a turn day with one file here and one not (the part and phases line); a hidden show with its part, its file failed too; `Nothing plays then.` under the heading marked now; the weather sentence by family, else band, else the bare line, an entry's own sentences winning key by key (São Martinho on the 11th), no `feels` without a band; everyday shows in the long view; the sources line (once per publisher, a link or plain text, escaped, `target` and `rel`, only `https://`); a wrong-version file in the dialog; the three closing notes; `now.noon`; Nicolinas on 6 December as the sample reads) |
| `dialogs.test.mjs` | Home Assistant's dialogs as the core follows them (`DIALOG.tags`): a dialog stacked on the card dialog closing leaves it open (`DIALOG.open` and `DIALOG.edit`), a `dialog-closed` taken from the element that fired it, one naming no open dialog closing the top one but never the card dialog, a dialog shown twice one entry, more-info by entity; Back closing every dialog but the card dialog at once, and the card dialog once its element is seen disconnected or closed (`editDialogOpen`; not found: kept); Back on unsaved changes, then Stay |
| `frame.test.mjs` | the core's door for the editor's preview frame: the mark (`NAMES.frame`) per build; on a marked page no window armed and no everyday file loaded ahead; `framePlay` only there, motion forced for its window (the device's reduced motion still read by `deviceReduced`) and not after, a throwing show answered with false; a second load of the module there adds no picker entry and no console line |
| `today.test.mjs` | the "what's on today" card: its element and picker entry (stub `{}`, one line, no live preview), `skyfolk-today.js` found next to the card, a failed import retried at another address, another version refused; the build of its file and its size against the warning (reported, as the build warns); a scan of `src/today/` for storage, requests and calls to Home Assistant; what each phase explains (a lead-up, the day, an afterglow, shows taking turns, a show hidden behind, a part limited to some phases, no holiday with the everyday shows and whether the weather now fits, the weather word only in the phase now, shows off); the about files asked for (the shows due, or the everyday shows) and, with no calendar chosen, the line and the dialog saying so and that the everyday shows still come; a home whose country has no calendar yet: "No calendar for <country> yet" and the dialog's line saying so, with no instruction; `noneKey(hass)`: "No calendar chosen" in a covered home, the uncovered country named in the home's language (a bad language tag: English), "this home" for a country the browser cannot name or a home with no country (none set, or not a two-letter code); the card's own words (line and dialog) give no instruction about editing; a config holding a block it does not know (the old key, a leftover from 0.3.0) accepted and ignored; its editor, a pointer: no settings or controls, never `config-changed`, the editor file never loaded, its text for every case (on this view, several, another view, none, a strategy's or generated dashboard, YAML, a dashboard it cannot read), its words in the today card's text table; the cards write nothing: no file in `src/` or `dist/` names `saveConfig`, `deleteConfig`, any `lovelace/config` message type, the old transient key, `dashMove`, `dashMoveAll` or `pendingMove`, or puts those names together from pieces (`"save" + "Config"`, `"lovelace/" + "config"`, a joined list, a template), with a check that the rule catches each of those forms; and `lovelaceOf` finds Home Assistant's dashboard object by its config and mode; the card with the sky off |
| `view-background.test.mjs` | a view's own background over the sky (`core/78-view-background.js`): the rule, a background filling the view, opaque, at full opacity: from the view's configuration (a CSS value read as the background shorthand: an image sized cover or repeated, an opaque colour or gradient; the map of the view's settings with an image at Fill view or repeated) and from the page (the inline `--view-background` read the same way, and `--view-background-opacity` unset or at least 100%); not covering: Fit view or Original not repeated, a `var(...)`, a colour or gradient stop below full alpha, `currentcolor`, `color-mix()`, Home Assistant's media text; the opacity as Home Assistant reads it (unset, empty, 0 or unreadable is full; below 100 the sky shows through); none, transparent or no image is nothing; a theme's background is not the view's; found through the shadow roots in a bounded look; one copy, used by the editor too, and nothing written; the sky paused while it covers it (the layer not drawn, the theme's own text colours) and going on when it no longer does (its style changed, the element gone), `touch()` free while the element is on the page, `stop()` letting the sky go on |
| `demo-data.test.mjs` | the demo dashboards' data (`tests/browser/mock/demo/`): every card type, icon, scene and colour exists; 6- or 12-column cards, 1 to 5 rows, half-width cards in pairs; each renderer gives one `ha-card`; `series()` is deterministic; no address, host, mail, clock time, `url(`, `@import` or `@font-face`; `ambience()`; the gallery shows everything |
| the others | weather, geometry, season selection |

**Browser** (`tests/browser/`, mock page `tests/browser/mock/index.html`):

| File | Covers |
| --- | --- |
| `conformance-parts.test.mjs` | every season of the fixtures build: each part plays a full sequence to completion in every weather, a test per part: once in each condition family, at least once in each temperature band and each phase it may play in, and in every look-defining weather it can meet: hot and dry, freezing and dry, snow at night, a dry night, fog by day, rain and storm (`weatherRuns` in `lib/matrix.mjs`: a covering design, 8 runs a part, a weather moment only in what its condition allows (in a state it names, when it names some), rotated per show and part so different ones meet different family × band pairs, the same every run; `tests/unit/conformance.test.mjs` checks the covering against the core's `LOOKS` for every part) (no errors, no request but the page, the card and show and helper files from the card's folder (the season's own helper files among them), and no call to Home Assistant but the one history request for puddles (exactly the documented message; the mock records every call in `mock.ws` and `mock.api`), none while a show plays, no storage access, taps pass through, nothing covers the weather strip or reaches above it, particles and glows included, no turning rig without a declared reach, every picture drawn pixelated (nested ones in decoration boxes too), everything removed after); reduced motion: nothing, not even the history request; no cards: no error |
| `conformance-rules.test.mjs` | every season: card-tied things hide on scroll and come back (decorations re-measured, a character for a new pass), fixed ones keep going (a flying actor keeps moving, scenery fixed to the screen stays visible); a dialog hides card-tied things and no pass starts while it is open; hidden tab; the card leaving the page |
| `tree.test.mjs` | the `tree` family through the test-only show: the tree on a card top with the gifts at its foot on the same card, under the keep-clear line, no glow by day; a glow at dusk, at night and in fog, clear of the strip; dressed one step in the lead-up; a scroll fades it and it comes back on its card; the wrappings on two cards, the tree's first; nothing left after the window; a screenshot shows the fir and the gifts |
| `sleigh.test.mjs` | the `sleigh` family through the test-only show: the bringer walks on card tops (card-tied), fills the baskets it stops at, with no sleigh in the lead-up; a scroll hops it out and fades the baskets, and it comes back; the sleigh at night is fixed to the screen, under the strip all the way (glow and trail too) and flies on through a scroll, its gifts card-tied on card tops; the far sleigh small and fixed; nothing left after the window; screenshots show the bringer, the sleigh and its reindeer |
| `fireworks.test.mjs`, `midnight.test.mjs` | the two families through the test-only show: a night volley fixed to the screen and under the line (bloom, sparks, tails, rocket, trail), never over the watchers, at most two alive, nothing left after the window; glows in fog, a fizzle in rain, nothing in a storm; a scroll leaves the sky where it is; one screenshot each of a burst inside its peak on a white card and on the night sky; the clock striking in the evening, confetti falling under the line, swept by a walker and kept swept through a scroll, poppers by day |
| `seasons/craciun-ro.test.mjs` | the three parts on their dates and with the preview syntax; the beat across midnight in one window (fake clock) |
| `seasons/martisor-ro.test.mjs`, `seasons/anul-nou-ro.test.mjs` | among their stories: followers on a leader's trail (Baba Dochia's sheep, the whip boy) are never more opaque where the leader fades in (just above its first row) or near the weather strip than the leader was there, at 1280 and 390 px (`followerFade` in `lib/helpers.mjs`) |
| `seasons/fireflies.test.mjs` | on a clear, mild night: 8 fireflies fixed to the screen under the strip, the cat on a card top; the light is slow (every lamp ramp at least 2 s, never out, each fades in over 2 s, nothing wide); the story (arrive, watch, swipe, nose), the heat, the small hours, partly cloudy, a phone; cloud, dawn or a cooler night: the lights fade out and the cat leaves; the window ends with every firefly faded; nothing in other weather or on a holiday; without cards the cat on the bottom edge |
| `seasons/snowman.test.mjs` | built step by step on a card top with caps; a second one on another card; melts when the snow stops (the window ends) or when the window ends; not on a holiday |
| `phases.test.mjs` | simulated days (`lib/phases.mjs`, as in the unit suite): every holiday on every date of its lead-up, day and afterglow, at every step of every day, starts at the scheduler's look and draws something; test holidays whose day plays only at dawn or only at dusk play a whole sequence in that phase and nothing at the other one (nor on days without their phase), their lead-up and afterglow at every step |
| `phases-sequences.test.mjs` | the dates whose parts depend on a phase (24 Dec, 5–6 Dec, 31 Dec, 1 Jan, 30 Nov, 1 Dec, Sânziene, Sf. Maria, Paște's hunt) on a polar day without that phase: the tied part does not play, the show's own choice says so, and the rest plays a whole sequence to its end |
| `open-page.test.mjs` | a dashboard left open (fake clock): past solar midnight into Christmas's lead-up, the next look starts the show, with solar midnight after the clock's (nothing at 00:10) and before it (the show on the clock's previous date); snow starts: caps at once, the snowman soon after; snow stops: it melts away |
| `selftest-real-ha.test.mjs` | the self-test under real-HA 2026.11 conditions in the mock: classic scrollbar, late and missing scroll events, the more-info dialog that closes only via `history.back()`, a dialog nothing can close (HA's popstate listener not counted) |
| `render.test.mjs` | regression baseline; override matrix; override = live equivalence; header/heading variables; sky visible through the view and panel backdrops; YAML vs `setPreview` precedence, clearing, strip text; `custom:skyfolk-card` and the `custom:weather-background` alias render the same sky; no `entity`: the first weather entity, or a note and a neutral sky when there is none |
| `schedule.test.mjs` | real dates 28 Nov–1 Jan (fake clock; Christmas 21–28 Dec, the snowman on a plain snowy date); preview dates; `playSeasonal()` selection; continuous play (the card's default: the next window at once), the 1 min / 3 min rhythm with breaks and a short 30 s / 30 s rhythm (fake clock jumps); tab flicks and the 60 s cool-down; `seasonal: false`; two card instances; an idle card reacts at once (snow starts: the snowman within seconds; a state update after solar midnight into a holiday: its show; 24 Dec afternoon to dusk: Santa once the cool-down is over, not after the 30 min pause; a weather change that leaves the same show due starts no early window; the date moving into a holiday during a snowman window: the holiday after the cool-down, not the pause; a change while a window runs starts no second window); shows that share a day take turns (8 March: Mărțișor and 8 Martie alternate window by window after each pause) |
| `puddles.test.mjs` | puddles after rain: the one history request (the mock's `hist=` answers: rain that ended a while ago, dry, empty, failed, unreadable, none, slow, never, later than the timeout), asked once per page load; filling and drying on the fake clock, ripples only while it rains, unobserved time counted as dry; ice, the three palettes, fog; on the card tops inside the corners, never on the strip or in the keep-clear zone (also with the strip lower down and no gap under it), stable through a scroll and a resize; dialogs, hidden tab, reduced motion, `seasonal: false`, `puddles: false`, taps; under snow caps and other decorations; Santa's splash (gone a second later; none on ice); the previews; no other call to Home Assistant (`mock.api` empty) |
| `no-sky.test.mjs` | shows without the sky (`sky: false`): no layer and none of the view variables, a theme's own background and top bar text left as they were, the strip there and correct (its tap opens the weather); the shows on the cards in the real weather (snow caps while it snows, the shows' context unchanged) and clear of the strip; reduced motion leaves only the strip; no puddles and no history request with rain, both back with `puddles: true`; switched off with `setConfig` (as a Save does): the layer and the variables gone at once, on again: painted at once; the address token `sky:0` and `sf_preview=off`; two cards, one with the sky off: the layer stays for the other and leaves with it; a theme's own `<html>` values given back when the sky goes (switched off, or the card gone); a state update on the card with the sky off while the other card is re-attached leaves the layer alone |
| `caps.test.mjs` | caps on every card in both scroll modes at 1280 and 390 px; stacks; build-up only once; outline determinism; card resize, card move (4 s check), viewport resize; weather changes; taps pass through |
| `scroll.test.mjs` | fade on scroll with zero layout reads, return re-measured; a 40-event fling; back to the same offset; Santa hops off and returns; continuous scrolling; a side-panel scroller is ignored; a scene of several actors (castPass) ends at once on scroll, in a long wait too; followers (followTrail) keep the run card-tied without a gap when the leader leaves, so a scroll then ends them, and their moves do not pile up; a flyby flies on to the end when a scroll halts the card-tied scene running with it |
| `santa.test.mjs` | feet on card tops below the header; alternating sides; dents and puffs; only transform/opacity animated; stage z-order and tap-through |
| `dialog-preview.test.mjs` | the editor's preview frame at 500 × 560, 500 × 400 and 390 × 480 (the page the editor makes, `framePage`, with the fixtures build loaded into it as the editor loads the core): each fixture show's main part plays one short window there through `framePlay`, the frame is the screen, its five cards are found, and the core's keep-clear check sampled inside the frame finds nothing over its strip, in its top bar or above its top; characters fixed to the frame's screen (a flyby, or the bottom-edge walk) are named in a note |
| `dialogs.test.mjs` | `show-dialog`, more-info from the strip (closed through history like HA 2026.11), `dialog-closed`, entity-less more-info and `popstate`; Santa during a dialog; a window stopped with the dialog open leaves no show listener; a top-layer `<dialog>` paints above everything (pixel check) |
| `sleigh-gifts.test.mjs` | the sleigh ignores scroll and resize; gifts land on card tops and fade for good on scroll |
| `looks.test.mjs` | the 16 weather looks on the real sprites (accessory, glow, hurry speed, slip and wobble, sleigh glow and trail) |
| `keep-clear.test.mjs` | the keep-clear zone beyond the conformance suites: particles and the visible part of glows count (actors, the show overlay, decorations), a particle animated in `vw`/`vh` is fixed to the screen; a turning rig gets its reach from the core, one turned behind the run's back is reported; a weather card lower on the dashboard (`above=16`): the shows play on the cards above it, clear of it, and the usual zone returns when it is scrolled to the top (every show's main part there: `keep-clear-shows.test.mjs`); a slip of the body is no turning rig; one row of cards under the strip: the snowman still shows, lowered under the line, Santa strolls along the bottom edge, and Paște's hare and 1 Iunie's visit put no character on those cards |
| `keep-clear-shows.test.mjs` | every show's main part with a weather card lower on the dashboard (`above=16`) plays to the end with nothing in the zone: nothing card-tied below the strip or in the top bar, nothing over the strip (scenery fixed to the bottom of the screen is fixed). And every show's self-test part on one row of cards right under the strip (the cards stand in, decorations lowered onto them): played to the end, nothing over the line on any frame, what rises out of a decoration included (#123; `tv.test.mjs` checks a few shows so on the television profile). Split by show like the conformance files: `SF_SEASON=<shows>` plays only those |
| `embers.test.mjs` | the ember fire (family `embers`) in a real page: `emberSet`'s cross-fade half way, two calls in a row (no frame comes back after it began to fade), a scroll during a fade (back on the new frame, no cut after it); a box of the sprite's size raised to hold its glow, nothing in the keep-clear zone |
| `fallback.test.mjs` | no cards: bottom-edge walk that ignores scroll; gifts fall off the screen |
| `teardown.test.mjs` | hidden tab; reduced motion; the card leaving the page (layer, CSS variables, listeners); a card with the sky off leaving the page (it never had a layer; a theme's own variable stays); re-attach within 300 ms; counts back to baseline after a window; tap-through; a show's decorations leave mid-window when the date moves to one where it is not due, and `run.decorate()` then adds none; switched off mid-window, its decorations stay until the window ends; a leave in progress when the window ends is waited for |
| `dev-build.test.mjs` | both modules loaded (`dev=1`): a view with only the release card (nothing of the dev build appears), a view with only the dev card (its own sky, keyframes and show), switching views leaks no overlay and keeps the view background transparent; both cards on one view (`tag2=skyfolk-card-dev`): the dev card draws nothing and shows its notice while the release card plays, and it starts or stops when the release card leaves or comes back; the dev self-test on its own file, global and panel |
| `editor.test.mjs` | the visual editor on a mock of Home Assistant's card editor (`mock/editor.html`), with a stand-in `ha-form` that behaves like Home Assistant's (real inputs, a number box firing on every key, merge and re-fire, `disabled`) and without one (the editor's own form): number boxes typed key by key are never rewritten under the user; the sections, nothing written on opening, the schemas and effective data, one `config-changed` per change that bubbles across shadow roots with the whole canonical config, the own form's entity lists, switch and slider; search with accents and regions, the Calendar, Kind and State dropdowns (naming themselves, no side labels), the short list, the group line, the four checkbox states, Clear my changes, the summary; Add a calendar, the National and Regional toggle buttons, the remove button, both off removes it, the focus kept; the whole-number fields (digits only, empty writes nothing, the minutes only while breaks are on, the bands); names and keyboard; the warnings for no weather entity and no sun entity, each opening its section (Weather, Advanced) and saying so in its header, gone once each is there; the editor file requested once, only once shown, from the card's folder, nothing else, no storage, nothing left behind; reduced motion; a hand-written `shows`; what this version does not know with its Remove button, a setting reset by an update, Reset all at the end of Advanced with its inline confirm, landing on the home's calendar; Shows off (a disabled ▶ gives its reason in visible words beside it); shows that share a day on 8 March 2027 (fixed clock: ON NOW on both, the "they take turns" note in the opened row, both following at once when one is unticked); the dev build's names; the editor file missing (404, then found at the retry address) or of another version (a real served file: one retry, then the message; a stale file then the right one), the card unaffected; a preview played after the dialog closes (on the mock dashboard), kept while the dialog stays open past its two minutes, kept while only Home Assistant's card dialog is open (a dialog on top closed, our editor gone for the code editor) and played once it closes, or once a Back has left it closed, and Cancel; in a dialog-sized scrolling box (`dialog=1`): a pick's line in the clicked row (the row closed) and in sight, the copy's status on the opened row's button, the copy without a clipboard (the fallback inside the click, a selected field when that fails), with one and when it refuses, a pick and a copy together, the pick's expiry counted from closing and no stale line afterwards, a pick still waiting under an id from before 0.3.0 shown in its show's row, the list opening on Followed (All calendars, a row changed by hand kept in view, nothing followed), a search with no match, a search that leaves only the picked row (the count line names it, the line for no match a note under it, also with nothing followed; the pick after the first 8 counted), no scroll box of its own (the short list, "Show all" and "Show fewer", the sticky filters, a row opened at the edge brought into sight, and still in sight once its summary has arrived), the opened row (its about file's summary, fetched then for that holiday only and once per page; a 404: the row without it, one console line, fetched again at another address at the next opening; dates, parts, the link, one at a time), ▶ on the name's line at 415 and 390 px, Escape closing the row without reaching the dialog; the dialog's two halves (`dialog=1&preview=1`): the panel "With these settings" under the card in the preview (the 30-day strip from the core's `agenda`, following an unsaved change and the pick, its Cancel, gone with the editor), none while no editor is open and none under a card on a dashboard, never under the today card (its editor is a pointer); the preview frame (1280 × 800, the dialog in two columns): ▶ plays in a frame in the panel (`aria-hidden`, no focus, `inert`, taps passing through; the frame's mark, its card, five cards, the sky and the stage inside it, the frame the screen, the strip as the dialog's card has it), the row and the panel saying "Playing in the preview." with "Stop", the announcement, nothing waiting for the dashboard, only the core, the show's file and its helpers fetched; the frame gone when its window ends (the pick spent), on Stop in the row or the panel ("Preview stopped."), with the tab hidden and with the editor gone; with reduced motion it plays forced; a weather change and dark mode reach its card, which holds only the weather's and the sun's states; the fallback to the dashboard when the core cannot be loaded into it, has not come up within 4 seconds, or the show's file cannot be loaded into it (nothing left behind); a second ▶ while the first frame is still loading (one frame, the second pick); ▶ while an earlier pick waits for the dialog (that pick goes); one column (900 px): no frame, the pick waits as before; the fold-away sections' headers and a warning opening its section, the search by local names and by an id from before 0.3.0 ("christmas" finds Crăciun); settings saved and read back through the Skyfolk card's own editor on the mock dashboard, one save each (Romania removed and Portugal added, then no calendar); the today card's editor on a mock dashboard (`today=1`), a pointer in every case (the Skyfolk card on this view, two on this view, one on another view inside a section, none, a strategy's and a generated dashboard, a YAML dashboard): its words, no controls, nothing handed to the dialog, nothing saved, the editor file never fetched; "Sky and weather" leading the Sky section (the sliders hidden while it is off, only `sky: false` written, the labels and texts without the sky, with both forms, Reset all leaving it unset); a view with its own background (from the dashboard handed to the editor, `dash=`, or a `hui-view-background` on the page, `viewbg=`): the line under the switch in the info look, the header's plain note opening the section once, nothing with the sky off, nothing written, none for a view without one; the page's view background deciding whenever there is one (an image only in the configuration, a picture at Fit view not repeated, 50% opacity: no line; repeated: the line), the configuration only without one; its panel "What can I do?": closed at first, a disclosure (`aria-expanded`, `aria-controls`; no `role="tooltip"`, no `aria-describedby`), opened by hover and closed on leaving, pinned by a click, nothing written; by the keyboard (the focus alone opens nothing, Enter and Space open it at the first press and close it at the next, Tab reaches "Turn off the sky", Escape closes it with its default prevented and without reaching the dialog, the focus back on its button, "Turn off the sky" writes `sky: false` once); by touch (a tap opens it, a tap on its button closes it) |
| `whats-on.test.mjs` | the "what's on today" card placed on the mock dashboard on 6 December 2026: its line, only its own file fetched from the card's folder, a tap opens a modal dialog with Moș Nicolae's about file (the only other request; the phase now marked) and counts as a dialog (card-tied things hide) until it is closed, no storage; with reduced motion it says so, above the text, and Escape closes it; shows off and the preview token `sky:0`: the dialog says the sky is off too; with no calendar chosen (on an ordinary, a YAML and a generated dashboard, and with no dashboard object) the line and the dialog say so and that the everyday shows still come, and nothing about editing; its editor: the pointer to the Skyfolk card on this view, no controls, no `config-changed`, the editor file never fetched; on a Nicolinas day (Portugal followed) no about file is fetched while the card sits there, by it or by the Skyfolk card, and opening the dialog fetches only `skyfolk-about-nicolinas-pt.js`, once per page, from the card's folder, and reads it as the long view (summary, "Today, day 8 of 9" with the day's title, merged phases, one marked now, the weather line), the sources line last in the text, its links `https://` with `target="_blank"` and `rel="noopener noreferrer"`, a tap on one reaching the page unhandled with no request by the card; with that file answering 404 the dialog still opens with the short view (name, part and phases, no sources line) and one quiet line, one console line, and the next opening fetches it again at another address |
| `uncovered-calendar.test.mjs` | a home whose country has no Skyfolk calendar yet (Home Assistant's country DR Congo, `CD`, and Congo-Brazzaville, `CG`; the mock pages' `country=`): a card without `shows` (the picker's stub writes none) follows no calendar: the sky and the weather strip show, every everyday show is on and no holiday; the today card's line says "No calendar for Congo - Kinshasa yet" (the country named) and its dialog that Skyfolk has no calendar for it yet and the everyday shows still come, with what each is, and no instruction; the same line for a card written with `cultures: []`; the editor opens on "No calendar for … yet · 0 holidays on" with its hint (other calendars can be followed), every calendar under "Add a calendar" in `CALENDAR_ORDER`, the everyday shows listed and on, the holiday list's line saying how to follow one, nothing written; France and the United States' national holidays can be followed, All calendars lists every holiday, and Reset all writes nothing about the shows and comes back to no calendar. A covered home's bare card follows its own calendar (RO Romania, DE Germany, US the United States), and the stub writes nothing about the shows. A home with no country set (`country=none`) or one that is not a two-letter code (`country=XYZ`): the bare card follows none, and the today card's line, its dialog and the editor say "No calendar for this home yet", nothing written |
| `view-background.test.mjs` | a view's own background image over the sky on the mock dashboard (`viewbg=`, and Home Assistant's inline style set and removed while the page runs): an image put on the view pauses the sky (the layer not drawn, no sky animation, no lightning, the theme's top bar colours) and taking it off lets the sky go on (the failure guarded: a sky left paused); below full opacity nothing pauses, at 100% it does; a picture at Fit view or Original not repeated, a `var(...)` or a colour below full alpha pauses nothing, one repeated or an opaque colour does; a view background drawn anew (another element) is found and watched; covered from the start, the sky paused at once while the shows on the cards keep playing, and going on once the image is removed |
| `show-files.test.mjs` | the show files loaded only when due (`lazy=1`, fake clock): a holiday's file once; nothing on a plain date; the snowman's once after start; an open page over solar midnight (after the clock's) and the preload at the end of a window; a missing file (the sky stays, one console line, a retry with `sf_retry=1`); a file of another version refused; nothing with reduced motion or `seasonal: false`; `sf_preview`, `playSeasonal(id)` and the self-test load the show they name; shows that take turns on 8 March: both files once before the first window, and with Mărțișor's file missing 8 Martie plays whole windows; helper files: on 6 Dec Moș Nicolae's file, then its helper file once, next to the card, and the show plays; with the helper file missing no show, the sky stays, one console line |
| `demo.test.mjs` | the demo look (`demo=home\|outside\|gallery`): HA's grid at 1280, 390 and 1440 px (3, 1, 4 columns; rows on a 64 px pitch); headings are not cards; nothing outside a card's edges, no card in a card except the stack; enough cards and platforms for the shows; no request leaves the page; Christmas caps on every card and Santa on a card; the card's night colours reach the headings and the top bar; the pictures follow the preview's ambience; the `mock` API. The dark theme (`theme=dark`): dark page, cards and top bar, the weather strip and the sky's tint in dark mode, caps and Santa at 1280 and 390 px, the night colours. Heading text over the sky as drawn (each heading's colours against the median colour of a screenshot of its box, at least 3:1, #118): the light theme by day (sun, cloud, fog, rain, snow, storm), at dawn, at dusk and at night (clear and storm); the dark theme by day (sun, storm), at dawn, at dusk (cloud, rain) and at night; the card's model of the sky (`SF.drawn`) within 10 per channel of each screenshot. The card's heading colours reach the headings: dark by day, white at night in the dark theme, dark at night in the light theme's freezing demo sky. Home Assistant's own headings (`heading=ha`: as tall as their content, 25.6 px) with badges stay under 28 px and are never cards; a 38.4 px heading (`heading=big`) has no snow cap and is never a platform (#117). |
| `demo-screens.test.mjs` | the demo look at the 11 sizes of `screens.test.mjs` (`lib/screens.mjs`): the columns Home Assistant's breakpoints give (1 to 4), none wider than 500 px, the view centred (so at 4K and 6K the cards sit in the middle), no horizontal scroll, the card and a sky covering the viewport; caps on every card; Christmas's day: Santa onto a card, nothing in the keep-clear zone, sprites at whole CSS pixels per art pixel; the snowman on a card inside the viewport |
| `screens.test.mjs` | 11 screen sizes from a 390 px phone (ratio 3) through tablets, small table-top screens (720 and 1080 px portrait, 1280 × 720), desktops and 4K (also 2560 × 1440 at 1.5) to 6K (6016 × 3384), on a dashboard with one section per grid column: the card renders, the sky covers the viewport, caps on every card; Christmas's day: Santa's feet on real cards, the sleigh across the whole width inside the viewport, card-tied things inside the viewport, nothing in the keep-clear zone; a walk keeps its px per second at every size, a flyby its crossing time (1.5–20 s), both as programmed (each move's distance over its Web Animations duration, so a slow machine's late frames do not count; the sampled values are only printed); sprites at whole CSS pixels per art pixel; the median frame interval under 50 ms and enough walk and sleigh frames on a developer machine at full speed (on CI or under `SF_CPU_THROTTLE` reported, failing only on a stall: `DECISIONS.md`, "Tests"); the snowman on a card; 1 Decembrie's bunting at 390 px, 4K and 6K; reduced motion: nothing at every size. A `todo` test (a known gap, it reports without failing): 4K and 6K full of cards, more than the 80 the core measures, every card capped (`docs/BACKLOG.md`) |
| `tv.test.mjs` | the television profile (`DECISIONS.md`, "Tests"): a television running Android emulated in its own Chrome, with spatial navigation on, every page 6 times slower (`SF_TV_THROTTLE`), no mouse event at all; 960 × 540 at ratio 2 and 4, and 1920 × 1080 at 1 for the input and throttle checks only. At 960 × 540: the card, the sky over the viewport, caps on every card, no sideways scroll, sprites at whole CSS pixels per art pixel; Christmas's day (Santa's feet on real cards, the sleigh across the width) and the snowman; a show of each helper family (tree, sleigh, midnight, fireworks, route, doors, eggs) played to the end on the short page, with sprites seen, nothing in the keep-clear zone and nothing card-tied cut off by the bottom edge; one row of cards in view (Santa along the bottom edge); reduced motion, checked after the moment the first automatic show would have started; a hidden page (the screensaver's stand-in) stops the show and the decorations. No pointer needed: Tab reaches the today card, Enter opens it and Escape closes its dialog with the focus back on it; nothing in the overlays takes the focus or a pointer event, and the tab stops are the same with and without them; no `:hover` rule in Skyfolk's stylesheets, and no rule in an `@media (hover: hover)` block, changes more than colour (the scan must find the today card's `button:hover`, so it is known to see rules). The editor in Home Assistant's edit dialog: every fold-away section is opened with Enter, and Tab reaches every control read from its DOM in the order drawn, each in view and not under the sticky search bar. Tab never drops the focus to the page (it did after "Shows on" before 0.3.0, #107; the walk still notes such a drop and goes on from the next control, focused by hand, and a test per input size fails on it), and an opened row's parts get one Tab (it goes into the row; Escape closes it with the focus back on ▶). Enter activates every button and fold-away header, with every section open, one row open and one change made by keyboard (so "Copy preview link" and "Clear my changes" are there), and the buttons a press brings ("Cancel preview", "Show all", the confirms' "Keep"); the confirms' other answers ("Clear", "Reset all settings") are not pressed, since `editor.test.mjs` covers them. The arrows cannot walk the editor in Chrome, because spatial navigation does not enter shadow roots (a `todo` says so). Held to ceilings (`CEILINGS`, `DECISIONS.md` "Television ceilings") at their peak over every frame, per show and per weather (the sky and the weather's decorations in clear, rain, storm, snow and fog; Christmas's day in a storm and in snow): the animated area in device pixels (per animated element, its box and its descendants' boxes, clipped; summed, so overlapping layers each count), at most 16 M at ratio 2 and 52 M at ratio 4 (where a `# over target` line reports the gap to 16 M); the running animations; each overlay's elements; and every running animation changes only `transform` or `opacity` (gathered over those tests and checked once after them). The JS heap is reported only. The frame cadence under throttling and the time to the first sky frame are reported, with a `# warning` line over a 33 ms median or a 50 ms 95th percentile, failing only on a stall. The `todo` tests report the findings of this suite still open: the arrows in the editor (one test per input size), and, on one row of cards at night, Christmas's gifts over the keep-clear line while they drop in and the tree's glow over it as long as it stands (`docs/BACKLOG.md`) |
| `selftest.test.mjs` | the live self-test against the mock: all PASS in both scroll modes for Christmas and (as the season active now) the snowman, a useful FAIL with an opaque backdrop, with the view's own background (`viewbg=`) over the sky the layer PASSES as paused and the sky check SKIPS, SKIP/force with reduced motion, the sky off (no layer and no variables PASS, the sky check SKIPS; another card drawing the sky: SKIP; a stray layer: FAIL), an unknown season, an id from before 0.3.0 (`&sf_season=christmas:lead`, `{ season: "christmas" }`: Crăciun, the part kept), the page restored |

Every browser test also fails on any page error or console error.

**The demo look.** With `demo=home|outside|gallery` the mock builds a
realistic Home Assistant sections view from data (`tests/browser/mock/demo/`:
an invented home with lights, climate, media, sensors, graphs and drawn camera
pictures; `gallery` shows one of every card type, scene and icon for review).
`amb=auto|day|night|snow|night-snow` sets the pictures' ambience (by default
from the `sf_preview` tokens, else the sun and the weather entity). Only
`demo.test.mjs`, `tools/shoot.mjs` and `tools/readme-shots.mjs` use it: the
plain look of empty tiles stays the ground of every other suite, unchanged.

**Not covered** (check by eye, see the checklist below): how the sky and the
sprites look (no screenshot comparison); Safari/WebKit and Firefox (the suites
run in Chromium only; the iPhone and the tablet are covered by the live
self-test); the real Home Assistant DOM (the mock mirrors its structure, but HA
updates change it, which is what the self-test is for); performance on the
real client devices (frame rate, battery); real `sun.sun` / Met.no data over
time; dialogs opened without HA's events (see Known limitations in
`dev/DEVELOPER.md`). Not unit-tested because they need a real layout or WAAPI
(left to the browser layer on purpose rather than refactored): `paint()`
(canvas), the toolkit's sequences (`cardPass`, `flyby`, `dropOnCards`,
`puff`), `ShowRun`, `DECOR.build/settle/forPass`, the scheduler's timers.

## Reviewing a holiday on a tablet or phone

No console needed: open the dashboard with `sf_preview` in the address
(details in `dev/DEVELOPER.md`, "Preview from the page address"). Prefer the
hash form; Home Assistant sometimes rewrites the query.

1. Pick the season and beat (`<id>`, `<id>:lead|day|after`, plus a day index)
   and, if you like, the weather, the time of day and a temperature.
2. Open, for example:
   - `http://<your-home-assistant>/<dashboard>/<view>#sf_preview=craciun-ro:day` (Santa, live weather)
   - `http://<your-home-assistant>/<dashboard>/<view>#sf_preview=paste-ro:day:1,snowy,night,-5`
   - `http://<your-home-assistant>/<dashboard>/<view>#sf_preview=sf-andrei-ro:lead:1,dusk,force`
     (`force`: plays even with animations switched off on the device, for example a desktop with animations turned off)
   - `http://<your-home-assistant>/<dashboard>/<view>#sf_preview=night,rising,clear-night` (the small hours; `rising:0` is the evening)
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
  `http://<your-home-assistant>/<dashboard>/<view>?sf_selftest=1`. With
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

Added in 0.3.0 (`sky: false`, `docs/DECISIONS.md`, "Shows without the sky").
On the test channel:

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

Not yet tried on a real Home Assistant. On the test channel:

1. The card picker lists "Skyfolk: what's on today"; adding it writes only
   its `type`.
2. On a view with the Skyfolk card, its line names today's show; a tap opens
   the explanation over the dashboard in the theme's colours (light and
   dark), and snow caps, puddles and characters are gone until it closes.
3. Close, Escape and leaving the view close it; the dashboard comes back.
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
