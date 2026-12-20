# Superseded text from tests/README.md

This file holds superseded text moved out of `tests/README.md` when it was
tidied: what used to be true, old counts and dated change notes. Nothing in
it is current. The current guide to the tests is `tests/README.md`.

The text is grouped under the heading of `tests/README.md` it came from.

## Tests for Skyfolk (the introduction, before "The local full run")

From the table of the three layers, the browser layer's time with
`npm run test:full`: "(41 min measured at 20 at a time)", the run of 200
shards, 20 at a time, below.

From the paragraph on the local full run, about the shard counts before the
current 300 shards, 40 at a time:

> A shard of one file uses one browser, its second lane idle, so 40 of them
> are about the 40 browsers of the earlier 20 shards of several files

(before `laneCount` gave a one-file shard a test concurrency of one).

> node starts a file's process, and the file its browser, only for a file it
> runs, so the second lane of a one-file shard never started a browser either
> (its Chrome processes were about half those of a two-file shard).

> A shard's time is mostly the shows' own playing time (about 13 minutes
> whether 6 or 32 run), so 20 at a time leaves the timing checks spare CPU.
> With 200 shards (since 6 December 2026, chosen by the maintainer) the first
> run, 20 at a time, took 52.4 minutes, its browser part 41 (all 168 shards
> passed): 20 shards of one file are only ~20 browsers.

### The local full run

From "The test builds are written once a run":

> Until 6 December 2026 every unit file built every show on import, some
> twice: 106 builds a run, about 77 of the suite's 92 summed minutes, hidden
> on a 24-thread machine (9 minutes) and 44 minutes on GitHub's four-core
> runner.

## Running

From the paragraph on the shard model, the local count before 300:

> `LOCAL_COUNT` (300; 200 from 6 December 2026, chosen by the maintainer,
> 300 since 8 December 2026 when the plan passed 200 units)

## The regression baseline

> The committed baseline was generated before the test hook and the
> self-test loader were added; it still matches, which is the proof that
> those edits, and the later move to `src/` with the season refactor, did not
> change the rendered output.

## Shows without the sky on a real Home Assistant (manual checklist)

The checklist's first line named the release that added the option:

> Added in 0.3.0 (`sky: false`, `docs/DECISIONS.md`, "Shows without the sky").
