# Decisions

**Wording:** the public word is **show**. In the code and the developer guides one show is a `season` (`defineSeason`, `seasons/<id>.js`); the two words mean the same thing. Shows without a date (the snowman, the fireflies) are **everyday shows** in public texts; the code calls them weather moments.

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
- **Technique:** CSS only, transform and opacity animations, no images, no video. On dark skies the card switches headings and the top bar to light text through theme variables, and restores them when the view is left. At dusk the heading colours are light or dark, whichever reads better over the whole sky in that weather (headings sit all down the page, so the worst contrast over every stop of the gradient counts), and only when it reaches 4.5 everywhere; where neither does (the storm's dusk, rain and exceptional weather in the hot band) the theme's own colours stay.
- **Lightning is weather.** The storm sky's own flash stays. The rule "nothing flashes" (below) applies to what the shows add.
- **"Snow" means "snowing now".** Only the weather entity's current state is read. Snow lying on the ground is not known to the card yet (see `BACKLOG.md`).
- **Puddles after rain.** When it rained in the last 4 hours, small puddles stand on the card tops. They belong to the weather, not to a show: they are there with or without a show, on every card that has room, and need nothing set up. Rain is `rainy`, `pouring`, `lightning-rainy`, sleet (`snowy-rainy`) and `hail`; dry `lightning` is not. They fill while it rains (full after about 20 minutes, 10 in pouring rain; a short shower leaves only damp marks) and dry from the moment it stops, one size smaller each hour and gone 4 hours after the last rain; faster in the warm and hot bands and in wind, never slower. While it rains, drops make small ripples. In the freezing band they are ice: paler, with a sheen, no ripples; they still leave within the 4 hours. At dawn and dusk and at night they take a soft tint of the sky; in fog they are fainter. They never flash. Where a snow cap or a show's decoration covers a card top, the puddle under it is not drawn; characters walk through them with a tiny splash. `puddles: false` switches them off.
- **Where the puddles' rain comes from.** From the card's own watch of the weather entity while the page is open, plus the one history request described under "Design principle: the host stays idle": its answer is taken as the truth for the 4 hours before it was asked (also when a tab hidden at load asks later), and the time before the page loaded dries at the rate of the moment the answer arrives. Between two state updates the card assumes the weather it last saw; when no update has come for 30 minutes (a suspended phone, a lost connection), that time counts as dry from the last update on. So rain within such a gap may be credited (up to 30 minutes, a full puddle), but longer unseen stretches never invent puddles. 30 minutes because a quiet install updates rarely: the sun entity alone changes only every 20 minutes at night. A preview that forces the weather decides the puddles by itself (forced rain: full; anything else: none; `puddles` forces a level).
- **Home Assistant 2026.11** paints an opaque backdrop behind panels; the card also sets `--ha-panel-background` to transparent while it is on screen and removes it when it leaves. The live self-test names the variable if a future release adds another backdrop.

## Design principle: the host stays idle

"Light" means light on the Home Assistant host, not on the client. Everything runs in the browser, so client-side richness is acceptable: more elements, more frames, a bigger file. A show must never add load on Home Assistant:

- no new entities, helpers or automations;
- no extra requests to Home Assistant's API (no forecast, history or
  polling). The only thing the card ever fetches is its own files: a show's
  file when that show is due, with the helper files it names (each once per
  page), once per page load (a file that failed is
  tried again a few times a day), as a static file from the card's own
  folder; *proposed, awaiting confirmation:* the visual editor's file is
  fetched the same way, only when somebody opens the card's editor (see
  "Visual editor"), and the "what's on today" card's file only where that
  card is placed (see "The 'what's on today' card");
  One exception, for puddles: once per page load the card asks Home Assistant for the history of its weather entity over the last 4 hours (`history/history_during_period` through `hass.callWS`: that one entity, state changes only, no attributes). It is one request, never repeated, retried or polled, and it is not made with reduced motion, `seasonal: false`, `puddles: false` or a hidden tab (a tab hidden at load asks when it is first shown). It never blocks: everything else starts without waiting, and an answer that is slow (over 10 seconds), failed, empty or missing only means no puddles from before the page loaded.
- nothing stored (no browser storage, no memory of earlier days: no "first snow");
- **Why "no extra requests"** (the maintainer, 4 December 2026): the rule exists so that a page never breaks because some combination of files or answers was not downloaded. Everything the card needs ships together in one release, so a page has all of it or none. It does not forbid a save the user starts in an editor: an editor that writes the dashboard's own configuration when the user presses Save (for example the "what's on today" card's editor writing the background card's options) is the dashboard's ordinary save, not a request the card makes on its own.
- everything ships in one release and one folder: a core file
  (`skyfolk.js`), one file per show (`skyfolk-show-<id>.js`) and one file
  per family of shared helpers that only some shows use
  (`skyfolk-helpers-<family>.js`, see "Helper files"). No external
  assets, no other hosts, no CDN. All pixel art is embedded in the show's
  file.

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
- **Size budget:** core at most 900 KB raw, with no gzipped limit (a unit
  test); a warning for a show file above 70 KB, and for the editor file
  above 60 KB. Raised from 150 KB and 50 KB when the helpers the shows
  had copied moved into the core, then to 220 KB and 75 KB when puddles,
  the shared firefly and the editor's shell came together (about 211 KB
  and 71 KB), then to 900 KB with the gzipped limit dropped (December 2026, the
  maintainer's choice): a bigger core costs the browser a
  little, never the host.

### Helper files

Decided December 2026 (the maintainer's choice, built in 2.2.3): shared
helpers that only some shows use leave the core for files of their own,
loaded with the shows that need them. Reason: about 200 countries with
roughly 20 national, 20 regional and 20 generic shows each; the later the
split, the harder it gets.

- **Measured before the split** (each toolkit name grepped in every show):
  the core was 240 KB; six families were used by a minority of the 28
  shows: the group on a route (`groupPass` and its legs, about 8 KB, 8
  shows), the shared firefly and swarm (about 10 KB, 3), tiled strips
  along a card edge (about 3 KB, 5), wind and sway (about 1.6 KB, 8),
  little pictures on cards (`cardSpots`, about 1.4 KB, 5) and followers on
  a trail (`followTrail`, about 2.8 KB, 3). The core is now 211 KB.
- **One file per family, not per helper.** The helpers of a family call
  each other (`edgeStrip` draws with `tilesHtml`, `groupPass` walks
  `trailSpot` and `edgeLeg`, `fireflySwarm` makes `firefly`s), and a file
  per name would mean dozens of tiny requests and a dependency graph. A
  family uses only core names, never another family's (the build checks),
  so there is no order between helper files.
- **What stays in the core:** what the core itself uses (puffs, `LOOKS`,
  the pictures the puddles draw, following an actor, `cardPass`, `flyby`
  and `dropOnCards`, footsteps) and what most shows use (`castPass` and
  its `C.lob`, `C.hold` and arcs: 16 of 28; picking cards; drawing on a
  grid and dark glasses, `core/20-art.js`, a few hundred bytes the show's
  art needs at once). A family moves out when a minority of shows uses it.
  The window's end fading a swarm out moved with the fireflies (an
  `atEnd` step the swarm registers), so the core names no helper; a unit
  test keeps it so.
- **A show declares nothing by hand.** The build reads which family names
  a show's code uses (a name only in a comment line, or one the show
  declares itself, does not count) and writes them into the show file
  (`export const helpers = ["route", "wind"]`). A builder still writes
  the show as if every name were in scope; a show stays three files.
- **Loaded once, shared, before the show runs.** The loader imports the
  show file, then each family it names that is not here yet (same folder
  and query string as the core, like a show file), then runs the show with
  the core's names and the families'. A family's file is loaded once per
  page and shared by every show that names it. Its retries (growing gaps,
  `sf_retry`, then not until the next day), version check and console
  lines are a show file's: while a family's file is missing the show waits
  and both are tried again at later looks; a family of another version or
  one that throws keeps every show that needs it off for the page's life.
  Nothing is requested where no show file would be.
- **Built and shipped like show files:** `src/helpers/<family>.js` (first
  line `// <family>: <summary>`) becomes `dist/skyfolk-helpers-<family>.js`
  (the dev build `skyfolk-dev-helpers-<family>.js`, the test builds under
  `tests/.build/`), stating the version; `--check`, the release's file list
  and the Marketplace take them like every other file of `dist/`.
  `--single` (the preview page) puts the helpers inside the one file. The
  live self-test counts errors from helper files as the card's and its
  version check names them; `__test.TOOLKIT` gains a family's names once
  its file is loaded.
- **The rules a family keeps** (written down with `midnight` and
  `fireworks`, December 2026; the unit tests check each family's source):
  only core names, never another family's, and no other family's name even
  in a comment; every top-level name carries the family's prefix (`fw…`,
  `FW_…`; `clock…`, `confetti…`, `popper…`, `midnight…`, `MIDNIGHT_…`);
  no top-level `let` (a family's state lives on the run, so two windows
  never share it); nothing a show must call at its top level; and adding
  a family changes no existing show's file (a show that declares a name of
  its own at its top level keeps it, and the build does not count it as
  the family's).
  A product rule a family touches is kept inside the family, with its
  limits clamped there and unit-tested once, not passed to the show to
  keep: for `fireworks` the burst a one-off, a radius of 62 px at most, the
  bloom at 0.3 opacity at most and never white, every opacity ramp 400 ms
  or longer, at most two rockets or bursts alive, nothing full-screen,
  everything fixed to the screen and under the weather strip (a rocket's
  start above a lower strip), nothing over the show's watchers nor a
  rocket through them, and the weather's rule (none in a storm or
  exceptional weather, glows in fog, every third rocket fizzling in rain).

## Rules for every show

- **No costumes or sprites for unusual weather.** A show's art follows the place and season of its holiday, not freak weather: no summer dresses redrawn for snow in July. Weather still changes what a show does, not what its figures wear. (2 December 2026)
- **Nothing flashes** and there are no full-screen brightness changes. A lamp that goes dark and comes back, such as a firefly's (the shared firefly), comes up and dies away over at least two seconds each way and never blinks. A steady glow that only breathes (a lantern's) and a one-off burst (fireworks, a shooting star, a lighthouse's sweep) are not such lamps.
- **Characters stand on a card's top edge and overlap the card above.** A character is taller than the gap between rows, so on any row it covers the bottom of the card above for the seconds it is there; the keep-clear zone only makes the second row the first place this is seen. Accepted (2 December 2026, #7): sprites are not scaled to the gap and characters are not moved inside their own card, since both hide or shrink more than they save. The overlay never takes clicks, and only the weather strip is protected.
- **Taps pass through.** Overlays never take pointer events.
- **Reduced motion:** nothing plays when the device asks for reduced motion, except the editor's ▶ preview, which the viewer asks for and which plays with motion forced for its one window (#39). That includes what the weather puts on the cards (snow caps, puddles): the card-top overlay does not exist then. The preview's force is for its own show and that show's decorations only: the weather's caps and puddles, the history request and other shows' files still follow the device (`SHOW.deviceReduced`).
- **Hidden tab or leaving the view** stops everything and removes the overlays.
- **Scrolling rule:** anything tied to card positions fades when scrolling starts and comes back, re-measured, when it stops; nothing is measured while scrolling. Things fixed to the screen (flybys) ignore scrolling.
- **Dialogs:** card-tied things hide while a Home Assistant dialog is open and return when it closes.
- **Keep clear of the weather strip.** The strip's rectangle and everything above it are a keep-clear zone. Only cards with enough room under it carry characters and decorations, so shows play from the second row down; jumps are flattened under the line; flybys are lowered. Snow caps are exempt. Puddles are not: a card with no room for one under the line has none. Everything a show draws counts: characters and what they carry, particles, the visible part of glows, decorations. Conformance tests and the live self-test check it.
- **A weather card lower on the dashboard.** The zone is measured where the strip is on the screen now, whether it sits in the flow of the page and scrolls or is fixed or sticky: it is re-measured when scrolling stops and at the start of every pass and flyby. The strip divides the screen, and the shows play on the larger side of it. While there is more screen under the strip than between the top bar and the strip (the usual case, the strip at the top), the zone is the strip and everything above it. Otherwise (the weather card lower down, cards above it) the shows play on the cards above it: the zone is the top bar plus the strip and everything below it, and flybys pass between the top bar and the strip. A strip scrolled out of view leaves only the top bar. Playing on both sides at once was rejected: a show's own particles and moves know one line, and a character crossing from one side to the other would pass through the strip.
- **Turning rigs declare their reach.** Something an actor carries that swings or turns (a kite on its string) can reach higher than its resting place. The core works out that reach whenever a show turns it through the run (`data-sf-reach`), so routes and the safety net allow for it; the checks report an actor with a turning rig and no declared reach.
- **Fallback:** when fewer than two usable cards are found, characters walk along the bottom of the screen instead.
- **One row of cards right under the strip** (no room for characters anywhere): the cards stand in for decorations, which are lowered onto the card where they would reach above the line, so they overlap the card's top edge instead of the zone. Characters keep off them and walk along the bottom of the screen; dropped gifts fall off the screen. The bottom edge of the screen was considered as the stand-in, but shows choose cards in the upper part of the screen for their scenes.

## Content rules

- **Always a character,** unless showing it would be offensive. Then a stand-in from the tradition (pilgrims, swimmers, the chariot without its rider), never one that could be mistaken for the figure left out.
- **Religious and traditional figures, symbols and pageant roles are in scope when drawn respectfully, with a stand-in only for what would offend, mock or be contested; still no clergy caricature, no copyrighted characters, no real people** (relaxed 4 December 2026; the research's older "show: false" notes predate it). All art is original pixel art embedded in the show's file.
- **A holiday is a small story over several days,** not a one-day doodle: a lead-up (two days by default), the day, an afterglow (two days by default).
- **Lead-up and afterglow lengths are judged show by show** from what the custom really does on each day. A long lead-up only when each of its days has its own recorded custom: Maslenița keeps six days because each day of Cheese Week has its own named custom. A minor holiday gets a short one (Lăzărelul: one rehearsal day before, one quiet day after). There are no per-holiday exception rules (no variant for a show that falls inside a bigger holiday, no special case for a year when two meet): the overlap rule decides, and a viewer who does not want a show switches it off. Decided 1 December 2026.
- **Shows react to the real weather, daylight and temperature** (umbrellas in rain, snow on hats and snow caps on cards, lanterns at night and in fog, sunglasses in heat, a slip on ice).
- **Every holiday must work in every weather, anywhere.** Someone can switch a holiday on in the other hemisphere, in the far north or in the mountains; snow on a "summer" holiday and heat on a "winter" one are normal inputs. Nothing may assume the weather from the calendar.
- **A phase that may never come.** Near the poles a day can be all night, all daylight, or have a dusk without a dawn. A part or beat of a show tied to a phase (Santa from dusk on 24 Dec, Anul Nou's rockets at night, the wolves and ghosts of Sf. Andrei, …) **does not play when its phase does not come, and the rest of the show plays normally**: nothing waits or stalls for a phase. No new phases and no solar calculation: the phase is read from the sun as always. Fixed once in the core (a part's `phases`, `phaseOk`, the scheduler); every show picks a scene for every phase. Tests run every show through simulated days in the card's own phases. (#2)
- **No hemisphere option.** The card depends on the sun's position, the current weather and the temperature, not on the season of the year.
- **An everyday show is its weather.** It is due only while its own condition holds, so it is not played in other weather, and a developer who forces it in other weather sees nothing (a snowman without snow, fireflies at noon). Inside its condition it still reacts to what can vary: the fireflies to cloud, to the temperature band and to the evening or the small hours.
- **One firefly.** Every show's fireflies are the same shared picture: a small bug with a quiet outline, dimmer while its lamp is down, a lamp of a few pixels and a soft halo with a faint darker shade around it, so that it reads on a white card and on the night sky alike without the card knowing what is behind it. A swarm has at most ten (six on a phone) for every show, so Sânziene's busiest night is ten too. The core fades a swarm out when a window ends, so no firefly is removed lit.
- **Snow caps follow the weather.** Every show puts snow caps on the cards while it snows, whatever its date (they used to be on by default only for shows in December to February, so snow on 1 June or Sânziene left the cards bare). A show may still switch them off (`snowCaps: false`), but only when its own scene covers the card tops so that caps would hide it or clash with it, never because of its date; the reason goes next to the field. No show does today, and a unit test says so.
- **A deliberate look in every weather.** Every part of every show is played in every condition family, every temperature band, by day and by night. What a character wears or does in the weather comes from the shared looks (`LOOKS`, one place in the core): an umbrella in rain and storms, snow on the head in snow, sunglasses in the heat, a lantern glow at night and in fog, a hurry in storms and in exceptional weather, a slip on ice, breath in a frost; a character without sunglasses of its own sweats in the hot band (a drop from the brow now and then), so a winter costume at 35 °C reads as hot rather than wrong. The wind on cloth, ribbons, leaves and poles is a shared look too (`windOf`, `sway`: wet and limp in rain, a breeze, windy, a storm), the same in every show. A show adds its own touches on top (a fan, a parasol, wrapped hives); it never assumes the weather from its date. The browser conformance suite renders each part in a fixed covering design (`tests/browser/lib/matrix.mjs`, `weatherRuns`): once in every condition family, at least once in every band and in every phase the part may play in, and, since a look depends on a weather and a band or a phase together, in every look-defining weather the part can meet: hot and dry (sunglasses, sweat; clear where it can), freezing and dry (the slip), snow at night, a dry night (the glow alone), fog by day (the glow in daylight) and rain and storm (the umbrella). That is still 8 runs a part (6 for the snowman, which meets only snow; 3 for the fireflies, which meet only two families, three bands and the night, and only in the weather states they name); a unit test checks the covering against `LOOKS` for every part. It does not render every family × band × phase triple: the unit conformance suite does that only for each show's planning functions.
- **Sf. Andrei's garlic hangs on the card.** The braids hang from the top-right corner down the card's face, as garlic hangs at a door. Accepted: they cover that corner on up to six cards for the five days of the show.
- **A few main days dress every card,** the way snow caps do: confetti on 1 January, frost and icicles at Boboteaza, a flower on every card on 8 Martie. This is deliberate and stays; there is no limit on the number of cards and no density option.
- **Easter nights:** on Monday and Tuesday night the hare hunts by lantern and then sleeps; nothing carries a light on Saturday or Sunday night.
- **Christmas Day has the tree:** the finished tree and unopened gifts on 25 Dec, the wrappings from 26 Dec. The tree is finished when the day's window opens (no sparkle step), its lights keep their rule (a soft glow at dusk, at night and in fog), and each part's decorations leave when the date leaves that part.
- **Paparuda: real rain is the answer to the rite.** When it rains nothing is thrown, the villagers wear their buckets as hats and the dancer alone has no umbrella. The card cannot know a drought, so the show keeps the calendar day (Orthodox Easter + 18).
- **Caloianul's girls go without umbrellas in rain** (they throw their arms up: the rain is what the doll was for); in a storm they take the shared umbrella.
- **Maslenița has no effigy and no bonfire;** the week is the blini, the visits, the chain dance and the bow of Forgiveness Sunday.
- **Drink that belongs to a custom stays in it.** Jugs, cups and barrels are drawn as plain sprites, with no labels and no jokes about drunkenness (they could as well hold juice); Armindeni keeps its wine jug and cups. This replaces the earlier unwritten habit of leaving drink out. Decided 2 December 2026.

## Calendar

- **First set: a Romanian calendar with 28 shows:** 26 holidays and two everyday shows: a snowman, which is built whenever it snows on a date without a holiday, and fireflies with a watching cat on clear, mild nights without a holiday. Orthodox Easter. The nationwide holidays: Moș Nicolae, Ignat, Christmas (carollers before, Capra and Ursul after), Anul Nou, Boboteaza and Sf. Ion, Dragobete, Mărțișor and Babele, 8 Martie, Florii, Paște, Armindeni, 1 Iunie, Rusalii, Sânziene, Sf. Ilie, Sf. Maria, Sf. Andrei, 1 Decembrie. The regional ones (#19–#27 without #25): Maslenița, Cucii, Lăzărelul, Junii Brașovului, Caloianul, Paparuda, Sâmbra oilor, Tânjaua de pe Mara. Every show is on by default; a viewer switches off what is not kept where they live.
- **The Serbia calendar** (`serbia`, December 2026). First shows: Božić (`bozic-rs`, 7–9 January, lead-up 1: Badnji dan, no afterglow), Sretenje (`sretenje-rs`, 15–16 February, no lead-up or afterglow) and Prvi maj (`prvi-maj-rs`, 1–2 May, lead-up 1: the eve's tents, no afterglow). Each window has only the days on which something drawable is recorded: Božić's second lead-up day (Tucindan) has only the roast, which is left out, and Little Christmas on 14 January is too far for an afterglow; Sretenje's two days each judge their own sky, since nothing is remembered. Content: Božić has no nativity, priest, church, gunfire or roast animal (the oak badnjak, the straw, the hearth and the first visitor, an ordinary neighbour, carry it); Sretenje keeps the folk half only (the bear and its shadow, a household candle; nothing of the uprising, the constitution or the flag, and no red, blue and white together); Prvi maj is the outing, not the politics (no flags, banners, slogans or marches; drink as plain vessels), and its wake-up band is left out because it is recorded for one town only. Every holiday of a calendar is national or regional, with no variants or forms of one show (the maintainer's rule for every country): a regional custom such as Lazarice is a regional holiday of its own. A card without `shows.cultures` keeps the Romanian set; the Serbian shows play when Serbia is picked, and meet Romanian ones only when both are (then the overlap rule decides: Badnji dan yields to Boboteaza's main day, Prvi maj takes turns with Armindeni on 1 May).
- **Overlap rule:** any holiday beats every everyday show. That holds for the whole date: in a holiday's lead-up and afterglow too, and in a phase of the day in which that holiday plays nothing. When the conditions of two everyday shows hold at once, the first id alphabetically plays (none of today's can meet). Between holidays, the day itself beats a lead-up, which beats an afterglow; then the nearer day. **Shows whose main days fall on the same date take turns,** whatever the number of main days each has: they alternate run windows; the first window after the page opens plays the show the clock gives (which run window of the card's rhythm, a run and a pause long, the time falls in), so short visits at different times see each show; nothing is stored. (The clock as the start is the working choice of a review, awaiting the maintainer's confirmation; the first id alphabetically, the earlier rule, let a short visit see only that show.) Two lead-ups, or two afterglows, at the same distance take turns the same way. No show wins by its id, and there is no priority number and no nationwide or regional rank. The card resolves overlaps at runtime, every day, from the shows switched on and each show's date rule (Easter is computed, nothing is fetched); the editor never stores a schedule; its "Coming up" shows the next 30 days with the same resolver (`agenda`).
  The turn passes on after every window (also one cut short), and the next show comes after the usual pause. A show whose part may not play in the phase of the day now, or whose file could not be loaded, is passed over for that window. Whose turn it is lives in the page's memory only. Decided 30 November 2026.
  Main days that meet in the first set, for example (the unit conformance suite resolves every main day of every show 2026–2035 and checks each plays, alone or taking turns): 8 Martie and Mărțișor every 8 March; Paparuda's Thursday is Caloianul's third day every year; Armindeni with Caloianul and Paparuda on 1 May 2031, 2042 and 2053; Armindeni with Sâmbra oilor when 1 May is the first Sunday of May, and with Junii Brașovului too when that is also Easter + 7 (2033, 2044); Junii and Sâmbra oilor whenever Orthodox Easter is the last Sunday of April (2030, 2035, 2038, …); Junii, Sâmbra oilor and Tânjaua on the Sunday after Easter when Easter is the first Sunday of May (2027, 2032, 2040, 2043, 2051, 2054, 2059, …); Armindeni and Paște's Monday or Tuesday (2035, 2046, 2057); Cucii or Maslenița with Mărțișor's days in some years (Maslenița also with Dragobete in 2058), three ways with 8 Martie on 8 March 2038, 2049 and 2060; Cucii and Dragobete on 24 February 2031, 2042 and 2053. All take turns. Tânjaua (the second Sunday of May) falls on Orthodox Easter Sunday only in 2078; then it takes turns with Paște.
- **A day starts at solar midnight,** the sun's lowest point, not at the clock's midnight: a night belongs to the day whose evening it began in, so Christmas Eve's dusk-and-night Santa never turns up at 1 am on the 24th. The card reads it from the sun entity, never from the clock's hour: the effective date is the local date of `next_midnight` (the next solar midnight) minus 12 hours, which holds whether solar midnight falls before or after the clock's. While sun.sun has no usable `next_midnight` (unavailable during a restart), the card keeps the last usable one it saw, in memory only, so the date does not flip back to the clock's and forth; the clock's date applies only when it never had one; a preview date is used as given. No hemisphere logic. **Dates are the browser's local dates**, like the whole calendar: the effective date is taken in the browser's time zone, not the home's, so a viewer far from the home's time zone may see the neighbouring date for a few hours around the rollover. Accepted as it is. **Known gap: the poles.** At the poles themselves the sun's lowest point is not a useful boundary and the date may misbehave there; nothing is written for that case.
- **A part hidden by the overlap rule stays.** When a culture's own set hides a part of a show (Sf. Andrei's afterglow behind 1 Decembrie; 8 Martie's lead-up and afterglow behind Mărțișor; Maslenița's afterglow day, which is always Cucii's main day, and Cucii's lead-up, which never plays while Maslenița is on; Florii's lead-up, Orthodox Easter −9 and −8, which yields every year to Lăzărelul's nearer Friday and its Saturday; Paparuda's lead-up (Easter + 17), which is always Caloianul's second main day and so plays only with Caloianul off; Lăzărelul's quiet afterglow, which falls on Florii's main day and so plays only when Florii is off), the part is kept and tested by preview: it plays for anyone who switches the other holiday off.
- **A region for every holiday,** a calendar fact (`region`): "nationwide" for the whole country of its culture (18 Romanian holidays, Armindeni among them: it is kept across the countryside), or the regions where it is kept, by name, broadest first (Maramureș; Muntenia and Dobrogea). It is for people only, the visual editor's tags and region chips (a chip Nationwide first, then each region; "nationwide" is no tag); it plays no part in the overlap rule and gives no rank. Shows fall into three kinds: a country's national holiday show, a country's regional holiday show, and a generic show outside holidays (the snowman, the rain, the fireflies). Only the first two carry a place (see #35); a generic show has none and plays wherever its weather holds.
- **Sâmbra oilor: the first Sunday of May, except when that Sunday is Orthodox Easter; then the Sunday after** (2027, 2032, 2040, 2043, 2051, 2054, 2059, …), as the real gathering moves. The core's date rule says it as data: `DATE.nthWeekday(5, 0, 1, 1, 7)`, the n-th weekday moved by a number of days when it falls on Orthodox Easter Sunday. Decided 1 December 2026.
- **Armindeni in Holy Week** plays the full show as usual; no special case. Where its eve and day meet Paște's lead-up they win it, being nearer their main day (Good Friday and Holy Saturday in 2027 and 2032; Holy Thursday and Good Friday in 2043 and 2054). When 1 May is Easter Monday or Tuesday (2035, 2046, 2057) it takes turns with Paște's main day like any shared day. Whoever does not want it switches it off. Decided 1 December 2026.
- **Every show is on by default,** Cucii and Lăzărelul included, although each hides a neighbour's part while both are on (Maslenița's afterglow behind Cucii's day; Florii's lead-up behind Lăzărelul, and Lăzărelul's afterglow behind Florii's day).
- **The Netherlands calendar** (`netherlands`, December 2026; Koningsdag, dauwtrappen, Dierendag and, with Germany, Martinstag shipped in 0.2.6). National shows, in this order: Koningsdag (27 April; 26 April when the 27th is a Sunday, `DATE.fixedMoved(4, 27, 0, -1)`), Sint-Maarten (11 November), dauwtrappen (Ascension Day, `DATE.westernEaster(39)`), Dierendag (4 October), IJsheiligen (11 to 14 May), Bevrijdingsdag (5 May). Regional shows, by province and nothing smaller (a custom of one town is offered to its whole province): Carnaval (Limburg, Noord-Brabant), the Vierdaagse (Gelderland), the Easter fires (Overijssel, Gelderland, Drenthe), 1 April in Brielle (Zuid-Holland), then the rest of the research's list. Every holiday is national or regional, with no further split; regional shows follow the same rules as the Romanian ones. The rules for the set: no royalty or politicians (King's Day is the street market); no St Nicholas helper of any kind, and the saint is never seen (the shoe, the carrot, the riderless white horse and the steamboat carry it); no painted faces anywhere; a flag only as a small flag on a house; fires steady, and no closing fireworks; nothing plays on the evening of 4 May, the remembrance before Liberation Day (no Dutch show has a part there). The first Sunday of Advent is `DATE.weekdayOnOrAfter(11, 27, 0)`. **None of the four Romanian shows joins the Dutch set as it is** (decided 4 December 2026, judged as a Dutch household would): each is built on Romanian customs a Dutch viewer would not recognise as their own feast, and a show has one date rule. They are left to the Romania calendar, and the Dutch set gets its own:
  - **Sinterklaas** (`sinterklaas-nl`, 5 December, lead 7, after 1): not Moș Nicolae, who walks the cards on 6 December as a visible gift-bringer; in the Dutch set the saint is never seen and no helper is drawn. The shoe by the door with a carrot for the horse through the week before, the riderless white horse on the roofs, pepernoten, the chocolate letter, the sack on the step on the evening of the 5th; on the 6th the steamboat leaves.
  - **Kerst** (`kerst-nl`, 25–26 December, both days main, after 2): not Crăciun (the carollers' star, covrigi, Capra and Ursul are Romanian, and Santa is not the Dutch gift-bringer). On the 24th the box from work and the tree lit; on the first day the long Christmas dinner by candlelight; on the second the visit by day and a second dinner in the evening; afterwards the tree, carried out bare on the 28th; no crib figures.
  - **Oud en Nieuw** (`oud-en-nieuw-nl`, 31 December–1 January, both days main, after 1): not Anul Nou (Plugușorul and the sorcova are Romanian). Oliebollen, the countdown, the New Year's dive in the sea on 1 January; no fireworks (nothing flashes, and the set allows steady flames only).
  - **Pasen** (Western Easter Sunday and Monday, lead 2, after 0): not Paște (the Orthodox date, red eggs, egg knocking, cozonac). Its own show, `pasen-nl` (decided 4 December 2026; replaces the earlier idea of one Western Easter show the Netherlands would share with Germany): eggs painted at the kitchen table, a plain hare leaving eggs at dawn, the hunt, the Easter loaf, a calm Good Friday. See "Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia".
- **A holiday's id is its own name plus its country's code** (decided 4 December 2026): `<name>-<country>`, the name as people in that country call the day, in their language, and the country's two-letter ISO code in lower case (`koningsdag-nl`, `halloween-us`, `bozic-rs`). Always the suffix, not only when two countries would clash, so no id is ever odd for good. Lower-case ASCII letters and digits joined by hyphens, starting with a letter; accents dropped (`bozic`, `fete-de-la-musique`), the language's own plain spelling where it has one (`siebenschlaefer`), numbers as words (`quatorze-juillet`), no leading article. A regional holiday carries its country's code, never a region's (the region stays the `region` fact). A show two calendars share keeps the id of the country whose custom it draws (`martinstag-de` is also the Netherlands' 11 November). Everyday shows have no country and no suffix and are named in English (`snowman`, `fireflies`); helper families are plain English nouns. The calendar keys (`romania`, `usa`, …) are a separate list. The 18 country shows took their ids before their first release (0.2.6). **The one exception, for now:** the 26 Romanian holidays keep their released ids (`christmas`, `anul-nou`, `paste`, …), which users' YAML and preview links already name; they move to the `-ro` form in one later release, with the old id still read as an alias.
- **France** (`france`, December 2026, shipped in 0.2.6). First five shows, all nationwide, each one day: La Chandeleur (`chandeleur-fr`, 2 February: the crêpes tossed with a coin in hand, and the real sky read for winter's end), Poisson d'avril (`poisson-d-avril-fr`, 1 April: paper fish on backs), Le 1er mai (`premier-mai-fr`, 1 May: a sprig of lily of the valley), Fête de la musique (`fete-de-la-musique-fr`, 21 June: street music from dawn to night) and Le 14 juillet (`quatorze-juillet-fr`, 13–14 July: the firemen's ball on the eve, the village band, the long table, the torchlit walk and slow soft fireworks; no parade, no military). Its Christmas, New Year and Easter are planned as shows of their own (`noel-fr`, `jour-de-l-an-fr`, `paques-fr`; see "Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia").
- **Germany** (`germany`, December 2026, shipped in 0.2.6). First three shows: Karneval (`karneval-de`, Western Easter −52 to −47: Weiberfastnacht's cut ties, the street parades, Rosenmontag, the straw doll on Tuesday night, the purses washed on Ash Wednesday), Siebenschläfertag (`siebenschlaefer-de`, 27 June: a dormouse lays the real sky out as a seven-week forecast) and Martinstag (`martinstag-de`, 11 November with its eve: the lanterns, the goose, the riderless white horse, the bonfire and the bread men; the saint is never seen). Martinstag is also the Netherlands' show for 11 November. Which Romanian shows fit German dates is in BACKLOG.
- **Going global is the direction:** pick-and-choose holidays for many cultures, with templates that pre-select a set for a culture or region.
- **The United States calendar** (`usa`, "United States" in `CULTURES`), on a card only when it picks that calendar; a card without `shows.cultures` still plays Romania's holidays only. First four shows, chosen and ordered as a local would (December 2026, awaiting the maintainer's confirmation): Thanksgiving (the fourth Thursday of November; lead-up 2, the journey home and the pies; afterglow 1, the leftovers), Halloween (31 October; lead-up 2, carving and decorating; afterglow 1, counting the sweets), Independence Day (4 July; lead-up 1, the bunting; no afterglow) and Groundhog Day (2 February; the day only). Their limits: food and family only at Thanksgiving (no Pilgrims, no Native imagery, the live turkey never next to the dinner, parade balloons plain shapes); children clearly in costume at Halloween (no devil, gore, graves or film characters); at Independence Day the country's own flag drawn plainly and upright, as 1 Decembrie draws Romania's, no founders, no military, fireworks as one burst at a time; an unnamed groundhog whose shadow comes from the real sky (clear or partly cloudy: a shadow and six more weeks of winter; anything else: an early spring). Next, in this order: its own Christmas, New Year and Easter (`christmas-us`, `new-year-us`, `easter-us`; see "Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia"), Valentine's Day, St. Patrick's Day, then the regional ones (Mardi Gras, Lei Day, Three Kings Day, Dyngus Day, Fastnacht Day, Farolitos), then Hanukkah and Lunar New Year once their date rules exist.
- **National or regional, nothing more** (the maintainer, 3 December 2026): every holiday of every country is national or regional; a regional show carries its `region` and follows the regional rules. No smaller regional templates and no further split.

## Everyday shows

- **The snowman:** while it snows (the snow family), whatever the temperature and the time of day.
- **Fireflies (#16)** are read from conditions, never from the calendar: no month and no hemisphere. All of these must hold:
  - **the sky:** the weather state is `clear-night`, `sunny` (some sources say so at night) or `partlycloudy`. Not `windy` or `windy-variant` (fireflies do not fly in wind), so the condition names states and not the partly cloudy family; not overcast, fog, rain, storm or snow;
  - **night:** the card's night phase only (the sun more than 6° under the horizon). The card's dusk begins in full evening light, so dusk does not count. Without a sun entity there are no fireflies: the card then guesses the phase from the weather state (`clear-night` reads as night, anything else as afternoon), so the fireflies would come and go with the state through one night;
  - **mild:** the feels-like band is mild, warm or hot (above 16 °C with the default bands). Wind lowers feels-like, so a breezy night has to be warmer.

  Where there is no night (polar day) there are no fireflies, and nothing waits for one. More fireflies on a clear sky than a partly cloudy one and in the warm and hot bands, half as many in the small hours, fewer on a narrow screen: 3 to 10.
- **The fireflies are fixed to the screen** and drift slowly inside a band that keeps clear of the weather strip; they pass over cards and sky alike and ignore scrolling. Each lamp follows the rule for lights above. They fade in one by one and fade out before the window ends; they are never removed lit.
- **The character is a cat,** on one card top for the window (card-tied: it fades on a scroll and returns); without a card it can sit on (fewer than two cards, or none wide enough high enough on the screen) it sits on the bottom edge of the screen and climbs down when the window ends. It watches, swipes once and misses, gets a firefly on its nose, lies down; it sprawls in the hot band and sleeps in the small hours. Nothing is caught. A cat, not a child with a jar: the show plays at any hour of any night. Its eyes shine; it carries no light, so the fireflies are the only lights of the show.
- **Nothing stays in the pause** between windows, as for every show (only snow caps do).
- **Chosen with the show, to be confirmed** (December 2026): the skies that count, night only, the mild band as the line, no season and on by default, never on a holiday's dates, nothing in the pause until the continuous loop (#10), the cat, the counts, nothing when forced in other weather, no fireflies without a sun entity, and the small hours (half the fireflies, the cat asleep). The weather runs of the conformance suites follow a moment's named states (`weatherRuns`), so the fireflies are never played in wind.

## Choosing shows

The YAML underneath the visual editor (built, #9) stores only choices and changes, so a holiday added to a culture in a later release reaches everyone who picked that culture. `shows:` works in YAML too:

```yaml
shows:
  cultures: [romania]          # none, one or several; preselects their holidays
  holidays: { rusalii: false }  # only the changes to that preselection
  everyday: { snowman: true }   # only the changes to the defaults
```

Today's `seasons:` keeps working and is read as changes. The label is derived: "Romania", "Romania (custom)" or "custom". In the editor:

- **Holidays:** one long checkbox list of every holiday, with a search field at the top and "check all".
- **Everyday shows:** a second checkbox list for the shows without a date (the snowman, the fireflies).
- **Culture:** picking a culture preselects its holidays in the holiday list. Changing that list afterwards turns the label into "<culture> (custom)"; more than one culture, or none, is "custom".

## Visual editor

**Proposed (awaiting the maintainer's confirmation).** Built (#9) as designed in `dev/EDITOR.md`, but none of this section is confirmed yet: every bullet below is a proposal, and so are the working answers the build took for the design's open questions (listed at the end). Decided before, and not part of the proposal: only the stored shape `shows: { cultures, holidays, everyday }` ("Choosing shows"). Fetching the editor's file when the editor opens ("Design principle: the host stays idle") is part of the proposal.

Proposed:

- **A separate file, never downloaded by viewers.** The editor is `skyfolk-editor.js`, next to the core like the show files and the self-test (same folder, same query string, from `import.meta.url`), fetched only when somebody opens the card's editor. The core carries a small shell element, which `getConfigElement()` returns and which loads the file, and the preview hook; with `shows:` and the calendars this costs the core about 9 KB (about 2.6 KB gzipped); its size budget does not move. The file states its version and the core refuses another, as for show files. If it cannot be loaded the shell says so and the card is unaffected; Home Assistant's code editor remains.
- **The editor keeps the host idle and stores nothing.** It reads only the `hass` object it is handed: no request to Home Assistant, no browser storage. The only thing that persists is the card's configuration in the dashboard.
- **It writes the smallest YAML.** A value equal to its default is left out; `shows.holidays` and `shows.everyday` hold only what differs from the preselection and the defaults; a card straight from the picker stays `type: custom:skyfolk-card`. The same choices always give the same text. Whatever the editor has no control for (`bands`, `preview`, unknown keys, unknown show ids, Home Assistant's own keys) is kept untouched.
- **One function says which shows are on,** in the core, used by the card and the editor alike (`shows`, the old `seasons`, the cultures, each show's default).
- **A custom element with forms inside.** The plain options use Home Assistant's form with selector schemas (a weather entity picker, switches, sliders); the holiday lists are the editor's own, built from native controls (search field, checkboxes), because Home Assistant's list components changed three times in 2026. Where Home Assistant's form is not available, the editor draws the same schema with a small form of its own.
- **Each holiday's row shows** its next date, its lead-up and afterglow days, its culture and region, and whether it plays today; a region only filters the list and is never stored.
- **Preview plays on the dashboard, after the dialog closes:** one window of the chosen show and part, through the developer path that already exists (as `playSeasonal`), kept in memory only. Not inside the dialog: card-tied things hide while a dialog is open. Decided 2 December 2026, built (#39): the preview the viewer asks for plays with motion forced (`SHOW.force`, set only while the preview's window runs, so reduced motion rules again afterwards), and the editor says plainly, in its note, when animations are turned off on the device it is viewed from. This reverses the earlier rule that the editor never forces motion. Nothing else plays with reduced motion.
- **English only** for now, like the card; all text in one table. Dates follow the viewer's locale.

Proposed working answers to the open questions of `dev/EDITOR.md` (the build follows them; each is a recommendation of the design, not a decision):

- **A card without `shows.cultures` plays the Romanian calendar, for good** (question 2): no existing dashboard changes when a second calendar ships. A unit test keeps the holidays on by default equal to that calendar. New cards still start from `{}` (question 3, until a second calendar ships).
- **Each holiday names its calendars in its own file** (question 4): `cultures: ["romania"]`, a calendar fact like the date, carried into the core's facts by the build; the core keeps only the names (`CULTURES`). Everyday shows name none and follow their `defaultOn`; a holiday that names no culture follows its `defaultOn` too. A culture the core does not know fails the build, and so does a holiday that names cultures and sets `defaultOn: false` (it would be ignored).
- **Home Assistant's form when it is there, else the editor's own** (question 1): the editor waits up to 2 seconds for `ha-form` and otherwise draws the same schema with a small form of its own. Which one Home Assistant 2026.11 and 2026.12 give a custom editor is still to be seen on a real install.
- **"Check all" ticks a list of today's holidays** (question 5), and says so under the button; a holiday a later release adds to a calendar the user did not tick stays off.
- **"ON NOW"** marks the holiday the core's resolver plays today for this card (ticked, the overlap rule, none with Shows off); on a day that shows share, every one of them that takes turns.
- **A disabled ▶ says why** in visible words beside it ("Shows are switched off."), not only in a tooltip.
- **Number fields take what is typed:** a number in range is written as it is, anything else (an empty field, "0." on the way to "0.5") changes nothing until it is a number; nothing is clamped or snapped in the editor (the card clamps what it reads), so a field is never rewritten while the user types.
- **Changing calendars keeps the hand-made changes** that still differ from the new preselection (question 6); "Back to <calendar>" drops them all.
- **The old `seasons:` moves into `shows`** the first time the editor writes (question 7); opening and closing without a change writes nothing. Ids the build does not know stay where they are.
- **Rhythm (#10) is not in this build** (question 8): the editor shows today's `seasonal_run` and `seasonal_pause` as two number fields until #10 is built.
- **Preview after the dialog closes** (question 9), as above.
- **No per-show description yet** (question 10).
- **`bands` stays YAML only** (question 11); "Advanced" lists it when set.
- **The weather-entity suggestion in the card picker** (`getEntitySuggestion`, question 12) is not built: it is a few lines in the core once decided, and it changes the picker entry ("Names, files and release").
- **The picker entry links the README** (`documentationURL`), a help link in Home Assistant's editor.
- **The user-facing word is "Calendars"** (question 14); the YAML key stays `cultures`.
- **"They take turns" on a row** (built): a row whose next main day another ticked show shares says so ("shares its day with Mărțișor: they take turns"), worked out as if the row were ticked.
- **"Coming up"** (built, collapsed, read-only, never stored): the next 30 days for the shows ticked now, from the core's `agenda(fromDay, days, shows)`, which the "what's on today" card (#29) reuses: runs of days with the same shows ("Fri 4 Dec – Sat 5 Dec  Moș Nicolae (lead-up)"), "… take turns" where shows share a day, and "behind it: …" for a ticked show due that day but beaten by the overlap rule. Free days are left out; everyday shows are not listed (a line says they play on the days left free, when their weather comes). The hand checklist for a real Home Assistant is in `tests/README.md`.

### The 'what's on today' card

**Proposed (awaiting the maintainer's confirmation),** built in 2.2.3 (#29):

- **A second, optional card** (`custom:skyfolk-today-card`, dev `custom:skyfolk-today-card-dev`), listed in the card picker as "Skyfolk: what's on today" with a one-line description, the stub config `{}` and no live preview. It has no sky of its own and needs no options.
- **Its code is a file of its own,** `skyfolk-today.js`, next to the core like the editor's: the core carries only the shell element, the picker entry and the loader it shares with the editor (same folder and query string, once per page, the version checked, a failed load tried again at another address when the card is next attached or tapped). It is fetched only when the card is placed on a dashboard, never for a dashboard without it. About 12 KB; the build warns above 20 KB.
- **It reads only what the Skyfolk card already knows:** the first Skyfolk card drawing on the page (its config, its date from solar midnight, its weather and phase now), else a stand-in made from its own config (the same keys: `entity`, `sun`, `shows`, `seasonal`) and `hass`, which draws nothing. Today's shows come from the core's `agenda`, the same resolver as the editor's "Coming up". No entity, no request to Home Assistant, nothing stored.
- **Tapped, it explains the day phase by phase** (dawn, morning, afternoon, dusk, night; the phase now marked): the show, or the shows taking turns; the day itself (day i of n), a lead-up or an afterglow (days before or after the day); a part limited to some phases says it plays only then and that everyday shows stay away all day; a show hidden by the overlap rule is named once at the top; on a day without a holiday, the everyday shows switched on whose condition allows that phase, in words from their weather facts, and whether the weather now brings one.
- **The weather is named only as it is known:** the phase now gets the weather family and the feels-like band ("Weather now: snow, feels freezing."); later phases say nothing of their weather (no forecast is read). The shows have no weather variant labels as data, so none are invented.
- **A plain-text dialog in Home Assistant's dialog styling:** a native modal `<dialog>` in the card's shadow root, coloured by Home Assistant's theme variables (surface, text, primary colour, the dialog's radius and scrim). While it is open the card counts it as a dialog (`DIALOG.own`, `ownDialog`): card-tied things hide and a running show halts, as for Home Assistant's own dialogs. Close, Escape or leaving the view closes it. With reduced motion it says that no shows play on this device. No animation.
- **English only,** one text table (`TODAY_TEXT`), original text.

## Schedule

- The loop is to run continuously by default, with an option for pauses (#10); until that is built: about 1 min of show, then 3 min of pause. Timing details are in `dev/DEVELOPER.md`, "Schedule".
- **An idle card reacts at once.** While nothing plays, a change of what is due (seen on the card's state updates) brings the next look forward to the usual start delay, still respecting the minute's cool-down after a window: a show that becomes due (snow brings the snowman within seconds, not after the pause; solar midnight rolls into a holiday), the next part or day of its story, a phase gate that opens, or a new phase of the day while a show is due (each phase has its own scene: Christmas Eve's Santa from dusk). A change of weather that leaves the same show due changes nothing, so changeable weather keeps the run-and-pause rhythm and a long `seasonal_pause`. A window that ends with something else due than what it played (the date moved into a holiday during the snowman) is followed by a look after the cool-down, not after the pause. No requests, nothing stored; a running window is left alone.

## Structure

- **Source of truth is `src/`;** the layout is described in `dev/SEASONS.md`.
- **Shipped files live in `dist/`:** `dist/skyfolk.js` (the core, built), `dist/skyfolk-show-<id>.js` for every show (built), `dist/skyfolk-helpers-<family>.js` for every helper family (built from `src/helpers/`, see "Helper files"), `dist/skyfolk-editor.js` (the visual editor, built from `src/editor/`), `dist/skyfolk-today.js` (the "what's on today" card, built from `src/today/`) and `dist/skyfolk-selftest.js` (hand-written, not built), side by side; the Marketplace takes every `.js` file of `dist/`.
- **`npm run build`** (`dev/build.mjs`, no dependencies, deterministic) assembles the shipped files. Never edit a built file by hand; a unit test fails when one is not what the build produces.
- **A holiday is exactly three files:** `src/seasons/<id>.js`, `tests/unit/seasons/<id>.test.mjs`, `tests/browser/seasons/<id>.test.mjs`, discovered automatically.
- **Decorations** (snow caps, puddles, bunting, gifts, flowers) share one overlay layer; the snow caps and the puddles are the weather's two clients of it, drawn by the core.

## Options and developer switches

- Card options are listed in `README.md`, "Configuration"; developer options and preview tokens in `dev/DEVELOPER.md`.
- **No user-facing replay gesture.** Testing uses developer options (the `preview:` block, `setPreview()` / `clearPreview()` / `playSeasonal()` on the element, the address switch `?sf_preview=`). Precedence: address > `setPreview()` > YAML. The strip shows a PREVIEW tag with what is forced.
- **The small hours can be previewed from the address:** the token `rising` (or `rising:1`) forces the sun rising, `rising:0` setting, and `sf_rising=1|0` does the same; with `night` it gives the small hours (without it the evening), and the beats that tell the two apart play. The visual editor's preview link only carries a season and beat, so it needs nothing.
- **Puddles can be forced** for testing: `puddles: 0…4` in `preview:` / `setPreview()`, the address token `puddles` or `puddles:<n>`, `sf_puddles=<n>`.
- **Default weather entity:** `entity` is optional. Without it the card follows the first `weather.*` entity in `hass.states` in alphabetical order (stable whatever order the states arrive in). With none, the strip says "No weather entity", the sky stays neutral (the cloudy family, the cool band, the time of day from the sun), nothing is thrown, and tapping the strip opens nothing. `sun` keeps its default `sun.sun`. Examples use the neutral id `weather.home`.

## Tests

- **Unit tests** (node's test runner) and **browser tests** (headless Chromium on a mock dashboard): shared suites plus, for every season, generic conformance (parts, cleanup, scrolling rule, dialogs, reduced motion, no requests except show files from the card's own folder, and no call to Home Assistant except the one history request for puddles (the test dashboard records every call), no storage, keep-clear zone) and its own story test.
- **Live self-test** for a deployed card on a real dashboard: a separate file loaded on demand (see `tests/README.md`).
- **Screen sizes** (`tests/browser/screens.test.mjs`). Most suites run at 1280 × 800 and 390 px wide; this one runs a few shows at 11 sizes: a phone 390 × 844 at pixel ratio 3; a tablet 768 × 1024 and 1024 × 768 at 2; small table-top screens 720 × 1280, 1280 × 720 and 1080 × 1920 at 1; desktops 1440 × 900 and 1920 × 1080 at 1; 4K as 3840 × 2160 at 1 and as 2560 × 1440 at 1.5 (scaled 150 %); 6K as 6016 × 3384 at 1 (3008 × 1692 at 2 has the same device pixels and ran as well; one of them is enough). The dashboard has one section per grid column, so a big screen has many card columns. Checked at every size: the card and a sky covering the viewport, caps on every card, Santa's walk on real cards, the sleigh across the whole width inside the viewport, card-tied things inside the viewport, the keep-clear zone, the snowman on a card, sprite scaling, the frame cadence, and reduced motion (nothing plays); 1 Decembrie's bunting from card to card at 390 px, 4K and 6K.
  - **Speeds:** a walk keeps its speed in px per second at every size (the toolkit's 70 px/s, faster in a hurry); a flyby crosses the screen in its own time (about 2.5–3.5 s for the sleigh) whatever the width, so its px per second grows with the screen (about 150 px/s on a phone, 2,200 px/s at 6K). The suite holds a crossing between 1.5 and 20 s.
  - **Sprites** are drawn at whole CSS pixels per art pixel (scale 1 or 2). At a whole pixel ratio that is whole device pixels; at 1.5 a scale-1 sprite falls on 1.5 device pixels, which `image-rendering: pixelated` keeps sharp but slightly uneven. Accepted.
  - **Timing adapts to the machine; the functional checks do not.** On a developer machine at full speed the median time between animation frames while the show and the sky run must stay under 50 ms, and at least 30 frames of Santa's walk and 20 of the sleigh are seen. On CI (no GPU, a slower CPU: the 4K page ran at about 100 ms a frame there) and under `SF_CPU_THROTTLE` these are reported, and fail only on a stalled page (a median over 1 s) or too few frames to measure (5 of the walk, 3 of the sleigh); the sleigh then has to reach within two frames' travel of each edge. The frame cadence is a smoke check either way: headless Chrome paints without a GPU, so it says nothing of the real cost on a big monitor. Cards, the keep-clear zone, sprites, speeds and reduced motion are checked the same everywhere; speeds are taken from the animations' own timing, so every size's walking speed and every flyby's crossing time is compared whatever the frame rate.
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
- **Card picker:** one `window.customCards` entry for the sky card, and one for the optional "what's on today" card (type `skyfolk-today-card`, see "The 'what's on today' card"). The sky card's: (type `skyfolk-card`, name "Skyfolk", a one-line description, `preview: false`: a live preview would start the sky and shows inside the picker). `getStubConfig()` returns `{}`: no entity is needed.
- **Address switches use the `sf_` prefix** (listed in `dev/DEVELOPER.md`). The old prefix has no alias: these are developer switches, not configuration.
- **Page and console names:** element ids `skyfolk-layer`, `skyfolk-decor`, `skyfolk-show`; attributes `data-sf-*` (`data-sf-perch`, `data-sf-reach`, …); `window.skyfolkSelfTest`; the console helper `skyfolkFind`. Internal prefixes follow: CSS classes, keyframes and variables `sf-…` (one legacy exception, the keyframe `wbs-glow`), the sky object `SF`, environment variables `SF_…`.
- **Version** `0.2.6`, written once (`src/core/00-version.js`), printed in one console line ("Skyfolk 0.2.6"), stated in every show file by the build, exposed as `SkyfolkCard.version`; `package.json` carries the same number (a unit test checks it).
- **Self-test location:** the card derives the self-test's URL from its own module URL (`import.meta.url`): same folder, same query string, hash dropped. So it works from `/local/…`, from a Marketplace install (`/local/community/skyfolk/skyfolk.js?v=…`, or an older `/hacsfiles/…?hacstag=…`) and in the test server, with the install's cache tag carried over.
- **Cache tag:** the Marketplace adds its own; a manual install is a folder (every `.js` file of the release in `config/www/skyfolk/`) and the resource is `/local/skyfolk/skyfolk.js?v=N`, bumped after every update.
- **Manifest:** `hacs.json` with `name` and `homeassistant: 2026.11.0` (the oldest release verified; see "The sky"). No `filename`: the Marketplace uses the repository name as the install folder, and `dist/skyfolk.js` carries it.
- **Release:** pushing a tag `vX.Y.Z` publishes the release (`.github/workflows/release.yml`, which checks it first), with that version's `CHANGELOG.md` section as notes. Every release carries all `dist/*.js` files (the core, every show file, every helper file, the editor, the "what's on today" card and the self-test): the Marketplace takes the latest release's assets first (before the repository root and `dist/`) with the files next to the card, and shows the tag as the version.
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

## Christmas, New Year and Easter in France, Germany, the Netherlands, the USA and Serbia

Decided 4 December 2026, for release 0.2.7. Each decision below can be reopened; the reason is written next to it so that a change knows what it changes.

- **One show per country and feast.** France, Germany, the Netherlands and the USA each get their own Christmas, New Year and Easter show; Serbia gets its New Year and its Easter (Božić is built). A show stays exactly three files and holds only what is that country's: its people, its table, its props, its story and its date rule. Reason: the same feast is kept differently in each country (who brings the presents, whether there are fireworks, who hides the eggs), and a shared show would have to carry every country's exceptions. This replaces two earlier ideas: one Western Easter show for every Western calendar (#28), and one show played on a second date for another calendar.
- **A holiday's id is `<its own name>-<country>`.** The name is what people in that country call the day, in their language; the country is its two-letter ISO code in lower case (`fr`, `de`, `nl`, `us`, `rs`, `ro`): `christmas-us`, `noel-fr`, `weihnachten-de`, `kerst-nl`, `vaskrs-rs`. The rule, for every country:
  1. The suffix is always there, not only when two ids clash: Austria and Switzerland also say Weihnachten, Belgium and Canada say Noël, and Canada has a Thanksgiving on another date. A suffix added only at the second country would leave the first one odd for good.
  2. Lower-case ASCII letters and digits, words joined by hyphens, starting with a letter (as before). Accents are dropped (`paques`, `bozic`); where the language has its own plain spelling it is used (`siebenschlaefer` for ä, `djurdjevdan` for đ). Numbers are written as words (`quatorze-juillet`, `unu-iunie`). Leading articles are left out.
  3. A regional holiday carries its country's code too, never a region's; the region stays the `region` fact.
  4. A show that two calendars share keeps the id of the country whose custom it draws.
  5. Everyday shows have no country and no suffix, and are named in English (`snowman`, `fireflies`).
  6. Helper families are plain English nouns for what they draw (`tree`, `fireworks`), never a holiday's or a country's name.
  7. The calendar keys (`romania`, `usa`, …) are a separate list and do not change.

  Shows of other countries that are not yet in a release take the rule before they ship.
- **The released Romanian ids are the one exception, for now.** Their ids (`christmas`, `anul-nou`, `paste`, …) are written in users' dashboards (`seasons:`, `shows.holidays`) and in preview links. They get the `-ro` form in one later release, with the old id still read as an alias (a small change in the core; `christmas` becomes `craciun-ro`), so that no dashboard breaks. Until then they keep today's ids.
- **A show's name for people** (`name`: the editor's list, the self-test) is what the day is called in its country, as its id is, without the country, unless another show already has that name: then the calendar's name follows in brackets, so that a card with both calendars never lists the same name twice. `christmas-us` is "Christmas (United States)", because Crăciun is listed as "Christmas" until its `-ro` rename; Noël, Weihnachten, Kerst, New Year, Easter and the rest need no brackets today.
- **Fourteen ids are reserved** for these shows (ids are global: one registry for every calendar):

  | Feast | France | Germany | Netherlands | USA | Serbia |
  | --- | --- | --- | --- | --- | --- |
  | Christmas | `noel-fr` | `weihnachten-de` | `kerst-nl` | `christmas-us` | (Božić, built) |
  | New Year | `jour-de-l-an-fr` | `silvester-de` | `oud-en-nieuw-nl` | `new-year-us` | `nova-godina-rs` |
  | Easter | `paques-fr` | `ostern-de` | `pasen-nl` | `easter-us` | `vaskrs-rs` |

- **Five helper families carry what these shows would otherwise each draw again** ("Helper files"): `tree` (the fir by stages, its lights, what stands under it, the wrappings after), `sleigh` (a walk with stops, a gift-bringer's or anyone's, the sleigh's fly-past and its far-away pass), `midnight` (the clock near twelve, the strike, confetti and the swept floor, the paper popper), `fireworks` (rockets, bursts and glows with one weather rule) and `eggs` (eggs, hiding, the hunt, the basket, the hare). A family carries no figure that belongs to one country and no colour rule of one flag: the show passes its sprites, palettes and counts, so each country's gift-bringer is its own and cannot be mistaken for another's. Every product rule (nothing flashes, keep clear of the weather strip, screen-fixed things ignore scrolling, card-tied things fade on scroll, taps pass through) is kept inside the family and tested there once, not per show. A family's names carry a short prefix of their own, so that a show does not shadow one by accident, and nothing in a family has to be called at a show's top level (the build's facts sandbox has only stand-ins for helper names).
- **Three small checks join the core,** because several families and many shows need them and a family may use only core names: `evening(ctx)` (dusk, or a night whose sun is not on its way up: Christmas Eve's rule, without its date), `smallHours(ctx)` (a night whose sun is rising) and `lampsLit(ctx)` (dusk, night or fog: when lamps and tree lights glow). `LOOKS.of(ctx).glow` is night and fog only and stays as it is, because a character's lantern at dusk would change every show's look.
- **Existing shows are not touched now.** Crăciun, Anul Nou and Paște, and the fireworks inside 1 Decembrie and the national days of other countries, keep their own code until the families have landed; then they move onto the families one at a time, each a small change with before-and-after screenshots and no visible change wanted. Reason: nothing already reviewed changes while several countries are being built at once. Until then the same fireworks exist in several shows and in the family; accepted for a few weeks.
- **Fireworks only where midnight fireworks are what people do:** `silvester-de`, `new-year-us` and `nova-godina-rs`. None in `oud-en-nieuw-nl` (consumer fireworks are banned in the Netherlands from 2026, and the Dutch shows allow steady flames only) and none in `jour-de-l-an-fr` (a French New Year at home is the late supper and the kiss under the mistletoe). Every firework follows one house rule in the family: a burst is a one-off (see "Nothing flashes"), small, never white at its brightest, screen-fixed and kept clear of the weather strip.
- **Lead-up and afterglow,** each day tied to a custom of that day; where nothing is recorded the window is 0 ("Lead-up and afterglow lengths are judged show by show"):

  | Show | Main days | Lead | After | What the days are |
  | --- | --- | --- | --- | --- |
  | `noel-fr` | 24–25 Dec | 2 | 1 | 22–23 the Advent calendar window, the tree with its star and the crib at its foot; 24 the long supper, the bûche, shoes under the tree, Père Noël from dusk; 25 presents in the morning; 26 presents for the wider family |
  | `weihnachten-de` | 24–26 Dec | 2 | 0 | 22–23 the wreath with four candles, a calendar door; 24 the tree dressed in the afternoon, the closed door, the bell rung inside and the lit room in the evening; 25–26 the two feast days |
  | `kerst-nl` | 25–26 Dec | 1 | 2 | 24 the box from work, the tree lit; 25 the long dinner by candlelight; 26 the visit, a second dinner in the evening; 27 the tree still up; 28 the bare tree carried out |
  | `christmas-us` | 25 Dec | 2 | 0 | 23 baking, the lights on the houses lit from dusk; 24 stockings, cookies and milk, Santa and the sleigh from dusk; 25 the morning's gifts |
  | `jour-de-l-an-fr` | 31 Dec – 1 Jan | 0 | 1 | 31 the late supper, the kiss under the mistletoe; 1 Jan the envelope at the door; 2 Jan good wishes |
  | `silvester-de` | 31 Dec – 1 Jan | 0 | 0 | 31 metal pouring, lucky charms, the mustard doughnut, fireworks at night; 1 Jan quiet, the firework paper swept |
  | `oud-en-nieuw-nl` | 31 Dec – 1 Jan | 0 | 1 | 31 the oliebollen stall and the plate, the countdown, no fireworks; 1 Jan the New Year's dive; 2 Jan |
  | `new-year-us` | 31 Dec – 1 Jan | 0 | 0 | 31 the lit ball on its pole, paper hats, noisemakers, confetti, fireworks; 1 Jan quiet |
  | `nova-godina-rs` | 31 Dec – 2 Jan | 0 | 0 | 31 the tree with its star, the countdown, fireworks; 1–2 Jan the two days off |
  | `paques-fr` | Western Easter Sunday and Monday | 2 | 0 | Good Friday the bells fly away at dusk, calm; Saturday the silent belfry; Sunday the bells come back and drop eggs, the hunt; Monday the day off |
  | `ostern-de` | Western Easter Sunday and Monday | 2 | 0 | Good Friday calm, only the twigs hung with blown eggs; Saturday the Easter fire at dusk (steady); Sunday the hare hides, the hunt, the lamb cake; Monday |
  | `pasen-nl` | Western Easter Sunday and Monday | 2 | 0 | Good Friday calm; Saturday eggs painted at the kitchen table; Sunday the hare, the hunt, the Easter loaf; Monday |
  | `easter-us` | Western Easter Sunday and Monday | 1 | 0 | Saturday nests made in hats; Sunday the hare leaves pastel eggs at dawn, the basket, the hunt; Monday the egg roll with long spoons |
  | `vaskrs-rs` | Orthodox Easter Sunday to Tuesday | 2 | 0 | Good Friday the first red egg set on its shelf, quietly; Saturday the food; Sunday egg tapping, the wash-water bowl; Monday visits, the round Easter bread; Tuesday |

  The Western Easter date is the core's `DATE.westernEaster`, kept as data like the Orthodox one. Where these shows meet each other or the Romanian ones on a card with several calendars, the overlap rule decides as for any show: on 25 December every Christmas show picked takes turns, and `vaskrs-rs` takes turns with the Western Easter shows when the two Easters fall together (2028, 2031, 2034).
- **The gift-bringers.** Germany: never seen; the closed door and the lit room, and the small hand bell rung inside it before the door opens (nobody is seen ringing it), which serve the Christkind of the south and the Weihnachtsmann of the north alike. France: Père Noël walks the card tops with the hotte on his back and fills the shoes, drawn unlike the card's Santa and unlike any advertising figure. USA: Santa and the sleigh. Netherlands: none at Christmas, since the Dutch evening of presents is Sinterklaas. Serbia: Deda Mraz in the older long coat, with a fur cap and a staff, not the red suit; he hands the presents over in person and has no sleigh.
- **What on a Christmas tree needs a source** (decided 4 December 2026): a dressed tree's lights and balls are the tree family's generic tree and need no source of their own; a topper differs by country and does, as does anything set beside the tree or on a table (candles, a bell). Without a source the topper is `"none"` and the thing is left out. The research top-up of 4 December 2026 sourced three: `noel-fr` has a gold star on its tree, shown already in place (the day the tree is dressed is not recorded), and still no candles on its table; `weihnachten-de` has the blown-glass spire tip (Christbaumspitze), silvered, set on as the tree is dressed on the afternoon of the 24th, and the small hand bell rung unseen in the closed room at dusk before the door opens, drawn as a small bell shape by the door with no flash and no sound (its tree's candles are sourced too); `kerst-nl` has its sourced spike. Père Noël's hotte is sourced as well: a tall basket on his back on two shoulder straps, wider at the top, toys over the rim; it keeps him apart from any Santa with a sack. The crib is a sourced thing beside the tree, at home only, indoors on a card: in France a crèche of clay santons at the foot of the tree (villagers at their trades, here the shepherd and the miller; no ox or donkey, which no source names; the santons are taken from the research's regional entry `noel-provencal`, s51, since the national entry records only "the crib": a choice made for the national show, open in `BACKLOG.md`), the manger empty until the night of the 24th, then the infant laid in it, as drawn, kept for the whole window (it stays until Candlemas). Germany and the Netherlands get a crib once one is sourced for them, as the toppers were.
- **`nova-godina-rs` has 31 December to 2 January as its main days,** the eve included, so that another calendar's New Year cannot hide it behind a lead-up: in Serbia the decorated tree with its star belongs to the New Year, and the eve is the feast.
- **`vaskrs-rs` has egg tapping and the round Easter bread,** with the dye pot, the first red egg kept on its shelf for the year, the bowl of wash-water with the red egg and spring plants, and on Monday the guest given a dyed egg by the round bread. The egg hunt and the braided bread are thinly sourced and are not drawn (decided 4 December 2026): the children's egg tapping and the round bread with red eggs stand in their place. No hare: it is not part of the custom there. Paște's rule that nothing carries a light on Saturday or Sunday night stays Paște's and is not a family rule.
