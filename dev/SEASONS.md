# Adding a holiday (a "season", a "show" in public texts) to Skyfolk

This is the guide for adding one holiday to the card. It is written so that
many contributors can each add one holiday in their own branch or git
worktree, and the branches merge without conflicts. Read it all once; then
follow **Step by step**.

The card is a core, `dist/skyfolk.js`, an ES module that Home Assistant
serves as a dashboard resource, and one **show file** per holiday,
`dist/skyfolk-show-<id>.js`, next to it; the core loads a show's file from
its own folder only when that show is due, with the **helper files**
(`dist/skyfolk-helpers-<family>.js`) of the shared helpers it uses that
only some shows need (docs/DECISIONS.md, "Helper files"). Each show also
has an **about file** (`dist/skyfolk-about-<id>.js`), its text for the
"what's on today" card, fetched only when that card's dialog is opened on
a day the show is due (below, "The about file"). All are
**built**: `npm run build` assembles them from `src/` (`dev/build.mjs`, no
dependencies, plain concatenation and wrapping). Never edit a built file
by hand.

```
src/
  header.js                 the header comment of the core ({{SEASONS}} = the list of show ids)
  core/00-version.js        VERSION (the only place the version is written)
  core/10-sky.js            sky colours and layers (SF, layersFor)
  core/20-art.js            pixel art: PAL, fr, paint, lazyArt, UMBRELLA, frame building
  core/30-calendar.js       DAY, DATE rules, Easter, the resolver
  core/40-cards.js          card measurement (perches), ancestors, route planning
  core/50-decor.js          DECOR (decorations on cards), CAPS (snow caps), DIALOG
  core/60-show.js           ShowRun: one window's overlay, animations, timers, listeners
  core/70-toolkit.js        the toolkit: cardPass, castPass, flyby, dropOnCards, following,
                            picking cards, drawing pictures, puff, LOOKS
  core/75-settings.js       the settings: their versions (SETTINGS), the defaults, whole numbers
  core/80-seasons.js        defineSeason, seasonFor, the season context, SHOW_FACTS, which shows are on
  core/85-loader.js         LOADER: loads show files when they are due, and the helper files they name
  core/90-schedule.js       SHOW: the windows, continuous or with breaks
  seasons/<id>.js           ONE FILE PER HOLIDAY (auto-discovered, sorted),
                            built into dist/skyfolk-show-<id>.js
  seasons/_template.js      the commented template (not shipped)
  about/<id>.json           ONE TEXT PER HOLIDAY: what the "what's on today" card's dialog
                            says about the show (below, "The about file"), built into
                            dist/skyfolk-about-<id>.js
  helpers/<family>.js       ONE FILE PER HELPER FAMILY that only some shows use, built
                            into dist/skyfolk-helpers-<family>.js: route (groupPass and its
                            legs), fireflies, tiles (edgeStrip), wind (sway),
                            spots (cardSpots), trail (followTrail), embers (emberFire,
                            emberSet, emberSmoke, EMBER, LIT), doors (houseFront,
                            doorStop), sea (seaOn, cruise), tree (the fir, the
                            gifts, the wrappings), sleigh (bringerPass, bringerStops,
                            the sleigh), midnight (the beat around midnight, the clock,
                            confetti and the sweep, the popper), fireworks (rockets,
                            bursts, fog glows, the volley), eggs (the eggs, the hunt,
                            the hare), church (churchRows), props (a show's own
                            decorations by name: propLive, propSet, propLeg, propDrop),
                            diary (what the date has seen: diaryOf, diaryMark)
  card/…                    the self-test loader, the card element, the today card's shell and
                            its loader of about files (ABOUT), the __test export
tests/fixtures/seasons/     test-only seasons (built only into the test build)
```

## The parallel-development contract

**A holiday is exactly four new files:**

| File | What |
| --- | --- |
| `src/seasons/<id>.js` | the season: art, story, `defineSeason({...})` |
| `tests/unit/seasons/<id>.test.mjs` | the story's pure logic (dates, which beat on which day, looks, sprite rules) |
| `tests/browser/seasons/<id>.test.mjs` | the story on the mock dashboard (what each part shows) |
| `src/about/<id>.json` | the text the "what's on today" card's dialog shows about it (below, "The about file") |

(It was three until the about files came, in December 2026. The build fails
on a show without its about file.)

Nothing else. In particular:

- **Do not commit anything in `dist/`** (the built files). Every holiday
  changes the core too (its list of show ids and its calendar facts), so
  committing it would conflict on every merge. The tests never use `dist/`:
  they build `src/` into `tests/.build/` (git-ignored) themselves. The
  reviewer runs `npm run build` after each merge and commits the result. In
  your branch, run the tests with `SF_SKIP_BUILT_CHECK=1 npm run test:unit`
  plus your own suites, not the full `npm test` (that variable skips only
  the one test that checks the built files are current; the full browser
  suite runs on CI). If you ran `npm run build` by habit,
  `git checkout -- dist/` and delete your new `dist/skyfolk-show-<id>.js`
  before committing.
- **Do not touch `tests/fixtures/*`** (the render baseline and the test-only
  season) or any shared file (`core/`, `card/`, `header.js`, the self-test,
  the mock, `tests/browser/lib/`, docs). The render baseline does not depend
  on which seasons exist (it renders with `seasonal: false`); if it fails in
  your branch, you changed shared code.
- **Need a new shared helper?** Write it inside your own season file first (it
  is block-scoped there), use it, and list it under "Promote" in your report.
  The reviewer moves it to `core/70-toolkit.js` or, when only some shows
  use it, to a helper family in `src/helpers/` later.
- The id is the file name: lowercase letters, digits and hyphens; a
  holiday's is its own name plus its country's code (`martisor-ro`,
  `koningsdag-nl`), an everyday show's a plain English noun (`fireflies`),
  never an old id the core still reads (`SHOW_ALIASES` in
  `core/80-seasons.js`; the build refuses one). The **first line** of the file
  must be `// <id>: <one-line summary>` (the build checks it). The core's
  header lists the show ids only; the summary line stays at the top of your
  show's code in its show file.

Nothing needs registering: the build discovers `seasons/*.js` (sorted, files
starting with `_` skipped), the test runners discover
`tests/unit/**/*.test.mjs` and `tests/browser/**/*.test.mjs`, and the
**conformance suites** run against every season automatically (below).

### From your file to a show file

The build turns `src/seasons/<id>.js` into `dist/skyfolk-show-<id>.js`, a
module of its own:

```js
// Skyfolk 0.1.2, show file "<id>": built from src/seasons/<id>.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2";
export const id = "<id>";
export const helpers = ["wind"];
export default function (K) {
"use strict";
const { DATE, LOOKS, cardPass, defineSeason, flyby, fr, lazyArt, … } = K;
{ // the show's own code
// <id>: <one-line summary>
… your file, as it is …
} // end of the show's own code
}
```

- `K` is the core's toolkit. The build unpacks from it the core names your
  source uses, so you write your file as if the core's names were in scope
  (they are). Only the core's top-level `const`, `function` and `class`
  names are there; a core `let` is not.
- `helpers` lists the helper families your code uses (written by the
  build: you declare nothing). The core loads their files, once per page,
  before your code runs, and hands you their names with its own; a name
  only in a comment line, or one your file declares itself, does not
  count. The toolkit's tables below name the family of each helper that
  is not in the core.
- Your code is still a block: your top-level names stay local to your show
  and may reuse a name another show (or the core) uses.
- It runs in strict mode, once, when the core loads the file; its
  `defineSeason({...})` fills in the season the core already knows from its
  calendar facts (below, "Date rules").
- The file states the version it was built with; the core refuses a show
  file of another version. The core's loader is described in
  `dev/DEVELOPER.md`, "Show files".

## The idea: a small story over several days

Each holiday has three parts, and the show tells **a different beat in each**:

| Part | Default | For example |
| --- | --- | --- |
| `lead` | the 2 days before | preparations, a countdown (`ctx.daysToDay` days to go) |
| `day` | the day(s) itself | the main event |
| `after` | the 2 days after | an afterglow, tidying up, a quieter echo |

Keep the spirit of the holiday rather than a one-day doodle: the lead-up
should make the day feel anticipated, the afterglow should feel like the
day happened. `ctx.dayIndex` tells you which day of the part it is, so a
three-day lead-up can build up (day 0: a few lights, day 1: more, day 2:
all).

**Overlap rule.** On any date one season plays at a time, or several take
turns. There is no priority number and no show wins by its id; the rule
decides, in this order:

1. Any holiday (a dated season, in any part) beats every weather moment.
2. `day` > `lead` > `after`, so another holiday's lead-up cuts your
   afterglow short, and your lead-up or afterglow yields to another
   holiday's main day.
3. Between two lead-ups, or two afterglows: the nearer main day (lead-ups
   count the days to it, afterglows the days since it). The lengths of the
   parts do not count.
4. Shows still level **take turns**: two or more main days on one date
   (whatever the number of main days each has: Mărțișor's nine and
   8 Martie's one), or two lead-ups or two afterglows as near to their main
   days. They alternate windows, round and round by id. The first
   window after the page opens plays one of them chosen at random, so
   short visits see each show; then the next one (the scheduler keeps
   whose turn it is in memory; nothing is stored). Only holidays take
   turns; everyday shows never do. A window
   of one of them stays due while its show is among those due, whoever's
   turn it is.
   A show whose part may not play in the phase of the day now (its
   `phases`) is passed over for that window; so is one whose file could
   not be loaded. Every show taking turns has its file loaded.

The result does not depend on the order of the seasons. A main day is never
lost: on each of its main days a show plays, alone or taking turns (the
conformance suite checks this for every show, and that no show taking turns
is starved in any phase of the day). A lead-up or afterglow day can be lost
to a neighbour's main day or nearer part; the part is kept and plays for
anyone who switches the other show off (docs/DECISIONS.md).

`resolveAll(n, seasons)` (core/30-calendar.js) returns every beat due on day
number `n`, by id: one, several that take turns, or none; `turnOf(list,
at)` the one whose turn it is (the first id at or after `at`, round to the
start). `seasonFor(card)` (core/80-seasons.js) gives the beat to play for a
card, its `turns` the ids of the shows taking turns.

Real examples: 8 Martie and Mărțișor take turns on 8 March (Mărțișor's
eighth day); 6–7 and 9–10 March are Mărțișor's (main days, then its nearer
afterglow), so 8 Martie's lead-up and afterglow play only in preview.
Rusalii and 1 Iunie take turns on 1 June when Pentecost Monday (2026) or
Pentecost Sunday (2031) falls on it; Rusalii has its other day to itself.
Around such a date the lead-ups and afterglows follow steps 3–4: 2–3 June
2026 are both shows' afterglows, as near to a main day, so they take turns
too. Sânziene (24 June) and Rusalii take turns on Pentecost Sunday 2040,
and on 22–23 June (both lead-ups as near); 26 June 2040 is Rusalii's
afterglow (a day after Pentecost Monday, two after Sânziene). Example
around Christmas (hypothetical seasons, Christmas with a 4-day lead and
3-day after, the others 2/2): 18–19 Dec Ignat lead, 20 Dec Ignat day,
21–24 Dec Christmas lead (it cuts Ignat's afterglow), 25 Dec Christmas,
26–28 Dec Christmas after, 29–30 Dec New Year lead, 31 Dec–1 Jan New Year,
2–3 Jan its afterglow, 4–5 Jan Epiphany lead (tests/unit/calendar.test.mjs
has the whole sequence from 28 Nov to 9 Jan).

**What a date has seen.** A show whose story moves on within a day (the
New Year shows) keeps what was seen on the card for that date (a new date
starts afresh) and decides the next scene from it. A mark is set the moment
the thing is seen (beside the change on view, or as a beat starts), never
when the beat ends and never by counting sequences: a scroll or the
window's end just after a change must not undo it, and a step that cannot
happen on this dashboard (no stop, too few cards) must not hold the story
back.

**Weather moments** are a second kind of season: no date, active while a
weather condition holds and only on dates where no dated season is on. The
snowman (`seasons/snowman.js`) is one: whenever it snows. The fireflies
(`seasons/fireflies.js`) are another: on a clear or partly cloudy night in
the mild, warm or hot band. A condition may name weather states
(`condition`) where a family is too wide: the fireflies name `clear-night`,
`sunny` and `partlycloudy`, because the partly cloudy family also holds
`windy` and `windy-variant`. They are stateless: they play while the
condition holds; nothing is remembered.

## Product rules (the tests enforce most)

- **The host stays idle.** The card reads only `hass.states` of its weather
  and sun entities (through `ctx`) and the date. No Home Assistant calls, no
  `fetch`, no storage (localStorage, cookies, IndexedDB…), no external files:
  all art is original pixel art embedded as data in your file. The only
  request is the core fetching your show file (and the helper files it
  names) from its own folder when your show is due; your code never
  fetches anything. Client-side richness is
  fine (more frames, more elements).
- **Cards and the screen.** Things tied to the cards (a character walking on
  them, decorations on them, things that landed on them) fade when scrolling
  starts and come back re-measured after it stops; a character on the cards
  hops off and returns for a new pass when scrolling is quiet. Things fixed
  to the viewport (flybys) ignore scroll and resize. A dialog hides card-tied
  things. Taps always pass through. Reduced motion: nothing. Hidden tab:
  everything stops. **The toolkit does all of this for you** if you use
  `cardPass`, `castPass`, `dropOnCards`, `run.decorate` and `flyby`.
- **Rhythm.** The scheduler plays your sequence again and again for a
  window of one minute, and the next window follows at once (with
  `breaks: true`: `play_minutes`, then a rest of `break_minutes`); the first
  window starts ~1.8 s after the card appears. Your `play()` is one sequence
  (about 10–25 s).
- **Keep the weather strip clear.** Nothing of a show covers the strip
  (condition, PREVIEW tag, temperature) or reaches above it into Home
  Assistant's top bar, and nothing starts above the top of the screen. The
  toolkit does this for you (below, "The keep-clear zone"); the conformance
  suite and the live self-test check it.
- **Animate `transform` and `opacity` only** (GPU-cheap on phones).
- **Content.** Always a character, and nothing controversial or insulting.
  Religious and traditional figures, symbols and pageant roles that are part
  of how the holiday is celebrated are in scope, drawn respectfully, never as
  the joke; the rite itself is not acted out. A stand-in only where showing a
  figure would offend, mock or be contested, and never mistakable for it. No
  copyrighted characters, no flag but the show's own country's (one
  exception, decided for Labor Day Carnival: docs/DECISIONS.md, "Calendar"),
  no real people. Keep
  it light and charming. The full rule is in docs/DECISIONS.md, "Content rules".

## Step by step

1. Branch or worktree from the integration branch. `npm ci` once (installs
   Playwright; the browser tests use the system Chrome or Playwright's
   Chromium, see tests/README.md).
2. `cp src/seasons/_template.js src/seasons/<id>.js`
   and replace `my-holiday` with your id everywhere; rewrite the first line.
3. Set the date rule and the parts (`date`, `parts`), the art (`ART`) and the
   story (`play`). Fill in `selftest` (what the live self-test looks for).
4. Try it: `node dev/build.mjs --test` (it writes the core and every show
   file, yours included, into `tests/.build/`), then
   `python3 -m http.server` at the repo root and open
   `tests/browser/mock/index.html?src=/tests/.build/skyfolk.js&cfg={"seasonal_preview":"<id>:lead"}`.
   The mock loads every show file before the card starts; add `&lazy=1` to
   let the card load yours itself, as on a real dashboard (the network tab
   then shows `skyfolk-show-<id>.js` once, and each helper file it names once). Or the preview page:
   `python3 dev/build-preview.py` (one file built from `src/` with every
   show inside) and open `dev/preview.build.html`; in its console:
   `const card = document.getElementById("card"); card.setPreview({ condition: "snowy" }); card.playSeasonal("<id>:day")`.
5. Write `tests/unit/seasons/<id>.test.mjs` and
   `tests/browser/seasons/<id>.test.mjs` (skeletons below).
6. `SF_SKIP_BUILT_CHECK=1 npm run test:unit` (must pass) and your own browser suites:
   `SF_SEASON=<id> node --test tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs`.
   An automated run uses the quiet forms, which print only the totals and each
   failure in full: `SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet` and
   `SF_SEASON=<id> npm run test:quiet -- tests/browser/conformance-*.test.mjs tests/browser/seasons/<id>.test.mjs`
   (`tests/README.md`, "Quiet runs").
7. Write `src/about/<id>.json` (below, "The about file") with the show,
   once the story is settled: the build needs it, and
   `node --test tests/unit/about.test.mjs` holds it against your code.
8. Commit the four files only. Report (see the end).

## The season object (`defineSeason({...})`)

| Field | Required | Meaning |
| --- | --- | --- |
| `id` | yes | the file name |
| `name` | yes | for people ("Crăciun") |
| `date` | dated | a date rule for the **day** part (below) |
| `weather` | moments | the condition as data, `{ family, condition, band, phase }`, each a value or a list, all given must hold (the snowman: `{ family: "snow" }`; the fireflies name weather states, `condition: ["clear-night", "sunny", "partlycloudy"]`, where a family is too wide; `phaseBy: "sun"`: only when the phase comes from the sun entity or is forced, not guessed from the weather state without one); makes it a weather moment (no `date`). The core keeps it with the calendar facts, so it knows when the show is due (and puts the snow caps up) without its file; a function is refused for a show file |
| `since` | yes (the build asks for it) | the release the show first ships in, `"0.2.8"`: three numbers, no pre-release part. Write the release the show is built for (the next release, not the version in `core/00-version.js`) and never change it afterwards. A build fact, kept in the calendar facts: the visual editor tags the show "New in 0.2.8" while that release is installed (`newIn` in `core/80-seasons.js`; a pre-release such as 0.2.8-beta.1 counts as its release). The shows that existed when the field came (0.2.8) took theirs from the release tags: the first tag whose tree holds the show's file (`v0.1.0`; `v0.2.1-beta.1` → `"0.2.1"`; `v0.2.2-beta.1` → `"0.2.2"`; `v0.2.6`), and `"0.2.8"` for the fourteen Christmas, New Year and Easter shows not yet in a release (0.2.7 was never published: no tag, no release; a unit test refuses a `since` of a version never published, or after the next release) |
| `about` | no: refused | a season has no `about` any more; what the holiday is goes in the about file's `summary` (below, "The about file"). A season that sets it fails the build |
| `aka` | no | other names the holiday is known by **in the language of its own country** (the countries in `cultures`), for the visual editor's search: `["Revelion"]` for Anul Nou in Romania, `["Fasching", "Fastnacht"]` for Karneval. Only a standard name of that holiday in that country, never a translation into another language or a nickname; leave it out when the show's `name` is the only usual name, and leave out a name the search already finds through a shorter one (not "Crăciunul" beside "Crăciun"). In a country that writes in two scripts, the standard names in both (Serbia: "Божић" for Božić). 1 to 6 names of 2 to 40 characters, plain text, none twice and not the `name` itself; none for an everyday show (the build checks it, `akaOf`). Not a calendar fact of the core: the build writes the names into the editor file (`SHOW_AKA`). The search ignores case and accents and reads a hyphen as a space ("revelion" finds Anul Nou) |
| `region` | dated (the conformance suite asks for it) | where the holiday is kept. It gives the holiday's kind: `"nationwide"` is a national holiday, any region a regional one; a card follows a calendar's national and regional holidays as two halves (`shows.cultures`: `romania`, `romania/national`, `romania/regional`; docs/DECISIONS.md, "Choosing shows"). The region's name is for people only, plain text on the editor's row: it is never selected, stored or filtered by for the choice, and it plays no part in the overlap rule. `"nationwide"` for the whole country of its culture (18 Romanian holidays, Armindeni among them), or the regions where it is kept by their usual names, broadest first: `"Maramureș"`, `["Muntenia", "Dobrogea"]`; a smaller area by its own name (`"Țara Oașului"`). One name or a list of up to 6, each 1–40 characters; `"nationwide"` stands alone. Kept as a list (`season.region`) and in the calendar facts. An everyday show has none (it plays wherever its weather holds); `defineSeason` refuses one there |
| `parts` | no | `{ lead: { days: 2, phases }, day: { phases }, after: { days: 2, phases } }`; a number is `{ days }`; `days: 0` turns a part off; `phases: ["dusk", "night"]` = this part only plays in those phases of the day (the card's five: `dawn`, `morning`, `afternoon`, `dusk`, `night`). Outside them it does not play; nothing waits for them, and a phase that never comes that day (polar day or night, a day without a dawn or a dusk) means the part does not play that day (see "Phases that may not come") |
| `cultures` | holidays | the calendars the holiday belongs to, `["romania"]` (keys of `CULTURES` in `core/80-seasons.js`). A card that follows the holiday's half (national or regional, from `region`) of one of them switches it on unless it says otherwise (`shows:` in the card's YAML, docs/DECISIONS.md, "Choosing shows"). A calendar fact: the core keeps it. Everyday shows have none |
| `defaultOn` | no | default `true`, or `false`: whether an everyday show (or a holiday that names no culture) is on when the card says nothing of it. A holiday with `cultures` follows its calendars instead, and may not set it `false` (it would be ignored: the build fails) |
| `snowCaps` | no | snow caps on every card while it snows; default `true` for every show, whatever its date. `false` only when the show's own scene covers the card tops, never because of the calendar (docs/DECISIONS.md) |
| `play` | yes | `async (run, ctx) => {...}`: one sequence |
| `art` | yes | `{ name: { frames, scale = 2, ring = true, pal = PAL } }`: all sprite data (the tests check it) |
| `selftest` | yes | what the live self-test and conformance look for (below) |
| `internals` | no | anything your unit tests need: `__test.season("<id>").internals` |

### Date rules (`DATE`)

All dates are local calendar dates in the browser's time zone (day
numbers; DST and midnight are handled, never add milliseconds to dates
yourself). A viewer far from the home's time zone may see the neighbouring
date for a few hours around the rollover (docs/DECISIONS.md, "Calendar"). The date a show plays
on is the **effective date**: a preview date, else the date of the solar
day running now. A day starts at solar midnight (the sun's lowest point,
from the sun entity's `next_midnight`), not at the clock's midnight, so a
night belongs to the day whose evening it began in: at 1 am on 24 Dec the
card still plays the 23rd until the sun passes its lowest point. While the
entity has no usable `next_midnight` the card keeps the last one it saw;
with none ever, the clock's date applies.

```js
DATE.fixed(12, 25)               // 25 Dec
DATE.fixed(3, 1, 3, 8)           // 1–8 Mar
DATE.fixed(12, 31, 1, 1)         // 31 Dec – 1 Jan (ranges may cross New Year)
DATE.orthodoxEaster()            // Orthodox Easter Sunday (Julian computus → Gregorian)
DATE.orthodoxEaster(0, 2)        // Easter Sunday and Monday
DATE.orthodoxEaster(-7)          // Palm Sunday;  DATE.orthodoxEaster(49): Pentecost
DATE.westernEaster(-2)           // Good Friday (Western)
DATE.nthWeekday(5, 0, 1)         // the 1st Sunday (0) of May; n = -1: the last one
DATE.nthWeekday(5, 0, 1, 1, 7)   // the same, a week later when it is Orthodox Easter Sunday
DATE.weekdayOnOrAfter(11, 27, 0) // the first Sunday on or after 27 Nov: the first Sunday of Advent
DATE.weekdayOnOrAfter(11, 27, 0, 1, -1) // … with an offset in days (here the Saturday before it)
DATE.weekdayOnOrAfter(4, 17, 6, 1, 0, [-1, -7]) // the first Saturday on or after 17 Apr, 7 days earlier when
                                 //   it is Western Easter −1 (Holy Saturday): the Bollenstreek flower parade
DATE.fixedMoved(4, 27, 0, -1)    // 27 Apr, moved a day earlier when it is a Sunday (King's Day)
DATE.weekdaysBefore(1, 7, 0, [3, 2, 1])  // the 3rd, 2nd and 1st Sunday strictly before 7 Jan (Materice: Detinjci,
                                 //   Materice, Oci), each with ctx.which = 3, 2, 1; [..., days] as everywhere
DATE.hebrew(9, 25, 8)            // 25 Kislev, 8 days (Hanukkah): months from Nisan = 1, Tishri 7, Kislev 9,
                                 //   Adar 12 (Adar I in a leap year), Adar II 13 (Adar in a common year)
DATE.lunarNewYear()              // the Chinese New Year (a table for 1990–2100, then the browser's calendar);
                                 //   DATE.lunarNewYear(-1, 2): its eve and the day
DATE.islamic(10, 1, 3, { "2027": "2027-03-09", "2033": ["2033-01-02", "2033-12-23"] })
                                 // 1 Shawwal, 3 days: the table's years as published (a year it leaves out
                                 //   inside its span has none), any other year the browser's Umm al-Qura calendar
DATE.custom("label", (y) => [[y, 6, 24, 2]])   // tests only: [y, m, d, days]
```

**Calendar facts.** The core knows every show's `id`, `name`, date rule (or
an everyday show's `weather` condition), its `cultures`, `region`, `parts`,
`defaultOn` and `snowCaps` without loading the show: the build runs
each season file's `defineSeason` in Node and writes those fields into the
core as data (`SHOW_FACTS` in `core/80-seasons.js`). That is how the core
knows when your show is due, and loads your show file only then; when the
file runs, its facts must equal the core's (both come from the same build).
So they must be plain values: a date rule from `DATE.fixed`,
`fixedMoved`, `orthodoxEaster`, `westernEaster`, `nthWeekday` or
`weekdayOnOrAfter` (it records how it was made; `DATE.custom` is code and fails the build), a `weather` condition
as data (`{ family: "snow" }`, not a function), and a boolean `defaultOn`. The top level of a season file runs
in that sandbox too: it may build art and call `fr`, `lazyArt`, `DATE`, but
must not touch the page (do that inside `play`).
The rules of other calendars and of several days a year are data too:
`weekdaysBefore`, `hebrew`, `lunarNewYear` and `islamic` (docs/DECISIONS.md,
"Calendar", says how each is computed and where its dates come from).

## The about file

`src/about/<id>.json` is what the "what's on today" card's dialog says about
your show: the holiday itself, then, for the day and each phase of it, what
the scene on the cards shows and which custom it depicts. Every show has
one (the build fails otherwise). It is pure data (no code, English only for
now); the build checks it and ships it as `dist/skyfolk-about-<id>.js`,
which the core fetches only when somebody opens the today card's dialog on
a day your show is due, or opens your holiday's row in the visual editor
(which shows its `summary`) (docs/DECISIONS.md, "About files"). The dialog reads
like this (Nicolinas, 6 December, in the evening):

> **Nicolinas.** The Nicolinas are the festival that the secondary-school
> students of Guimarães … (the summary)
>
> **Today, day 8 of 9. 6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)**
>
> **Before dawn and at dawn** (the `fitas` scene's paragraph)
>
> **Morning, afternoon, dusk and night (now)** (the `macas` scene's paragraph)
>
> *Weather now: partly cloudy, feels freezing.* (and the `weather` sentence for that weather, when there is one)
>
> *Sources: Wikipedia, Associação dos Antigos Estudantes do Liceu de Guimarães, Velhos Nicolinos.* (each a link when it has a url)

How the dialog lays out a day:

- **Each scene is printed once per show,** under one heading that lists
  every phase it plays in, in the day's order (Before dawn, Dawn, Morning,
  Afternoon, Dusk, Night). Nicolinas on 30 November reads "Before dawn,
  dawn and morning" (`raise`), "Before dawn" (`watch`), "Dawn"
  (`alvorada`), "Morning and afternoon" (`answer`), "Dusk and night"
  (`march`): no paragraph repeats and none points to another. The
  paragraphs come in the order of the phase each first plays in, then of
  its place in that phase's list; scenes that play in exactly the same
  phases and come one after the other share one heading (Oud en Nieuw's
  oliebollen and midnight, "Dusk and night"), in that order. Where a scene
  follows another in a list, the paragraphs' order says so; nothing more is
  written. Only "Before dawn and at dawn" says "at dawn".
- **The phase now** is marked "(now)" in every heading that holds it
  ("Dusk and night (now)"), so two headings may carry it. A phase that
  plays nothing (`null`) gets no heading; when it is the phase now, it has
  its own heading with "Nothing plays then."
- **Before dawn and night.** When the entry gives `small`, the small hours
  are "Before dawn" (first in the day's order, and in the heading of every
  scene played then); when it leaves `small` out, they are the evening's,
  part of "Night" (marked "(now)" in the small hours too).
- **The weather now** comes once in the dialog, after the shows' blocks:
  "Weather now: partly cloudy, feels freezing." (without "feels" when the
  feel band is unknown), then your sentence for that weather family, else
  for that feel band. With one show the sentence follows on the same line;
  with several (shows taking turns, or the everyday shows of a day without
  a holiday) the line stands alone and each show's sentence follows it
  under the show's name ("**Snowman.** It plays only while it snows…"), so
  a sentence never reads as another show's. Without a sentence, the line
  stands bare.
- **Everyday shows** (no date): their first entry of `days` is theirs
  whatever its `match` says (write `{ "part": "day" }`), shown in the
  phases their condition allows.
- **The hour after solar noon** (`ctx.noon`): an entry whose list plays a
  scene only in that hour names it in `noon` (Dia da Espiga's `"noon":
  "hour"`). In that hour only that scene's heading is marked "(now)"; the
  rest of the phase, that heading is not marked when the phase plays other
  scenes too. Where the hour's scene shares its heading with the others of
  its phase (Dia da Espiga's afternoon), that one heading is marked.

```json
{
  "id": "<id>",
  "summary": "The holiday itself, 2 to 4 sentences.",
  "days": [
    { "match": { "part": "day", "day": 7 },
      "title": "6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)",
      "phases": { "small": "fitas", "dawn": "fitas", "morning": "macas", "afternoon": "macas", "dusk": "macas", "night": "macas" } }
  ],
  "scenes": { "fitas": "…", "macas": "…" },
  "weather": { "rain": "…", "snow": "…" },
  "sources": [ { "publisher": "…", "title": "…", "url": "https://…" } ]
}
```

| Key | Required | Meaning |
| --- | --- | --- |
| `id` | yes | the show's id, the file's name; a file whose id is not a show fails the build |
| `summary` | yes | the holiday itself: who keeps it, where, when, what it is for. 120 to 600 characters (2 to 4 sentences). The visual editor's opened row shows it too |
| `scenes` | yes | each scene written once, 80 to 500 characters each, under a name of the text's own: a letter, then letters, digits or hyphens. Text scenes are mapped to the code's scenes in the unit test (below); where they are the same, nothing needs mapping. Every scene named in `days` must exist here and every scene here must be used |
| `days` | yes | which scene plays when: a list of `{ match, title, phases, noon, weather }`; for today, the first entry whose `match` fits wins |
| `days[].match` | yes | `part`: `lead`, `day` or `after`. `day`: the day within the main days, from 0 (with `part: "day"`). `toDay`: days before the day (with `part: "lead"`). `fromDay`: days after it (with `part: "after"`). Each a number or a `[from, to]` range. `year`: `even` or `odd` (for a story that changes with the year, as Nicolinas's secret night). A field left out matches anything: `{ "part": "lead" }` covers the whole lead-up, `{}` every day. An everyday show's first entry is used whatever it says |
| `days[].match.which` | no | for a date rule with several days a year (`DATE.weekdaysBefore`): which of them, a number or `[from, to]` (Materice: `{ "part": "day", "which": 3 }` is Detinjci); the beat's and `ctx.which`. A beat of another rule has none, so a `days` entry with `which` never matches it |
| `days[].title` | no | a day with a name of its own ("29 November: the Pinheiro (the pine)"), up to 200 characters; shown after "Today, day 1 of 9" |
| `days[].phases` | yes | `small` (the night before dawn: the phase `night` while the sun is rising, your code's `rising`), `dawn`, `morning`, `afternoon`, `dusk`, `night` (the evening), and `all` (every phase at once; a phase named beside it wins). A value is a scene name, a list of names (the first opens, the others follow or take turns: an opener such as Nicolinas's `raise`, then the scene), or `null` (nothing plays then). `small` left out is the same as `night` |
| `days[].noon` | no | the scene of that entry played in the hour after solar noon (your code's `ctx.noon`), a scene its `phases` play; the dialog marks that scene's heading "(now)" in that hour (above) |
| `days[].weather` | no | that entry's own weather sentences, with the same keys and limits as `weather`: for that entry, a key given here wins over the file's, and a key left out is the file's (São Martinho's rider shows on the 11th only) |
| `weather` | no | one sentence each on what this weather changes in your show, at most 200 characters; keys are the weather families (`clear`, `partly`, `cloudy`, `rain`, `storm`, `snow`, `fog`, `exceptional`) and the feel bands (`freezing`, `cold`, `cool`, `mild`, `warm`, `hot`). Only the one for the weather now is shown (the family's first, else the band's) |
| `sources` | no | where the facts in the text were read: a list of `{ publisher, title, url }`; `publisher` plain text (required), `title` plain text, `url` an `https://` address; nothing else. The dialog shows one small line at its end, "Sources:" and the publishers of the day's shows, each once, a link (opened in a new tab) when it has a url. The text stays your own wording: the list credits the facts, it quotes nothing. An everyday show, the show's own idea, has none |

How to write it:

1. **Read your code**, not your design notes (the built show differs from
   its design in places): the scene table or `plan`, each scene's action,
   what the weather changes. List the scenes per part, day and phase.
2. **Read the sources** on the custom: at least two independent ones you
   can name in `sources` for each custom the text states.
3. **Write** the summary, then each scene in three beats, in this order:
   what you see on the cards; the custom it shows and what it means (only
   where the sources give a reason; a fact found in one source only is said
   as such); what the show changed or left out, when that matters. A beat
   the show invented says so ("the show's own") and is never dressed up as
   a custom. No fact from memory alone; where the sources give no reason
   for a custom, describe it and stop.
4. **Keep the content rules** (docs/DECISIONS.md, "Content rules"):
   nothing controversial; figures the show leaves out stay unnamed unless
   naming them is settled for that show (Nicolinas may say "Saint
   Nicholas"); contested points are stated neutrally or left out.
5. **Plain text everywhere:** no markup, no line breaks, straight facts in
   your own words, nothing quoted from a source.
6. **Check** it: `node --test tests/unit/about.test.mjs` holds the file to
   these rules and to your code. For every part, day and phase your date
   rule can produce (in an even and an odd year), `days` must give the
   scenes your code plays (your pure `plan` or `sceneOf`; the nine shows
   without one, `NO_PLAN`, are mapped by hand in that test), so a change to
   your scenes fails until the text follows. The text's scenes are mapped
   to the code's there, per show: `RENAME` (a code scene under another
   text name, or several folded into one, or one split by what the plan
   says), `CALLS` (the scenes of several sequences: turns, or what follows
   once the date remembers a scene), `ADAPT` (a plan of another shape) and
   `HAND` (a show without a pure plan). A real disagreement between text
   and code goes in its `KNOWN_MISMATCH` list, with the cell, until one of
   them is fixed; the test fails once an entry no longer occurs.

Size: 2 to 7 KB for most shows; the build and the unit tests warn above
10 KB.

## An entry: your show on another holiday

An **entry** lists an existing show again in a calendar under its own name,
date and parts: a holiday of its own that plays the show's code
(docs/DECISIONS.md, "Entries"). Ivanjdan over Sânziene, Bogojavljenje over
Boboteaza. It is two new files and nothing else, never an edit of the
show's file:

| File | What |
| --- | --- |
| `src/entries/<id>.json` | the entry: its facts and the show it plays |
| `src/about/<id>.json` | its about file, as for a show (above); its scenes are its show's, mapped as the show's are in `tests/unit/about.test.mjs` |

```json
{
  "id": "ivanjdan-rs",
  "show": "sanziene-ro",
  "name": "Ivanjdan",
  "aka": ["Ивањдан"],
  "cultures": ["serbia"],
  "region": "nationwide",
  "date": ["fixed", 7, 7],
  "parts": { "lead": 1, "after": 0 },
  "since": "0.3.0",
  "variant": "ivanjdan"
}
```

| Key | Required | Meaning |
| --- | --- | --- |
| `id` | yes | the file's name; its own name plus its country's code, as a show's (`ivanjdan-rs`); never a show's id or an old id of `SHOW_ALIASES` |
| `show` | yes | the show whose code it plays: a holiday of `src/seasons/` (not an everyday show, not another entry) |
| `name`, `aka`, `cultures`, `region`, `since` | `aka` no, the others yes | as a show's (above, "The season object"); the entry is chosen, tagged and found by these, not by its show's |
| `date` | yes | its date rule as data, `[rule, ...arguments]`, the arguments of `DATE.<rule>`: `["fixed", 7, 7]`, `["orthodoxEaster", -7]`, `["islamic", 10, 1, 3, { … }]` |
| `parts` | no | as a show's; without it, its show's parts (lengths and phases) |
| `variant` | no | a short word (lower-case letters, digits, hyphens) your show may read as `ctx.variant` to draw this holiday its way |

`since` follows the show rule above: the release it is built for, at most
the next one after the version in `core/00-version.js` (a unit test,
`tests/unit/shows.test.mjs`, checks it). On a release branch the version
is already the coming release's, so write that one (`"0.3.0"` while
`core/00-version.js` says 0.3.0).

The build checks it as it checks a show's facts and fails on a bad one.
Its snow caps are its show's. In the core the entry is a season of its own
(`SEASONS`, `shows.holidays`, the overlap rule, the agenda, the editor's
row, the "what's on today" card, `seasonal_preview` and `#sf_preview=<id>`)
that the show's file fills in when it loads; `ctx.season` is the entry's
id, `ctx.show` your show's, `ctx.entry` the entry's and `ctx.variant` its
variant. So a show that has entries compares `ctx.show`, never
`ctx.season`, with its own id. The entry and its show due on one day take
turns like any two holidays.

## The context (`ctx`) and the run

`play(run, ctx)` gets a fresh `ctx` per sequence (`run.ctx()` gives one at
any moment, e.g. between steps):

| Key | Meaning |
| --- | --- |
| `part` | `"lead"`, `"day"` or `"after"` (a weather moment: `"day"`) |
| `dayIndex`, `partDays` | which day of the part (0-based) and how many it has |
| `daysToDay` | lead-up: days until the day (1 = tomorrow); else 0 |
| `daysFromDay` | afterglow: days since the (last) day (1 = yesterday); else 0 |
| `season`, `kind` | your id; `"date"` or `"weather"` |
| `show`, `entry`, `variant` | the show whose code runs (your id), the entry being played (its id, else `null`) and that entry's `variant` (else `null`); for an entry, `season` is the entry's id (below, "An entry") |
| `which` | for a date rule with several days a year (`DATE.weekdaysBefore`): which one this is (Materice: 3 Detinjci, 2 Materice, 1 Oci); else `null` |
| `family` | `clear`, `partly`, `cloudy`, `rain`, `storm`, `snow`, `fog`, `exceptional` |
| `condition` | the HA weather state (`sunny`, `snowy`, `lightning-rainy`, …) |
| `band` | `freezing`, `cold`, `cool`, `mild`, `warm`, `hot` (feels-like) |
| `phase` | `night`, `dawn`, `morning`, `afternoon`, `dusk` |
| `rising` | the sun is on its way up (solar midnight to noon): `true` at dawn and in the morning, `false` in the afternoon and at dusk; at night `false` for the evening and `true` for the small hours; `null` when unknown |
| `noon` | the hour after the sun's highest point (solar noon): `true` for that hour, else `false`; read from the sun entity (its `next_noon`, else 12 hours before its `next_midnight`), never from the clock; `null` when unknown (no sun entity, or a preview that forces the phase or elevation without `noon`). The preview token `noon` forces it |
| `wet` | how wet the cards are: the puddles' level the core keeps from the weather entity, `0` (dry) to `4` (full); it rises while it rains and drops about a level an hour after, so `wet > 0` with a dry `family` is rain that has just stopped. `0` with `puddles: false`; a preview's `puddles` forces it |
| `temperature`, `feelsLike` | °C |
| `dark`, `date` | dark theme; the effective local date, which changes at solar midnight (its calendar day only: never read the hour from it) |

**The time of day comes from the sun, never the clock.** Use `phase`,
`rising` and `noon` for anything that depends on the time of day ("from dusk", "the
evening, not the small hours"); `date` is for the calendar day. A unit test
(`tests/unit/clock.test.mjs`) fails on `getHours()` and the like anywhere in
`src/`. Three core checks say it the same way in every show and family:
`evening(ctx)` (dusk, or a night whose sun is not rising: "from dusk" on an
eve), `smallHours(ctx)` (a night whose sun is rising: after solar midnight,
already the next date) and `lampsLit(ctx)` (dusk, night or fog: when lamps and
tree lights glow; a character's lantern, `LOOKS.of(ctx).glow`, is night and
fog only).

React to the weather through `LOOKS.of(ctx)` (the same looks for every
character) and your own choices, e.g. lanterns from dusk, a scarf when
`band` is `freezing`, people under umbrellas in `rain`. The values are fixed
per sequence; a weather change shows from the next sequence (the caps
follow at once).

### Phases that may not come

A show must work anywhere, also where the sun never sets or never rises
for weeks, or where a day has a dusk but no dawn. The rule
(docs/DECISIONS.md): **a part or beat tied to a phase that does not come
does not play, and the rest of the show plays normally; nothing waits or
stalls for a phase.** There are no stand-in phases and no solar
calculation: the phase is what the sun entity says now.

- Pick a scene from `ctx.phase` (and `ctx.rising`) at the start of a
  sequence, with a scene for every phase: "the rockets at night, else the
  plough". Never wait inside `play()` for a phase to begin or end, and never
  make a sequence depend on a phase having come earlier that day.
- A whole part that only makes sense in some phases takes `phases` in
  `parts`; the core then does not start it in another phase, ends its window
  when the phase ends, and starts it within seconds of the phase beginning
  (see dev/DEVELOPER.md, "Schedule").
- Tests: `tests/unit/phases.test.mjs` and `tests/browser/phases.test.mjs`
  run every show through simulated days (all night; only morning and
  afternoon; night, dawn, dusk, night; dawn, morning, afternoon, dusk) and
  check that each date of every part plays something at every step.

## The toolkit

Everything a season needs is in scope in its file. The Promises resolve
`false` once the window has ended or the pass was halted: when you get
`false`, return.

Most of it is in the core. The helpers only some shows use are in helper
families (`src/helpers/`), each its own file: **route** (`groupPass`,
`legDir`, `onLeg`, `trailSpot`, `stretchLeg`, `cardLeg`, `edgeLeg`,
`legOnCard`, `routeVia`, `routeStops`, `walkRoute`, `walkOff`, `legHop`, `routeToCard`, `routeStepIn`, `routeStepOut`), **fireflies** (`firefly`,
`lampGlow`, `fireflySwarm`, `fireflySwarmOut` and the rest of "Fireflies"),
**tiles** (`tilesHtml`, `setTiles`, `setTile`, `cycleTiles`, `edgeStrip`), **wind**
(`WIND_SWAY`, `sway`), **spots** (`cardSpots`, `spotFrame`),
**trail** (`followTrail`, `trailPose`), **embers** (`EMBER`, `LIT`, `EMBER_LEAN`,
`emberLit`, `emberFrame`, `emberSteps`, `emberHeight`, `emberFire`, `emberSet`, `emberSmoke`), **doors** (`DOOR_PAL`, `houseFront`, `doorStop`, `lineAt`,
`throughDoor`, `doorWaves`), **sea** (`seaOn`, `cruise`), **church** (`churchRows`, `plainCross`,
`roofSnow`), **tree** (`treeArt`, `treeOn`, `treeDress`,
`giftArt`, `giftsUnder`, `wrapsOn`: "Trees and gifts") and **sleigh**
(`bringerPass`, `bringerStops`, `sleighArt`, `sleighPass`, `sleighAway`: "Gift-bringers and
the sleigh"), **midnight** (`midnightBeat`, `clockOn`, `clockHands`,
`clockStrike`, `confettiOn`, `confettiSweep`, `confettiBlow`, `confettiFall`,
`popperBurst`: "Midnight"), **fireworks** (`fwVolley`, `fwRocket`,
`fwBurst`, `fwGlow`, `fwSky`, `fwRects`, `fwApart`: "Fireworks") and **eggs**
(`eggArt`, `eggSpots`, `eggsOn`, `eggSet`, `eggHunt`, `eggSense`,
`basketArt`, `basketOn`, `basketFill`, `hareArt`, `harePass`: "Eggs and
the hare"), **props** (`propLive`, `propSet`, `propLeg`, `propDrop`:
"Props") and **diary** (`diaryOf`, `diaryMark`: "What the date has
seen"). You use them the same way: the build sees the names and your
show file names the family. Call a helper inside your `play` (or a function
it calls), never at your file's top level: there the build's facts sandbox
has only stand-ins for helper names.

### Pixel art

```js
const MY_PAL = { ...PAL, p: "#c77dff" };            // extra colours on top of PAL
const HERO = [ /* frame 0 */ ["..pp..", ".pppp.", …], /* frame 1 */ […] ];  // rows of characters
const HERO_JUMP = fr(HERO[0], { 5: ".p..p." });     // a frame from another, rows replaced
const ART = { hero: { frames: HERO, pal: MY_PAL }, star: { frames: [STAR], scale: 1, ring: false } };
const sprites = lazyArt(ART);                       // sprites().hero → { url, w, h, n } (painted once)
```

- `.` is clear. PAL: `r` red, `d` dark red, `w` off-white, `s` skin, `k`
  dark, `y` yellow, `b` brown, `l` light brown, `a` dark brown, `u` blue,
  `v` light blue, `g` pale blue, `n` white, `e` green; `o` is the outline
  colour `paint()` adds around the sprite (`ring: false` for overlays drawn
  on another sprite's outlined grid).
- **Sizes.** Scale 2 (each art pixel = 2 screen px). A character is about
  12–18 art px wide and 14–24 tall (Santa 14 × 17 → 32 × 38 px; the snowman
  17 × 22). Flybys up to ~50 × 16 art px (the sleigh with reindeer is
  48 × 13). Small things 5–9 px (a gift is 7 × 7). Every frame of a sprite
  has the same size; frames sit side by side in one image.
- For `cardPass`, a character's frames are: a walk cycle (frames 0…3), a jump
  frame (4) and a slip frame (5); other layouts with `frames: { walk, jump, slip }`.
- `UMBRELLA` (17 × 17, shaft in column 8) is shared: `LOOKS.dress` puts it in
  any character's hand.
- Shared pictures of things (rows; colours from your palette, so name them
  in it): `basilPot(more)` the June saints' basil pot, 9 × 14, three frames
  (0 bare, 1 with its folded paper flag on a stick, 2 the flag and the dome
  stroked flat; `B` basil, `m` its dapple, `T` clay, `t` its shade, `f` the
  paper, `H` the verse, `a` the stick; `more(P, H)` adds pixels to the
  flagged frames: Santo António's paper carnation), and `CLAY_JUG`, a clay
  jug 6 × 8 (`T`, `t`, `f` the glaze's light). Draw them, never a copy.

Building frames (pure, rows in and rows out; they also run at the top level
of a season file, where the build reads its art):

| Helper | Does |
| --- | --- |
| `blank(w, h)` | `h` rows of `w` clear pixels |
| `stamp(dst, src, dx, dy)` | `src` drawn on `dst` at (dx, dy); `.` in `src` is clear, what falls outside is cut |
| `dots(rows, [[x, y, ch], …], ox, oy)` | single pixels on `rows` (at an offset); outside the grid ignored |
| `mirror(rows)`, `padTo(rows, w)` | flipped left to right; every row padded with `.` to `w` |
| `tint(frames, map, keep)` | the same figure in other clothes: every capital letter becomes `map[letter]`, or `.` (left out) where the map names none; `keep`: a string of small letters recoloured too but kept where the map names none (`"s"`: a skin the map may change), or `true`: a capital the map does not name stays. Draw a cast once with capitals for what changes (`H` hair, `J` jacket, …) and `tint` it per figure: `const people = (who) => tint(ADULT, PEOPLE[who])` |
| `snowdrops(stem)` | the snowdrops of a flower bed on a card, in your palette (`stem`: the letter of stems and leaves; `e` the dark leaf, `n` the petals): `{ SHOOT, LEAF, BUD, DROP }`, cells 6 × 12 with their foot on the bottom row; `cell(rows)` another flower as a cell (a crocus); `pair(a, b)` a cluster 11 × 12, `b` 5 px right of `a`; `snowy(cluster)` the cluster with a mound of snow round the stems. Dragobete and Mărțișor draw theirs from it |
| `grid(w, h)`, `px(g, x, y, ch)`, `hl(g, x0, x1, y, ch)`, `out(g)` | drawing on a grid changed in place (for a figure built up part by part): `w × h` clear cells; one pixel; a row from `x0` to `x1`; what falls outside is ignored; `out` gives the rows |
| `pen(g)` | the three pens of grid `g`: `const [P, H, V] = pen(g)`, `P(x, y, ch)` one pixel, `H(x0, x1, y, ch)` a row, `V(x, y0, y1, ch)` a column |
| `line(g, x0, y0, x1, y1, ch)` | a straight line of pixels on grid `g`, both ends included (a stick, a pole, a rope) |
| `eyesOf(f, one)` | a face's eyes on a frame: the lowest row holding `sksks` (skin, eye, skin, eye, skin) → `[y, first eye x, last eye x]`; `one`: a row holding `sks` (a face in profile) counts too, `[y, x, x]`; none: `null` |
| `shadesAt(skip, one)` | `shadesOn`'s `at` for faces `eyesOf` finds: the dark line one pixel past each outer eye, none on the frames in `skip` (a bow, the face hidden): `shadesOn(KID, shadesAt([11]))` |
| `pinOn(frames, coat, mark, o)` | a small mark pinned on a figure's coat (a buttonhole flower, a badge): per frame an overlay on its outlined grid (paint it with `ring: false`), the rows of `mark` `o.down` (2) rows under the collar (the first row `o.row(r)` says, default the first holding the colour `coat`), its right edge one pixel inside the coat's front (right) edge (`o.out`: that many further out); no coat on a frame: none |
| `shadesOn(frames, at)` | dark glasses (the hot look) on a character: per frame an overlay on its outlined grid (paint it with `ring: false`), a dark line on row `y` from `x0` to `x1` of the frame, `at(f, i)` → `[y, x0, x1]` (find the eyes in the frame), or `null`: none on that frame |
| `snowTop(frames, o)` | snow resting on a character: per frame an overlay on its outlined grid (one pixel more each side; paint it with `ring: false`), white on the top pixel of every column whose top is in rows 0…`o.maxRow` (3). `thick: 2` whitens the outline pixel above it too; `rel: true` counts `maxRow` from the figure's own top row; `skip: "b"` leaves columns bare whose top pixel is that colour (a stick); `on: "f"` instead puts snow on the top two rows drawn in those colours (a hat) |

### The run (`ShowRun`)

| Call | Does |
| --- | --- |
| `run.actor(sprite, name)` | a sprite element on the show overlay (fixed, above cards and decorations, taps pass through) with layers `.sq` (squash), `.fl` (mirror), `.fr` (frame window); `data-sf-actor=name` |
| `run.wear(el, sprite, x?, y?, name?)` | pins another sprite: without x/y a strip on the same frame grid that steps with the body; with x/y a fixed picture |
| `run.glow(parent, size, x, y)` | a warm pulsing lantern glow |
| `run.move(el, keyframes, ms, easing)` | animate transform/opacity; `false` if cancelled |
| `run.fx(el, keyframes, opts)` | a one-off effect nobody waits for |
| `run.loop(img, frameWidth, ms, n, from = 0)` | an n-frame cycle, starting at frame `from` |
| `run.sleep(ms)`, `run.later(ms, fn)` | wait; schedule (never `setTimeout`) |
| `run.beats(fn, 1500, fn, …)` | steps in order: numbers sleep, functions are awaited; stops on `false` |
| `run.settle(maxMs)`, `run.calm()` | may a card-tied pass start now (no scroll for 280 ms, no dialog)? |
| `run.decorate(spec)` | a decoration on the cards for this window (below) |
| `run.ctx()`, `run.left()` | the context now; ms left in the window |
| `run.atEnd(fn)` | something to do when the window ends normally (`fn()` may return a Promise, which the end waits for, with the decorations' leave and a firefly swarm's fade): a figure fixed to the screen climbing down. A hidden tab or the card leaving the page ends at once |
| `skyFlash()` | (core/10-sky.js) when the sky's next lightning flash comes: `{ in, period }` in ms, or `null` when the sky has no flash now (not a storm, reduced motion). Read only: it makes no flash and stores nothing; time a beat to the sky's own flash with it (Sf. Ilie's whip), never draw a flash of your own |
| `run.due()` | is this window's show still due on the effective date (always, when forced)? Only a move of the date can make it false, not the weather or the `seasons:` switches |
| `run.gifts` | things that landed on cards (faded for good on scroll) |
| `run.stage` | the overlay element (particles, your own elements) |

Remove each sequence's own elements when they are done (the toolkit
functions do); `run.kill()` cancels every animation and timer made through
`run`, removes its listeners, its decorations and the overlay when the window
ends or the tab is hidden.

### A character on the cards: `cardPass(run, o)`

```js
const look = LOOKS.of(ctx);
const side = await cardPass(run, {
  sprite: S.hero, name: "hero", side: 1, look,          // enter from the left; looks: hurry, slip
  dress: (el) => LOOKS.dress(run, el, look, { umbrella: [8, -12], strips: { snow: S.heroSnow }, glow: 100 }),
  // frames: { walk: 4, jump: 4, slip: 5 }, speed: 70, cycle: 480, footprints: true, puffs: true, pickUp: false
});
```

It drops onto one of the top platforms on that side (from just under the
weather strip, fading in), walks 3–4 legs along card tops (jumping between
cards, its jumps kept under the strip), then jumps off the screen. A scroll, resize or
dialog ends it at once with a hop-out; without two usable cards it strolls
along the bottom edge of the screen instead. It leaves footprints in snow
caps and a snow puff on landing; with `pickUp` it picks up `run.gifts` it
walks over. Start it after `await run.settle(1500)`. Resolves to the
direction it left in (alternate `side` per pass).

A card-tied pass of your own goes on `castPass` (below), with `o.legs` for a
route of your own (one leg on one card, a leg per stop): it owns
`run.halted` / `run.tied`, stops every move where it is on a halt and hops
every actor out (`hopOut(el)`: a hop up while fading out, from the opacity
the actor has now, so one not shown yet stays hidden and one still fading
in on its drop-in fades out from where it is), and removes them.

### Several characters at once: `castPass(run, o, script)`

```js
const ok = await castPass(run, { side, pad: 26 }, async (C, legs, cards) => {
  const a = C.actor(S.pig, "pig", { speed: 150, cycle: 260 }), b = C.actor(S.farmer, "farmer");
  if (!legs) return C.stroll(a, side, 6000);          // no cards: along the bottom edge
  if (!(await C.drop(a, legs[0], legs[0].x0, side))) return;
  await Promise.all([C.walk(a, legs[0], legs[0].x1), C.wait(800).then((go) => go && C.drop(b, legs[0], legs[0].x0, side))]);
  …
});
```

The route from `o.side` over the platforms (`o.cards`, `o.pad` px in from
the card ends, 26), or `o.legs` as given; `legs` is `null` without two
usable cards, and the actors are then fixed to the screen. A scroll,
resize or dialog ends it at once: every move stops where it is and every
actor hops out (`hopOut`); the actors are removed when it ends. Resolves
`true` if it played to the end. The other options set the defaults of
`cast(run, tied, o)`, the stage manager `C` it hands to the script:
`speed` (px/s, 70), `cycle` (ms per walk cycle, 480), `jump` (the jump
frame, 4), `stand` (a frame to stand in after a walk or landing), `jumpMax`
(ms, 1400). Every call of `C` resolves `false` once the scene is halted or
the window has ended: then return. On a halt every animation of an
actor's own element stops where it is (also a path you gave it with
`run.fx`), `o.halt(C)` runs (pose them for the hop-out, remove what is in
the air), then each one hops out.

| Call | Does |
| --- | --- |
| `C.actor(sp, name, { speed, cycle, n, jumpK, who, dress(el, a) })` | an actor `a` = `{ el, sp, w, h, x, y, d, … }` (`y` its feet), card-tied or fixed like the scene |
| `C.pose(a, frame, dir)`, `C.cycle(a, from, n, ms, dir)` | `-1` the walk cycle, a frame, or a loop over `n` frames from `from` |
| `C.place(a, x, y, d)`, `C.swap(a, sp)` | put it there now; another sheet of the same size for its body |
| `C.wear(a, sp, name)` | pin one more strip on the body mid-scene (an overlay on its frame grid, `data-look=name`: a soot smudge when the dab lands); it shows the body's frame now and steps with it from the next pose; → the img |
| `a.carry`, `a.still` | how an actor walks laden (the walk cycle of `C.pose(a, -1)` and `C.walk`): `a.carry` a frame, two frames from it at half the cycle (an armful); `a.still` a frame held (an apron held up); unset, the walk cycle |
| `C.drop(a, g, x, d)` | drop in onto leg `g` at `x` (from under the strip, fading in) |
| `C.walk(a, g, x1)`, `C.jump(a, x1, y1, lift, frame, ms)`, `C.land(a, g)` | walk (footprints in caps), jump on an arc, the squash and puff of a landing |
| `C.exit(a, d)`, `C.stroll(a, d, ms)` | jump off the screen; walk along the bottom edge (no cards) |
| `C.lob(a, x1, y1, lift, { up, down, at, top })` | a thing thrown up and caught (a pancake, a mace): from where `a` is, `lift` px up to the top (`at` its x; halfway) in `up` ms easing out, `top()` there (a pose, a pause, a step; `false` stops), down to (x1, y1) in `down` ms (`up`) easing in; a spin or a fade is yours |
| `C.toss(sp, f, from, to, lift, ms, { mid, wait, f0, spin, keep, attrs })` | a little picture thrown on the stage (a coin, a chestnut, a gift): frame `f` of `sp` from `from` to `to` (`{ x, y }`: its bottom centre; `mid`: its centre) on `arcFrames`, `lift` px up, in `ms` (700); `wait` ms shown at `from` first (frame `f0`), `spin` degrees turned in flight. Removed when it lands (`keep`: left there, and it resolves to the element: remove it yourself) and at once on a halt; `false` once halted |
| `C.hold([[a, frame, dir], …], ms, every)` | hold poses for `ms`: a frame, or `[f, g, …]` stepped every `every` ms (420); `dir` the facing (its own) |
| `C.move(el, kf, ms, easing, delay)`, `C.wait(ms)` | any animation of the scene; a pause a halt cuts short |

A long script stops at the first step that resolves `false` by throwing
the core's `STOP` value: `await $(C.walk(a, g, x))` (`$(p)` → `true`, or
throws `STOP`). A `STOP` that reaches `castPass` ends the scene quietly;
`safe(f)` runs `f()` (or awaits a promise) and turns `STOP` into `false`
(a stop's action, a beat run beside the script); any other error goes on.
Catch it yourself only for a clean-up: `catch (e) { if (e !== STOP) throw e; }`.

### A group on a route: `groupPass(C, legs, list, o)`

(Helper family `route`.)

Inside a `castPass` script: a leader and its followers walk the route,
stop where it has a stop, hold there until the stop's beat is over, and go
on. `list` is `[{ a, … }]` (each `a` from `C.actor`; the rest is yours), and
`list[0]` leads. Each member drops in at the first leg's start, walks every
leg, jumps to the next card and off the screen; `legs` null (no cards):
along the bottom edge (`edgeLeg(o.side, o.edge)`), placed rather than
dropped, fixed to the screen, gone off the far side. A scroll ends a stop
like any `C.wait`; every halt hops them out (`castPass`). Sets `m.moving`
(false while stopped). → `true` if all walked to the end.

```js
await castPass(run, { side, legs, speed, cycle }, async (C) => {
  const M = kinds.map((kind, i) => ({ kind, i, a: C.actor(S[kind], kind) }));
  const stops = legs ? [{ leg: 1, x: 300, action: (m, s) => bow(C, M) }] : [{ leg: 0, x: innerWidth / 2, action: wave }];
  return groupPass(C, legs, M, { side, gap: 26, stops, stand: 1, slip: look.slip && { leg: 0, frame: 5 } });
});
```

| Option | Does |
| --- | --- |
| `stops` | `[{ leg, x, action(m, s), who(m, i), ends, end, cue, spots }]`, in any order (`routeStops` puts them in route order). `ends`: the leg ends at the stop (the group leaves from there); `end`: the walk ends there (`true`, or `end(m, s)` per member, its result the member's); `cue`: the leader walks through it and the action starts as it walks on (the others pass it); `who`: only these members stop; `spots`: each member's `{ leg, x }` (or `{ leg, path: [{ x }, …] }`) given |
| `formation` | `"trail"` (default): member i stands `i × gap` px behind the stop along the route, onto the legs before it (`trailSpot`); `"line"`: on the stop's leg, never before its start. `o.spot(s, m, i)` for a shape of your own |
| `beat` | `"all"` (default for a trail): the leader waits for all the stop admits (at most `o.wait` ms, 12000), `o.ready(s)` (default: everyone in `stand`), then plays the action once and they go on; `"lead"` (default for a line): the leader plays at once, the others wait at their places until it is done (at most `o.wait` ms, or until the leader has left); `"each"`: every member plays the action itself at its own place, also at a stop whose `who` leaves the leader out |
| `gap`, `lag` | px between members (26); ms between their starts: a number per member (default `gap` at the leader's speed) or `lag(i, m)` |
| `stand`, `arrive(m, s, L)`, `via(m, w)` | the frame (or `stand(m)`) on arriving; or your own arrival; before each point of a path |
| `act(s, m)`, `end(s, m)` | call the stops' actions and ends your way (default `s.action(m, s)`, `s.end(m, s)`) |
| `land(m, L)`, `legStart(m, g, L)`, `legEnd(m, g, L)` | after each landing; when a member starts leg `g`; at its end, before the jump (a promise: `false` stops the member) |
| `slip` | the one slip on ice of the pass: `{ leg, who(m, g), min, at, by, ms, rest, frame, wobble, fx(m, d) }`: on its first walk on leg `leg` (any leg when left out) at least `min` px long, a member `who` allows walks `at` of the way (0.35), poses `frame`, slides `by` px (34) in `ms` (650) with a wobble (`wobble: false`: none), `fx` for more, rests `rest` ms (200) |
| `lift` | the height of each jump between legs: `lift` (30) + 0.15 × the gap |
| `side`, `edge`, `maxMs` | the bottom edge's side and how far past the screen it starts (24 px); a walk along it never takes longer than `maxMs` (16000 ms) |

Route helpers (pure; a leg is `{ c, x0, x1, y }`):

| Helper | Does |
| --- | --- |
| `legDir(L)`, `onLeg(L, x)` | the way the leg is walked (1 or -1); `x` kept on the leg |
| `trailSpot(legs, k, x, back)` | `back` px behind `x` on leg `k` along the route, onto the legs before it when the leg is too short, never before the first leg's start → `{ leg, x }` |
| `stretchLeg(L, back, ahead, pad)` | the leg made long enough to reach from `back` to `ahead`, only ever longer, `pad` px (26) inside its card |
| `cardLeg(c, side, pad)`, `edgeLeg(side, pad)` | one leg across card `c` from `side`; the bottom edge of the screen from `pad` px past one side to `pad` px past the other |
| `routeStops(legs, stops)` | the stops in route order, none off the route, none on a leg after the stop that ends it |
| `legOnCard(legs, el)` | the index of the leg on card element `el` (-1: none, or no legs) |
| `legHop(C, a, L, frame)` | (not pure) actor `a` jumps to the start of leg `L` (`lift` 30 + 0.15 × the gap, as `groupPass` jumps; `frame` the jump frame) and lands (`C.land`); → `false` once halted |
| `walkRoute(C, legs, m, k, x, o)` | (not pure) one member `m` (`{ a, g }`) on along the route on its own, outside a `groupPass`: from leg `m.g` (none: dropped in at the first leg's start, facing its way) to the end of each leg and `legHop` the next, to `x` (kept on the leg) on leg `k` (already past `k`: to `x` on its own leg). `m.g` follows it; `m.moving` is true while it walks a leg. `o`: `speed`; `walk(m, L, x)` (a step of your own: a carry pose, a prop); `leg(m, L, g, end)` before each leg's walk (things to do on the way; `false` stops); `slip(m, g)` asked before a walk of more than 90 px (`true`: the slip: 40 px on, frame 5, a 30 px slide in 650 ms, a 200 ms rest; keep your own "once"); `frame` (the jump's, or `(m) → frame`). → `true`, `false` once halted |
| `walkOff(C, legs, m, o)` | (not pure) on to the end of the last leg (`walkRoute`, `o` as there), then `C.exit` the way it goes |
| `routeVia(run, o)` | a route through given cards (not pure: it reads the platforms): over `DECOR.forPass` with `o.room` px above each (or `o.cards`), from `o.side`, `o.pad` px in (26), at most `o.max` legs (never under 2); `o.start` the first card's element or a test `(c) → bool`; with `o.want` (a Set of card elements) the route with the most legs on them, or `o.score(legs)` yours: the best of `o.tries` routes (8; `o.start`, else `o.want`, for the first `o.startTries`, 5), stopping at `o.enough` (all of `o.want`). → legs, or `null` without two cards |
| `routeToCard(run, el, side, o)` | (route; not pure) a visit to something on card element `el`: a `routeVia` from `side` to that card, up to 3 legs ending on it (`o.whole`: 4, and the legs after it kept), over cards with `o.room` px above them (56), from `o.cards` (the platforms); when no route reaches it, one leg along the card 12 px in. → `{ legs, k (the leg on the card), card }`, or `null` when `el` is not one of the cards |
| `routeStepIn(X, a, x, d, ms, y, f)` | (route) a visit's figure fades in where it stands (someone at home, or out of the fog): placed at `x` on leg `X.L` (or at `y`) facing `d`, in frame `f` (6), over `ms` (800). `X`: `{ C, L }`. → `true`; halted, it throws `STOP` (as `$` does) |
| `routeStepOut(X, a, dir, step)` | (route) a visit's figure leaves: `step` px (26) along `X.L` towards `dir`, then a hop down, faded out over 520 ms. → `false` once halted |
| `arcFrames(from, to, lift, at, n)` | the keyframes of a low arc from `from` to `to` (`{ x, y }`), `lift` px above the line at its middle, in `n` steps (8); `at(x, y)` → one keyframe (`C.at` bound to an actor, or a transform of your own for a thing on `run.stage`) |

### Following an actor

For things that happen where a character is while it walks (breath, a
flower pinned where it stops, a prop that sparkles):

| Helper | Does |
| --- | --- |
| `actorAt(el)` | where an actor is now, read from its running transform (no layout read): `{ x, y, left, top, w, h, d }` (`x` its centre, `y` its feet, `d` 1 facing right, -1 mirrored); `null` when it is not on the stage |
| `onActor(a, [x, y])` | the viewport point of (x, y) in the actor's unmirrored box (its top left 0, 0), mirrored with it: where a hand or a mouth is; `a` an actor of `C.actor` or an `actorAt` position |
| `shown(el)` | on the page and shown now (opacity 0.5 or more): read it in a timer before putting something out from an actor |
| `actorNamed(run, name)` | the newest actor of that name (the one a `cardPass` just made: call it right after starting the pass) |
| `follow(run, el, tick, every = 100)` | `tick(actorAt(el), el)` every `every` ms while `el` is on the stage and the window lives; it stops when the pass is halted (hopping out; an actor fixed to the screen goes on); resolves when it stops |
| `breath(run, x, y, o)` | one breath in the cold: a small white puff at viewport px (`o`: `puff`'s options, e.g. `parent: d.g` for a decoration) |
| `breather(run, mouths, o)` | a `follow` tick that breathes now and then (every `o.every` ms, 1100, plus up to 600) from the actor's mouth: `[dx, dy]` px from its centre towards the way it faces and from its top; several mouths take turns; only while the actor is shown (opacity 0.5 or more); `o.fx` puts out something else (`sweat`) |
| `trailPose(run, f, m)` | (helper family `trail`) the usual `o.pose` for `followTrail`: the walk loop while the follower moves along, frame `f.jump` (4) while it rises or drops (a hop on or off a card), frame `f.stand` (6) when it stops. Give each follower `cycle` (its walk's ms): `followTrail(run, lead, [{ el, lag, cycle }], { pose: (f, m) => trailPose(run, f, m) })` |
| `followTrail(run, lead, list, o)` | (helper family `trail`) followers that walk exactly where a leader walked, each `lag` ms later (`list`: `[{ el, lag }]`, actors made with `run.actor` right after starting the leader's pass). Each replays the leader's position, facing and opacity at that point, so it comes in faded where the leader did (just above its first row) and is never more opaque than the leader was there. They are card-tied (or fixed) as the leader is, and the run stays card-tied (`run.holds`) from the start until the last one is done, after the leader has left too: a scroll fades them out. `o.pose(f, m)` on each new point (`m`: `{ x, y, d, op, dx, dy, first }`, `dx`/`dy` since its last point: set its frames here), `o.tick(f, pos)` about every 100 ms. → `true` once they walked the whole trail, `false` when halted, the window ended or there is no leader (`lead` null); they are removed either way |

```js
const p = cardPass(run, { sprite: S.kid, name: "kid", side, look });
if (ctx.band === "freezing") follow(run, actorNamed(run, "kid"), breather(run, [8, 12]));
await p;
```

A leader with followers (await both, so the pass ends when the last one is off the cards):

```js
const p = cardPass(run, { sprite: S.dochia, name: "dochia", side, look });
const sheep = [700, 1300].map((lag) => ({ el: run.actor(S.sheep, "sheep"), lag }));
await Promise.all([p, followTrail(run, actorNamed(run, "dochia"), sheep, { pose: (f, m) => walkOrStand(f, m) })]);
```

### Fixed to the screen: `flyby(run, o)`

```js
await flyby(run, {
  sprite: S.balloon, name: "balloon", dir: -1,            // right to left; the sprite faces right
  path: (t) => ({ u: 1 - t, yv: 30 - 10 * t }),          // t 0…1 → u (0 off the left … 1 off the right), yv in vh; default: a gentle arc
  ms: 3000, frames: 2, frameMs: 300,                      // an animation cycle while flying (frameFrom: its first frame, 0)
  glow: { size: 80, x: 18 }, trail: { colour: "#ffe6a0" },
  drop: { sprites: [S.flower], name: "flower" },          // dropOnCards while it flies (only when calm)
  // high: true,                                          // fly the path as given (see "The keep-clear zone")
});
```

The path is lowered, if needed, to pass under the weather strip (the
keep-clear zone below); write it for the sky you want and let the toolkit
keep it clear of the strip.

A scroll does not stop a flyby: `run.halt()` cancels only the latest move of
something not fixed to the screen (`run.cur`), so a card-tied scene running
at the same time ends while the flight goes on to the end.

### Things that land on cards: `dropOnCards(run, o)`

Usually through `flyby`'s `drop`. 1–3 things (`n`) fall from the flyer onto
card tops below its path, bounce, sit for 8 s and fade; on scroll they fade
for good. Without cards they fall off the screen.

### Decorations on the cards: `run.decorate(spec)`

For things that stay put on cards: garlands, lanterns, a snowman, sprouts.
`DECOR` owns the measurement, the scroll / resize / dialog rules and the
cleanup; you only draw. Several decorations coexist (also with the snow caps).

```js
const sp = sprites().lantern;
const d = run.decorate({
  id: "lanterns",                 // data-sf-decor (the self-test descriptor's decor.id)
  zone: "top-right",              // top | bottom (strips along that edge) | top-left | centre-top | top-right
  w: sp.w, h: sp.h, inset: 10, sink: 2,   // box size; px in from the sides; px into the card
  // at: 0.3,                     // centre-top only: fraction along the top edge
  pick: (cards, d) => cards.slice(0, 3),   // which cards (keep the choice by card.el: it is called on every redraw)
  draw: (box) => { box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}">`; },
  grow: (box) => box.el.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 600 }),  // first draw only
  leave: (group) => …Promise,     // the exit when the window ends (default: fade)
  keep: () => run.ctx().phase === "night",   // optional: retired (leave) as soon as false
  data: { stage: 0 },             // your state; box.data; DECOR.redraw(d) after changing it
});
```

`box` = `{ el, card, x, y, w, h, i, first, ctx, data }`. Boxes are redrawn
(without `grow`) after every scroll or resize, so keep everything you need in
`data`. Decorations end with the window (`leave`, then removed); they do not
persist through the pause (only the weather's snow caps do). They also leave
(`leave`) as soon as the date moves (solar midnight, a new preview date) to one
where the window's show is no longer due (`run.due()`), and `run.decorate()`
then adds none (it returns a dead decoration); a forced window
(`seasonal_preview`, `playSeasonal(id)`) keeps them. A change of weather or of
the `seasons:` switches does not retire them: the sequence in progress
finishes, then the window ends and they leave (a decoration's own `keep` can
retire it sooner: the snowman melts as soon as the snow stops). A decoration
already leaving when the window ends finishes its `leave` first. Every picture in the
decoration layer is drawn pixelated, nested ones too (frame windows inside a
box): draw at whole pixels (the toolkit's `frameHtml` rounds).

| Helper | Does |
| --- | --- |
| `setDecor(d, k, v)` | `d.data[k] = v` and `DECOR.redraw(d)`, only when it changes; nothing once `d` is gone |
| `fadeFrame(run, d, v, ms = 2000, k = "f")` | `d.data[k]` to `v` by a cross-fade, never a cut: the boxes as they are fade out over the boxes drawn anew (`data[k]` is `v` from the start, so a redraw meanwhile shows it); at once while the decorations are not shown; a call while a fade runs waits for it. → Promise (`false` once the decoration or the run went in it). A fire of embers has `emberSet` |
| `onCardEl(el)` | a `pick` for one card: `pick: onCardEl(card.el)` |
| `fadeIn(box, ms = 900)`, `fadeOut(group, ms = 2000)` | a `grow` (the box fades in, easing out) and a `leave` (the group fades out; its promise): `grow: fadeIn, leave: fadeOut`, or `grow: (b) => fadeIn(b, 1500)` |
| `settleIn(run, box, o)` | a `grow` that sets the thing down in place from its foot: it swells up from a smaller self at its bottom centre (`SETTLE_IN`), squats a little (lower, never wider: a box slid flush against the text beside it never covers it, #114, #124) and stands, never reaching above its box (a drop from above, `translateY(-n px)`, reaches over the card above, or over the keep-clear line on a box lowered onto a stand-in card). `o`: `el` (one part of the box instead of the whole box, settling from its own foot: a figure among others, a spot's picture: `grow: (b) => b.el.querySelectorAll(".kid").forEach((el, i) => settleIn(run, b, { el, delay: i * 350 }))`), `hang` (a thing hanging from its top, a coat on a line, a shelter under a card: it unfolds from its top centre instead), `ms` (500), `delay`, `easing` (`"ease-out"`); the settling thing's own transform origin comes back once it stands: `grow: (b) => settleIn(run, b, { delay: b.i * 160 })`. Every grow of the shows and helpers that dropped a thing in from above its box uses it. → the Animation |

**The place you ask for is a wish the core may move** (#81, `DECISIONS.md`,
"A tall decoration stands where the card above is empty"). A zone decoration
with a width slides along its card to where the band above the card is
emptiest (text, icons and controls of the card above count fully, pictures
lightly), so it covers no text where its card has room for it. Place a scene
around a decoration from where the decoration ends up (`zoneBox(spec, card)`
gives its box, or the box's own `x`), never from the card's left edge and a
fraction. Give `slide: false` for a thing tied to its place (a sunrise at the
card's edge). A decoration that turns or swings past its box declares how far
it then reaches: `reach: px` above the box, or `{ t, l, r }`, which the
toolkit's `turnReach(w, h, degs, { origin, dy })` works out for a picture
turned through the given angles (Armindeni's pole while it is raised). The
reach is measured for the keep-clear zone and for the empty spot alike.
So does one drawn wider than its box for a moment (a nudge, a pop, a settle
or a melt that scales it from its foot): the slide can put a box flush
against text, so 1 px past it already covers that text (#114).
Decorations on one card keep off each other: each slides off what the ones
drawn before it hold there (in the order they were added). A decoration that
belongs beside another (gifts under a tree) gives `follow: <that decoration>`:
on the leader's card it does not slide on its own but keeps the place the two
asked for to each other beside the leader's box, or takes the leader's other
side when that fits better. The leader slides for both: it looks for a place
where neither covers what is drawn above the card (a follower that would
leave the card that way is left out of the search); when there is none, it
slides alone. Add the follower in the
same step as its leader (no `await` between the two), and the leader may
still move for it before either is seen; added later, it takes the leader
where it stands, and a redraw of the leader (a new frame or stage) keeps it
there. A follower's `pick` must be a plain filter of the cards it is given
(the core asks it about one card at a time). The pictures of `cardSpots` slide the same way on
every draw (their `frac` is the wish), so a show places nothing along a strip
itself to dodge the card above; read where a picture ended up from its spot
(`cx`, `x0`).

### Props

Helper family `props`: a show's own decorations kept by name for the
window (`run.xx.table = run.decorate(…)`, made once, set to other frames as
the story goes), and what a figure carries.

| Helper | Does |
| --- | --- |
| `propLive(d, leaving)` | `d` while it stands (made and not retired), else `null`; `leaving`: one with your own `d.leaving` mark counts as gone |
| `propSet(run, d, f, dip)` | frame `f` (or an object of data fields, `{ open: 2, lit: 1 }`, set at once) and a redraw, with a 300 ms dip of its opacity so the change reads; `dip: false` for none (something counted down many times a minute). Nothing when `d` is gone or shows it already |
| `propLeg(run, d, h)` | a leg along the card `d` stands on (26 px in), when it has `h` px of room over it; else along the widest card with that room, 120 px wide at least. → `{ leg, box (d's box there, or null) }` or `null` |
| `propDrop(a, look)` | actor `a` puts down what it carries: the picture pinned with `run.wear(…, look)` (`look` "prop" by default) is taken off |

### What the date has seen

Helper family `diary`. A show whose day is a story told in several windows
(the eggs hidden at dawn, found from the morning) keeps what the date has
seen on the card, so the next window carries on from there:

```js
const D = diaryOf(run, "myDate", { spots: null }); // { day, st: {}, spots: null }, today's
const p = plan(ctx, D.st);                        // the plan reads the marks
diaryMark(D, "hidden");                           // the moment it happens: D.st.hidden = true
```

| Helper | Does |
| --- | --- |
| `diaryOf(run, key, init)` | the show's record for today, kept on the card under `key` (your own, e.g. `"osDate"`) from one window to the next and started afresh on another day: `{ day, st: {}, ...init }` (`init` may give `st`, the first marks, and fields of your own) |
| `diaryMark(D, mark, v)` | `D.st[mark] = v` (`true`), as a new `st` (a plan handed the old marks keeps them) |

### The keep-clear zone

The **zone** is the weather strip's rectangle (measured from the real strip
where it is on screen now, so it follows its height on desktop and phone)
plus everything above it (the top bar), across the whole width of the
screen. `keepClear(owner)` (core/40-cards.js) measures it; `KEEP.y` is its
line (the strip's bottom + 2 px), updated with every card measurement and
at the start of each window and flyby. When the weather card sits lower on
the dashboard, with more screen above the strip than under it, the shows
play above the strip instead: `KEEP.y` is the top bar's line and
`KEEP.floor` (the strip's top − 2 px; `Infinity` otherwise) the line
nothing card-tied goes below. The core applies both lines; see
docs/DECISIONS.md. Everything a show draws counts: actors with what they
carry, particles, the visible part of glows, decorations. What the core
does with it, for every season:

- **Platforms.** `DECOR.forPass()` (for characters) and
  `DECOR.forDecor()` (for decorations; `DECOR.cards` and what a
  decoration's `pick` is offered are the same) hold only the cards with at
  least `PLATFORM_ROOM` (64) px between their top edge and the line
  (`card.room`) (and above the floor): the first row of cards, right under
  the strip, is not one, so characters and a season's decorations play on
  the second row and below. With fewer than two platforms (one row of cards
  right under the strip), the cards wholly under the line stand in, if
  there are two, for decorations only: `forDecor()` has them (its
  `standIn` is true), and your decorations go on them (a box that would
  reach above the line is lowered to it, onto the card); `forPass()` has
  none, so no character goes there: `cardPass` strolls along the bottom
  edge of the screen, `castPass` gets `null` legs, your own placing finds
  no cards, and gifts fall off the screen. Choose the cards for a
  decoration with `forDecor()`, the cards a character walks or stands on
  with `forPass()`. Else there are none. The strip itself is never a card.
  `cardPass` also leaves out cards without room for the character and what
  it carries.
- **Decorations.** A box that would reach above the line is not drawn
  (the snow caps, weather that hugs every card edge, are exempt).
- **Characters (the safety net).** `run.move` / `run.fx` on an actor that is
  not fixed to the screen (`data-sf-fixed`) keep keyframes of the form
  `translate(Xpx, Ypx)` under the line, allowing for what is pinned above
  its frame (pictures, the visible part of its glows, a turning rig): a jump
  keeps its shape with its rise flattened just enough, a
  drop-in from the top of the screen starts under the strip and fades in on
  the way down, anything else is held at the line. Keyframes in `vw`/`vh`
  or `calc()` are left alone. Your own walks and jumps therefore need no
  change if they go through `run.move` / `run.fx`.
- **Turning rigs.** A rig that swings or turns (a kite on its string) can
  reach higher than its inline position says. Turn it with `run.fx` /
  `run.move` (`rotate()` keyframes on something under the actor) and the
  core declares its reach (`data-sf-reach`, worked out from the inline
  positions and the angles of the sweep), so cards without room for it are
  skipped. A rig turned any other way (`el.animate`, CSS) has no reach, and
  the checks report it; declare it yourself then, `el.dataset.sfReach =
  "<px above the frame>"` (a larger declared reach wins). A turn that lifts
  the actor by no more than a few px (a slip, a shiver of the body) is no
  rig: its reach is not raised.
- **Scenery fixed to the screen** (a sea or a river along the bottom edge,
  what floats on it): mark it `data-sf-fixed`. It is then held only to the
  strip, also when the weather card sits lower on the dashboard and the
  shows play above it. A scene that needs both the cards and such scenery
  (swimmers diving from the cards into the river) cannot cross the strip:
  when `KEEP.floor` is finite (`keepClear(run.owner).floor < Infinity`),
  play it without the cards (Boboteaza's swimmers only swim across).
- **Particles and your own things on the overlay.** `puff()` keeps its
  burst under the line (and above the floor, unless `o.fixed`: from
  something fixed to the screen, its particles are fixed too; `breather`
  sets it for an actor fixed to the screen). Anything else you put on `run.stage` and move with
  `run.fx` / `run.move` in `translate(Xpx, Ypx)` keyframes (notes, bubbles,
  sparks) is held under the line the same way, its top at the line at most;
  a `scale()` over 1 in its keyframes (a flash that grows) is allowed for,
  so it stays clear at its largest (about its centre, or its far edge when
  you set another `transform-origin`).
- **Flybys.** `flyby()` lowers its path as a whole (the shape kept) just
  enough that the sprite, and the visible part of its glow, passes under
  the strip; the default arc and your
  own `path` alike. Above a lower strip, a path that climbs or falls more
  than the band between the top bar and the strip is squashed upright into
  it (`p.squashed`, the scale), so a long rise stays clear of both.
  `high: true` flies the path as given: only for a pass
  that keeps clear of the strip by itself (e.g. above it). Anything you draw
  along the same path yourself (a smoke trail) must use the same lowered
  path: `const p = clearPath(run, path, sprite.h, false, { w: sprite.w })`
  (with the width, the sprite's tilt along the path counts) and pass
  `path: p` to `flyby` as well.

What stays yours:

- Elements you place or move otherwise (a decoration's own children, a
  glow, something moved by `left`/`top` or in `calc()`): keep them under
  `KEEP.y` (e.g. a bubble pops at `Math.max(KEEP.y + h / 2, …)`), and
  above `KEEP.floor`. A glow counts with its visible part: about 35 % of
  its size around its centre.
- Fixed things you animate yourself in `vh` (not through `flyby`): keep them
  clear of the strip, e.g. start from `clearPath()`'s path or a `yv`
  below `KEEP.y`. Mark them `data-sf-fixed` (an element `run.fx` /
  `run.move` animates in `vw`/`vh` is marked for you), so the checks treat
  them as fixed to the screen.

### Drawing pictures: frames, pins, small effects

One way to draw a sprite in a decoration box, on an actor or on the stage.
All of them draw at whole pixels, pixelated.

| Helper | Does |
| --- | --- |
| `frameHtml(sp, f, x, y, o)` | HTML of frame `f` of `sp`: a box at (x, y) (rounded) whose first child is a `sp.w × sp.h` window (clipped; transform origin at its bottom centre) holding the sprite's image. `o`: `cls`, `attrs` (more attributes, e.g. `` `data-k="${i}"` ``), `flip` (the window is mirrored, so the box itself can hop, sway or move and stays mirrored), `foot` (the box turns and scales about its bottom centre), `style` (more CSS on the box) |
| `frameEl(sp, f, x, y, o)` | the same as an element (for something you animate and remove: a falling petal, a star) |
| `setFrame(el, sp, f)` | show frame `f` in a box made by `frameHtml` (its first image) |
| `imgHtml(sp, x, y, o)` | the whole image of `sp` at (x, y) (rounded), absolutely placed; `o`: `cls`, `attrs`, `style` (e.g. a rotation) |
| `wearFrame(el, sp, x, y, look, f)` | a frame window pinned on an actor (it moves and mirrors with it), `data-look="look"`; → the box, for `setFrame` |
| `glowHtml(size, x, y, bg)` | a warm glow centred at (x, y); `bg`: another radial gradient |
| `steadyGlowHtml(size, x, y, o)` | the same glow held still, for candle and fire light, which never pulses: `o`: `opacity` (fixed), `bg` (another gradient), `attrs` (more attributes) |
| `churchRows(w, h, o)` | (helper family `church`) rows of a small village church seen from the side, facing right (`h` at least 20): the bell tower at the west end with its pointed roof and the plain cross on top, the nave, the lower apse. `U` wall, `V` roof, `K` an opening, `L` a lit window, `C` the cross (give them in the palette). `o`: `nave` (the nave wall's height, 6), `bell` (an open belfry), `lit` (the index of the nave window that is lit), `slit` (a slit window lower down a tall tower) |
| `plainCross(g, cx, y, ch)` | (helper family `church`) the plain cross every church carries (docs/DECISIONS.md, "Content rules"), on a `grid` changed in place: a stem of three pixels from (cx, y) down, the bar across the middle one, in `ch` (`C`). A church drawn by hand puts it on top with this |
| `roofSnow(rows, roof, from)` | (helper family `church`) snow on a building's roofs: in every column the top pixel at row `from` (0) or below turns white (`n`) when it is one of the characters in `roof`; `from` under a cross leaves the cross bare |
| `rise(run, parent, sp, x, y, o)` | a small picture that floats up from (x, y) (its bottom centre) and fades: a note, a heart, a Z. `o`: `dx` (drift; random), `up` (30 px), `ms` (1800), `delay`, `cls`, `frame` (the sprite's frame, 0), `op` (its opacity at the fullest, 1), `clear` (held low enough that it never rises into the keep-clear zone: for a picture on the stage). Rising from a decoration's box, it reaches above the box: declare that as the decoration's `reach`, as far as the card has room under the line (Siebenschläfer's Zs over the nest, Dragobete's notes over the birds). In a decoration (its group `d.g`, a box, or anything nested in a box) it never shows over the keep-clear line: it starts with its top under the line and rises no higher, so on a box lowered onto a stand-in card (its top on the line) it rises only as far as the box's top allows, or only fades in and out where it is (#123); a show needs no room check of its own for it |
| `bob(run, a, ys, o, ax)`, `nod(run, a, o)` | a little up-and-down of a cast actor's body (its `.sq` layer) or of an element: `translateY` (`ax` `"X"`: sideways) through `ys` px, e.g. `[0, -3, 0]`; `o` the ms (450) or the animation's options; → the Animation. `nod`: 2 px down and back |
| `cardSpots(run, id, list, o)` | (helper family `spots`) one decoration of little pictures standing on chosen cards: `list` = `[{ el (the card), frac (along its top), frame, flip (mirrored) }]`; `o`: `h`, `sprite(box)`, `sink` (2), `drawn(box, spot)`. Each draw notes on its spot where the picture is (`cx`, `top`, `x0`, `y0`); the picture's box carries `data-spot`, so a `drawn` may add a glow or a lamp before or after it (find the picture by `[data-spot]`, not as the first child) |
| `spotFrame(d, spot, f, flip)` | (helper family `spots`) show frame `f` of one spot of a `cardSpots` decoration (kept for redraws), mirrored or not when `flip` is given; → its box or `null` |
| `tilesHtml(sp, f, w, x, y, o)` | (helper family `tiles`) HTML of a strip `w` px wide and `sp.h` tall at (x, y): frame `f` of `sp` repeated side by side from the left (each tile its own clipped window, pixelated), the last tile cut at the strip's end; `o`: `cls`, `attrs`, `style` |
| `setTiles(el, sp, f)` | (helper family `tiles`) show frame `f` on every tile of a `tilesHtml` strip |
| `setTile(t, sp, f)` | (helper family `tiles`) one tile of a strip (one of `strip.children`) to frame `f`; `f` < 0 hides it; → `true` when it shows now and did not before (fade it in if you like) |
| `cycleTiles(el, sp, from, n, ms)` | (helper family `tiles`) step every tile of a strip through frames `from` … `from + n - 1` together (in step), `ms` a round, for as long as it is on the page; → the Animations (none for `n` < 2) |
| `edgeStrip(run, id, o)` | (helper family `tiles`) one decoration: a `tilesHtml` strip along the top edge of chosen cards (water along a card, a furrow), as wide as the card less `o.inset` (0) on each side, sunk `o.sink` (3) px into it. `o`: `h` (the strip's height: the tallest look's; a lower look sits on the box's floor), `sprite(box)` (the sprite for this box: a look per weather from `box.ctx`), `frames(box)` (a frame, or `[from, n]` stepped through every `o.ms` (900) ms a round), `edge: "bottom"` (along the bottom edge instead), `pick` (as `run.decorate`'s; default the first `o.max` (1) cards by top at least `o.minW` (0) px wide, kept across redraws), `data`, `grow` (default a fade), `keep`, `leave`, `drawn(box, strip)` (after each draw: things on the water as the strip's siblings in `box.el`). → the decoration |

Animate the box (hop, sway, grow) or the window (squash, breathe; keep a
`scaleX(-1)` in the keyframes when it is flipped), and the image only to step
through frames (`run.loop(img, sp.w, ms, n)`).

### Picking cards

Cards as `DECOR.forPass(run.owner)` (for characters) or
`DECOR.forDecor(run.owner)` (for decorations) give them (`{ el, top, left,
width, height, l, r, room }`). Keep a choice by `card.el`: a decoration's `pick`
is called on every redraw.

| Helper | Does |
| --- | --- |
| `byTop(cards, ok)` | the cards that pass `ok`, top rows first (tops within 8 px are one row), then left to right |
| `upperCards(cards, minW, below)` | `byTop` of the cards at least `minW` (90) px wide whose top is in the upper `below` (0.85) of the screen |
| `keepChoice(cards, chosen, max, ok, spot)` | the cards in `chosen` (a Set of card elements) still measured, topped up `byTop` with cards that pass `ok` (default all; `() => false` never tops up) to `max`; new ones are added to `chosen`. Cards with an empty spot for `spot` above them come first (default: the decoration whose `pick` is running) |
| `pickCard(cards, need, o)` | a card for a scene `need` px wide: its top on the screen in the upper three quarters, one of the first four `byTop` at random (`o.rnd`), never `o.own` or one in `o.avoid`. Preferred when there are any: `o.room` px free above it under the keep-clear line (`card.room`, else from `KEEP.y`) and, with `o.tall`, not right under `o.own` (the scene stands up to `o.tall` px over the card). `null` if none fits. Among those, cards with an empty spot above them come first: `o.spot` (a decoration spec, or `{ w, up }`), by default `need` wide and `o.room` high |
| `blankFirst(cards, spot)` | the cards with an empty spot for `spot` (a decoration spec, or `{ w, up }`: px wide, px reaching above the card) above them first, then the rest, each part in the order given: wrap your own sort in it when a show orders cards itself (a unit test fails on a card picked by its own sort, `.sort(…)[0]`, outside it). `spot` may be a function giving one, called only when a card is measured, so a pure layout tested on plain cards may use its painted sprites' sizes: `blankFirst(list, () => ({ w: sprites().pile.w, up: sprites().pile.h - 2 }))` |
| `turnReach(w, h, degs, o)` | how far a picture turned about `o.origin` (default its bottom centre) through `degs` reaches past its box: `{ t, l, r }` for a decoration's `reach` |
| `ownCard(run)` | the show's own weather card element (to keep its text readable), or `null` |
| `boxesOf(d)`, `firstBox(d)` | a decoration's boxes (none once it is gone), and its first box or `null` |

### The time of day and the sky in a show's plan

| Helper | Does |
| --- | --- |
| `cell(ctx)` | the time of day as one of six cells (a part × phase table's column): `0` the small hours (night before sunrise, `ctx.rising`), `1` dawn … `5` night (`DAY_PHASES`); `3` without a phase |
| `WILD(family)` | a family of wild weather: `storm`, `exceptional` |
| `skyLook(ctx, o)` | how a figure answers the sky: `"palm"` (a hand out) under rain, a storm, snow or the exceptional, else `"nod"`; `o.warm`: `"warm"` (hands rubbed) in the cold and freezing bands; `o.grey`: `"shrug"` under a grey sky (cloudy, fog) |

### Weather looks: `LOOKS`

`LOOKS.of(ctx)` → `{ acc, hurry, glow, slip, trail, sweat, breath }`: `acc` is `umbrella`
(rain, storm) > `snow` (snow on the head) > `shades` (hot) > `null`; `hurry`
in storms and exceptional weather (1.5× speed); `glow` at night or in fog;
`slip` when freezing without snow (one slip per pass on a long leg); `trail`
in snow or at night; `sweat` in the hot band when it is dry; `breath` in
the freezing band.
`LOOKS.dress(run, el, look, { umbrella: [x, y], strips: { snow, shades }, glow, brow, sweat, mouth })`
applies them to any character (only what you provide); a character that
gets no sunglasses sweats in the heat (two small drops from `brow`, `[dx,
dy]` px from its centre towards the way it faces and from its top; default
a sixth of its width ahead, a fifth of its height down) unless `sweat:
false` (the show has its own look for the heat: a fan, a parasol); with
`mouth` (`[dx, dy]`, the same way) it breathes in the freezing band (a show
that puffs breath its own way leaves it out).
`LOOKS.dress(run, el, look, {})` gives a character only that. A snow strip
for your own character is one line of art: `snowTop(FRAMES, { rel: true })`
painted with `ring: false`.

**Every weather, every show.** A show is played in every condition family,
every temperature band, by day and by night (the conformance suite runs
every part in each family and band). Snow on a June day and 35 °C on
Christmas are normal inputs: give each character the shared looks, and
check your own scenes (decorations, flybys, particles) in the whole matrix:
nothing may assume the weather from the calendar.

### Wind: `windOf(ctx)`, `sway(el, wind, o)`

(`windOf` is the core's: the shows, the embers' smoke and the wind family
all read it; `WIND_SWAY` and `sway` are the helper family `wind`.)

The wind is a shared look too, for whatever cloth, ribbons, leaves, banners
or poles a show has. `windOf(ctx)` → `0` wet and limp (the rain family), `1`
a breeze (any other weather), `2` windy (`windy`, `windy-variant`, whatever
their family), `3` a storm (the storm family); `1` without a context. Use it
for frames (a flag hangs, flutters, streams or clings) and for sway.

`WIND_SWAY[wind]` is `{ deg, ms }`: how far (± degrees) and how fast (ms
each way) a thing sways at that level (1° and 2.6 s wet, 3° and 2 s, 8° and
0.8 s windy, 12° and 0.52 s in a storm). `sway(el, wind, o)` turns `el` to
and fro about its transform origin at that level for as long as it is on the
page, each thing out of step with the others; `o`: `k` (the angle times
`k`: a stiff pole sways less), `origin` (sets the transform origin, e.g.
`"50% 100%"` for a pole standing on the card), `base` (a transform kept
before the turn, `"scaleX(-1)"` for a mirrored one). → the Animation.
Rusalii's branches sway this way; Rusalii, Sf. Maria and 1 Decembrie read their cloth from `windOf`. A decoration has no declared reach: keep
what sways inside its box, or small enough that its tip stays under the
keep-clear line at the widest angle. Since 0.3.0 a decoration can declare one
(`reach`, from `turnReach`; "Decorations on the cards").

### Fireflies

(Helper family `fireflies`; the picture itself is the core's.)

Every show's fireflies are one shared picture (`FIREFLY`, `FIREFLY_LAMP` and
`FIREFLY_PAL` in `core/20-art.js`, painted as `sharedArt().firefly` and
`.fireflyLamp`): a 14 × 8 px bug with an outline (dimmer while its lamp is down, so it is no dark speck on a card's text), a lamp of a few pixels
and a soft 26 px halo with a faint darker shade, so it reads on a white card
and on the night sky alike; nothing measures what is behind it. Its lamp and
halo share one slow opacity cycle: never a blink (docs/DECISIONS.md, "Rules
for every show"). Never draw a firefly of your own.

| Helper | Contract |
| --- | --- |
| `FIREFLY_RAMP = 2000` | the shortest time a lamp takes from dark to full or back |
| `lampCycle(rnd = Math.random)` | pure → `{ keyframes, duration }`: opacity 0.1 → 1 (2.0–2.8 s) → held (0.6–1.4 s) → 0.1 (2.4–3.4 s) → dark (1.5–4 s), 6.5–11.6 s in all; `ease-in-out` ramps of at least `FIREFLY_RAMP`, never 0, first and last keyframe equal |
| `firefly(run, o)` | one firefly element (14 × 8 px; `.a` on the stage): halo, body, lamp; its lamp cycle running from a random point (the body follows it between 0.5 and 1). `el.lamp` = its two lamp layers (halo, lamp), `el.body`, `el.cycle` = their animations; fireflies of the run that left the page (a decoration redrawn) have their animations ended at the next call. `o`: `parent` (the stage; a decoration's box for one inside it), `name` (`"firefly"` → `data-sf-actor`; `null`: none, and `data-firefly` instead, for one inside a decoration), `fixed` (`data-sf-fixed`), `flip` (faces left), `cycle: false` (the caller drives the lamp). Place and move it with `transform`; the halo is centred on the abdomen, (4, 5) px |
| `lampGlow(run, el, o)` | one slow glow of a firefly's lamp, from where it is: up (`o.up`, 2000 ms), held (`o.hold`, 1000), down to dark (`o.down`, 2400); shorter ramps are raised to `FIREFLY_RAMP`. A running cycle is held for it (no jump) and starts again from dark after it → Promise (`true` when it glowed) |
| `fireflySwarm(run, n, o)` | brings the window's swarm to `n` fireflies (at most 10, 6 on a screen narrower than 600 px) fixed to the screen, each wandering at an even pace (20–32 s a round on a loop of 12 points, never resting) around a home inside the band clear of the strip: new ones fade in one after another (700 ms apart, 2 s each), surplus ones fade out (2 s) and are removed → the elements. `o.band`: `[26, 94]` vh (`swarmBand`: under the strip by the halo's reach and a gap; above a lower strip, from the top bar down to it; less than 8 vh: no swarm); `o.name`: `"firefly"` (write it in your file, `{ name: "firefly" }`, for the self-test descriptor). Kept on the run (`run.swarm`), so every sequence can call it with its own count. While it is up it looks again every 1.5 s when nothing scrolls: fireflies whose band no longer fits the strip where it is now (a resize, a strip that moved) fade out and new ones come |
| `fireflySwarmOut(run, ms = 2000)` | fades the whole swarm out and removes it, and waits for fireflies already fading → Promise (resolved at once when there is none). The end of a window calls it for you (`ShowRun.finish`), so no firefly is removed lit; call it yourself when your scene ends the lights early |

### An ember fire

(Helper family `embers`.)

Every fire of embers (a magusto, a herb fire, a charcoal grill, a log
pile) shares the ember colours and one fire on a card. Spread `EMBER`
into your palette: `E` ember orange, a low flame; `F` the ember's core, a
flame's tip; `A` ash (also iron); `H` pale ash, smoke. A frame is **lit**
when it holds `E` or `F` (`LIT = /[EF]/`): its glow and smoke show only
then, so keep every other colour of the fire's sprite off `E` and `F`. Draw
the states of the fire as frames of one sprite and name them:
`frames: { laid: 2, flames: [3, 3], embers: 6, dying: 7, ash: 8, covered: 9 }`;
a state is a frame or `[from, n]`, frames stepped in turn (low flames).
Any names, any number: a grill with no flame frame is
`{ laid: 0, embers: 1, dying: 4, ash: 5 }`, a pile built up in steps adds
`build0`, `build1`, …. Nothing flashes: a change of state is a cross-fade,
the glow is the core's steady `.glow`, and only opacity and transform move.

| Helper | Does |
| --- | --- |
| `EMBER`, `LIT` | the ember colours `{ E, F, A, H }`; the lit test |
| `EMBER_LEAN` | `[0, 4, 14, 20]`: how far (px) the smoke leans at each wind level (`windOf`), to the right; the default `lean` is `(ctx) => EMBER_LEAN[windOf(ctx)]`. A lean is signed: a show with a wind direction of its own multiplies by it (`lean: (ctx) => dir * EMBER_LEAN[windOf(ctx)]`, São João) |
| `emberLit(lit)` | (pure) → `(f) => boolean`: is frame `f` lit, from the sprite's frames (rows: a `LIT` pixel) or a function of the frame; none: every frame |
| `emberFrame(frames, s)` | (pure) a state's frame: a name of `frames` (a stepped state: its first frame) or a frame number as it is; → `null` for no such state |
| `emberSteps(frames, f)` | (pure) the stepped state `[from, n]` (n ≥ 2) frame `f` is part of, or `null` (`!!emberSteps(…)`: "is a flame frame") |
| `emberHeight(sp, h, glow, gy, scale = 1)` | (pure) the box height a fire needs: `h`, raised so that the visible part of a glow `glow` px wide (pulse included), centred `gy` sprite px down, the sprite scaled about its foot, stays inside the box |
| `emberFire(run, card, o)` | one decoration on `card`: a box `o.w` × `o.h` (the sprite's size by default, raised by `emberHeight` to hold the glow: give `o.glowMax` when `data.glow` grows later; give headroom for the smoke yourself) with the fire at its bottom centre, scaled by `data.scale` about its foot, a steady glow (`data.glow` px, at `o.glowAt` = `[x, y]` sprite px, default `[w / 2, 0.6 h]`) shown only on lit frames, a stepped state's frames every `o.step` (600) ms, and, while a lit frame shows, two pale ash puffs every 3 s from `o.smokeAt` (default `[w / 2, 0.4 h]`), leaning `o.lean(ctx)` px (signed; the wind's by default) (steam too in rain and snow). `o`: `sprite` (painted), `frames`, `lit` (the sprite's rows, or a function), `state` (the first: a name or a frame; an unknown one shows frame 0, with a warning in the dev build), `id` (`"fire"`), `zone` (`"centre-top"`), `at`, `inset` (6), `sink` (3), `pick` (default: the card), `grow`, `leave`, `data` (more of the box's data), `scale` (1), `glow` (0), `glowMax`, `smoke: false` (none), `more(box)` (HTML after the fire: props standing in the box, from `box.data`), `drawn(box)`. → the decoration (`data.f` the frame now) |
| `emberSet(run, d, state, ms = 2000, glowMs = ms)` | the fire `d` to a state (a name or a frame): the new frame fades in over the old in `ms`, the glow to the new frame's in `glowMs`, never a cut. `data.f` is the new frame from the start, so a redraw during the fade (a scroll, a resize) shows it; the fire is redrawn when the fade ends, only if its box was not redrawn meanwhile. A call while a fade runs waits for it and goes on from there (no need to await one before the next; the same state twice is one fade). At once while the decorations are not shown. → Promise (`false` once the run is dead; `true` with nothing to do) |
| `emberSmoke(run, d, o)` | one puff of the fire's pale ash smoke now, as its tick makes: from its `smokeAt` (`o.at`: `[x, y]` sprite px instead; `o.up`: px above the box's foot instead of its y), leaning its `lean` (`o.dx` instead); `o`: `n` (2), `spread` (8), `dy` (−8), `ms` (1600). Nothing while the decorations are not shown → the point `{ x, y }` or `null`. Madeiro's breath on the pile is the example |

The box keeps the class names `ember-w` (the scaled wrapper), `ember-g`
(the glow) and `ember-f` (the frame) for your browser test. São Martinho's
magusto is the example: the cones, the basket and the jug are its `more`.

### Doors

(Helper family `doors`.)

A house front whose door opens on a host, a group's beat in front of it,
and figures going in and out of a door. Pão-por-Deus's and the Reis's house
fronts are the example (`cardSpots`, one sprite per paint).

| Helper | Does |
| --- | --- |
| `DOOR_PAL` | three paints of the house front, `{ portaAzul, portaVerde, portaCastanha }`: `D` the door, `G` its frame, `B` the wall band, `Q` the host's clothes, `q` the host's hair; spread one into your palette (override `Q` for a host of your own) |
| `houseFront(f, o)` | (pure) frame `f` of the house front, 18 × 20 rows: 0 shut, 1 ajar, 2 open (the host holds a bowl), 3 the host's near arm out (the bowl on the other side), 4 a wave. Your palette needs `X`, `x` (a clay roof), `h` (whitewash), `o.shade` (`H`; its shade), `B`, `G`, `D`, `q`, `Q`, `k`, `y` (the knob), `v` (the pane), `s`, `l` (the bowl; `o.bowl` its lower row) and `t` (the step). `o.dress(g, f)` draws on the grid after the host's body (an apron), `o.more(g, f)` after the bowl and the arms (cakes in the bowl) |
| `doorStop(C, frame, o)` | a stop at such a door: `frame(f)` sets its frame (`(f) => spotFrame(d, s, f)`). `o.at` `{ ajar, open }` ms after the start; `o.hold(C)` the group's beat in front of it (knocks, a song); then it opens, `o.gifts` things are handed out, `o.give(C, i)` each on frame 3, `o.gap` ms apart; a wave (frame 4), `o.after(C)`; it shuts `o.close` ms later (1200; ajar for 600 ms first) to `o.rest` (0). A step that returns `false` or throws `STOP` stops it; the door then goes back to `o.rest` at once. → `false` once halted |
| `lineAt(legs, g, cx, off, n, gap)` | (pure) where `n` members stand at a thing at `cx` on leg `g`: the leader `off` px before it, the others `gap` px apart behind; with no room behind, past it facing back (the leader furthest); closer together (never under 12 px) only if neither side has room. → a `groupPass` stop's `{ leg, x, spots }` (`formation: "line"`): spread it into the stop with its `action` |
| `throughDoor(C, a, x, out, o)` | actor `a` through a door at `x` while fading, a step of `o.step` px (8; 0: in place) in `o.ms` (300). In (`out` false): first on leg `o.L` to `x` (when given), facing the door; out: from `o.step` px inside to `x`, facing `o.d` (default back the way it went in). `o.stand`: the frame it stands in. → `false` once halted |
| `doorWaves(run, d, frame, rest)` | the cards under the strip stand in for the route (no route): each door of the `cardSpots` decoration `d` in turn waves (frame 4) for 2 s, 1.5 s apart, and goes back to `rest`; `frame(s, f)` sets one |

### The sea

(Helper family `sea`.)

A ribbon of waves along the bottom of the screen and things riding it,
fixed to the screen (scrolling changes nothing). Sf. Maria's brig and the
Senhora d'Agonia's boats are the example.

| Helper | Does |
| --- | --- |
| `seaOn(run, ctx, S, o)` | the waves, fading in over 800 ms: your tile `S.wavesNight` at dusk and night, `S.wavesFog` in fog, else `S.waves`, rolling one tile every `o.ms` (1600); `o.cls` its class. → `{ el, H (its height), remove() }` (`remove` fades it out, then removes it) |
| `cruise(run, el, w, h, dir, ms, o)` | `el` (`w` × `h`, an actor made fixed) riding the sea from off one side to off the other in `ms`, the way `dir` goes, its bottom `o.lift` px above the screen's (put it `sea.H - n`: sunk n px in the waves); `o.dx` an offset, `o.span` the width it travels by (`w`: a smaller thing keeps its place by a bigger one), `o.bob` px up and down (three times across, `o.phase`), `o.still` the place (0 … 1) where it stays (a moored boat). Uses `run.fx`, never `run.move`. → Promise (`true` across) |

### Trees and gifts

(Helper family `tree`.)

A fir on one card, dressed by stages (0 bare, 1 lights, 2 baubles, 3 the
topper), what stands at its foot and the wrappings after. Nothing in it is a
country's: the show gives the topper, the lights, the colours and the
pictures under the tree. A colour is a palette letter (`PAL`, or your
`pal`'s) or `"#rrggbb"` (at most ten of your own per picture). Your `pal`
never recolours the family's own letters (the fir's greens, the trunk, the
star): a letter of yours that your `pal` gives another colour than the
family's palette is drawn with a digit of its own, so pass your show's
whole palette if you like. A light may not be the fir's own green (`e`,
`j`, or the same colour): it would vanish in turn as the lights chase, and
`treeFrames` throws; the family's light green is `i`. The family
paints its pictures itself, the first time you ask inside `play`, and keeps
them in a small cache. Its lights glow at dusk, at night and in fog
(`lampsLit`), the same in every show, and their twinkle is a chase of
colours (or a candle flame's warm tone), never a light going dark.

| Helper | Contract |
| --- | --- |
| `treeArt(o)` | the fir painted → `{ tree, treeSnow }` (34 × 46 px, 8 frames: `2 × stage + twinkle`; `treeSnow` with snow on the branches). `o`: `topper` (`"star"` (default), `"none"`, or your own rows: up to 3 rows of up to 15 art px, centred over the tip, in your `pal`'s letters), `lights` (`"coloured"` (default) or `"candles"`: warm candles with a steady flame), `lightColours` (the coloured lights chase through them; `["y", "r", "v", "i"]`; never the fir's green), `baubles` (their colours, `["d", "u", "c"]`), `pal`. `treeFrames(o)` is the same unpainted (pure: `{ frames, snow, pal }`) |
| `treeOn(run, o)` | the window's tree (made once per window and `o.id`, `"tree"`), in one card's top corner, from `o.stage` (default 3, the finished tree). `o.card`: a card element, any measured card at least 100 px wide (the door's card, a lower one); default the second of `upperCards(…, 150, 0.8)`. `o.zone`: `"top-right"` (default) or `"top-left"`. The art options as `treeArt`; `o.keep` as a decoration's. → the decoration (`data: { el, stage }`, `zone`), or `null` without two cards or when `o.card` is not a card wide enough (no other card is taken; called again, it tries again) |
| `treeDress(run, d, stage)` | one step further, up to `stage`: a small bounce and a sparkle; nothing when it is there already |
| `giftArt(box, ribbon)` | a gift box in your colours, painted (18 × 18 px, cached): stand it under your tree, or let the sleigh drop it (`sleighPass`, `gifts`). `treeGiftFrames(box, ribbon)` is the same unpainted |
| `giftsUnder(run, d, list, o)` | your pictures (painted sprites, or `{ sprite, frame }`: gifts, shoes, a plate) side by side at the tree's foot, on its card, beside it (towards the card's middle); when the tree's card has no room, on the first upper card they fit on (top-left), or nowhere. Called again with another list, the same decoration shows it, its box sized to it (change a shoe's `frame` to fill it); a list that no longer fits where it stands moves; a shorter one comes with a soft dip, not a pop. `o.room`: the longest list you will stand there in this window: the place is chosen for it at once, so nothing moves later and you know the card to keep free (`data.el`). → the decoration (`"<tree's id>-under"`, `data: { el, items }`) or `null`. A bringer's stop at the tree's foot: `bringerStops(run, stops, { at: [{ decor: <this> }] })` |
| `wrapsOn(run, o)` | the wrappings of the opened presents, once per window: on `o.cards` cards (2), the tree's first when `o.tree` is given (in the corner the tree leaves free); `o.colours`: up to three colourways `[paper, ribbon, paper, paper, ribbon]` (`treeWrapFrames(colours)` unpainted); `o.id` (`"gift-wraps"`), `o.keep`. → the decoration or `null` |

### Gift-bringers and the sleigh

(Helper family `sleigh`.)

A walk with stops (a gift-bringer's or anyone's) and the sleigh. The bringer is your sprite, the
sleigh's rider your pixels and the gifts your pictures, so each country's
bringer is its own; a bringer needs no sleigh. The walk is card-tied (a
scroll, resize or dialog hops it out, and the things it fills fade with the
decorations); the sleigh is a `flyby`, fixed to the screen and lowered under
the weather strip, and what it drops lands through `dropOnCards`.

**Stops.** A stop is a place on a card where the bringer stops: `{ el
(the card), frac (along its top), frame }`. One set per window and
`stops.id`. A stop waits in frame `stops.from` (0) and the bringer fills
it to `from + 1`. With `stops.sprite` (your picture: a fireplace with
stockings, a basket) the family draws them as one decoration and a fill
shows the next frame with a hop and a sparkle; without one nothing of the
family's is drawn: the stop is only where the bringer stops, and you draw
what is there (shoes under your tree through `giftsUnder`) or nothing (a
present handed over in person). Where they are:
- **placed by the family:** `stops.n` new ones a pass on the legs it walks
  (2), none on a card in `stops.avoid`; or `bringerStops(…, { n })` on the
  top cards before any walk;
- **placed by you:** `bringerStops(run, stops, { at })`, on a card where
  you choose (`{ el, frac }`) or at one of your decorations (`{ decor }`:
  its middle, followed wherever it is drawn, such as the foot of the tree);
- **filled twice:** two walkers with one `stops.id`, the second with
  `from` one higher (the child hangs the stockings, 0 → 1; Santa fills
  them, 1 → 2).

The walk is made for its stops: the route starts on a card with a stop
waiting, a leg on such a card is stretched to pass it, and of a few routes
the one that passes the most is kept, so a stop you placed off the core's
usual route (a lower card, the tree's card) is still visited. At each stop
the bringer holds its `give` pose, the stop is filled, then your
`onStop(spot, a, C)` is awaited: your own beat with the bringer `a` and the
cast `C` (`C.actor(sprite, name, { dress })` for a figure of yours that
a scroll hops out with it, `C.place`, `C.walk(actor, null, x)`, `C.hold`,
`C.wait`); return `false` when one of them returns `false` (halted).

| Helper | Contract |
| --- | --- |
| `bringerPass(run, o)` | the bringer walks the card tops (a cast pass) on a route made for the stops that wait, stops at each and fills it, then jumps off; without two cards it strolls along the bottom of the screen. `o`: `sprite`, `name` (`"bringer"`), `look` (`LOOKS.of(ctx)`: a hurry in storms; a slip on ice when `frames.slip` is given), `side` (1: from the left), `speed` (62), `cycle` (480), `frames` (`{ walk: 4, jump: 4, stand, give, slip }`; `give`, a frame or a list, is held at each stop), `dress(el)` (default `LOOKS.dress(run, el, look, o.wear)`), `stops` (`{ sprite` (optional: your picture, frame `from` waiting, `from + 1` filled)`, from` (0)`, n` (new stops a pass: 2 with a `sprite`, 0 without one, so a beat is never played away from your thing)`, avoid` (card elements: no new stop there)`, id, keep, ms` (held at each, 1400)` }`; none: it only walks), `onStop(spot, a, C)` (awaited after each fill; see "Stops"). → `{ dir` (the direction it left in)`, done` (`false`: a scroll, resize or dialog hopped it out, or the window ended: skip what would follow its visit)`, filled` (the stops it filled)` }` |
| `bringerStops(run, stops, o)` | the stops of `stops.id` put up without a walk, before one (already hung when the window opens, already full the morning after, emptied again for the next walk): every stop shows `o.frame` (`stops.from`); `o.at` places yours (`[{ el, frac }` or `{ decor }]`); `o.n` new ones on the top cards (2; 0 when `o.at` is given) where a bringer of `o.h` px can walk (give the tallest bringer's height; default the picture's), none in `stops.avoid`. A change of frames on view dips softly. → the decoration (or, without `stops.sprite`, its plain record `{ data: { spots } }`), or `null` without an owner. `sleighLegs`, `sleighStopsOn` and `sleighStopX` are the pure parts, unit-tested |
| `sleighArt(o)` | the sleigh painted → `{ sleigh, far }` (2 gallop frames; about 100 × 30 px with two reindeer, `far` at half size). `o`: `rider` (your rows, up to 7 × 10, in the seat; the body hides its legs; default a sack), `deer` (0–2; 2), `body`, `trim`, `wood` (colours: red, gold, dark red), `pal` (your letters for the rider and the colours: as in the tree family, a letter your `pal` gives another colour gets a digit of its own, so the reindeer and the sleigh keep theirs; at most ten). `sleighFrames(o)` is the same unpainted |
| `sleighPass(run, o)` | the sleigh crosses once on the core's arc, dropping 1–3 of `o.gifts` (painted sprites; none: nothing falls) onto cards under its path; a glow round the rider at night and in fog, a trail in snow and at night. `o`: `look`, `dir`, `gifts`, `sprite` (default `sleighArt(o).sleigh`), `name` (`"sleigh"`), `ms`, `glow: false`, and the art options. → `true` if it flew the whole way |
| `sleighAway(run, ctx, o)` | the sleigh far away and small, climbing off (a slow flyby; sparkles at night). `o`: `dir`, `sprite` (default `sleighArt(o).far`), `name` (`"sleigh-far"`), `ms` (9000), the art options |

### Midnight

(Helper family `midnight`.)

The beat around midnight, a clock near twelve, confetti or paper lying on
the cards and the part swept away, the paper popper. No show reads the
clock's hour, and the day rolls over at solar midnight: the evening of the
eve (the core's `evening(ctx)`: dusk, or a night whose sun is not rising)
is "before", the small hours of the next date (`smallHours(ctx)`) are
"after". A show never waits for midnight; where no night comes (polar day)
these beats do not play and the rest of the show does. The clock and the
confetti are decorations (card-tied, under the keep-clear line, faded while
scrolling, gone with the window); the popper's paper is card-tied
particles; falling confetti is particles too, slow, in a band under the
line. Nothing flashes: the strike is a wobble and a few sparks. The
colours, the density, the clock's picture and whether there is a clock at
all are the show's. A colour is `"#rrggbb"`; any other value throws when
the call is made, before anything is drawn (as in `fireworks`).

The family's names are prefixed `clock…`, `confetti…`, `popper…`,
`midnight…` and `MIDNIGHT_…`, so a show's own top-level names do not pull
it in. One known cost: the build counts any of the family's names on a
code line, so a show that uses such a name inside a function or a string
(not declared at its top level) loads the family for nothing. Pick other
names for your own helpers.

| Helper | Contract |
| --- | --- |
| `midnightBeat(ctx, eveIndex)` | `"before"`, `"after"` or `null` for this sequence. `eveIndex`: the eve's `dayIndex` among the main days (0, the default: the first; -1: the last lead-up day). The next date must be in the window too. Pure |
| `clockOn(run, o)` | the window's clock (once per window and `o.id`, `"clock"`) in a card's top corner. `o`: `frame` (`"almost"` (default), `"midnight"`, `"past"`), `card` (a measured card at least 100 px wide; default the first upper card not in `o.avoid`), `avoid`, `zone` (`"top-right"` or `"top-left"`), `bells`, `face` (`"#rrggbb"`), `sprite` (the show's own clock, painted, its frames almost, twelve and past; with fewer frames the last stands for the rest), `id`, `keep`. → the decoration (`data: { el, frame }`) or `null` (asked again, it tries again). `clockArt(o)` paints it (3 frames, cached), `clockFrame(f)` names a frame |
| `clockHands(run, d, frame)` | the hands to `frame`, with a soft dip on view |
| `clockStrike(run, d, o)` | the hands up, then `o.rings` (3) wobbles with sparks, `o.ms` (650) apart. `o.sparks`: their colour (`"#rrggbb"`, warm yellow), or `false` for none (a strike with nothing like fire). → `false` once the window has ended |
| `confettiOn(run, density, colours, o)` | pieces along the top of every card (once per window and `o.id`, `"confetti"`), the same on every redraw, raised onto the snow while it snows. `density` 0–1.5 (1: a piece every 7 px, a streamer every 140); `colours` the show's `"#rrggbb"`; `o`: `id`, `streamers` (`false`: paper scraps only), `max` (cards), `avoid` (card elements), `keep`. Asked again in the window with another density (a window that crosses into the evening), it is redrawn with that density, the swept part still swept. → the decoration (`data: { density, colours, swept }`). `confettiBits` is the pure part |
| `confettiSweep(d, el, x0, x1)` | the pieces on card `el` between `x0` and `x1` (viewport px: a broom's reach as a walker passes) go, and stay gone through redraws and scrolls for the window. → how many went now |
| `confettiBlow(run, d, dir, on)` | in the wind: now and then three pieces of confetti decoration `d` (in its colours) blow off a card sideways towards `dir` (±1), lifting no higher than the keep-clear line, while `on.go` and `d` stand: start it with `const on = { go: true }` and set `on.go = false` when the gusts stop (the sequence ends) |
| `confettiFall(run, colours, o)` | confetti falling slowly for about `o.ms` (6000, at most 20000): `o.n` pieces (24, at most 60), 22–48 px a second, swinging and turning, each fading in and out over 400 ms or more, through `o.band` (`{ l, r, top, bottom }`, viewport px; the whole width from the line to the bottom), held under the line and above a lower strip. `o.fixed`: fixed to the screen; otherwise card-tied particles (they fade with a scroll); decided once per shower. → a Promise, when the last piece is down. `confettiFallPlan` is the pure part |
| `popperBurst(run, x, y, colours, o)` | a paper popper at (x, y): pieces fly up `o.up` px (34), tumble and fall, fading. `o`: `n` (14), `dir` (-1, 0, 1), `parent` (a decoration's group). → a Promise, when the paper is down |

`silvester-de` uses `midnightBeat` for its evening, `confettiOn` with its
paper colours and `streamers: false`, and `confettiSweep` behind a broom;
the test-only show `tests/fixtures/seasons/test-midnight-fireworks.js` uses
the clock, its strike, falling confetti and the popper. A show whose eve is
the last lead-up day and whose next date is in the afterglow cannot have an
"after" from `midnightBeat` (the next date must be a main day).

### Fireworks

(Helper family `fireworks`.)

Rockets, bursts and fog glows with one weather rule and one sequencer.
The colours, the shapes, the counts and a rocket picture are the show's;
the house rule is the family's and cannot be passed around (`docs/DECISIONS.md`,
"Nothing flashes" and "Fireworks only where midnight fireworks are what
people do"). Every option is clamped to it:
- a burst is a one-off: it opens, droops and fades; nothing repeats;
- a radius of 62 px at most (`FW_R_MAX`), no element over 110 px, nothing
  full-screen;
- the bloom behind a burst at 0.3 opacity at most, a fog glow at 0.5, never
  white (a near-white first colour, every channel at least `c0`, is swapped
  with the second, or gold when both are);
- every opacity change takes 400 ms at least, from nothing and back;
- at most two rockets or bursts alive at once (a slot per rocket and what
  it opens into);
- everything is fixed to the screen (`data-sf-fixed`) and held under the
  weather strip (the bloom, the glow, the rocket and its trail included)
  and, when the shows play above a lower strip, a rocket starts wholly
  above it (a climb shorter than 60 px is no rocket); counted by the
  keep-clear checks;
- the volley never opens a burst over the rects `avoid` gives, nor sends a
  rocket up through them. When they stand under every free place (a wide
  crowd), a rocket rises from beside them, aslant, or from just above
  their heads (let off behind them); a rocket with no place at all is
  dropped and the result's `dropped` counts it. `avoid` is asked at each
  launch and again as the rocket arrives: a burst that would now cover a
  watcher who walked under it (moved on at the pace seen since the launch,
  for the burst's life) does not open, and counts as dropped. A figure may
  walk during a volley.

Every spark has a dark rim and two tail dots, so a burst reads on a white
card and on the night sky. The weather (`fwSky`): nothing in a storm or
exceptional weather, a soft glow instead of a burst in fog (its core and
its ring never near white), every third rocket fizzling in rain (it stops
at 70 % of its climb, puffs grey with rimmed dots and falls back; smaller
bursts), bursts otherwise; a sideways drift in wind, a lower sky under
cloud. A colour is `"#rrggbb"`; any other value throws when the call is
made: `fwVolley` checks every rocket's colours before the first launch, so
nothing has flown and no slot is kept.

| Helper | Contract |
| --- | --- |
| `fwVolley(run, ctx, o)` | rockets one after another from the bottom of the screen, each opening where there is room under the strip, then a finale. `o`: `colours` (a pair `["#rrggbb", "#rrggbb"]`, three colours, a list of those taken in turn, or `(i) → one`; gold), `shape` (`"ring"`, `"double"`, `"willow"`, a list or `(i) → shape`), `n` (1–8; 4 or 5), `finale` (`{ n, colours, shape }`: gold willows; none by default), `avoid` (`() → [{ l, t, r, b }]` in viewport px: the watchers, asked at each launch and as each rocket arrives; `fwRects` makes them), `sprite` (the show's painted rocket), `colour` (the streak's, without a sprite), `trail` (its trail's colour; `false`: none), `tails`, `bloom`, `glows` (as `fwBurst` and `fwGlow`), `onBurst(x, y, i)`, `wait` (1200 ms before the first), `sky` (force `fwSky`'s answer for the whole volley: `"burst"`, `"glow"`, `"fizzle"` (every third), `"none"`). → `{ sky, fired, burst, fizzled, dropped, done }` (`dropped`: rockets with no free place, or held back over a watcher; `done` false: the window ended) |
| `fwRocket(run, x, y0, yTop, o)` | one rocket in a slot of its own, its start held above a lower strip (wholly, a painted rocket's height included) and its top under the strip's line; no rocket when that leaves a climb under 60 px. `o.colour` or `o.sprite`, `o.trail` (`false`: no trail), `o.from` (the launch x; aslant from there), `o.fizzle`, `o.ms` (1200–2600). → `true` if it reached the top |
| `fwBurst(run, x, y, o)` | one burst in a slot of its own: `o.colours` (a pair; one colour; or three, the sparks taking them in turn and a double ring's inner ring starting one later), `o.shape`, `o.tails` (`"streak"`: one short streak behind each spark, pointing back to the centre, instead of two dots), `o.bloom` (`false`: no bloom; then one colour is used as given, white included: an all-white burst), `o.r`, `o.sparks` (8–24), `o.droop`, `o.drift`, `o.ms` (1200–2400). → `true` when it played out |
| `fwGlow(run, x, y, o)` | the fog's soft disc in `o.colours`; `o.glows` (1–3): as many discs, one in each colour that is not near white (gold when none is), a little apart and 160 ms after each other, each fainter so that together they stay at 0.5. → `true` when it played out |
| `fwSky(ctx, i)` | `"burst"`, `"glow"`, `"fizzle"` or `"none"`; with `i`, the i-th rocket's fate. Pure |
| `fwRects(things, o)` | the rects for `avoid` from actors (an element, or an object with `.el`), decorations (each box on view) and rects; gone ones left out. `o.pad` (px each side and under), `o.up` (px above: a raised glass, a hat). Pure but for measuring |
| `fwApart(x, y, q)` | pure: is a burst at (x, y), its whole spread, droop and fall included, clear of rect `q` (`{ l, t, r, b }`)? For a show's own rockets that hold back over a watcher (Anul Nou's bottles) |

The plans are pure and unit-tested (`fwBurstPlan`, `fwGlowPlan`,
`fwRisePlan`, `fwRoom`, `fwPlace`, `fwAhead`). A one-line volley:

```js
await fwVolley(run, ctx, { colours: [["#e8423f", "#ffc94a"]], finale: { n: 2 }, avoid: () => fwRects([...people, myDecoration], { pad: 12, up: 30 }) });
```

### Eggs and the hare

(Helper family `eggs`.)

Eggs on and half behind the cards, the hare that hides them, the hunt with
a basket, the basket itself. Nothing in it is a country's Easter: the
show gives the eggs' colours and patterns, the seeker (a child, the
hare), who brings the eggs (a hare that hides them, bells that drop them,
a family that dyes them) and when. A colour is `"#rrggbb"`; any other
value throws when the call is made, before anything is drawn. The family
paints its pictures itself, the first time you ask inside `play`, and
keeps a few in a small cache. The product rules are the family's,
whatever you pass:
- the eggs are a decoration (under the keep-clear line, faded while
  scrolling, gone with the window); the hare's pass, the hunt and every
  `eggVisit` are cast passes (card-tied: a scroll, resize or dialog hops
  them out; taps pass through; only cards with room for the walker, its
  dress included); an egg flying into the basket is card-tied and removed
  on a halt;
- a glint is a small picture (5 × 5 art, at most 0.9; never a flash,
  nothing full-screen). The looped glint of a hidden egg is a light that
  goes dark and comes back, so it comes up over `EGG_LAMP` (2 s) and dies
  away over 2 s, then stays dark 2 s (`docs/DECISIONS.md`, "Nothing
  flashes"); every egg glints on one clock, so a redraw resumes it where it
  was. A one-off glint (`eggSet`'s `glint`) and an egg's own fades ramp
  over `EGG_RAMP`, 400 ms, or longer. A taken egg's glint fades with it;
- an egg falling onto a card falls inside its decoration, from no higher
  than the keep-clear line; `eggSet` draws that one egg alone, so the
  others, their glints and an egg still falling go on undisturbed;
- what happens to an egg is written into its spot the moment it happens
  (`s.frame` when it is hidden or set, `s.found` when it is taken; a found
  egg keeps its frame, so you can tell which egg it was), so a scroll or
  the window's end never undoes it. Keep the spots on the owner for the
  date (as other shows keep their marks) and make the next window's with
  `eggSpotsKept`.

The family's names are prefixed `egg…`, `EGG_…`, `basket…`, `BASKET_…` and
`hare…`, `HARE_…` (a show's own top-level name shadows the family's). As
with `midnight`, any of these words on a code line of a show loads the
family.

**How an egg is found** (`eggSense(ctx)`): `"sight"` by daylight (the
seeker goes straight to it), `"glint"` at dawn, at dusk and at night (the
eggs glint; the seeker stops to look before each), `"near"` in fog by day
(it comes upon one and starts). Hidden eggs glint only when the sense is
`"glint"`.

**One walker at a time.** `eggHunt`, `harePass` and `eggVisit` each hold
the run's card tie while they play, so two at once would share it (and
their targets): several seekers (children hunting together) take turns, a
pass each.

| Helper | Contract |
| --- | --- |
| `eggArt(o)` | the eggs painted → a sprite with `k`, its colourways. `o`: `style` (`"dyed"` (default: red and five colours), `"red"`, `"pastel"`, `"painted"` (a base and a pattern colour), `"foil"`), `colours` (each `"#rrggbb"` or `[base, pattern colour]`; up to 8), `pattern` (`"plain"`, `"band"`, `"dots"`, `"zigzag"`, `"foil"`, or a list, one per colourway), `size` (`"big"`, default: 6 × 7 art, 16 × 18 px, an egg on a card; `"small"`: 4 × 5 art, 12 × 14 px, an egg in a hand, a bowl, a nest or on a table). Frames: the `k` whole eggs, the same `k` cracked, then `k` heaps of shells. `eggFrames(o)` is the same unpainted |
| `eggFrame(sp, i, state)` | the frame of colourway `i` (taken round) in `"whole"`, `"cracked"` or `"shells"` |
| `eggSpots(cards, n, avoid)` | up to `n` spots on these cards (`{ el, width }`), the same every time: one per card, every other card first, then a second on cards 200 px wide or more. `avoid`: card elements (none on them while another card is free) or `{ el, from, to }` (none on that stretch of that card, 0–1 along it: a thing in its corner; a spot there moves just past it). → `[{ el, frac, i }]`. Pure |
| `eggSpotsKept(old, cards, n, o)` | the date's spots for this window's cards (`eggSpots` with `o.avoid`), each keeping what happened to the spot of the same number in `old` (its `egg`, `frame`, `found`). `o.there`: an egg not there yet is there now (a window that opens after they were brought); `o.egg(i)`: the frame of spot `i`'s egg (default `i`). → `[{ el, frac, i, egg, frame, found }]`. Pure |
| `eggsOn(run, spots, o)` | the window's eggs (once per window and `o.id`, `"eggs"`; made again by the next call once that one is gone, e.g. retired for another id on the same spots, which it then leaves alone) at your spots (`{ el, frac, frame, found }`; `frame` -1: not there yet; `found`: taken, not drawn). `o.hidden`: half behind the card, a sliver over its edge (8 px, 11 in snow), glinting by `eggSense`; with `o.below` too, tucked under the card's bottom edge instead (a sliver under it, the glint under the sliver: out of the rain); else standing on it. `o.sprite` (default `eggArt()`), `o.keep`. → the decoration (`data: { spots, hidden, below, sprite }`); each spot drawn gets `cx`, `cy` (viewport px) and `top` |
| `eggSet(run, d, s, frame, o)` | the egg at spot `s` to `frame` (-1: gone): it appears with a soft pop, changes with a squash (a crack, a dye), goes with a fade, its glint with it; only that egg is drawn. `o.fall`: it falls in from that many px above (a bell let it go), never from above the line; `o.glint`: one glint as it changes. → the spot |
| `eggsFall(run, d, o)` | eggs let go by a flyer: call it beside the core's `flyby` with the same `dir`, `ms` and `path` (and the flyer's `w` and `h`; `high` as flyby has it); each spot of `d` still to be filled that the flyer passes well inside the screen and at least 30 px over gets its egg the moment the flyer is over it, falling from under it (`eggSet` with `fall`). `o`: `n` (at most), `frame` (a frame or `(s) → frame`; default `s.egg`), `glint`, `onFall(s)`. Nothing while the page is not calm; a scroll before an egg's moment leaves it for the next flyby. → the plan (`eggFallPlan` is it, pure) |
| `eggVisit(run, o, targets, at)` | a walker visits things on the cards (`targets` `[{ el, x }]`, a card and viewport px, in that order): it drops onto the first one's card, goes to each (a jump to another card, a walk or little hops along one), faces it, awaits `at(t, a, C, leg)` (false stops), then jumps off. `o`: `sprite`, `name`, `side`, `speed`, `cycle`, `frames` (`{ walk, jump, stand, slip }`), `hop` (px: a hopping gait), `look` (`LOOKS.of(ctx)`: on ice one slip a pass, on a walk of 120 px or more, if `frames.slip` is given), `dress(el, a)`, `halt(C)`, `reach` (px it stands from the target), `inside` (it stands with all of its width on the card by a target near an end; by default its middle keeps 4 px in); `eggHunt` passes `inside` on. Only cards with room for the walker. → `{ dir, done, visited }`, or `null` (no target on a card it can walk; nothing played) |
| `eggHunt(run, ctx, o)` | a seeker walks to the eggs of `o.eggs` (`eggsOn`'s decoration) still to be found, nearest first, at most `o.finds` a pass (3 by sight, else 2); each one it reaches pops out and flies into its basket; `s.found` and `o.onFind(s, n)` the moment it is taken, before it flies; `o.after(s, a, C)`, if given, is awaited once the egg is in the basket, before the seeker stands again (a rest of the show's own; false stops). `o`: `sprite`, `name` (`"seeker"`), `side`, `look`, `dress(el)` (default `LOOKS.dress` with `o.wear`), `speed` (60), `cycle`, `frames` (`{ walk, jump, stand, stoop, slip }`; `HARE_WALK` for the hare), `hop`, `basket` (a sprite from `basketArt`, worn at `o.basketAt` `[x, y]` px from frame `o.fill`, one fuller for each egg). With nothing to find, no cards or a decoration gone it walks past with its basket. → `{ dir, done, found }` |
| `basketArt(o)` | the basket painted → `{ basket, basketWind }` (11 × 8 art, frames 0 empty to `BASKET_FULL`, 5, heaped; in the wind the ribbon streams). `o`: `wicker` (`[light, dark]`), `ribbon` (a colour, or `null`: none), `eggs` (the colours heaped in it). `basketFrames(o)` is the same unpainted |
| `basketOn(run, o)` | a basket standing on a card (once per window and `o.id`, `"basket"`): `o.card` (default the first upper card 90 px wide not in `o.avoid`), `o.at` (0–1 along its top), `o.fill`, the art options, `o.keep`. → the decoration (`data: { el, fill }`) or `null` |
| `basketFill(run, d, n)` | the standing basket's fill to `n`, with a squash on view |
| `hareArt(o)` | the plain brown hare painted → `{ hare, hareWind, hareSnow, hareWindSnow }` (16 × 16 art; frames `HARE_F`: the hop 0–3, jump 4, slip 5, sniff 6, rest 7, asleep 8; `hareWind` with its ears streaming; the snow ones an overlay to wear). No clothes, nothing in its paws. The passes play all but `asleep`, which is there for a show's own scene. `o`: `fur`, `shade`, `belly`, `ear`. `hareFrames(o)` is the same unpainted |
| `hareDress(run, ctx, o)` | the hare dressed for the weather as `harePass` has it, for a hare of your own (a seeker in `eggHunt`, a visit with `eggVisit`): → `{ sprite (with its ears in the wind), look, dress(el) (snow on its back, breath in a frost, `o.pannier` on its back from frame `o.fill`), fill(n) }` |
| `harePass(run, ctx, o)` | the hare hops over the cards: first to each egg of `o.hide` still to be hidden (a spot with `frame` -1; it leaves `s.egg`, or its colourway's whole egg), at most `o.n` (3) a pass, sniffing at each (`o.onHide(s, n)` the moment it is there), then to each of `o.stops` (`[{ el, frac }]` along the card, or `[{ el, x }]` in viewport px: your decoration's middle), where `o.onStop(stop, a, C)` is awaited (leave a basket, look round; without it, a rest); with neither it sniffs at `o.sniffs` (1) places and rests. `o.pannier` (a sprite from `basketArt`) is worn on its back from frame `o.fill` (5), one egg fewer for each hidden; a `fill` above full is kept at full, so a basket heaped higher than it hides stays full (`easter-us`). The weather is the family's: a rest after each place in the heat, ears in the wind, snow on its back, breath in a frost, a hurry in a storm, one slip on ice. `o`: `art`, `name` (`"hare"`), `side`, `speed` (70). → `{ dir, done, hidden }`; without cards it walks along the bottom of the screen |

**Eggs on a thing of your own** (a shelf, the bowl of wash-water, a nest
in a hat, the table): `eggsOn` puts eggs on card tops only. On your own
decoration, draw them yourself in its `draw` with `frameHtml` and
`eggFrame`; `eggSet`'s pop, squash and fall are then yours to play (or
redraw the decoration). For example the first red egg on a shelf:

```js
const RED = eggArt({ style: "red" }), SMALL = eggArt({ style: "red", size: "small" });
draw: (box) => { box.el.innerHTML = frameHtml(S.shelf, 0, 0, 6) + frameHtml(RED, eggFrame(RED, 0, box.data.cracked ? "cracked" : "whole"), 10, 0, { foot: true }); },
// and in a hand, on a person: wearFrame(a.el, SMALL, 14, 12, "egg")
```

`paste-ro` uses the eggs standing on the cards (dyed, painted, cracked,
shells) with `eggSet`, the hidden eggs (under the card bottoms in the rain,
`below`) and the hunt with the hare as the seeker (`hareDress`, `HARE_WALK`,
the basket at `HARE_PANNIER`, a rest under a leaf in the heat with `after`);
`ostern-de` uses the hidden eggs with `eggSpotsKept` and `harePass`
(`hide`, a pannier), the hunt with a basket, a basket left standing and
the hare's pass with a stop at it by `x`; the test-only show
`tests/fixtures/seasons/test-eggs.js` proves the rest (pastel and painted
eggs, eggs falling from a flyer with `eggsFall` beside `flyby`, cracked
eggs and shells). A one-line hunt, a visit and eggs from a flyby:

```js
await eggHunt(run, ctx, { eggs: myEggs, sprite: S.child, name: "child", side, frames: { walk: 4, jump: 4, stand: 6, stoop: 7, slip: 5 }, basket: basketArt({ ribbon: "#d63a33" }).basket, basketAt: [12, 10] });
await eggVisit(run, { sprite: S.child, name: "child", look: LOOKS.of(ctx), frames: { walk: 4, jump: 4, stand: 6, slip: 5 } }, [{ el: pot.data.el, x: potX }], async (t, a, C) => C.wait(1500));
const dir = 1, ms = 3600; eggsFall(run, myEggs, { dir, ms, w: S.bell.w, h: S.bell.h }); await flyby(run, { sprite: S.bell, name: "bells", dir, ms });
```

### Particles: `puff(run, x, y, { n, spread, colour, parent, fixed, dx, dy })`

A little burst (snow by default) at viewport px; `parent: d.g` puts it in a
decoration's group; `fixed`: from something fixed to the screen; `dx`, `dy`:
a drift every particle adds to its own (px), for a splash thrown to one
side or drops flung up (the start is held further from the strip by a drift
up, and from a lower strip's floor by a drift down).
A particle a show makes itself and puts in a decoration (its group `d.g`,
a box, or anything nested in a box), moved by `translate(px, px)` keyframes
(two in a row, where it starts and how far it goes, read as one, here and
on the stage alike), is held out of the keep-clear zone by `run.fx` as the
show's own particles on the stage are: its rise flattened under the line,
measured from where its own `top` and the inline tops up to the group put
it (Anul Nou's fountains' sparks on one row of cards right under the
strip, #123).
`sweat(run, x, y, { n, parent, fixed })`: two small drops that
fall from a brow and fade (`breather(run, brows, { fx: sweat })` makes a
`follow` tick of it).

### Snow caps

Every show gets caps on every card while it snows (they are a weather
decoration, shown also during the pause), whatever its date: snow on a
June holiday is a normal input. `snowCaps: false` switches them off only
for a show whose own scene covers the card tops; never because of the
calendar. Characters walking on caps
stand in the snow and leave footprints automatically.

### Puddles

After rain the core puts small puddles on the card tops (weather decor like
the snow caps, `data-sf-decor="rain-puddles"`, the lowest group of the
decoration overlay). You do nothing for them: where your decoration's box
covers a card top, the puddle under it is not drawn, and it returns when
your decoration goes. Characters walking with `cardPass` or `castPass`
splash through them by themselves (a few mid-tone particles, none on ice).
`puddles: 0…4` in a preview forces them; a forced rain condition gives full
puddles.

## Testing

### seasonal_preview and the preview date

```yaml
seasonal_preview: martisor-ro            # the real beat if the date is in its window, else its day
seasonal_preview: martisor-ro:lead       # the first lead-up day
seasonal_preview: martisor-ro:lead:1     # the second lead-up day (index clamped)
seasonal_preview: martisor-ro:after
preview: { date: 2027-03-01, condition: rainy, phase: dusk }   # through the real resolver
seasons: { martisor-ro: false }          # switch one season off
```

`card.playSeasonal("martisor-ro:after:1")` starts a window now with the same
syntax. Forced (`seasonal_preview`, `playSeasonal(id)`) beats ignore the
`seasons:` switches.

A rule with several days a year (`DATE.weekdaysBefore`, `ctx.which`): a
forced part plays the occurrence nearest the effective date, so to preview
each one give its date as well, and the id without a part plays the real
beat there (Materice 2027: Detinjci, Materice and Oci are the three Sundays
before 7 January 2028):

```yaml
seasonal_preview: materice-rs
preview: { date: 2027-12-19 }            # which 3 (Detinjci); 2027-12-26: 2 (Materice); 2028-01-02: 1 (Oci)
```

### The conformance suites (automatic)

They run against every season of the fixtures build (shipped seasons plus
`tests/fixtures/seasons/`), with no per-season code:

- **unit** (`tests/unit/conformance.test.mjs`): shape and field types; the
  date rule for 1950–2100; the resolver returns it on every main day in
  2026–2035, alone or taking turns, and its window resolves to it, to a show
  it takes turns with, or to a higher-ranked beat; shows that take turns are
  never starved, in any phase of the day (`priority` no longer exists and
  `defineSeason` rejects it); each
  `seasonal_preview` part; `seasons:` switches it off; sprite data (sizes,
  palette); the self-test descriptor; every function in your `internals`
  whose first parameter is `ctx` (`plan`, `weatherOf`, …) called for every
  condition, band and phase on every day of every part (it must not throw:
  expose your planning functions there); source rules (no network, storage, HA
  calls, `setTimeout`/`setInterval`/`requestAnimationFrame`, `addEventListener`,
  imports, URLs).
- **browser** (`conformance-parts` / `conformance-rules`): each part plays a
  full sequence to completion in every weather (once in each condition
  family, at least once in each temperature band and each phase it may play
  in, and in every look-defining weather it can meet: hot and dry, freezing
  and dry, snow at night, a dry night, fog by day, rain and storm; a weather
  moment only in what its condition allows, in a state it names when it
  names some; `tests/browser/lib/matrix.mjs`, `weatherRuns`) and shows something (an actor or a
  decoration) with no page or console errors, no request except show and
  helper files from the card's own folder (none at all while a show plays), no storage
  access, taps passing through, and everything removed
  after the window; card-tied things hide on scroll and come back,
  viewport-fixed ones do not; a dialog hides card-tied things; a hidden tab
  and the card leaving the page remove everything (listeners too); reduced
  motion shows nothing; no cards on the page does not throw; while each part
  plays, nothing (actors with their glows, particles, decorations) covers
  the weather strip, nothing card-tied reaches above it, nothing is above
  the top of the screen and no actor has a turning rig without a declared
  reach (sampled every 100 ms).

`SF_SEASON=<id>` limits both to your season (about 5 minutes;
`SF_CONFORMANCE_CONCURRENCY=2` checks two seasons at a time in the full run).

### Your own tests: only the story

`tests/unit/seasons/<id>.test.mjs`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("martisor-ro");
// your season alone: other holidays (also future ones) must not change your test
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// through the card: card({ ...only("martisor-ro"), preview: { date: "2027-03-01" } })

test("lead-up 27–28 Feb, the day 1 Mar, afterglow 2–3 Mar", () => {
  assert.equal(beat(2027, 2, 26), null);
  assert.deepEqual(beat(2027, 2, 27), ["martisor-ro", "lead", 0]);
  assert.deepEqual(beat(2027, 3, 1), ["martisor-ro", "day", 0]);
  assert.deepEqual(beat(2027, 3, 3), ["martisor-ro", "after", 1]);
});
test("the story picks the right beat per part", () => { /* S.internals.… */ });
```

`tests/browser/seasons/<id>.test.mjs`:

```js
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
describe("martisor-ro", () => {
  h.test("lead-up: the vendor sets up on a card", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="vendor"]'), null, 10000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: { seasonal_preview: "martisor-ro:lead" } });
  h.test("on its real dates", async (p) => { /* … */ }, { mode: "window", cfg: { ...only("martisor-ro"), preview: { date: "2027-02-28" } } });
});
```

**Keep your tests independent of the other holidays**: resolve with your
season alone (`[S]`) and switch the others off with `only("<id>")` (both
`tests/unit/env.mjs` and `tests/browser/lib/helpers.mjs` export it) whenever
a test goes through the card's own date resolution. Another branch may add a
holiday next to yours; your tests must not notice. Overlaps between
holidays are the conformance suite's and the reviewer's business.

The mock (`tests/browser/mock/index.html`) snows by default (`wx=` changes
it; `cfg.preview` too); `T.*` helpers are in `tests/browser/lib/instrument.js`
(`T.stage()`, `T.capsEl()` = the decorations overlay, `T.decor(id)` = a
decoration's boxes, `T.cards()`, `T.rect()`, `T.scrollBy()`, `T.hide()`).
The snowman plays whenever the mock snows on a date without a holiday: set
`seasons: { snowman: false }` if it would get in your way.

**Count only what can be seen.** Under the keep-clear zone a character
still to come (a group member with a later start) waits faded out at its
drop-in point, right under the weather strip, not above the screen. A test
that looks at actors by position must leave those out by opacity (e.g.
opacity > 0.5 and on the screen), with the same test for the wait and the
check after it; the Rusalii troupe test once counted three waiting dancers
at one spot as dancers on the cards.

### The live self-test for your season

On the real dashboard: `…/<dashboard>/<view>?sf_selftest=1&sf_season=<id>`
(`?sf_selftest=force` overrides reduced motion; `&sf_season=<id>:lead` tests
the lead-up). It checks the basics, then what your `selftest` descriptor
lists. It loads your show file first, even when your show is not due; its
first check fails if that file is missing or of another version.

```js
selftest: {
  part: "day",                                    // the beat it plays
  weather: { condition: "snowy" },                // forced into the preview for the run
  caps: true,                                     // snow caps on every card (snowy weather + snowCaps)
  actor: { name: "the vendor", select: '[data-sf-actor="vendor"]' },   // on a card top, hops off on scroll, returns
  flyby: { name: "the stork", select: '[data-sf-actor="stork"]' },     // seen within ~20 s
  decor: { name: "the strings", id: "strings", min: 1 },               // at least min boxes, hide on scroll, back
}
```

At least one of `actor`, `flyby`, `decor`. For every season it also checks
that nothing of the show covers the weather strip or reaches above it
(12 s sampled while the show plays). The browser test
`selftest.test.mjs` runs the self-test against the mock for the shipped
seasons; you can run it for yours in the console of the mock:
`wb.runSelfTest({ season: "<id>", panel: false })` (`wb` is the mock's card).

## What to report

1. The four file paths, and that nothing else changed (`git status`).
2. The story: what each part shows, how it reacts to weather, daylight and
   temperature, and why it keeps the spirit of the holiday; the character
   (or the stand-in, and why the figure itself could not be shown).
3. Dates: the rule, lead/after lengths, any overlaps you saw with
   the other holidays.
4. Test results: `SF_SKIP_BUILT_CHECK=1 npm run test:unit` totals; your own suites.
5. **Promote:** helpers you wrote locally that look shared (name, contract).
6. Anything you could not do within the contract.

## Merging (the reviewer)

After merging a holiday branch: `npm run build` (the build is deterministic,
so the result does not depend on the merge order; it writes the core and
every show and helper file, and deletes those that no longer exist),
`npm run test:unit` (now including the "built files are current" check) and
the merged holiday's own suites, and commit `dist/` (the core and the new
show file; the full browser suite runs on CI, see `tests/README.md`). The
Marketplace adds its own cache tag; a manual install copies every file of
the release and bumps the resource's `?v=`. If two holidays fight for a day,
the unit conformance test names them.
