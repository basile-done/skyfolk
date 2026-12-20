# Superseded text from dev/SEASONS.md

This file holds text moved out of dev/SEASONS.md because it only describes
what used to be true or how a field came to be. Nothing in it is current:
the current guide is dev/SEASONS.md. The text is grouped under the heading
it came from.

## The parallel-development contract

(It was three until the about files came, in December 2026.)

## The season object (`defineSeason({...})`)

From the `since` row: The shows that existed when the field came (0.2.8)
took theirs from the release tags: the first tag whose tree holds the
show's file (`v0.1.0`; `v0.2.1-beta.1` → `"0.2.1"`; `v0.2.2-beta.1` →
`"0.2.2"`; `v0.2.6`), and `"0.2.8"` for the fourteen Christmas, New Year
and Easter shows not yet in a release.

From the `about` row: a season has no `about` any more (it once said what
the holiday is; that is now the about file's `summary`).

## Decorations on the cards: `run.decorate(spec)`

From the `settleIn` row: Every grow of the shows and helpers that dropped a
thing in from above its box uses it.

## Wind: `windOf(ctx)`, `sway(el, wind, o)`

Before 0.3.0 a decoration had no declared reach.

## The conformance suites (automatic)

A `priority` field once existed; it was removed.
