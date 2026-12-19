# Building a show: the short rules

The rules a show build must follow, each linked to its source; read this, then only the sections a show needs ("Where to look things up").
Kept in step with docs/DECISIONS.md and dev/SEASONS.md: a change there to a rule or step that a show build must follow changes this page in the same commit. Where they differ, docs/DECISIONS.md wins, then dev/SEASONS.md.

In the code a show is a `season`; a show without a date (the snowman) is an everyday show, in the code a weather moment.

## The files of a show

A show is four new files ([SEASONS.md, "The parallel-development contract"](SEASONS.md#the-parallel-development-contract)):

| File | What |
| --- | --- |
| `src/seasons/<id>.js` | the show: art, story, `defineSeason({...})` |
| `src/about/<id>.json` | the "what's on today" text; the build fails without it |
| `tests/unit/seasons/<id>.test.mjs` | the story's pure logic: dates, which beat on which day, looks |
| `tests/browser/seasons/<id>.test.mjs` | the story on the mock dashboard: what each part shows |

Review links for a show, `tools/links/<id>.txt` (one `<label> | <tokens>` line each), are described in [tools/README.md, "Shooting a test link"](../tools/README.md#shooting-a-test-link).

An **entry** (an existing show under another holiday's name and date) is two new files, `src/entries/<id>.json` and `src/about/<id>.json`, never an edit of the show's file. A show that has entries compares `ctx.show`, never `ctx.season`, with its own id ([SEASONS.md, "An entry: your show on another holiday"](SEASONS.md#an-entry-your-show-on-another-holiday)).

**Do not edit** ([SEASONS.md, "The parallel-development contract"](SEASONS.md#the-parallel-development-contract)):

- `dist/` (the tests build their own). After an `npm run build`: `git checkout -- dist/`, and delete your new `dist/skyfolk-show-<id>.js`.
- `tests/fixtures/`, or any shared file: `src/core/`, `src/card/`, `src/header.js`, the self-test, the mock, `tests/browser/lib/`, the docs. Shared code changes once, in the core ([DECISIONS.md, "How the work is done"](../docs/DECISIONS.md#how-the-work-is-done)).
- A shared helper you lack: write it in your show file and say so ("Promote").

**Id, first line, size:**

- The id is the file name: the holiday's own name, as its country calls it, plus the two-letter country code (`koningsdag-nl`). Lower-case ASCII letters and digits joined by hyphens; accents dropped, no leading article; never a region's code or an old id of `SHOW_ALIASES` ([DECISIONS.md, "Calendar", "A holiday's id is its own name plus its country's code"](../docs/DECISIONS.md#calendar)).
- The first line is `// <id>: <one-line summary>`; the build checks it.
- Warnings above 100 KB for a show file and 10 KB for an about file ([DECISIONS.md, "Show files", "Size budget"](../docs/DECISIONS.md#show-files)).

## The season object and the date rule

From [SEASONS.md, "The season object"](SEASONS.md#the-season-object-defineseason) and ["Date rules"](SEASONS.md#date-rules-date):

- Required: `id`, `name`, `since`, `play`, `art`, `selftest`; a holiday also `date`, `region`, `cultures`. An `about` field fails the build.
- `since`: the release the show is built for (the next one, not the version in `core/00-version.js`; on a release branch that version is already the coming release's, so write that one), three numbers, never changed afterwards.
- `region`: `"nationwide"` alone, or up to six region names, broadest first; it makes the holiday national or regional, nothing more ([DECISIONS.md, "Calendar", "National or regional, nothing more"](../docs/DECISIONS.md#calendar)).
- `aka`: only standard names in the country's own language, no translations or nicknames.
- A holiday that names `cultures` may not set `defaultOn: false` (the build fails). An everyday show's id is a plain English noun, and it needs `weather`.
- `snowCaps: false` only when the show's scene covers the card tops, never because of its date, with the reason next to the field ([DECISIONS.md, "Content rules", "Snow caps follow the weather"](../docs/DECISIONS.md#content-rules)).
- The date rule is a plain `DATE` call (`DATE.custom` fails the build); never add milliseconds to dates.
- The file's top level runs in the build's sandbox: it may build art and call `fr`, `lazyArt`, `DATE`, but must not touch the page.
- `parts`: two days of lead-up and afterglow by default, `days: 0` turns one off, `phases` limits a part to some phases. Lengths are judged show by show from what the custom does each day ([DECISIONS.md, "Content rules", "Lead-up and afterglow lengths"](../docs/DECISIONS.md#content-rules)).

## Product rules

- **The host stays idle.** Read only `ctx`. No Home Assistant calls, `fetch`, storage, external files, imports or URLs; all art is original pixel art in the show file ([DECISIONS.md, "Design principle: the host stays idle"](../docs/DECISIONS.md#design-principle-the-host-stays-idle)).
- **No timers or listeners of your own:** `setTimeout`, `setInterval`, `requestAnimationFrame`, `addEventListener` fail the source rules ([SEASONS.md, "The conformance suites"](SEASONS.md#the-conformance-suites-automatic)).
- **Time of day from the sun, never the clock.** Use `ctx.phase`, `ctx.rising`, `ctx.noon`, `evening(ctx)`, `smallHours(ctx)`, `lampsLit(ctx)`; `ctx.date` is for the calendar day. `getHours()` and the like fail a unit test ([SEASONS.md, "The context (`ctx`) and the run"](SEASONS.md#the-context-ctx-and-the-run)).
- **Every weather, anywhere.** Snow on a summer holiday and heat on a winter one are normal; nothing assumes the weather from the calendar ([DECISIONS.md, "Content rules", "Every holiday must work in every weather, anywhere"](../docs/DECISIONS.md#content-rules)).
- **A phase may never come.** Then its part or beat does not play and the rest plays normally. Pick a scene for every phase at the start of a sequence; never wait in `play()` for a phase ([SEASONS.md, "Phases that may not come"](SEASONS.md#phases-that-may-not-come)).
- **Shared looks and wind.** Weather looks come from `LOOKS`, wind from `windOf` and `sway`; no costumes redrawn for unusual weather ([DECISIONS.md, "Rules for every show"](../docs/DECISIONS.md#rules-for-every-show); ["Content rules", "A deliberate look in every weather"](../docs/DECISIONS.md#content-rules)). A figure at a thing indoors wears nothing for the weather (`LOOKS.of(ctx, { indoor: true })`, or `indoor: true` on a stop; ["Content rules", "Indoors"](../docs/DECISIONS.md#content-rules)).
- **Nothing flashes,** no full-screen brightness changes, and only `transform` and `opacity` animate ([SEASONS.md, "Product rules"](SEASONS.md#product-rules-the-tests-enforce-most)); a lamp that goes dark and returns fades over at least two seconds each way ([DECISIONS.md, "Rules for every show"](../docs/DECISIONS.md#rules-for-every-show)).
- **Scroll, dialogs, taps, reduced motion, hidden tab.** Card-tied things fade on scroll and return; screen-fixed ones ignore it. A dialog hides card-tied things. Taps pass through. Reduced motion: nothing plays. A hidden tab stops everything. `cardPass`, `castPass`, `dropOnCards`, `run.decorate` and `flyby` do this for you ([DECISIONS.md, "Rules for every show"](../docs/DECISIONS.md#rules-for-every-show)).
- **Keep clear of the weather strip.** Nothing a show draws covers it or reaches above it; a carried thing that turns has its reach worked out by the core when the turn goes through the run, and declares it otherwise; nothing starts above the top of the screen ([SEASONS.md, "The keep-clear zone"](SEASONS.md#the-keep-clear-zone)).
- **A tall decoration stands where the card above is empty:** use `pickCard` and `keepChoice`; a show's own card sort is wrapped in `blankFirst` ([SEASONS.md, "Picking cards"](SEASONS.md#picking-cards)).
- **Rhythm.** `play()` is one sequence of about 10 to 25 s, repeated through a window. A toolkit Promise that resolves `false` means return ([SEASONS.md, "The toolkit"](SEASONS.md#the-toolkit)).
- **A small story over several days:** a different beat in the lead-up, the day and the afterglow; a story moving on within a day marks a thing when it is seen ([SEASONS.md, "The idea: a small story over several days"](SEASONS.md#the-idea-a-small-story-over-several-days)).

## Content rules

From [DECISIONS.md, "Content rules"](../docs/DECISIONS.md#content-rules):

- Always a character, nothing controversial or insulting, light and charming.
- Religious and traditional figures, symbols and pageant roles of the celebration are in scope, drawn respectfully, never as the joke; the rite itself is not acted out. A stand-in only where a figure would offend, mock or be contested, from the tradition and never mistakable for it.
- Every church has the same small plain cross (`plainCross`).
- Always out: any helper of St Nicholas, any darkened face, mock clergy, a human figure on a fire, drawn faces for figures whose depiction a faith forbids, Christ or God as an acting character, Islamic figures and prayer.
- No copyrighted characters, no real people, no flag but the show's own country's, with the one exception the Calendar section records ([SEASONS.md, "Product rules"](SEASONS.md#product-rules-the-tests-enforce-most)).
- One firefly: every show uses the shared firefly, at most ten in a swarm (six on a phone) ([DECISIONS.md, "Content rules", "One firefly"](../docs/DECISIONS.md#content-rules)).
- Drink of a custom: plain jugs and cups, no labels, no drunkenness jokes.

## Facts come from the research

- `research/<country>/holidays.json` is the sourced data a show is built from (date rules, customs, timelines, sensitivity notes); `decisions.md`, where there is one, holds the maintainer's decisions ([DECISIONS.md, "Structure", "Holiday research lives in `research/<country>/`"](../docs/DECISIONS.md#structure)).
- No fact from memory alone. An invented beat is "the show's own", never dressed up as a custom; a one-source fact is said as such; contested points are neutral or left out ([SEASONS.md, "The about file"](SEASONS.md#the-about-file)).
- For the US shows, a question a research entry leaves for a community reader: one constant, shipped with the entry's "if no answer" value ([DECISIONS.md, "Calendar", "Reader gates of the US shows"](../docs/DECISIONS.md#calendar)).

## The about file

From [SEASONS.md, "The about file"](SEASONS.md#the-about-file):

- Written from the code once the story is settled. `summary` 120 to 600 characters; `scenes` 80 to 500 each; `weather` sentences at most 200; `sources` with `https://` urls. Every scene named in `days` exists, and every scene is used.
- At least two independent sources per custom stated. Each scene: what you see; the custom and its meaning; what the show changed.
- Plain text, own words, nothing quoted. Figures the show leaves out stay unnamed, unless naming them is settled for that show.
- `tests/unit/about.test.mjs` holds it to the code for every part, day and phase; where text and code scene names match, nothing needs mapping.

## Tests

Every show has tests in three layers: its unit test, its browser test and its `selftest` descriptor (`actor`, `flyby` or `decor`) ([DEVELOPER.md, "Tests"](DEVELOPER.md#tests); [SEASONS.md, "The live self-test for your season"](SEASONS.md#the-live-self-test-for-your-season)).

**Your own tests** ([SEASONS.md, "Your own tests: only the story"](SEASONS.md#your-own-tests-only-the-story)):

- Unit: the dates of each part and the beat the story picks. Planning functions go in `internals`: the conformance suite calls each whose first parameter is `ctx` in every condition, band and phase.
- Browser: what each part shows (`data-sf-actor`, decoration ids), and the show on its real dates.
- Resolve with your show alone (`[S]`); use `only("<id>")` whenever the card resolves dates.
- Wait for states with `until(...)`, never for times; count only what is visible ([tests/README.md, "Waits on a loaded machine"](../tests/README.md#waits-on-a-loaded-machine)).

**The conformance suites** need no code of yours ([SEASONS.md, "The conformance suites"](SEASONS.md#the-conformance-suites-automatic)). Unit: shape, dates 1950 to 2100, no main day lost, preview parts, sprites, the self-test descriptor, `internals`, source rules. Browser: every part in every weather, no errors, requests or storage, taps through, cleanup, scroll, dialogs, hidden tab, reduced motion, the keep-clear zone. The phases suites run every show through simulated days.

**Commands** ([tests/README.md, "Running"](../tests/README.md#running)); Node 22 or newer, once `npm ci`, `npm run test:setup`, `npm run hooks`:

```sh
node dev/build.mjs --test                      # build into tests/.build/
SF_SKIP_BUILT_CHECK=1 npm run test:unit        # must pass on a show branch
SF_SEASON=<id> node --test tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs
SF_SEASON=<id> node --test tests/browser/keep-clear-shows.test.mjs tests/browser/phases.test.mjs   # also split by show; the full run covers them
node --test tests/unit/about.test.mjs
```

`SF_SKIP_BUILT_CHECK=1` skips only the "`dist/` is current" checks; `SF_SEASON` takes `a,b`; a failing browser test leaves a screenshot in `tests/artifacts/`. The full run is `npm run test:full` ([tests/README.md, "The local full run"](../tests/README.md#the-local-full-run)).

**Never, to make tests pass:** edit `tests/fixtures/` or shared test code (a failing render baseline means shared code changed: [tests/README.md, "The regression baseline"](../tests/README.md#the-regression-baseline)); wait for exact timings ([DECISIONS.md, "Tests"](../docs/DECISIONS.md#tests)); commit `dist/`.

## Look at it

Start from `cp src/seasons/_template.js src/seasons/<id>.js` and replace `my-holiday` with your id ([SEASONS.md, "Step by step"](SEASONS.md#step-by-step)). To try it: `node dev/build.mjs --test`, `python3 -m http.server` at the root, open `tests/browser/mock/index.html?src=/tests/.build/skyfolk.js&cfg={"seasonal_preview":"<id>:lead"}` ([SEASONS.md, "Step by step"](SEASONS.md#step-by-step)). Shoot a link with `node tools/shoot.mjs "<tokens>" <folder>` (`390` for a phone) and compare each picture with its label ([tools/README.md, "Shooting a test link"](../tools/README.md#shooting-a-test-link), ["Token grammar"](../tools/README.md#token-grammar)).

## Privacy and commits

The repository and its history are public ([tools/README.md, "Privacy check"](../tools/README.md#privacy-check); [DECISIONS.md, "How the work is done"](../docs/DECISIONS.md#how-the-work-is-done)):

- Commit only the show's files.
- Author and committer e-mails are GitHub noreply addresses (`…@users.noreply.github.com`); a trailer with another e-mail blocks the push.
- Nothing committed (files, lines, names, messages, branches) holds a private address, host name, e-mail, local path, secret or word of your `.privacy-local`, which is never committed.
- No binaries: only small sprites (PNG or GIF, at most 128×128 and 64 KB) pass; any other needs the maintainer's approval.
- Every push goes through the hook, which runs the privacy check; the same check by hand is `bash tools/privacy-check.sh --commit HEAD --range "origin/main..HEAD"`, and nothing may print under "MUST BE EMPTY". No `git push --no-verify` without the maintainer's say-so.

## Where to look things up

Sections of [SEASONS.md](SEASONS.md):

| Need | Section |
| --- | --- |
| Season fields; date rules | ["The season object"](SEASONS.md#the-season-object-defineseason); ["Date rules (`DATE`)"](SEASONS.md#date-rules-date) |
| Overlaps, taking turns | ["The idea: a small story over several days"](SEASONS.md#the-idea-a-small-story-over-several-days) |
| `ctx` keys | ["The context (`ctx`) and the run"](SEASONS.md#the-context-ctx-and-the-run) |
| Sprites, palette, sizes | ["Pixel art"](SEASONS.md#pixel-art) |
| Actors, the run, following one | ["The run (`ShowRun`)"](SEASONS.md#the-run-showrun), ["Following an actor"](SEASONS.md#following-an-actor) |
| A character crossing cards | ["A character on the cards: `cardPass(run, o)`"](SEASONS.md#a-character-on-the-cards-cardpassrun-o) |
| Several characters | ["Several characters at once: `castPass(run, o, script)`"](SEASONS.md#several-characters-at-once-castpassrun-o-script) |
| A group on a route with stops | ["A group on a route: `groupPass(C, legs, list, o)`"](SEASONS.md#a-group-on-a-route-grouppassc-legs-list-o) |
| A flyer | ["Fixed to the screen: `flyby(run, o)`"](SEASONS.md#fixed-to-the-screen-flybyrun-o) |
| Things dropped on cards | ["Things that land on cards: `dropOnCards(run, o)`"](SEASONS.md#things-that-land-on-cards-droponcardsrun-o) |
| Decorations | ["Decorations on the cards: `run.decorate(spec)`"](SEASONS.md#decorations-on-the-cards-rundecoratespec), ["Props"](SEASONS.md#props) |
| A story across one day's windows | ["What the date has seen"](SEASONS.md#what-the-date-has-seen) |
| The strip's line, platforms | ["The keep-clear zone"](SEASONS.md#the-keep-clear-zone) |
| Frames, pins, effects | ["Drawing pictures: frames, pins, small effects"](SEASONS.md#drawing-pictures-frames-pins-small-effects) |
| Choosing cards | ["Picking cards"](SEASONS.md#picking-cards) |
| Time-of-day cells | ["The time of day and the sky in a show's plan"](SEASONS.md#the-time-of-day-and-the-sky-in-a-shows-plan) |
| Looks, wind | ["Weather looks: `LOOKS`"](SEASONS.md#weather-looks-looks); ["Wind: `windOf(ctx)`, `sway(el, wind, o)`"](SEASONS.md#wind-windofctx-swayel-wind-o) |
| Helper families | [Fireflies](SEASONS.md#fireflies), [embers](SEASONS.md#an-ember-fire), [doors](SEASONS.md#doors), [sea](SEASONS.md#the-sea), [trees](SEASONS.md#trees-and-gifts), [sleigh](SEASONS.md#gift-bringers-and-the-sleigh), [midnight](SEASONS.md#midnight), [fireworks](SEASONS.md#fireworks), [eggs](SEASONS.md#eggs-and-the-hare) |
| Snow caps, puddles | ["Snow caps"](SEASONS.md#snow-caps), ["Puddles"](SEASONS.md#puddles) |
| Preview syntax | ["seasonal_preview and the preview date"](SEASONS.md#seasonal_preview-and-the-preview-date) |
| Test skeletons; `selftest` | ["Your own tests: only the story"](SEASONS.md#your-own-tests-only-the-story); ["The live self-test for your season"](SEASONS.md#the-live-self-test-for-your-season) |
| Entry and about file keys | ["An entry: your show on another holiday"](SEASONS.md#an-entry-your-show-on-another-holiday); ["The about file"](SEASONS.md#the-about-file) |

## Checklist

- [ ] Four files (an entry two); nothing else changed, `dist/` included.
- [ ] Id, first line, `since` and a plain `DATE` rule.
- [ ] A beat per part, a scene per phase, every weather and band.
- [ ] `LOOKS`, `windOf`; nothing flashes; no clock hour, timers, listeners, requests, storage.
- [ ] Content rules kept; no fact from memory alone.
- [ ] `tests/unit/about.test.mjs` and `SF_SKIP_BUILT_CHECK=1 npm run test:unit` pass.
- [ ] With `SF_SEASON=<id>`: the conformance suites and the show's own suite pass; not the full `npm test` on a show branch.
- [ ] The report: [SEASONS.md, "What to report"](SEASONS.md#what-to-report) (the files, the story, the dates, test totals, "Promote", what could not be done).
- [ ] Noreply address; nothing under "MUST BE EMPTY".
