# Decisions

**Wording:** the public word is **show** ("18 shows"). In the code and the developer guides one show is a `season` (`defineSeason`, `seasons/<id>.js`); the two words mean the same thing.

The decision log of the card: what was decided, and why. It is the source of truth for design rules and product rules. Open work is in `BACKLOG.md`; how to build, test and add a holiday is in `dev/DEVELOPER.md`, `dev/SEASONS.md` and `tests/README.md`.

The card is **Skyfolk** everywhere: repository `skyfolk`, shipped file `dist/skyfolk.js`, card type `custom:skyfolk-card`. The old working name survives only as an alias (see "Names, files and release").

## What the card is

1. **A living sky.** It paints the whole dashboard background from the weather entity and the sun: condition, temperature and time of day. A slim strip at the top shows condition, temperature and "feels like".
2. **Shows.** There are 18 today. On and around holidays, small original pixel-art characters play short stories on the dashboard cards themselves; the cards are platforms seen from the side.

## The sky

- **Palette model.** Sky = base colour of the condition family, mixed with a temperature band, mixed with the time of day (RGB mixing). The same rain looks different at 1 °C, 10 °C and 30 °C.
- **Condition families:** clear, partly cloudy, cloudy, rain, storm (lightning), snow, fog, exceptional. Sleet (`snowy-rainy`) and hail count as rain.
- **Temperature bands** on the feels-like temperature (Steadman apparent temperature, the Australian Bureau of Meteorology form, from temperature, humidity and wind; falls back to the plain temperature): freezing ≤ 0, cold 0–8, cool 8–16, mild 16–24, warm 24–30, hot > 30 °C, with a small hysteresis.
- **Time of day** comes from the sun entity (elevation and rising), not from the clock.
- **Technique:** CSS only, transform and opacity animations, no images, no video. On dark skies the card switches headings and the top bar to light text through theme variables, and restores them when the view is left.
- **Lightning is weather.** The storm sky's own flash stays. The rule "nothing flashes" (below) applies to what the shows add.
- **"Snow" means "snowing now".** Only the weather entity's current state is read. Snow lying on the ground is not known to the card yet (see `BACKLOG.md`).
- **Home Assistant 2026.11** paints an opaque backdrop behind panels; the card also sets `--ha-panel-background` to transparent while it is on screen and removes it when it leaves. The live self-test names the variable if a future release adds another backdrop.

## Design principle: the host stays idle

"Light" means light on the Home Assistant host, not on the client. Everything runs in the browser, so client-side richness is acceptable: more elements, more frames, a bigger file. A show must never add load on Home Assistant:

- no new entities, helpers or automations;
- no extra requests (no forecast, history or polling);
- nothing stored (no browser storage, no memory of earlier days: no "first snow");
- one self-contained shipped file, no external assets.

## Rules for every show

- **Nothing flashes** and there are no full-screen brightness changes.
- **Taps pass through.** Overlays never take pointer events.
- **Reduced motion:** nothing plays when the device asks for reduced motion.
- **Hidden tab or leaving the view** stops everything and removes the overlays.
- **Scrolling rule:** anything tied to card positions fades when scrolling starts and comes back, re-measured, when it stops; nothing is measured while scrolling. Things fixed to the screen (flybys) ignore scrolling.
- **Dialogs:** card-tied things hide while a Home Assistant dialog is open and return when it closes.
- **Keep clear of the weather strip.** The strip's rectangle and everything above it are a keep-clear zone. Only cards with enough room under it carry characters and decorations, so shows play from the second row down; jumps are flattened under the line; flybys are lowered. Snow caps are exempt. Conformance tests and the live self-test check it.
- **Fallback:** when fewer than two usable cards are found, characters walk along the bottom of the screen instead.

## Content rules

- **Always a character,** unless showing it would be offensive. Then a stand-in from the tradition (pilgrims, swimmers, the chariot without its rider), never one that could be mistaken for the figure left out.
- **No clergy, no sacred figures, no copyrighted characters, no real people.** All art is original pixel art embedded in the file.
- **A holiday is a small story over several days,** not a one-day doodle: a lead-up (two days by default), the day, an afterglow (two days by default).
- **Shows react to the real weather, daylight and temperature** (umbrellas in rain, snow on hats and snow caps on cards, lanterns at night and in fog, sunglasses in heat, a slip on ice).
- **Every holiday must work in every weather, anywhere.** Someone can switch a holiday on in the other hemisphere, in the far north or in the mountains; snow on a "summer" holiday and heat on a "winter" one are normal inputs. Nothing may assume the weather from the calendar.
- **No hemisphere option.** The card depends on the sun's position, the current weather and the temperature, not on the season of the year.

## Calendar

- **First set: a Romanian calendar with 18 shows:** 17 holidays and a snowman, which is built whenever it snows on a date without a holiday. Orthodox Easter. The holidays: Moș Nicolae, Ignat, Christmas (carollers before, Capra and Ursul after), Anul Nou, Boboteaza and Sf. Ion, Dragobete, Mărțișor and Babele, 8 Martie, Florii, Paște, 1 Iunie, Rusalii, Sânziene, Sf. Ilie, Sf. Maria, Sf. Andrei, 1 Decembrie.
- **Overlap rule:** the day itself beats a lead-up, which beats an afterglow; then the nearer day; then the season's `priority`; then its id. An afterglow is cut as soon as the next holiday's lead-up starts. A holiday must never lose its whole day to another (a conformance rule): 1 Iunie has priority 1 and Rusalii 0, so 1 Iunie keeps its day when they meet.
- **Season ids start with a letter** (`opt-martie`, `unu-iunie`).
- **Going global is the direction:** pick-and-choose holidays for many cultures, with templates that pre-select a set for a culture or region. Not built yet.

## Schedule

- Today: about one minute of show, then a three-minute pause (`seasonal_run`, `seasonal_pause`); the first window starts about 1.8 s after the card appears; returning to a hidden tab starts a fresh window at most once a minute.
- Decided, not built: the loop runs continuously by default; a toggle turns pauses on, and then the two timers apply (see `BACKLOG.md`).

## Structure

- **Source of truth is `src/`:** `header.js`, `core/` (version, sky, art, calendar, cards, decorations, show engine, toolkit, season registry, schedule), `card/` (the element, the address-switch preview, the self-test loader), `seasons/<id>.js`.
- **Shipped files live in `dist/`:** `dist/skyfolk.js` (built) and `dist/skyfolk-selftest.js` (hand-written, not built), side by side; the Marketplace takes every `.js` file of `dist/`.
- **`npm run build`** (`dev/build.mjs`, no dependencies, deterministic) assembles the single shipped file. Never edit the built file by hand; a unit test fails when it is not what the build produces.
- **A holiday is exactly three files:** `src/seasons/<id>.js`, `tests/unit/seasons/<id>.test.mjs`, `tests/browser/seasons/<id>.test.mjs`, discovered automatically.
- **Decorations** (snow caps, bunting, gifts, flowers) share one overlay layer; snow caps are one client of it.

## Options and developer switches

- Card options: `entity` (optional), `sun`, `intensity`, `feels_like`, `band_strength`, `phase_strength`, `bands`, `seasonal`, `seasons: { <id>: true|false }`, `seasonal_run`, `seasonal_pause`, `seasonal_preview`, and a `preview:` block.
- **No user-facing replay gesture.** Testing uses developer options: the `preview:` block, `setPreview()` / `clearPreview()` / `playSeasonal()` on the element, and the address switch `?sf_preview=<tokens>` (or `#sf_preview=`): season and part, condition, time of day, band, temperature, date, `force` (plays despite reduced motion), `off`. Precedence: address > `setPreview()` > YAML. The strip shows a PREVIEW tag with what is forced.
- **Default weather entity:** `entity` is optional. Without it the card follows the first `weather.*` entity in `hass.states` in alphabetical order (stable whatever order the states arrive in). With none, the strip says "No weather entity", the sky stays neutral (the cloudy family, the cool band, the time of day from the sun), nothing is thrown, and tapping the strip opens nothing. `sun` keeps its default `sun.sun`. Examples use the neutral id `weather.home`.

## Tests

- **Unit tests** (node's test runner) and **browser tests** (headless Chromium on a mock dashboard): shared suites plus, for every season, generic conformance (parts, cleanup, scrolling rule, dialogs, reduced motion, no requests, no storage, keep-clear zone) and its own story test.
- **Live self-test** for a deployed card on a real dashboard: `?sf_selftest=1` (`=force` to override reduced motion), `&sf_season=<id>`; a separate file loaded on demand.
- **The full browser suite runs on GitHub Actions** (`.github/workflows/tests.yml`, sharded over parallel runners) from a pushed `test/**` branch or by hand, never on `main`; **that run is the gate** before a release or a merge to `main`. Locally: the unit tests and the browser suites a change touches.
- Tests use condition-based waits, never exact timings.

## How the work is done

- One builder per holiday in its own branch, touching only that holiday's three files; a reviewer checks the branch, merges, rebuilds and runs the unit tests and that season's browser tests.
- Visual review: every test link of a holiday is opened on the mock dashboard at desktop and phone width and compared with its label. Screenshots at a few moments miss beats shorter than a few seconds, so "not seen" is checked in the code before it is called a bug.
- Changes to shared code are made once in the core or toolkit, not per season.
- **Every push goes through the privacy check, test branches included.** The pre-push hook (`tools/pre-push`, installed with `npm run hooks` once after cloning) runs `tools/privacy-check.sh --commit` on what is pushed: the pushed commit's files, every line each new commit adds (history is published too, so a leak removed before the push still counts), the file names, the commit and tag messages, the names and ref names, and the author, committer and tagger e-mails, which must be GitHub noreply addresses. Any hit blocks the push. The private word list (`.privacy-local`) never leaves the machine, so this check runs locally, not on CI.
- **Issues and the backlog.** GitHub issues hold what users can see: bugs and show requests. `BACKLOG.md` stays the one ordered plan; an entry backed by an issue carries its number (`#12`), and the commit that finishes the entry closes the issue (`Fixes #12`). Internal work (tests, tooling, refactoring) needs no issue.

## Names, files and release

- **Card type `custom:skyfolk-card`** (element `skyfolk-card`, class `SkyfolkCard`). **`custom:weather-background` stays registered as an alias** (a trivial subclass, because one class can be defined only once), so dashboards written for the old name keep working. Only the new name is listed in the card picker.
- **Card picker:** one `window.customCards` entry (type `skyfolk-card`, name "Skyfolk", a one-line description, `preview: false`: a live preview would start the sky and shows inside the picker). `getStubConfig()` returns `{}`: no entity is needed.
- **Address switches use the `sf_` prefix:** `sf_preview`, `sf_selftest`, `sf_season`, `sf_weather`, `sf_phase`, `sf_band`, `sf_temp`, `sf_date`, `sf_motion`. The old prefix has no alias: these are developer switches, not configuration.
- **Page and console names:** element ids `skyfolk-layer`, `skyfolk-decor`, `skyfolk-show`; attributes `data-sf-*` (`data-sf-perch`, `data-sf-reach`, …); `window.skyfolkSelfTest`; the console helper `skyfolkFind`. Internal prefixes follow: CSS classes, keyframes and variables `sf-…`, the sky object `SF`, environment variables `SF_…`.
- **Version** `0.1.0`, written once (`src/core/00-version.js`), printed in one console line ("Skyfolk 0.1.0"), exposed as `SkyfolkCard.version`; `package.json` carries the same number (a unit test checks it).
- **Self-test location:** the card derives the self-test's URL from its own module URL (`import.meta.url`): same folder, same query string, hash dropped. So it works from `/local/…`, from a Marketplace install (`/local/community/skyfolk/skyfolk.js?v=…`, or an older `/hacsfiles/…?hacstag=…`) and in the test server, with the install's cache tag carried over.
- **Cache tag:** the Marketplace adds its own; for a manual install the resource is `/local/skyfolk.js?v=N`, bumped after every update.
- **Manifest:** `hacs.json` with `name` and `homeassistant: 2026.11.0` (the oldest release the card was verified on: it neutralises the panel backdrop that 2026.11 added). No `filename`: `dist/skyfolk.js` carries the repository's name.
- **Release:** pushing a tag `vX.Y.Z` runs `.github/workflows/release.yml`, which checks that `dist/skyfolk.js` matches `src/`, that the tag equals the version in `package.json` and `src/core/00-version.js`, and that the unit tests pass, then publishes the release with that version's `CHANGELOG.md` section as notes. It never overwrites an existing release. Every release carries both `dist/skyfolk.js` and `dist/skyfolk-selftest.js`: the Marketplace takes the latest release's assets first (before the repository root and `dist/`) with the files next to the card, and shows the tag as the version.
- **Validation:** the catalog's official action (`hacs/action`, category `plugin`, pinned to its release tag `22.5.0`) on pushes to `main`, pull requests and by hand. The tag fixes the action, not the checks: it runs the validator image from the action's `main`. The test workflow runs on `test/**` branches and by hand ("Tests").
- **Review tools** live in `tools/`: the screenshot helper and one file of test links per show.

## Release and test channels

The card is tried on a real Home Assistant through two channels that cannot collide:

- **Release channel:** real dashboards use `custom:skyfolk-card`, installed from the Marketplace by the repository's link. It changes only when a GitHub release is published and the user updates. Development never copies files into this install and never edits those dashboards.
- **Test channel:** a separate test dashboard uses `custom:skyfolk-card-dev`, a **dev build** of the same code with its own card type, page element ids, globals, console banner ("Skyfolk dev <version>+<short commit>") and card-picker name ("Skyfolk (dev)"); its self-test file has its own name and globals too, so it can only test the dev card. The dev build lives in `dist-dev/`, is never committed and is never part of a release. It is deployed by hand into its own folder under `www/` with its own resource entry and `?v=`; the previous two files are kept with a `.prev` suffix for rollback.
- Both resources load on every dashboard, but a card draws only where it is placed. The two must never share a view: **the dev card refuses to draw** when a release card is placed on the same view, and says so. Having both files loaded is normal and never a reason to refuse; a view with only the dev card draws it.
- **The first release is 0.1.0**, published by a tag once the dev build and the deploy procedure exist.

## Release cadence

Every published release becomes an update offer in each user's Home Assistant (an update entity under Settings → Updates; link installs are checked every 48 hours, catalog installs every 6). No Marketplace or catalog rule limits how often a repository releases; the cost is one update and one browser reload per user per release, and release notes reach back only five releases. So:

- **Stable releases at most every two to four weeks,** batching changes; a fix for a real breakage ships at once.
- **Pre-releases for outside testers:** a tag `vX.Y.Z-beta.N` publishes a GitHub pre-release, which the Marketplace offers only to users who switch on pre-releases. Day-to-day testing happens on the test channel, not through releases.
- **Never re-tag or replace a published release's files** (the version is the browser's cache key) and **never delete old releases** (users can install an older version).
- **Each release's notes stand alone,** with anything users must do at the top.

## Competition and name (November 2026)

- Home Assistant's built-in Marketplace (the former community store) is the store for dashboard cards. The repository name is the install folder and the shipped file must carry it.
- Other projects found: animated characters in a card of their own or along the bottom of the screen; particle overlays with a sleigh or a bunny; weather overlays; full-page weather skies without shows. None places anything on the dashboard cards, none has multi-day stories, none combines sky and shows.
- **Name: Skyfolk.** No culture, religion, hemisphere or season in it. A region template is a "Skyfolk calendar", community content a "Skyfolk pack". Trademark registers and domains were not checked.
- **Licence: MIT.**
