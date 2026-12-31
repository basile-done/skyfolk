# Skyfolk: developer and testing notes

The card ships as a set of ES modules in one folder: the core
`dist/skyfolk.js` (no imports, no external assets), one calendar file per
calendar, `dist/skyfolk-calendar-<calendar>.js`, the calendar facts of its
holidays, which the core loads from its own folder when a card follows the
calendar (see "Calendar files" below), and one show file per
show, `dist/skyfolk-show-<id>.js`, which the core loads from its own folder
when the show is due (see "Show files" below), one helper file per family
of shared helpers that only some shows use, `dist/skyfolk-helpers-<family>.js`,
loaded once with the first show that names it (see "Helper files"), the
visual editor `dist/skyfolk-editor.js`, loaded only when somebody opens the
card's editor (dev/EDITOR.md), the "what's on today" card
`dist/skyfolk-today.js` with one about file per show,
`dist/skyfolk-about-<id>.js`, loaded only when that card's dialog opens on
the show's day, plus the hand-written
`dist/skyfolk-selftest.js`. The core, the editor, the today card, the
calendar, show, helper and about files are **built** from
`src/` by `npm run build` (`dev/build.mjs`, see "Build"): never edit them by
hand. **Adding a holiday: [dev/SEASONS.md](SEASONS.md)** (the source layout,
the season contract, the toolkit, the parallel-development rules). This page
covers the build, the developer/testing options, the methods on the card
element, the preview page, the shared machinery (scheduler, show files,
decorations, scrolling rule, dialogs) and the test hook. User-facing options
are documented in the header comment of the core (`src/header.js`; the build
adds the list of show ids).

## Build

`npm run build` (`dev/build.mjs`: no dependencies, no transpiling,
deterministic) writes the shipped files into `dist/`:

- `dist/skyfolk.js`, the core: `src/header.js`, then `src/core/*.js` and
  `src/card/*.js`, concatenated in file-name order. The header lists the
  show ids. Four lines are written by the build: `SHOW_FACTS`
  (`core/80-seasons.js`), the calendar facts of the shows of no calendar,
  the everyday shows (dev/SEASONS.md, "Date rules"; every holiday's are in
  its calendar file) with `EMPTY_CALENDARS` (the calendars no holiday
  names yet), `kit()` (`core/85-loader.js`), the core names the show
  and helper files use, `editorKit()` (`card/30-editor.js`), the core
  names the editor uses, `todayKit()` (`card/40-today.js`), the core
  names the "what's on today" card uses.
- `dist/skyfolk-editor.js`, the visual editor: `src/editor/*.js`,
  concatenated in file-name order as the body of one function of the
  toolkit, like a show file (it states the version; the core refuses
  another). The build warns above 500 KB; the core's budget does not move.
- `dist/skyfolk-today.js`, the "what's on today" card (`docs/DECISIONS.md`):
  `src/today/*.js`, built the same way (its code defines `TODAY_API`,
  `{ mount, pure }`, in `today/90-api.js`, last, so every name before it is
  defined; `today/20-about.js` turns a show's about file into the dialog's
  text). The core keeps only the card's shell element
  (`card/40-today.js`, `skyfolk-today-card`, dev `skyfolk-today-card-dev`),
  its picker entry and the loader it shares with the editor
  (`lazyModule`), which fetches the file next to the card once per page when
  the card is first placed. The build warns above 36 KB.
- The ready-made dashboard (`card/50-dashboard.js`, a Home Assistant
  dashboard strategy, `docs/DECISIONS.md`, "The Skyfolk dashboard") has no
  file of its own: Home Assistant looks for it as soon as the core loads.
- `dist/skyfolk-about-<id>.js` for every `src/about/<id>.json`, a show's
  text for the today card's dialog (dev/SEASONS.md, "The about file";
  docs/DECISIONS.md, "About files"): a module stating the version and the
  show's id, the data as its default export. The build checks each file
  (`aboutProblems`: keys, lengths, plain text, scenes named and used,
  sources, an entry's own weather), fails on one whose id is not a show
  and on a show of `src/seasons/` without one; it warns above 10 KB. The
  core's `ABOUT` (`card/41-about.js`) loads one only when the today card's
  dialog opens on a day the show is due, once per page; since every show
  has one, the core keeps no list of them.
  Left-over about files are deleted like show files.
- `dist/skyfolk-calendar-<calendar>.js` for every key of `CULTURES`
  (`core/80-seasons.js`) that a holiday names (a calendar with none gets no
  file and is left out of the core's lists, `EMPTY_CALENDARS`):
  a module stating the version and its calendar, the calendar facts of the
  holidays that name it as its default export, in file order (the shows',
  then the entries'), plus the show of an entry of it that is in another
  calendar (`splitFacts`). A holiday in two calendars is in both files.
  The build warns above 16 KB, and a unit test fails (see "Calendar
  files"). Left-over calendar files are deleted like show files.
- `dist/skyfolk-show-<id>.js` for every `src/seasons/<id>.js` (sorted; files
  starting with `_` are skipped). Show files of an earlier build that this
  one no longer has (a show removed or renamed) are deleted from `dist/`.
- `dist/skyfolk-helpers-<family>.js` for every `src/helpers/<family>.js`
  (sorted; first line `// <family>: <summary>`), after the show files;
  left-over helper files are deleted the same way. The build fails when a
  helper name is also a core name or another family's, when a family uses
  another family's name (a word in a comment counts too), or when a helper
  file declares a top-level `let`; it warns about a helper file above 40 KB.
- `dist/skyfolk-selftest.js` is hand-written and not touched by the build.

The calendar facts come from each season file itself: the build runs it in a
Node sandbox (`node:vm`) that has the pure parts of the core (names, pixel
art, calendar, registry), where every other core name is a stand-in that does
nothing and `defineSeason` records the spec instead of registering it. A
season file whose top level needs the page fails the build.
The entries (`src/entries/<id>.json`, dev/SEASONS.md, "An entry") are
checked in the same sandbox (`entryFacts`: their date rule made through
`DATE` and `factsOf`, their show a dated show of the build, their id free)
and written into their calendars' files after the shows, with `show` and `variant`;
their `aka` joins the shows' in the editor's search. An entry has no show
file: the loader loads its show's.

A show file is a module of its own: `export const version` (the version it
was built with), `export const id`, `export const helpers` (the helper
families whose names its code uses: a name in a line that is only a comment,
or one the show declares at its top level, does not count) and a default
function of one argument, the toolkit `K` (the core's names and those of
its helper families). The function unpacks the names the show's source
uses from `K` and runs the show's own code as a block, so its top-level names
stay local (and may shadow a core name):

```js
// Skyfolk 0.1.2, show file "snowman": built from src/seasons/snowman.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.1.2";
export const id = "snowman";
export const helpers = [];
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, … } = K;
{ // the show's own code
// snowman: … (src/seasons/snowman.js as it is)
} // end of the show's own code
}
```

Only top-level `const`, `function` and `class` names of the core are handed
over (a `let` can change after a show file has read it).

A helper file is built the same way: `export const version`, `export const
family` and a default function of the core's toolkit whose code is a block
that ends `return { <the family's names> };`.

```sh
npm run build                 # dist/skyfolk.js + the editor, show and helper files; prints every size
npm run build:check           # node dev/build.mjs --check: exit 1 when any file of dist/ is stale,
                              #   missing or left over from a show or helper family that no longer exists
npm run build:dev             # the dev build into dist-dev/ (see "Dev build")
npm run build:test            # the test builds into tests/.build/ (see "Tests")
node dev/build.mjs --single --out x.js   # ONE file with every show inside (each a block) and every
                              #   calendar fact (no calendar files), for dev/build-preview.py
                              #   only; never shipped (without --out: to stdout)
node dev/build.mjs --out x/skyfolk.js --extra tests/fixtures/seasons   # a build with extra season
                              #   folders, its show and helper files next to x/skyfolk.js
                              #   (--entries tests/fixtures/entries: with extra entry folders too)
```

<!-- builder: files -->

Size budget (`tests/unit/show-files.test.mjs`, 1 KB = 1024 bytes): the core
at most 900 KB raw (no gzipped limit), a failing test; the core's own
calendar facts under 4 KB and each calendar file under 16 KB, failing tests
too (`tests/unit/facts.test.mjs`); a show file above
100 KB is a warning in the test output, not a failure. The build also warns
for the editor's file above 500 KB, the today card's above 36 KB, a helper
file above 40 KB and an about file above 10 KB (docs/DECISIONS.md, "Size
budget").

<!-- /builder -->

`npm run build` also writes `dev/BUILDER.md`, the builder digest, and
nothing else outside `dist/` (`dev/builder-digest.mjs`). The page is
generated from the passages of the guides (docs/DECISIONS.md,
dev/SEASONS.md, dev/DEVELOPER.md, tests/README.md, tools/README.md: the
places where passages may be marked) that stand between a
line `<!-- builder: <topic> -->` and a line `<!-- /builder -->`; the topic
(`files`, `season`, `product`, `content`, `about`, `tests` or `privacy`, the
list `TOPICS` in the generator) picks the group, and the groups and the
sources inside each come in that list's order. Never edit the page by hand:
change the passage and rebuild. A passage holds whole bullets, paragraphs,
tables or code blocks and no heading; an unclosed or nested marker, a
heading inside a passage or an unknown topic stops the build.
`tests/unit/builder-digest.test.mjs` fails while the page is stale, also
under `SF_SKIP_BUILT_CHECK=1`. `--check`, `--dev`, `--test` and a build with
`--out`, `--extra` or `--entries` leave it alone.

## The website

`site/` is the front page (docs/DECISIONS.md, "Website"): `index.html`, `site.css`, `site.js` and the icon. It loads `skyfolk.js` from next to itself and gives the card a made-up `hass` (a weather entity and `sun.sun`), as `dev/preview.html` does; the holidays of its row are the list `SCENES` at the top of `site.js`.

```sh
node dev/build-site.mjs          # site/ + dist/skyfolk*.js + one README picture -> _site/ (not committed)
npx http-server _site            # or any static server: the page needs http, not file://
```

## Testing options (YAML)

Both options are for testing and demos. Leave them out in normal use.

```yaml
type: custom:skyfolk-card
entity: weather.home          # optional: without it, the first weather.* entity
seasonal_preview: craciun-ro   # play this season's show whatever the date
                              # (craciun-ro:lead, craciun-ro:after:1 … pick a beat, see SEASONS.md)
seasons: { snowman: false }   # (not a test option) switch single seasons off
preview:                      # force any subset of the inputs
  condition: snowy            # any weather state, see below
  phase: dusk                 # night | dawn | morning | afternoon | dusk
  # elevation: 3              # or a raw sun elevation in degrees ...
  # rising: false             # ... plus rising (dawn/morning vs dusk/afternoon)
  # noon: true                # the hour after solar noon (the shows' ctx.noon)
  # last_phase: dusk          # the phase the date ends in: night | dusk | afternoon (the shows' ctx.lastPhase)
  temperature: -4             # in the weather entity's units
  humidity: 80                # %
  wind_speed: 20              # in the weather entity's units (km/h by default)
  # band: freezing            # or force the band: freezing | cold | cool | mild | warm | hot
  date: 2026-12-24            # date used to pick the season (YYYY-MM-DD, local; without it
                              #   the date of the solar day, see "Schedule")
  # puddles: 2                # force the puddles' level: 0 (none) … 4 (full), true = 4
  # sky: false                # the sky off (or true: on), over the card's `sky` option
```

- Conditions: `sunny`, `clear-night`, `partlycloudy`, `cloudy`, `fog`,
  `rainy`, `pouring`, `snowy`, `snowy-rainy`, `hail`, `lightning`,
  `lightning-rainy`, `windy`, `windy-variant`, `exceptional`.
- Keys you leave out keep following the live entities. For example,
  `temperature` alone forces the temperature but keeps the real humidity, wind,
  condition and time of day.
- `phase` and `band` win over `elevation`/`rising` and over the temperature.
  A forced `phase: night` with `rising` tells the shows which night it is
  (`rising: false` the evening, `true` the small hours); without it a forced
  night leaves the shows' `ctx.rising` unknown (`null`). A forced phase or
  elevation also leaves `ctx.noon` unknown unless `noon` is forced too.
  `ctx.lastPhase` follows the home's location and the (forced) date, unless
  `last_phase` forces it.
  Without `band`, the band comes from the (forced) temperature, humidity and
  wind through the normal feels-like calculation, so that path can be tested.
- Forced values are merged into the entity states and then go through the
  same code as live data (`_scene()` → `set hass` → `_paint()`).
- While any override is active, the strip shows a small **PREVIEW** tag, so
  nobody mistakes a forced sky for real weather.
- `seasonal_preview` only chooses which show plays (`<id>`: the real beat if
  the effective date is in the season's window, else its day; `<id>:lead`,
  `<id>:day`, `<id>:after`, plus a day index `<id>:lead:1`). The schedule
  stays the same (see below). It also turns on the snow caps while it snows
  if that season wants them. It ignores the `seasons:` switches.
- `preview.date` goes through the real calendar resolver (all seasons that
  are switched on, then weather moments).
- Puddles: a forced `condition` decides them by itself (rain: full, with
  ripples; anything else: none); `puddles: n` forces the level in any
  weather (and over a forced condition). Without either they follow the
  card's own log of the real weather (docs/DECISIONS.md, "Puddles after
  rain"). The option `puddles: false` switches them off. A second Skyfolk card on
  the view is never a card for puddles, caps or characters (its strip stays clear).
- For quick tests with breaks, the smallest values are `play_minutes: 1`
  and `break_minutes: 1` (whole minutes only). The browser suites shorten
  the minute itself (`SHOW.MINUTE` through the test hook; `rhythm()` in
  `tests/browser/lib/helpers.mjs`); a dashboard has no such option.

## Schedule

- About 1.8 s after the card appears, an **active window** starts for the
  season the calendar resolves (dev/SEASONS.md: `day` > `lead` > `after`,
  then the nearer main day; else the weather moments whose weather holds). Within it,
  the season's sequence loops for one minute (with `breaks: true`, for
  `play_minutes`, default 1, a whole number from 1 to 99), with a
  2–3 s breather between sequences. Christmas's sequence is a Santa pass,
  then 2–4 s later the sleigh. The sequence in progress when the time is up
  still finishes, so a window can run over by one sequence; then the
  season's decorations leave (the snowman melts), and those already leaving
  finish their leave first. A window's decorations leave earlier only when
  the effective date moves to one where its show is not due (`run.due()`,
  checked on every state update and every 4 s, once per new date).
- Between sequences of a window that was not forced, the season is resolved
  again: if another one would play now (the snow stopped for the snowman, a
  part limited to some phases of the day ended), the window ends; at solar
  midnight the next sequence gets the new beat (`ctx.part`, `dayIndex`).
- **The effective date** (`card._date()`) is the preview `date`, else the
  date of the solar day running now: the day rolls over at solar midnight
  (the sun's lowest point), not at the clock's midnight. It is the local
  date of sun.sun's `next_midnight` (the next solar midnight, an ISO time)
  minus 12 hours (`solarDate()` in core/30-calendar.js), so a night belongs
  to the day it began in, whether solar midnight comes before or after the
  clock's; a `next_midnight` already past (before the entity moves it on)
  counts from a day later. When the entity has no usable `next_midnight`
  (missing, invalid, more than two days away; sun.sun unavailable while Home
  Assistant restarts), the card keeps using the last usable one it saw (in
  memory, never stored; rolled forward a day at a time for up to two days),
  so the date does not jump back to the clock's for a moment; the clock's
  date applies only when the card never had one. Nothing reads the clock's
  hour.
- **Without a usable location** (`SF.homePlace` null) in a hass that has
  a `config`, `sunOf()` in card/20-card.js gives the clock sun (below)
  even when the sun entity is there: Home Assistant computes that entity
  for the location it is given, 0° N 0° E when none is set. With a
  location nothing changes: the entity first, else the computed sun.
- **Without a sun entity** (missing, or `unavailable`/`unknown`), `sunOf()`
  in card/20-card.js stands in a sun computed from `hass.config.latitude`
  and `longitude` (`SF.sunAt` in core/10-sky.js: `elevation`, `rising`,
  `next_midnight`), which the phase, `rising` and the date read like the
  entity's; `_sc.sunComputed` says so, and such a card re-reads it once a
  minute (`_sunWatch`). Without a usable location (`SF.homePlace`:
  latitude or longitude not a finite number, or both exactly 0) the clock
  sun stands in (`SF.clockSunAt`: a fixed day, elevation 45° · sin(π (t −
  7) / 12) for the local clock time t in hours: sunrise 07:00, noon 13:00,
  sunset 19:00, solar midnight 01:00, `rising` from 01:00 to 13:00,
  `next_midnight` the next 01:00), through the same path (`computed` and
  `_sc.sunComputed` true, `_sc.sunClock` true, the same minute watch); its
  clock reads are the only entries of the clock scan's allow-list
  (tests/unit/clock.test.mjs). A hass without any `config` (not Home
  Assistant's) keeps the old behaviour (the afternoon, or night for
  `clear-night`). Without any weather entity the
  scene's condition is `sunny` or `clear-night` (`_sc.noWeather`) and the
  strip says "No weather entity".
- **Shows that take turns.** When several shows are due on a date (main
  days on the same date, or lead-ups or afterglows as near to their main
  days), each window plays one of them, in turn by id: in the first window
  after the page opens one chosen at random (`TURN.rng`, `Math.random`; the
  tests give their own), kept in `TURN.at`, then the next after the one the
  last window played (`TURN.at` in core/80-seasons.js; in memory, never
  stored; a window cut short passes the turn on too). On a date without a
  holiday the everyday shows whose weather holds do the same. A show whose phase
  gate is closed, or whose file is not here, is passed over for that
  window; a running window goes on while its show is among those due
  (`dueOwn`), whoever's turn it is. The turn passing on is not a change of
  what is due: the next show comes after the rest (at once without
  breaks). All their files are loaded; a look waits only for the file of
  the show it picks.
- **Without breaks** (`breaks: false`, the default) the next window starts
  at the usual start delay (about 1.8 s, `SHOW.pauseMs`) after one ends,
  with no cool-down. **With breaks** (`breaks: true`) a **rest** of
  `break_minutes` (default 3, a whole number from 1 to 99) follows each
  window. Only weather-tied decoration stays on screen between windows (the
  snow caps). When nothing is due, the scheduler looks again after the rest,
  or after 3 minutes without breaks (`SHOW.idleMs`). `seasonal_run` and
  `seasonal_pause` are no longer read. `SHOW.MINUTE` (60000) is the length
  of a minute of `play_minutes` and `break_minutes`; only the browser
  suites change it.
- **An idle card reacts at once.** While no window runs and a look is
  pending, the card's state updates (`set hass`, which also follows a
  preview change) are compared with what was due at the last look
  (`SHOW.due()`): the show resolved now, its part and day, whether its phase
  gate lets it play, and the phase of the day. When that changed and a show
  may play now, the next look comes forward to the usual start delay (about
  1.8 s), with breaks still not within 60 s of the last window's end
  (`SHOW.nudge()`).
  So snow brings the snowman within seconds, a date that rolls into a
  holiday (sun.sun moving `next_midnight` on at solar midnight) starts its
  show, the next day of a story starts at once, and a part limited to some
  phases (or a scene of its own, like Santa from dusk on 24 Dec) starts soon
  after its phase begins. A change of weather or temperature that leaves
  the same show due does not: the pause stays. Nothing is requested and
  nothing is stored; a change while a window runs never starts a second
  window (the window's own checks between sequences handle it), and when the
  window ends with something else due than what it played (the date moved
  into a holiday while the snowman played), the next look comes after the
  60 s cool-down (with breaks; at once without) instead of the rest.
- Before a window the show's file must be here: the scheduler loads it and
  waits (see "Show files"). A show whose file cannot be loaded is skipped
  like a date without a show, and the next look comes after the pause.
- A hidden tab stops everything at once. When the tab comes back, a fresh
  window starts about 1.8 s later; with breaks, at most once a minute after
  the last window ended (so quick tab flicks don't replay it). The same rule applies
  when the card reappears after you navigate away and back.
- Santa passes alternate the side he enters from and start on a random one of
  the three top platforms on that side (see "The keep-clear zone"), so the
  loop does not look like a replay.

## Show files

`src/core/85-loader.js` (`LOADER`) loads the show files; the rules are in
`docs/DECISIONS.md`, "Show files".

- **Where:** `showUrl(import.meta.url, id)` (pure, unit-tested): the file
  `skyfolk-show-<id>.js` (`NAMES.showFile`; the dev build's
  `skyfolk-dev-show-<id>.js`) in the core module's own folder, with the same
  query string (the Marketplace's cache tag or a manual `?v=`), the hash
  dropped: the same rule as the self-test (`selfTestUrl`). So it works from
  `/local/skyfolk/`, from a Marketplace install and in the test server, and
  YAML-mode dashboards need no extra resource entries.
- **Which calendar:** the core knows a show from its calendar facts without
  its file (`fromFacts`: a season with `loaded: false`): the everyday
  shows from `SHOW_FACTS`, a holiday once its calendar's file is in (see
  "Calendar files"); the resolver, the switches and `seasonal_preview`
  work on those. A show file's
  `defineSeason` fills in the season the core already knows (its facts must
  be the same; both come from one build) and sets `loaded`.
- **When:**
  - before a window: `SHOW.play()` loads the due show's file and waits; a
    newer `play()` or `stop()` meanwhile wins;
  - at the end of a window (`LOADER.ahead`): the show due at the next look
    and the one due after the next solar midnight are preloaded (a holiday's
    lead-up, day and afterglow are one file), so a dashboard left open gets
    a newly due show without a reload; then the painted sprites of every
    other show are released (painted again on their next use);
  - everyday shows (weather moments) switched on whose weather holds: only the
    one whose turn it is, before its window (`LOADER.forPick`; when its file
    does not come, the next ones, one after another), and the next one at the
    end of a window; their weather condition is in the calendar facts, so the core knows
    when one is due (and puts the snow caps up) before its file is here;
  - `sf_preview`, `seasonal_preview`, `playSeasonal(id)` and the self-test:
    the show they name, first;
  - never with reduced motion (unless forced), `seasonal: false` or a
    hidden tab (`LOADER.wanted`); the self-test loads its show only when
    shows may play.
- **After a load** the scheduler looks again: the card must still be on
  the page (and seasonal, for an automatic look), and the show is resolved
  afresh (the date, the weather, the config may have changed meanwhile).
  A newer `play()` or `stop()` wins; a `playSeasonal(id)` that does not
  start keeps the schedule armed.
- **Once:** one `import()` per show and page; calls while it loads share it.
- **Retries:** a file that cannot be fetched is skipped, the sky is
  untouched, and it is tried again at a later look, no sooner than 1, 5 and
  15 minutes after the first, second and third failure; after the fourth,
  not again until the next day or a reload. Each retry adds
  `sf_retry=<n>` to the address (a browser keeps a failed module import),
  keeping the cache tag.
- **Version check:** a show file's `version` must equal the core's
  (`VERSION` plus the dev build's stamp, so a dev show file of another
  commit is refused too). Another version is refused: none of its code
  runs, shows of that version stay off until the page is reloaded with
  matching files, and the sky is kept.
- **Broken files:** a file that is not valid code (a `SyntaxError` from the
  import), throws while it runs, or defines another show or none is off for
  the page's life, silently.
- **A show that throws while it plays** is off for the page's life too
  (`LOADER.crashed`), with one console line. An error after its window was
  stopped or its card left the page, or a scene's own stop, does not count.
- **The toolkit:** the default function gets `kit()` (the core names the
  shows and helper files of this build use, written by the build), the
  names of the helper families the file names, and a `defineSeason` that
  accepts only that file's show.

Console lines (`console.warn`, once each per page; the dev build's prefix is
`Skyfolk dev:`):

```
skyfolk: could not load skyfolk-show-craciun-ro.js (next to the card); that show is skipped and tried again later
skyfolk: skyfolk-show-craciun-ro.js is from version 0.1.0, this card is 0.1.2: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)
skyfolk: the show craciun-ro stopped with an error (x is not a function); it stays off until the page is reloaded, the sky and the other shows go on
```

Test hook: `__test.LOADER`, `__test.showUrl`, `__test.helperUrl`,
`__test.loadShow(id)` (a Promise of `true` once the show's code, and its
helper files, are here), `__test.kit`, `__test.SHOW_FACTS` (the core's
own facts: the everyday shows'), `__test.CALENDARS` (below),
`__test.factsOf`, `__test.fromFacts`, `__test.TOOLKIT` (the core's toolkit
plus every helper family loaded so far).

## Calendar files

Every holiday's calendar facts are in its calendar's file,
`skyfolk-calendar-<calendar>.js` (`NAMES.calendarFile`; the dev build's
`skyfolk-dev-calendar-<calendar>.js`), next to the core: one per key of
`CULTURES` (docs/DECISIONS.md, "Show files"). The core keeps the everyday
shows' facts (`SHOW_FACTS`), the calendars (`CULTURES`, `CALENDAR_ORDER`,
`CULTURE_COUNTRY`) and the old ids. `CALENDARS` (`core/85-loader.js`):

- **Where:** `calendarUrl(import.meta.url, calendar)`, the same rule as a
  show file (`showUrl`): the core's folder and query string, `sf_retry=<n>`
  on a retry.
- **Which:** `calendarsOf(cfg)` (`core/80-seasons.js`, pure), the calendars
  a card follows (`culturesOf`: `shows.cultures`, a 0.3.0 card's Romania,
  else the home's calendar; either half counts), and every calendar when
  `unknownIds(cfg, picks)` names a show no loaded file knows (a hand tick
  in `shows.holidays`, an old `seasons:` entry, `seasonal_preview`, the
  id of `playSeasonal(id)` or of `sf_preview`): its calendar cannot be told
  without the files. `CALENDARS.forCfg(cfg, picks)` loads them (→ a Promise
  while one is loading, else null); `CALENDARS.card(o, picks)` does so for
  a Skyfolk card when it may request files (`LOADER.wanted`: not with
  `seasonal: false`, reduced motion unless forced, or a hidden tab; a dev
  card waiting for its rival check asks nothing either).
- **When:** a card asks on start (`_start`), on every state update once
  connected (cheap: a few lookups once the files are in; the home's
  country arrives with the first `hass`) and on a new config;
  `SHOW.play()` waits for them before it picks a show, while one is
  loading, also one asked for during the wait (a config change, a pick),
  at most `SHOW.FACTS_WAIT` (8 s): then the sky and the everyday shows go
  on, and a late file's holidays join when it comes in. The today card
  asks for the calendars of the card it reads (its settings, as
  `todaySource` takes them), reduced motion or not, never in a hidden tab
  (the tab coming back asks). The editor's shell waits for every file
  (`CALENDARS.all()`) before it mounts the editor; the self-test runs after
  them too. An address that names a show no loaded file knows
  (`parseUrlPreview`'s `later`, kept in `URLP_LATER`) loads nothing by
  itself: a Skyfolk card that may request files takes those names as picks
  (`CALENDARS.card`), so every file is loaded once, with the show files'
  gates; the address is read again as each comes in (`calendarsArrived`),
  and a name still unknown once every file is in is ignored with the usual
  `sf_preview ignored` line.
- **Taken in:** the version is checked (a line of its own for each
  file); the file must be valid code, name its calendar and give a list of
  facts that can be read, else it is refused for the page's life (`off`,
  one console line per file). `addFacts` reads every fact first and adds
  all or none (a holiday in two calendars once; a show defined before its
  facts arrived stays), and keeps `SEASONS` sorted: the shows by id, then
  the entries by id. Then `calendarsArrived()` (`card/20-card.js`): the
  page address is read again if it waits for a name, the decorations follow
  (`DECOR.sync`: a holiday's snow caps), an idle scheduler looks again
  (`SHOW.nudge`), and the today cards and the open editors draw again. `CALENDARS.gen` counts the
  files taken in (the today card's memo).
- **A failure:** a file that cannot be fetched is said once and tried again
  with a show file's gaps (`LOADER.waiting`); its holidays are not known
  meanwhile, so they neither play nor show in the today card or the editor.
  The editor says so (`CALENDARS.missing()`, `missingCalendars`), lists
  no tick of a holiday as "not in this version" while a file is missing,
  asks for the file again as it draws (with the gaps), and draws again when
  it comes in. The sky and the everyday shows are unaffected.

```
skyfolk: could not load skyfolk-calendar-romania.js (next to the card); its holidays are skipped and tried again later
skyfolk: skyfolk-calendar-romania.js is from version 0.3.2, this card is 0.3.3: its holidays stay off until the page is reloaded with matching files (…)
skyfolk: skyfolk-calendar-romania.js is not a valid calendar file (a calendar fact without an id); its holidays stay off until the page is reloaded
```

Test hook: `__test.CALENDARS`, `__test.calendarUrl`, `__test.calendarsOf`,
`__test.unknownIds`, `__test.addFacts`. The unit tests' `env.mjs` loads every
calendar file before the show files (`SF_NO_CALENDARS=1`: none, for
`tests/unit/calendars.test.mjs`); the mock page does too, except with
`lazy=1` (`tests/browser/calendar-files.test.mjs`).

## Helper files

`LOADER.helper(family)` (`src/core/85-loader.js`) loads the helper files;
the rules are in `docs/DECISIONS.md`, "Helper files".

- **Which:** a show file's `helpers` (written by the build). After the
  show file is imported and its version checked, each family that is not
  here yet is loaded, then the show's code runs with them. A family is
  loaded once per page (`LOADER.helpers`: family → its names) and shared
  by every later show; calls while it loads share one `import()`.
- **Where:** `helperUrl(import.meta.url, family)`:
  `skyfolk-helpers-<family>.js` (`NAMES.helperFile`; the dev build's
  `skyfolk-dev-helpers-<family>.js`) next to the core, with its query
  string, as a show file.
- **The families today:** `route`, `fireflies`, `tiles`, `wind`, `spots`,
  `trail`, `tree`, `sleigh`, `midnight`, `fireworks` and `eggs` (`dev/SEASONS.md`,
  "The toolkit"). `tree` and
  `sleigh` are named by `christmas-us`, and the test-only show
  `tests/fixtures/seasons/test-tree-sleigh.js` proves what no shipped show
  uses yet (candles, `treeDress`, `wrapsOn`, `sleighAway`, a stop placed at
  the tree's foot with a hand-over in person); their own unit and browser
  suites run on the fixtures build. `midnight` and `fireworks` are named by
  `silvester-de`, and `tests/fixtures/seasons/test-midnight-fireworks.js`
  proves the rest (the clock and its strike, falling confetti, the popper,
  every burst shape, the show's rocket picture, a near-white colour
  swapped) the same way. `eggs` is named by `ostern-de`, and
  `tests/fixtures/seasons/test-eggs.js` proves the rest (pastel and
  painted eggs, eggs falling from a flyer, cracked eggs and shells). They ship in `dist/` with the rest. The build warns about a helper file above 40 KB
  (`HELPER_WARN_KB`; a warning, not a failure).
- **Retries, version, broken files:** a show file's rules, kept per family
  (`LOADER.state` key `helpers:<family>`). While a family's file is
  missing, the show waits (not ready, not off; its imported module is kept,
  so only the helper file is asked for again); a family refused for its
  version or broken turns every show that needs it off the same way.
- Console lines, as for show files:

```
skyfolk: could not load skyfolk-helpers-route.js (next to the card); the shows that need it are skipped and tried again later
```

## Methods on the card element

| Method | What it does |
| --- | --- |
| `setPreview(overrides)` | Same keys as `preview:`. Takes effect at once and wins over the YAML block while set. It replaces the YAML block; the two are not merged. `null` or `{}` clears it. |
| `clearPreview()` | Same as `setPreview(null)`. The YAML `preview:` (if any) or the live data applies again. |
| `playSeasonal(id?)` | Starts one full active window now, ending a pause or replacing a running window. With an id (`"craciun-ro"`, or a beat: `"craciun-ro:lead:1"`), that season plays whatever the date and the `seasons:` switches. Without an id, the `seasonal_preview` season plays, or else the season active on the effective date (the preview `date`, or the date of the solar day running now, see "Schedule"). Returns a Promise: `true` when that window ends (or is stopped), `false` if nothing played. Nothing plays when the device asks for reduced motion or the tab is hidden. The show's file is loaded first, except on a card with `seasonal: false`: there only a show whose file is already loaded plays. After the window, the normal pause follows. |
| `runSelfTest(options?)` | Runs the live self-test on this page (see `tests/README.md`): loads `skyfolk-selftest.js` from the card's folder with the same query string (cache tag), loads the show file of the season it tests, shows a results panel and resolves with the JSON report (also `window.skyfolkSelfTest`). `{ panel: false }` skips the panel, `{ force: true }` runs the show checks despite reduced motion, `{ season: "snowman" }` tests that season (default: the one active now, else craciun-ro). Same as opening the dashboard with `?sf_selftest=1` (or `=force`, plus `&sf_season=<id>`). |

A `setPreview()` override lives on that element only. Home Assistant
re-creates card elements when you edit the dashboard or reload, and the
override is lost then; use the YAML `preview:` block for anything that must
survive a reload.

### Preview from the page address

For tablets and phones (no console, no quick YAML edits): add `sf_preview`
to the dashboard address, in the query or in the hash (Home Assistant
sometimes rewrites the query, so `#sf_preview=…` is the safer form):

```
http://homeassistant.local/<dashboard>/<view>?sf_preview=paste-ro:day:1,snowy,night,-5
http://homeassistant.local/<dashboard>/<view>#sf_preview=craciun-ro:lead:1,force
```

The value is comma-separated tokens in any order (case does not matter):

| Token | Means |
| --- | --- |
| `<id>[:lead\|day\|after[:index]]` | the season and beat, same grammar as `seasonal_preview`; at most one; optional (without it the effective date decides). A Romanian holiday's id from before 0.3.0 (`christmas`, `paste`) names its new show (`craciun-ro`, `paste-ro`), here and wherever the card takes an id: one table, `SHOW_ALIASES` in `core/80-seasons.js` |
| a weather state | `sunny`, `clear-night`, `partlycloudy`, `cloudy`, `fog`, `rainy`, `pouring`, `snowy`, `snowy-rainy`, `hail`, `lightning`, `lightning-rainy`, `windy`, `windy-variant`, `exceptional` |
| a phase | `night`, `dawn`, `morning`, `afternoon`, `dusk` |
| a band | `freezing`, `cold`, `cool`, `mild`, `warm`, `hot` |
| a number | the temperature in the weather entity's unit (`-5`, `21.5`, `7°`) |
| `YYYY-MM-DD` | the effective date for seasons (a season spec still decides which season plays) |
| `puddles`, `puddles:<0-4>` | force the puddles' level (`puddles` alone: 4, full) |
| `rising`, `rising:<0\|1>` | force the sun rising (`rising` alone: yes, with `night` the small hours) or setting (`rising:0`, with `night` the evening) |
| `noon`, `noon:<0\|1>` | force the hour after solar noon (`noon` alone: yes; the shows' `ctx.noon`), or any other time (`noon:0`); combine with `afternoon` for a whole scene |
| `last:<night\|dusk\|afternoon>` | force the phase the date ends in (the shows' `ctx.lastPhase`): `last:dusk` a day without a night, `last:afternoon` one without a dusk either; combine with that phase |
| `sky:<0\|1>` | the sky off (`sky:0`: no layer, no view variables, no puddles unless `puddles: true`; the strip and the shows stay) or on (`sky:1`), over the card's `sky` option; the PREVIEW tag says `sky 0` or `sky 1` (`sky` alone: on) |
| `force` | play even when the device asks for reduced motion (this page only; nothing is changed or stored) |
| `off` | alone: clear a remembered URL preview without reloading |

Separate parameters do the same, for readability: `sf_season`, `sf_weather`,
`sf_phase`, `sf_band`, `sf_temp`, `sf_date`, `sf_puddles=<0-4>`, `sf_rising=<0|1>`, `sf_noon=<0|1>`, `sf_last=<night|dusk|afternoon>`, `sf_sky=<0|1>`, `sf_motion=force` (each must be
of its kind). Only the first token of each kind counts; `sf_preview` comes
before the separate parameters, and the hash wins over the query for the same
parameter. Unknown or repeated tokens are ignored and listed once in a
`console.warn`; a malformed value never breaks the card.

- **Precedence:** URL preview > `setPreview()` > YAML `preview:` /
  `seasonal_preview`, key by key (a URL `condition` keeps a `setPreview`
  `phase`), on every card of the page. An explicit `playSeasonal(id)` still
  plays that id. It takes the same path as the other overrides (the merged
  `_overrides()`, `seasonFor()`), so the sky, the beat and the scheduler are
  the normal ones: the first window starts ~1.8 s after the card appears and
  repeats on the usual run/pause rhythm.
- **Remembered:** the address is read when the module loads, when a card
  connects and on `popstate` / `hashchange` / `location-changed`. An address
  without the parameter keeps the remembered preview (moving between views
  drops the query), in a module variable only: a full reload without the
  parameter is back to normal, `sf_preview=off` clears it at once.
- **On screen:** the strip's tag reads `PREVIEW <spec>`, e.g.
  `PREVIEW paste-ro:day:1 · snowy · night · -5°`, cut with an ellipsis on a
  narrow card (the full text is the tag's tooltip).
- With `sf_selftest` in the address the self-test owns the page: `sf_season`
  picks its season and the URL preview is ignored (and cleared).
- Test hook: `__test.parseUrlPreview(search, hash)` (pure),
  `__test.urlPreviewRead()`, `__test.urlPreview()`.

### Browser console on a real dashboard

The card sits several shadow roots deep (home-assistant → … → hui-root →
hui-view → hui-sections-view → hui-section → hui-grid-section → hui-card).
Paste this into the browser console (F12) on the dashboard view:

```js
// Find every Skyfolk card through the shadow DOM.
const skyfolkFind = (root = document, out = []) => {
  for (const el of root.querySelectorAll("*")) {
    if (el.localName === "skyfolk-card") out.push(el);
    if (el.shadowRoot) skyfolkFind(el.shadowRoot, out);
  }
  return out;
};
const card = skyfolkFind()[0];

card.setPreview({ condition: "snowy", phase: "night", band: "freezing" }); // force a sky
card.setPreview({ temperature: 34, humidity: 70, wind_speed: 5 });         // test feels-like
card.setPreview({ date: "2026-12-24" });   // Christmas's lead-up: the show starts in ~2 s
card.playSeasonal("craciun-ro");            // a full active window now, whatever the date
card.playSeasonal("craciun-ro:after:2");    // the last afterglow day
card.setPreview({ condition: "snowy", date: "2026-11-29" });   // no holiday, snow: the snowman
card.setPreview({ condition: "snowy", date: "2026-12-24" });   // snow caps on every card
card.setPreview({ condition: "sunny", band: "freezing" });     // Santa slips on the ice
card.clearPreview();                       // back to live data
```

## Preview page

`dev/preview.html` is a mock dashboard that loads the real card, with a
control sheet (condition, time of day, temperature, humidity, wind, options,
dark mode, a **Christmas preview** checkbox that sets
`seasonal_preview: craciun-ro`, and **Play show now**, which starts a
Christmas window; other seasons from the console, see dev/SEASONS.md).
The mock tiles carry `data-sf-perch`, so Santa treats them as cards. The
season context follows the mock weather, so every look below can be tried
there: pick a condition, time of day and temperature, tick Christmas preview.
The **Puddles** select forces the puddles' level (none, damp, small, medium,
full); "live" shows what the page has seen itself (the page's `hass` has no
`callWS`, so no history is asked there).

```sh
python3 dev/build-preview.py      # -> dev/preview.build.html (git-ignored), from src/
python3 dev/build-preview.py some/skyfolk.js   # from a given single-file build
```

An inlined module cannot load show or calendar files from next to itself,
so the script builds the card as one file with every show inside
(`node dev/build.mjs --single`, from `src/`; never shipped). That build
also carries every show's and every entry's calendar facts in its own
`SHOW_FACTS` and sets `CALENDARS_INLINE` (`core/80-seasons.js`): every
calendar counts as loaded, and no calendar file is requested (a unit test,
`tests/unit/facts.test.mjs`). A file given as the argument must be such a
single-file build: `dist/skyfolk.js` and `tests/.build/skyfolk.js` are
cores without their shows and calendars.

Open the built file in a browser (no server needed), or publish it as an
artifact. While working on the JS, you can also serve the repo root
(`python3 -m http.server`) and open `dev/preview.html`, which loads
`../dist/skyfolk.js` and its show files directly (run `npm run build`
first), or the test mock `tests/browser/mock/index.html`, which loads the
test build and its show files.

## Christmas looks by weather

All looks come from the season context, so `setPreview` / `preview:` forces
them. Santa wears one accessory at most; the rest combine. The table is the
shared `LOOKS.of(ctx)` (core/70-toolkit.js), the same for every character.

| Inputs | What you see |
| --- | --- |
| family rain (`rainy`, `pouring`, `hail`, `snowy-rainy`) | umbrella over his head |
| family storm (`lightning`, `lightning-rainy`) | umbrella, and he hurries (1.5× speed, quicker steps) |
| family snow (`snowy`) | snow on his hat and shoulders; snow caps on every card, with his footprint dents in them and a snow puff when he lands; snow dust trailing behind the sleigh |
| family exceptional (`exceptional`) | he hurries, as in a storm |
| band `hot` (not rain, storm or snow) | sunglasses |
| phase `night`, or family fog | a warm lantern glow around Santa and around the sleigh; at night golden sparkles trail behind the sleigh |
| band `freezing`, not snow | once per sequence, on a long enough card, he slips: steps stop, arms out, he slides on with a wobble, then walks on |
| any | 4-frame walk with a bob, landing squash, arms-up jump; the sleigh drops 1–3 gifts onto cards below its path |

Accessory precedence: umbrella (rain or storm) > snow > sunglasses. No
reindeer has a red or glowing nose. A character dressed through
`LOOKS.dress` with no sunglasses of its own (the carollers, the dancers)
sweats in the hot band instead: two small drops from the brow now and then.

Indoors (`docs/DECISIONS.md`, "Indoors"): a scene played only at things
indoors takes `LOOKS.of(ctx, { indoor: true })`: no accessory, no hurry,
slip, trail or breath, the glow at night only, sweat in the hot band. A walk
over the cards that stops at an indoor thing keeps the weather's look on
the way and steps in for the stop: give the stop `indoor: true` (a
`groupPass` stop, or `bringerPass`'s `stops`). Underneath, `LOOKS.inside(el)`
hides what the figure wears for the weather (`[data-look]` umbrella, snow,
shades) and stops its breath, `LOOKS.inside(el, false)` takes it out again,
and `LOOKS.within(els, beat)` does both round a beat of a show's own.

## The scrolling rule

Anything placed relative to the cards fades out while the page is scrolling,
and comes back after scrolling stops. Anything fixed to the screen ignores
scrolling.

- **Tied to cards** (measured positions): decorations (snow caps, puddles, the
  snowman, a season's `run.decorate` boxes), a character's card pass
  (`cardPass`: Santa), things that landed on cards (`dropOnCards`: gifts).
  Elements of the show overlay carry `data-sf-tied`.
  - Decorations live in one overlay (`#skyfolk-decor`, z-index 5)
    owned by `DECOR` (core/50-decor.js). It fades out within ~150 ms of the
    first scroll event. When scrolling has been quiet for 280 ms and that
    fade has ended (drawing with a GPU, its start can wait on the
    compositor; at most 1 s past it), the cards are measured once and every
    decoration is redrawn at the new positions (no build-up, the caps' dents
    dropped), fading back in. There are no layout reads while scrolling.
  - Decorations are also re-measured, fading out and in, on resize, when the
    tab comes back, when a card changes size without a scroll
    (ResizeObserver, plus a 4 s check for cards that move without resizing),
    and when a dialog closes. At the start of each card pass or flyby with
    drops they are re-measured too, and redrawn only if something moved.
    Decorations, routes and drop targets share that one measurement.
  - A character on the cards hops off at once on a scroll, a resize or a
    dialog opening. Flybys still follow. The next card pass in the window
    starts only after scrolling has been quiet for 280 ms and no dialog is
    open, so while you keep scrolling only flybys fly.
  - Things that landed on cards fade out on a scroll and do not come back.
    Drops still to come on that flight are cancelled.
- **Fixed to the screen** (paths in `vw`/`vh`, `data-sf-fixed`): flybys
  (the sleigh) and their trails, and a character's bottom-edge walk when no
  cards are found.
- **Dialogs**: `hass-more-info` (with an entity) and `show-dialog` hide the
  decorations and things on cards and end a card pass. `dialog-closed` (or a
  history `popstate`) brings the decorations back. Dialogs that use the
  browser's top layer (a modal `<dialog>`) are painted above both overlays
  anyway; this was checked in the test mock. Observed on HA 2026.11: the
  more-info dialog adds `more-info-entity-id=…` to the URL (a history entry),
  ignores an entity-less `hass-more-info`, and closes on `history.back()`,
  firing `wa-hide`, `popstate`, `wa-after-hide`, `closed`, `dialog-closed` on
  window in that order; the card needs only `popstate` / `dialog-closed`.
  HA's dialog manager has its own `popstate` listener while a dialog is open.
  The core keeps the open dialogs as a stack of tags (`DIALOG.tags`):
  `show-dialog` pushes its `dialogTag`, `dialog-closed` removes the dialog it
  names (else the element that fired it; one naming no open dialog removes
  the top one), so a dialog stacked on Home Assistant's card dialog
  (`hui-dialog-edit-card`, such as "unsaved changes") closing leaves
  `DIALOG.open` and `DIALOG.edit` true. A `popstate` removes every dialog but
  the card dialog at once; the card dialog is looked at 700 ms later
  (`DIALOG.EDIT_WAIT`, once HA has handled the Back) and ends if its element
  is disconnected or says it is closed (`_open`), its `dialog-closed`
  unheard; not found where it is looked for, it is kept.
- Scroll listening: `scroll` events neither bubble nor leave a shadow root,
  and Home Assistant's scroller may live inside one. So the card listens
  (passive) on every ancestor of the card, through shadow hosts up to the
  document, plus the window. A scroller that does not contain the cards,
  such as a side panel, is not on that chain and is ignored. `DECOR` attaches
  these listeners while any decoration exists; a show attaches them for its
  window. Both remove them when they end. (On HA 2026.11 the document itself
  scrolls; there is no scrollable ancestor.)

## The keep-clear zone

The shows keep the weather strip readable. The zone is the strip's
rectangle, measured from the card's own `ha-card` where it is on screen now
(so it follows its real height on desktop and phone, and a strip that
scrolls or is sticky), plus everything above it (Home Assistant's top bar),
across the whole width; its line `KEEP.y` is the strip's bottom (at least
the 56 px top bar) + 2 px. One source of truth in core/40-cards.js
(`keepClear`, `KEEP`), measured with every card measurement and at the
start of each window and flyby; moves read `KEEP` without layout reads.

- **A strip lower on the screen** (more screen between the top bar and the
  strip than under it, `stripLow()`): the shows play above it. The zone is
  then the top bar plus the strip and everything below it: `KEEP.y` is the
  top bar's line (58), `KEEP.under` the strip's top and `KEEP.floor`
  (`under` − 2) the line nothing card-tied reaches below (both `Infinity`
  when the strip is at the top). Platforms are the cards above the floor
  with room under the top bar; actors' keyframes are held above the floor
  too (`keepAbove()`), decorations reaching under the strip's top are not
  drawn, flybys keep above the strip with room for a trail (`FLY_TRAIL`)
  and gifts land on cards above it. A strip under the bottom of the
  screen is not on screen: only the top bar. See docs/DECISIONS.md.
- The strip is never a card (`perches()` skips the card's own subtree), so
  nothing stands or walks on it, wherever the dashboard puts it.
- Platforms (`platforms()`): characters and a season's decorations use only
  cards with `PLATFORM_ROOM` (64) px between their top and the line
  (`card.room`). The first row, ~16 px under the strip, is not one: the
  shows play on the second row and below. Fewer than two platforms (a
  layout with one row of cards in view): the cards wholly under the line
  stand in if there are two (`.standIn`): a season's decorations go on
  them (`DECOR.forDecor()`, `DECOR.cards` and a decoration's `pick` have
  them), a box reaching above the line lowered to it (onto the card), while
  characters never see them (`DECOR.forPass()` holds only platforms, so
  `cardPass`, `castPass` and a season's own placing find none): `cardPass`
  strolls along the bottom edge (fixed to the screen),
  `route()` leaves out cards with less than `PLATFORM_ROOM` (so a season's
  own pass falls back too) and `dropOnCards` lets gifts fall off the
  screen. Else none. `cardPass` also skips cards without room for the
  character plus what is pinned above it (`headroom()`: pinned pictures,
  the visible part of its glows, a turning rig's reach and a declared
  `data-sf-reach`).
- Turning rigs: when a show turns something under an actor through the run
  (`run.fx` / `run.move` with `rotate()` keyframes), `ShowRun` records the
  angles (`el.sfTurn`) and raises the actor's `data-sf-reach` to what the
  rig can reach over that sweep (`rigReach()`: every picture under the
  actor, turned about its `transform-origin`, nested turns composed, from
  inline styles). A turn that lifts the actor by no more than `KEEP_TOL`
  px (the body's slip or shiver) is no rig: the reach stays as it was, so
  jumps are not flattened for it. The check reports an actor with a turning
  rig and no `data-sf-reach` (one animated with `el.animate` directly, say).
- Decorations: a box reaching above the line is not drawn (`zoneBox(spec,
  card, line, under, lower)`), or lowered to it on stand-ins; the snow caps
  (weather, on every card) are exempt.
- The safety net (`ShowRun.move` / `fx` → `keepBelow()`, `keepAbove()`): an
  actor's `translate(px, px)` keyframes stay under the line; a jump's rise
  is flattened, a drop-in from the top of the screen starts under the strip
  and fades in, anything else is held at the line. Fixed actors and
  keyframes in `vw`/`vh` are left alone. The show's own things on its
  overlay moved by `translate(px, px)` keyframes (particles, notes,
  bubbles) are held the same way, their top at the line at most (measured
  from the element's own inline `top`, where `rise()` puts its picture),
  and so are particles a show puts anywhere in a decoration (measured from
  the inline tops up to its group, `decorTop()`); a move written as two
  translations is read as one (`foldTranslates()`). A `rise()` on the stage
  from below `KEEP.floor` comes from something fixed to the screen and is
  marked so itself. `puff()` holds its
  burst where its rise stays under the line; `rise()` in a decoration
  starts under the line and rises no higher.
- Flybys: `flyby()` lowers its path as a whole to pass under the strip
  (`clearPath()`), its glow's visible part included, unless the season
  passes `high: true`.
- The check (`zoneHits()` on `showRects()`): nothing overlaps the strip by
  more than `KEEP_TOL` (3) px, nothing card-tied reaches into the zone off
  the strip (above the strip's bottom, or below its top when the shows play
  above it), nothing is above the top of the screen, and no actor with a
  turning rig lacks a reach. `showRects()` counts actors with their pinned
  pictures and the visible part of their glows (a glow's gradient ends at
  `GLOW_R`, 35 %, of its size from the centre), everything else on the show
  overlay that paints (particles, a season's own elements: pictures,
  glows, anything with a background), decoration boxes and the particles
  and glows in decorations. An element with `data-sf-fixed` (or one
  `ShowRun` animated in `vw`/`vh`, which it marks so) is fixed to the
  screen: only the strip and the top of the screen apply to it. The
  browser conformance suite samples it for every part of every season;
  the live self-test samples it for 12 s ("clear"); `keep-clear.test.mjs` and
  `keep-clear-shows.test.mjs` (every show's main part, the strip lower
  down) cover the cases above. The sky's own layers (rain, the storm flash) are
  weather, not part of the show, and do not count.

## Design principle: the host stays idle

The card may be served by a small, low-power Home Assistant host. Everything here
runs in the browser, so client-side richness is fine: more elements, more
frames, bigger files. But a season must never add load on Home Assistant:

- no new entities, helpers or automations;
- no extra websocket or REST calls, no polling, no forecast requests; one
  exception, in the core, for puddles: once per page load
  `hass.callWS({ type: "history/history_during_period", … })` for the
  weather entity's last 4 hours (no attributes), never repeated or retried,
  not waited for (10 s timeout, a later answer is ignored), not made with
  reduced motion, `seasonal: false`, `puddles: false` or a hidden tab
  (core/55-puddles.js; a unit test allows exactly this one call in the core,
  the conformance suite checks the message);
- only what `hass.states` already delivers for the configured weather and sun
  entities (through the season context);
- the only thing the card fetches is its own show files, as static files
  from its own folder: a show's file when it is due, with the helper files
  it names (each once per page), once per page load (a
  file that failed is tried again a few times a day), none with reduced
  motion, `seasonal: false` or a hidden tab, and none while a show plays
  (the conformance suite checks this);
- everything in one release and one folder: the core, one file per show
  (all of a show's pixel art inside it), one file per helper family and
  the self-test; no external
  assets, no other hosts.

## Adding a seasonal show

See **[dev/SEASONS.md](SEASONS.md)**: one file per holiday under
`src/seasons/`, auto-discovered by the build (which turns it into
`dist/skyfolk-show-<id>.js`) and by the tests; the season object, the date rules, the three-part story, the toolkit
(`cardPass`, `flyby`, `dropOnCards`, `run.decorate`, `LOOKS`, `puff`, pixel
art), the content rules, testing and the live self-test descriptor.
`SEASONS` is also exposed as `customElements.get("skyfolk-card").SEASONS`
for experiments in the console. Shows never run with
`prefers-reduced-motion: reduce`. Users turn them all off with
`seasonal: false`, or one with `seasons: { <id>: false }`.

## Tests

`tests/README.md` has the commands and what each layer covers. In short:
`npm test` runs the unit tests (plain Node) and the browser tests (headless
Chrome on a mock dashboard, `tests/browser/mock/index.html`). Locally, run the
unit tests and the browser suites a change touches. The full run (unit tests
and the whole browser suite) is local: `npm run test:full` runs the GitHub
Actions workflow's steps and its shard plan (cut into one shard for every file and show where GitHub Actions has 40, 40 at a time with the GPU, the first 40 started 20 s apart after one build of the test builds)
as a plain script, and writes a summary and one log per shard
(`tests/README.md`, "The local full run"). Run it before a merge to `main`
or a release. GitHub Actions (`.github/workflows/tests.yml`) runs the same
thing only for merges to `main`: on a pull request to `main` or by hand,
never on a push to a `test/<name>` branch (that push only keeps the work on
GitHub). `main` changes only through a pull request whose "Skyfolk tests"
check passed, and a release tag is refused unless a successful run tested its
files.

<!-- builder: tests -->

**Agents run the tests quietly.** A run whose output an agent reads (a
coding agent, a builder, a script) uses `npm run test:unit:quiet` for the unit
tests and `npm run test:quiet -- <test files>` for the browser suites a
change touches (`SF_SEASON=<id>` and the other options work as usual; in a
holiday branch `SF_SKIP_BUILT_CHECK=1 npm run test:unit:quiet`). They run
the same tests with the same exit code and print only the totals and each
failure in full (its name, location, error and its file's output), not a
line per passing test. People keep the plain commands. `tests/README.md`,
"Quiet runs", has the list.

**Once after cloning: `npm ci` and `npm run test:setup`** (Playwright, the
only dev dependency, and its Chromium, the browser the browser tests run in
on GitHub Actions and in `npm run test:full`).

<!-- /builder -->

<!-- builder: privacy -->

**Once after cloning: `npm run hooks`.** It installs the pre-commit hook,
which raises a changed show's own version (`dev/SEASONS.md`, "version"), and
the pre-push hook
(`tools/pre-push` copied to `.git/hooks/pre-push`; no git setting changes),
which runs the privacy check (`tools/privacy-check.sh --commit`) on every
push, test branches included, and blocks the push on any hit: a private
address, a local host name, an e-mail, a path on somebody's machine, a
secret, a file that must not be in the repository or a word of your
`.privacy-local`, in the pushed files, in any line a new commit adds, in the
file names, the commit or tag messages, the names or the ref names, and any
author, committer or tagger e-mail that is not a GitHub noreply address
(`tools/README.md`, "Privacy check").

<!-- /builder -->

<!-- builder: tests -->

**Rule: every new season ships with tests in all three layers**, without
touching shared test code: `tests/unit/seasons/<id>.test.mjs` (its dates and
beats), `tests/browser/seasons/<id>.test.mjs` (its story on screen) and its
`selftest` descriptor (the live self-test). The generic conformance suites
(`tests/unit/conformance.test.mjs`, `tests/browser/conformance-*.test.mjs`)
check every season against the shared rules automatically. Extend the
regression baseline only if the sky itself changes (`npm run baseline`,
review the diff). Changes to shared code (core, toolkit, self-test) get tests
in the shared files.

<!-- /builder -->

### Test hook

The core module ends with one export, `export const __test = Object.freeze({...})`
(`src/card/99-test-hook.js`): references to the internals
(`SF`, `SEASONS`, `season(id)`, `CALENDAR`, `route`, `perches`, `zoneBox`,
`capShape`, the keep-clear helpers `KEEP`, `keepClear`, `zoneHits`,
`showRects`, `keepBelow`, `platforms`, `LOOKS`, `TOOLKIT`, `SHOW`, `DECOR`,
`CAPS`, `PUDDLES` with `PUD`, `PUD_RAIN`, `pudReplay`, `pudFromHistory`,
`pudLayout`, `pudStage`, `DIALOG`, `LOADER`, `loadShow`, the class, ...), nothing new
computed. A season's own internals (Christmas's sprites, the snowman's
frames) are `__test.season(id).internals`, once its show file is loaded: a
show's code is a block in its own file. Show files export only `version`,
`id`, `helpers` and their default function; helper files `version`,
`family` and theirs.

Why one frozen object rather than many named exports: a single, clearly
marked name keeps the module's surface obvious ("not an API"), and the
self-test receives exactly the same object, so tests and self-test cannot drift
apart. The object is frozen; the objects it points to (`SHOW`, `DECOR`) are the
live ones (the self-test's `force` swaps `SHOW.reduced` for its run and puts it
back). Home Assistant loads the file as a `type: module` resource and never
imports it, so the export has no effect there. It does mean the file must be
loaded as a module (it already must be; a classic `js` resource would now fail
on `export` and `import.meta`, and could not load the show files).

The tests never load `dist/`: they build `src/` into `tests/.build/`
(git-ignored) first (`writeTestBuilds()` in dev/build.mjs, `npm run
build:test`). Each test build is a folder like an install, the core with its
show and helper files and a copy of the self-test (`tests/.build/` also holds
`.inputs.json`, the stamp that lets the review tools reuse it: `tools/README.md`): `tests/.build/` (the shipped set),
`tests/.build/fixtures/` (plus `tests/fixtures/seasons/`) and
`tests/.build/dev/` (the dev build). `tests/unit/build.test.mjs` checks that
the committed files of `dist/` equal the build, the core and every show and
helper file (`SF_SKIP_BUILT_CHECK=1` skips that one test in holiday branches).

The unit tests import the module in plain Node: `tests/unit/env.mjs` installs a
tiny stand-in for the globals it touches (`window`/`document` listeners,
`HTMLElement`, `customElements`, the layer element, `<html>` style), then
loads every show file of the build (and so every helper file) through the card's own loader, so the
suites can reach each season's code (`SF_LAZY=1`: none). The
production file has no Node guards. Two behaviour-neutral edits were made for
testing: `route()` takes an optional random source as a sixth parameter
(default `Math.random`, so callers are unchanged), and the self-test loader
below. The regression baseline (`tests/fixtures/render-baseline.json`,
generated before these edits) proves the rendered output is unchanged; it
also still matched after the move to `src/` and the season refactor.

### Live self-test design

- The card holds only a ~12-line loader: with `?sf_selftest=` in the page URL
  (checked once per page, when the first card connects) or on
  `card.runSelfTest()`, it imports `skyfolk-selftest.js` resolved
  against its own `import.meta.url` (`selfTestUrl()`, a pure function with
  unit tests: same folder, same query string, so the Marketplace's cache tag
  or a manual `?v=` is carried over; the hash is dropped), and calls
  `run(card, __test, options)`. In `dev/preview.build.html` (the card
  inlined into the page) the self-test URL resolves next to the page and is
  not found; use the mock or the real dashboard.
- The self-test loads the show file of the season it tests first
  (`api.loadShow`), whether or not the show is due; its first check, "Module,
  self-test and show file versions match", fails when that file did not
  load (missing next to the card, or of another version).
- `SELFTEST_API` in the card must equal `API` in the self-test (now 6: the
  self-test asks `CALENDAR.resolveAll` for a date its show has to itself,
  as shows that share a main day take turns; 5: a show may be listed but not
  loaded yet); bump both when the hook changes in a
  way the self-test depends on. The first check reports a mismatch (usually
  a cached old file: the Marketplace adds its own cache tag; for a manual
  install bump `?v=`).
- The basics are the same for every season; the season checks come from the
  season's `selftest` descriptor (dev/SEASONS.md), for the season given by
  `&sf_season=<id>` (default: the one active now, else craciun-ro). Checks a
  descriptor does not ask for are left out (not SKIP).
- Real-HA lessons (HA 2026.11.2, desktop Chrome), each reproduced by a mock
  mode in `tests/browser/selftest-real-ha.test.mjs`: the layer is compared
  with `documentElement.clientWidth/clientHeight` (a classic scrollbar makes
  `innerWidth` wider; mock `scrollbar=classic`); every scroll-based step waits
  for the scroll event itself (up to 3 s; frames, and so scroll events, can be
  late in a window that is not focused) and reports SKIP "page did not
  deliver scroll events (background tab?)" when none comes (mock
  `scrolldelay=1000` / `never`); the more-info dialog is closed with
  `history.back()` while the URL carries `more-info-entity-id` (never
  otherwise, so it cannot leave the dashboard), then the entity-less event,
  then `closeDialog()` (mock `dialog=ha`, the default; `dialog=legacy` for the
  old behaviour; `dialog=stuck` for one nothing can close); the listener
  check counts only listeners added by the card's own file (HA's popstate
  listener of an open dialog is not one).
- Checks run in order, each with its own timeout and a list of prerequisites;
  a failed prerequisite turns dependants into SKIP, other checks still run.
  Waiting is cooperative: a timed-out check stops polling.
- Zero cost to the host: no websocket or REST calls, no entities; it reads
  `hass.states` already in the page. Read-only for the home: no clicks; the
  only dialog is the card's own weather more-info, closed again with
  `hass-more-info` without an entity (HA's dialog closes on it; HA's own
  `closeDialog()` is the fallback).
- It leaves the page as it found it: preview (method override restored, else
  cleared so the YAML `preview:` applies), the show it started is stopped and
  the normal pause is armed as after a window, scroll position, reduced-motion
  override, its own listener tracker, progress line; the panel goes when
  closed.
- The listener check wraps `addEventListener`/`removeEventListener` only while
  the show window runs, and only counts listeners the card's file adds (its
  URL is on the call stack) for the events the card uses on the card's
  ancestors and `window`. It stops any window already playing before it
  counts.

### The demo dashboard

`tests/browser/mock/index.html?demo=home|outside|gallery` builds a realistic
dashboard for screenshots and review (see "The demo look" in
`tests/README.md`). It lives in `tests/browser/mock/demo/`: `views.mjs` (the
rooms and cards as data), `cards.mjs` (one renderer per card type, strings
only), `icons.mjs`, `scenes.mjs` (the drawn camera pictures), `theme.mjs`
(Home Assistant's metrics and colours) and `index.mjs` (builds the DOM; the
gallery). To add a card type: write a renderer in `cards.mjs` that returns
`{ tag, html }` with exactly one `ha-card`, give it a default row count there,
and use it in `views.mjs`; the gallery picks it up by itself. The rules:

- each card is one `ha-card` in the open shadow root of its element inside a `hui-card`; no `ha-card` inside another except the vertical stack;
- `ha-card` clips its content (`overflow: hidden`), has no shadow, and nothing sits outside it: card tops are the stage;
- cards are 6 or 12 grid columns wide (a 3-column card is under the card's 80 px minimum); a heading is never a card, whatever its height (the core leaves out the `ha-card` of a `hui-heading-card`);
- read the card's heading and top bar variables (`--ha-heading-card-title-color`, `--app-header-*`) with fallbacks and never set them;
- invented names only, no brands, places or clock times; no network, no binary files, no animation.

## Releasing

A release is a tag `vX.Y.Z` pushed to GitHub; `.github/workflows/release.yml`
checks it and publishes the release with every `.js` file of `dist/` (the
core, every show file and the self-test) and `skyfolk.zip`, the same files
at the ZIP's root, checked against the build before it is attached
(`DECISIONS.md`, "Names, files and release"). Its header
lists the steps (version in two places, `CHANGELOG.md`, build, commit, a
pull request to `main` with a green "Skyfolk tests" check, merge, tag the
merge on `main`). The release workflow runs only the unit tests itself, in
the same 20 shards as a pull request (both call
`.github/workflows/unit.yml`, their one definition), and refuses the tag unless a successful "Skyfolk tests" run tested its files
(that commit, or one with the same tree, such as the merge of an up-to-date
pull request). A beta may be tagged on a `test/<name>` commit once a run
of "Skyfolk tests" started by hand on that branch passed. A tag whose release already exists fails; a
published release is never replaced or deleted (`DECISIONS.md`, "Release
cadence"): fix it with the next version. A tag `vX.Y.Z-beta.N` publishes a
pre-release.

## Dev build

`npm run build:dev` writes `dist-dev/skyfolk-dev.js`, its show files
`dist-dev/skyfolk-dev-show-<id>.js`, its helper files
`dist-dev/skyfolk-dev-helpers-<family>.js`, its editor
`dist-dev/skyfolk-dev-editor.js` and `dist-dev/skyfolk-dev-selftest.js`
for the test channel (`DECISIONS.md`, "Release and test channels"), and
removes dev show and helper files it no longer builds. `dist-dev/` is git-ignored: it
is never committed and never part of a release (the release workflow
attaches only the files in `dist/`, and the Marketplace looks only at
releases and `dist/`).

It is the same code as `dist/skyfolk.js` and its show files. Every name the card puts on the
page comes from one table, `src/core/01-names.js`; the build rewrites two of
its lines (`CHANNEL` picks the dev table, `BUILD_STAMP` gets the commit).
What differs:

| | release | dev |
| --- | --- | --- |
| card type | `custom:skyfolk-card` (+ alias `custom:weather-background`) | `custom:skyfolk-card-dev` (no alias) |
| card picker | "Skyfolk" | "Skyfolk (dev)" |
| console banner | `Skyfolk 0.1.2` | `Skyfolk dev 0.1.2+<short commit>` (`-dirty` with uncommitted changes, `+unknown` without git) |
| warnings and errors | `skyfolk: …` | `Skyfolk dev: …` |
| page element ids | `skyfolk-layer`, `skyfolk-show`, `skyfolk-decor` | `skyfolk-dev-layer`, `skyfolk-dev-show`, `skyfolk-dev-decor` |
| CSS keyframes, SVG masks | `sf-…`, `wbs-glow`, `sf-cap-N` | `sf-dev-…`, `sf-dev-glow`, `sf-dev-cap-N` |
| self-test | `skyfolk-selftest.js`, `window.skyfolkSelfTest`, panel `sf-selftest-panel` | `skyfolk-dev-selftest.js`, `window.skyfolkDevSelfTest`, panel `sf-dev-selftest-panel` |
| visual editor | `skyfolk-editor.js`, elements `skyfolk-card-editor`, `sf-form`, `sf-show-list` | `skyfolk-dev-editor.js`, elements `skyfolk-card-dev-editor`, `sf-dev-form`, `sf-dev-show-list` |
| show files | `skyfolk-show-<id>.js`, version `0.1.2` | `skyfolk-dev-show-<id>.js`, version `0.1.2+<short commit>`: the dev core accepts only show files of the same version string (two `-dirty` builds of one commit, or two `+unknown` builds, cannot be told apart: deploy from a clean, committed tree) |

The dev self-test is a copy of `dist/skyfolk-selftest.js` made by the build:
the self-test takes every page name from the card it tests (`__test.names`,
`__test.ids`), so the dev copy finds only the dev card's elements. Its
"No errors thrown" check counts only errors from the module of the card
under test (by its address) or from the self-test file, and messages with
that build's prefix, so the other build's errors do not count.

Shared on purpose: the `sf_*` address switches (each build acts only on its
own cards, and the two never draw on one view, so `?sf_selftest=1` runs the
self-test of whichever card is on the view); the `data-sf-perch` marker
(only read); `window.customCards` (one entry each) and `window.customStrategies`
(one entry: the ready-made dashboard); Home Assistant's CSS
variables on `<html>` (both set the same values; a build leaving the page
does not remove them while the other build's sky layer is there).

**The refusal.** A dev card draws nothing (no sky layer, no strip overlay, no
show; `playSeasonal()` resolves false) while an element `skyfolk-card` or
`weather-background` is placed in the same dashboard view: its `hui-view`,
searched through shadow roots. Its strip says "Skyfolk (dev) is off: this view
also has the release card". Both modules being loaded (as on every dashboard)
is not a reason: only a release card on the view is. The check runs when the
card is attached, again 300 ms later (HA attaches the cards one by one; the
dev card draws only after that check), and every second while it is attached,
so it stops when a release card is added and starts when the release card
goes. A dev card that was drawing and is attached again (a view re-render,
edit mode, a card moved) carries on at once, like the release card: no
teardown, the same sky layer. The checks pause while the tab is hidden and
run again as soon as it is shown. Outside a dashboard view (the card
editor's preview in its dialog) the card has no `hui-view`, so the whole page
is searched, from the document body: a release card on the dashboard behind
the dialog then counts. The search stops after 20000 nodes; a release card
beyond that on a very large view is not seen. The release card never checks
anything.

The test build of the dev build (the folder `tests/.build/dev/`: the core,
its show files and its self-test) carries the fixed stamp `+test`, not the
commit, so the tests do not depend on git.

## Deploying the dev build to a test channel

For trying a change on a real Home Assistant without touching the release
install. One-time setup on that Home Assistant: a folder
`www/skyfolk-dev/` in its configuration folder (served as
`/local/skyfolk-dev/`), a dashboard resource
`/local/skyfolk-dev/skyfolk-dev.js?v=1` of type **JavaScript module**, and a
separate test dashboard whose views carry `custom:skyfolk-card-dev` and
never `custom:skyfolk-card`. The release install, its resource and the
everyday dashboards are left alone.

Each deployment:

1. `npm run build:dev` from a clean, committed tree, so the banner names a
   commit (`+<short commit>`, not `-dirty`).
2. Open file access to the configuration folder (for example a file-sharing
   add-on), only for the deployment.
3. Empty the folder `www/skyfolk-dev-prev/` (create it the first time) and
   move every file of `www/skyfolk-dev/` into it, then copy every
   `skyfolk-dev*.js` file of `dist-dev/` (the core, the editor, every show
   and helper file and the self-test) into `www/skyfolk-dev/`. All of them, every time: the dev
   core refuses show and helper files of another commit.
4. Compare checksums of every copied file with `dist-dev/`
   (`Get-FileHash` on Windows, `sha256sum` elsewhere); they must match.
5. Bump the resource's number (`?v=2`, `?v=3`, …) under **Settings →
   Dashboards → ⋮ → Resources**.
6. Open the test dashboard with `?sf_selftest=1` (`=force` on a device
   with reduced motion): the console banner shows the new commit, and the
   self-test must pass.
7. Close the file access again.

**Rollback:** if the self-test fails or the card misbehaves, empty
`www/skyfolk-dev/`, copy every file of `www/skyfolk-dev-prev/` back into
it, bump `?v=` again and reload.

## Known limitations

- Dialogs are detected through Home Assistant's events (`hass-more-info`,
  `show-dialog`, `dialog-closed`, `popstate`). A dialog or overlay opened any
  other way is not detected. The decorations (z-index 5) and the show (z-index 6)
  are at body level, so they could be drawn over a non-top-layer overlay
  until the next scroll. Dialogs in the browser's top layer are always
  painted above them.
- If a dialog never fires `dialog-closed`, the decorations stay hidden and
  card passes stay out until the next history `popstate` or `dialog-closed`
  event. Home Assistant's card dialog is the exception: only its own
  `dialog-closed`, or a `popstate` after which its element is seen
  disconnected or closed, ends it; while it is open nothing card-tied shows on the
  dashboard behind it, as before.
- Positions are measured at the start of a pass and after a scroll settles.
  A card that moves without resizing is followed by the decorations within
  4 s, but a character and things on cards already placed are not moved.
- A decoration whose card scrolls under the header or out of view is not
  drawn until its card is back (it keeps its state, e.g. the snowman's stage).
- A view's own background image (its `background` setting, which Home
  Assistant draws in `hui-view-background` with an inline
  `--view-background`) covers the sky, and the card never overrides it
  (docs/DECISIONS.md, "The sky"). While it covers the sky (it fills the
  whole view, opaque, at full opacity, an opacity of 0 included, which
  Home Assistant paints in full; not a picture at Fit view or Original
  without repeat, a `var(...)`, or a colour below full alpha) the sky
  pauses like a hidden tab: the layer is not drawn, so it runs no
  animation and no lightning, and the top bar and headings keep the
  theme's colours; the shows, decorations, puddles and the strip go on.
  `core/78-view-background.js` holds the rule (`viewHasBackground` for
  the configuration, `bgTextCovers` reading a CSS background value as the
  shorthand without layout, `bgCovers` for the page's inline
  `--view-background`, `pageViewBackground`, shared with the editor) and the
  watcher `VIEW_COVER`: one bounded search from the `hui-root` shadow root
  (at most 5000 elements) when a card starts and when the address changes
  (`popstate`, `hashchange`, `location-changed`), then a
  `MutationObserver` on that one element's `style`; a `hass` update only
  checks that the element is still on the page (a new search at most
  every 2 s if it was replaced); the observer goes with the last card.
  Nothing is written. The visual editor says so in its Sky section, with
  a "What can I do?" tooltip (dev/EDITOR.md, "Sky (fold-away)").
- Caps sit above the card tops and straight across; on strongly rounded
  corners the tapered ends overhang a little.
- Looks are fixed per sequence (from the context at its start); a weather
  change mid-sequence shows from the next sequence on. The caps follow the
  weather at once; a decoration with `keep()` (the snowman) leaves at once.
- A show whose file cannot be loaded (missing, of another version, broken)
  is skipped without a visible sign; only the console says so, and the
  self-test's first check for the season it tests.
- Caps follow the season resolved for the card (date, preview, switches), not
  a window started with `playSeasonal(id)` on another date.
- In `dev/preview.html` the control sheet (z-index 6) covers the show; collapse
  it with **Hide** to watch.
- The keep-clear zone is everything above the strip's bottom: a dashboard
  that puts the weather card lower down leaves the cards above it to the
  sky only. A layout with a single row of cards in view gets the
  bottom-edge stroll instead of card passes. The safety net cannot read
  keyframes in `vw`/`vh` or `calc()`, nor see a pinned rig rotate (seasons
  declare `data-sf-reach`); things a season moves that are not actors
  (particles, bubbles) are the season's to keep under `KEEP.y`.
