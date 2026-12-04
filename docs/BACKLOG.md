# Backlog

Open work for the card and its 28 shows. Decisions and rules are in `DECISIONS.md`.

This file is the ordered plan. Things users can see (bugs, show requests) also have a GitHub issue; such an entry carries the issue's number, for example `(#12)`, and the issue is closed in the commit that finishes the entry (`Fixes #12`).

## GitHub setup

- **When a collaborator is added:** change the "Gate main" ruleset to require 1 approval, and give the owner (repository admin) a bypass allowed only through pull requests. Collaborators then need the owner's review; the owner still merges their own work once "Skyfolk tests" passes. Today: 0 approvals and no bypass (`DECISIONS.md`, "Tests").

## 2.2.3 (branch `2.2.3-beta-basefunction`, from `v0.2.2-beta.1`; a pre-release line, not a release)

Chosen scope, built in this order (the items stay in their own entries below; each is struck there when built):

1. The ▶ preview plays with motion forced, and the editor says when animations are off (#39): built.
2. Moș Nicolae's boots stay shiny (#8; his day is 6 December).
3. Small fixes: Sf. Andrei's wrong header comment; one shared firefly for Sf. Ilie and 1 Iunie; dusk heading badges (#18); the shared looks test moves to `toolkit.test.mjs`.
4. The Christmas tree stays up on 25 December with the gifts under it: built.
5. A `sf_preview` token for the small hours (`rising`): built.
6. Finishing the visual editor's remaining steps (#9), including shows that share a day taking turns ("Coming up" and the note on a row): built (the parts needing no decision; what is left is in the #9 entry).
7. The "what's on today" card (#29): built (`DECISIONS.md`, "The 'what's on today' card").

Added by the maintainer on 2 December 2026:

- **Early, before the rest: split the shared helpers out of the core:** built. Six helper families (route, fireflies, tiles, wind, spots, trail) are files of their own, loaded once with the shows that name them; the grouping and the rules are in `DECISIONS.md`, "Helper files".
- Review fixes #4 (readable headline moments), #5 (weather variants that deliver) and #6 (placement glitches).
- #7 (second-row characters overlapping the first row): it is judged and the decision is written into #7's entry; built here only if trivial.
- Pictures still drawn by hand: the duplicated frame code moves to `frameHtml` (see Technical debt).

Not in 2.2.3: minifying (deferred). Paște's night lantern hunt was dropped.

## Next

- **README animations:** short animations of a few shows for the README.
- **Name check:** trademark registers and domains for "Skyfolk" were not checked.
- **Live self-test on the Marketplace install:** 0.1.0 installs from the Marketplace by link; run the live self-test from the install folder (the self-test URL is unit-tested, not yet seen on a real install) and confirm the validation workflow passes on GitHub.
- **Show rhythm:** the loop runs continuously by default; a toggle turns pauses on, and then two timers (time on, time off) apply. Open: the option's name, the timers' defaults, how the editor shows them. Proposed in `dev/EDITOR.md`, "Show rhythm": `breaks: true`, `play_minutes: 1`, `break_minutes: 3`, the old `seasonal_run` and `seasonal_pause` still read; to be confirmed. The editor shows `seasonal_run` and `seasonal_pause` under "Rhythm" until then. (#10)
- **Visual editor** (#9): built (steps 1–5 of `dev/EDITOR.md`, "Build order": `shows:` and `showsOn` in the core, the editor file in every build, the editor with its forms and lists, preview after the dialog closes, "Coming up" from the core's `agenda` and the "they take turns" note on a row; a hand checklist in `tests/README.md`). Left:
  1. **Confirm the proposals** in `DECISIONS.md`, "Visual editor" (the working answers to the design's open questions, the picker's documentation link; the weather-entity suggestion is not built, a few lines in the core once decided).
  2. **Try it on the test channel** with the hand checklist: whether Home Assistant 2026.11 and 2026.12 give a custom editor `ha-form` or the editor falls back to its own form; Save, preview after closing, switching to the code editor and back.
  6. Left from the review (taste): a pick can play under the open dialog after switching to the code editor once a nested dialog has closed; without `ha-form` the options appear after 2 seconds and move the lists.
  4. Rhythm (#10) in the editor, with the option.
  7. **Built on branch `2.2.3-beta-basefunction`, not yet merged: the ▶ preview plays with motion forced** (#39): the preview a viewer asks for in the editor plays even when the device asks for reduced motion (as the developer preview's `force`), and the editor says plainly, next to the button, when animations are turned off on the device it is viewed from. Change the "Preview plays on the dashboard" rule in `DECISIONS.md` with it.
  5. When a second calendar ships: `getStubConfig(hass)` picks the calendar of `hass.config.country`; the region chips (Nationwide, then each region named by a holiday's `region` fact) then list that calendar's regions too.

## Open questions for the maintainer

Each is built one way today and waits for a yes or a change.

- **Smaller choices in the regional shows,** built as the designs recommended: Paparuda throws nothing in exceptional weather, visits not every house on each pass, and its raft leaves after the group; Caloianul has one banner and one doll on screen at a time; Armindeni's lying pole is the upright one turned down, its sway stays inside its box and the wind's leaves are particles.

## Technical debt

- **Core size:** the core keeps growing for now (no stripping; the budget is now 900 KB raw with no gzipped limit, and the regional shows' shared helpers moved in). Once the shared helpers settle, analyse and then either split the shared rules into their own rules file that the shows call (preferred), or move code back into the shows that use it.
- **At most 80 cards are measured.** The core keeps the first 80 cards it finds in page order (`perches` in `core/40-cards.js`; it also stops after 6000 nodes), so on a big screen with more cards in view (a 4K or 6K dashboard of many small tiles, a tall portrait screen) the cards after the 80th, the last columns, get no snow caps and no decorations and are never platforms. Seen at 4K (424 cards in view) and 6K (1008). Choose them by place (the cards in view, spread over the width) rather than by page order, or raise the limit and measure the cost. `tests/browser/screens.test.mjs` keeps the expectation as a `todo` test until it is fixed.

- **`run.halt()` also cancels a flyby's flight.** `run.halt()` cancels `run.cur` even when it is a flyby's flight, so a show whose cast moves through `run.fx` loses a flyby running at the same time on a scroll (met in Paparuda). The halt should leave a screen-fixed flyby alone.
- **Shared helpers asked for by one regional show each** (none may live in a show file; each design gives a fallback without it): a sprite swap to another size inside a pass, a hand-over arc between actors, two actors meeting on a card, a climbing pass, a declared reach for a swaying decoration. Build one when its show needs more than the fallback; the shared ones are in `dev/SEASONS.md`, "The toolkit" (a group on a route with its stops and cues in the bottom-edge walk, its jump height, card picking, figures on cards, rising marks, breath, wind, tiled strips along a card edge, a directed puff, a route through given cards (`routeVia`, `legOnCard`), a thing thrown up and caught (`C.lob`) and the keyframes of a low arc (`arcFrames`), held poses (`C.hold`), the shown check (`shown`), drawing on a grid (`grid`, `px`, `hl`, `out`) and dark glasses (`shadesOn`)). Florii, Mărțișor and Sfânta Maria still declare their own `grid`, the same as the core's: drop it when next touched. Small acts that look alike but differ (Lăzărelul's and Junii's `bob`, Lăzărelul's and Caloianul's `twinkle`, Caloianul's and Armindeni's `taken`, one thing standing on a chosen card in four shows, Caloianul's `stepTo`, Sâmbra's figures inside a decoration box) stay in the shows until two of them are the same. Still private: Tânjaua's procession places its members by the way along the route counting each jump as 14 px (`along`, `stops`): `trailSpot` counts a jump as nothing, so moving it would shift the line on some layouts; it walks on `groupPass` with those spots. And, until a second show needs them, a scene on one card where each comes in (walking or fading in) to a spot, plays, and leaves (Junii's `scene`), a stop beside a thing that stands past it when it is behind the entry (Paparuda's `stopX`); where each member of a greeting stands (Cucii's `stopSpots`).
- **Pictures still drawn by hand (left from 2.2.3).** The duplicated frame and window code moved to `frameHtml` for the dish and girl of Sf. Andrei, Rusalii, 1 Iunie, Boboteaza, Christmas, Moș Nicolae and the snowman. Left: Sf. Andrei's two ghosts (shelter and peek), whose halo `filter` is applied before the clip today, so the glow is cut at the frame; on `frameHtml`'s box it would show outside the frame (that would change what is drawn; it needs an option to put the filter on the picture, not the box). 1 Iunie's bubble, flying kite and balloon string, and Boboteaza's other pictures still draw their own. Sânziene's `roofs()` overlaps `pickCard`'s `tall` option and Sf. Ilie keeps its own `pickCards`.
- **The weather matrix covers looks, not every triple:** each part runs in 8 weathers chosen to meet every family, band, phase and look-defining pair; every family × band × phase triple is rendered only for the shows' planning functions (unit suite).

## Review backlog, in fix order

- **First: the nine regional shows on screen.** None was reviewed by eye on a real dashboard yet (Cucii, Lăzărelul and Junii Brașovului have no review screenshots at all). Moments left out of the first versions, to add if review asks for them: Armindeni's feast cloth moved to the shade in the heat, packing up at dusk now and then, no cloth on an exceptional 2 May; Cucii's bells heard before the runners are seen in fog; Maslenița's elder taking his cap off in the heat, the music before the chain in fog, ice floes on the lagoon. Facts still resting on thin sources (marked in the designs): Tânjaua's lead-up days, costume details for Tânjaua, Sâmbra oilor and Maslenița, the other six banners of the Junii, the form of the Lipovan bow. Sâmbra oilor's file is 66 KB, near the 70 KB warning.

1. **Readable headline moments.** Anul Nou's fireworks (faint, rare); 1 Decembrie's fly-past and bursts (tiny, one colour seen); Boboteaza's river and dive (about 14 px tall); Ignat's victory lap (about 3.6 s after a 20–28 s chase); 8 Martie's wind petals and closed tulip (too like the open one); Dragobete's eggs (about 6 px) and snowdrops; Mărțișor's snowdrops (read as green tufts); 1 Iunie's hopscotch digits; the Capra's head (reads as a horse); Sânziene's night fairies on white cards; Florii's swallows, bee and violet; Sf. Maria's lighthouse beam. (#4)
2. **Weather variants that deliver, or new labels** (#5). Checked in the code and shot on the demo at 1280 px, 2 December 2026. Fixed: Sf. Maria's tow (the rowing boat drifted off the rope while crossing; it now stays on the bow); Boboteaza's 4 and 5 Jan (the knock grew the ice to the same level on both days; it now tightens only from 5 Jan); Boboteaza's "icicles melt" (its review link asked for the mild band, where there is no ice; the melt plays in the cold band, 0–8 °C). Seen and fine: Sf. Maria's full sails (wind); Sf. Ilie's small fair-weather chariot and the fog glow (no rider: the content rules' stand-in, by design); the hidden bouquet on 7 Mar. Still open, each plays in the code but was not confirmed by eye in a still (short beats or small pixels):

   | Variant | Weather and day that play it | Note |
   | --- | --- | --- |
   | Rusalii mopped brows | Sun or Mon, hot band, by day | a 0.9 s pose at the end of each leg |
   | Rusalii bells first | Sun or Mon, fog | the dancers fade in over 5 s after the bell sparkles |
   | Rusalii duck | Sun or Mon, storm (`lightning*`) | twice a pass, 0.65 s |
   | Boboteaza relieved swimmers, the mug | 6 Jan mild or warmer; 8–9 Jan | the mug is on the `warm-up` card |
   | Anul Nou rain fizzle, wind on confetti | 31 Dec night in rain or storm (every third rocket); 1 Jan `windy` | |
   | 8 Martie snow hats | 8 Mar, snow | 1–2 px of white on each flower |
   | Paște fog bump, wind ears | Easter Mon or Tue, fog; `windy` | |
   | Sf. Ilie hives in straw | 20 Jul, snow or cool and colder | |
   | Mărțișor eight coats, wind cue | 1 Mar; 5 Mar `windy` | |
   | Dragobete's twig | 24 Feb, `windy` | |
   | Christmas slip | 25 Dec, freezing and dry | |
   | Sf. Andrei wolf tracks, breath, wave, sowing | 30 Nov night in snow; freezing; 2 Dec dusk; 30 Nov morning | |
   | Moș Nicolae's lead-up | 4 Dec; 5 Dec dusk | |

   Pairs of days: 4 and 5 Jan now differ (fixed above). 2 and 3 Jan differ only by the confetti left (0.6 and 0.3 of the cards' density) and the glass among the leftovers on 2 Jan: small. 10 and 11 Mar are Mărțișor's afterglow (8 Martie's is hidden behind it): three charms and the stork arriving on the 10th, one charm and the stork already in the nest on the 11th. The Christmas tree on 22–24 Dec is a step further each day (lights, then baubles, then the star) on a 15 × 21 sprite, so the steps are a few pixels each; left as drawn (no sprite rewrite).
3. **Placement glitches.** Dragobete's nest floating under a card in rain; 1 Iunie's stuck kite with a detached tail; Rusalii's troupe over card faces at phone width and a ghost figure in fog; Paște's hare overhanging a card corner; Boboteaza's swimmers in mid-air at night and lantern glows on a fog morning; items straddling card gaps (8 Martie's drawing, Anul Nou's clock, Mărțișor's nest); bunting across stacked inner cards at phone width. (#6) Checked 2 December 2026: the shared decoration boxes cannot cross a card's side (a corner box needs the card's width, `zoneBox0`), so the three "straddling" items stand on a card's top edge over the gap above, as characters do; not reproduced as a gap crossing. Dragobete's nest in rain (24 Feb, `rainy`, afternoon, 1280 px demo) sat on a card top: the hanging perch is used only under a card with room below, not met on the demo. The rest not yet reproduced.
4. **Characters on second-row cards overlap the bottom of the first-row cards.** Judged 2 December 2026 (from the code and docs, not yet seen on a real dashboard): by design, no change; see `DECISIONS.md`, "Characters stand on a card's top edge". Sprites keep their size. Reopen only if a real dashboard shows a first-row card whose bottom line stays unreadable for long; the fix then would be shorter stops on that row, not scaling. (#7)
5. **Taste, small.** Ignat's dream bubble: the dark silhouette reads slightly ominous; soften.
8. **Mismatched weather, small.** 1 Iunie's chalk drawings stay fully visible in snow. (The snowman at a hot feels-like temperature is not a problem: it cannot snow at 25 °C; the snowman is listed under lying snow instead.)

## Netherlands calendar (branch `build/netherlands`)

Built and reviewed: **Koningsdag** (27 April, 26 April when the 27th is a Sunday; the eve, then the street market of children's blankets), **dauwtrappen** (Ascension Day; dawn and morning only: a walk through the dew, cyclists, breakfast on a cloth), **Dierendag** (4 October; the dog's bone, the cat's fish, the rabbit's carrot, and a walk). Next, in order:

- **Sint-Maarten** (11 November): one show with the German Martinstag lantern walk, which adds `netherlands` to its calendars once both are merged; no Dutch show of its own.
- **IJsheiligen** (11–14 May, after 1) and **Bevrijdingsdag** (5 May; nothing on the evening of 4 May). IJsheiligen is shared with the German and French Ice Saints: one show or several is to be settled with those calendars.
- Regional (Limburg and Noord-Brabant; Gelderland; …): Carnaval, the Vierdaagse, the Easter fires, 1 April in Brielle, Driekoningen, Luilak, the Zundert flower parade, Leidens Ontzet, then midwinter horn blowing (first Sunday of Advent, `DATE.weekdayOnOrAfter(11, 27, 0)`).
- **The Dutch family feasts, next** (none of the Romanian shows fits; `DECISIONS.md`, "The Netherlands calendar"): **Sinterklaas** (5 Dec, lead 7, after 1; the saint never seen, no helper), **Kerst** (25–26 Dec, after 2), **Oud en Nieuw** (31 Dec–1 Jan, after 1; no fireworks), **Pasen** (Western Easter Sunday and Monday, lead 2; one show with the German Easter show if it fits, else #28).
- **Promote from the Dutch shows** (each written inside the show today): a walk of part of a card's width (Koningsdag's `edgeWalk`, the same formula as `C.stroll`), walking the rest of a route from where an actor stands (`walkFrom`), a slip for a member of a cast (Dierendag), a footstep hook on `castPass` (dauwtrappen's footprints use a 120 ms tick per walker), a stall decoration that redraws a row of small pictures, unrolling a decoration in steps.
- Koningsdag's file is 50.3 KB; watch it against the 70 KB warning.

## Features

- **The German calendar reuses Romanian shows that do not fit.** Built so far for Germany: Martinstag (also the Netherlands' 11 November), Siebenschläfertag and Karneval. The German set was planned to take eight Romanian shows as they are; seen with German eyes:
  - **Nikolaus (`mos-nicolae`)** fits: boots cleaned and set out on the evening of 5 December, filled in the night, a twig for the naughty. Keep it.
  - **Kindertag (`unu-iunie`)** fits as a regional pick (1 June in the eastern states): kites, bubbles and balloons are not Romanian in particular.
  - **Weihnachten (`christmas`)** needs its own show: carollers with the star and covrigi before, Santa's sleigh in the night of the 24th and the goat and bear dances after are Romanian. In Germany the Advent wreath counts down, the presents come on the evening of the 24th (the Christkind or the Weihnachtsmann), and the 25th and 26th are quiet family days around the tree.
  - **Silvester (`anul-nou`)** needs its own show: the plough song and the sorcova are Romanian; the fireworks at midnight fit, and a German New Year's Eve would add lucky charms and the doughnuts (customs to be checked in the research).
  - **Ostern (`paste`)** needs its own show on the western date: red eggs knocked together, the cozonac and the lamb are Orthodox; German Easter is coloured eggs hung on branches and hidden by the hare for children to find, and the Easter fire.
  - **Pfingsten (`rusalii`)** does not fit: the Căluș dancers are Romanian only. No German Pentecost custom is drawable nationwide in the research; leave Pentecost out of the German set unless a regional one is chosen.
  - **Frauentag (`opt-martie`)** does not fit: the Romanian 8 March is a day for mothers, grandmothers and teachers; in Germany it is a holiday only in Berlin and Mecklenburg-Western Pomerania, and its customs were not researched. Leave it out for now.
  - **Johannistag (`sanziene`)** does not fit: the fairies, the embroidered blouse and the wreaths on roofs are Romanian. A German midsummer fire would be its own regional show.
- **Lying snow should count.** (#11) Decided: a separate, optional companion integration, in its own repository with its own Marketplace entry, asks Open-Meteo for the modelled snow depth at the home location about once a day and exposes one yes-or-no value, "snow on the ground", from a fixed depth threshold, kept for the whole day. The card finds that sensor by itself and holds snow caps (and the snowman) while it is on. Without the integration nothing changes: snow means snowing now. The card itself still makes no web request. Open: the threshold; whether one reading a day is enough for snow that falls or melts after it, or whether the card bridges that with the weather history it already asks for (the puddles' one request also carries the snowy states of the last 4 hours; today only rain is read from it); the required credit line ("Weather data by Open-Meteo.com"); writing to Open-Meteo about the expected traffic before the first release; what each show does with "snow on the ground, nothing falling". The snowman is one show that should use "snow on the ground" (it stands only where snow lies, instead of only while it snows).
- **Rain show** (#15): an everyday show for rainy days without a holiday, like the snowman. It needs only the current condition the card already reads.
- **Puddles, follow-ups** (#17 is built: `DECISIONS.md`, "The sky"). Confirm the choices it was built with (to be confirmed by the maintainer): the card option `puddles: false` (default on; it also switches the request off); sleet and hail count as rain, dry `lightning` does not; frozen puddles leave within the 4 hours like water; every card with room gets at least one puddle at full level; a forced weather decides the puddles by itself; footstep splashes for walking characters (none for dropped things); a 10-second timeout and 30 unseen minutes counted as dry; no puddles (and no request) with reduced motion, like the snow caps; the decoration id `rain-puddles` (1 Iunie already has `puddles`). Not in this version: the puddle level in the shows' context, a per-show switch, reading snow from the same history answer. Give the shows the puddle level in their context, so a show can react to wet cards (the rain show, Paparuda). A splash when something dropped lands in a puddle. One look at the real history answer on a real Home Assistant after each Home Assistant update (`tests/README.md`, the manual checklist).
- **Calendars for other cultures and regions,** and community packs. (#12)
- **National and regional holidays** (#35; extends #12 and the templates in `DECISIONS.md`, "Going global is the direction"; builds on the holiday list of the visual editor, #9). Every holiday of a calendar is either national or regional; a holiday has no variants. Picking a calendar preselects its national holidays; "enable all regional" turns on that calendar's regional holidays and is saved in the card's configuration, so a regional holiday a later release adds reaches everyone who chose it; each holiday can then be deselected. One global list holds every national and regional holiday of every calendar, searchable by name, by country, and by national or regional, so holidays from other calendars can be added. The user-facing word stays "Calendars". Use case: a user picks Romania and gets Orthodox Easter; deselects it; searches Romania's regional holidays, finds Catholic Easter (#28) and selects it; then searches the global list for "Serbia", finds Serbian Orthodox Christmas (old rite) and selects it. The nine regional Romanian shows (Maslenița, Cucii, Lăzărelul, Junii Brașovului, Caloianul, Paparuda, Sâmbra oilor, Tânjaua de pe Mara; Armindeni is nationwide) are regional holidays of the Romania calendar; today the Romania calendar preselects them like every other holiday. Open: whether a region stays only a filter of the editor's list (today `DECISIONS.md`, "Visual editor": never stored); probably not, to be thought through.
- **Western (Catholic) Easter** (#28) as a show for the cultures that follow Romania; its date is computed like Orthodox Easter. In years when both fall on the same Sunday the two take turns.
- **Calendar files per culture,** once the calendar facts in the core
  pass 30 KB; a holiday picked outside the chosen cultures (with #9).
- **Install size at scale:** every install downloads every show file;
  revisit before about 300 shows (packs as separate repositories).
- **Deferred: minify the shipped files.** Not at this stage; the logic is still being built up and down, so it would be redone. Revisit once it settles.
- **Optional, undecided:** moon phase in the sky; zodiac sign of the date.
- **Birthdays and family occasions:** other projects have them; not decided here.

## Tests

- **Puddles on a real Home Assistant:** the automated tests answer the history request from the mock; the real answer is checked only by hand (`tests/README.md`, the checklist after a Home Assistant update, item 7). Not yet done.
- **Demo dashboard follow-ups:** a dark-theme variant (the colours are already variables in `theme.mjs`); on a real dashboard, check whether a heading with badges or a larger font passes 28 px and then gets a snow cap or characters (the demo keeps headings at 26 px).
- **Screen sizes, what is left** (`tests/browser/screens.test.mjs`; `DECISIONS.md`, "Tests"): the frame cadence is measured in headless Chrome without a GPU, so the sky's real cost on a 4K or 6K monitor, or on a slow table-top tablet, is unmeasured; the demo look (at most 4 columns of 500 px, centred) is not run at the new sizes; Santa's pass takes 3–4 legs, so on a wide screen it covers a few neighbouring cards, not the width (by design; only the flybys cross it).
- **Safari and iPhone, and a kiosk tablet,** are covered only by the live self-test.
- **Privacy check, remaining gaps** (`tools/privacy-check.sh`): ancillary PNG chunks other than text (for example a content-credentials `caBX` chunk, which can carry the name of the tool that made the file) are not read or blocked: allow only `IHDR`, `PLTE`, `tRNS`, `IDAT`, `IEND` in images, or strip the rest before committing; a GIF frame larger than its header; new or changed `docs/images/*.png` pass at any size and skip the raw scan; compressed PNG text chunks (zTXt, compressed iTXt) are not read (block such files instead); UTF-32 and fake UTF-16 pass unread; a `diff` attribute hides binaries from the numstat test (detect NUL from the blob); a binary without NUL early counts as text; an approved path also skips its text scan; the e-mail exemption for `@media`-like tokens is too wide; tree-only UTF-16 without NUL; `kind()` fails open if `git cat-file` fails; a file-to-symlink change blocks falsely; very long single lines are slow. Tests: tell a crash (exit 2) from a block; add GIF, zTXt, truncated-image and count-check cases; the hook test file takes about 2.5 min on Windows.
