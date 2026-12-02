# Decisions

**Wording:** the public word is **show**. In the code and the developer guides one show is a `season` (`defineSeason`, `seasons/<id>.js`); the two words mean the same thing. Shows without a date (the snowman) are **everyday shows** in public texts; the code calls them weather moments.

The decision log of the card: what was decided, and why. It is the source of truth for design rules and product rules. Open work is in `BACKLOG.md`; how to build, test and add a holiday is in `dev/DEVELOPER.md`, `dev/SEASONS.md` and `tests/README.md`.

The card is **Skyfolk** everywhere: repository `skyfolk`, core file `dist/skyfolk.js` with one file per show next to it, card type `custom:skyfolk-card`.

## What the card is

1. **A living sky.** It paints the whole dashboard background from the weather entity and the sun: condition, temperature and time of day. A slim strip at the top shows condition, temperature and "feels like".
2. **Shows.** On and around holidays, small original pixel-art characters play short stories on the dashboard cards themselves; the cards are platforms seen from the side.

## The sky

- **Palette model.** Sky = base colour of the condition family, mixed with a temperature band, mixed with the time of day (RGB mixing). The same rain looks different at 1 °C, 10 °C and 30 °C.
- **Condition families:** clear, partly cloudy, cloudy, rain, storm (lightning), snow, fog, exceptional. Sleet (`snowy-rainy`) and hail count as rain.
- **Temperature bands** on the feels-like temperature (Steadman apparent temperature, the Australian Bureau of Meteorology form, from temperature, humidity and wind; falls back to the plain temperature): freezing ≤ 0, cold 0–8, cool 8–16, mild 16–24, warm 24–30, hot > 30 °C, with a small hysteresis.
- **Time of day** comes from the sun entity (elevation and rising), not from the clock. This holds for the shows too: a show gets the phase and `rising` (evening or small hours of a night) from the sun. **The date** comes from the clock together with the sun entity's next solar midnight (`next_midnight`; see "Calendar"); otherwise the clock only times animations. **No show or core code reads the clock's hour**: the time of day comes only from the sun's elevation and rising. Christmas Eve's Santa ("24 Dec from dusk") is dusk or a night whose sun is not on its way up (`rising` false, or unknown, which counts as the evening). A unit test scans `src/` for clock reads of the hour; its allow-list is empty.
- **Technique:** CSS only, transform and opacity animations, no images, no video. On dark skies the card switches headings and the top bar to light text through theme variables, and restores them when the view is left.
- **Lightning is weather.** The storm sky's own flash stays. The rule "nothing flashes" (below) applies to what the shows add.
- **"Snow" means "snowing now".** Only the weather entity's current state is read. Snow lying on the ground is not known to the card yet (see `BACKLOG.md`).
- **Home Assistant 2026.11** paints an opaque backdrop behind panels; the card also sets `--ha-panel-background` to transparent while it is on screen and removes it when it leaves. The live self-test names the variable if a future release adds another backdrop.

## Design principle: the host stays idle

"Light" means light on the Home Assistant host, not on the client. Everything runs in the browser, so client-side richness is acceptable: more elements, more frames, a bigger file. A show must never add load on Home Assistant:

- no new entities, helpers or automations;
- no extra requests to Home Assistant's API (no forecast, history or
  polling). The only thing the card ever fetches is its own files: a show's
  file when that show is due, once per page load (a file that failed is
  tried again a few times a day), as a static file from the card's own
  folder;
  One exception, for puddles: once per page load the card asks Home Assistant for the weather entity's history of the last 4 hours. It is one request, never repeated or polled, and it is not made with reduced motion, `seasonal: false` or a hidden tab. It never blocks: everything else starts without waiting, and a slow, failed or missing answer only means no puddles from before the page loaded.
- nothing stored (no browser storage, no memory of earlier days: no "first snow");
- everything ships in one release and one folder: a core file
  (`skyfolk.js`) and one file per show (`skyfolk-show-<id>.js`). No
  external assets, no other hosts, no CDN. All pixel art is embedded in
  the show's file.

## Show files

- **Split by show, not by culture.** Each show is its own file, loaded
  only when the show is due. A culture is a list of show ids; a holiday
  shared by several cultures exists once.
- **The core knows every show's calendar facts** (id, name, date rule or,
  for an everyday show, its weather condition, lead and afterglow days,
  phases, default, snow caps) without loading the show, so snow caps come
  with the weather at once. The build takes them from the show's own source file. When they
  outgrow 30 KB they move to one calendar file per culture.
- **Found next to the card:** same folder and same query string as
  `skyfolk.js`, from `import.meta.url`, like the self-test. YAML-mode
  dashboards need no extra resource entries.
- **A dashboard left open** gets a newly due show without a reload: the
  scheduler loads the file before the window starts, and preloads the
  show due at the next look and after the next (solar) midnight. Everyday shows
  are loaded once after start.
- **Failure is silent:** a show whose file cannot be loaded is skipped,
  the sky is untouched, and the core retries later with growing gaps.
- **Core and show must be the same version.** A show file states the
  version it was built with; the core refuses any other and waits for a
  reload.
- **Nothing is requested** with reduced motion, `seasonal: false` or a
  hidden tab; on such a card `playSeasonal(id)` plays only a show whose
  file is already loaded.
- **Size budget:** core at most 200 KB raw and 66 KB gzipped (a unit
  test; 65 KB until the regional shows' shared helpers moved in); a warning for a show file above 70 KB. Raised from 150 KB and
  50 KB when the helpers the shows had copied moved into the core: a
  bigger core costs the browser a little, never the host.

## Rules for every show

- **Nothing flashes** and there are no full-screen brightness changes.
- **Taps pass through.** Overlays never take pointer events.
- **Reduced motion:** nothing plays when the device asks for reduced motion.
- **Hidden tab or leaving the view** stops everything and removes the overlays.
- **Scrolling rule:** anything tied to card positions fades when scrolling starts and comes back, re-measured, when it stops; nothing is measured while scrolling. Things fixed to the screen (flybys) ignore scrolling.
- **Dialogs:** card-tied things hide while a Home Assistant dialog is open and return when it closes.
- **Keep clear of the weather strip.** The strip's rectangle and everything above it are a keep-clear zone. Only cards with enough room under it carry characters and decorations, so shows play from the second row down; jumps are flattened under the line; flybys are lowered. Snow caps are exempt. Everything a show draws counts: characters and what they carry, particles, the visible part of glows, decorations. Conformance tests and the live self-test check it.
- **A weather card lower on the dashboard.** The zone is measured where the strip is on the screen now, whether it sits in the flow of the page and scrolls or is fixed or sticky: it is re-measured when scrolling stops and at the start of every pass and flyby. The strip divides the screen, and the shows play on the larger side of it. While there is more screen under the strip than between the top bar and the strip (the usual case, the strip at the top), the zone is the strip and everything above it. Otherwise (the weather card lower down, cards above it) the shows play on the cards above it: the zone is the top bar plus the strip and everything below it, and flybys pass between the top bar and the strip. A strip scrolled out of view leaves only the top bar. Playing on both sides at once was rejected: a show's own particles and moves know one line, and a character crossing from one side to the other would pass through the strip.
- **Turning rigs declare their reach.** Something an actor carries that swings or turns (a kite on its string) can reach higher than its resting place. The core works out that reach whenever a show turns it through the run (`data-sf-reach`), so routes and the safety net allow for it; the checks report an actor with a turning rig and no declared reach.
- **Fallback:** when fewer than two usable cards are found, characters walk along the bottom of the screen instead.
- **One row of cards right under the strip** (no room for characters anywhere): the cards stand in for decorations, which are lowered onto the card where they would reach above the line, so they overlap the card's top edge instead of the zone. Characters keep off them and walk along the bottom of the screen; dropped gifts fall off the screen. The bottom edge of the screen was considered as the stand-in, but shows choose cards in the upper part of the screen for their scenes.

## Content rules

- **Always a character,** unless showing it would be offensive. Then a stand-in from the tradition (pilgrims, swimmers, the chariot without its rider), never one that could be mistaken for the figure left out.
- **No clergy, no sacred figures, no copyrighted characters, no real people.** All art is original pixel art embedded in the show's file.
- **A holiday is a small story over several days,** not a one-day doodle: a lead-up (two days by default), the day, an afterglow (two days by default).
- **Lead-up and afterglow lengths are judged show by show** from what the custom really does on each day. A long lead-up only when each of its days has its own recorded custom: Maslenița keeps six days because each day of Cheese Week has its own named custom. A minor holiday gets a short one (Lăzărelul: one rehearsal day before, one quiet day after). There are no per-holiday exception rules (no variant for a show that falls inside a bigger holiday, no special case for a year when two meet): the overlap rule decides, and a viewer who does not want a show switches it off. Decided 1 December 2026.
- **Shows react to the real weather, daylight and temperature** (umbrellas in rain, snow on hats and snow caps on cards, lanterns at night and in fog, sunglasses in heat, a slip on ice).
- **Every holiday must work in every weather, anywhere.** Someone can switch a holiday on in the other hemisphere, in the far north or in the mountains; snow on a "summer" holiday and heat on a "winter" one are normal inputs. Nothing may assume the weather from the calendar.
- **A phase that may never come.** Near the poles a day can be all night, all daylight, or have a dusk without a dawn. A part or beat of a show tied to a phase (Santa from dusk on 24 Dec, Anul Nou's rockets at night, the wolves and ghosts of Sf. Andrei, …) **does not play when its phase does not come, and the rest of the show plays normally**: nothing waits or stalls for a phase. No new phases and no solar calculation: the phase is read from the sun as always. Fixed once in the core (a part's `phases`, `phaseOk`, the scheduler); every show picks a scene for every phase. Tests run every show through simulated days in the card's own phases. (#2)
- **No hemisphere option.** The card depends on the sun's position, the current weather and the temperature, not on the season of the year.
- **Snow caps follow the weather.** Every show puts snow caps on the cards while it snows, whatever its date (they used to be on by default only for shows in December to February, so snow on 1 June or Sânziene left the cards bare). A show may still switch them off (`snowCaps: false`), but only when its own scene covers the card tops so that caps would hide it or clash with it, never because of its date; the reason goes next to the field. No show does today, and a unit test says so.
- **A deliberate look in every weather.** Every part of every show is played in every condition family, every temperature band, by day and by night. What a character wears or does in the weather comes from the shared looks (`LOOKS`, one place in the core): an umbrella in rain and storms, snow on the head in snow, sunglasses in the heat, a lantern glow at night and in fog, a hurry in storms and in exceptional weather, a slip on ice, breath in a frost; a character without sunglasses of its own sweats in the hot band (a drop from the brow now and then), so a winter costume at 35 °C reads as hot rather than wrong. The wind on cloth, ribbons, leaves and poles is a shared look too (`windOf`, `sway`: wet and limp in rain, a breeze, windy, a storm), the same in every show. A show adds its own touches on top (a fan, a parasol, wrapped hives); it never assumes the weather from its date. The browser conformance suite renders each part in a fixed covering design (`tests/browser/lib/matrix.mjs`, `weatherRuns`): once in every condition family, at least once in every band and in every phase the part may play in, and, since a look depends on a weather and a band or a phase together, in every look-defining weather the part can meet: hot and dry (sunglasses, sweat; clear where it can), freezing and dry (the slip), snow at night, a dry night (the glow alone), fog by day (the glow in daylight) and rain and storm (the umbrella). That is still 8 runs a part (6 for the snowman, which meets only snow); a unit test checks the covering against `LOOKS` for every part. It does not render every family × band × phase triple: the unit conformance suite does that only for each show's planning functions.
- **Sf. Andrei's garlic hangs on the card.** The braids hang from the top-right corner down the card's face, as garlic hangs at a door. Accepted: they cover that corner on up to six cards for the five days of the show.
- **A few main days dress every card,** the way snow caps do: confetti on 1 January, frost and icicles at Boboteaza, a flower on every card on 8 Martie. This is deliberate and stays; there is no limit on the number of cards and no density option.
- **Easter nights:** on Monday and Tuesday night the hare hunts by lantern and then sleeps; nothing carries a light on Saturday or Sunday night.
- **Christmas Day has the tree:** the finished tree and unopened gifts on 25 Dec, the wrappings from 26 Dec.
- **Paparuda: real rain is the answer to the rite.** When it rains nothing is thrown, the villagers wear their buckets as hats and the dancer alone has no umbrella. The card cannot know a drought, so the show keeps the calendar day (Orthodox Easter + 18).
- **Caloianul's girls go without umbrellas in rain** (they throw their arms up: the rain is what the doll was for); in a storm they take the shared umbrella.
- **Maslenița has no effigy and no bonfire;** the week is the blini, the visits, the chain dance and the bow of Forgiveness Sunday.
- **Drink that belongs to a custom stays in it.** Jugs, cups and barrels are drawn as plain sprites, with no labels and no jokes about drunkenness (they could as well hold juice); Armindeni keeps its wine jug and cups. This replaces the earlier unwritten habit of leaving drink out. Decided 2 December 2026.

## Calendar

- **First set: a Romanian calendar with 27 shows:** 26 holidays and a snowman, which is built whenever it snows on a date without a holiday. Orthodox Easter. The nationwide holidays: Moș Nicolae, Ignat, Christmas (carollers before, Capra and Ursul after), Anul Nou, Boboteaza and Sf. Ion, Dragobete, Mărțișor and Babele, 8 Martie, Florii, Paște, Armindeni, 1 Iunie, Rusalii, Sânziene, Sf. Ilie, Sf. Maria, Sf. Andrei, 1 Decembrie. The regional ones (#19–#27 without #25): Maslenița, Cucii, Lăzărelul, Junii Brașovului, Caloianul, Paparuda, Sâmbra oilor, Tânjaua de pe Mara. Every show is on by default; a viewer switches off what is not kept where they live.
- **Overlap rule:** any holiday beats every everyday show. Between holidays, the day itself beats a lead-up, which beats an afterglow; then the nearer day. **Shows whose main days fall on the same date take turns,** whatever the number of main days each has: they alternate run windows; the first window after the page opens plays the show the clock gives (which run window of the card's rhythm, a run and a pause long, the time falls in), so short visits at different times see each show; nothing is stored. (The clock as the start is the working choice of a review, awaiting the maintainer's confirmation; the first id alphabetically, the earlier rule, let a short visit see only that show.) Two lead-ups, or two afterglows, at the same distance take turns the same way. No show wins by its id, and there is no priority number and no nationwide or regional rank. The card resolves overlaps at runtime, every day, from the shows switched on and each show's date rule (Easter is computed, nothing is fetched); the editor never stores a schedule, though it may preview the coming weeks with the same function.
  The turn passes on after every window (also one cut short), and the next show comes after the usual pause. A show whose part may not play in the phase of the day now, or whose file could not be loaded, is passed over for that window. Whose turn it is lives in the page's memory only. Decided 30 November 2026.
  Main days that meet in the first set, for example (the unit conformance suite resolves every main day of every show 2026–2035 and checks each plays, alone or taking turns): 8 Martie and Mărțișor every 8 March; Paparuda's Thursday is Caloianul's third day every year; Armindeni with Caloianul and Paparuda on 1 May 2031, 2042 and 2053; Armindeni with Sâmbra oilor when 1 May is the first Sunday of May, and with Junii Brașovului too when that is also Easter + 7 (2033, 2044); Junii and Sâmbra oilor whenever Orthodox Easter is the last Sunday of April (2030, 2035, 2038, …); Junii, Sâmbra oilor and Tânjaua on the Sunday after Easter when Easter is the first Sunday of May (2027, 2032, 2040, 2043, 2051, 2054, 2059, …); Armindeni and Paște's Monday or Tuesday (2035, 2046, 2057); Cucii or Maslenița with Mărțișor's days in some years (Maslenița also with Dragobete in 2058), three ways with 8 Martie on 8 March 2038, 2049 and 2060; Cucii and Dragobete on 24 February 2031, 2042 and 2053. All take turns. Tânjaua (the second Sunday of May) falls on Orthodox Easter Sunday only in 2078; then it takes turns with Paște.
- **A day starts at solar midnight,** the sun's lowest point, not at the clock's midnight: a night belongs to the day whose evening it began in, so Christmas Eve's dusk-and-night Santa never turns up at 1 am on the 24th. The card reads it from the sun entity, never from the clock's hour: the effective date is the local date of `next_midnight` (the next solar midnight) minus 12 hours, which holds whether solar midnight falls before or after the clock's. While sun.sun has no usable `next_midnight` (unavailable during a restart), the card keeps the last usable one it saw, in memory only, so the date does not flip back to the clock's and forth; the clock's date applies only when it never had one; a preview date is used as given. No hemisphere logic. **Dates are the browser's local dates**, like the whole calendar: the effective date is taken in the browser's time zone, not the home's, so a viewer far from the home's time zone may see the neighbouring date for a few hours around the rollover. Accepted as it is. **Known gap: the poles.** At the poles themselves the sun's lowest point is not a useful boundary and the date may misbehave there; nothing is written for that case.
- **A part hidden by the overlap rule stays.** When a culture's own set hides a part of a show (Sf. Andrei's afterglow behind 1 Decembrie; 8 Martie's lead-up and afterglow behind Mărțișor; Maslenița's afterglow day, which is always Cucii's main day, and Cucii's lead-up, which never plays while Maslenița is on; Florii's lead-up, Orthodox Easter −9 and −8, which yields every year to Lăzărelul's nearer Friday and its Saturday; Paparuda's lead-up (Easter + 17), which is always Caloianul's second main day and so plays only with Caloianul off; Lăzărelul's quiet afterglow, which falls on Florii's main day and so plays only when Florii is off), the part is kept and tested by preview: it plays for anyone who switches the other holiday off.
- **A region for every holiday,** a calendar fact (`region`): "nationwide" for the whole country of its culture (18 Romanian holidays, Armindeni among them: it is kept across the countryside), or the regions where it is kept, by name, broadest first (Maramureș; Muntenia and Dobrogea). It is for people only, the visual editor's tags; it plays no part in the overlap rule and gives no rank. An everyday show (the snowman) has none: it plays wherever its weather holds.
- **Sâmbra oilor: the first Sunday of May, except when that Sunday is Orthodox Easter; then the Sunday after** (2027, 2032, 2040, 2043, 2051, 2054, 2059, …), as the real gathering moves. The core's date rule says it as data: `DATE.nthWeekday(5, 0, 1, 1, 7)`, the n-th weekday moved by a number of days when it falls on Orthodox Easter Sunday. Decided 1 December 2026.
- **Armindeni in Holy Week** plays the full show as usual; no special case. Where its eve and day meet Paște's lead-up they win it, being nearer their main day (Good Friday and Holy Saturday in 2027 and 2032; Holy Thursday and Good Friday in 2043 and 2054). When 1 May is Easter Monday or Tuesday (2035, 2046, 2057) it takes turns with Paște's main day like any shared day. Whoever does not want it switches it off. Decided 1 December 2026.
- **Every show is on by default,** Cucii and Lăzărelul included, although each hides a neighbour's part while both are on (Maslenița's afterglow behind Cucii's day; Florii's lead-up behind Lăzărelul, and Lăzărelul's afterglow behind Florii's day).
- **Season ids start with a letter** (`opt-martie`, `unu-iunie`).
- **Going global is the direction:** pick-and-choose holidays for many cultures, with templates that pre-select a set for a culture or region.

## Choosing shows

For the visual editor (not built yet). The YAML underneath stores only choices and changes, so a holiday added to a culture in a later release reaches everyone who picked that culture:

```yaml
shows:
  cultures: [romania]          # none, one or several; preselects their holidays
  holidays: { rusalii: false }  # only the changes to that preselection
  everyday: { snowman: true }   # only the changes to the defaults
```

Today's `seasons:` keeps working and is read as changes. The label is derived: "Romania", "Romania (custom)" or "custom". In the editor:

- **Holidays:** one long checkbox list of every holiday, with a search field at the top and "check all".
- **Everyday shows:** a second checkbox list for the shows without a date (the snowman).
- **Culture:** picking a culture preselects its holidays in the holiday list. Changing that list afterwards turns the label into "<culture> (custom)"; more than one culture, or none, is "custom".

## Schedule

- The loop is to run continuously by default, with an option for pauses (#10); until that is built: about 1 min of show, then 3 min of pause. Timing details are in `dev/DEVELOPER.md`, "Schedule".
- **An idle card reacts at once.** While nothing plays, a change of what is due (seen on the card's state updates) brings the next look forward to the usual start delay, still respecting the minute's cool-down after a window: a show that becomes due (snow brings the snowman within seconds, not after the pause; solar midnight rolls into a holiday), the next part or day of its story, a phase gate that opens, or a new phase of the day while a show is due (each phase has its own scene: Christmas Eve's Santa from dusk). A change of weather that leaves the same show due changes nothing, so changeable weather keeps the run-and-pause rhythm and a long `seasonal_pause`. A window that ends with something else due than what it played (the date moved into a holiday during the snowman) is followed by a look after the cool-down, not after the pause. No requests, nothing stored; a running window is left alone.

## Structure

- **Source of truth is `src/`;** the layout is described in `dev/SEASONS.md`.
- **Shipped files live in `dist/`:** `dist/skyfolk.js` (the core, built), `dist/skyfolk-show-<id>.js` for every show (built) and `dist/skyfolk-selftest.js` (hand-written, not built), side by side; the Marketplace takes every `.js` file of `dist/`.
- **`npm run build`** (`dev/build.mjs`, no dependencies, deterministic) assembles the shipped files. Never edit a built file by hand; a unit test fails when one is not what the build produces.
- **A holiday is exactly three files:** `src/seasons/<id>.js`, `tests/unit/seasons/<id>.test.mjs`, `tests/browser/seasons/<id>.test.mjs`, discovered automatically.
- **Decorations** (snow caps, bunting, gifts, flowers) share one overlay layer; snow caps are one client of it.

## Options and developer switches

- Card options are listed in `README.md`, "Configuration"; developer options and preview tokens in `dev/DEVELOPER.md`.
- **No user-facing replay gesture.** Testing uses developer options (the `preview:` block, `setPreview()` / `clearPreview()` / `playSeasonal()` on the element, the address switch `?sf_preview=`). Precedence: address > `setPreview()` > YAML. The strip shows a PREVIEW tag with what is forced.
- **Default weather entity:** `entity` is optional. Without it the card follows the first `weather.*` entity in `hass.states` in alphabetical order (stable whatever order the states arrive in). With none, the strip says "No weather entity", the sky stays neutral (the cloudy family, the cool band, the time of day from the sun), nothing is thrown, and tapping the strip opens nothing. `sun` keeps its default `sun.sun`. Examples use the neutral id `weather.home`.

## Tests

- **Unit tests** (node's test runner) and **browser tests** (headless Chromium on a mock dashboard): shared suites plus, for every season, generic conformance (parts, cleanup, scrolling rule, dialogs, reduced motion, no requests except show files from the card's own folder, no storage, keep-clear zone) and its own story test.
- **Live self-test** for a deployed card on a real dashboard: a separate file loaded on demand (see `tests/README.md`).
- **Screen sizes** (`tests/browser/screens.test.mjs`). Most suites run at 1280 × 800 and 390 px wide; this one runs a few shows at 11 sizes: a phone 390 × 844 at pixel ratio 3; a tablet 768 × 1024 and 1024 × 768 at 2; small table-top screens 720 × 1280, 1280 × 720 and 1080 × 1920 at 1; desktops 1440 × 900 and 1920 × 1080 at 1; 4K as 3840 × 2160 at 1 and as 2560 × 1440 at 1.5 (scaled 150 %); 6K as 6016 × 3384 at 1 (3008 × 1692 at 2 has the same device pixels and ran as well; one of them is enough). The dashboard has one section per grid column, so a big screen has many card columns. Checked at every size: the card and a sky covering the viewport, caps on every card, Santa's walk on real cards, the sleigh across the whole width inside the viewport, card-tied things inside the viewport, the keep-clear zone, the snowman on a card, sprite scaling, the frame cadence, and reduced motion (nothing plays); 1 Decembrie's bunting from card to card at 390 px, 4K and 6K.
  - **Speeds:** a walk keeps its speed in px per second at every size (the toolkit's 70 px/s, faster in a hurry); a flyby crosses the screen in its own time (about 2.5–3.5 s for the sleigh) whatever the width, so its px per second grows with the screen (about 150 px/s on a phone, 2,200 px/s at 6K). The suite holds a crossing between 1.5 and 20 s.
  - **Sprites** are drawn at whole CSS pixels per art pixel (scale 1 or 2). At a whole pixel ratio that is whole device pixels; at 1.5 a scale-1 sprite falls on 1.5 device pixels, which `image-rendering: pixelated` keeps sharp but slightly uneven. Accepted.
  - **Timing adapts to the machine; the functional checks do not.** On a developer machine at full speed the median time between animation frames while the show and the sky run must stay under 50 ms, and at least 30 frames of Santa's walk and 20 of the sleigh are seen. On CI (no GPU, a slower CPU: the 4K page ran at about 100 ms a frame there) and under `SF_CPU_THROTTLE` these are reported, and fail only on a stalled page (a median over 1 s) or too few frames to measure (5 of the walk, 3 of the sleigh); the sleigh then has to reach within two frames' travel of each edge. The frame cadence is a smoke check either way: headless Chrome paints without a GPU, so it says nothing of the real cost on a big monitor. Cards, the keep-clear zone, sprites, speeds and reduced motion are checked the same everywhere; every size's walking speed is compared, a flyby's crossing time wherever its sleigh was seen wholly on screen at least twice.
  - **More than 80 cards in view** is a known gap (`BACKLOG.md`, "Technical debt"): the suite keeps the expectation that every card gets its cap at 4K and 6K full of cards as a `todo` test, which runs and reports its failure without failing the run.
- **The full browser suite runs on GitHub Actions** (`.github/workflows/tests.yml`, sharded over parallel runners) from a pushed `test/**` branch, a pull request to `main` or by hand, never on a push to `main`; **that run is the gate** before a release or a merge to `main`. Its last job, named "Skyfolk tests", passes only when the unit tests and every browser shard passed, and is the check the gate names. Locally: the unit tests and the browser suites a change touches.
- **`main` is gated** by a repository ruleset: changes arrive only through a pull request, the "Skyfolk tests" check must pass, and the branch must be up to date with `main` before merging (so a pull request is tested again whenever `main` moves; chosen over a merge queue and over a second run after each merge). No force pushes and no deletion of `main`. Pull requests merge with a merge commit. Nobody bypasses it, the maintainer included: a docs-only change also goes through a pull request and a full run. If GitHub Actions is down, the escape is that the maintainer disables the ruleset as admin, and re-enables it after.
- **A release is only of tested files:** `release.yml` refuses a tag unless a successful "Skyfolk tests" run tested that commit or a commit with the same tree. Merging an up-to-date pull request makes a new commit with exactly the files its run tested, so the merge on `main` is tagged without a second run.
- Tests use condition-based waits, never exact timings.

## How the work is done

- One builder per holiday, touching only that holiday's three files, and a reviewer who merges (see `dev/SEASONS.md`).
- Visual review: check the code before calling a short beat missing.
- Changes to shared code are made once in the core or toolkit, not per season.
- **Every push goes through the privacy check, test branches included** (`tools/README.md`, "Privacy check"). It runs locally, not on CI, because the private word list never leaves the machine. Sprites (a PNG or GIF of at most 128×128 pixels) and `docs/images/*.png` pass once their metadata text is clean; any other binary or image file the check blocks is inspected before anyone approves it: for an image, the picture itself (no visible host names, URLs, device, entity or dashboard names) and its metadata; for another binary, what the file is. The inspection is reported to the maintainer, who then approves that one file for that one push (`SF_PRIVACY_ALLOW_BINARY`). Accepted exception: the first public commit (`11e78c8`) keeps a co-author trailer in its message; history is not rewritten for it, and the check leaves that commit out.
- **Issues and the backlog.** GitHub issues hold what users can see: bugs and show requests. `BACKLOG.md` stays the one ordered plan; an entry backed by an issue carries its number (`#12`), and the commit that finishes the entry closes the issue (`Fixes #12`). Internal work (tests, tooling, refactoring) needs no issue.

## Names, files and release

- **Card type `custom:skyfolk-card`** (element `skyfolk-card`, class `SkyfolkCard`). **`custom:weather-background` stays registered as an alias** (a trivial subclass, because one class can be defined only once), so dashboards written for the old name keep working. Only the new name is listed in the card picker.
- **Card picker:** one `window.customCards` entry (type `skyfolk-card`, name "Skyfolk", a one-line description, `preview: false`: a live preview would start the sky and shows inside the picker). `getStubConfig()` returns `{}`: no entity is needed.
- **Address switches use the `sf_` prefix** (listed in `dev/DEVELOPER.md`). The old prefix has no alias: these are developer switches, not configuration.
- **Page and console names:** element ids `skyfolk-layer`, `skyfolk-decor`, `skyfolk-show`; attributes `data-sf-*` (`data-sf-perch`, `data-sf-reach`, …); `window.skyfolkSelfTest`; the console helper `skyfolkFind`. Internal prefixes follow: CSS classes, keyframes and variables `sf-…` (one legacy exception, the keyframe `wbs-glow`), the sky object `SF`, environment variables `SF_…`.
- **Version** `0.1.2`, written once (`src/core/00-version.js`), printed in one console line ("Skyfolk 0.1.2"), stated in every show file by the build, exposed as `SkyfolkCard.version`; `package.json` carries the same number (a unit test checks it).
- **Self-test location:** the card derives the self-test's URL from its own module URL (`import.meta.url`): same folder, same query string, hash dropped. So it works from `/local/…`, from a Marketplace install (`/local/community/skyfolk/skyfolk.js?v=…`, or an older `/hacsfiles/…?hacstag=…`) and in the test server, with the install's cache tag carried over.
- **Cache tag:** the Marketplace adds its own; a manual install is a folder (every `.js` file of the release in `config/www/skyfolk/`) and the resource is `/local/skyfolk/skyfolk.js?v=N`, bumped after every update.
- **Manifest:** `hacs.json` with `name` and `homeassistant: 2026.11.0` (the oldest release verified; see "The sky"). No `filename`: the Marketplace uses the repository name as the install folder, and `dist/skyfolk.js` carries it.
- **Release:** pushing a tag `vX.Y.Z` publishes the release (`.github/workflows/release.yml`, which checks it first), with that version's `CHANGELOG.md` section as notes. Every release carries all `dist/*.js` files (the core, every show file and the self-test): the Marketplace takes the latest release's assets first (before the repository root and `dist/`) with the files next to the card, and shows the tag as the version.
- **Validation:** the catalog's official action (`hacs/action`, category `plugin`, pinned to its release tag `22.5.0`) on pushes to `main`, pull requests and by hand. The tag fixes the action, not the checks: it runs the validator image from the action's `main`.

## Release and test channels

The card is tried on a real Home Assistant through two channels that cannot collide:

- **Release channel:** real dashboards use `custom:skyfolk-card`, installed from the Marketplace by the repository's link. It changes only when a GitHub release is published and the user updates. Development never copies files into this install and never edits those dashboards.
- **Test channel:** a separate test dashboard uses `custom:skyfolk-card-dev`, a **dev build** of the same code with its own card type (and its own names throughout, including its self-test, so it can only test the dev card). The dev build is never committed and is never part of a release. It is deployed by hand into its own folder with its own resource entry (see `dev/DEVELOPER.md`).
- Both resources load on every dashboard, but a card draws only where it is placed. The two must never share a view: **the dev card refuses to draw** when a release card is placed on the same view, and says so. Having both files loaded is normal and never a reason to refuse; a view with only the dev card draws it.

## Release cadence

Every published release becomes an update offer in each user's Home Assistant (an update entity under Settings → Updates; link installs are checked every 48 hours, catalog installs every 6). No Marketplace or catalog rule limits how often a repository releases; the cost is one update and one browser reload per user per release, and release notes reach back only five releases. So:

- **Stable releases at most every two to four weeks,** batching changes; a fix for a real breakage ships at once.
- **Pre-releases for outside testers:** a tag `vX.Y.Z-beta.N` publishes a GitHub pre-release, which the Marketplace offers only to users who switch on pre-releases. Day-to-day testing happens on the test channel, not through releases.
- **Never re-tag, replace or delete a published release** (the version is the browser's cache key, and users can install older versions); the release workflow fails on an existing tag.
- **Each release's notes stand alone,** with anything users must do at the top.

## Competition and name (November 2026)

- Home Assistant's built-in Marketplace (the former community store) is the store for dashboard cards.
- **Name: Skyfolk.** No culture, religion, hemisphere or season in it. A region template is a "Skyfolk calendar", community content a "Skyfolk pack".
- **Licence: MIT.**
