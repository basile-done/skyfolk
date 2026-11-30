/*
 * Skyfolk – a Home Assistant dashboard card that paints a light, CSS-only
 * animated sky behind the whole dashboard, matching the current weather, the
 * temperature (how it feels) and the time of day, and plays small pixel-art
 * shows on the dashboard cards around holidays. No video, no images, no
 * backend work: the host only serves this file; the animation runs in the
 * browser (transform / opacity only, so it is GPU-composited and cheap on
 * phones). MIT licence.
 *
 * BUILT FILE: assembled by `npm run build` from src/
 * (dev/SEASONS.md). Do not edit it by hand; edit the sources and rebuild.
 *
 * The card itself is a one-line weather strip (condition · temperature ·
 * feels-like); tapping it opens the weather entity's more-info dialog.
 *
 * Resource: type JavaScript module. The Marketplace adds it with its own
 *           cache tag; for a manual install use /local/skyfolk.js?v=N and
 *           bump N after every update (browsers cache the file).
 * Card:
 *   type: custom:skyfolk-card
 *   entity: weather.home              # optional; default: the first weather.* entity (alphabetical)
 *   sun: sun.sun                      # optional, default sun.sun (time of day)
 *   intensity: 1                      # optional 0.3–1.5, speed/strength of the animation
 *   feels_like: true                  # optional; false = colour by the raw temperature
 *   band_strength: 1                  # optional 0.5–1.6, how far the temperature pushes the colours
 *   phase_strength: 1                 # optional 0.3–1.5, strength of the dawn/dusk tint
 *   bands:                            # optional upper bounds in °C (defaults shown)
 *     freezing: 0
 *     cold: 8
 *     cool: 16
 *     mild: 24
 *     warm: 30                        # above = hot
 *   seasonal: true                    # optional; false = no seasonal shows at all (master switch)
 *   seasons:                          # optional; turn single seasons on or off by id
 *     christmas: true                 #   (every season below is on by default)
 *     snowman: false
 *   seasonal_run: 1                   # optional 0.25–10, minutes a show keeps looping
 *   seasonal_pause: 3                 # optional 0.5–240, minutes of rest between those
 *
 * Sky = base(condition family) → temperature band mix → time-of-day mix.
 * Families: clear, partly, cloudy, rain, storm, snow, fog, exceptional.
 * Bands: freezing, cold, cool, mild, warm, hot (0.5 °C hysteresis).
 * Phases from sun.sun elevation/rising: night, dawn, morning, afternoon, dusk.
 *
 * The background is shown while this card is on screen and removed when the
 * user navigates away from the view, so other panels keep the normal theme.
 *
 * Seasonal shows: around some dates a short pixel-art show plays ABOVE the
 * cards (fixed overlays that taps pass through). A holiday is a small story
 * over several days in three parts: the lead-up (usually the 2 days before),
 * the day itself and the afterglow (usually the 2 days after); on any date
 * the actual day of a holiday wins over another's lead-up, and a lead-up over
 * another's afterglow. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show loops for `seasonal_run` minutes, then rests for `seasonal_pause`
 * minutes, and so on while the card stays on screen. One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Seasons in this file (id, then what plays):
 *   anul-nou        Anul Nou, 29 Dec–3 Jan (lead-up 29–30: children rehearse
 *                   Plugușorul on the cards with a bell and a cracking whip,
 *                   then pull a little decorated plough, while a sorcova gets
 *                   its paper flowers; 31 Dec: Plugușorul in full with wheat
 *                   tossed for luck, from dusk rockets stand ready in bottles
 *                   and a clock nears twelve, at night a child with a sparkler
 *                   lights them and they burst as slow fireworks; 1 Jan: the
 *                   sorcova taps every card into flower among confetti, a late
 *                   rocket or two at night; afterglow 2–3 Jan: confetti
 *                   thinning, a party hat, an empty glass and a spent rocket
 *                   stick, a child sweeps)
 *   boboteaza       Boboteaza and Sf. Ion, 4–9 Jan (lead-up 4–5: the frost
 *                   comes, icicles grow under the cards, a villager knocks on
 *                   the ice and the horses are groomed and get ribbons; the
 *                   day 6 Jan: three swimmers race over the cards, dive into
 *                   the icy river and climb out in blankets, riders race their
 *                   horses; 7 Jan, Sf. Ion: Ion gets a bucket of water for his
 *                   name day and both laugh, the horses trot; afterglow 8–9:
 *                   basil tied with red thread on the cards, the icicles drip,
 *                   a swimmer in a blanket sips something hot)
 *   christmas       Crăciun, 21–28 Dec: carollers carry the Steaua over the
 *                   cards, sing and get covrigi, apples and nuts while a fir
 *                   tree is decorated day by day (21–24); on Christmas Eve
 *                   night and Christmas Day Santa walks the card tops and his
 *                   sleigh drops gifts; 26–28 Dec Capra and Ursul dance from
 *                   card to card with a drummer among the gift wrappings;
 *                   looks follow the weather; snow caps in snow
 *   dragobete       Dragobete, 24 Feb (lead-up 22–23: two great tits call from
 *                   card to card and hop closer while snowdrops sprout and a
 *                   lad picks them; the day: the birds build a nest twig by
 *                   twig, the lad gives the snowdrops to a girl and they walk
 *                   the cards hand in hand, pairs of birds fly over; afterglow
 *                   25–26: the pair keeps the nest, food then eggs, among
 *                   snowdrops and crocuses in bloom)
 *   florii          Florii, Orthodox Palm Sunday (Orthodox Easter − 7; lead-up
 *                   Fri–Sat: willow twigs bud on the card corners and fatten
 *                   into catkins while a grandmother and her grandchild gather
 *                   branches from a willow leaning in at the screen's edge;
 *                   the day: the child tucks a bundle of catkin willow on card
 *                   after card, hands the grandmother a violet for her name
 *                   day, bees and swallows in fair weather; afterglow Mon–Tue:
 *                   only the bundles stay, still and quiet)
 *   ignat           Ignat, 20 Dec (lead-up 18–19, afterglow 21–22): a comedy
 *                   escape. The pig naps and dreams of the farmer's rope, then
 *                   wakes and packs a bundle; on the day he out-runs the
 *                   puffing farmer over the cards and takes a victory lap
 *                   (sled in snow, skates on ice, leaf in rain, lantern at
 *                   night; a tiptoe gag in fog); afterwards he munches an
 *                   apple in a scarf while the farmer feeds the hens
 *   martisor        Mărțișor and the days of Baba Dochia, 1–9 Mar (lead-up the
 *                   two days before 1 Mar: snowdrops push up through the cards
 *                   while a child twists the red-and-white cord; 1 Mar: a
 *                   swallow brings a long cord across the screen and the child
 *                   pins mărțișoare on the cards; 1–9 Mar: Baba Dochia walks
 *                   the cards with her sheep and sheds one of her nine
 *                   sheepskin coats a day, reacting to the real weather, the
 *                   shed coats left hanging on card corners, in her blouse on
 *                   the 9th she sits down content with a plate of mucenici;
 *                   afterglow 10–11 Mar: bows thinning out, crocuses and
 *                   violets, a stork builds on a card corner, the sheep graze)
 *   mos-nicolae     Moș Nicolae, 4–8 Dec (lead-up 4–5: a child polishes boots
 *                   and sets them out, on the 5th from dusk they stand ready;
 *                   the day 6: at night Moș Nicolae walks the cards and fills
 *                   each boot he passes (one gets the twig), by day the child
 *                   finds them full and he leaves far away; afterglow 7–8: the
 *                   child eats an orange among the wrappers, then only the
 *                   twig is left)
 *   opt-martie      8 Martie, 8 Mar (lead-up 6–7: a child draws a card for
 *                   mum, an "8" and a tulip, and hides a bouquet behind a
 *                   card; the day: a flower grows on every card and opens
 *                   through the day, the child brings a flower and the card to
 *                   a grandmother, a mother and a teacher waiting on the
 *                   cards, one hug and one heart each, bees in mild sun;
 *                   afterglow 9–10: the bouquet in a vase on a card beside the
 *                   card, petals falling on the second day)
 *   paste           Paște, Orthodox Easter Sunday–Tuesday (lead-up Good
 *                   Friday: red eggs dyed and drying, quietly, no characters;
 *                   Holy Saturday: grandmother and child paint egg patterns
 *                   while a cozonac rises and a hen wanders; Sunday: children
 *                   knock red eggs, a lamb skips, the table with cozonac and
 *                   red eggs; Monday–Tuesday: the hare's egg hunt by daylight
 *                   (by sight, by the glint at dawn and dusk, asleep by his
 *                   basket among glowing eggs at night) while a hen lays one
 *                   more; afterglow Wednesday–Thursday: the full basket,
 *                   shells, the hare naps, then walks off with the lamb)
 *   rusalii         Rusalii (Orthodox Pentecost, Easter +49, Sunday and
 *                   Monday) with the Călușari (lead-up Fri–Sat: green walnut
 *                   and lime branches on the cards, the dancers arrive one at
 *                   a time to stretch and practise the leap, the flag is
 *                   planted; the days: the troupe dances the Căluș along the
 *                   card tops behind the flag, stick taps, bells and the high
 *                   leap passing down the line like a wave, a fiddler keeps
 *                   time, on Monday the masked Mut tags along; afterglow
 *                   Tue–Wed: the branches wilt, the dancers walk home, the
 *                   flag bearer leaves last with the pole, one dancer rests on
 *                   a card fanning himself with his hat)
 *   sanziene        Sânziene (Drăgaica), 22–26 Jun (lead-up 22–23: yellow
 *                   sânziene flowers spring up on the cards, a girl in an ia
 *                   gathers them, on the 23rd she sits on a card weaving a
 *                   wreath; 24 Jun: by day she tosses flower wreaths onto the
 *                   card "roofs" (most stay, now and then one slides off and
 *                   she tries again), at dusk and night the Sânziene fairies
 *                   dance in a ring from card to card among fireflies, the
 *                   flowers glow and on a clear night the heavens open with
 *                   shooting stars; afterglow 25–26: the wreaths that stayed
 *                   dry on the roofs, fewer fireflies, a bundle of healing
 *                   herbs drying on a card corner)
 *   sf-andrei       Sfântul Andrei, 28 Nov – 2 Dec (lead-up 28–29: a girl
 *                   hangs garlic on the cards, a wolf about at dusk; 30 Nov:
 *                   by night wolves run the cards and friendly ghosts shy away
 *                   from the garlic, by day she sows wheat in a dish;
 *                   afterglow: the wheat sprouts, a last ghost peeks and
 *                   leaves)
 *   sf-ilie         Sfântul Ilie, 18–22 Jul (lead-up 18–19: midsummer heat,
 *                   bees between flowers and hives on the cards, the beekeeper
 *                   checks them with his smoker, a small dark cloud on the
 *                   eve; 20 Jul: the fire chariot crosses the sky, often, big
 *                   and with spark showers in a real storm, high and small in
 *                   fair weather, while the beekeeper shares the first honey
 *                   with a child; afterglow 21–22: honey jars on the cards, a
 *                   scorched spark trail fading the first day, the beekeeper
 *                   carries the hives away, the child eats an apple)
 *   sf-maria        Sfânta Maria and Ziua Marinei, 13–17 Aug (lead-up 13–14:
 *                   pilgrims set out over the cards with bundles and flowers,
 *                   lanterns from dusk; signal-flag bunting goes up, a paper
 *                   boat on a card; the day 15 Aug: a brig dressed in signal
 *                   flags sails along the bottom of the screen with gulls,
 *                   sailors wave, climb a card edge and play tug-of-war,
 *                   flowers and grapes on a card; at dusk the walkers lay
 *                   flowers and the ship passes far off with lit portholes;
 *                   afterglow 16–17: the bunting comes down, a straw hat is
 *                   hung up, swallows gather on a wire, the walkers go home)
 *   snowman         weather moment, while it snows and no holiday is on: a
 *                   snowman is built up step by step on a card (a second on
 *                   another card if the window is long), with snow caps; it
 *                   melts when the snow stops or the window ends
 *   unu-iunie       1 Iunie, Ziua Copilului (Children's Day): 30–31 May a girl
 *                   runs the cards with a kite that will not lift (on the 31st
 *                   it hops up for a moment) while chalk drawings appear on
 *                   the cards; 1 June the kite flies high on its string, a boy
 *                   blows soap bubbles (or eats an ice cream in the heat),
 *                   balloons are tied to card corners and a girl hops a
 *                   hopscotch; 2–3 June a caught balloon slowly deflates, the
 *                   kite lies stuck on a card with its tail hanging, the chalk
 *                   fades, a boy rides a scooter and on the 3rd the girl
 *                   fetches her kite
 *   ziua-nationala  1 Decembrie, Romania's National Day, 29 Nov–3 Dec (lead-up
 *                   29–30: a child strings tricolour bunting from card to
 *                   card; the day 1 Dec: hora dancers in folk costume on the
 *                   cards, a tricolour smoke fly-past (fireworks at night), a
 *                   child waving the flag, a steaming pot of beans; afterglow
 *                   2–3 Dec: the bunting sags, a dancer walks home humming,
 *                   the last pennant flutters away)
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (see dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: christmas       # play this season whatever the date; also
 *                                     #   christmas:lead / :day / :after and a day
 *                                     #   index, e.g. christmas:lead:1
 *   preview:                          # force inputs; unset keys follow the entities
 *     condition: snowy                # any weather state (sunny, clear-night, rainy, …)
 *     phase: dusk                     # night | dawn | morning | afternoon | dusk
 *     elevation: 3                    # or raw sun elevation (°) + rising: true/false
 *     temperature: -4                 # in the weather entity's units, like humidity
 *     humidity: 80                    #   and wind_speed (they drive feels-like)
 *     wind_speed: 20
 *     band: freezing                  # or force the temperature band directly
 *     date: 2026-12-24                # date used for seasons (YYYY-MM-DD)
 * While a preview is active the strip shows a small "preview" tag.
 * Preview from the page address (tablets, phones: no console needed):
 *   ?sf_preview=paste:day:1,snowy,night,-5   (or #sf_preview=…; HA may rewrite
 *   the query) comma-separated, any order: one season spec (as
 *   seasonal_preview), a condition, a phase, a band, a number (temperature in
 *   the entity's unit), a date YYYY-MM-DD, `force` (play even with reduced
 *   motion, this page only); `sf_preview=off` alone clears. Also as separate
 *   parameters: sf_season, sf_weather, sf_phase, sf_band, sf_temp, sf_date,
 *   sf_motion=force. Wins over setPreview() and the YAML, key by key, on every
 *   card of the page; remembered for the page's lifetime (view changes drop
 *   the query), never stored: a reload without it is back to normal. The tag
 *   then shows the spec ("PREVIEW paste:day:1 · snowy · night · -5°").
 *   Ignored while sf_selftest is in the address. Unknown tokens: console.warn.
 * Methods on the card element:
 *   setPreview({...}) / clearPreview()  same keys as `preview:`, wins over the YAML
 *                                       while set; null or {} clears
 *   playSeasonal(id?)                   start a show's active window now (ends a
 *                                       pause): that season (same syntax as
 *                                       seasonal_preview), else the
 *                                       seasonal_preview one, else the one active
 *                                       on the effective date; Promise → true once
 *                                       the window has played, false if none
 *   runSelfTest()                       live check of this dashboard (also with
 *                                       ?sf_selftest=1 in the URL, &sf_season=<id>
 *                                       for one season); needs
 *                                       skyfolk-selftest.js next to
 *                                       this file (see tests/README.md)
 */

// ==== core/00-version.js ====
// ---------------------------------------------------------------- version
// The card's version, written only here. package.json carries the same
// number (a unit test checks it); the card prints it once in the console
// ("Skyfolk 0.1.0") and exposes it as SkyfolkCard.version.
const VERSION = "0.1.0";

// ==== core/01-names.js ====
// ---------------------------------------------------------------- page names
// Every name the card puts on the page, or that the page shares with other
// scripts, comes from this table: the custom element and its alias, the
// card-picker entry, the console banner, the prefix of the card's warnings
// and errors, page element ids, CSS keyframe names, SVG mask ids, the
// self-test file, its global and its panel ids, and the show files' prefix.
// There are two builds of the same code (dev/DEVELOPER.md, "Dev build"):
//   release   dist/skyfolk.js, `npm run build`, card type custom:skyfolk-card
//   dev       dist-dev/skyfolk-dev.js, `npm run build:dev`, custom:skyfolk-card-dev
// The build picks the table by rewriting the CHANNEL line (and writes the
// commit into BUILD_STAMP for the dev banner); nothing else differs. Both
// builds can load on one page without sharing an element, an id or a global.
// What stays shared on purpose: the sf_* address switches (each build acts
// only on its own cards), the data-sf-perch marker that dashboards put on
// elements (read-only), Home Assistant's CSS variables on <html> (see
// SkyfolkCard._remove) and window.customCards (one entry each).
const CHANNEL = "release";
const BUILD_STAMP = "";
const CHANNELS = {
  release: {
    tag: "skyfolk-card", alias: "weather-background", rivals: [],
    title: "Skyfolk", banner: "Skyfolk", log: "skyfolk",
    description: "A living weather sky behind the whole dashboard, with small pixel-art shows on the cards around holidays.",
    layer: "skyfolk-layer", show: "skyfolk-show", decor: "skyfolk-decor",
    keyframes: "sf-", glow: "wbs-glow", capMask: "sf-cap-",
    selfTestFile: "skyfolk-selftest.js", selfTestGlobal: "skyfolkSelfTest", showFile: "skyfolk-show-",
    selfTestPanel: "sf-selftest-panel", selfTestPill: "sf-selftest-pill",
  },
  dev: {
    tag: "skyfolk-card-dev", alias: null, rivals: ["skyfolk-card", "weather-background"],
    title: "Skyfolk (dev)", banner: "Skyfolk dev", log: "Skyfolk dev",
    description: "The dev build of Skyfolk, for a test dashboard only. It draws nothing on a view that also has the release card.",
    layer: "skyfolk-dev-layer", show: "skyfolk-dev-show", decor: "skyfolk-dev-decor",
    keyframes: "sf-dev-", glow: "sf-dev-glow", capMask: "sf-dev-cap-",
    selfTestFile: "skyfolk-dev-selftest.js", selfTestGlobal: "skyfolkDevSelfTest", showFile: "skyfolk-dev-show-",
    selfTestPanel: "sf-dev-selftest-panel", selfTestPill: "sf-dev-selftest-pill",
    off: "Skyfolk (dev) is off: this view also has the release card",
  },
};
const NAMES = Object.freeze({ channel: CHANNEL, stamp: BUILD_STAMP, ...CHANNELS[CHANNEL] });
// The sky layers of the other builds: while one of them is on the page, this
// build leaves Home Assistant's variables on <html> to it.
const OTHER_LAYERS = Object.values(CHANNELS).map((c) => c.layer).filter((id) => id !== NAMES.layer);

// ==== core/10-sky.js ====
const LAYER_ID = NAMES.layer;
const SHOW_ID = NAMES.show;
const KF = NAMES.keyframes; // keyframe names are page-wide: each build has its own

const ICONS = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

const LABELS = {
  "clear-night": "Clear night",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Lightning",
  "lightning-rainy": "Thunderstorm",
  partlycloudy: "Partly cloudy",
  pouring: "Pouring",
  rainy: "Rainy",
  snowy: "Snowy",
  "snowy-rainy": "Sleet",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy",
};

// ---------------------------------------------------------------- palette
// Shared verbatim with dev/preview.html (built from this file) and the mood
// boards. Colours are mixed in RGB: base → band target → phase target.
const SF = {
  // Reference skies (cool band, afternoon): [top, mid, bottom]
  BASE: {
    clear: ["#8fc5f3", "#d9ecfb", "#f3f7fb"],
    partly: ["#9cc6ea", "#d5e4f2", "#eef3f8"],
    cloudy: ["#a3b1c2", "#c9d2dc", "#e3e8ee"],
    rain: ["#7f8ea0", "#aab6c4", "#cfd7df"],
    storm: ["#5a5e7a", "#8a8ea6", "#b4b7c8"],
    snow: ["#b9c6d4", "#dde5ec", "#f1f4f7"],
    fog: ["#b7bec6", "#d2d7dd", "#e6e9ed"],
    exceptional: ["#d9a066", "#e8c39a", "#f3e2cc"],
  },
  // How much the dawn/dusk colour reaches through the cloud deck.
  TINT: { clear: 1, partly: 0.8, cloudy: 0.4, rain: 0.3, storm: 0.35, snow: 0.4, fog: 0.25, exceptional: 0.5 },
  // Temperature bands. sky = clear/partly; wet = cloudy/rain/snow/fog; storm.
  // to = target per stop, t = mix per stop; the rest are layer parameters.
  BAND: {
    freezing: { sky: { to: ["#a6dff0", "#d7f1f8", "#eefafd"], t: [0.55, 0.45, 0.4] }, wet: { to: ["#9fbfd0", "#c9dde8", "#e4eef4"], t: [0.45, 0.4, 0.35] }, storm: { to: ["#2f4580", "#5f6fa8", "#9aa8cc"], t: [0.45, 0.35, 0.3] }, frost: 1, drop: 1.6, dropAlpha: 0.6, sleet: 1 },
    cold: { sky: { to: ["#86b4dc", "#c6dcea", "#e8f0f6"], t: [0.35, 0.25, 0.2] }, wet: { to: ["#8ea4b5", "#b5c6d3", "#d7e0e7"], t: [0.3, 0.25, 0.2] }, storm: { to: ["#3f4c82", "#7079a6", "#a4abc6"], t: [0.3, 0.25, 0.2] }, drop: 1.25, dropAlpha: 0.8 },
    cool: { sky: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, wet: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, storm: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, drop: 1, dropAlpha: 1 },
    mild: { sky: { to: ["#79bdf5", "#d2e8f6", "#f2efe0"], t: [0.3, 0.15, 0.3] }, wet: { to: ["#6f9f96", "#9fc8be", "#cfe3dc"], t: [0.3, 0.35, 0.35] }, storm: { to: ["#5f5a8e", "#8d86b0", "#bbb4cf"], t: [0.3, 0.3, 0.25] }, drop: 0.95, dropAlpha: 1 },
    warm: { sky: { to: ["#4f97dd", "#c9def0", "#f3e6c3"], t: [0.4, 0.25, 0.55] }, wet: { to: ["#5c8c86", "#89b0a8", "#bfd3cb"], t: [0.4, 0.4, 0.4] }, storm: { to: ["#6b4a78", "#9a7ba0", "#c3acc2"], t: [0.4, 0.35, 0.3] }, haze: 0.5, drop: 0.85, dropAlpha: 1.1 },
    hot: { sky: { to: ["#2f7fd0", "#bcd6ee", "#f6e4b4"], t: [0.5, 0.3, 0.7] }, wet: { to: ["#2a5c5e", "#5f8a89", "#9fb8b3"], t: [0.5, 0.5, 0.45] }, storm: { to: ["#56333f", "#8a5f6a", "#b69199"], t: [0.5, 0.45, 0.4] }, haze: 1, shimmer: 1, drop: 0.7, dropAlpha: 1.2 },
  },
  // Time of day. to = target per stop, t = mix per stop (scaled by TINT unless fixed).
  PHASE: {
    night: { to: ["#0b1a33", "#1d3557", "#2b4a6f"], t: [0.85, 0.8, 0.75], fixed: true },
    dawn: { to: ["#4a5b8c", "#e9b5c0", "#f7b98e"], t: [0.35, 0.3, 0.55] },
    morning: { to: ["#a9d4f5", "#dcebf7", "#f4f8fb"], t: [0.2, 0.15, 0.15] },
    afternoon: { to: ["#7fb6ea", "#d4e4f1", "#f0ebdc"], t: [0.12, 0.05, 0.12] },
    dusk: { to: ["#3b3f7a", "#c98aa0", "#f08a5d"], t: [0.45, 0.35, 0.55] },
  },
  FAMILY: {
    sunny: "clear", "clear-night": "clear",
    partlycloudy: "partly", windy: "partly", "windy-variant": "partly",
    cloudy: "cloudy",
    rainy: "rain", pouring: "rain", hail: "rain", "snowy-rainy": "rain",
    lightning: "storm", "lightning-rainy": "storm",
    snowy: "snow", fog: "fog", exceptional: "exceptional",
  },
  BANDS_DEFAULT: { freezing: 0, cold: 8, cool: 16, mild: 24, warm: 30 },
  ORDER: ["freezing", "cold", "cool", "mild", "warm", "hot"],
  PHASES: ["dawn", "morning", "afternoon", "dusk", "night"],

  hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; },
  rgb2hex(c) { return "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join(""); },
  mix(a, b, t) { const A = SF.hex2rgb(a), B = SF.hex2rgb(b); return SF.rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); },

  band(tempC, bounds) {
    const b = Object.assign({}, SF.BANDS_DEFAULT, bounds || {});
    for (const name of ["freezing", "cold", "cool", "mild", "warm"]) if (tempC <= b[name]) return name;
    return "hot";
  },
  // Band with 0.5 °C hysteresis: keep `current` while the temperature is within
  // half a degree of the boundary.
  bandStable(tempC, bounds, current) {
    const lo = SF.band(tempC - 0.5, bounds);
    const hi = SF.band(tempC + 0.5, bounds);
    if (lo === hi) return lo;
    return current === lo || current === hi ? current : SF.band(tempC, bounds);
  },
  // sun.sun -> phase
  phase(sun) {
    if (!sun) return "afternoon";
    const a = sun.attributes || {};
    const el = Number(a.elevation);
    if (Number.isNaN(el)) return sun.state === "below_horizon" ? "night" : "afternoon";
    if (el < -6) return "night";
    if (el < 8) return a.rising ? "dawn" : "dusk";
    return a.rising ? "morning" : "afternoon";
  },
  // Steadman apparent temperature (Australian BOM form). T °C, rh %, wind m/s.
  feelsLike(T, rh, windMs) {
    if (!Number.isFinite(T)) return T;
    const h = Number.isFinite(rh) ? rh : 50;
    const w = Number.isFinite(windMs) ? windMs : 0;
    const e = (h / 100) * 6.105 * Math.exp((17.27 * T) / (237.7 + T));
    return T + 0.33 * e - 0.7 * w - 4.0;
  },
  windMs(speed, unit) {
    const v = Number(speed);
    if (!Number.isFinite(v)) return NaN;
    switch ((unit || "km/h").toLowerCase()) {
      case "m/s": return v;
      case "mph": return v * 0.44704;
      case "kn": case "knots": return v * 0.514444;
      case "ft/s": return v * 0.3048;
      default: return v / 3.6; // km/h
    }
  },
  // -> { stops, css, layer params }
  sky(family, bandName, phaseName, opts) {
    const o = Object.assign({ bandStrength: 1, phaseStrength: 1 }, opts);
    const base = SF.BASE[family] || SF.BASE.cloudy;
    const B = SF.BAND[bandName] || SF.BAND.cool;
    const P = SF.PHASE[phaseName] || SF.PHASE.afternoon;
    const group = family === "clear" || family === "partly" ? "sky" : family === "storm" ? "storm" : "wet";
    const bm = B[group];
    const tint = P.fixed ? 1 : SF.TINT[family] || 0.5;
    const stops = base.map((c, i) => {
      let x = SF.mix(c, bm.to[i], Math.min(1, bm.t[i] * o.bandStrength));
      const pt = P.fixed ? P.t[i] : Math.min(1, P.t[i] * tint * o.phaseStrength);
      x = SF.mix(x, P.to[i], pt);
      // after dark the band still shows through, at half strength
      if (P.fixed) x = SF.mix(x, bm.to[i], Math.min(1, bm.t[i] * 0.5 * o.bandStrength));
      return x;
    });
    return {
      stops,
      css: `linear-gradient(180deg,${stops[0]} 0%,${stops[1]} 60%,${stops[2]} 100%)`,
      frost: B.frost || 0, haze: B.haze || 0, shimmer: B.shimmer || 0, sleet: B.sleet || 0,
      drop: B.drop || 1, dropAlpha: B.dropAlpha || 1,
      night: phaseName === "night",
      lowSun: phaseName === "dawn" || phaseName === "dusk",
      phase: phaseName,
    };
  },
};

// ---------------------------------------------------------------- layers
const CSS = `
#${LAYER_ID}{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}
#${LAYER_ID} .l{position:absolute;inset:-20%;will-change:transform}
#${LAYER_ID} .sun{inset:auto;width:60vmax;height:60vmax;right:-20vmax;top:-25vmax;border-radius:50%;
  background:radial-gradient(circle,rgba(255,236,170,.75) 0%,rgba(255,220,120,.35) 30%,rgba(255,200,80,0) 70%);
  animation:${KF}pulse 14s ease-in-out infinite}
#${LAYER_ID} .sun.am{right:auto;left:-22vmax;top:-18vmax;width:52vmax;height:52vmax}
#${LAYER_ID} .sun.hot{background:radial-gradient(circle,rgba(255,250,225,.9) 0%,rgba(255,236,170,.45) 28%,rgba(255,220,120,0) 70%)}
#${LAYER_ID} .glow{inset:auto;left:-10vw;right:-10vw;bottom:-20vh;height:70vh;
  background:radial-gradient(ellipse 60% 55% at 50% 100%,rgba(255,165,80,var(--sf-glow,.55)) 0%,rgba(255,140,90,calc(var(--sf-glow,.55) * .5)) 40%,rgba(255,140,90,0) 72%);
  animation:${KF}pulse 18s ease-in-out infinite}
#${LAYER_ID} .moon{inset:auto;width:34vmax;height:34vmax;right:-8vmax;top:-10vmax;border-radius:50%;
  background:radial-gradient(circle,rgba(230,236,255,.55) 0%,rgba(200,215,255,.2) 35%,rgba(200,215,255,0) 70%);
  animation:${KF}pulse 20s ease-in-out infinite}
#${LAYER_ID} .stars{background-image:
  radial-gradient(1.5px 1.5px at 12% 18%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 33% 42%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 58% 12%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 74% 33%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 88% 8%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 45% 70%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 20% 60%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 65% 55%,#fff 60%,transparent 61%);
  animation:${KF}twinkle 6s ease-in-out infinite}
#${LAYER_ID} .cloud{background-image:
  radial-gradient(ellipse 28vmax 10vmax at 20% 22%,rgba(var(--sf-cloud,255,255,255),.55) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 34vmax 12vmax at 62% 15%,rgba(var(--sf-cloud,255,255,255),.5) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 24vmax 9vmax at 85% 40%,rgba(var(--sf-cloud,255,255,255),.45) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%);
  animation:${KF}drift var(--sf-drift,90s) linear infinite}
#${LAYER_ID} .cloud.b{background-image:
  radial-gradient(ellipse 30vmax 11vmax at 40% 55%,rgba(var(--sf-cloud,255,255,255),.35) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 22vmax 8vmax at 75% 70%,rgba(var(--sf-cloud,255,255,255),.3) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%);
  animation-duration:calc(var(--sf-drift,90s) * 1.6);animation-direction:reverse}
#${LAYER_ID} .night .cloud{filter:brightness(.45)}
#${LAYER_ID} .frozen .cloud{filter:brightness(1.08) contrast(1.05)}
#${LAYER_ID} .night.frozen .cloud{filter:brightness(.5)}
#${LAYER_ID} .rain{background-image:repeating-linear-gradient(100deg,transparent 0 14px,rgba(255,255,255,var(--sf-drop-a,.28)) 14px calc(14px + var(--sf-drop-w,1px)),transparent calc(14px + var(--sf-drop-w,1px)) 30px);
  background-size:30px 30px;animation:${KF}fall var(--sf-fall,1.1s) linear infinite}
#${LAYER_ID} .rain.b{background-image:repeating-linear-gradient(100deg,transparent 0 22px,rgba(255,255,255,calc(var(--sf-drop-a,.28) * .65)) 22px calc(22px + var(--sf-drop-w,1px)),transparent calc(22px + var(--sf-drop-w,1px)) 46px);
  background-size:46px 46px;animation-duration:calc(var(--sf-fall,1.1s) * 1.7)}
#${LAYER_ID} .snow{background-image:
  radial-gradient(3px 3px at 10% 10%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 30% 40%,#fff 50%,transparent 52%),
  radial-gradient(3px 3px at 55% 20%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 70% 65%,#fff 50%,transparent 52%),
  radial-gradient(3px 3px at 85% 35%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 45% 85%,#fff 50%,transparent 52%);
  background-size:220px 220px;animation:${KF}snow 14s linear infinite}
#${LAYER_ID} .snow.b{background-size:300px 300px;animation-duration:22s;opacity:.6}
#${LAYER_ID} .snow.sleet{background-size:340px 340px;animation-duration:9s;opacity:.5}
#${LAYER_ID} .fog{background-image:repeating-linear-gradient(180deg,rgba(255,255,255,0) 0 60px,rgba(255,255,255,.25) 60px 120px);
  animation:${KF}drift 60s linear infinite;opacity:.8}
#${LAYER_ID} .frost{inset:0;background:
  radial-gradient(circle at 0 0,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 100%,rgba(255,255,255,.45) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 0,rgba(235,248,255,.3) 0%,rgba(235,248,255,0) 30%)}
#${LAYER_ID} .night .frost{opacity:.35}
#${LAYER_ID} .haze{inset:0;background:linear-gradient(0deg,rgba(255,238,200,var(--sf-haze,.35)) 0%,rgba(255,238,200,0) 55%)}
#${LAYER_ID} .night .haze{opacity:.3}
#${LAYER_ID} .shimmer{background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0) 0 18vmax,rgba(255,255,255,.07) 18vmax 24vmax);
  animation:${KF}shimmer 9s ease-in-out infinite alternate}
#${LAYER_ID} .flash{background:#fff;opacity:0;animation:${KF}flash 11s linear infinite}
#${LAYER_ID} .tint{inset:0;background:var(--sf-tint,transparent)}
@keyframes ${KF}drift{from{transform:translateX(-8%)}to{transform:translateX(8%)}}
@keyframes ${KF}fall{from{transform:translateY(-30px)}to{transform:translateY(0)}}
@keyframes ${KF}snow{from{transform:translate(0,-220px)}to{transform:translate(40px,0)}}
@keyframes ${KF}pulse{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
@keyframes ${KF}twinkle{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes ${KF}shimmer{from{transform:translateX(-4%) skewX(-2deg)}to{transform:translateX(4%) skewX(2deg)}}
@keyframes ${KF}flash{0%,93%,100%{opacity:0}94%{opacity:.5}95%{opacity:0}97%{opacity:.3}98%{opacity:0}}
@media (prefers-reduced-motion:reduce){#${LAYER_ID} .l{animation:none !important}}
`;

function layersFor(condition, family, sky, bandName, intensity) {
  const i = intensity;
  const fast = (s) => `${(s / i).toFixed(2)}s`;
  const out = [];
  const night = sky.night;
  const hot = bandName === "hot";
  // sun / moon / low sun
  if (night) {
    if (family === "clear" || family === "partly") out.push('<div class="l stars"></div>', '<div class="l moon"></div>');
  } else if (sky.lowSun) {
    const g = (0.55 * (SF.TINT[family] || 0.5)).toFixed(2);
    out.push(`<div class="l glow" style="--sf-glow:${g}"></div>`);
  } else if (family === "clear" || family === "partly") {
    const cls = `l sun${sky.phase === "morning" ? " am" : ""}${hot ? " hot" : ""}`;
    out.push(`<div class="${cls}" style="opacity:${family === "clear" ? 1 : 0.6}"></div>`);
  }
  // clouds
  const windy = condition === "windy" || condition === "windy-variant";
  const cloudRgb = sky.haze && !night ? "255,246,230" : "255,255,255";
  if (family === "partly" || family === "cloudy") {
    const drift = windy ? fast(35) : fast(90);
    out.push(`<div class="l cloud" style="--sf-drift:${drift};--sf-cloud:${cloudRgb}"></div>`, `<div class="l cloud b" style="--sf-drift:${drift};--sf-cloud:${cloudRgb}"></div>`);
  }
  // precipitation
  if (family === "rain" || family === "storm") {
    out.push(`<div class="l cloud" style="--sf-drift:70s;opacity:.5;--sf-cloud:${cloudRgb}"></div>`);
    const base = condition === "pouring" ? 0.7 : family === "storm" ? 0.9 : 1.2;
    const fall = fast(base * sky.drop);
    const a = (0.28 * sky.dropAlpha).toFixed(2);
    const w = sky.drop > 1.3 ? "0.7px" : sky.drop < 0.8 ? "1.6px" : "1px";
    const vars = `--sf-fall:${fall};--sf-drop-a:${a};--sf-drop-w:${w}`;
    out.push(`<div class="l rain" style="${vars}"></div>`, `<div class="l rain b" style="${vars}"></div>`);
    if (family === "storm") out.push('<div class="l flash"></div>');
    if (condition === "snowy-rainy" || condition === "hail") out.push('<div class="l snow b"></div>');
    else if (sky.sleet) out.push('<div class="l snow sleet"></div>');
  }
  if (family === "snow") out.push('<div class="l cloud" style="--sf-drift:80s;opacity:.6"></div>', '<div class="l snow"></div>', '<div class="l snow b"></div>');
  if (family === "fog") out.push('<div class="l fog"></div>');
  // temperature layers
  if (sky.frost) out.push('<div class="l frost"></div>');
  if (sky.haze) out.push(`<div class="l haze" style="--sf-haze:${(0.35 * sky.haze).toFixed(2)}"></div>`);
  if (sky.shimmer && !night && family !== "rain" && family !== "storm") out.push('<div class="l shimmer"></div>');
  return out.join("");
}

// ==== core/20-art.js ====
// ---------------------------------------------------------------- pixel art
// Everything from here on runs in the browser only: no Home Assistant calls,
// no fetches; the inputs are the weather/sun states the card already receives.
//
// Sprites: one string per pixel row, one character per pixel ("." = clear),
// colours from a palette (PAL, or a season's own palette built on it).
// Sprites get a 1-pixel dark outline ("o") when painted; overlays (snow,
// sunglasses) are drawn on the outlined frame grid without one.
const PAL = {
  r: "#d63a33", d: "#8e2320", w: "#f6f6f2", s: "#f3c39c", k: "#2e2a2a", y: "#f2c443", b: "#8b5a2e", l: "#c99a63",
  a: "#6a4a2a", o: "#33201f", u: "#2d5ea8", v: "#5a8fd6", g: "#9ad0ff", n: "#ffffff", e: "#3f9a4a",
};
// fr(base, { row: "replacement", … }): a frame made from another one.
const fr = (base, rows) => base.map((row, i) => rows[i] || row);
// Umbrella, 17 × 17: canopy and shaft (col 8 ends in the holder's hand). Any
// character can carry it (LOOKS.dress).
const UMBRELLA = [
  "......uuuuu......", "....uuvvvvvuu....", "..uuvvvvvvvvvuu..", ".uvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuu",
  "u.u.u.u.k.u.u.u.u", ...Array(11).fill("........k........"),
];

// Paint frames side by side into one image (once, on first use). ring adds
// the 1-pixel transparent border and dark outline. pal: the palette.
// → { url (data: PNG), w, h (one frame, px), n (frames) }
function paint(frames, k, ring = true, pal = PAL) {
  const b = ring ? 1 : 0, rows = frames[0].length, cols = frames[0][0].length, n = frames.length;
  const W = cols + 2 * b, H = rows + 2 * b;
  const c = document.createElement("canvas");
  c.width = W * n; c.height = H;
  const g = c.getContext("2d"), img = g.createImageData(W * n, H);
  const at = (f, x, y) => (frames[f][y] && frames[f][y][x]) || ".";
  for (let f = 0; f < n; f++) for (let y = -b; y < rows + b; y++) for (let x = -b; x < cols + b; x++) {
    let ch = at(f, x, y);
    if (ring && ch === "." && (at(f, x - 1, y) + at(f, x + 1, y) + at(f, x, y - 1) + at(f, x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    img.data.set([...SF.hex2rgb(pal[ch] || PAL[ch]), 255], ((y + b) * W * n + f * W + x + b) * 4);
  }
  g.putImageData(img, 0, 0);
  return { url: c.toDataURL(), w: W * k, h: H * k, n };
}

// A season's art: { name: { frames, scale = 2, ring = true, pal = PAL } }.
// lazyArt(defs) → a function that paints them all once (on the first show)
// and returns { name: sprite }. The same defs go into the season's `art`
// field, so the conformance tests can check the data. art.release() drops the
// painted images (painted again on the next use); the art a season file makes
// is released when its show stops being the current one (core/85-loader.js).
const ART_MADE = []; // made since the last defineSeason: that season's art
function lazyArt(defs) {
  let done = null;
  const art = () => done || (done = Object.fromEntries(Object.entries(defs).map(([k, d]) => [k, paint(d.frames, d.scale || 2, d.ring !== false, d.pal || PAL)])));
  art.release = () => { done = null; };
  art.painted = () => !!done;
  ART_MADE.push(art);
  return art;
}
const SHARED_ART = { umbrella: { frames: [UMBRELLA] } };
const sharedArt = lazyArt(SHARED_ART);
ART_MADE.length = 0; // the core's own art is kept

// ==== core/30-calendar.js ====
// ---------------------------------------------------------------- calendar
// Dates are LOCAL calendar dates, handled as day numbers (days since
// 1970-01-01 of the proleptic Gregorian calendar, computed from the local
// year/month/day with Date.UTC). No milliseconds are ever added to a local
// Date, so DST changes and midnight cannot shift a day.
const DAY = {
  num: (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5), // m 1–12; overflowing d rolls over
  of: (date) => DAY.num(date.getFullYear(), date.getMonth() + 1, date.getDate()),
  ymd(n) { const u = new Date(n * 864e5); return [u.getUTCFullYear(), u.getUTCMonth() + 1, u.getUTCDate()]; },
  date(n) { const [y, m, d] = DAY.ymd(n); return new Date(y, m - 1, d, 12); }, // local noon
  iso(n) { const [y, m, d] = DAY.ymd(n); return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; },
  weekday: (n) => (((n + 4) % 7) + 7) % 7, // 0 = Sunday (1970-01-01 was a Thursday)
};

// Orthodox Easter: the Julian computus (Meeus), converted to the Gregorian
// calendar (+13 days in 1900–2099). Returns a day number.
function orthodoxEaster(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
  return DAY.num(y, month, day) + Math.floor(y / 100) - Math.floor(y / 400) - 2;
}
// Western (Gregorian) Easter: the anonymous Gregorian algorithm.
function westernEaster(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return DAY.num(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
}

// Date rules for a season's `day`: rule.occ(year) → [{ start, end }] (day
// numbers, inclusive) of the occurrences that START in that year. rule.how
// records how the rule was made (["fixed", 12, 25, 12, 25]), so the build can
// write it into the core as data and the core can make it again
// (DATE[how[0]](...how.slice(1))); null for DATE.custom, which is code.
const rule = (label, occ, how = null) => Object.freeze({ label, occ, how: how && Object.freeze(how) });
const DATE = {
  // A fixed month/day, or a range to (m2, d2); a range may cross New Year
  // (DATE.fixed(12, 31, 1, 1) is 31 Dec – 1 Jan). 29 Feb becomes 1 Mar in
  // other years.
  fixed(m, d, m2 = m, d2 = d) {
    const wrap = m2 * 100 + d2 < m * 100 + d;
    return rule(`${d}.${m}${m2 !== m || d2 !== d ? `–${d2}.${m2}` : ""}`, (y) => [{ start: DAY.num(y, m, d), end: DAY.num(wrap ? y + 1 : y, m2, d2) }], ["fixed", m, d, m2, d2]);
  },
  // Orthodox Easter Sunday + offset days (Palm Sunday −7, Pentecost +49), `days` long.
  orthodoxEaster(offset = 0, days = 1) {
    return rule(`Orthodox Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = orthodoxEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["orthodoxEaster", offset, days]);
  },
  westernEaster(offset = 0, days = 1) {
    return rule(`Western Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = westernEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["westernEaster", offset, days]);
  },
  // The n-th weekday (0 = Sunday) of a month; n = -1 is the last one.
  nthWeekday(m, weekday, n, days = 1) {
    return rule(`weekday ${weekday} #${n} of ${m}`, (y) => {
      let s;
      if (n > 0) { const first = DAY.num(y, m, 1); s = first + ((weekday - DAY.weekday(first) + 7) % 7) + 7 * (n - 1); }
      else { const last = DAY.num(y, m + 1, 0); s = last - ((DAY.weekday(last) - weekday + 7) % 7); }
      return [{ start: s, end: s + days - 1 }];
    }, ["nthWeekday", m, weekday, n, days]);
  },
  // Anything else: fn(year) → [[y, m, d, days = 1], …].
  custom(label, fn) {
    return rule(label, (y) => fn(y).map(([yy, m, d, days = 1]) => { const s = DAY.num(yy, m, d); return { start: s, end: s + days - 1 }; }));
  },
};

// ---- the resolver (pure)
// A beat = where a date falls in a season's story:
//   { season, id, part: "lead" | "day" | "after", dayIndex (0-based within
//     the part), partDays, daysToDay (lead: days until the day, else 0),
//     daysFromDay (after: days since the last day, else 0), start, end (day
//     numbers of the day part), kind: "date" | "weather", phases }
const RANK = { day: 3, lead: 2, after: 1 };
function beatIn(s, o, n) {
  const lead = s.parts.lead.days, after = s.parts.after.days;
  let part, dayIndex, partDays, toDay = 0, fromDay = 0;
  if (n >= o.start && n <= o.end) { part = "day"; dayIndex = n - o.start; partDays = o.end - o.start + 1; }
  else if (n < o.start && n >= o.start - lead) { part = "lead"; dayIndex = n - (o.start - lead); partDays = lead; toDay = o.start - n; }
  else if (n > o.end && n <= o.end + after) { part = "after"; dayIndex = n - o.end - 1; partDays = after; fromDay = n - o.end; }
  else return null;
  return { season: s, id: s.id, kind: "date", part, dayIndex, partDays, daysToDay: toDay, daysFromDay: fromDay, start: o.start, end: o.end, phases: s.parts[part].phases || null };
}
// The overlap rule (dev/SEASONS.md): is dated beat a better than b? (Any
// dated beat beats every weather moment: seasonFor asks for a moment only
// when no dated season is on.) The main day beats a lead-up, which beats an
// afterglow. Two main days on one date: the occurrence with fewer main days
// keeps it, so a holiday never loses its only main day to a longer one. Then
// the nearer main day; then the id, alphabetically.
function better(a, b) {
  if (!b) return true;
  if (RANK[a.part] !== RANK[b.part]) return RANK[a.part] > RANK[b.part];
  if (a.part === "day" && a.partDays !== b.partDays) return a.partDays < b.partDays;
  const da = a.daysToDay + a.daysFromDay, db = b.daysToDay + b.daysFromDay;
  if (da !== db) return da < db;
  return a.id < b.id;
}
// The occurrences of a season around day n (they start in the year before,
// the year of, or the year after n), best beat first.
function beatOn(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) { const b = beatIn(s, o, n); if (b && better(b, best)) best = b; }
  return best;
}
// The one dated season active on day n among `seasons` (or null).
function resolveDate(n, seasons) {
  let best = null;
  for (const s of seasons) if (s.kind === "date") { const b = beatOn(s, n); if (b && better(b, best)) best = b; }
  return best;
}
// The occurrence of s whose day is nearest to n (for a forced part).
function nearestOcc(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null, dist = Infinity;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) {
    const k = n < o.start ? o.start - n : n > o.end ? n - o.end : 0;
    if (k < dist) { dist = k; best = o; }
  }
  return best;
}
// A forced beat (seasonal_preview / playSeasonal): part and index given, or
// the real beat if n is in the season's window, else its day (index 0).
function forcedBeat(s, n, part, index) {
  if (s.kind === "weather") return part && part !== "day" ? null : { season: s, id: s.id, kind: "weather", part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, phases: s.parts.day.phases || null };
  if (!part) { const real = beatOn(s, n); if (real) return real; part = "day"; }
  const o = nearestOcc(s, n), len = o.end - o.start + 1;
  const partDays = part === "day" ? len : s.parts[part].days;
  if (!partDays) return null;
  const i = Math.min(partDays - 1, Math.max(0, Math.floor(Number(index) || 0)));
  const day = part === "lead" ? o.start - partDays + i : part === "day" ? o.start + i : o.end + 1 + i;
  return beatIn(s, o, day);
}
// "christmas", "christmas:lead", "christmas:lead:1" → { id, part, index }
function parsePick(v) {
  const [id, part, index] = String(v).trim().split(":");
  return { id, part: part && RANK[part] ? part : part ? "?" : null, index: index == null ? 0 : Number(index) };
}
const CALENDAR = { DAY, DATE, orthodoxEaster, westernEaster, resolveDate, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };

// ==== core/40-cards.js ====
// ---------------------------------------------------------------- cards
// Every ancestor of the card, through shadow hosts, up to the document: the
// nodes a `scroll` event can be fired on (it does not bubble or cross shadow
// roots). A scroller elsewhere (a side panel) is not on this chain.
function ancestors(owner) {
  const out = [];
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1 || n.nodeType === 9) out.push(n);
  return out;
}

// ---------------------------------------------------------------- the keep-clear zone
// The weather strip (the card's own ha-card: condition, PREVIEW tag,
// temperature) and everything above it (Home Assistant's top bar) stay clear
// of the shows. One source of truth, measured from the real strip, so it
// follows its height on desktop and phone: keepClear(owner) →
//   { y, bottom, strip: { left, top, right, bottom } | null }
// bottom: the zone's lower edge (the strip's bottom, at least the top bar's
// height); y = bottom + KEEP_GAP, the line nothing card-tied may reach above.
// The zone is the full width of the screen above it. KEEP holds the last
// measurement (taken with every card measurement, at the start of a window
// and of every flyby), so moves can respect it without layout reads.
// The rules built on it (dev/SEASONS.md, "The keep-clear zone"):
//   - platforms(): only cards with PLATFORM_ROOM px under the line carry
//     characters and a season's decorations (the first row, right under the
//     strip, does not);
//   - DECOR: a decoration box that would reach above the line is not drawn;
//   - ShowRun.move / fx: a character's jump is flattened to stay under the
//     line, a drop-in from the top of the screen starts under it (fading
//     in), and anything else is held at the line (the safety net: keepBelow);
//   - flyby(): the path is lowered to pass under the strip (clearPath),
//     unless the season asks for a high pass.
const HEADER_H = 56; // Home Assistant's top bar
const KEEP_GAP = 2; // px between the zone and anything card-tied
const KEEP_TOL = 3; // px the checks forgive (anti-aliasing, a squash, rounding)
const KEEP = { y: HEADER_H + KEEP_GAP, bottom: HEADER_H, strip: null };
function keepClear(owner) {
  let strip = null;
  try {
    const hc = owner && owner.shadowRoot && owner.shadowRoot.querySelector("ha-card");
    const b = (hc || owner).getBoundingClientRect();
    if (b.width > 0 && b.height > 0 && b.bottom > 0) strip = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  } catch (e) { /* no owner */ }
  KEEP.strip = strip;
  KEEP.bottom = Math.max(HEADER_H, strip ? strip.bottom : 0);
  KEEP.y = Math.ceil(KEEP.bottom) + KEEP_GAP;
  return { y: KEEP.y, bottom: KEEP.bottom, strip };
}
// Pure geometry, the one check (unit tests, conformance, live self-test):
// items { l, t, r, b, kind, name } (kind: tied | actor | decor | fixed) →
// the offenders, each with why:
//   "strip": overlaps the strip's rectangle by more than tol px both ways;
//   "zone":  card-tied (not fixed) and reaching above the zone's bottom by
//            more than tol, while on screen horizontally;
//   "top":   on screen horizontally but above the top of the viewport.
// zone: keepClear()'s result (or { bottom, strip }).
function zoneHits(items, zone, vw = Infinity, tol = KEEP_TOL) {
  const out = [], s = zone && zone.strip, bottom = zone ? zone.bottom : HEADER_H;
  for (const q of items) {
    const { l, t, r, b } = q;
    if (!(r > l && b > t) || r <= 0 || l >= vw) continue;
    if (s && Math.min(r, s.right) - Math.max(l, s.left) > tol && Math.min(b, s.bottom) - Math.max(t, s.top) > tol) out.push({ ...q, why: "strip" });
    else if (q.kind !== "fixed" && bottom - t > tol) out.push({ ...q, why: "zone" });
    else if (t < -tol) out.push({ ...q, why: "top" });
  }
  return out;
}
// What a show has on screen now, for that check: every visible actor of the
// show overlay (its frame plus the pictures pinned to it; glows and
// particles do not count) and every visible decoration box (its pictures).
// rect: the measuring function (the tests pass one that is not counted).
function showRects(rect = (e) => e.getBoundingClientRect()) {
  const out = [];
  const shown = (e, stop) => { for (let n = e; n && n !== stop && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < 0.05 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  const box = (els) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) { const q = rect(e); if (!q.width || !q.height) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return r > l ? { l, t, r, b } : null;
  };
  const st = document.getElementById(SHOW_ID);
  if (st && shown(st)) for (const a of st.children) {
    if (!a.classList.contains("a") || !shown(a, st)) continue;
    const q = box([a, ...[...a.querySelectorAll("img:not(.st)")].filter((i) => shown(i, a))]);
    if (q) out.push({ kind: "sfFixed" in a.dataset ? "fixed" : "sfTied" in a.dataset ? "tied" : "actor", name: a.dataset.sfActor || "", ...q });
  }
  const dec = document.getElementById(DECOR_ID);
  if (dec && shown(dec)) for (const g of dec.querySelectorAll("[data-sf-decor]")) {
    if (!shown(g, dec)) continue;
    for (const d of g.querySelectorAll(".db")) {
      if (!shown(d, g)) continue;
      const media = [...d.querySelectorAll("img,svg,canvas")].filter((i) => shown(i, d));
      const q = box(media.length ? media : [d]);
      if (q) out.push({ kind: "decor", name: g.dataset.sfDecor || "", ...q });
    }
  }
  return out;
}
// The safety net for a card-tied actor's animation: keyframes that place it
// with translate(xpx, ypx) (y = the top of its frame) stay at or under lim.
// A jump (both ends under lim) keeps its shape, its rise flattened just
// enough; whatever is still above (an end above lim: a drop-in from the top
// of the screen) is held at lim, and a drop-in that started more than half
// the actor's height h above it fades in on the way down. Keyframes it cannot
// read (calc(), vw/vh, no transform) are left alone → the keyframes to use.
function keepBelow(kf, lim, h = 0) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y >= lim - 0.5)) return kf;
  const n = kf.length, off = offsetsOf(kf), y0 = P[0].y, y1 = P[n - 1].y;
  const base = off.map((o) => y0 + (y1 - y0) * o);
  let k = 1;
  for (let i = 0; i < n; i++) if (P[i].y < lim && P[i].y < base[i] && base[i] >= lim) k = Math.min(k, (base[i] - lim) / (base[i] - P[i].y));
  const ys = P.map((p, i) => Math.max(lim, p.y < base[i] ? base[i] - (base[i] - p.y) * k : p.y));
  const out = kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(ys[i])}px)${P[i].rest}` }));
  if (lim - y0 > h / 2 && !kf.some((f) => "opacity" in f)) out.forEach((f, i) => { f.opacity = i ? 1 : 0; });
  return out;
}
// translate(Xpx, Ypx) or a pure translation matrix, then any translateY(Npx)
// → { x, y, rest } (rest: the other functions, kept); null if not that.
function xyOf(tr) {
  let m = /^\s*translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px\s*\)/.exec(tr), x, y;
  if (m) { x = +m[1]; y = +m[2]; }
  else {
    m = /^\s*matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*(-?[\d.e+-]+)\s*,\s*(-?[\d.e+-]+)\s*\)/.exec(tr);
    if (!m) return null;
    x = +m[1]; y = +m[2];
  }
  let rest = tr.slice(m[0].length), t;
  while ((t = /^\s*translateY\(\s*(-?[\d.]+)px\s*\)/.exec(rest))) { y += +t[1]; rest = rest.slice(t[0].length); }
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y, rest: rest.trim() ? " " + rest.trim() : "" } : null;
}
// Keyframe offsets as WAAPI spaces them (missing ones evenly between known ones).
function offsetsOf(kf) {
  const n = kf.length, o = kf.map((k, i) => (k.offset != null ? +k.offset : i === 0 ? 0 : i === n - 1 ? 1 : null));
  for (let i = 1; i < n; i++) if (o[i] == null) {
    let j = i;
    while (o[j] == null) j++;
    for (let k = i; k < j; k++) o[k] = o[i - 1] + ((o[j] - o[i - 1]) * (k - i + 1)) / (j - i + 1);
  }
  return n === 1 ? [0] : o;
}
// How far what is pinned to an actor (an umbrella, a flag, a kite on its
// string) sticks out above its frame, px: from the inline tops of the
// elements in its .fl layer, nested ones added up (no layout read; the
// frame and glows do not count), or what the season declares for a rig that
// swings or turns (el.dataset.sfReach, px above the frame), whichever is more.
function headroom(el) {
  let top = 0;
  const walk = (n, y) => {
    for (const c of n.children || []) {
      if (c === el.fr || (c.classList && c.classList.contains("glow"))) continue;
      const t = parseFloat(c.style && c.style.top), cy = y + (Number.isFinite(t) ? t : 0);
      if (c.localName === "img" || c.localName === "svg" || c.localName === "canvas") top = Math.min(top, cy);
      else walk(c, cy);
    }
  };
  if (el.fl) walk(el.fl, 0);
  return Math.max(-top, +(el.dataset && el.dataset.sfReach) || 0);
}
// A card is a platform (characters stand, walk and jump on it; a season's
// decorations go on it) only with PLATFORM_ROOM px between its top edge and
// the line: a character is ~32–40 px tall, plus a hat, an umbrella, a flag
// or a hop. The first row of cards, ~16 px under the strip, is not one, so
// the shows play on the second row and below. Fewer than two platforms:
// none (a card pass then strolls along the bottom edge of the screen; a
// decoration goes only where it fits under the line).
const PLATFORM_ROOM = 64;
function platforms(cards) {
  const p = cards.filter((c) => c.room >= PLATFORM_ROOM);
  return Object.assign(p.length >= 2 ? p : [], { clear: cards.clear, root: cards.root });
}

// Card rectangles to stand on or decorate, measured once: {l, r (clamped to
// the screen), top, left, width, height (raw), room, el}; .root is the view,
// .clear the keep-clear zone measured with them (room = px between the card's
// top and the zone's line; negative for a card beside or above it). Climbs
// from the card to its dashboard view, then walks the view's tree through
// shadow roots (hui-view → … → hui-card → card → ha-card), with a node cap.
// The weather strip itself (the owner's own ha-card) is never a card here,
// wherever the dashboard puts it.
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
// The dashboard view an element sits in: its hui-view, else the nearest
// *-view ancestor (through shadow roots), else the document body.
function viewRoot(owner) {
  let root = null;
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) {
    const name = n.localName || "";
    if (name === "hui-view") { root = n; break; }
    if (!root && name.endsWith("-view")) root = n;
  }
  return root || document.body;
}
function perches(owner) {
  try {
    const root = viewRoot(owner);
    const clear = keepClear(owner);
    const found = [], stack = [root];
    for (let seen = 0; stack.length && seen < 6000; seen++) {
      const n = stack.pop();
      if (n === owner) continue; // the strip: never a platform or a path
      if (n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch"))) found.push(n);
      if (n.shadowRoot) stack.push(n.shadowRoot);
      for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
    }
    const vw = innerWidth, vh = innerHeight, keys = new Set();
    let r = found.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => {
      const k = [b.left, b.top, b.width, b.height].map(Math.round).join();
      if (keys.has(k)) return false;
      keys.add(k);
      return b.width >= 80 && b.height >= 28 && b.top >= PERCH_TOP && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60;
    });
    // Keep the innermost cards: drop stacks/grids that contain another card.
    r = r.filter(({ b: a }) => !r.some(({ b }) => b !== a && b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1));
    const out = r.slice(0, 80).map(({ el, b }) => ({ l: Math.max(4, b.left), r: Math.min(vw - 4, b.right), top: b.top, left: b.left, width: b.width, height: b.height, room: Math.floor(b.top - clear.y), el }));
    out.root = root;
    out.clear = clear;
    return out;
  } catch (e) {
    return [];
  }
}
const cardsKey = (cards) => cards.map((c) => [c.left, c.top, c.width].map(Math.round).join()).join(";");

// 3–4 legs {x0 → x1 along the top at y}: start on a top card, then
// always the nearest card that still has room ahead in the walking direction;
// turning round costs extra, so the route mostly keeps one direction. On a
// snow cap Santa stands 2 px higher, in the snow. rnd: the random source
// (tests pass a seeded one). start(card): optional, the cards to start on
// when any of them is there (e.g. the cards with something to do on them).
function route(cards, pad, vw, vh, side = 1, rnd = Math.random, start = null) {
  if (cards.length < 2) return null;
  const maxWalk = Math.max(110, Math.min(160, vw * 0.16)); // keeps a pass to ~10 s
  const leg = (c, from, d) => {
    const x0 = Math.min(c.r - pad, Math.max(c.l + pad, from));
    let x1 = d > 0 ? c.r - pad : c.l + pad;
    if (Math.abs(x1 - x0) > maxWalk) x1 = x0 + d * maxWalk;
    return { c, x0, x1, y: c.top - (c.cap ? 2 : 0) };
  };
  // Enter from the given side, on one of the three top-most cards on that side.
  const all = cards.slice().sort((a, b) => Math.round((a.top - b.top) / 8) || side * (a.l - b.l));
  const wanted = start ? all.filter(start) : [], tops = wanted.length ? wanted : all;
  const first = tops[Math.floor(rnd() * Math.min(3, tops.length))];
  const legs = [leg(first, side > 0 ? first.l : first.r, side)], used = new Set([first]), want = 3 + Math.floor(rnd() * 2);
  let d = side;
  while (legs.length < want) {
    const { x1: ex, y: ey } = legs[legs.length - 1];
    let best = null, cost = Infinity;
    for (const dd of [d, -d]) for (const c of cards) {
      if (used.has(c)) continue;
      const l = leg(c, ex + dd * 24, dd), dx = l.x0 - ex, dy = l.y - ey;
      if ((l.x1 - l.x0) * dd < 40 || Math.abs(dx) > Math.max(300, vw * 0.5) || Math.abs(dy) > Math.max(200, vh * 0.45)) continue;
      const k = Math.hypot(dx, dy) + (dd !== d ? 300 : 0);
      if (k < cost) { cost = k; best = l; }
    }
    if (!best) break;
    d = Math.sign(best.x1 - best.x0) || d;
    used.add(best.c);
    legs.push(best);
  }
  return legs.length >= 2 ? legs : null;
}

// ==== core/50-decor.js ====
// ---------------------------------------------------------------- decorations on cards
// DECOR owns everything that sits ON the cards and stays put: one fixed
// overlay (between the cards and the show), the card measurement shared with
// the shows, and the scrolling rule for card-tied things:
//   - the first scroll event of a card ancestor or the window fades the
//     overlay out (150 ms, no layout reads while scrolling); 280 ms after the
//     last one the cards are measured once and every decoration is redrawn at
//     the new positions, fading back in;
//   - the same on a resize, a card changing size (ResizeObserver), a card
//     moving without resizing (a 4 s check), the tab coming back and a dialog
//     closing; while an HA dialog is open the overlay stays hidden;
//   - all listeners exist only while some decoration does.
// Clients register decorations with DECOR.add(spec) (seasons do it through
// run.decorate(spec), which ties them to the show window). The snow caps
// (CAPS, below) are the first client. Several decorations can coexist; each
// draws into its own boxes, one box per card it wants.
//
// spec: {
//   id: "snow-caps",            // data-sf-decor on its group
//   zone: "top",                // top | bottom (strips along that edge), or a
//                               //   point on the top edge: top-left | centre-top | top-right
//   w, h,                       // box size in px (strips: h only; width = card width − 2 × inset)
//   inset: 3,                   // px in from the card's sides
//   sink: 3,                    // px the box's bottom sits below the edge (into the card)
//   at: 0.5,                    // centre-top only: where along the top (0 = left, 1 = right)
//   pick(cards, spec) → cards   // optional: which measured cards get a box (default all);
//                               //   called on every redraw, so keep it a choice by card.el
//   draw(box)                   // fill box.el; box = { el, card, x, y, w, h, i, first, ctx, data }
//   grow(box)                   // optional build-up animation, only on the first draw
//   leave(group) → Promise      // optional exit (melt…) before it is removed; default a fade
//   keep() → bool               // optional: removed (with leave) once this is false
//   gone()                      // optional: called once when it is removed
//   data: {}                    // free per-decoration state (e.g. build stage)
//   all: false                  // true: every measured card, no keep-clear line
//                               //   (weather decorations: the snow caps); default:
//                               //   the platforms, else (one row) every card
// }
// The keep-clear zone (core/40-cards.js): a season's box that would reach
// above its line is not drawn (zoneBox → null), and pick() is offered the
// platforms (cards with room under the strip), not the first row.
const DECOR_ID = NAMES.decor;
const DECOR_CSS = `#${DECOR_ID}{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden;contain:strict}
#${DECOR_ID} .dg,#${DECOR_ID} .db{position:absolute}
#${DECOR_ID} .dg{inset:0}
#${DECOR_ID} svg{position:absolute;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 1px rgba(90,110,140,.35))}
#${DECOR_ID} .db>img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated;transform-origin:50% 100%}
#${DECOR_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
#${DECOR_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}`;

// Where a decoration's box goes on a card → { x, y, w, h } or null (no room;
// or its top would be above the keep-clear line y, when given).
function zoneBox(spec, c, y) {
  const z = zoneBox0(spec, c);
  return z && y != null && z.y < y ? null : z;
}
function zoneBox0(spec, c) {
  const inset = spec.inset != null ? spec.inset : 3, sink = spec.sink != null ? spec.sink : 3, h = spec.h;
  const top = Math.round(c.top) + sink - h;
  switch (spec.zone || "top") {
    case "top": return { x: Math.round(c.left + inset), y: top, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
    case "bottom": return { x: Math.round(c.left + inset), y: Math.round(c.top + (c.height || 0)) - sink, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
  }
  const w = spec.w;
  if (c.width < w + 2 * inset) return null;
  const x = spec.zone === "top-left" ? c.left + inset : spec.zone === "top-right" ? c.left + c.width - inset - w
    : Math.min(c.left + c.width - inset - w, Math.max(c.left + inset, c.left + c.width * (spec.at != null ? spec.at : 0.5) - w / 2));
  return { x: Math.round(x), y: top, w, h };
}

const DECOR = {
  on: false,
  owner: null,
  el: null,
  cards: [], // the platforms of the shared measurement (see platforms(); at least two, else none)
  all: [], // every card of the shared measurement (at least two, else none)
  clear: null, // the keep-clear zone measured with them
  key: "",
  state: "off", // shown | faded (scrolling, a dialog, re-measuring)
  dialog: false,
  list: [], // registered decorations, drawing order
  _off: [],
  // The card instance decorations belong to now, or null.
  wantedOwner() {
    const o = SHOW.owner();
    return !o || !o._sc || document.hidden || SHOW.reduced() ? null : o;
  },
  // Called on every state update; cheap unless something changes.
  sync(grow = true) {
    const o = this.wantedOwner();
    if (this.on && o !== this.owner) this.stop(!o);
    if (!o) return;
    for (const d of this.list.slice()) if (d.run && (d.run.dead || d.run.owner !== o)) this.remove(d, false);
    else if (d.keep && !d.leaving && !safely(d.keep)) this.retire(d);
    const caps = CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
  },
  // Register a decoration; draws it at once if the cards are shown. Returns
  // the decoration (spec + { boxes: Map(card element → box), dead }).
  add(spec, grow = true, owner = this.wantedOwner()) {
    const d = Object.assign(spec, { boxes: new Map(), drawn: false, dead: false, data: spec.data || {} });
    if (!owner || (this.on && owner !== this.owner)) { d.dead = true; return d; }
    d.g = document.createElement("div");
    d.g.className = "dg";
    d.g.dataset.sfDecor = spec.id || "";
    this.list.push(d);
    if (!this.on) this.start(owner, grow);
    else { this.el.appendChild(d.g); if (this.state === "shown") this.draw(d, grow); }
    return d;
  },
  // Take a decoration away now (fade: a 400 ms fade of its group).
  remove(d, fade) {
    const i = this.list.indexOf(d);
    if (i < 0) return;
    this.list.splice(i, 1);
    d.dead = true;
    if (CAPS.deco === d) CAPS.deco = null;
    if (d.gone) safely(() => d.gone(d));
    if (!this.list.length) return this.stop(fade);
    if (fade) d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => d.g.remove(), () => d.g.remove());
    else d.g.remove();
  },
  // Play its leave() (default: a fade), then remove it. Resolves when done.
  async retire(d) {
    if (d.dead || d.leaving) return;
    d.leaving = true;
    try {
      const p = d.leave && this.state === "shown" ? d.leave(d.g) : d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
      await Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
    } finally {
      this.remove(d, false);
    }
  },
  // Every decoration of a show run (run.kill: at once; run.finish: retire).
  ofRun(run) { return this.list.filter((d) => d.run === run); },
  start(o, grow) {
    this.on = true;
    this.owner = o;
    this.dialog = DIALOG.open;
    const el = (this.el = document.createElement("div"));
    el.id = DECOR_ID;
    el.innerHTML = `<style>${DECOR_CSS}</style>`;
    for (const d of this.list) el.appendChild(d.g);
    document.body.appendChild(el);
    const moved = () => this.moved();
    const add = (t, type) => {
      t.addEventListener(type, moved, { passive: true });
      this._off.push(() => t.removeEventListener(type, moved, { passive: true }));
    };
    ancestors(o).forEach((n) => add(n, "scroll"));
    add(window, "scroll");
    add(window, "resize");
    this._ro = new ResizeObserver(() => {
      if (this._roSkip) this._roSkip = false; // the first call just reports the observed sizes
      else { clearTimeout(this._c); this._c = setTimeout(() => this.check(), 200); }
    });
    const iv = setInterval(() => this.check(), 4000); // catches cards that move without resizing
    this._off.push(() => { clearInterval(iv); this._ro.disconnect(); clearTimeout(this._q); clearTimeout(this._c); });
    if (this.dialog) { this.state = "faded"; el.style.opacity = "0"; }
    else this.build(grow);
  },
  stop(fade) {
    if (!this.on) return;
    this._off.forEach((f) => f());
    this._off = [];
    const el = this.el, list = this.list;
    Object.assign(this, { on: false, owner: null, el: null, cards: [], all: [], clear: null, key: "", state: "off", list: [] });
    CAPS.deco = null;
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
  },
  // Scroll or resize: fade out at once, re-measure when quiet. No layout reads here.
  moved() {
    if (this.state === "shown") { this.fade(0, 150); this.state = "faded"; }
    clearTimeout(this._q);
    this._q = setTimeout(() => this.settle(), 280);
  },
  settle() {
    if (!this.on || this.dialog) return;
    this.build(false);
    this.fade(1, 200);
  },
  // Card geometry may have changed without a scroll: fade out/in if it did.
  check() {
    if (!this.on || this.state !== "shown") return;
    if (cardsKey(perches(this.owner)) !== this.key) this.moved();
  },
  onDialog(open) {
    this.dialog = open;
    if (!this.on) return;
    clearTimeout(this._q);
    if (open) { if (this.state === "shown") this.fade(0, 150); this.state = "faded"; }
    else this._q = setTimeout(() => this.settle(), 200);
  },
  // A show pass shares the measurement: re-measure now, rebuild (fading back
  // in) only if something moved, so decorations and routes agree. Returns
  // the platforms (never the first row right under the strip).
  forPass(owner) {
    if (!this.on || this.state !== "shown" || owner !== this.owner) return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false, cards);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // (Re)draw every decoration from a fresh measurement. grow plays the
  // build-up of decorations drawn for the first time.
  build(grow, cards = perches(this.owner)) {
    this.key = cardsKey(cards);
    this.all = cards.length >= 2 ? cards : [];
    this.cards = platforms(this.all);
    this.clear = cards.clear || null;
    this.state = "shown";
    this._roSkip = true;
    this._ro.disconnect();
    if (cards.root) this._ro.observe(cards.root);
    cards.forEach((c) => this._ro.observe(c.el));
    for (const d of this.list) this.draw(d, grow);
  },
  // Draw one decoration on the current measurement (its old boxes go).
  draw(d, grow) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn;
    d.drawn = true;
    // Weather decorations take every card; a season's take the platforms, or
    // every card when there are none (one row of cards: only what fits under
    // the strip is drawn).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    // The keep-clear line (core/40-cards.js): no box reaches above it. The
    // weather's own decorations (the snow caps) hug the card edge and are
    // drawn on every card.
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, y = this.clear && !d.all ? this.clear.y : null;
    cards.forEach((c, i) => {
      const z = zoneBox(d, c, y);
      if (!z) return;
      const el = document.createElement("div");
      el.className = "db";
      el.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
      d.g.appendChild(el);
      const box = { el, card: c, ...z, i, first, ctx, data: d.data };
      d.draw(box);
      d.boxes.set(c.el, box);
      if (grow && first && d.grow) d.grow(box);
    });
  },
  // Redraw one decoration in place (e.g. after its data changed).
  redraw(d) {
    if (!d.dead && this.on && this.state === "shown") this.draw(d, false);
  },
};
function safely(fn) {
  try { return fn(); } catch (e) { return undefined; }
}

// ---------------------------------------------------------------- snow caps
// While it snows and the playing season wants them (season.snowCaps), every
// card gets a strip of snow on its top edge. A DECOR client: same rules.
const CAP_H = 13;
let capSeq = 0;

// Deterministic snow outline for a cap of width W: thickness (px) at x.
function capShape(W, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const bumps = [];
  for (let x = rnd() * 16; x < W; x += 12 + rnd() * 22) bumps.push([x, 1 + rnd() * 3.6, 5 + rnd() * 9]);
  return (x) => {
    let t = 4.6;
    for (const [c, a, r] of bumps) {
      const q = Math.abs(x - c) / r;
      if (q < 1) t += (a * (1 + Math.cos(Math.PI * q))) / 2;
    }
    return Math.min(CAP_H - 1, t) * (0.3 + 0.7 * Math.min(1, Math.min(x, W - x) / 12));
  };
}

const CAPS = {
  deco: null,
  // Caps on for this card instance? (the season resolved for it wants them and it snows)
  wanted(o) {
    const b = seasonFor(o);
    return !!(b && b.season.caps(seasonCtx(o)));
  },
  spec() {
    return {
      id: "snow-caps", zone: "top", inset: 3, sink: 3, h: CAP_H, all: true,
      draw(box) {
        const c = box.card, W = box.w;
        const shape = capShape(W, Math.round(c.left) * 7919 + Math.round(c.width) * 104729);
        let d = `M0 ${CAP_H}`;
        for (let px = 0; px < W; px += 3) d += `L${px} ${(CAP_H - shape(px)).toFixed(1)}`;
        d += `L${W} ${(CAP_H - shape(W)).toFixed(1)}L${W} ${CAP_H}Z`;
        const id = `${NAMES.capMask}${++capSeq}`;
        box.el.innerHTML = `<svg width="${W}" height="${CAP_H}">`
          + `<mask id="${id}" maskUnits="userSpaceOnUse"><rect x="-2" y="-2" width="${W + 4}" height="${CAP_H + 4}" fill="#fff"/><g></g></mask>`
          + `<path d="${d}" fill="#fff" stroke="rgba(120,145,180,.7)" stroke-width=".9" mask="url(#${id})"/></svg>`;
        const svg = box.el.firstChild;
        c.cap = { svg, dents: svg.querySelector("g"), shape, x: box.x, W };
      },
      grow(box) {
        box.el.firstChild.animate([{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 2600, delay: box.i * 90, easing: "ease-out", fill: "backwards" });
      },
      gone() { for (const c of DECOR.all) delete c.cap; },
    };
  },
  // A footprint seen from the side: a notch in the top of the snow at x (viewport px).
  dent(c, x) {
    const k = c.cap;
    if (!k || !k.svg.isConnected || DECOR.state !== "shown") return;
    const lx = x - k.x;
    if (lx < 3 || lx > k.W - 3) return;
    k.dents.insertAdjacentHTML("beforeend", `<ellipse cx="${lx.toFixed(1)}" cy="${(CAP_H - k.shape(lx)).toFixed(1)}" rx="2.8" ry="2.6" fill="#000"/>`);
  },
};

// Home Assistant dialogs: hass-more-info (with an entity) and show-dialog open
// one; dialog-closed, more-info without an entity, or going back close it.
// (HA 2026.11 closes the more-info dialog through history.back() and fires
// wa-hide, popstate, wa-after-hide, closed, dialog-closed on window.)
const DIALOG = { open: false };
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    DIALOG.open = type === "show-dialog" || (type === "hass-more-info" && !!(e.detail && e.detail.entityId));
    DECOR.onDialog(DIALOG.open);
  });
}

// ==== core/60-show.js ====
// ---------------------------------------------------------------- show runs
const SHOW_CSS = `
#${SHOW_ID}{position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden;contain:strict}
#${SHOW_ID} .a{position:absolute;left:0;top:0;will-change:transform}
#${SHOW_ID} .sq,#${SHOW_ID} .fl,#${SHOW_ID} .fr{position:absolute;inset:0;transform-origin:50% 100%}
#${SHOW_ID} .fr{overflow:hidden}
#${SHOW_ID} img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated}
#${SHOW_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
#${SHOW_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}
`;

// One active window of a season: its overlay, timers, animations, listeners
// and decorations. kill() ends it at once; halt() only ends a character's
// card pass (positions went stale). pick: the beat being played (calendar).
class ShowRun {
  constructor(owner, pick) {
    this.owner = owner;
    this.pick = pick || null;
    this.endsAt = Infinity;
    this.dead = this.halted = false;
    this.cur = null;
    this._a = new Set();
    this._w = new Set();
    this.stage = document.createElement("div");
    this.stage.id = SHOW_ID;
    this.stage.innerHTML = `<style>${SHOW_CSS}</style>`;
    document.body.appendChild(this.stage);
    keepClear(owner); // the keep-clear zone for this window's moves (core/40-cards.js)
  }
  // A sprite element: .a moves, .sq squashes/wobbles, .fl mirrors, .fr shows
  // one frame of each strip (img.st) inside it.
  // name: data-sf-actor (what the self-test and conformance tests look for).
  actor(sp, name) {
    const el = document.createElement("div");
    el.className = "a";
    if (name) el.dataset.sfActor = name;
    el.style.cssText = `width:${sp.w}px;height:${sp.h}px;transform:translate(-999px,-999px)`;
    el.innerHTML = `<div class="sq"><div class="fl"><div class="fr"><img class="st" alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}"></div></div></div>`;
    el.sq = el.firstChild;
    el.fl = el.sq.firstChild;
    el.fr = el.fl.firstChild;
    this.stage.appendChild(el);
    return el;
  }
  // Pin a sprite to an actor: a strip that steps with the body (same frame
  // grid), or a fixed picture at x, y that only moves and flips with it.
  wear(el, sp, x, y, look) {
    const img = document.createElement("img");
    img.alt = "";
    img.dataset.look = look || "";
    img.src = sp.url;
    img.width = sp.w * sp.n;
    img.height = sp.h;
    if (x == null) { img.className = "st"; el.fr.appendChild(img); }
    else { img.style.cssText = `left:${x}px;top:${y}px`; el.fl.appendChild(img); }
    return img;
  }
  // A warm, gently pulsing lantern glow centred at x, y in parent, behind the sprite.
  glow(parent, size, x, y) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    parent.insertBefore(g, parent.firstChild);
    return g;
  }
  // The keep-clear rule for an actor that is not fixed to the screen: its
  // keyframes stay under the zone's line (keepBelow, core/40-cards.js), with
  // room for the pictures pinned above its frame. Other elements: as given.
  clear(el, kf) {
    if (!el || !el.classList || !el.classList.contains("a") || "sfFixed" in el.dataset) return kf;
    return keepBelow(kf, KEEP.y + headroom(el), parseFloat(el.style.height) || 0);
  }
  // Animate transform/opacity; resolves true when finished, false if cancelled.
  move(el, kf, ms, easing = "linear") {
    return new Promise((res) => {
      if (this.dead) return res(false);
      kf = this.clear(el, kf);
      const a = el.animate(kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
      this._a.add(a);
      this.cur = a;
      a.oncancel = () => { this._a.delete(a); if (this.cur === a) this.cur = null; res(false); };
      a.onfinish = () => { Object.assign(el.style, kf[kf.length - 1]); res(true); a.cancel(); };
    });
  }
  // A one-off effect nobody waits for (squash, wobble, particles).
  fx(el, kf, opts) {
    const a = el.animate(this.clear(el, kf), opts);
    this._a.add(a);
    a.onfinish = () => this._a.delete(a);
    return a;
  }
  // n-frame cycle: the strip moves by n frames in steps(n).
  loop(img, w, ms, n = 2) {
    const a = img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-n * w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity });
    this._a.add(a);
    return a;
  }
  sleep(ms) {
    return new Promise((res) => {
      if (this.dead) return res(false);
      const t = setTimeout(() => { this._w.delete(done); res(!this.dead); }, ms);
      const done = () => { clearTimeout(t); res(false); };
      this._w.add(done);
    });
  }
  later(ms, fn) {
    const t = setTimeout(() => { this._w.delete(done); if (!this.dead) fn(); }, ms);
    const done = () => clearTimeout(t);
    this._w.add(done);
  }
  // For the whole active window: scrolling of the card's ancestors or the
  // window, a resize, or an HA dialog opening ends a character's card pass
  // (while .tied) and fades things that landed on cards (run.gifts) for good.
  // calm() = quiet for 280 ms and no dialog open: only then may a card pass
  // start.
  watch() {
    this.quietAt = performance.now() + 280; // scrolling may already be going on

    this.gifts = new Set();
    this.giftGen = 0;
    const moved = () => {
      this.quietAt = performance.now() + 280;
      if (this.tied) this.halt();
      this.dropGifts();
    };
    const add = (t, type, fn) => {
      t.addEventListener(type, fn, { passive: true });
      this._w.add(() => t.removeEventListener(type, fn, { passive: true }));
    };
    ancestors(this.owner).forEach((n) => add(n, "scroll", moved));
    add(window, "scroll", moved);
    add(window, "resize", moved);
    const dialog = () => { if (DIALOG.open) moved(); }; // DIALOG's own listener runs first
    for (const type of ["hass-more-info", "show-dialog", "popstate"]) add(window, type, type === "popstate" ? moved : dialog);
  }
  calm() {
    return performance.now() >= this.quietAt && !DIALOG.open;
  }
  // Wait up to max ms for calm(); false if it did not come (or the run ended).
  async settle(max) {
    const until = performance.now() + max;
    while (!this.dead && !this.calm()) {
      if (performance.now() > until || !(await this.sleep(100))) return false;
    }
    return !this.dead;
  }
  // Things on cards are tied to card positions: fade them all now; pending drops are cancelled.
  dropGifts() {
    this.giftGen++;
    for (const g of this.gifts) this.vanish(g, 150);
  }
  vanish(g, ms) {
    if (!this.gifts.delete(g)) return;
    this.fx(g.el, [{ opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => g.el.remove(), () => g.el.remove());
  }
  // End the card pass now (only while one is running: never a flyby).
  halt() {
    if (!this.tied || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  }
  // The season context now (weather and time of day as they are at this
  // moment, plus the beat: part, dayIndex, …). play() gets one per sequence.
  ctx() {
    return beatCtx(this.owner, this.pick);
  }
  // ms left in the window (never negative).
  left() {
    return Math.max(0, this.endsAt - Date.now());
  }
  // A decoration on the cards for this window (DECOR spec, see there): it is
  // redrawn after every scroll, hidden with dialogs, retired (leave()) when
  // the window ends and removed at once by kill().
  decorate(spec) {
    const o = DECOR.wantedOwner();
    return DECOR.add({ ...spec, run: this }, true, !this.dead && o === this.owner ? o : null);
  }
  // Steps one after the other: a number sleeps that many ms, a function is
  // awaited; stops (false) when a step returns false or the run ends.
  async beats(...steps) {
    for (const s of steps) {
      if (this.dead) return false;
      const ok = typeof s === "number" ? await this.sleep(s) : await s();
      if (ok === false || this.dead) return false;
    }
    return true;
  }
  // The window ends normally: let this run's decorations leave (melt, fade).
  async finish() {
    const list = DECOR.ofRun(this);
    if (list.length) await Promise.all(list.map((d) => DECOR.retire(d)));
  }
  kill() {
    if (this.dead) return;
    this.dead = true;
    this._w.forEach((f) => f());
    this._a.forEach((a) => a.cancel());
    this.stage.remove();
    for (const d of DECOR.ofRun(this)) DECOR.remove(d, false);
  }
}

// ==== core/70-toolkit.js ====
// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons (dev/SEASONS.md documents each contract):
//   LOOKS.of(ctx) / LOOKS.dress(...)  weather looks for any character
//   cardPass(run, o)                  walk/jump/land along card tops, hop off on scroll, bottom-edge fallback
//   hopOut(el)                        the keyframes of that hop-out, from the actor's opacity now
//   flyby(run, o)                     a viewport-fixed pass along a path in vw/vh
//   dropOnCards(run, o)               things falling from a flyby onto card tops
//   puff(run, x, y, o)                a little burst of particles
// plus run.actor / wear / glow / move / fx / loop / sleep / later / beats /
// settle / calm / decorate (ShowRun) and paint / lazyArt / fr (pixel art).

// A little burst of particles at x, y (viewport px). o: { n = 7, spread = 32,
// colour (default white), parent (default the show stage), ms = 420 }.
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    if (o.colour) p.style.background = o.colour;
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * spread, dy = -3 - Math.random() * 10, base = `translate(${Math.round(x - 1)}px,${Math.round(y - 2)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${dy}px) scale(.5)`, opacity: 0 }],
      { duration: ms + Math.random() * 220, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Weather looks, the same for every character:
//   acc: "umbrella" (rain, storm) > "snow" (snow on the head) > "shades" (hot) > null
//   hurry (storm: 1.5× speed, quicker steps), glow (night or fog: a lantern
//   glow), slip (freezing without snow: one slip per pass), trail (snow or
//   night: a flyby leaves sparkles / snow dust).
const LOOKS = {
  of(ctx) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor: o.umbrella = [x, y] where the shared umbrella's
  // top-left goes (its shaft, column 8, should end in a hand); o.strips =
  // { snow, shades } sprites drawn on the actor's frame grid (they step with
  // it); o.glow = lantern glow size in px (centred on the actor). Only what
  // the character has is used; at most one accessory.
  dress(run, el, look, o = {}) {
    if (look.acc === "umbrella") { if (o.umbrella) run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); }
    else if (look.acc && o.strips && o.strips[look.acc]) run.wear(el, o.strips[look.acc], null, null, look.acc);
    if (look.glow && o.glow) run.glow(el, o.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
  },
};

// The hop-out that ends a card-tied pass on a scroll, resize or dialog: a
// short hop up while the actor fades out, from the opacity it has now (call
// it after the running animation is committed and cancelled), so nothing
// flashes: an actor not shown yet (a group member still to come, waiting
// faded out under the weather strip) stays hidden, and one still fading in
// on its drop-in fades out from where it is. op: the opacity to start from
// (default: the computed one now; NaN counts as 0, above 1 as 1) → the
// keyframes, for run.move or run.fx.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// A character's pass along the card tops: drop onto a top card from above,
// walk 3–4 legs (route()), jumping between cards, then jump off the screen.
// Card-tied: a scroll, resize or dialog ends it at once with a hop-out
// (run.halt via run.watch), and the next pass waits for run.settle(). With
// fewer than two usable cards it strolls along the bottom edge instead (fixed
// to the screen, ignores scrolling). Resolves to the direction it left in.
// o: {
//   sprite, name,            // painted sprite (frames: walk cycle, jump, slip), data-sf-actor
//   side: 1 | -1,            // enter from the left (1) or right
//   look,                    // LOOKS.of(ctx): hurry speeds up, slip makes one slip on a long leg
//   dress(el),               // optional: add accessories (LOOKS.dress) before it starts
//   frames: { walk: 4, jump: 4, slip: 5 },   // walk-cycle length (frames 0…n-1), jump and slip frame
//   speed: 70, cycle: 480,   // px/s and ms per walk cycle (÷ 1.5 when hurrying)
//   footprints: true,        // dents in snow caps, one per step
//   puffs: true,             // snow puff when landing on a cap
//   pickUp: false,           // pick up things on cards (run.gifts) it walks over
//   start(card),             // optional: start on one of these cards when any is there (route())
// }
async function cardPass(run, o) {
  const vw = innerWidth, vh = innerHeight, sp = o.sprite, { w, h } = sp, look = o.look || {};
  const k = look.hurry ? LOOKS.HURRY : 1, F = { walk: 4, jump: 4, slip: 5, ...o.frames };
  const SPEED = (o.speed || 70) * k, CYCLE = (o.cycle || 480) / k; // px/s; ms per step cycle
  const side = o.side || 1;
  const el = run.actor(sp, o.name);
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const at = (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h + 2)}px)` });
  const arc = (x0, y0, x1, y1, lift) => Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return at(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t));
  });
  let walk = [], d = 1, x = 0, y = 0;
  // frame: -1 = walk cycle, else that frame
  const pose = (frame, dir) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => {
      if (frame < 0) walk.push(run.loop(img, w, CYCLE, F.walk));
      else img.style.transform = `translateX(${-frame * w}px)`;
    });
  };
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const land = (g) => { squash(); if (g.c.cap && o.puffs !== false) puff(run, x, y); };
  const jump = (x1, y1, lift) => {
    const dist = Math.hypot(x1 - x, y1 - y);
    pose(F.jump, Math.sign(x1 - x) || d);
    const p = run.move(el, arc(x, y, x1, y1, lift), Math.min(1400, 420 + dist * 0.7));
    x = x1; y = y1;
    return p;
  };
  // Walk to x1 on leg g, leaving a dent in its snow cap at every step and
  // picking up anything on that card as it reaches it.
  const walkTo = (g, x1) => {
    pose(-1, d);
    const ms = (Math.abs(x1 - x) / SPEED) * 1000, x0 = x, step = CYCLE / 2;
    if (g.c.cap && o.footprints !== false) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!run.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    if (o.pickUp) for (const gf of run.gifts) {
      if (gf.card !== g.c.el || Math.abs(gf.top - g.c.top) > 2 || (gf.x - x0) * d < 0 || (x1 - gf.x) * d < 0) continue;
      run.later((Math.abs(gf.x - x0) / SPEED) * 1000, () => {
        if (run.halted || !run.gifts.has(gf)) return;
        run.fx(gf.el.sq, [{ transform: "scale(1)" }, { transform: "translateY(-10px) scale(1.4)" }], { duration: 200, fill: "forwards" });
        run.vanish(gf, 200);
      });
    }
    const p = run.move(el, [at(x, y), at(x1, y)], ms);
    x = x1;
    return p;
  };
  // Slip on ice: steps stop, arms out, slide on with a wobble, recover.
  const slip = async () => {
    pose(F.slip, d);
    run.fx(el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
    const ok = await run.move(el, [at(x, y), at(x + d * 38, y)], 650, "cubic-bezier(.2,.7,.3,1)");
    x += d * 38;
    return ok && run.sleep(200);
  };
  // Only cards with room for all of it under the keep-clear line (the
  // platforms have room for an ordinary character; a tall rig needs more).
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
  run.halted = false;
  run.tied = !!legs; // only the card pass ends on scroll; the bottom-edge walk ignores it
  el.dataset[legs ? "sfTied" : "sfFixed"] = "";
  const long = legs ? legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0) : [];
  const slipLeg = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1; // once per pass
  try {
    let ok;
    if (legs) {
      ({ x0: x, y } = legs[0]);
      d = side;
      pose(F.jump, d);
      ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
      if (ok) land(legs[0]);
      for (let i = 0; ok && !run.halted; ) {
        const g = legs[i];
        d = Math.sign(g.x1 - g.x0) || d;
        if (i === slipLeg) {
          ok = (await walkTo(g, x + (g.x1 - x) * 0.35)) && !run.halted && (await slip()) && !run.halted;
          if (ok) ok = await walkTo(g, g.x1);
        } else ok = await walkTo(g, g.x1);
        if (!ok || run.halted || ++i >= legs.length) break;
        ok = await jump(legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - x) * 0.15);
        if (ok) land(legs[i]);
      }
      if (ok && !run.halted) ok = await jump(d > 0 ? vw + w : -w, y + 100, 90);
    } else {
      // Fallback: stroll along the bottom edge of the screen. Fixed to the
      // viewport (vw/vh units), so scrolling or resizing changes nothing.
      d = side;
      pose(-1, d);
      const bottom = (t) => { const u = d > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * w}px),calc(100vh - ${h}px))` }; };
      ok = await run.move(el, [bottom(0), bottom(1)], Math.min(16000, ((vw + 2 * w) / SPEED) * 1000));
    }
    if (run.halted && !run.dead) {
      pose(F.jump, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
  return d;
}

// The keep-clear rule for a pass fixed to the screen (core/40-cards.js): the
// path, lowered as a whole (its shape kept) just enough that a sprite h px
// tall passes under the weather strip with FLY_GAP px to spare, measured now.
// With o.w (the sprite's width) the tilt along the path counts too (from
// o.slope(t) → dy/dx in px, else from the path itself). high: the season
// asks for a high pass: the path as given (it must then go clear of the
// strip on its own, e.g. above it). Use the result for anything else drawn
// along the same path (a smoke trail) → path(t) → { u, yv }.
const FLY_GAP = 4;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw) || 1e-6));
  };
  let s = -Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), half = (h * Math.cos(r) + (o.w || 0) * Math.abs(Math.sin(r))) / 2;
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - path(t).yv);
  }
  if (!(s > 0)) return Object.assign((t) => path(t), { cleared: 0 });
  return Object.assign((t) => { const q = path(t); return { ...q, yv: q.yv + s }; }, { cleared: s });
}

// The default flyby path: a gentle arc across the upper screen. t 0…1 →
// { u: 0 = just off the left edge … 1 = just off the right, yv: height in vh }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen: the sprite crosses once along path (viewport
// units, so scrolling or resizing mid-flight changes nothing), tilted with
// the path. o: {
//   sprite, name, dir: 1 | -1,      // flies right (1) or left; the sprite faces right
//   ms,                             // flight time (default 2.5–3.5 s)
//   path(t) → { u, yv },            // default ARC(dir)
//   slope(t) → dy/dx in px,         // default: ARC's for ARC, else numeric
//   frames: 1, frameMs: 300,        // an n-frame cycle while flying (gallop, flap)
//   glow: { size, x, y },           // lantern glow in the sprite's (unmirrored) coordinates
//   trail: { colour, rear },        // particles from the rear (px from the back edge, default 6)
//   drop: { sprites, n },           // things to drop onto cards (dropOnCards), only when calm
//   high: false,                    // true: fly the path as given (a high pass that keeps
//                                   //   clear of the strip by itself); default: clearPath()
// }
// Resolves true if it flew the whole way.
async function flyby(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name);
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  const cycle = (o.frames || 1) > 1 ? run.loop(el.querySelector("img.st"), w, o.frameMs || 300, o.frames) : null;
  const aspect = innerHeight / innerWidth; // only for the tilt
  const path0 = o.path || ARC(d);
  const slope = o.slope || (o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * d; } : ARC_SLOPE(aspect));
  const path = clearPath(run, path0, h, o.high, { w, slope }); // under the weather strip (the shape, so the slope, kept)
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, { u, yv } = path(t);
    const deg = ((Math.atan(slope(t)) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const ms = o.ms || 2500 + Math.random() * 1000, t0 = performance.now();
  if (o.drop && run.calm()) dropOnCards(run, { ...o.drop, d, w, h, path, ms });
  let flying = true;
  const flight = run.move(el, kf, ms).then((ok) => { flying = false; return ok; });
  const rear = d > 0 ? (o.trail && o.trail.rear) || 6 : w - ((o.trail && o.trail.rear) || 6);
  while (o.trail && flying) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.97) break;
    const { u, yv } = path(t), p = document.createElement("div");
    p.className = "pt";
    p.style.background = o.trail.colour || "#ffffff";
    run.stage.appendChild(p);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rear + (Math.random() - 0.5) * 6)}px),calc(${yv.toFixed(2)}vh + ${Math.round(h / 2 - 5 + (Math.random() - 0.5) * 6)}px))`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 1 }, { transform: `${base} translate(${-d * (4 + Math.random() * 10)}px,${10 + Math.random() * 10}px) scale(.4)`, opacity: 0 }],
      { duration: 650 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    if (!(await run.sleep(55))) break;
  }
  const ok = await flight;
  if (cycle) cycle.cancel();
  el.remove(); // the window's overlay lives on: take the flyer out
  return ok;
}

// 1–3 things (o.n, else random) fall from a flyby onto card tops below its
// path (measured now, shared with the decorations), bounce, sit 8 s and fade.
// Without usable cards they fall out of the bottom of the screen. Card-tied:
// run.watch fades them on scroll for good and cancels drops still to come.
// o: { sprites: [sprite…], n, name = "drop", d, w, h, path, ms } (flyby fills d…ms)
function dropOnCards(run, o) {
  const { d, w, h, path, ms } = o, vw = innerWidth, vh = innerHeight, gen = run.giftGen, n = o.n || 1 + Math.floor(Math.random() * 3);
  const cards = DECOR.forPass(run.owner), plan = [];
  const yAt = (t) => (path(t).yv * vh) / 100 + h / 2 - 6; // under the flyer, px
  const tAt = (X) => { const u = (X - w / 2 + w) / (vw + w); return d > 0 ? u : 1 - u; }; // flyer centre over X
  if (cards.length >= 2) {
    for (const c of cards.slice().sort(() => Math.random() - 0.5)) {
      if (plan.length >= n || c.r - c.l < 40) continue;
      const X = c.l + 14 + Math.random() * (c.r - c.l - 28), t = tAt(X);
      if (t > 0.06 && t < 0.94 && c.top > yAt(t) + 30 && !plan.some((p) => Math.abs(p.t - t) < 0.08)) plan.push({ t, X, c });
    }
  } else for (let i = 0; i < n; i++) { const t = 0.2 + Math.random() * 0.6, u = d > 0 ? t : 1 - t; plan.push({ t, X: u * vw + (u - 1) * w + w / 2, c: null }); }
  for (const { t, X, c } of plan) run.later(t * ms, () => {
    if (gen !== run.giftGen) return; // a scroll came first: positions are stale
    const sp = o.sprites[Math.floor(Math.random() * o.sprites.length)], el = run.actor(sp, o.name || "drop");
    el.dataset.sfTied = "";
    const y0 = yAt(t), land = c ? c.top - (c.cap ? 2 : 0) : vh + sp.h + 10;
    const at = (y) => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px)` });
    const g = { el, card: c && c.el, x: X, top: c && c.top };
    run.gifts.add(g);
    run.fx(el, [at(y0), at(land)], { duration: 350 + Math.sqrt(Math.max(1, land - y0)) * 30, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" }).finished.then(() => {
      if (!run.gifts.has(g)) return;
      if (!c) { run.gifts.delete(g); el.remove(); return; }
      run.fx(el.sq, [{ transform: "translateY(0) scale(1.2,.8)" }, { transform: "translateY(-7px) scale(.95,1.05)", offset: 0.4 }, { transform: "translateY(0) scale(1,1)" }], { duration: 380, easing: "ease-out" });
      if (c.cap) { puff(run, X, land); CAPS.dent(c, X); }
      run.later(8000, () => run.vanish(g, 400));
    }, () => {});
  });
}
const TOOLKIT = { puff, LOOKS, cardPass, hopOut, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, PAL, UMBRELLA, sharedArt };

// ==== core/80-seasons.js ====
// ---------------------------------------------------------------- season registry
// Every season file calls defineSeason({...}) once (dev/SEASONS.md has the
// full contract). Fields:
//   id          "christmas" (= the file name; lowercase, digits, hyphens)
//   name        "Christmas" (for people: self-test, docs)
//   date        a DATE rule for the day(s) of a dated season, or
//   weather     (ctx) → bool for a weather moment (no date; plays only when
//               no dated season is active on the date)
//   parts       { lead: { days = 2, phases }, day: { phases }, after: { days = 2, phases } }
//               (a number is the same as { days }); phases: only plays in
//               these phases of the day (e.g. ["dusk", "night"])
//   defaultOn   true (or a function of nothing, later of the locale)
//   snowCaps    caps on every card while it snows; default true for seasons
//               whose day is in Dec–Feb, false otherwise
//   play        async (run, ctx) → one sequence; the scheduler repeats it
//   art         { name: { frames, scale, ring, pal } } (sprite data, checked by the tests)
//   selftest    what the live self-test looks for (see the self-test file)
//   internals   anything the season's own unit tests need (not an API)
// There is no priority field (makeSeason rejects one): overlaps follow the
// overlap rule in 30-calendar.js (better).
const SEASONS = [];
const PARTS = ["lead", "day", "after"];
// The season object with its defaults filled in (not registered).
function makeSeason(spec) {
  const s = { defaultOn: true, ...spec };
  if (!/^[a-z][a-z0-9-]*$/.test(String(s.id))) throw new Error(`${NAMES.log}: bad season id ${s.id}`);
  if ("priority" in s) throw new Error(`${NAMES.log}: season ${s.id} sets priority, which no longer exists: overlaps follow the overlap rule (dev/SEASONS.md); remove the field`);
  if (!s.weather && !(s.date && typeof s.date.occ === "function")) throw new Error(`${NAMES.log}: season ${s.id} needs a date rule (DATE.…) or a weather condition`);
  s.kind = s.weather ? "weather" : "date";
  const p = s.parts || {}, part = (v, def) => (typeof v === "number" ? { days: v } : { days: def, ...(v || {}) });
  s.parts = { lead: part(p.lead, 2), day: { ...(p.day || {}) }, after: part(p.after, 2) };
  if (s.kind === "weather") s.parts.lead.days = s.parts.after.days = 0;
  if (s.snowCaps === undefined) s.snowCaps = s.kind === "date" && [12, 1, 2].includes(DAY.ymd(s.date.occ(2026)[0].start)[1]);
  s.caps = (ctx) => !!s.snowCaps && ctx.family === "snow";
  return s;
}
// The calendar facts of a season: what the core knows of a show without its
// code (id, name, date rule as data, parts, default, snow caps). Plain JSON.
function factsOf(s) {
  const part = (p, days) => ({ ...(days ? { days: p.days } : {}), ...(p.phases ? { phases: [...p.phases] } : {}) });
  if (s.kind === "date" && !s.date.how) throw new Error(`${NAMES.log}: show ${s.id}: a show's date rule must be DATE.fixed, orthodoxEaster, westernEaster or nthWeekday (the core keeps it as data)`);
  if (typeof s.defaultOn !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: defaultOn must be true or false`);
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: true }),
    parts: { lead: part(s.parts.lead, true), day: part(s.parts.day), after: part(s.parts.after, true) },
    defaultOn: s.defaultOn, snowCaps: !!s.snowCaps,
  };
}
// A season known only from its facts: dated or a weather moment, with no
// code yet (loaded: false). Its show file's defineSeason fills it in.
function fromFacts(f) {
  const s = makeSeason({ ...f, date: f.date ? DATE[f.date[0]](...f.date.slice(1)) : undefined, weather: f.weather ? () => false : undefined });
  s.weather = f.weather ? null : undefined;
  s.loaded = false;
  return s;
}
// A season file registers its code. A season the core knows from its facts
// is filled in, the same object (its facts must not differ: both come from
// the same build); any other is added.
function defineSeason(spec) {
  const s = makeSeason(spec), known = SEASONS.find((x) => x.id === s.id), arts = ART_MADE.splice(0);
  if (known && known.loaded) throw new Error(`${NAMES.log}: season ${s.id} defined twice`);
  s.loaded = true;
  if (known && JSON.stringify(factsOf(s)) !== JSON.stringify(factsOf(known))) throw new Error(`${NAMES.log}: show ${s.id}: its calendar facts differ from the core's: rebuild`);
  const out = known ? Object.assign(known, s) : (SEASONS.push(s), s);
  Object.defineProperty(out, "arts", { value: arts, configurable: true }); // the art its file made (not a field)
  return out;
}
// The calendar facts of every show of this build, in file order. The build
// (dev/build.mjs) writes them here from each show's own defineSeason, so the
// core knows when every show is due without loading it.
const SHOW_FACTS = [
  {"id":"anul-nou","name":"Anul Nou","date":["fixed",12,31,1,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"boboteaza","name":"Boboteaza","date":["fixed",1,6,1,7],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"christmas","name":"Christmas","date":["fixed",12,25,12,25],"parts":{"lead":{"days":4},"day":{},"after":{"days":3}},"defaultOn":true,"snowCaps":true},
  {"id":"dragobete","name":"Dragobete","date":["fixed",2,24,2,24],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"florii","name":"Florii","date":["orthodoxEaster",-7,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"ignat","name":"Ignat","date":["fixed",12,20,12,20],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"martisor","name":"Mărțișor","date":["fixed",3,1,3,9],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"mos-nicolae","name":"Moș Nicolae","date":["fixed",12,6,12,6],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"opt-martie","name":"8 Martie","date":["fixed",3,8,3,8],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"paste","name":"Paște","date":["orthodoxEaster",0,3],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"rusalii","name":"Rusalii","date":["orthodoxEaster",49,2],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sanziene","name":"Sânziene","date":["fixed",6,24,6,24],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":false},
  {"id":"sf-andrei","name":"Sfântul Andrei","date":["fixed",11,30,11,30],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sf-ilie","name":"Sfântul Ilie","date":["fixed",7,20,7,20],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sf-maria","name":"Sfânta Maria","date":["fixed",8,15,8,15],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"snowman","name":"Snowman","weather":true,"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true},
  {"id":"unu-iunie","name":"1 Iunie","date":["fixed",6,1,6,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":false},
  {"id":"ziua-nationala","name":"1 Decembrie","date":["fixed",12,1,12,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
];
for (const f of SHOW_FACTS) SEASONS.push(fromFacts(f));
// Is a season switched on for this card? seasons: { id: true|false } wins over defaultOn.
function seasonOn(s, cfg) {
  const m = cfg && cfg.seasons;
  if (m && typeof m === "object" && Object.prototype.hasOwnProperty.call(m, s.id)) return m[s.id] !== false;
  return typeof s.defaultOn === "function" ? !!s.defaultOn() : s.defaultOn !== false;
}

// The beat to play for a card: the given id (playSeasonal), else the season
// from the page address (sf_preview), else its seasonal_preview, else what the calendar resolves on its effective date
// among the seasons switched on, else a weather moment whose condition holds.
// id / seasonal_preview: "christmas", "christmas:lead", "christmas:lead:1".
function seasonFor(o, id) {
  const cfg = o._config || {}, want = id || (URLP && URLP.season) || cfg.seasonal_preview, n = DAY.of(o._date());
  if (want) {
    const p = parsePick(want), s = SEASONS.find((x) => x.id === p.id);
    return s && p.part !== "?" ? forcedBeat(s, n, p.part, p.index) : null;
  }
  const on = SEASONS.filter((s) => seasonOn(s, cfg));
  const b = resolveDate(n, on);
  if (b) return b;
  const moments = on.filter((s) => s.kind === "weather" && s.loaded).sort((a, b) => (a.id < b.id ? -1 : 1));
  if (!moments.length) return null;
  const ctx = seasonCtx(o), s = moments.find((m) => safely(() => m.weather(ctx)));
  return s ? forcedBeat(s, n) : null;
}
// May this beat play now? (its part's phases, if any)
const phaseOk = (b, ctx) => !b.phases || b.phases.includes(ctx.phase);
// The weather side of the context: the effective inputs, overrides applied.
function seasonCtx(o) {
  const sc = o._sc || {};
  return {
    date: o._date(), condition: sc.condition, family: SF.FAMILY[sc.condition] || "cloudy", band: sc.band, phase: sc.phase,
    temperature: sc.tempC, feelsLike: sc.feelsC, dark: !!sc.dark,
  };
}
// What play() and decorations get: the weather context plus the beat.
function beatCtx(o, b) {
  const c = seasonCtx(o);
  if (!b) return c;
  return { ...c, season: b.id, kind: b.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay };
}

// ==== core/85-loader.js ====
// ---------------------------------------------------------------- show files
// Every show ships as its own file next to this one (skyfolk-show-<id>.js,
// NAMES.showFile), loaded with import() only when it is needed
// (docs/DECISIONS.md, "Show files"):
//   - before a window: the scheduler waits for the due show's file;
//   - at the end of a window: the show due at the next look and the one due
//     after the next midnight (a holiday's lead-up, day and afterglow are one
//     file), so a dashboard left open gets a newly due show without a reload;
//   - everyday shows (weather moments): once, at the first look after the
//     card appears, if switched on;
//   - sf_preview, seasonal_preview, playSeasonal(id) and the self-test: the
//     show they name, first.
// Nothing is requested with reduced motion or seasonal: false. A file that
// cannot be fetched is skipped silently (one console line names it) and
// tried again at later looks, with growing gaps and a slightly different
// address each time (a browser keeps a failed import); after a few failures,
// not again until the next day or a reload. A file that throws while it
// loads is caught like any show error: that show stays off for the page's
// life. Every show file states the exact version it was built with; the core
// refuses another version (one console line), plays no show from it and
// keeps the sky. A show's painted sprites are released when it stops being
// the current one.
//
// The show file is a module: `export const version`, `export const id`, and
// a default function of one argument, the core's toolkit (kit() below), that
// runs the show's own code; its defineSeason fills in the season the core
// already knows from its calendar facts (core/80-seasons.js).

// Pure: a show file's URL from this module's own URL: the same folder and
// the same query string (the install's cache tag), the hash dropped, as for
// the self-test (selfTestUrl). A retry (attempt > 0) adds sf_retry=<n>.
function showUrl(moduleUrl, id, attempt = 0) {
  const me = new URL(moduleUrl), url = new URL(`${NAMES.showFile}${id}.js`, me);
  url.search = attempt ? `${me.search ? `${me.search}&` : "?"}sf_retry=${attempt}` : me.search;
  url.hash = "";
  return url.href;
}

// The core names show files use, handed to each as its toolkit. The build
// writes the list (dev/build.mjs, namesUsed over every show of the build).
const kit = () => ({ CAPS, CSS, DATE, DECOR, KEEP, LOOKS, PAL, SF, SHOW, cardPass, clearPath, defineSeason, dropOnCards, flyby, fr, headroom, hopOut, keepClear, lazyArt, orthodoxEaster, paint, perches, platforms, puff, route, rule, seasonFor, sharedArt, zoneBox });

const LOADER = {
  RETRY: [60000, 5 * 60000, 15 * 60000], // the gap after the 1st, 2nd and 3rd failure; after the 4th: the next day
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  state: new Map(), // id → { p (pending Promise), fails, next (ms), day (of the last failure), off: "broken" | "version" | null }
  told: new Set(), // console lines already written
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { p: null, fails: 0, next: 0, day: null, off: null, tries: 0 });
    return this.state.get(id);
  },
  // May shows be requested for this card? (reduced motion, seasonal: false)
  wanted: (o) => !!(o && o._config && o._config.seasonal !== false && !SHOW.reduced()),
  // Is this season's code here and usable?
  ready(s) { return !!(s && s.loaded && !this.st(s.id).off); },
  once(key, text) {
    if (this.told.has(key)) return;
    this.told.add(key);
    console.warn(`${NAMES.log}: ${text}`);
  },
  // Load one show's file → Promise<true> once its code is here, false when
  // it is not (failed, refused, waiting for a retry, or not a known show).
  load(id, now = Date.now()) {
    const s = SEASONS.find((x) => x.id === id);
    if (!s) return Promise.resolve(false);
    const st = this.st(id);
    if (st.off) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (st.p) return st.p;
    if (st.fails > this.RETRY.length) {
      if (DAY.of(new Date(now)) === st.day) return Promise.resolve(false);
      st.fails = 0; // a new day: try again
    }
    if (st.fails && now < st.next) return Promise.resolve(false);
    const file = `${NAMES.showFile}${id}.js`;
    st.p = Promise.resolve()
      .then(() => this.importer(showUrl(this.base, id, st.tries++)))
      .then((m) => this.take(s, st, m, file), () => {
        st.fails++;
        st.day = DAY.of(new Date(now));
        st.next = now + (this.RETRY[st.fails - 1] || 0);
        this.once(`missing ${file}`, `could not load ${file} (next to the card); that show is skipped and tried again later`);
        return false;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  take(s, st, m, file) {
    const want = VERSION + NAMES.stamp;
    if (!m || m.version !== want) {
      st.off = "version";
      this.once("version", `${file} is from version ${m && m.version}, this card is ${want}: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
      return false;
    }
    try {
      m.default({ ...kit(), defineSeason: (spec) => { if (!spec || spec.id !== s.id) throw new Error(`${file} defines ${spec && spec.id}`); return defineSeason(spec); } });
      if (!s.loaded) throw new Error(`${file} defined no show`);
    } catch (e) {
      st.off = "broken"; // like any show error: silent, and off for this page
      return false;
    }
    return true;
  },
  // The weather moments switched on for this card and not here yet (at the
  // first look; a failed one again at later looks, as load() allows) → a
  // Promise while some are loading, else null.
  everyday(o) {
    if (!this.wanted(o)) return null;
    const todo = SEASONS.filter((s) => s.kind === "weather" && !s.loaded && !this.st(s.id).off && seasonOn(s, o._config));
    return todo.length ? Promise.all(todo.map((s) => this.load(s.id))) : null;
  },
  // At the end of a window: the shows due at the next look and after the
  // next midnight. Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o)) return Promise.resolve();
    const on = SEASONS.filter((s) => seasonOn(s, o._config)), d = o._date();
    const next = DAY.of(new Date(d.getTime() + SHOW.pauseMs(o._config))), midnight = DAY.of(d) + 1;
    const due = [...new Set([resolveDate(next, on), resolveDate(midnight, on)].filter(Boolean).map((b) => b.id))];
    const cur = seasonFor(o);
    this.release(new Set([...due, ...(cur ? [cur.id] : [])]));
    return Promise.all(due.map((id) => this.load(id)));
  },
  // Release the painted sprites of every show not in keep.
  release(keep) {
    for (const s of SEASONS) if (!keep.has(s.id) && s.arts) for (const a of s.arts) a.release();
  },
};

// ==== core/90-schedule.js ====
// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances:
// sequences loop for seasonal_run minutes (the one in progress finishes),
// then a pause of seasonal_pause minutes, and again. When the card appears or
// the tab comes back, a fresh window starts ~1.8 s later, but at most once a
// minute after the last window ended (quick tab flicks do not replay it).
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // no fresh window within a minute of the last one ending
  timer: 0,
  run: null,
  last: 0, // when the last window ended (Date.now() ms)
  ticket: 0, // the latest play() or stop(); see play()
  owner() {
    for (const c of SkyfolkCard._live) if (c._config && c._config.seasonal !== false) return c;
    return null;
  },
  // sf_preview=…,force in the page address plays anyway (this page only).
  reduced: () => !(URLP && URLP.force) && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches),
  minutes: (v, def, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || def)) * 60000,
  runMs(cfg) { return this.minutes(cfg.seasonal_run, 1, 0.25, 10); },
  pauseMs(cfg) { return this.minutes(cfg.seasonal_pause, 3, 0.5, 240); },
  // Schedule the next window (default: a fresh one soon, see COOL). No-op
  // while one is pending or playing, unless a delay is given.
  arm(delay) {
    if (this.run || document.hidden || !this.owner()) return;
    if (delay == null) {
      if (this.timer) return;
      delay = Math.max(this.FIRST, this.last + this.COOL - Date.now());
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.timer = 0; this.play(); }, delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  // The show's file is loaded first (core/85-loader.js); a newer play() or
  // stop() while it loads wins (ticket), and a show whose file is not here
  // is skipped like a date without a show.
  async play(id, owner) {
    owner = owner || this.owner();
    if (!owner || !owner._config) return false;
    const cfg = owner._config, ticket = ++this.ticket;
    const later = () => { if (!id && ticket === this.ticket) this.arm(this.pauseMs(cfg)); return false; }; // look again later (the date, the weather or the time of day may change)
    // (no await when nothing is to be loaded: then a window starts at once)
    const first = id ? null : LOADER.everyday(owner);
    if (first) await first;
    let pick = ticket === this.ticket ? seasonFor(owner, id) : null;
    if (pick && !LOADER.ready(pick.season) && LOADER.wanted(owner) && !document.hidden) await LOADER.load(pick.id);
    if (ticket !== this.ticket) return false; // stopped, or a newer play() meanwhile
    if (pick && !LOADER.ready(pick.season)) pick = null;
    if (!pick || !phaseOk(pick, seasonCtx(owner)) || this.reduced() || document.hidden) return later();
    this.stop();
    const run = (this.run = new ShowRun(owner, pick)), end = Date.now() + this.runMs(cfg);
    const forced = !!(id || (URLP && URLP.season) || cfg.seasonal_preview);
    run.endsAt = end;
    run.watch();
    try {
      do await pick.season.play(run, run.ctx());
      while (!run.dead && Date.now() < end && (await run.sleep(2000 + Math.random() * 1000)) && Date.now() < end && (forced || this.still(run)));
    } catch (e) {
      // a show must never break the dashboard
    }
    if (!run.dead && DECOR.ofRun(run).length) await run.finish();
    run.kill();
    if (this.run !== run) return true; // stopped, or replaced by another window
    this.run = null;
    this.last = Date.now();
    this.arm(this.pauseMs(cfg));
    LOADER.ahead(owner); // preload the next shows, release the others' art
    return true;
  },
  // Between sequences of a window that was not forced: is the same season
  // still the one for now (a weather moment whose weather went, midnight)?
  // Keeps the beat up to date (a new day of the story).
  still(run) {
    const b = seasonFor(run.owner);
    if (!b || b.id !== run.pick.id || !phaseOk(b, seasonCtx(run.owner))) return false;
    run.pick = b;
    return true;
  },
  stop() {
    this.ticket++; // a play() waiting for a show file gives up
    clearTimeout(this.timer);
    this.timer = 0;
    if (this.run) this.run.kill();
    this.run = null;
  },
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { SHOW.stop(); DECOR.stop(); }
  else { SHOW.arm(); DECOR.sync(false); }
});

// ---------------------------------------------------------------- seasons (one block per file)

// ==== season anul-nou (src/seasons/anul-nou.js) ====
{ // a block: names declared in this season stay local to it
// anul-nou: Anul Nou, 29 Dec–3 Jan (lead-up 29–30: children rehearse Plugușorul on the cards with a bell and a cracking whip, then pull a little decorated plough, while a sorcova gets its paper flowers; 31 Dec: Plugușorul in full with wheat tossed for luck, from dusk rockets stand ready in bottles and a clock nears twelve, at night a child with a sparkler lights them and they burst as slow fireworks; 1 Jan: the sorcova taps every card into flower among confetti, a late rocket or two at night; afterglow 2–3 Jan: confetti thinning, a party hat, an empty glass and a spent rocket stick, a child sweeps)
//
// The Romanian New Year. On New Year's Eve children go from house to house
// with Plugușorul: a well-wishing verse, a bell (talanca), a whip that cracks
// and a small plough decorated with fir and ribbons; wheat is tossed for a
// good year. At midnight the fireworks. On the morning of 1 January children
// go with the sorcova, a stick of coloured paper flowers, and tap people
// lightly wishing them health. Four children carry the story: the bell boy
// (fur căciulă, sheepskin vest), the whip boy (black căciulă), the plough boy
// (cream căciulă) and a girl in a red headscarf with the sorcova.
//
// Fireworks are slow and elegant and stay small: each burst is a ring of a
// few dozen pixels that opens, droops and fades over ~2 s; never more than a
// handful at once and never a change of the whole screen (epilepsy-safe).
// Weather: rain or storm (a rocket in three fizzles with a sad puff, the
// others fly; umbrellas), fog (bursts become soft coloured glows), snow (snow
// on the hats, footprints, the plough cuts a furrow through the snow caps,
// confetti lies on the snow), freezing (breath puffs), wind (confetti blows
// off the cards sideways, bursts drift), night (fireworks; a warm glow around
// the children), by day paper poppers instead of fireworks.

// ---- art
const AN_PAL = {
  ...PAL,
  h: "#5b4638", f: "#eadcc0", m: "#d9a521", p: "#f49ac1", i: "#a46bd6", c: "#ee8a2c", x: "#7a7672", t: "#e2bd5a",
}; // h fur, f fleece, m brass, p pink, i violet, c orange, x ash grey, t straw
const sub = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
const blank = (w, n) => Array.from({ length: n }, () => ".".repeat(w));
// A 3 × 3 paper flower (petals c, centre e) on rows at x, y (centre).
function flowerAt(rows, x, y, c, e = c === "y" ? "c" : "y") {
  const g = rows.map((r) => [...r]);
  const set = (cx, cy, ch) => { if (g[cy] && cx >= 0 && cx < g[cy].length) g[cy][cx] = ch; };
  set(x, y - 1, c); set(x - 1, y, c); set(x + 1, y, c); set(x, y + 1, c); set(x, y, e);
  return g.map((r) => r.join(""));
}

// The boys, 12 × 16, facing right: a template (H hat, F its fur, V vest,
// T embroidery, B sash) over 13 rows, then the legs. The front hand is at
// column 10, row 9 (props and umbrellas go there).
const BOY_TOP = [
  "...HHHHH....", "..HHFHHHH...", "..HHHHHFH...", "..FFFFFFF...", "..asssss....", "..assskss...", "...sssrs....",
  "..wwwwwww...", "..VwwTwwV...", "..VwwwwwVss.", "..VwTwTwV...", "..VVVVVVV...", "...BBBBB....",
];
// The girl: red headscarf with white dots, fleece collar, green coat with a fleece hem.
const GIRL_TOP = [
  "....rrr.....", "...rnrrr....", "..rrrrnrr...", "..rrrrrrr...", "..rsssss....", "..rssskss...", "..rrssds....",
  "...rffff....", "..eeeeeee...", "..eeeeeeess.", "..eneeene...", ".eeeeeeeee..", ".fffffffff..",
];
const LEGS = [
  ["...kk.kk....", "..kk...kk...", ".aaa....aaa."], ["....kkk.....", "....kkk.....", "....aaaa...."],
  ["...kk.kk....", "...kk..kk...", "..aaa..aaa.."], ["....kkk.....", "....kk.k....", "....aaaaa..."],
  ["...kk.kk....", "..kk...kk...", "..aa....aa.."], [".kk.....kk..", "kk.......kk.", "aa.......aa."],
];
const BOY_STYLES = {
  bell: { H: "h", F: "f", V: "l", T: "r", B: "r" },
  whip: { H: "k", F: "x", V: "b", T: "y", B: "e" },
  plough: { H: "f", F: "l", V: "d", T: "y", B: "y" },
};
// Six frames (walk 0–3, jump 4: arms up, slip 5: arms out) from a 13-row top.
// o.snow: the hat's top row in snow; o.back: row 10 with the back hand out (the rope).
function kid(top, o = {}) {
  const row = (r) => top[r];
  const up = "s." + row(8).slice(2, 9) + ".s.", noHand = row(9).slice(0, 9) + "...", out = "s." + row(9).slice(2, 9) + ".s.";
  return LEGS.map((legs, f) => {
    let t = top;
    if (f === 4) t = fr(t, { 8: up, 9: noHand });
    if (f === 5) t = fr(t, { 9: out });
    if (o.back) t = fr(t, { 10: o.back });
    if (o.snow) t = fr(t, { 0: o.snow });
    return [...t, ...legs];
  });
}
const boy = (style, o) => kid(sub(BOY_TOP, BOY_STYLES[style]), o);
const BOY_SNOW = "...nnnnn....", GIRL_SNOW = "....nnn.....";
const girl = (o) => kid(GIRL_TOP, o);

// The little plough (14 × 16, rows 6–15): handle with a fir sprig and
// ribbons, the beam, a share and a small wheel; the rope runs to the boy's
// back hand. The plough boy is the plough + a boy: 26 × 16.
const PLOUGH = [
  ...blank(14, 6),
  ".e.e..........", "eeeee.........", ".rby..........", "..b...........", "..b.......llll", "..bbbbbbbbl...",
  "..bb.rr.b.....", "...kb...k.....", "...kkk.kbk....", "....kk..k.....",
];
const PLOUGH_BUMP = [...PLOUGH.slice(1), ".".repeat(14)]; // the plough bumps up 1 px on the passing steps
function ploughKid(snow) {
  return boy("plough", { snow: snow ? BOY_SNOW : null, back: "ls" + sub(BOY_TOP, BOY_STYLES.plough)[10].slice(2) }).map((rows, f) => {
    const pl = f === 1 || f === 3 ? PLOUGH_BUMP : PLOUGH;
    return rows.map((r, i) => pl[i] + r);
  });
}

// Props held in the front hand (pictures pinned to the child; they flip with it).
const BELL = ["..a..", ".aaa.", ".mmm.", "mmmmm", "mmnmm", "mmmmm", "..k.."];
const WHIP = [
  [".........", ".....kkk..", "....k...k.", "...b.....k", "...b.....k", "..b.....k.", "..b....k..", ".b........", ".b........", "b.........", "b.........", ".........."].map((r) => r.padEnd(10, ".")),
  [".........k", "........k.", ".......k..", "...bkkk...", "...b......", "..b.......", "..b.......", ".b........", ".b........", "b.........", "b.........", ".........."],
];
let SORCOVA = blank(7, 14).map((r, i) => (i >= 6 ? "...b..." : r));
for (const [x, y, c] of [[1, 1, "r"], [5, 1, "u"], [3, 3, "p"], [1, 5, "y"], [5, 5, "i"]]) SORCOVA = flowerAt(SORCOVA, x, y, c);
SORCOVA = fr(SORCOVA, { 6: "..gbg.." }); // a bit of tinsel under the flowers
const SPARKLER = ["n.n", ".y.", "nyn", ".x.", ".x.", ".x.", ".x.", ".x.", ".x.", ".x."];
const BROOM = ["b.....", ".b....", "..b...", "..b...", ".rrr..", ".tttt.", "tttttt", "tttttt"];
const BUNDLE = ["yy.yy.yy", "rr.uu.ee", "rw.uw.ew", "rr.uu.ee", ".b..b..b", ".b..b..b", ".b..b..b"];
const POP = ["y...y", ".n.n.", "..y..", ".n.n.", "y...y"]; // the whip's crack

// Rockets. In flight 3 × 11 (red, blue, green); on the cards a rocket stands
// in a glass bottle, 7 × 16: frames loaded red / blue / green, then empty.
const ROCKET = [".y.", "yyy", "rrr", "rwr", "rrr", "rwr", "rrr", ".b.", ".b.", ".b.", ".b."];
const BODY = [{}, { r: "u" }, { r: "e" }];
const PAD_ROCKET = ["...y...", "..yyy..", "..rrr..", "..rwr..", "..rrr..", "..rwr..", "..rrr.."];
const BOTTLE = ["..eee..", ".eeeee.", ".egeee.", ".egeee.", ".egeee.", ".eeeee."];
const PAD = [
  ...BODY.map((m) => [...sub(PAD_ROCKET, m), "..ebe..", "..ebe..", "..ebe..", ...BOTTLE]),
  [...blank(7, 7), "..e.e..", "..e.e..", "..e.e..", ...BOTTLE],
];
const EMPTY = 3;
// A fountain (a small cone firework) on the first row of cards, 7 × 8: not set yet, ready, spent.
const CONE = ["...k...", "...y...", "..ryr..", "..yry..", ".ryryr.", ".yryry.", "ryryryr", "kkkkkkk"];
const FOUNTAIN = [blank(7, 8), CONE, fr(CONE, { 0: ".......", 1: ".......", 2: "..xxx..", 3: "..xkx.." })];
const UNSET = 0, READY = 1, SPENT = 2;
// The alarm clock, 11 × 12: ALMOST (the hands in a V before twelve), MIDNIGHT (both up).
const CLOCK_FACE = [
  "..k.....k..", ".kmk...kmk.", "..kkkkkkk..", ".kwwwrwwwk.", "kwwwwwwwwwk", "kwwwwwwwwwk",
  "krwwwkwwwrk", "kwwwwwwwwwk", "kwwwwwwwwwk", ".kwwwrwwwk.", "..kkkkkkk..", ".kk.....kk.",
];
const ALMOST = 0, MIDNIGHT = 1;
const CLOCK = [
  fr(CLOCK_FACE, { 4: "kwwkwwwwwwk", 5: "kwwwkkwwwwk" }),
  fr(CLOCK_FACE, { 3: ".kwwwkwwwk.", 4: "kwwwwkwwwwk", 5: "kwwwwkwwwwk" }),
];
// The sorcova being made, lying on a card (20 × 8): one more paper flower per frame, scraps of paper beside it.
const MAKE_FLOWERS = [[13, 4, "r"], [16, 3, "u"], [14, 1, "p"], [18, 1, "y"], [11, 2, "i"], [17, 6, "c"]];
const MAKING = MAKE_FLOWERS.map((_, n) => {
  let rows = [...blank(20, 6), ".bbbbbbbbbbbb.......", "..r.p..u.y.........."];
  for (const [x, y, c] of MAKE_FLOWERS.slice(0, n + 1)) rows = flowerAt(rows, x, y, c);
  return rows;
});
// A paper flower left on a tapped card, 5 × 6, in four colours.
const FLOWER = ["r", "u", "p", "y"].map((c) => flowerAt([".....", ".....", ".....", "..e..", ".ee..", "..e.."], 2, 1, c));
// What is left on a card after the party, 29 × 9: a party hat, an empty glass, a spent rocket stick (frame 1: the glass is gone).
const HAT = ["...n...", "...p...", "..pyp..", "..ypy..", ".pypyp.", ".ypypy.", "pypypyp", "yyyyyyy"];
const GLASS = ["gnnng", "gnnng", "gnnng", ".gng.", "..g..", "..g..", "..g..", ".ggg."];
const STICK = [".xx..........", "kxxkbbbbbbbbb", ".xx.........."];
function leftovers(glass) {
  const rows = blank(29, 9).map((r) => [...r]);
  const put = (art, x, y) => art.forEach((line, j) => [...line].forEach((ch, i) => { if (ch !== ".") rows[y + j][x + i] = ch; }));
  put(HAT, 0, 1);
  if (glass) put(GLASS, 10, 1);
  put(STICK, 16, 6);
  return rows.map((r) => r.join(""));
}
const WITH_GLASS = 0, NO_GLASS = 1;
const LEFTOVERS = [leftovers(true), leftovers(false)];

const ART = {
  bell: { frames: boy("bell"), pal: AN_PAL }, bellSnow: { frames: boy("bell", { snow: BOY_SNOW }), pal: AN_PAL },
  whip: { frames: boy("whip"), pal: AN_PAL }, whipSnow: { frames: boy("whip", { snow: BOY_SNOW }), pal: AN_PAL },
  plough: { frames: ploughKid(false), pal: AN_PAL }, ploughSnow: { frames: ploughKid(true), pal: AN_PAL },
  girl: { frames: girl(), pal: AN_PAL }, girlSnow: { frames: girl({ snow: GIRL_SNOW }), pal: AN_PAL },
  bellProp: { frames: [BELL], pal: AN_PAL }, whipProp: { frames: WHIP, pal: AN_PAL }, sorcovaProp: { frames: [SORCOVA], pal: AN_PAL },
  sparklerProp: { frames: [SPARKLER], pal: AN_PAL }, broomProp: { frames: [BROOM], pal: AN_PAL }, bundleProp: { frames: [BUNDLE], pal: AN_PAL },
  pop: { frames: [POP], pal: AN_PAL },
  rocket0: { frames: [ROCKET], pal: AN_PAL }, rocket1: { frames: [sub(ROCKET, BODY[1])], pal: AN_PAL }, rocket2: { frames: [sub(ROCKET, BODY[2])], pal: AN_PAL },
  pad: { frames: PAD, pal: AN_PAL }, fountain: { frames: FOUNTAIN, pal: AN_PAL }, clock: { frames: CLOCK, pal: AN_PAL }, making: { frames: MAKING, pal: AN_PAL },
  flower: { frames: FLOWER, pal: AN_PAL }, leftovers: { frames: LEFTOVERS, pal: AN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: rehearse | plough (lead), plugusor | setup | fireworks (31 Dec),
//          sorcova | late (1 Jan), sweep (after)
//   troupe: the children on the cards, the first leads, the others follow
//   making: the sorcova's flowers [from, to] (frames of MAKING)
//   pads: rockets in bottles (lower cards); fountains: cones on the first row
//   (the child with the sparkler lights them); clock: its frame; confetti: how much lies on the cards
function plan(ctx) {
  const ph = ctx.phase;
  if (ctx.part === "lead") {
    return ctx.daysToDay <= 1
      ? { scene: "plough", troupe: ["plough", "bell"], making: [3, 5] }
      : { scene: "rehearse", troupe: ["bell", "whip"], making: [0, 2] };
  }
  if (ctx.part === "after") {
    const first = ctx.daysFromDay <= 1;
    return { scene: "sweep", confetti: first ? 0.6 : 0.3, leftovers: first ? WITH_GLASS : NO_GLASS };
  }
  if (ctx.dayIndex === 0) {
    if (ph === "night") return { scene: "fireworks", pads: 3, fountains: 2, clock: MIDNIGHT };
    if (ph === "dusk") return { scene: "setup", pads: 3, fountains: 2, clock: ALMOST };
    return { scene: "plugusor", troupe: ["plough", "bell", "whip"], grains: true, making: [5, 5] };
  }
  return ph === "night" ? { scene: "late", pads: 2, fountains: 1, confetti: 1 } : { scene: "sorcova", confetti: 1 };
}
// What happens to the n-th rocket of a window: in rain or a storm every third
// fizzles; in fog it opens as a soft glow; otherwise a burst of sparks.
function rocketFate(ctx, n) {
  if (ctx.family === "rain" || ctx.family === "storm") return n % 3 === 1 ? "fizzle" : "burst";
  return ctx.family === "fog" ? "glow" : "burst";
}
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";

// Confetti and paper streamers lying along a card top W px wide, from a seed
// (the same pieces on every redraw): [{ x, y, w, h, c }], y ≤ 0 up from the
// surface. density 1 on New Year's Day, less as the days go by.
const CONFETTI = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];
function confettiBits(W, density, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const out = [], n = Math.round((W / 7) * density), streamers = Math.round((W / 140) * density);
  for (let i = 0; i < n; i++) out.push({ x: Math.round(rnd() * (W - 4)), y: -2 * Math.floor(rnd() * 2) - 2, w: rnd() < 0.3 ? 4 : 2, h: 2, c: CONFETTI[Math.floor(rnd() * CONFETTI.length)] });
  for (let k = 0; k < streamers; k++) {
    const x0 = Math.round(rnd() * Math.max(0, W - 24)), c = CONFETTI[Math.floor(rnd() * CONFETTI.length)];
    for (let j = 0; j < 10; j++) out.push({ x: x0 + j * 2, y: -2 - 2 * [0, 1, 2, 1][j % 4], w: 2, h: 2, c });
  }
  return out;
}

// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => a.top - b.top || a.left - b.left);
}

// ---- the children
// Where the front hand is (px on the outlined frame), the umbrella's top-left
// and the mouth (from the centre, from the top); the prop each one carries.
const HAND = [22, 20];
const KIDS = {
  bell: { name: "bell", key: "bell", prop: "bell", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  whip: { name: "whip", key: "whip", prop: "whip", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  plough: { name: "plough", key: "plough", prop: null, umbrella: [32, -14], mouth: [18, 14], glow: 80 },
  carrier: { name: "carrier", key: "bell", prop: "bundle", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  sparkler: { name: "sparkler", key: "whip", prop: "sparkler", umbrella: [4, -14], mouth: [6, 14], glow: 70 },
  sorcova: { name: "sorcova", key: "girl", prop: "sorcova", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  sweeper: { name: "sweeper", key: "girl", prop: "broom", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
};
// Props: the sprite, its top-left on the child, the point it turns round (px in the prop).
const PROPS = {
  bell: { key: "bellProp", x: 16, y: 18, origin: [6, 2] },
  whip: { key: "whipProp", x: 20, y: -2, origin: [2, 22], tip: [40, 0] },
  sorcova: { key: "sorcovaProp", x: 14, y: -4, origin: [8, 24] },
  sparkler: { key: "sparklerProp", x: 18, y: 2, origin: [4, 18], tip: [22, 4] },
  broom: { key: "broomProp", x: 20, y: 16, origin: [2, 2] },
  bundle: { key: "bundleProp", x: 10, y: 12, origin: [10, 8] },
};
const lookOf = (ctx) => ({ ...LOOKS.of(ctx), cold: ctx.band === "freezing" });
const kidSprite = (S, K, look) => S[K.key + (look.acc === "snow" ? "Snow" : "")];
// Pin a prop on the child (in its mirrored layer): a window on the prop's
// frames, turning round its origin. → { el, img, sp, set(frame) }
function holdProp(el, S, name) {
  const P = PROPS[name], sp = S[P.key], box = document.createElement("div");
  box.style.cssText = `position:absolute;left:${P.x}px;top:${P.y}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:${P.origin[0]}px ${P.origin[1]}px`;
  box.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  el.fl.appendChild(box);
  const img = box.firstChild;
  return { el: box, img, sp, P, set: (f) => { img.style.transform = `translateX(${-f * sp.w}px)`; } };
}
function dressKid(run, el, K, look) {
  LOOKS.dress(run, el, look, { umbrella: K.umbrella, glow: K.glow });
  return K.prop ? holdProp(el, sprites(), K.prop) : null;
}
// Where an actor stands now (its feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, left: m.m41, w, h, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// A point on the child (px on its unmirrored frame) in viewport px.
const ptOn = (pos, px, py) => ({ x: pos.left + (pos.d < 0 ? pos.w - px : px), y: pos.top + py });
// The card whose top the feet are on (the shared measurement, snow caps included), or null.
function cardAt(pos) {
  if (DECOR.state !== "shown") return null;
  return DECOR.cards.find((c) => Math.abs(pos.y - (c.top - (c.cap ? 2 : 0))) <= 3 && pos.x >= c.l - 2 && pos.x <= c.r + 2) || null;
}
// Follow an actor while it is on the stage: tick(pos) every ~100 ms.
async function track(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el));
    if (!(await run.sleep(100))) return;
  }
}

// What a child does while walking (leader or follower): breath in the cold,
// the bell rings, the whip cracks, wheat is tossed, the sparkler sparkles.
// o.at(pos) for the scene's own business. → tick(pos)
function habits(run, ctx, K, prop, o = {}) {
  const S = sprites(), cold = ctx.band === "freezing";
  let breath = 0, act = performance.now() + 500 + Math.random() * 900, grain = performance.now() + 900, furrow = null;
  return (pos) => {
    const now = performance.now();
    if (pos.x < -200) return;
    if (cold && now > breath) {
      breath = now + 1300 + Math.random() * 600;
      puff(run, pos.x + pos.d * K.mouth[0], pos.top + K.mouth[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
    }
    if (prop && K.prop === "bell" && now > act) {
      act = now + 1500 + Math.random() * 900;
      run.fx(prop.el, [0, -28, 22, -16, 10, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 640, easing: "ease-out" });
      const b = ptOn(pos, HAND[0], HAND[1] + 14);
      puff(run, b.x, b.y, { n: 3, spread: 14, colour: "#ffe27a", ms: 520 });
    }
    if (prop && K.prop === "whip" && now > act) {
      act = now + 2500 + Math.random() * 1000;
      prop.set(1);
      run.later(380, () => prop.set(0));
      const tip = ptOn(pos, prop.P.tip[0], prop.P.tip[1]), sp = S.pop, img = document.createElement("img");
      img.alt = "";
      img.src = sp.url;
      img.width = sp.w;
      img.height = sp.h;
      run.stage.appendChild(img);
      const at = `translate(${Math.round(tip.x - sp.w / 2)}px,${Math.round(tip.y - sp.h / 2)}px)`;
      run.fx(img, [{ transform: `${at} scale(.4)`, opacity: 1 }, { transform: `${at} scale(1.15)`, opacity: 1, offset: 0.4 }, { transform: `${at} scale(1.3)`, opacity: 0 }], { duration: 420, easing: "ease-out", fill: "forwards" })
        .finished.then(() => img.remove(), () => img.remove());
    }
    if (o.grains && K.prop === "bell" && now > grain) {
      grain = now + 1200 + Math.random() * 700;
      const g = ptOn(pos, HAND[0] + 2, HAND[1] - 2);
      puff(run, g.x + pos.d * 8, g.y, { n: 6, spread: 34, colour: "#e8c25a", ms: 760 });
    }
    if (o.furrow && K.name === "plough") {
      // the plough's share cuts a furrow through the snow cap behind the boy
      const c = cardAt(pos), x = pos.x - pos.d * 18;
      if (c && c.cap) {
        const from = furrow != null && Math.abs(x - furrow) < 30 ? furrow : x;
        for (let fx = from; Math.abs(fx - x) >= 0.5; fx += Math.sign(x - fx) * Math.min(3, Math.abs(x - fx))) CAPS.dent(c, fx);
        CAPS.dent(c, x);
        furrow = x;
      } else furrow = null;
    }
    if (prop && K.prop === "sparkler") {
      const tip = ptOn(pos, prop.P.tip[0], prop.P.tip[1]);
      puff(run, tip.x, tip.y, { n: 2, spread: 12, colour: Math.random() < 0.5 ? "#fff3b0" : "#ffd76a", ms: 300 });
    }
    if (o.at) o.at(pos);
  };
}

// A child crossing the cards (cardPass), with its prop and habits.
// → { el, done (resolves to the direction it left in), prop }
function kidPass(run, ctx, who, o = {}) {
  const S = sprites(), K = KIDS[who], look = lookOf(ctx);
  run.anSide = -(run.anSide || -1);
  let prop = null;
  const done = cardPass(run, { sprite: kidSprite(S, K, look), name: K.name, side: run.anSide, look, dress: (el) => { prop = dressKid(run, el, K, look); }, ...o.pass });
  const el = [...run.stage.querySelectorAll(`[data-sf-actor="${K.name}"]`)].pop();
  if (el) track(run, el, habits(run, ctx, K, prop, o));
  return { el, done, prop };
}

// A child that follows another `lag` ms behind it on exactly its path (the
// drop onto the first card, the legs, the jumps, the exit), card-tied or
// fixed like the leader. It hops out as soon as the pass is halted (scroll,
// resize, dialog). Resolves true when it walked the whole way.
function companion(run, lead, ctx, who, lag, o = {}) {
  const S = sprites(), K = KIDS[who], look = lookOf(ctx), sp = kidSprite(S, K, look), { w, h } = sp;
  const el = run.actor(sp, K.name);
  for (const k of ["sfTied", "sfFixed"]) if (k in lead.dataset) el.dataset[k] = "";
  const prop = dressKid(run, el, K, look), tick = habits(run, ctx, K, prop, o);
  const strips = [...el.querySelectorAll("img.st")], cycle = look.hurry ? 480 / LOOKS.HURRY : 480;
  let loops = [], mode = "";
  const pose = (m) => {
    if (m === mode) return;
    mode = m;
    loops.forEach((a) => a.cancel());
    loops = [];
    strips.forEach((img) => { if (m === "walk") loops.push(run.loop(img, w, cycle, 4)); else img.style.transform = `translateX(${-4 * w}px)`; });
  };
  const trail = [];
  return (async () => {
    let placed = null, dentAt = null, last = 0;
    try {
      for (;;) {
        if (run.dead) return false;
        const now = performance.now();
        if (lead.isConnected) { const q = actorAt(lead); if (q.x > -400) trail.push({ t: now, x: q.x, y: q.y, d: q.d }); }
        if (run.halted) {
          if (placed) await run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" }).finished.catch(() => {});
          return false;
        }
        const target = now - lag;
        while (trail.length > 1 && trail[1].t <= target) trail.shift();
        const s = trail.length && trail[0].t <= target ? trail[0] : null;
        if (s && s !== placed) {
          const jumping = placed && Math.abs(s.y - placed.y) > 0.8;
          pose(jumping || !placed ? "jump" : "walk");
          el.fl.style.transform = s.d < 0 ? "scaleX(-1)" : "";
          el.style.transition = placed ? "transform 90ms linear" : "none";
          el.style.transform = `translate(${Math.round(s.x - w / 2)}px,${Math.round(s.y - h + 2)}px)`;
          const pos = { x: s.x, y: s.y, top: s.y - h + 2, left: s.x - w / 2, w, h, d: s.d };
          if (!jumping) {
            const c = cardAt(pos);
            if (c && c.cap && (dentAt === null || Math.abs(s.x - dentAt) >= 14)) { dentAt = s.x; CAPS.dent(c, s.x - s.d * 3); }
          }
          if (now - last > 95) { last = now; tick(pos); }
          placed = s;
        }
        if (!lead.isConnected && (!trail.length || (trail.length === 1 && placed === trail[0]))) return true;
        if (!(await run.sleep(60))) return false;
      }
    } finally {
      loops.forEach((a) => a.cancel());
      el.remove();
    }
  })();
}

// The leader and its followers; the pass stays card-tied until the last
// follower is off the cards (so a scroll still sends them all away).
async function troupe(run, ctx, names, o = {}) {
  const lead = kidPass(run, ctx, names[0], o);
  if (!lead.el) return lead.done;
  const tied = "sfTied" in lead.el.dataset;
  const follow = names.slice(1).map((n, i) => companion(run, lead.el, ctx, n, 1100 * (i + 1), o));
  await lead.done;
  if (tied && !run.halted && !run.dead) run.tied = true;
  await Promise.all(follow);
  run.tied = false;
}

// ---- things on the cards (decorations)
// One thing per chosen card: spots = [{ el (the card), frac (along its top),
// frame }]. Remembers where each one is drawn (cx, top; x0, y0: the picture's
// top-left), so the story can find it after every redraw.
function spots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = `<div style="position:absolute;left:${left}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-(s.frame || 0) * sp.w}px)"></div>`;
      Object.assign(s, { cx: box.x + left + sp.w / 2, top: box.card.top, x0: box.x + left, y0: box.y + box.h - sp.h });
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-12px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, delay: box.i * 140, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Change one spot's frame in place (remembered for redraws); → its picture, or null.
function setFrame(d, s, frame) {
  s.frame = frame;
  const box = d && !d.dead && d.boxes.get(s.el), img = box && box.el.querySelector("img");
  if (!img) return null;
  img.style.transform = `translateX(${-frame * parseFloat(img.parentNode.style.width)}px)`;
  return box.el.firstChild;
}
const pop = (run, g) => g && run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.2,.8)", offset: 0.3 }, { transform: "translateY(-4px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 460, easing: "ease-out" });
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
const colourPuff = (run, d, x, y, n = 2) => CONFETTI.forEach((colour) => puff(run, x, y, { parent: d.g, n, spread: 30, colour, ms: 560 }));

// The sorcova being made (lead-up; on 31 Dec it lies finished): one more paper flower each sequence.
function making(run, p) {
  const S = sprites(), [lo, hi] = p.making;
  const d = run.anMake;
  if (!d || d.dead) {
    const c = upperCards(DECOR.forPass(run.owner), 120)[1];
    if (c) run.anMake = spots(run, "sorcova", [{ el: c.el, frac: 0.35, frame: lo }], { h: S.making.h, sink: 1, sprite: () => S.making });
    return;
  }
  const s = d.data.spots[0];
  if (s.frame >= hi) return;
  const g = setFrame(d, s, s.frame + 1);
  pop(run, g);
  const [x, y] = MAKE_FLOWERS[s.frame];
  if (g) colourPuff(run, d, s.x0 + (x + 1) * 2, s.y0 + (y + 1) * 2, 1);
}

// The first row of cards, left to right.
const firstRow = (ok) => ok.filter((c) => c.top <= ok[0].top + 40).sort((a, b) => a.left - b.left);
// Cards for n fountains: on the first row, the third card from each end (the
// child with the sparkler drops onto one of the three outer cards of its
// side and walks inwards, so it passes them).
function fountainCards(cards, n) {
  const ok = upperCards(cards, 100);
  if (!ok.length) return [];
  const row = firstRow(ok), out = [row[Math.min(2, row.length - 1)]], far = row[Math.max(0, row.length - 3)];
  if (n > 1 && !out.includes(far)) out.push(far);
  return out.slice(0, n);
}
// Cards for n rockets: lower down, where a burst has room above it (the
// higher ones first), spread across the width; never a fountain's card.
function padCards(cards, n, avoid = []) {
  const ok = upperCards(cards, 100).filter((c) => !avoid.includes(c.el));
  const roomy = ok.filter((c) => c.top >= Math.min(260, innerHeight * 0.34)), pool = (roomy.length >= n ? roomy : ok).slice(0, 2 * n).sort((a, b) => a.left - b.left);
  const out = [];
  for (let j = 0; j < n && pool.length; j++) { const c = pool[Math.floor(((j + 0.5) * pool.length) / n)]; if (!out.includes(c)) out.push(c); }
  return out;
}
// Rockets standing in bottles on cards (made once a window).
function padsFor(run, n) {
  if (run.anPads && !run.anPads.dead) return run.anPads;
  const S = sprites(), all = DECOR.forPass(run.owner), avoid = run.anCones && !run.anCones.dead ? run.anCones.data.spots.map((x) => x.el) : [];
  const cards = all.length >= 2 ? padCards(all, n, avoid) : [];
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, frac: 0.15 + Math.random() * 0.6, colour: i % 3, frame: i % 3 }));
  return (run.anPads = spots(run, "rockets", list, { h: S.pad.h, sink: 2, sprite: () => S.pad }));
}
// Fountains on the first row (made once a window; at dusk not set yet).
function conesFor(run, n, frame) {
  if (run.anCones && !run.anCones.dead) return run.anCones;
  const S = sprites(), all = DECOR.forPass(run.owner), cards = all.length >= 2 ? fountainCards(all, n) : [];
  if (!cards.length) return null;
  const list = cards.map((c) => ({ el: c.el, frac: 0.25 + Math.random() * 0.5, frame }));
  return (run.anCones = spots(run, "fountains", list, { h: S.fountain.h, sink: 1, sprite: () => S.fountain }));
}
// A lit fountain sprays golden sparks for ms, then it is spent.
async function spray(run, ctx, d, s, ms) {
  setFrame(d, s, SPENT);
  const wind = windDir(run, ctx) * 22, end = performance.now() + ms, wet = ctx.family === "rain" || ctx.family === "storm";
  const colours = ["#ffb000", "#ffd76a", "#ff8a00", "#ffffff"];
  while (performance.now() < end && !run.dead && !d.dead) {
    if (DECOR.state === "shown") for (let i = 0; i < (wet ? 1 : 3); i++) {
      const p = document.createElement("div"), x = s.cx, y = s.y0 + 3, up = 26 + Math.random() * (wet ? 14 : 40), dx = (Math.random() - 0.5) * 34 + wind, a = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
      p.className = "pt";
      p.style.cssText = `width:3px;height:3px;background:${colours[Math.floor(Math.random() * colours.length)]};${RIM}`;
      d.g.appendChild(p);
      run.fx(p, [{ transform: `${a} translate(0,0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.6}px,${-up}px)`, opacity: 1, offset: 0.5, easing: "ease-in" }, { transform: `${a} translate(${dx}px,${-up * 0.4 + 10}px)`, opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(90))) return false;
  }
  if (wet) puff(run, s.cx, s.y0 + 2, { parent: d.g, n: 5, spread: 14, colour: "#9aa3ad", ms: 800 });
  return true;
}
// Fill again what is used up (rockets: the empty bottles; fountains: the spent
// ones and any not set yet), one by one with a pop.
async function reload(run, d, full = (s) => s.colour, used = (s) => s.frame === EMPTY) {
  if (!d || d.dead) return;
  for (const s of d.data.spots) {
    if (!used(s)) continue;
    pop(run, setFrame(d, s, full(s)));
    if (!(await run.sleep(260))) return;
  }
}
// The alarm clock on the first card's top-right corner.
function clockFor(run, frame) {
  const S = sprites(), sp = S.clock;
  if (run.anClock && !run.anClock.dead) return run.anClock;
  const pads = [run.anPads, run.anCones].flatMap((d) => (d && !d.dead ? d.data.spots.map((s) => s.el) : []));
  const ok = upperCards(DECOR.forPass(run.owner), 100), c = ok.find((k) => !pads.includes(k.el) && k.top >= 150) || ok[0];
  if (!c) return null;
  return (run.anClock = run.decorate({
    id: "clock", zone: "top-right", w: sp.w, h: sp.h, inset: 8, sink: 2, data: { el: c.el, frame },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.style.overflow = "hidden"; box.el.style.transformOrigin = "50% 100%"; box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.frame * sp.w}px)">`; },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Midnight strikes: the clock rings three times.
async function strike(run, d) {
  for (let i = 0; i < 3; i++) {
    const box = d && !d.dead && [...d.boxes.values()][0];
    if (box) {
      run.fx(box.el, [0, -12, 10, -8, 6, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 520, easing: "ease-out" });
      puff(run, box.x + box.w / 2, box.y + 4, { parent: d.g, n: 4, spread: 24, colour: "#ffe27a", ms: 520 });
    }
    if (!(await run.sleep(650))) return false;
  }
  return true;
}

// Confetti and streamers on every card (New Year's Day and after), and the
// parts already swept away (box-local px ranges per card).
function confettiFor(run, density) {
  if (run.anConf && !run.anConf.dead) return run.anConf;
  return (run.anConf = run.decorate({
    id: "confetti", zone: "top", h: 12, inset: 4, sink: 2, data: { density, swept: new Map() },
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", base = box.h - 2 - (snow ? 4 : 0);
      const bits = confettiBits(box.w, density, Math.round(box.card.left) * 7919 + Math.round(box.card.width) * 104729);
      box.el.innerHTML = `<svg width="${box.w}" height="${box.h}" shape-rendering="crispEdges" style="filter:none">${bits.map((b) => `<rect x="${b.x}" y="${base + b.y}" width="${b.w}" height="${b.h}" fill="${b.c}"/>`).join("")}</svg>`;
      sweptOut(box);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: box.i * 60, fill: "backwards" }),
  }));
}
// Hide the pieces in the swept part of this box.
function sweptOut(box) {
  const r = box.data.swept && box.data.swept.get(box.card.el);
  if (!r) return;
  for (const el of box.el.querySelectorAll("rect")) if (+el.getAttribute("x") >= r[0] && +el.getAttribute("x") <= r[1]) el.style.display = "none";
}
// In the wind, now and then a few pieces blow off a card sideways (while `on.go`).
async function blow(run, d, dir, on) {
  while (on.go && !run.dead && d && !d.dead) {
    const boxes = [...d.boxes.values()], box = boxes[Math.floor(Math.random() * boxes.length)];
    if (box && DECOR.state === "shown") for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = box.x + Math.random() * box.w, y = box.y + box.h - 4;
      p.className = "pt";
      p.style.cssText = `width:${Math.random() < 0.4 ? 4 : 2}px;height:2px;background:${CONFETTI[Math.floor(Math.random() * CONFETTI.length)]}`;
      d.g.appendChild(p);
      const dx = dir * (50 + Math.random() * 60), lift = 6 + Math.random() * 14, a = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      run.fx(p, [{ transform: `${a} translate(0,0) rotate(0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.5}px,${-lift}px) rotate(${dir * 180}deg)`, opacity: 1, offset: 0.5 }, { transform: `${a} translate(${dx}px,${lift * 0.4}px) rotate(${dir * 360}deg)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 500, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(650 + Math.random() * 400))) return;
  }
}

// ---- fireworks (fixed to the screen)
const FLYER = { name: "rocket" }; // data-sf-actor of a rocket in the air
const SPARKS = [["#ff5a4a", "#ffb000"], ["#3d8bff", "#a8d4ff"], ["#2fc25b", "#ffb000"]];
const ACCENTS = ["#b55cff", "#ff5fb0", "#ffb000", "#ffffff"];
const RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)"; // the sprites' dark outline: sparks read on white cards and on a dark sky
const windDir = (run, ctx) => (windy(ctx) ? (run.anWind || (run.anWind = Math.random() < 0.5 ? -1 : 1)) : 0);
// A spark or glow element on the stage at viewport px (data-an = kind); removed when its animation ends.
function particle(run, css, kf, opts, kind = "spark") {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.an = kind;
  p.style.cssText = css;
  run.stage.appendChild(p);
  return run.fx(p, kf, { fill: "forwards", ...opts }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
}
// A burst: a ring of sparks opens slowly, droops and fades (peony, a double
// ring, or a golden willow that hangs longer). Small: a radius of ~60 px.
function burst(run, ctx, x, y, colour) {
  const [main, second] = SPARKS[colour], accent = ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
  const kind = ["peony", "ring2", "willow"][Math.floor(Math.random() * 3)], wind = windDir(run, ctx) * 34;
  const R = (kind === "willow" ? 54 : 62) * (0.85 + Math.random() * 0.3) * Math.min(1, 0.65 + innerWidth / 2000);
  const all = [particle(run, `width:56px;height:56px;border-radius:50%;background:radial-gradient(circle,${main}66 0%,${main}00 70%)`,
    [{ transform: `translate(${x - 28}px,${y - 28}px) scale(.5)`, opacity: 0.6 }, { transform: `translate(${x - 28}px,${y - 28}px) scale(1.3)`, opacity: 0 }], { duration: 900, easing: "ease-out" }, "flash")];
  const ring = (n, r, c, size, ms, droop) => {
    const turn = Math.random() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const a = turn + (i / n) * Math.PI * 2, k = r * (0.9 + Math.random() * 0.2), dx = Math.cos(a) * k, dy = Math.sin(a) * k;
      const at = (fx, fy, s) => `translate(${Math.round(x + fx - size / 2)}px,${Math.round(y + fy - size / 2)}px) scale(${s})`;
      const col = typeof c === "function" ? c(i) : c, t = ms + Math.random() * 300;
      all.push(particle(run, `width:${size}px;height:${size}px;background:${col};${RIM}`, [
        { transform: at(0, 0, 0.6), opacity: 1 },
        { transform: at(dx * 0.85, dy * 0.85, 1), opacity: 1, offset: 0.42 },
        { transform: at(dx + wind * 0.6, dy + droop * 0.5, 0.9), opacity: 0.85, offset: 0.7 },
        { transform: at(dx + wind, dy + droop, 0.5), opacity: 0 },
      ], { duration: t, easing: "cubic-bezier(.2,.75,.35,1)" }));
      all.push(particle(run, `width:2px;height:2px;background:${col}`, [ // its tail
        { transform: at(0, 0, 1), opacity: 0.9 },
        { transform: at(dx * 0.6, dy * 0.6, 1), opacity: 0.8, offset: 0.42 },
        { transform: at(dx * 0.75 + wind * 0.5, dy * 0.75 + droop * 0.6, 1), opacity: 0 },
      ], { duration: t * 0.8, easing: "cubic-bezier(.2,.75,.35,1)" }));
    }
  };
  if (kind === "willow") ring(22, R, (i) => (i % 2 ? "#ffb000" : "#ff8a00"), 4, 2700, 46);
  else if (kind === "ring2") { ring(20, R, main, 4, 2100, 20); ring(12, R * 0.5, accent, 4, 1900, 14); }
  else ring(24, R, (i) => (i % 3 ? main : second), 4, 2200, 22);
  return Promise.all(all);
}
// In fog: a soft coloured glow opens and fades instead of sparks.
function glowBurst(run, x, y, colour) {
  const [main, second] = SPARKS[colour];
  return Promise.all([[main, 150, 0, 0], [second, 90, 14, -10]].map(([c, size, ox, oy], i) =>
    particle(run, `width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle,${c}aa 0%,${c}44 35%,${c}00 70%)`,
      [{ transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2}px) scale(.4)`, opacity: 0 },
        { transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2}px) scale(1)`, opacity: 0.75, offset: 0.4 },
        { transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2 + 8}px) scale(1.15)`, opacity: 0 }],
      { duration: 2600, delay: i * 180, easing: "ease-out" }, "glow")));
}
// A rocket rises from x, y (its picture's top-left, viewport px) with a spark
// trail, drifting a little, and bursts; in rain every third one fizzles: it
// sputters, gives a sad grey puff and drops back. Resolves when it is over.
async function rocket(run, ctx, x, y, colour) {
  const S = sprites(), sp = S["rocket" + colour], el = run.actor(sp, FLYER.name);
  el.dataset.sfFixed = "";
  const n = (run.anFired = (run.anFired || 0) + 1), fate = rocketFate(ctx, n);
  const fizzle = fate === "fizzle", vh = innerHeight;
  el.dataset.fate = fate;
  const top = fizzle ? y - 34 - Math.random() * 26 : Math.max(86, Math.min(y - 130, vh * (0.14 + Math.random() * 0.2)));
  let drift = (Math.random() - 0.5) * 36 + windDir(run, ctx) * 26;
  if (Math.abs(drift) < 6) drift = drift < 0 ? -6 : 6;
  const at = (px, py, deg) => ({ transform: `translate(${Math.round(px)}px,${Math.round(py)}px) rotate(${deg}deg)` });
  const tilt = Math.round((Math.atan2(drift, Math.max(40, y - top)) * 180) / Math.PI);
  const ms = fizzle ? 1300 : Math.min(2000, 1100 + (y - top) * 1.4);
  const kf = fizzle
    ? [at(x, y, 0), at(x + drift * 0.3, y - (y - top) * 0.6, 8), at(x + drift * 0.4, top + 6, -12), at(x + drift * 0.5, top, 10)]
    : [at(x, y, 0), at(x + drift, top, tilt)];
  let flying = true;
  const flight = run.fx(el, kf, { duration: ms, easing: fizzle ? "linear" : "cubic-bezier(.3,.6,.45,1)", fill: "forwards" }).finished.then(() => !run.dead, () => false).then((ok) => { flying = false; return ok; });
  while (flying) {
    const q = actorAt(el);
    if (q.x > -400) particle(run, `width:3px;height:3px;background:${Math.random() < 0.5 ? "#ffd76a" : "#ffb347"}`,
      [{ transform: `translate(${Math.round(q.x - 1)}px,${Math.round(q.top + sp.h - 4)}px)`, opacity: fizzle ? 0.6 : 1 }, { transform: `translate(${Math.round(q.x - 1 + (Math.random() - 0.5) * 6)}px,${Math.round(q.top + sp.h + 8)}px) scale(.4)`, opacity: 0 }],
      { duration: 420 }, "trail");
    if (!(await run.sleep(fizzle ? 140 : 70))) break;
  }
  if (!(await flight)) { el.remove(); return false; }
  const cx = x + drift + sp.w / 2, cy = top + 4;
  if (fizzle) {
    puff(run, cx, cy, { n: 9, spread: 22, colour: "#9aa3ad", ms: 900 });
    puff(run, cx, cy, { n: 3, spread: 10, colour: "#ffb347", ms: 380 });
    await run.fx(el, [at(x + drift * 0.5, top, 10), at(x + drift * 0.5 + 6, top + 4, 70), { ...at(x + drift * 0.5 + 10, y + 10, 160), opacity: 0 }], { duration: 900, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
    el.remove();
    return !run.dead;
  }
  el.remove();
  return fate === "glow" ? glowBurst(run, cx, cy, colour) : burst(run, ctx, cx, cy, colour);
}
// Light the rocket in this bottle: a spark at the fuse, then it goes.
function light(run, ctx, d, s) {
  if (s.frame === EMPTY || DECOR.state !== "shown") return null;
  const colour = s.frame, x = s.x0 + 4, y = s.y0;
  setFrame(d, s, EMPTY);
  puff(run, s.cx, s.y0 + 17, { parent: d.g, n: 4, spread: 10, colour: "#ffd76a", ms: 360 });
  return rocket(run, ctx, x, y, colour);
}
// The rockets go up one by one, after a first pause (only while the cards are shown).
async function launches(run, ctx, d, flying, first) {
  if (!(await run.sleep(first))) return;
  for (const s of d ? d.data.spots.slice().sort(() => Math.random() - 0.5) : []) {
    if (s.frame === EMPTY) continue;
    if (!(await run.settle(4000))) return;
    const r = light(run, ctx, d, s);
    if (r) flying.push(r);
    if (!(await run.sleep(1700 + Math.random() * 900))) return;
  }
}

// ---- the scenes
async function plugusor(run, ctx, p) {
  if (p.making) making(run, p);
  await troupe(run, ctx, p.troupe, { grains: p.grains, furrow: p.troupe[0] === "plough" });
  await run.sleep(1200);
}
// Dusk on 31 Dec: rockets stand ready in bottles on the cards, the clock is
// nearly at twelve; the bell boy carries fountains along the first row and
// sets one down at each place he passes (the rest after him).
async function setup(run, ctx, p) {
  const cones = conesFor(run, p.fountains, UNSET);
  const d = padsFor(run, p.pads);
  clockFor(run, p.clock);
  if (!(await run.sleep(600))) return;
  const lead = kidPass(run, ctx, "carrier", {
    at: (pos) => {
      const s = spotAt(cones, pos, 16);
      if (!s || s.frame !== UNSET) return;
      pop(run, setFrame(cones, s, READY));
      puff(run, s.cx, s.y0 + 6, { parent: cones.g, n: 3, spread: 12, colour: "#fff3b0", ms: 400 });
    },
  });
  await lead.done;
  await reload(run, cones, () => READY, (s) => s.frame === UNSET);
  for (const s of d ? d.data.spots : []) { const g = d.boxes.get(s.el); if (g) run.fx(g.el.firstChild, [0, -6, 5, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }); }
  await run.sleep(1500);
}
// The night: the clock strikes twelve; the rockets go up one by one and burst;
// a child with a sparkler walks the first row and lights the fountains it
// passes; the rest are lit after it; then everything is set up again.
async function fireworks(run, ctx, p) {
  const cones = conesFor(run, p.fountains, READY), d = padsFor(run, p.pads), flying = [];
  if (p.clock != null) {
    const ck = clockFor(run, p.clock);
    if (!(await run.sleep(500))) return;
    if (ck && !(await strike(run, ck))) return;
  }
  await Promise.all([reload(run, d), reload(run, cones, () => READY, (s) => s.frame !== READY)]);
  if (!(await run.settle(1500))) return;
  const going = launches(run, ctx, d, flying, 1800);
  const lead = kidPass(run, ctx, "sparkler", {
    pass: p.scene === "late" ? { speed: 45, cycle: 640 } : {},
    at: (pos) => { const s = spotAt(cones, pos, 16); if (s && s.frame === READY) flying.push(spray(run, ctx, cones, s, 3200)); },
  });
  if (!d) {
    // No cards: rockets go up from the bottom edge of the screen.
    for (let i = 0; i < p.pads; i++) {
      if (!(await run.sleep(1500 + Math.random() * 800))) break;
      flying.push(rocket(run, ctx, innerWidth * (0.15 + Math.random() * 0.7), innerHeight + 4, i % 3));
    }
  }
  await lead.done;
  for (const s of cones ? cones.data.spots : []) if (s.frame === READY && (await run.settle(3000))) flying.push(spray(run, ctx, cones, s, 2600));
  await going;
  await Promise.all(flying);
  await run.sleep(800);
}
// New Year's Day: the girl walks the cards with the sorcova and taps each one;
// the tapped card gets a paper flower, a popper of confetti and a sparkle.
async function sorcova(run, ctx) {
  const S = sprites(), fl = run.anFlowers && !run.anFlowers.dead ? run.anFlowers
    : (run.anFlowers = spots(run, "flowers", [], { h: S.flower.h, sink: 1, sprite: () => S.flower }));
  let cur = null, since = 0, busy = false;
  const tapped = new Set();
  const lead = kidPass(run, ctx, "sorcova", {
    at: (pos) => {
      const c = cardAt(pos), now = performance.now();
      if (!c) { cur = null; return; }
      if (c !== cur) { cur = c; since = now; return; }
      if (busy || tapped.has(c.el) || now - since < 450) return;
      tapped.add(c.el);
      busy = true;
      tap(run, lead, c, fl).then(() => { busy = false; });
    },
  });
  await lead.done;
  await run.sleep(1500);
}
async function tap(run, lead, c, fl) {
  const prop = lead.prop;
  if (prop) run.fx(prop.el, [{ transform: "rotate(0)" }, { transform: "rotate(108deg)", offset: 0.45 }, { transform: "rotate(96deg)", offset: 0.6 }, { transform: "rotate(0)" }], { duration: 760, easing: "ease-in-out" });
  if (!(await run.sleep(340)) || !lead.el.isConnected || run.halted) return;
  const pos = actorAt(lead.el), x = pos.x + pos.d * 24, y = c.top;
  if (!fl.data.spots.some((s) => s.el === c.el)) {
    const S = sprites(), inner = Math.max(1, c.width - 12 - S.flower.w);
    fl.data.spots.push({ el: c.el, frac: Math.min(1, Math.max(0, (x - c.left - 6 - S.flower.w / 2) / inner)), frame: Math.floor(Math.random() * 4) });
    DECOR.redraw(fl);
    const box = fl.boxes.get(c.el);
    if (box) run.fx(box.el.firstChild, [{ transform: "translateY(-8px) scale(.3)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.3,1.6,.6,1)" });
  }
  colourPuff(run, fl, x, y - 6, 2);
  puff(run, x, y - 14, { parent: fl.g, n: 5, spread: 20, colour: "#fff3b0", ms: 520 });
}
// The days after: a child sweeps the confetti off the cards it walks; the hat,
// the glass and the spent rocket stick are still lying on a card.
async function sweep(run, ctx, conf) {
  if (!run.anLeft || run.anLeft.dead) {
    const S = sprites(), c = upperCards(DECOR.forPass(run.owner), 140)[0];
    if (c) run.anLeft = spots(run, "leftovers", [{ el: c.el, frac: 0.6, frame: run.anPlan.leftovers }], { h: S.leftovers.h, sink: 1, sprite: () => S.leftovers });
  }
  let swish = 0;
  const lead = kidPass(run, ctx, "sweeper", {
    pass: { speed: 52 },
    at: (pos) => {
      const c = cardAt(pos), box = c && conf && !conf.dead && conf.boxes.get(c.el);
      if (!box) return;
      const lx = pos.x - box.x, r = conf.data.swept.get(c.el) || [lx, lx];
      r[0] = Math.min(r[0], lx - 6 + Math.min(0, pos.d * 16));
      r[1] = Math.max(r[1], lx + 6 + Math.max(0, pos.d * 16));
      conf.data.swept.set(c.el, r);
      sweptOut(box);
      const now = performance.now();
      if (now > swish && lead.prop) {
        swish = now + 520;
        run.fx(lead.prop.el, [0, -16, 14, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 500, easing: "ease-in-out" });
        puff(run, pos.x + pos.d * 18, c.top - 3, { parent: conf.g, n: 3, spread: 18, colour: CONFETTI[Math.floor(Math.random() * CONFETTI.length)], ms: 480 });
      }
    },
  });
  await lead.done;
  await run.sleep(1500);
}

// ---- one sequence
async function anulNou(run, ctx) {
  const p = plan(ctx);
  run.anPlan = p;
  if (!(await run.settle(1500))) return;
  const conf = p.confetti ? confettiFor(run, p.confetti) : null;
  const wind = { go: windy(ctx) && !!conf };
  if (wind.go) blow(run, conf, windDir(run, ctx), wind);
  try {
    if (p.scene === "rehearse" || p.scene === "plough" || p.scene === "plugusor") await plugusor(run, ctx, p);
    else if (p.scene === "setup") await setup(run, ctx, p);
    else if (p.scene === "fireworks" || p.scene === "late") await fireworks(run, ctx, p);
    else if (p.scene === "sorcova") await sorcova(run, ctx);
    else await sweep(run, ctx, conf);
  } finally {
    wind.go = false;
  }
}

defineSeason({
  id: "anul-nou",
  name: "Anul Nou",
  date: DATE.fixed(12, 31, 1, 1),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: anulNou,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" },
    caps: true,
    actor: { name: "the child with the sparkler", select: '[data-sf-actor="sparkler"]' },
    flyby: { name: "a rocket", select: '[data-sf-actor="rocket"]' },
    decor: { name: "the rockets in bottles", id: "rockets", min: 2 },
  },
  internals: {
    ART, AN_PAL, BOY_TOP, GIRL_TOP, PLOUGH, SORCOVA, MAKING, MAKE_FLOWERS, PAD, EMPTY, FOUNTAIN, UNSET, READY, SPENT, CLOCK, ALMOST, MIDNIGHT, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
    boy, girl, ploughKid, plan, rocketFate, windy, confettiBits, upperCards, fountainCards, padCards, KIDS, PROPS, sprites,
  },
});
} // end of season anul-nou

// ==== season boboteaza (src/seasons/boboteaza.js) ====
{ // a block: names declared in this season stay local to it
// boboteaza: Boboteaza and Sf. Ion, 4–9 Jan (lead-up 4–5: the frost comes, icicles grow under the cards, a villager knocks on the ice and the horses are groomed and get ribbons; the day 6 Jan: three swimmers race over the cards, dive into the icy river and climb out in blankets, riders race their horses; 7 Jan, Sf. Ion: Ion gets a bucket of water for his name day and both laugh, the horses trot; afterglow 8–9: basil tied with red thread on the cards, the icicles drip, a swimmer in a blanket sips something hot)
//
// The Romanian Epiphany as a folk feast: "gerul Bobotezei" (the hardest frost
// of the year), the cold-water dive that young men make in many towns, the
// horse blessing and race (Încuratul cailor), the name day of every Ion and
// Ioana on 7 January (a playful splash of water for them), basil (busuioc)
// kept tied with red thread. Only the people of the custom are drawn:
// swimmers, riders and horses, villagers. Never clergy, saints, the rite or a
// cross: the swimmers race for a small wooden float, and the point is who
// gets back first.
//
// Card-tied things: the characters on the card tops (a small cast of several
// actors at once, see `cast`, card-tied like cardPass) and the decorations
// (icicles and frost, the grooming, the basil, the swimmer with the mug).
// Fixed to the screen: the river along the bottom of the viewport on the day
// (it carries no data-sf-* tag: it is scenery for the dive, removed with it).
// Weather: freezing (thicker ice, breath puffs, more shivering, the splash
// freezes into ice crystals, an icy river), snow (caps, footprints, snow on the
// hats), a mild winter (no ice; the swimmers come out relieved and sunbathe
// in the afterglow), rain (umbrella for the villagers; the swimmers do not
// mind), night and dusk (lanterns), fog (the horses come out of it as
// silhouettes first).

// ---- art
const BB_PAL = {
  ...PAL,
  f: "#2b2422", t: "#e8d9bb", c: "#efe0b9", m: "#b5403a", h: "#a35a2a", j: "#3a2416", x: "#dfe2e6", X: "#9ea6b0",
  i: "#eef9ff", z: "#a9daf6", q: "#5d9fd0", Q: "#3d78ad", p: "#2c6b35", S: "#5b636e", T: "#c48a4c", L: "#d9c4ef",
}; // f căciulă (black lamb), t sheepskin, c/m blanket, h chestnut, j mane, x/X grey horse, i/z/q/Q ice and water, p basil stem, S fog silhouette, T wood
const BLK = (w) => ".".repeat(w);
// Set single pixels: list of [x, y, ch] (outside the grid ignored).
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Replace characters (all rows, or only some): pairs [from, to].
const recolour = (rows, pairs, only) => rows.map((r, i) => (only && !only.includes(i) ? r : pairs.reduce((s, [a, b]) => s.split(a).join(b), r)));
const padR = (rows, n) => rows.map((r) => r + BLK(n));
// An overlay on the outlined grid (1 px border): keep only the pixels of
// `ch` in the topmost row that has one, as snow `n` (snow on a hat).
function snowOn(frames, chars) {
  return frames.map((f) => {
    const w = f[0].length, top = f.findIndex((r) => [...r].some((c) => chars.includes(c)));
    const rows = f.map((r, y) => (y === top || y === top + 1 ? [...r].map((c, x) => (chars.includes(c) && (y === top || (f[y - 1][x] === "." || x === 0)) ? "n" : ".")).join("") : BLK(w)));
    return [BLK(w + 2), ...rows.map((r) => "." + r + "."), BLK(w + 2)];
  });
}

// The villager, 16 × 18: tall black căciulă, big moustache, sheepskin
// cojoc over a white shirt, red sash, white wool trousers, opinci. Facing
// right; the front hand at column 12, the back hand at column 1.
const V_TOP = [
  ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....", "....ssssskss....",
  "....sskkkkk.....", ".....sssss......", "...ttwwwwtt.....", "..tttwwwwttt....", ".stttwwwwttts...", "..rrrrrrrrrr....",
  "..tttttttttt....",
];
const V_LEGS = {
  a: ["..www....www....", ".www......www...", ".aaa......aaaa.."],
  p: [".....www........", ".....www........", ".....www........", ".....aaaa......."],
  b: ["...www..www.....", "..www....www....", "..aaa....aaaa..."],
  tuck: ["..www...www.....", "..aaa...aaa.....", BLK(16)],
  splay: ["www.......www...", "ww.........ww...", "aa.........aaa.."],
  stand: ["....www.www.....", "....www.www.....", "....aaa.aaaa...."],
};
const V_JUMP = { 8: "s..ttwwwwtt..s..", 9: ".stttwwwwttts...", 10: "..tttwwwwttt...." };
const V_SLIP = { 9: "stttwwwwwttts...", 10: "s.tttwwwwttt.s.." };
const V_LAUGH = { 5: "....ssssskks....", 6: "....sskkkkks....", 7: ".....srrrs......", 9: "s.tttwwwwttt.s..", 10: ".stttwwwwttts..." };
const V_THROW = { 8: "...ttwwwwttsss..", 9: "..tttwwwwttt..s.", 10: ".stttwwwwttt...." };
const V_BRUSH_UP = { 7: ".....sssss..s...", 8: "...ttwwwwttts...", 9: "..tttwwwwttt....", 10: ".stttwwwwttt...." };
const V_BRUSH_DN = { 9: "..tttwwwwtttt...", 10: ".stttwwwwttt.s..", 11: "..rrrrrrrrrr.s.." };
const V_CROUCH = [
  BLK(16), BLK(16), BLK(16), ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....",
  "....ssssskss....", "....sskkkkk.....", "...ttwwwwtt.....", "..tttwwwwtttt...", "..rrrrrrrrrrt...", ".tttttttttt..s..",
  ".www..wwww...s..", ".www...www..ss..", "aaaa...aaaa.....",
];
// 0–3 walk (1 and 3 ride 1 px higher), 4 jump, 5 slip, 6 crouch (knocking on the ice), 7 laugh, 8 throw, 9 stand, 10 brush up, 11 brush down
const villagerFrames = (top) => [
  [BLK(16), ...top, ...V_LEGS.a], [...top, ...V_LEGS.p], [BLK(16), ...fr(top, { 10: "..tttwwwwttts..." }), ...V_LEGS.b], [...top, ...V_LEGS.p],
  [BLK(16), ...fr(top, V_JUMP), ...V_LEGS.tuck], [BLK(16), ...fr(top, V_SLIP), ...V_LEGS.splay],
  null, [BLK(16), ...fr(top, V_LAUGH), ...V_LEGS.stand], [BLK(16), ...fr(top, V_THROW), ...V_LEGS.stand], [BLK(16), ...top, ...V_LEGS.stand],
  [BLK(16), ...fr(top, V_BRUSH_UP), ...V_LEGS.stand], [BLK(16), ...fr(top, V_BRUSH_DN), ...V_LEGS.stand],
];
const VILLAGER = villagerFrames(V_TOP).map((f) => f || V_CROUCH).map((f, i) => (i === 10 ? dots(f, [[13, 6, "b"], [13, 7, "a"], [14, 7, "a"]]) : i === 11 ? dots(f, [[14, 11, "b"], [14, 12, "a"], [15, 12, "a"]]) : f));
const VF = { walk: 4, jump: 4, slip: 5, crouch: 6, laugh: 7, throw: 8, stand: 9, brushUp: 10, brushDn: 11 };
// Ion on his name day: a sprig of basil in his căciulă.
const ION = VILLAGER.map((f) => { const top = f.findIndex((r) => r.includes("f")); return dots(f, [[9, top, "e"], [10, top - 1 < 0 ? 0 : top - 1, "e"], [9, top + 1, "p"]]); });
// The neighbour with the bucket: a red headscarf (basma) and a long skirt.
const W_TOP = recolour(fr(V_TOP, { 0: "................", 1: ".....rrrr.......", 2: "....rrrrrr......", 3: "...rrrrrrrr.....", 6: "....ssssss......", 7: ".....sssss......" }), [["t", "u"]], [8, 9, 10, 12]);
const W_SKIRT = {
  a: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", ".aaa......aaa..."], p: ["..rrrrrrrrr.....", "..rrrrrrrrr.....", "..rrrrrrrrrr....", ".....aaaa......."],
  b: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "..aaa....aaa...."], stand: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "....aaa.aaa....."],
};
const W_SKIRT_ROWS = (rows) => fr(rows, { 11: "..yyyyyyyyyy....", 12: "..rrrrrrrrrr...." });
const NEIGHBOUR = [
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.a], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.b], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_JUMP)), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_SLIP)), ...W_SKIRT.a],
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 7: ".....srrs.......", 9: "s.uuuwwwwuuu.s..", 10: ".suuuwwwwuuus..." })), ...W_SKIRT.stand],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 8: "...uuwwwwuusss..", 9: "..uuuwwwwuuu..s.", 10: ".suuuwwwwuuu...." })), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand],
].map((f) => recolour(f, [["t", "u"]]));
// The bucket she carries (6 × 6) and the same tipped forward to pour.
const BUCKET = ["..kk..", ".k..k.", "uuuuuu", "uvvvvu", "uvvvvu", ".uuuu."];
const BUCKET_TIP = ["...uu.", "..uvvu", ".uvvvu", "uvvvu.", "uvvu.k", ".uu.k."];
// A small lantern (5 × 7) on a short handle.
const LANTERN = ["..k..", ".kkk.", ".kyk.", "kyyyk", "kyyyk", ".kyk.", ".kkk."];

// The swimmers, 12 × 17: a knitted hat with a pom-pom (it comes off before the
// dive), an old-fashioned striped swimsuit (A = their colour), bare arms and
// feet. Three colourways.
const SW_HAT = ["....nn......", "...AAAA.....", "..AAAAAA....", "..nnnnnn...."];
const SW_HAIR = [BLK(12), BLK(12), "..aaaaa.....", "..aaaaaa...."];
const SW_BODY = [
  "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....", "..AAAAAA....", ".snnnnnns...", ".sAAAAAAs...", ".snnnnnns...", "..AAAAAA....", "..nnnnnn....",
];
const SW_LEGS = {
  a: [".ss....ss...", "ss......ss.."], p: ["....ss......", "....ss......", "....sss....."], b: ["..ss..ss....", ".ss....ss..."],
  stand: ["...ss.ss....", "...ss.ss...."], tuck: ["..ss..ss....", BLK(12)],
};
// Body overrides by row of the whole frame (head 4 rows + body 10 rows).
const SW_JUMP = { 6: "s.ssssss.s..", 7: "s..ssrs..s..", 8: ".sAAAAAAs...", 9: "..nnnnnn....", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_SLIP = { 9: "ssnnnnnnss..", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_HAPPY = { 7: "...srrrs....", 9: "snnnnnnnns..", 10: "s.AAAAAA.s..", 11: "..nnnnnn...." };
const SW_DIVE = [
  BLK(12), "...ss.......", "...ss.......", "..aaaaa.....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....",
  "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "...ss.ss....", "...ss.ss....",
];
// 0–3 run, 4 jump, 5 slip, 6 dive (arms over the head), 7 happy (arms out), 8 stand
function swimmerFrames(head) {
  const top = [...head, ...SW_BODY];
  return [
    [BLK(12), ...top, ...SW_LEGS.a], [...top, ...SW_LEGS.p], [BLK(12), ...fr(top, { 13: ".nnnnnnns..." }), ...SW_LEGS.b], [...top, ...SW_LEGS.p],
    [BLK(12), ...fr(top, SW_JUMP), ...SW_LEGS.tuck], [BLK(12), ...fr(top, SW_SLIP), ...SW_LEGS.a],
    SW_DIVE, [BLK(12), ...fr(top, SW_HAPPY), ...SW_LEGS.stand], [BLK(12), ...top, ...SW_LEGS.stand],
  ];
}
const SWF = { walk: 4, jump: 4, slip: 5, dive: 6, happy: 7, stand: 8 };
const SUITS = ["r", "u", "e"]; // red, blue, green stripes
const suit = (frames, k) => frames.map((f) => recolour(f, [["A", k]]));
const SWIMMER_HAT = swimmerFrames(SW_HAT), SWIMMER = swimmerFrames(SW_HAIR);
// Swimming, 16 × 9: head and shoulders above the water, the arms stroking
// (the river is drawn over the lower rows). Frame 2: the winner, the float held up.
const SWIM = [
  [BLK(16), ".........aaaa...", "........aaaaaa..", "..ss....sssskss.", "...ss...ssssss..", "....sAAAAAAsrs..", "....AnnnnnnAA...", "....nAAAAAAnn...", "....AnnnnnnAA..."],
  [BLK(16), ".........aaaa...", "........aaaaaass", "........sssskss.", "........ssssss..", "....AAAAAAAAss..", "....nnnnnnnnn...", "....AAAAAAAAA...", "....nnnnnnnnn..."],
  ["............TT..", ".........aaaTTs.", "........aaaaa.s.", "........ssssks.s", "........ssssss.s", "....AAAAAAAAss..", "....nnnnnnnnn...", "....AAAAAAAAA...", "....nnnnnnnnn..."],
];
// Out of the water, 12 × 17: wrapped in a checked blanket, wet hair, bare
// feet; frames 0–1 shiver (teeth chattering), 2 still.
const BL_BODY = [".mmmmmmmm...", "mmcmmcmmmm..", "mmmmmmmmmm..", "mcmmcmmcmm..", "mmmmmmmmmm..", "mmcmmcmmcm..", ".mmmmmmmm...", "..ss..ss....", ".sss..sss..."];
const BL_HEAD = [BLK(12), BLK(12), "...aaaaa....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssss....."];
const BLANKET = [
  [...BL_HEAD, ...BL_BODY],
  [...fr(BL_HEAD, { 7: "...srrs....." }), ...BL_BODY.slice(0, 7).map((r) => "." + r.slice(0, 11)), ...BL_BODY.slice(7)],
  [...BL_HEAD, ...BL_BODY],
];
// The float they race for: a small wooden block, 6 × 3.
const FLOAT = [".TTTT.", "TllllT", ".aaaa."];

// Horse and rider, 24 × 21, facing right; the horse trots (0–3), leaps (4),
// skids (5). Ribbons (R) in the mane on the feast days.
const HR_TOP = [
  "..........ffff..........", ".........ffffff.........", ".........ffffff.........", "..........ssssss........", "..........ssssks....j.j.",
  "..........skkkk....jjhj.", ".........ttwwtt...jjhhhh", "........tttwwttss.Rhhhkh", "........tttwwtt..jjhhhhh", "........rrrrrrr.jRhhhhhh",
  "........ttttttt.jhhh..hn", ".jj....hhhhaahhhhhh.....", "jjj..hhhhhhaahhhhhh.....", "jj..hhhhhhhaahhhhh......", "j...hhhhhhhhhhhhhh......",
  "j...hhhhhhhhhhhhhh......", "....hhhhhhhhhhhhhh......",
];
const HR_LEGS = [
  [".....hh..hh...hh..hh....", "....hh....hh..hh...hh...", "....jj....jj..jj...jj..."],
  [".....hh.hh.....hhhh.....", "......hhh.......hh......", "......jj........jj......"],
  [".....hh..hh...hh..hh....", "......hh.hh....hh.hh....", "......jj.jj....jj.jj...."],
  [".....hhhh.....hh.hh.....", "......hh.......hhh......", "......jj........jj......"],
  ["...hhh..........hhhh....", "..jj...............jj...", "........................"],
  ["..hh..............hh....", ".hh................hh...", "jj..................jj.."],
];
const HORSE = HR_LEGS.map((l) => [...HR_TOP, ...l]);
const greyHorse = (frames) => frames.map((f) => recolour(f, [["h", "x"], ["j", "X"]]).map((r, y) => (y >= 11 && y <= 15 ? [...r].map((c, x) => (c === "x" && (x * 7 + y * 3) % 11 === 0 ? "X" : c)).join("") : r)));
const ribbons = (frames, on) => frames.map((f) => recolour(f, [["R", on ? "r" : "j"]]));
const silhouette = (frames) => frames.map((f) => f.map((r) => r.replace(/[^.]/g, "S")));
// The horse alone (no rider, no saddle), 24 × 21, standing for the grooming:
// frames: ribbons 0, 1, 2, 3 (red, yellow, red on the mane), each with the tail still / swishing.
const H_ALONE = fr(HR_TOP, {
  0: BLK(24), 1: BLK(24), 2: BLK(24), 3: BLK(24), 4: "....................j.j.", 5: "...................jjhj.", 6: "..................jjhhhh",
  7: ".................jjhhhkh", 8: ".................jjhhhhh", 9: "................jjhhhhhh", 10: "...............jjhhh..hn", 11: ".jj....hhhhhhhhhhhh.....",
  12: "jjj..hhhhhhhhhhhhhh.....", 13: "jj..hhhhhhhhhhhhhh......",
});
const H_STAND = [".....hh..hh....hh.hh....", ".....hh..hh....hh.hh....", ".....jj..jj....jj.jj...."];
// The ribbons, one after the other: red at the top of the mane, yellow lower down, red on the forelock.
const RIBBON_AT = [[[16, 7, "r"], [17, 7, "r"], [16, 8, "r"]], [[15, 9, "y"], [16, 9, "y"], [14, 10, "y"]], [[21, 4, "r"], [21, 3, "r"], [22, 3, "r"]]];
const GROOM_HORSE = [0, 1, 2, 3].flatMap((n) => {
  const base = dots([...H_ALONE, ...H_STAND], RIBBON_AT.slice(0, n).flat());
  const swish = fr(base, { 11: "..j....hhhhhhhhhhhh.....", 12: ".jjj.hhhhhhhhhhhhhh.....", 13: "..jj.hhhhhhhhhhhhh......", 14: "...jhhhhhhhhhhhhhh......", 15: "...jhhhhhhhhhhhhhh......" });
  return [base, swish];
});
// Snow on the groomed horse's back (on the outlined 26 × 23 grid).
const SNOW_BACK = [dots(Array(23).fill(BLK(26)), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((x) => [x, 12, "n"]).concat([[10, 11, "n"], [11, 11, "n"], [14, 11, "n"], [17, 11, "n"]]))];

// Ice and frost (no outline): icicles of three lengths, a frost crystal.
const ICICLES = [["izq", "izq", ".z."], ["izq", "izq", "izq", ".z.", ".q."], ["iizqq", ".izq.", ".izq.", ".izq.", ".izq.", "..z..", "..z..", "..q.."]];
const FROST = ["..i..", ".izi.", "izqzi", ".izi.", "..i.."];
// A strip tile per frost level: one crystal and a gap that narrows as the frost thickens (scale 1).
const frostTile = (w) => FROST.map((r) => r + BLK(w - 5));
// The river along the bottom of the screen (no outline), a 16 × 10 tile; the icy one has floes.
const WAVES = [
  "....ii..........", "..izzzi.....ii..", "izqqqqzi..izzzi.", "qqqqqqqqzzqqqqqz", "qqQqqqqqqqqqQqqq", "QqqqqQqqqqqqqqqQ",
  "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ",
];
const WAVES_ICE = fr(WAVES, { 1: "..izzzi.nnnn....", 2: "izqqqqzinnnnnni.", 3: "qqqqqqqqzzqqqqqz", 5: "QqnnnQqqqqqqqqqQ", 6: "QQQQQQQQQQnnQQQQ" });
// Basil (busuioc) tied with red thread, 9 × 12.
const BASIL = [
  "..L...L..", "..e.L.e..", ".ee.e.ee.", "..pe.ep..", ".eepeeee.", "ee.ppp.ee", "...ppp...", "...rrr...", "...rpr.r.", "...ppp.r.", "..p.p.p..", "..p.p.p..",
];
// The swimmer sitting on a card in the blanket with a hot mug, 14 × 15
// (rows 13–14 hang over the front of the card): 0 holding, 1 sipping.
const SIT_BASE = [
  BLK(14), "...aaaaa......", "..aaaaaa......", "..ssssss......", "..sssskss.....", "..ssssss......", "...ssss.......", ".mmmmmmmm.....",
  "mmcmmcmmsuu...", "mmmmmmmmsuuu..", "mcmmcmmmmuu...", "mmmmmmmmmmmmm.", ".mmcmmcmmmmmm.", "..........ss..", ".........sss..",
];
const SIT = [SIT_BASE, fr(SIT_BASE, { 5: "..ssssssuu....", 6: "...sssssuuu...", 7: ".mmmmmmmsuu...", 8: "mmcmmcmmm.....", 9: "mmmmmmmmm.....", 10: "mcmmcmmmm....." })];
// A mild winter: sunbathing on a towel with sunglasses, 22 × 6 (A: the suit).
const SUNBATHE = [[
  "..aaa.................", ".asssss...............", ".skkgss.AAnnAAnnssss..", ".sssss.snnAAnnAAsssss.", "rrrrrrrrrrrrrrrrrrrrrr", "nrnrnrnrnrnrnrnrnrnrnr",
]];

const ART = {
  villager: { frames: VILLAGER, pal: BB_PAL }, villagerSnow: { frames: snowOn(VILLAGER, "f"), ring: false, pal: BB_PAL },
  ion: { frames: ION, pal: BB_PAL }, ionSnow: { frames: snowOn(ION, "f"), ring: false, pal: BB_PAL },
  neighbour: { frames: NEIGHBOUR, pal: BB_PAL }, neighbourSnow: { frames: snowOn(NEIGHBOUR, "r"), ring: false, pal: BB_PAL },
  bucket: { frames: [BUCKET], pal: BB_PAL }, bucketTip: { frames: [BUCKET_TIP], pal: BB_PAL }, lantern: { frames: [LANTERN], pal: BB_PAL },
  ...Object.fromEntries(SUITS.flatMap((k, i) => [
    [`swimHat${i}`, { frames: suit(SWIMMER_HAT, k), pal: BB_PAL }], [`swimBare${i}`, { frames: suit(SWIMMER, k), pal: BB_PAL }],
    [`swim${i}`, { frames: suit(SWIM, k), pal: BB_PAL }], [`hat${i}`, { frames: [suit([SW_HAT], k)[0]], pal: BB_PAL }],
  ])),
  blanket: { frames: BLANKET, pal: BB_PAL }, float: { frames: [FLOAT], pal: BB_PAL },
  horse: { frames: ribbons(HORSE, true), pal: BB_PAL }, horseGrey: { frames: greyHorse(ribbons(HORSE, true)), pal: BB_PAL },
  horseFog: { frames: silhouette(HORSE), pal: BB_PAL }, horseSnow: { frames: snowOn(HORSE, "f"), ring: false, pal: BB_PAL },
  groomHorse: { frames: GROOM_HORSE, pal: BB_PAL }, groomSnow: { frames: SNOW_BACK, ring: false, pal: BB_PAL },
  icicle0: { frames: [ICICLES[0]], ring: false, pal: BB_PAL }, icicle1: { frames: [ICICLES[1]], ring: false, pal: BB_PAL }, icicle2: { frames: [ICICLES[2]], ring: false, pal: BB_PAL },
  ...Object.fromEntries([40, 28, 20, 14].map((w, i) => [`frost${i}`, { frames: [frostTile(w)], ring: false, scale: 1, pal: BB_PAL }])),
  waves: { frames: [WAVES], ring: false, pal: BB_PAL }, wavesIce: { frames: [WAVES_ICE], ring: false, pal: BB_PAL },
  basil: { frames: [BASIL], pal: BB_PAL }, sit: { frames: SIT, pal: BB_PAL },
  sunbathe: { frames: SUNBATHE.map((f) => recolour(f, [["A", "r"]])), pal: BB_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure: the unit tests check them)
// How cold the story is: 2 freezing (thick ice, shivering, frozen splashes),
// 1 cold (ice, blankets), 0 cool (no ice), -1 a mild winter (relieved
// swimmers who sunbathe afterwards).
const chill = (ctx) => ({ freezing: 2, cold: 1, cool: 0 })[ctx.band] ?? -1;
// Which scene a sequence plays (pass counts from 1; the scenes take turns).
const SCENES = { lead: ["check", "groom"], day0: ["dive", "race"], day1: ["splash", "trot"], after: ["tea", "stroll"] };
function sceneFor(ctx, pass) {
  const key = ctx.part === "day" ? (ctx.dayIndex >= 1 ? "day1" : "day0") : ctx.part === "after" ? "after" : "lead";
  return SCENES[key][(pass - 1) % 2];
}
// How much ice (0 = none … 4): it grows over the lead-up, holds on the day,
// shrinks in the afterglow; thicker when freezing; none in a mild winter.
function iceLevel(ctx) {
  const c = chill(ctx);
  if (c <= 0) return 0;
  const f = c === 2 ? 1 : 0;
  if (ctx.part === "lead") return Math.min(4, 1 + Math.min(1, ctx.dayIndex) + f);
  if (ctx.part === "after") return f ? 3 : ctx.daysFromDay <= 1 ? 2 : 1;
  return 2 + f;
}
// Ribbons in the groomed horse's mane at the start: none two days before, one on the eve.
const ribbonsAt = (ctx) => (ctx.daysToDay <= 1 ? 1 : 0);
// How many basil sprigs on the cards in the afterglow.
const basilCount = (ctx) => (ctx.daysFromDay <= 1 ? 2 : 4);
// Icicles along a card's bottom edge of width W at a level: [{ x, k (0–2: length) }], the same for the same card.
function icicleRow(W, seed, level) {
  if (level <= 0) return [];
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const gap = [0, 34, 24, 17, 12][Math.min(4, level)], out = [];
  for (let x = 6 + rnd() * gap; x < W - 10; x += gap * (0.6 + rnd() * 0.8)) {
    const r = rnd(), k = level >= 3 ? (r < 0.4 ? 2 : r < 0.8 ? 1 : 0) : level === 2 ? (r < 0.15 ? 2 : r < 0.6 ? 1 : 0) : r < 0.3 ? 1 : 0;
    out.push({ x: Math.round(x), k });
  }
  return out;
}
// The card the swimmers climb out onto: a low card in view (not under the
// river), preferably one over the float, else the nearest of the lowest two.
function climbCard(cards, x, vh) {
  const ok = cards.filter((c) => c.r - c.l >= 90 && c.top < vh - 70).sort((a, b) => b.top - a.top);
  if (!ok.length) return null;
  const low = ok.filter((c) => c.top >= ok[0].top - 140);
  const over = low.find((c) => x >= c.l + 20 && x <= c.r - 20);
  if (over) return over;
  const near = (c) => Math.min(Math.abs(x - c.l), Math.abs(x - c.r));
  return ok.slice(0, 2).sort((a, b) => near(a) - near(b))[0];
}
// A card for a scene on its top: wide enough, upper screen, not avoided, not
// the weather card itself nor a card right under it (its text stays
// readable: the scene stands up to `tall` px over the card); one of the top four.
function pickCard(cards, need, avoid = [], own = null, rnd = Math.random, tall = 50) {
  let o = own && cards.find((c) => c.el === own);
  if (own && !o && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); o = { top: b.top, height: b.height, l: b.left, r: b.right }; } // over the perch line: measured once here
  const under = (c) => o && c.top >= o.top && c.top - (o.top + (o.height || 0)) < tall && c.l < o.r && c.r > o.l;
  const fit = (c) => c.width >= need && !avoid.includes(c.el) && c.top < innerHeight * 0.75;
  const ok = cards.filter((c) => fit(c) && c.el !== own && !under(c)).sort((a, b) => a.top - b.top || a.left - b.left);
  const any = ok.length ? ok : cards.filter((c) => fit(c) && c.el !== own);
  return any.length ? any[Math.floor(rnd() * Math.min(4, any.length))] : null;
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;

// ---- the cast: several characters on the card tops at once
// cardPass (core/70-toolkit.js) runs one character; the dive and the race
// need several together, so this is a small local version with the same
// rules: card-tied (data-sf-tied), a scroll / resize / dialog (run.halt)
// ends it at once with a hop-out of everyone, footprints in the snow caps,
// a puff on landing; without two cards the actors are fixed to the screen
// (data-sf-fixed). The same as Ignat's (seasons/ignat.js) plus swap(): PROMOTE.
const PAD = 26;
// The actor names (data-sf-actor) the tests and the self-test look for.
const ACT = { swimmer: { name: "swimmer" }, rider: { name: "rider" }, villager: { name: "villager" }, ion: { name: "ion" }, neighbour: { name: "neighbour" } };
function cast(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    if (o.dress) o.dress(el);
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: o.n || 4, speed: o.speed || 70, cycle: o.cycle || 480, strips: el.querySelectorAll("img.st") };
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  C.wait = async (ms) => (await run.sleep(ms)) && !C.halted && !run.dead;
  C.pose = (a, frame, dir = a.d) => { // frame -1 = the walk cycle
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame < 0) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  // Another sheet of the same size for the body (the hat comes off).
  C.swap = (a, sp) => { a.strips[0].src = sp.url; };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
  };
  C.jump = (a, x1, y1, lift, frame = 4, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1400, 420 + dist * 0.7));
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    C.place(a, x, g.y, d);
    C.pose(a, 4, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  C.watch = async () => { // run.halt() (scroll, resize, dialog) only flags run.halted: look every 40 ms
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs is
// null without two usable cards (the actors are then fixed to the screen).
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD, innerWidth, innerHeight, side);
  const C = cast(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
function stroll(C, a, d, ms) {
  C.pose(a, -1, d);
  return C.move(a.el, [bottomAt(a, d > 0 ? 0 : 1), bottomAt(a, d > 0 ? 1 : 0)], ms);
}

// ---- little effects
// Particles flying from (x0, y0) to (x1, y1) on an arc (the bucket's water,
// a splash); frozen: white crystals that twinkle and sink slowly.
function spray(run, parent, x0, y0, x1, y1, o = {}) {
  const n = o.n || 10, frozen = !!o.frozen;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.background = frozen ? (i % 3 ? "#ffffff" : "#bfe6ff") : i % 3 ? "#9ad0ff" : "#5a8fd6";
    if (o.z) p.style.zIndex = o.z;
    parent.appendChild(p);
    const jx = (Math.random() - 0.5) * (o.spread || 14), jy = (Math.random() - 0.5) * 8, lift = o.lift != null ? o.lift : 18 + Math.random() * 12;
    const kf = [0, 0.5, 1].map((t) => ({
      transform: `translate(${(x0 + (x1 + jx - x0) * t).toFixed(1)}px,${(y0 + (y1 + jy - y0) * t - lift * 4 * t * (1 - t)).toFixed(1)}px) scale(${frozen && t === 1 ? 1.3 : 1})`, opacity: 1,
    }));
    if (frozen) kf.push({ transform: `${kf[2].transform} translateY(${10 + Math.random() * 10}px) scale(.8)`, opacity: 0.9 }, { transform: `${kf[2].transform} translateY(${18 + Math.random() * 10}px) scale(.5)`, opacity: 0 });
    else kf.push({ transform: `${kf[2].transform} translateY(6px)`, opacity: 0 });
    run.fx(p, kf, { duration: (frozen ? 1500 : 650) + Math.random() * 250, delay: (o.delay || 0) + i * (o.every || 25), easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
// Steam rising (from a hot mug, from swimmers out of the icy water).
function steam(run, parent, x, y, n = 3) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.cssText = "width:5px;height:5px;border-radius:3px;background:rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(110,130,155,.35)";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8;
    run.fx(p, [{ transform: `translate(${x + dx}px,${y}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x + dx * 1.5}px,${y - 8}px) scale(1)`, opacity: 0.9, offset: 0.3 },
      { transform: `translate(${x + dx * 2 + (Math.random() - 0.5) * 6}px,${y - 24}px) scale(1.6)`, opacity: 0 }], { duration: 1300, delay: i * 260, easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
// A puff of breath in front of a face (freezing air).
const breath = (run, x, y, d, parent) => puff(run, x + d * 4, y, { n: 3, spread: 8, colour: "#ffffff", ms: 700, parent });
// A sprite frame as HTML at x, y in a decoration box; cls names it; flip mirrors it.
function pix(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px${flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;max-width:none;image-rendering:pixelated;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const glowHtml = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px"></div>`;
const lampOn = (ctx) => ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog";
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
// The look of a walking villager: umbrella in rain, snow on the hat, a lantern after dark.
function dressVillager(run, el, look, ctx, snowSp) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 9, -14, "umbrella");
  else if (look.acc === "snow" && snowSp) run.wear(el, snowSp, null, null, "snow");
  if (lampOn(ctx)) { run.glow(el, 100, 30, 26); run.wear(el, sprites().lantern, 22, 22, "lantern"); }
}

// ---- decorations
// Icicles under the card bottoms and frost on the card tops; level 0–4,
// length factor k (they shrink while melting).
function iceOn(run, level) {
  const S = sprites(), sp = [S.icicle0, S.icicle1, S.icicle2];
  // One wrapper per card (it scales; cheap on phones), the icicles inside it.
  const wrap = (box) => box.el.firstChild;
  const ice = run.decorate({
    id: "ice", zone: "bottom", h: 20, inset: 5, sink: 1, data: { level, k: 1 },
    draw(box) {
      const c = box.card, row = icicleRow(box.w, Math.round(c.left) * 7919 + Math.round(c.width) * 104729, box.data.level);
      box.el.innerHTML = `<div class="bb-ice" style="position:absolute;inset:0;transform-origin:50% 0;transform:scaleY(${box.data.k})">`
        + row.map((ic) => `<img alt="" src="${sp[ic.k].url}" width="${sp[ic.k].w}" height="${sp[ic.k].h}" style="position:absolute;top:0;left:${ic.x}px;max-width:none;image-rendering:pixelated">`).join("") + "</div>";
    },
    grow: (box) => wrap(box).animate([{ transform: "scaleY(0)", opacity: 0.4 }, { transform: `scaleY(${box.data.k})`, opacity: 1 }], { duration: 2200, delay: 150 + (box.i % 6) * 160, easing: "ease-out", fill: "backwards" }),
    leave: (g) => Promise.all([...g.querySelectorAll(".bb-ice")].map((el) => run.fx(el, [{ opacity: 1 }, { transform: "scaleY(.2)", opacity: 0 }], { duration: 1200, easing: "ease-in", fill: "forwards" }).finished)),
  });
  const frost = run.decorate({
    id: "frost", zone: "top", h: 5, inset: 6, sink: 3, data: { level },
    keep: () => run.ctx().family !== "snow", // the snow caps cover the tops in snow
    draw(box) {
      const t = S[`frost${Math.min(3, Math.max(0, box.data.level - 1))}`]; // one strip of repeated crystals per card
      box.el.innerHTML = `<div style="position:absolute;inset:0;background:url(${t.url}) repeat-x ${(box.card.left * 3) % t.w}px 0/${t.w}px ${t.h}px;image-rendering:pixelated;opacity:.95"></div>`;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 2200 }),
  });
  return { ice, frost };
}
// More ice (the frost tightens) or less (it melts): k = length factor.
function setIce(run, st, level, k) {
  const { ice, frost } = st;
  if (ice && !ice.dead) {
    const grow = level > ice.data.level, k0 = ice.data.k;
    Object.assign(ice.data, { level, k });
    DECOR.redraw(ice);
    for (const box of boxesOf(ice)) run.fx(box.el.firstChild, [{ transform: `scaleY(${grow ? 0.4 : k0})` }, { transform: `scaleY(${k})` }], { duration: grow ? 1400 : 1000, delay: (box.i % 6) * 90, easing: "ease-out", fill: "backwards" });
  }
  if (frost && !frost.dead && level !== frost.data.level) { frost.data.level = level; DECOR.redraw(frost); }
}
// Drops falling from a few icicle tips (melting).
function drips(run, ice, n = 4) {
  for (const box of boxesOf(ice)) {
    const imgs = [...box.el.querySelectorAll("img")];
    for (let i = 0; i < Math.min(n, imgs.length); i++) {
      const img = imgs[Math.floor(Math.random() * imgs.length)], x = img.offsetLeft + img.width / 2 - 1, y = img.offsetTop + img.height * ice.data.k;
      const p = document.createElement("div");
      p.className = "pt";
      p.style.cssText = "width:2px;height:3px;background:#5d9fd0";
      box.el.appendChild(p);
      run.fx(p, [{ transform: `translate(${x}px,${y - 2}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.3 }, { transform: `translate(${x}px,${y + 26}px)`, opacity: 0 }],
        { duration: 900, delay: i * 380 + Math.random() * 300, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
    }
  }
}
// The grooming on a card: the horse (no rider) and a villager with a brush,
// ribbons going into the mane; a lantern after dark, snow on the back in snow.
function groomSpot(run, c, at, ribbons) {
  const S = sprites(), hw = S.groomHorse.w, vw = S.villager.w, W = hw + vw - 6, H = S.groomHorse.h + 4;
  return run.decorate({
    id: "groom", zone: "centre-top", at, w: W, h: H, inset: 10, sink: 2,
    data: { card: c.el, ribbons, swish: 0, vf: VF.stand },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, snow = ctx.family === "snow";
      let h = "";
      if (lampOn(ctx)) h += glowHtml(90, -10, H - 18) + pix(S.lantern, 0, -18, H - S.lantern.h);
      h += pix(S.groomHorse, dt.ribbons * 2 + dt.swish, 0, H - S.groomHorse.h, "bb-horse");
      if (snow) h += pix(S.groomSnow, 0, -2, H - S.groomHorse.h - 2);
      h += pix(S.villager, dt.vf, hw - 6, H - S.villager.h, "bb-groom", true);
      if (snow) h += pix(S.villagerSnow, dt.vf, hw - 8, H - S.villager.h - 2, "", true);
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 800, easing: "ease-out" }),
  });
}
const setData = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } return true; };
const hop = (run, d, sel, px = 6, ms = 380) => { for (const b of boxesOf(d)) { const el = b.el.querySelector(sel); if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(${-px}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: ms, easing: "ease-out" }); } return true; };
// Basil sprigs tied with red thread, on the top-left corners of n cards.
function basilOn(run, n) {
  const S = sprites(), cards = DECOR.forPass(run.owner).filter((c) => c.width >= 120).slice(0, n).map((c) => c.el);
  return run.decorate({
    id: "basil", zone: "top-left", w: S.basil.w, h: S.basil.h, inset: 8, sink: 4, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw: (box) => { box.el.innerHTML = pix(S.basil, 0, 0, 0, "bb-basil"); },
    grow: (box) => box.el.animate([{ transform: "translateY(-30px) rotate(-20deg)", opacity: 0 }, { transform: "translateY(0) rotate(4deg)", opacity: 1, offset: 0.7 }, { transform: "rotate(0)" }], { duration: 900, delay: box.i * 300, easing: "ease-in", fill: "backwards" }),
  });
}
// The swimmer of the day, still in the blanket, with a hot mug on a card
// (a mild winter: sunbathing on a towel instead).
function teaSpot(run, c, at, sun) {
  const S = sprites(), sp = sun ? S.sunbathe : S.sit, lamp = lampOn(run.ctx()), W = sp.w + (lamp ? 16 : 0), H = sp.h;
  return run.decorate({
    id: "warm-up", zone: "centre-top", at, w: W, h: H, inset: 10, sink: sun ? 3 : 8,
    data: { card: c.el, f: 0, sun, lamp },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const dt = box.data;
      let h = "";
      if (dt.lamp) h += glowHtml(80, W - 8, H - 18) + pix(S.lantern, 0, W - 14, H - S.lantern.h - (dt.sun ? 3 : 8));
      h += pix(sp, dt.f, 0, 0, "bb-sit");
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}

// ---- the river (the day): fixed to the bottom of the screen, scenery for
// the dive (no data-sf-* tag), drawn over the swimmers' lower half so they
// are in the water; lanterns on the banks after dark.
function riverOn(run, ctx) {
  const S = sprites(), sp = chill(ctx) === 2 ? S.wavesIce : S.waves, H = sp.h;
  const el = document.createElement("div");
  el.className = "bb-river";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${H}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${H}px;image-rendering:pixelated"></div>`;
  const fxl = document.createElement("div"); // splashes and the float, over the water
  fxl.style.cssText = "position:absolute;inset:0;z-index:3";
  run.stage.append(el, fxl);
  if (lampOn(ctx)) for (const u of [0.06, 0.94]) {
    const L = document.createElement("div");
    L.style.cssText = `position:absolute;left:calc(${u * 100}vw - ${S.lantern.w / 2}px);bottom:${H - 4}px;width:${S.lantern.w}px;height:${S.lantern.h}px`;
    L.innerHTML = `<img alt="" src="${S.lantern.url}" width="${S.lantern.w}" height="${S.lantern.h}">`;
    run.glow(L, 110, S.lantern.w / 2, S.lantern.h / 2);
    el.after(L);
    run.fx(L, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "both" });
    (fxl.lamps || (fxl.lamps = [])).push(L);
  }
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: 1500, iterations: Infinity });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  return {
    el, fxl, H, surface: () => innerHeight - H + 5,
    async remove() {
      const all = [el, fxl, ...(fxl.lamps || [])];
      if (!run.dead) await Promise.all(all.map((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {})));
      all.forEach((e) => e.remove());
    },
  };
}

// ---- the lead-up: the frost comes
// A villager drops onto a card, crouches and knocks on the ice (chips fly;
// the frost tightens), then goes on; in a mild winter there is only water,
// and he looks round, puzzled. Freezing: his breath shows, and he slips.
async function checkIce(run, ctx, S, look, side, st) {
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  return onCards(run, side, async (C, legs) => {
    const v = C.actor(S.villager, ACT.villager.name, { speed: 62 * k, cycle: 480 / k, dress: (el) => dressVillager(run, el, look, ctx, S.villagerSnow) });
    if (!legs) { await stroll(C, v, side, 9000); return; }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side;
    if (!(await C.drop(v, g, g.x0, d)) || !(await C.walk(v, g, g.x0 + (g.x1 - g.x0) * 0.5))) return;
    C.pose(v, VF.crouch);
    if (!(await C.wait(350))) return;
    for (let i = 0; i < 3; i++) {
      run.fx(v.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.95)" }, { transform: "scale(1,1)" }], { duration: 180 });
      puff(run, v.x + d * 12, v.y - 1, { n: 4, spread: 12, colour: c >= 1 ? "#eef9ff" : "#5d9fd0", ms: 380 });
      if (c === 2 && i === 1) breath(run, v.x + d * 10, v.y - 22, d);
      if (!(await C.wait(420))) return;
    }
    C.pose(v, VF.stand);
    if (c >= 1) {
      if (st.ice && st.ice.ice && !st.ice.ice.dead && st.ice.ice.data.level < 4) setIce(run, st.ice, st.ice.ice.data.level + 1, 1); // the frost tightens
      if (c === 2) breath(run, v.x + d * 10, v.y - 26, d);
      if (!(await C.jump(v, v.x, v.y, 10, VF.jump, 300))) return; // a satisfied little hop: it holds
    } else {
      for (const dir of [-d, d]) { C.pose(v, VF.stand, dir); if (!(await C.wait(500))) return; }
    }
    if (!(await C.wait(300))) return;
    // on along the route; on ice without snow he slips once
    if (look.slip) {
      if (!(await C.walk(v, g, v.x + (g.x1 - v.x) * 0.4))) return;
      C.pose(v, VF.slip);
      run.fx(v.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      const x1 = v.x + d * 34;
      if (!(await C.move(v.el, [C.at(v, v.x, v.y), C.at(v, x1, v.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return;
      v.x = x1;
    }
    if (!(await C.walk(v, g, g.x1))) return;
    for (let i = 1; i < Math.min(3, legs.length); i++) {
      if (!(await C.jump(v, legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - v.x) * 0.15))) return;
      C.land(v, legs[i]);
      if (c === 2) breath(run, v.x + v.d * 10, v.y - 26, v.d);
      if (!(await C.walk(v, legs[i], legs[i].x1))) return;
    }
    await C.exit(v);
  });
}
// The horses are groomed and get ribbons in their manes (a card decoration).
async function groomBeat(run, ctx, S, st) {
  if (!st.groom || st.groom.dead) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), need = S.groomHorse.w + S.villager.w + 8;
    const c = cards.length >= 2 ? pickCard(cards, need, [], ownCard(run)) : null;
    if (!c) { await run.sleep(2000); return; }
    st.groom = groomSpot(run, c, 0.5, ribbonsAt(ctx));
    if (st.groom.dead || !(await run.sleep(1000))) return;
  }
  const d = st.groom, c = chill(ctx);
  const brush = async (n) => {
    for (let i = 0; i < n; i++) {
      setData(d, { vf: VF.brushUp });
      if (!(await run.sleep(260))) return false;
      setData(d, { vf: VF.brushDn });
      if (!(await run.sleep(260))) return false;
    }
    return setData(d, { vf: VF.stand });
  };
  const swish = async () => { setData(d, { swish: 1 }); if (!(await run.sleep(300))) return false; return setData(d, { swish: 0 }); };
  const puffs = () => {
    for (const b of boxesOf(d)) {
      if (c === 2) { breath(run, b.x + S.groomHorse.w - 2, b.y + 18, 1, d.g); breath(run, b.x + S.groomHorse.w - 2, b.y + 22, -1, d.g); }
      else puff(run, b.x + S.groomHorse.w * 0.5, b.y + b.h - 18, { n: 4, spread: 26, colour: "#c99a63", ms: 500, parent: d.g }); // dust from the coat
    }
    return true;
  };
  const ribbon = async () => {
    if (d.dead || d.data.ribbons >= 3) return hop(run, d, ".bb-horse", 5);
    setData(d, { vf: VF.brushUp });
    if (!(await run.sleep(500))) return false;
    setData(d, { ribbons: d.data.ribbons + 1, vf: VF.stand });
    for (const b of boxesOf(d)) puff(run, b.x + S.groomHorse.w * 0.68, b.y + 10, { n: 5, spread: 14, colour: d.data.ribbons === 2 ? "#f2c443" : "#d63a33", parent: d.g });
    return hop(run, d, ".bb-horse", 7, 420);
  };
  await run.beats(() => brush(4), puffs, 600, swish, 700, () => brush(3), 400, ribbon, 1400, swish, 900, () => hop(run, d, ".bb-groom", 5), 1600);
}

// ---- the day: the cold-water dive
// Three swimmers race over the card tops, throw their hats off and dive
// from the last card into the river; they swim for the wooden float (who
// gets there first?), then climb out onto a low card, wrapped in blankets,
// shivering and steaming; in a mild winter they come out relieved.
async function dive(run, ctx, S, look, side) {
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1, R = riverOn(run, ctx), first = run.pass % 3;
  try {
    await onCards(run, side, async (C, legs, cards) => {
      const vh = C.vh, vw = C.vw, surf = R.surface(), ids = [0, 1, 2].map((i) => (first + i) % 3);
      const glow = (el) => { if (look.glow) run.glow(el, 70, 14, 20); };
      const runners = ids.map((id) => C.actor(S[`swimHat${id}`], ACT.swimmer.name, { speed: (105 + Math.random() * 35) * k, cycle: 300 / k, dress: glow }));
      runners.forEach((a, i) => { a.id = ids[i]; });
      const swimY = surf + 4; // feet line of the swim sprite: head and shoulders above the water
      if (!legs) { // no cards: they just swim across
        const sw = runners.map((a) => C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 520 }));
        runners.forEach((a) => { a.el.style.opacity = "0"; });
        await Promise.all(sw.map(async (a, i) => {
          if (!(await C.wait(i * 600))) return;
          C.place(a, side > 0 ? -a.w : vw + a.w, swimY, side);
          C.pose(a, -1, side);
          a.x = side > 0 ? vw + a.w : -a.w;
          return C.move(a.el, [C.at(a, side > 0 ? -a.w : vw + a.w, swimY), C.at(a, a.x, swimY)], 7000 + i * 500);
        }));
        return;
      }
      const L = legs.slice(0, 3), last = L[L.length - 1], dEnd = Math.sign(last.x1 - last.x0) || side;
      const xDive = Math.min(vw - 40, Math.max(40, last.x1 + dEnd * 70));
      let xt = xDive + dEnd * 170;
      if (xt < 50 || xt > vw - 50) xt = Math.min(vw - 50, Math.max(50, xDive - dEnd * 170));
      const tDir = Math.sign(xt - xDive) || dEnd;
      const float = C.actor(S.float, "float");
      float.el.style.zIndex = "3";
      float.el.style.opacity = "0";
      C.place(float, xt, surf + 1);
      const out = []; // in the order they reach the float: the first one takes it
      // one swimmer, start to finish
      const swimmer = async (a, i) => {
        if (!(await C.wait(i * 420)) || !(await C.drop(a, L[0], L[0].x0, Math.sign(L[0].x1 - L[0].x0) || side))) return false;
        for (let j = 0; j < L.length; j++) {
          if (!(await C.walk(a, L[j], L[j].x1))) return false;
          if (j + 1 < L.length) { if (!(await C.jump(a, L[j + 1].x0, L[j + 1].y, 26 + Math.abs(L[j + 1].x0 - a.x) * 0.15, 4, Math.min(900, 380 + Math.abs(L[j + 1].x0 - a.x) * 0.6)))) return false; C.land(a, L[j + 1]); }
        }
        // hats off!
        const hat = C.actor(S[`hat${a.id}`], "hat");
        C.place(hat, a.x, a.y - a.h + 14);
        C.swap(a, S[`swimBare${a.id}`]);
        C.move(hat.el, [C.at(hat, a.x, a.y - a.h + 14), { ...C.at(hat, a.x - a.d * 30, a.y - a.h - 30), opacity: 1 }, { ...C.at(hat, a.x - a.d * 50, a.y - a.h + 10), opacity: 0 }], 900, "ease-out");
        if (c === 2) breath(run, a.x + a.d * 8, a.y - 26, a.d);
        if (!(await C.wait(250))) return false;
        // the dive: a leap off the card, head first, into the river
        const xw = Math.min(vw - 20, Math.max(20, xDive + (i - 1) * 26));
        run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${dEnd * -20}deg)`, offset: 0.25 }, { transform: `rotate(${dEnd * 150}deg)` }], { duration: 900, easing: "ease-in", fill: "forwards" });
        if (!(await C.jump(a, xw, surf + a.h + 6, 46, SWF.dive, Math.min(1300, 600 + (surf - a.y) * 0.5)))) return false;
        a.el.style.opacity = "0";
        if (i === 0) run.fx(float.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
        spray(run, R.fxl, xw, surf, xw - 14, surf - 6, { n: 6, lift: 22, frozen: c === 2, every: 10 });
        spray(run, R.fxl, xw, surf, xw + 14, surf - 6, { n: 6, lift: 22, frozen: c === 2, every: 10 });
        // swimming for the float
        const s = C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 560, speed: 50 + Math.random() * 40 });
        s.el.style.zIndex = "1";
        C.place(s, xw, swimY + 14, tDir);
        C.pose(s, -1, tDir);
        if (!(await C.move(s.el, [C.at(s, xw, swimY + 14), C.at(s, xw, swimY)], 350, "ease-out"))) return false;
        s.y = swimY;
        const stopAt = xt - tDir * 4;
        if (!(await C.walk(s, null, stopAt))) return false;
        if (!float.taken) { // first there: the float is theirs
          float.taken = true;
          run.fx(float.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
          s.won = true;
          C.pose(s, 2);
          run.fx(s.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
          if (!(await C.wait(900))) return false;
        } else {
          C.pose(s, 0);
          if (!(await C.wait(400))) return false;
        }
        out.push({ s, a, i });
        return true;
      };
      const ok = await Promise.all(runners.map((a, i) => swimmer(a, i)));
      if (!ok.every(Boolean)) return;
      // out of the water, onto a low card
      const cc = climbCard(DECOR.forPass(run.owner), xt, vh) || null;
      const blanket = c >= 0;
      const outers = [];
      await Promise.all(out.map(async ({ s, a }, rank) => {
        if (!(await C.wait(rank * 260))) return false;
        const o = C.actor(blanket ? S.blanket : S[`swimBare${a.id}`], ACT.swimmer.name, { n: 2, cycle: c === 2 ? 160 : 260 });
        outers.push(o);
        o.won = s.won;
        const sx = s.x;
        s.el.style.opacity = "0";
        C.place(o, sx, surf + o.h, tDir);
        if (!cc) { C.pose(o, blanket ? 2 : SWF.stand, tDir); return C.jump(o, sx, surf + 8, 26, blanket ? 2 : SWF.stand, 500); }
        const cx = Math.min(cc.r - PAD - 34, Math.max(cc.l + PAD + 34, xt)), x = Math.min(cc.r - PAD, Math.max(cc.l + PAD, cx + (rank - 1) * 34 * tDir));
        if (!(await C.jump(o, x, cc.top - (cc.cap ? 2 : 0), 50, blanket ? 2 : SWF.jump, 750))) return false;
        C.land(o, { c: cc });
        return true;
      }));
      if (C.halted || run.dead) return;
      // shivering and steaming (or relieved, in a mild winter); the winner shows the float
      for (const o of outers) {
        if (o.won) run.wear(o.el, S.float, (o.w - S.float.w) / 2, -10, "float");
        if (blanket) C.pose(o, -1); else C.pose(o, SWF.happy);
      }
      for (let t = 0; t < 6; t++) {
        for (const o of outers) {
          if (blanket) steam(run, run.stage, o.x - 2, o.y - o.h + 10, 2);
          if (c === 2 && t % 2 === 0) breath(run, o.x + o.d * 6, o.y - o.h + 22, o.d);
          if (!blanket && t % 2 === 0) run.fx(o.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-7px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
        }
        if (!(await C.wait(450))) return;
      }
      await Promise.all(outers.map(async (o, i) => (await C.wait(i * 220)) && C.exit(o, i % 2 ? -tDir : tDir)));
    });
  } finally {
    await R.remove();
  }
}
// The horse race: two riders gallop over the cards, the winner rears up.
// Fog: they come out of it as silhouettes first; night: lanterns; freezing:
// the horses' breath shows.
function horseLook(run, el, look, ctx, S) {
  if (look.acc === "snow") run.wear(el, S.horseSnow, null, null, "snow");
  if (ctx.family === "fog") {
    const sil = run.wear(el, S.horseFog, null, null, "fog");
    run.fx(sil, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 3200, fill: "forwards" });
  }
  if (look.glow) run.glow(el, 120, 26, 24);
}
async function race(run, ctx, S, look, side) {
  const k = look.hurry ? LOOKS.HURRY : 1, c = chill(ctx);
  return onCards(run, side, async (C, legs) => {
    const pair = [S.horse, S.horseGrey].map((sp) => C.actor(sp, ACT.rider.name, { speed: (150 + Math.random() * 30) * k, cycle: 300 / k, dress: (el) => horseLook(run, el, look, ctx, S) }));
    if (!legs) { await Promise.all(pair.map(async (a, i) => (await C.wait(i * 500)) && stroll(C, a, side, 4200 - i * 300))); return; }
    let done = 0;
    await Promise.all(pair.map(async (a, i) => {
      if (!(await C.wait(i * 380)) || !(await C.drop(a, legs[0], legs[0].x0, Math.sign(legs[0].x1 - legs[0].x0) || side))) return;
      for (let j = 0; j < legs.length; j++) {
        if (c === 2 && j % 2 === 0) breath(run, a.x + a.d * 26, a.y - 26, a.d);
        if (!(await C.walk(a, legs[j], legs[j].x1))) return;
        if (j + 1 < legs.length) { if (!(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 30 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return; C.land(a, legs[j + 1]); }
      }
      if (done++ === 0) { // the winner rears up
        C.pose(a, 4);
        if (!(await C.move(a.el.sq, [{ transform: "rotate(0)" }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.4 }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.7 }, { transform: "rotate(0)" }], 900, "ease-in-out"))) return;
      }
      await C.exit(a);
    }));
  });
}

// ---- Sf. Ion (7 Jan): the name-day splash, then the horses again, relaxed
async function splash(run, ctx, S, look, side) {
  const c = chill(ctx);
  return onCards(run, side, async (C, legs, cards) => {
    const ion = C.actor(S.ion, ACT.ion.name, { speed: 60, cycle: 480, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
    const nb = C.actor(S.neighbour, ACT.neighbour.name, { speed: 60, cycle: 480, dress: (el) => { if (look.acc === "snow") run.wear(el, S.neighbourSnow, null, null, "snow"); if (lampOn(ctx)) run.glow(el, 90, 16, 20); } });
    const bucket = run.wear(nb.el, S.bucket, 21, 22, "bucket");
    if (!legs) { await Promise.all([stroll(C, ion, side, 8000), C.wait(1200).then((ok) => ok && stroll(C, nb, side, 8000))]); return; }
    // a card of its own for the scene (not the weather card, not right under it), else the longest leg
    const pc = pickCard(cards, 150, [], ownCard(run), Math.random, 44);
    const g = pc ? { c: pc, x0: side > 0 ? pc.l + PAD : pc.r - PAD, x1: side > 0 ? Math.min(pc.r - PAD, pc.l + PAD + 190) : Math.max(pc.l + PAD, pc.r - PAD - 190), y: pc.top - (pc.cap ? 2 : 0) }
      : legs.reduce((b, l) => (Math.abs(l.x1 - l.x0) > Math.abs(b.x1 - b.x0) ? l : b), legs[0]);
    const d = Math.sign(g.x1 - g.x0) || side, xn = g.x0 + (g.x1 - g.x0) * 0.8;
    if (!(await C.drop(nb, g, xn, -d))) return;
    C.pose(nb, VF.stand, -d);
    if (!(await C.wait(500)) || !(await C.drop(ion, g, g.x0, d))) return;
    const stop = (xn - d * 38 - g.x0) * d > 0 ? xn - d * 38 : g.x0;
    if (!(await C.walk(ion, g, stop))) return;
    C.pose(ion, VF.stand, d);
    if (!(await C.wait(450))) return;
    // the bucket!
    C.pose(nb, VF.throw, -d);
    bucket.src = S.bucketTip.url;
    Object.assign(bucket.style, { left: "24px", top: "12px" });
    const bx = nb.x - d * 16, by = nb.y - 26;
    spray(run, run.stage, bx, by, ion.x + d * 2, ion.y - 30, { n: 14, spread: 16, lift: 14, frozen: c === 2, every: 18 });
    if (!(await C.wait(320))) return;
    C.pose(ion, VF.jump, d);
    if (!(await C.jump(ion, ion.x - d * 6, ion.y, 14, VF.jump, 360))) return;
    spray(run, run.stage, ion.x, ion.y - 30, ion.x, ion.y, { n: 6, spread: 18, lift: 0, frozen: c === 2, every: 60 }); // drips
    if (c === 2) breath(run, ion.x + d * 10, ion.y - 26, d);
    bucket.src = S.bucket.url;
    Object.assign(bucket.style, { left: "21px", top: "22px" });
    // both laugh
    C.pose(ion, VF.laugh, d);
    C.pose(nb, VF.laugh, -d);
    for (let i = 0; i < 4; i++) {
      for (const a of [ion, nb]) run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.94) translateY(1px)" }, { transform: "scale(1,1)" }], { duration: 320, delay: a === nb ? 80 : 0 });
      if (!(await C.wait(360))) return;
    }
    // Ion shakes the water off and goes on his way, over her head; she the other way
    run.fx(ion.el.sq, [0, -6, 6, -4, 4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 500 });
    puff(run, ion.x, ion.y - 20, { n: 8, spread: 30, colour: c === 2 ? "#ffffff" : "#9ad0ff" });
    if (!(await C.wait(600))) return;
    await Promise.all([C.exit(ion, d), C.wait(300).then((ok) => ok && C.exit(nb, -d))]);
  });
}
async function trot(run, ctx, S, look, side) {
  return cardPass(run, {
    sprite: run.pass % 4 === 2 ? S.horseGrey : S.horse, name: "rider", side, look: { ...look, slip: false }, speed: 58, cycle: 560,
    dress: (el) => horseLook(run, el, look, ctx, S),
  });
}

// ---- the afterglow (8–9 Jan)
async function tea(run, ctx, S, st) {
  const d = st.tea;
  if (!d || d.dead) { await run.sleep(3000); return; }
  const c = chill(ctx), sun = d.data.sun;
  const sip = async () => {
    if (sun) return hop(run, d, ".bb-sit", 2, 600);
    setData(d, { f: 1 });
    if (!(await run.sleep(900))) return false;
    return setData(d, { f: 0 });
  };
  const steamUp = () => { if (!sun) for (const b of boxesOf(d)) steam(run, d.g, b.x + 21, b.y + 12, 3); return true; };
  const shiver = () => { if (!sun && c >= 1 && ctx.daysFromDay <= 1) for (const b of boxesOf(d)) { const el = b.el.querySelector(".bb-sit"); if (el) run.fx(el, [0, 1, -1, 1, -1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 500 }); } return true; };
  const melt = () => {
    if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) drips(run, st.ice.ice, 3);
    return true;
  };
  await run.beats(steamUp, melt, 900, shiver, 700, sip, 900, steamUp, 1200, melt, 800, shiver, 600, sip, 900, steamUp, 1500, melt, 1200);
  // the icicles shrink a little with every sequence (unless it is still freezing)
  if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) {
    const k = Math.max(0.25, st.ice.ice.data.k - 0.2);
    if (k <= 0.3) DECOR.retire(st.ice.ice); else setIce(run, st.ice, st.ice.ice.data.level, k);
  }
}
async function strollAfter(run, ctx, S, look, side, st) {
  if (st.ice && st.ice.ice && !st.ice.ice.dead && chill(ctx) < 2) drips(run, st.ice.ice, 2);
  if (await run.settle(1500)) {
    await cardPass(run, { sprite: S.ion, name: "ion", side, look, speed: 46, cycle: 560, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1, st = run.bb || (run.bb = {});
  // the window's decorations, made once: the ice (all parts), the basil and the warm-up (afterglow)
  if (!st.made) {
    st.made = true;
    if (!(await run.settle(1500))) return;
    const lvl = iceLevel(ctx);
    if (lvl > 0) st.ice = iceOn(run, lvl);
    if (ctx.part === "after") {
      st.basil = basilOn(run, basilCount(ctx));
      const cards = DECOR.forPass(run.owner), sun = chill(ctx) < 0;
      const cc = cards.length >= 2 ? pickCard(cards, (sun ? S.sunbathe.w : S.sit.w) + 60, [], ownCard(run)) : null;
      if (cc) st.tea = teaSpot(run, cc, 0.6, sun);
      if (!(await run.sleep(1200))) return;
    }
  }
  const scene = sceneFor(ctx, run.pass);
  if (scene === "groom") return groomBeat(run, ctx, S, st);
  if (scene === "tea") return tea(run, ctx, S, st);
  if (scene === "stroll") return strollAfter(run, ctx, S, look, side, st);
  if (!(await run.settle(1500))) return;
  if (scene === "check") return checkIce(run, ctx, S, look, side, st);
  if (scene === "dive") return dive(run, ctx, S, look, side);
  if (scene === "race") return race(run, ctx, S, look, side);
  if (scene === "splash") return splash(run, ctx, S, look, side);
  return trot(run, ctx, S, look, side);
}

defineSeason({
  id: "boboteaza",
  name: "Boboteaza",
  date: DATE.fixed(1, 6, 1, 7),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the swimmers", select: '[data-sf-actor="swimmer"]' },
  },
  internals: {
    ART, BB_PAL, VILLAGER, VF, ION, NEIGHBOUR, SWIMMER, SWIMMER_HAT, SWF, SWIM, BLANKET, HORSE, GROOM_HORSE, ICICLES, BASIL, SIT,
    chill, sceneFor, SCENES, iceLevel, ribbonsAt, basilCount, icicleRow, climbCard, pickCard, dots, recolour, snowOn, sprites,
  },
});
} // end of season boboteaza

// ==== season christmas (src/seasons/christmas.js) ====
{ // a block: names declared in this season stay local to it
// christmas: Crăciun, 21–28 Dec: carollers carry the Steaua over the cards, sing and get covrigi, apples and nuts while a fir tree is decorated day by day (21–24); on Christmas Eve night and Christmas Day Santa walks the card tops and his sleigh drops gifts; 26–28 Dec Capra and Ursul dance from card to card with a drummer among the gift wrappings; looks follow the weather; snow caps in snow
//
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 21–24 Dec: colindători. Day 0 one child with the Steaua (the
//     carollers' star on a pole); day 1 two children; days 2–3 three. They
//     walk the card tops, stop on cards to sing (notes rise, the star sways
//     and twinkles) and each card they sang at gets a reward on its top (a
//     covrig, an apple, nuts). Every day starts with more cards already
//     rewarded and a fir tree on one card a step further dressed: bare →
//     lights → baubles → the star on top (a sparkle when today's step is
//     added). On 24 Dec from dusk it is Santa's night: Santa and the sleigh,
//     as on the day, by the finished tree.
//   day 25 Dec: Santa on the cards, the sleigh dropping gifts (unchanged; no
//     decorations, so the shared Santa / caps suites see the day as before).
//   after 26–28 Dec: the dancers who go from house to house until New Year,
//     people in costume: Capra (a dancer under a ribboned cloth, a goat head
//     with a clacking wooden jaw and bells; 26–27) and Ursul (a dancer in a
//     bear costume with red tassels, his face showing under the bear's head;
//     27–28), led by a drummer boy. They dance on cards (hops, spins, the jaw
//     clacks to the drum); gift wrappings lie by the tree; on the 26th the
//     sleigh is seen once, small and far, heading home.
// Weather (LOOKS + own touches): umbrellas in rain, the Steaua wrapped in a
// clear plastic cover; snow on hats and the tree, footprints in the caps;
// hurry and shorter songs in storms; one slip on ice when freezing; breath
// clouds in the cold; at night and in fog the star and the tree lights glow;
// the bear shakes the rain off his fur.
//
// Santa and the sleigh are built from the shared toolkit (cardPass, flyby,
// dropOnCards); the troupes walk together through a small local group pass
// (troupe/onCards below, the same rules as cardPass).

// ---- art: Santa, the sleigh, the gifts
const BLANK = "..............";
// Santa, 14 × 17 art. UPPER: hat to belt; the legs differ per frame.
const UPPER = [
  "..ww..rrr.....", ".wwwrrrrrr....", "..wrrrrrrrr...", "..wwwwwwwwww..", "...ssssskss...", "...sssssssss..",
  "..wwwwwwwwwww.", "..rwwwwwwwwwr.", ".rrrwwwwwwwrrr", ".rrrrwwwwwrrrs", ".srrrrwwwrrrr.", ".kkkkkkyykkkk.",
  "..rrrrrrrrrr..",
];
const UPPER_B = fr(UPPER, { 10: ".rrrrrwwwrrrr." }); // back hand swung behind
const PASS = [".....rrrr.....", "....rrrrr.....", "....kkkkk.....", "....kkkkkkk..."];
const SANTA = [ // walk 1–4 (the passing frames ride 1 px higher), jump, slip
  [BLANK, ...UPPER, ".rrr....rrrr..", ".kkk....kkkk..", "kkkk....kkkkk."],
  [...UPPER, ...PASS],
  [BLANK, ...UPPER_B, "..rrr...rrrr..", ".kkk.....kkkk.", "kkkk.....kkkkk"],
  [...UPPER_B, ...PASS],
  [BLANK, ...fr(UPPER, {
    4: "s..ssssskss..s", 5: "r..sssssssss.r", 6: "rrwwwwwwwwwwwr", 7: ".rrwwwwwwwwwr.", 8: "..rrwwwwwwwrr.",
    9: "..rrrwwwwwrr..", 10: "..rrrrwwwrrr..",
  }), "rrrrr..rrrrr..", "kkk.....kkkk..", "kk.......kkk.."],
  [BLANK, ...fr(UPPER, { 8: "srrwwwwwwwwrrs", 9: ".rrrwwwwwwrrr.", 10: "..rrrwwwwrrr.." }),
    "rrr......rrrr.", "kkk.......kkkk", "kk.........kkk"],
];
// Overlays in Santa's art coordinates (rows of a non-bobbing frame).
const SNOW_ON = { 0: "......nnn.....", 1: ".....n...n....", 8: ".nn.........nn" };
const SHADES = { 5: ".....kkkgk...." };
// Same six frames as SANTA, on the outlined 16 × 19 grid, bobbing with him.
function overlay(rows) {
  const e = ".".repeat(16), art = Array.from({ length: 17 }, (_, i) => "." + (rows[i] || BLANK) + ".");
  const still = [e, ...art, e], bob = [...art, e, e];
  return [still, bob, still, bob, still, still];
}
// Sleigh (16 px) + two reindeer (16 px each), facing right, 2 gallop frames.
const SLEIGH_BACK = [
  "...ww.rrr.......", "...wrrrrrr......", "....wwwwwww.....", ".....sssks......", "....wwwwwww.....", "dd..rwwwwwr.....",
  "dd.rrrwwwrrryyyy", "ddrrrrrrrrrrrrr.", "dyyyyyyyyyyyyyd.", ".ddddddddddddd..", "..ddddddddddd...", "...k...k...k...k",
  ".kkkkkkkkkkkkkk.",
];
const LEGS = [["...bb....bb.....", "..bb......bb....", ".kk........kk..."], ["....bb..bb......", "....bb..bb......", ".....kk..kk....."]];
const deer = (legs, lead) => [
  "..........a.a.a.", "...........aaa..", "............bb..", "...........bbbbk", "...........bbb..", "..........bbb...",
  lead ? "yyybbbbbbbbbb..." : "yyybbbbbbbbbbyyy", "..bbbbbbbbbbb...", "...bllllllbb....", ...legs, "................",
];
const SLEIGH = [0, 1].map((f) => {
  const back = deer(LEGS[f], false), front = deer(LEGS[1 - f], true);
  return SLEIGH_BACK.map((row, i) => row + back[i] + front[i]);
});

// Gift, 7 × 7: x = box, z = ribbon; a few colourways.
const GIFT = [".z...z.", "..zzz..", "xxxzxxx", "zzzzzzz", "xxxzxxx", "xxxzxxx", "xxxzxxx"];
const gift = (box, ribbon) => [GIFT.map((row) => row.replace(/x/g, box).replace(/z/g, ribbon))];

// ---- art: the Romanian Christmas (colours on top of the shared PAL)
const XM_PAL = {
  ...PAL,
  f: "#efe3c8", // fleece of a sheepskin vest (cojoc)
  p: "#8a5aa6", // a plum winter coat
  c: "#e98a2b", // orange: a coat stripe, a tassel
  j: "#2b6b37", // dark fir green
  i: "#6cc063", // light fir green, a light
  m: "#c4a57a", // the goat head's wood
  x: "#6b4428", // bear fur
  z: "#43291a", // dark bear fur
  q: "#b98b5e", // bear snout and paws
  t: "#d8eefc", // a clear plastic cover (the star in the rain)
};
const blankRows = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Pixels [[x, y, ch], …] on top of rows.
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Template letters → colours: { H: "k", … }.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A child in winter clothes, 12 × 15, facing right. Template letters: H hat,
// R its brim, Z scarf, C coat, T belt, L trousers, B boots. The front hand is
// at (10, 7) of the upper body (the star's pole and the drumstick go there).
const W12 = ".".repeat(12);
const KID_UP = [
  "...HHHHH....",
  "..HHHHHHH...",
  "..RRRRRRRR..",
  "...sssskss..",
  "...sssssss..",
  "...ZZZZZZZ..",
  "..ZCCCCCCC..",
  "..CCCCCCCCs.",
  "..CCCCCCCC..",
  "..TTTTTTTT..",
  "..CCCCCCCC..",
];
const KID_SWING = { 7: "..CCCCCCCCC.", 8: ".sCCCCCCCC.." }; // the front hand swung back
const KID_JUMP = { 5: "s..ZZZZZZZs.", 6: ".sZCCCCCCCs.", 7: "..CCCCCCCC.." };
const KID_SLIP = { 7: "sCCCCCCCCCCs" };
const KID_OPEN = { 4: "...sssssks.." }; // singing
const KID_SNOW = { 0: "...nnnnn....", 1: "..nHHHHHn..." };
const KL = {
  a: ["..LLL..LLL..", ".LL.....LL..", ".BB.....BBB."],
  b: ["...LLLLL....", "..LL...LL...", "..BB...BBB.."],
  pass: ["...LLLLL....", "....LLL.....", "....LLL.....", "....BBBB...."],
  stand: ["...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
  jump: ["..LLL.LLL...", "..BB...BB...", W12],
  slip: [".LL.....LL..", "LL.......LL.", "BB........BB"],
};
// Frames: walk 1–4, jump, slip, stand, sing (mouth open).
// still = holding something in front (no arm swing).
function kid(o = {}) {
  const up = (rows) => fr(fr(KID_UP, o.snow ? KID_SNOW : {}), rows || {});
  const swing = o.still ? {} : KID_SWING;
  return [
    [W12, ...up(), ...KL.a],
    [...up(), ...KL.pass],
    [W12, ...up(swing), ...KL.b],
    [...up(swing), ...KL.pass],
    [W12, ...up(o.still ? {} : KID_JUMP), ...KL.jump],
    [W12, ...up(KID_SLIP), ...KL.slip],
    [W12, ...up(), ...KL.stand],
    [W12, ...up(KID_OPEN), ...KL.stand],
  ];
}
const KIDS = {
  star: { H: "k", R: "a", Z: "d", C: "f", T: "r", L: "a", B: "k" }, // căciulă and cojoc, red sash
  kid1: { H: "r", R: "n", Z: "y", C: "e", T: "a", L: "u", B: "k" }, // red knitted hat, green coat
  kid2: { H: "u", R: "y", Z: "n", C: "p", T: "y", L: "a", B: "b" }, // blue hat, plum coat
  drum: { H: "a", R: "f", Z: "r", C: "u", T: "c", L: "k", B: "b" }, // the drummer: blue coat
};
// The drummer: a drum hung in front (cols 9–13), 15 wide (34 px: never taken for Santa). Frames 6/7: the
// stick up / down on the skin.
const DRUM = ["nnnnn", "ryryr", "rryrr", "ddddd"];
function drummer(o = {}) {
  return kid(o).map((f, i) => {
    const bob = i === 1 || i === 3 ? 0 : 1, wide = f.map((r) => r + "..."), y = 8 + bob;
    let g = stamp(wide, DRUM, 9, y);
    if (i === 6) g = dots(g, [[11, y - 2, "b"], [12, y - 3, "b"]]);
    else g = dots(g, [[11, y - 1, "b"], [12, y - 1, "b"]]);
    return g;
  });
}
// Snow on an actor's head: sprites with the snow painted in (no strips).

// The Steaua: an eight-pointed paper star with a round middle, ribbons and a
// pole (13 × 24); the pole's foot (6, 23) goes in the child's front hand.
// In the rain it wears a clear plastic cover.
const STAR = [
  "......y......",
  ".....yyy.....",
  ".rr..yyy..rr.",
  ".rrr.yyy.rrr.",
  "..rrrrrrrrr..",
  ".yyrrnnnrryy.",
  "yyyyrnynryyyy",
  ".yyrrnnnrryy.",
  "..rrrrrrrrr..",
  ".rrr.yyy.rrr.",
  ".rr..yyy..rr.",
  ".....yyy.....",
  "......y......",
];
const RIBBONS = ["...e.ab.u....", "...e..b..u...", "..c...b...v..", "......b......"];
const POLE = Array(7).fill("......b......");
const STEAUA = [...STAR, ...RIBBONS, ...POLE];
const STEAUA_WET = STEAUA.map((row, y) => [...row].map((ch, x) => (ch === "." && y < 13 && (x - 6) ** 2 + (y - 6) ** 2 <= 44 ? "t" : ch)).join(""));
const STAR_FOOT = [6, 23];

// Capra: a dancer under a ribboned cloth; the goat head (wood, horns with
// ribbons, bells) on a stick in front, its lower jaw clacks. 20 × 16, facing
// right. Frames: walk 1–4 (the jaw clacks every other step), jump, slip,
// stand jaw shut, stand jaw open.
const GOAT_HEAD = [
  "ra..ru...",
  ".aa..aa..",
  "..aa.aa..",
  "..mmmmm..",
  "mmmmmkmmm",
  ".mmmmmmmm",
  "..mmmmmmm",
  "...mmmmm.",
  "....w....",
];
const GOAT_OPEN = fr(GOAT_HEAD, { 6: "..mmmmrr.", 7: "...mmrrr.", 8: "....wmmmm" });
const GOAT_CLOTH = [
  ".......rrr.....",
  ".....rrryrrr...",
  "...rrurrrrrerr.",
  "..rrrrrnrrrrrrr",
  ".rrerrrrrurrrrr",
  ".rrrrryrrrrrrer",
  ".rrrurrrrrrnrrr",
  ".yeuvyeuvyeuvye",
  ".y.u.y.u.y.u.y.",
];
const GL = {
  a: [".....bb....bb.......", "....bb......bb......", "...kkk......kkk....."],
  b: ["......bb..bb........", "......bb..bb........", ".....kkk..kkk......."],
  c: ["....bb....bb........", ".....bb....bb.......", ".....kkk...kkk......"],
  stand: [".....bb....bb.......", ".....bb....bb.......", "....kkk...kkk......."],
  jump: ["....bb.....bb.......", "...kk.......kk......", ".".repeat(20)],
  slip: ["...bb.......bb......", "..bb.........bb.....", ".kk...........kk...."],
};
function goat(legs, open) {
  let g = stamp(blankRows(20, 13), GOAT_CLOTH, 0, 4);
  g = stamp(g, open ? GOAT_OPEN : GOAT_HEAD, 11, 0);
  g = dots(g, [[12, 9, "y"], [13, 10, "y"]]); // bells
  return [...g, ...legs];
}
const CAPRA = [goat(GL.a, false), goat(GL.b, true), goat(GL.c, false), goat(GL.b, true), goat(GL.jump, true), goat(GL.slip, true), goat(GL.stand, false), goat(GL.stand, true)];
const CAPRA_SNOW = CAPRA.map((f) => dots(f, [[7, 4, "n"], [8, 4, "n"], [9, 4, "n"], [6, 5, "n"], [14, 3, "n"], [15, 3, "n"]]));

// Ursul: a dancer in a bear costume, the bear's head worn as a hood with the
// dancer's face under it, red tassels on the shoulders and a red belt.
// 16 × 20, facing right. Frames: walk 1–4, jump, slip, stand, arms up.
const BEAR_UP = [
  "..xx.....xx.....",
  "..xqxxxxxqx.....",
  ".xxxxxxxxxxx....",
  ".xxxxxxkxxxqqq..",
  ".xxxxxxxxxxqqkq.",
  ".xxxxxxxxxxqqq..",
  "..xxxsssssxx....",
  "..xxxssksrxx....",
  "...xxxxxxxx.....",
  "..rxxxxxxxxrx...",
  ".xrxxxxxxxxrxx..",
  "xx.xxxxxxxxx.xx.",
  "xx.xxxxxxxxx.xq.",
  "q..rrcrrcrrr....",
  "...xxxxxxxxx....",
  "...xxxxxxxxx....",
  "...xxzxxxzxx....",
];
const BEAR_ARMS_UP = { 9: "q.rxxxxxxxxrxq..", 10: "xxrxxxxxxxxrxx..", 11: ".x.xxxxxxxxx.x..", 12: "...xxxxxxxxx....", 13: "...rrcrrcrrr...." };
const BL = {
  a: ["...xxx...xxx....", "..xxx.....xxx...", "..zzz.....zzzz.."],
  b: ["....xxx.xxx.....", "....xxx.xxx.....", "...zzzz.zzzz...."],
  stand: ["...xxx...xxx....", "...xxx...xxx....", "..zzzz...zzzz..."],
  jump: ["..xxx.....xxx...", ".zzz.......zzz..", ".".repeat(16)],
  slip: ["..xxx.......xxx.", ".xxx.........xxx", ".zz...........zz"],
};
const BEAR = [
  [...BEAR_UP, ...BL.a], [...BEAR_UP, ...BL.b], [...fr(BEAR_UP, { 12: "xx.xxxxxxxxx.xx.", 13: "...rrcrrcrrr.q.." }), ...BL.a], [...BEAR_UP, ...BL.b],
  [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.jump], [...fr(BEAR_UP, { 10: "xxrxxxxxxxxrxxxq", 11: "x..xxxxxxxxx..x." }), ...BL.slip],
  [...BEAR_UP, ...BL.stand], [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.stand],
];
const BEAR_SNOW = BEAR.map((f) => dots(f, [[3, 1, "n"], [4, 1, "n"], [5, 1, "n"], [6, 1, "n"], [7, 1, "n"], [8, 1, "n"], [1, 10, "n"], [13, 10, "n"]]));

// The fir tree, 15 × 21: bare, lights (2 twinkle frames), lights + baubles
// (2), the star on top (2). Lights chase through four colours.
const FIR = [
  ".......y.......",
  "......yyy......",
  ".......y.......",
  ".......e.......",
  "......eee......",
  ".....eejee.....",
  "....eeejeee....",
  "......eee......",
  ".....eejee.....",
  "....eeejjee....",
  "...eeeejjeee...",
  "..eeeeejjjeee..",
  ".....eejee.....",
  "....eeejjee....",
  "...eeeejjjee...",
  "..eeeeejjjeee..",
  ".eeeeeejjjjeee.",
  "eeeeeeejjjjeeee",
  "......bbb......",
  "......aaa......",
  "....aaaaaaa....",
];
const LIGHTS = [[6, 5], [8, 6], [5, 9], [9, 8], [7, 10], [4, 11], [10, 11], [6, 13], [9, 14], [3, 15], [11, 15], [7, 16], [5, 17], [12, 17], [1, 17]];
const LIGHT_COLOURS = ["y", "r", "v", "i"];
const BAUBLES = [[8, 9, "d"], [5, 12, "u"], [10, 14, "d"], [4, 16, "u"], [9, 16, "c"], [6, 7, "c"]];
const FIR_SNOW = [[6, 4, "n"], [5, 5, "n"], [5, 7, "n"], [4, 8, "n"], [4, 12, "n"], [3, 13, "n"], [2, 11, "n"], [1, 16, "n"], [0, 17, "n"], [2, 15, "n"], [13, 17, "n"]];
const TREE_STAGES = 4; // bare, lights, baubles, star
function fir(stage, blink, snow) {
  let g = fr(FIR, { 0: ".".repeat(15), 1: ".".repeat(15), 2: ".".repeat(15) });
  if (stage >= 3) g = FIR.slice(0, 3).concat(g.slice(3));
  if (snow) g = dots(g, FIR_SNOW);
  if (stage >= 1) g = dots(g, LIGHTS.map(([x, y], i) => [x, y, LIGHT_COLOURS[(i + blink) % 4]]));
  if (stage >= 2) g = dots(g, BAUBLES);
  if (stage >= 3 && blink) g = dots(g, [[7, 0, "n"], [6, 1, "n"], [8, 1, "n"], [7, 2, "n"]]);
  return g;
}
// Frame 2 × stage + blink.
const TREE = Array.from({ length: 2 * TREE_STAGES }, (_, i) => fir(i >> 1, i & 1, false));
const TREE_SNOW = Array.from({ length: 2 * TREE_STAGES }, (_, i) => fir(i >> 1, i & 1, true));

// The carollers' rewards, 9 × 7: a covrig (pretzel ring), an apple, nuts.
const REWARDS = [
  ["..lllll..", ".lnlbnll.", "ll.....ll", "lb.....bl", "ll.....ll", ".llnlnll.", "..lbbbl.."],
  [".....e...", "....ae...", "..rrarr..", ".rrnrrrr.", ".rrrrrrr.", ".rrrrrrd.", "..rrrdd.."],
  [".........", "...lbl...", "..lbabl..", ".lblblbl.", "lbalblabl", "lblb.blbl", ".bb...bb."],
];
const REWARD_KINDS = ["covrig", "apple", "nuts"];
// Gift wrappings after the presents were opened, 16 × 5.
const WRAPS = [
  "..y.........e...",
  ".y.y...rr..eee..",
  "y...y.rrrr.e.e.y",
  "..uu.rrnrr..yyy.",
  ".uuuu.rrr..yy.yy",
];
// Music notes: a quaver and a pair of beamed quavers.
const NOTE1 = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const NOTE2 = ["..yyyyy", "..y...y", "..y...y", "yyy.yyy", "yyy.yyy"];

const XM = (frames, o = {}) => ({ frames, pal: XM_PAL, ...o });
const ART = {
  santa: { frames: SANTA }, snow: { frames: overlay(SNOW_ON), ring: false }, shades: { frames: overlay(SHADES), ring: false },
  sleigh: { frames: SLEIGH }, sleighFar: { frames: SLEIGH, scale: 1 },
  gift0: { frames: gift("r", "y") }, gift1: { frames: gift("u", "n") }, gift2: { frames: gift("e", "r") },
  ...Object.fromEntries(Object.entries(KIDS).filter(([k]) => k !== "drum").flatMap(([k, map]) => [
    [k, XM(tint(kid({ still: k === "star" }), map))], [`${k}Snow`, XM(tint(kid({ still: k === "star", snow: true }), map))],
  ])),
  drum: XM(tint(drummer(), KIDS.drum)), drumSnow: XM(tint(drummer({ snow: true }), KIDS.drum)),
  steaua: XM([STEAUA]), steauaWet: XM([STEAUA_WET]),
  capra: XM(CAPRA), capraSnow: XM(CAPRA_SNOW), ursul: XM(BEAR), ursulSnow: XM(BEAR_SNOW),
  tree: XM(TREE), treeSnow: XM(TREE_SNOW), rewards: XM(REWARDS), wraps: XM([WRAPS]),
  note1: XM([NOTE1]), note2: XM([NOTE2]),
};
const sprites = lazyArt(ART);

// ---- the plan: which show on which day (pure; the unit tests check it)
// Santa's night: 24 Dec from dusk (an early-morning night is still the
// carollers': the night before).
const santaNight = (ctx) => ctx.part === "lead" && ctx.dayIndex >= 3 && (ctx.phase === "dusk" || (ctx.phase === "night" && ctx.date.getHours() >= 12));
const CAROLLERS = [["star"], ["star", "kid1"], ["star", "kid1", "kid2"], ["star", "kid1", "kid2"]];
const DANCERS = [["drum", "capra"], ["drum", "capra", "ursul"], ["drum", "ursul"]];
function plan(ctx) {
  if (ctx.part === "lead") {
    const i = Math.max(0, Math.min(3, ctx.dayIndex));
    const base = { tree: i, rewards: i, wraps: false, far: false };
    if (santaNight(ctx)) return { show: "santa", ...base, tree: 3, rewards: 3 };
    return { show: "carols", ...base, team: CAROLLERS[i], stops: i === 0 ? 1 : 2 };
  }
  if (ctx.part === "after") {
    const i = Math.max(0, Math.min(2, (ctx.daysFromDay || 1) - 1));
    return { show: "dancers", tree: 3, rewards: 0, wraps: true, far: i === 0, team: DANCERS[i], stops: 2 };
  }
  return { show: "santa", tree: null, rewards: 0, wraps: false, far: false };
}
// The look of one troupe member: its sprite key and accessories.
function dressFor(who, look) {
  const snow = look.acc === "snow";
  return {
    key: snow ? `${who}Snow` : who,
    umbrella: look.acc === "umbrella" && (who === "kid1" || who === "kid2" || who === "drum"), // the dancers and the star-bearer have their hands full
    star: who === "star" ? (look.acc === "umbrella" ? "steauaWet" : "steaua") : null,
  };
}

// ---- Santa (the day, and the night of 24 Dec)
// Santa on the cards (or along the bottom edge), entering from side (1 =
// left). Resolves to the direction he left in.
function santaPass(run, S, look, side) {
  return cardPass(run, {
    sprite: S.santa, name: "santa", side, look, pickUp: true,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [10, -12], strips: S, glow: 110 }), // the shaft ends in his front hand
  });
}

// The sleigh crosses the upper screen once on a gentle arc (fixed to the
// screen), dropping 1–3 gifts onto cards below its path. In snow or at night
// it leaves a short trail of snow dust or golden sparkles.
function sleighPass(run, S, d, look) {
  return flyby(run, {
    sprite: S.sleigh, name: "sleigh", dir: d, frames: 2, frameMs: 300,
    glow: look.glow ? { size: 84, x: 18 } : null, // around Santa in the sleigh
    trail: look.trail ? { colour: look.acc === "snow" ? "#ffffff" : "#ffe6a0" } : null,
    drop: { sprites: [S.gift0, S.gift1, S.gift2], name: "gift" },
  });
}

// Santa (entering from alternate sides on each pass, and only once scrolling
// has settled and no dialog is open), then the sleigh.
async function santaShow(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  let d = run.pass % 2 ? 1 : -1;
  if (await run.settle(1500)) d = await santaPass(run, S, look, d);
  if (await run.sleep(2000 + Math.random() * 2000)) await sleighPass(run, S, d, look);
}

// The sleigh far away and small, heading home (the day after).
function sleighHome(run, ctx) {
  const S = sprites(), d = Math.random() < 0.5 ? 1 : -1;
  return flyby(run, {
    sprite: S.sleighFar, name: "sleigh-far", dir: d, ms: 9000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 11 - 5 * t }), // climbing away
    trail: ctx.phase === "night" ? { colour: "#ffe6a0", rear: 3 } : null,
  });
}

// ---- decorations: the tree, the rewards, the wrappings
// While the window plays the calendar's beat, the story's decorations leave
// as soon as the date moves past the lead-up / afterglow (midnight, a preview
// date), not only when the sequence in progress ends; a forced beat keeps them.
function keeper(run) {
  const now = () => { const b = seasonFor(run.owner); return b && b.id === "christmas" ? b : null; };
  const b0 = now(), real = !!b0 && b0.part === run.pick.part && b0.dayIndex === run.pick.dayIndex;
  return () => { if (!real) return true; const b = now(); return !!b && b.part !== "day"; };
}
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
const TREE_INSET = 10;
const lightsOn = (ctx) => !!ctx && (ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog");
// The tree of this window, on one wide card's top-right corner; data.stage
// is how far it is dressed. Its lights twinkle; at dusk, at night and in fog
// they glow.
function treeFor(run, stage) {
  if (run.xmTree) return run.xmTree.dead ? null : run.xmTree; // made once per window (gone: retired)
  const S = sprites(), all = DECOR.forPass(run.owner), cards = upperCards(all, 150);
  if (all.length < 2 || !cards.length) return null;
  const c = cards[Math.min(cards.length - 1, 1)];
  const sp = (box) => (box.ctx && box.ctx.family === "snow" ? S.treeSnow : S.tree);
  return (run.xmTree = run.decorate({
    id: "xmas-tree", keep: keeper(run), zone: "top-right", w: S.tree.w, h: S.tree.h, inset: TREE_INSET, sink: 3,
    data: { el: c.el, stage },
    pick: (list, d) => list.filter((k) => k.el === d.data.el),
    draw(box) {
      const s = sp(box), st = box.data.stage, glow = st >= 1 && lightsOn(box.ctx);
      box.el.innerHTML = `${glow ? `<div class="glow" style="width:${s.w + 30}px;height:${s.w + 30}px;left:-15px;top:${s.h - s.w - 30}px"></div>` : ""}`
        + `<div style="position:absolute;left:0;top:0;width:${s.w}px;height:${s.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${s.url}" width="${s.w * s.n}" height="${s.h}" style="transform:translateX(${-2 * st * s.w}px)"></div>`;
      if (st >= 1) {
        const img = box.el.querySelector("img"), at = (k) => ({ transform: `translateX(${-(2 * st + k) * s.w}px)`, easing: "steps(1,end)" });
        run.fx(img, [at(0), at(1), at(0)], { duration: lightsOn(box.ctx) ? 900 : 1400, iterations: Infinity });
      }
    },
    grow: (box) => run.fx(box.el, [{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)" }),
  }));
}
// Dress the tree one step further (a sparkle round it).
function dressTree(run, d, stage) {
  if (!d || d.dead || d.data.stage >= stage) return;
  d.data.stage = stage;
  DECOR.redraw(d);
  const box = [...d.boxes.values()][0];
  if (!box) return;
  run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.94)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  for (let i = 0; i < 3; i++) run.later(i * 180, () => puff(run, box.x + box.w / 2, box.y + 6 + i * 12, { parent: d.g, n: 6, spread: 30, colour: i === 0 && stage >= 3 ? "#ffe27a" : "#fff6c8" }));
}

// The rewards on cards the carollers have sung at: data.spots = [{ el (the
// card), frac (along its width), kind }]. Redrawn with the cards.
function rewardsFor(run) {
  if (run.xmRewards) return run.xmRewards.dead ? null : run.xmRewards;
  const S = sprites();
  return (run.xmRewards = run.decorate({
    id: "colinde-rewards", keep: keeper(run), zone: "top", h: S.rewards.h, inset: 6, sink: 2,
    data: { spots: [] },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const sp = S.rewards;
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(0, Math.min(box.w - sp.w, s.frac * box.card.width - 6 - sp.w / 2)));
        return `<div data-reward="${REWARD_KINDS[s.kind]}" style="position:absolute;left:${left}px;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-s.kind * sp.w}px)"></div>`;
      }).join("");
    },
  }));
}
// The fraction along card c where a reward may go near x (clear of the tree).
function rewardFrac(run, c, x) {
  let f = (x - c.left) / c.width;
  const t = run.xmTree;
  if (t && !t.dead && t.data.el === c.el) f = Math.min(f, 1 - (TREE_INSET + 48) / c.width);
  return Math.max(0.08, Math.min(0.92, f));
}
// A reward pops onto card c at x (a bounce and a sparkle).
function giveReward(run, c, x, kind) {
  const d = rewardsFor(run);
  if (!d || d.dead) return;
  d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, x), kind });
  DECOR.redraw(d);
  const box = d.boxes.get(c.el), el = box && box.el.lastElementChild;
  if (!el) return;
  run.fx(el, [{ transform: "translateY(-16px) scale(.5)", opacity: 0 }, { transform: "translateY(0) scale(1.15,.85)", opacity: 1, offset: 0.7 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, easing: "ease-out" });
  puff(run, box.x + parseFloat(el.style.left) + 9, box.y + 4, { parent: d.g, n: 5, spread: 20, colour: "#fff3b0" });
}
// The rewards already given on earlier days (n cards), at the window's start.
function earlierRewards(run, n) {
  if (!n || run.xmEarlier) return;
  run.xmEarlier = true;
  const d = rewardsFor(run), t = run.xmTree, cards = upperCards(DECOR.forPass(run.owner), 100);
  if (!d || d.dead) return;
  const pickFrom = cards.filter((c) => !(t && !t.dead && t.data.el === c.el)).concat(cards.filter((c) => t && !t.dead && t.data.el === c.el));
  pickFrom.slice(0, n).forEach((c, i) => d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, c.left + c.width * (0.2 + 0.15 * i)), kind: i % 3 }));
  DECOR.redraw(d);
}
// The wrappings of the opened presents, next to the tree (or on a card of their own).
function wrapsFor(run) {
  if (run.xmWraps) return run.xmWraps.dead ? null : run.xmWraps;
  const S = sprites(), t = run.xmTree, cards = upperCards(DECOR.forPass(run.owner), 100);
  const onTree = t && !t.dead && cards.find((c) => c.el === t.data.el && c.width >= 190);
  const c = onTree || cards.find((k) => !(t && !t.dead && t.data.el === k.el));
  if (!c) return null;
  return (run.xmWraps = run.decorate({
    id: "gift-wraps", keep: keeper(run), zone: onTree ? "top-right" : "top-left", w: S.wraps.w, h: S.wraps.h, inset: onTree ? TREE_INSET + S.tree.w + 2 : 14, sink: 2,
    data: { el: c.el },
    pick: (list, d) => list.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = `<img alt="" src="${S.wraps.url}" width="${S.wraps.w}" height="${S.wraps.h}">`; },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Decorations of the window, made on its first sequence (and today's step of
// the tree added once, with a sparkle, a moment later).
async function setTheScene(run, p) {
  if (p.tree == null) return;
  const t = treeFor(run, p.tree > 0 && !run.xmTree ? p.tree - 1 : p.tree);
  earlierRewards(run, p.rewards);
  if (p.wraps) wrapsFor(run);
  if (t && t.data.stage < p.tree && (await run.sleep(1600))) dressTree(run, t, p.tree);
}

// ---- the troupe: several characters on the card tops together
// cardPass (core/70-toolkit.js) runs one character; a troupe walks together,
// stops on cards and jumps from card to card one after the other. Same
// rules: card-tied (data-sf-tied), a scroll / resize / dialog (run.halt) ends
// it at once with a hop-out of everyone, footprints in the snow caps and a
// puff on landing; without two cards the actors stroll along the bottom edge
// (data-sf-fixed). (After ignat's cast/onCards; PROMOTE candidate.)
const PAD = 22, GAP = 26;
function troupe(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: 4, speed: o.speed || 62, cycle: o.cycle || 480, who: o.who, strips: null };
    if (o.dress) o.dress(el, a);
    a.strips = el.querySelectorAll("img.st");
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const a = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(a);
    a.finished.then(() => {
      live.delete(a);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      a.cancel();
      res(true);
    }, () => { live.delete(a); res(false); });
  });
  C.wait = async (ms) => (await run.sleep(ms)) && !C.halted && !run.dead;
  // frame -1 = the walk cycle; { from, n, ms } = a cycle over frames from…from+n-1
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame === -1) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else if (typeof frame === "object") {
        const k = (f) => ({ transform: `translateX(${-f * a.w}px)` });
        a.walk.push(run.fx(img, [k(frame.from), k(frame.from + frame.n)], { duration: frame.ms, easing: `steps(${frame.n})`, iterations: Infinity }));
      } else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  C.walk = (a, g, x1) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / a.speed) * 1000, step = a.cycle / 2;
    if (ms < 30) { C.pose(a, 6, d); return Promise.resolve(!C.halted && !run.dead); }
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms).then((ok) => { if (ok) C.pose(a, 6, d); return ok; });
  };
  C.jump = (a, x1, y1, lift, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, 4, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1300, 420 + dist * 0.7));
  };
  C.land = (a, g) => {
    C.pose(a, 6);
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    a.x = x;
    a.y = g.y;
    C.pose(a, 4, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const a of live) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  // run.halt() (scroll, resize, dialog) only flags run.halted for us: look every 40 ms.
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs null
// without two usable cards (then the actors are fixed to the screen).
// Resolves true if it played to the end.
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD + GAP, innerWidth, innerHeight, side);
  const C = troupe(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
// How far behind the leader each member walks: side by side, a little overlap.
const spacing = (widths) => widths.reduce((o, w, k) => (k ? [...o, o[k - 1] + (widths[k - 1] + w) / 2 - 4] : [0]), []);
// Where a member stands (off px behind the leader at x, walking d on leg g), kept on the card.
function slot(g, x, off, d) {
  const lo = g.c.l + PAD, hi = g.c.r - PAD;
  return Math.max(lo, Math.min(hi, x - d * off));
}
// Everyone walks to their place behind the leader at x (together).
const walkAll = (C, team, g, x, d) => Promise.all(team.map((a) => C.walk(a, g, slot(g, x, a.off, d)))).then((r) => r.every(Boolean));
// The troupe's walk along the route; stop(g, x, d, i) on the legs in stopAt.
// The leader lands ahead so the others fit behind; they jump one after the other.
async function troupeRoute(run, C, team, legs, o) {
  const n = team.length, first = legs[0], offs = spacing(team.map((a) => a.w));
  team.forEach((a, k) => { a.off = offs[k]; });
  let d = Math.sign(first.x1 - first.x0) || o.side;
  const ahead = (g, dd) => g.x0 + dd * Math.min(offs[n - 1], Math.abs(g.x1 - g.x0));
  let lead = ahead(first, d);
  const drops = team.map((a, k) => run.sleep(k * 260).then((ok) => ok && C.drop(a, first, slot(first, lead, a.off, d), d)));
  if (!(await Promise.all(drops)).every(Boolean)) return false;
  for (let i = 0; i < legs.length; i++) {
    const g = legs[i];
    d = Math.sign(g.x1 - g.x0) || d;
    if (o.stopAt.includes(i)) {
      const xs = lead + (g.x1 - lead) * (0.45 + Math.random() * 0.2);
      if (!(await walkAll(C, team, g, xs, d))) return false;
      if (o.slip === i && !(await slipOne(run, C, team[n - 1], g, d))) return false;
      if (!(await o.stop(g, xs, d, i))) return false;
      lead = xs;
    } else if (o.slip === i) {
      const xs = lead + (g.x1 - lead) * 0.4;
      if (!(await walkAll(C, team, g, xs, d)) || !(await slipOne(run, C, team[n - 1], g, d))) return false;
      lead = xs;
    }
    if (!(await walkAll(C, team, g, g.x1, d))) return false;
    lead = g.x1;
    const next = legs[i + 1];
    if (!next) break;
    const dn = Math.sign(next.x1 - next.x0) || d, nl = ahead(next, dn);
    const jumps = team.map((a, k) => run.sleep(k * 220).then(async (ok) => {
      if (!ok || C.halted) return false;
      const x1 = slot(next, nl, a.off, dn);
      if (!(await C.jump(a, x1, next.y, 28 + Math.abs(x1 - a.x) * 0.15))) return false;
      C.land(a, next);
      return true;
    }));
    if (!(await Promise.all(jumps)).every(Boolean)) return false;
    lead = nl;
  }
  const exits = team.map((a, k) => run.sleep(k * 200).then((ok) => ok && C.exit(a, d)));
  return (await Promise.all(exits)).every(Boolean);
}
// Without cards: the troupe strolls along the bottom of the screen in a line.
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
async function troupeStroll(run, C, team, side) {
  const ms = Math.min(16000, ((innerWidth + 120) / 60) * 1000);
  const walks = team.map((a, k) => run.sleep(k * 420).then((ok) => {
    if (!ok) return false;
    C.pose(a, -1, side);
    return C.move(a.el, [bottomAt(a, side > 0 ? 0 : 1), bottomAt(a, side > 0 ? 1 : 0)], ms);
  }));
  return (await Promise.all(walks)).every(Boolean);
}
// One slip on the ice: the last one slides with arms out, wobbles, recovers.
async function slipOne(run, C, a, g, d) {
  C.pose(a, 5, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x1 = Math.max(g.c.l + PAD, Math.min(g.c.r - PAD, a.x + d * 30));
  const ok = await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x1, a.y)], 650, "cubic-bezier(.2,.7,.3,1)");
  a.x = x1;
  return ok && C.wait(250);
}

// ---- little effects around the actors
// The point (viewport px) at px, py of an actor's box (mirrored with it).
function at(a, lx, ly) {
  return { x: a.x - a.w / 2 + (a.d < 0 ? a.w - lx : lx), y: a.y - a.h + 2 + ly };
}
// … and at the centre of art pixel (px, py) of its frame (scale 2, outlined).
const spot = (a, px, py) => at(a, (px + 1) * 2 + 1, (py + 1) * 2 + 1);
// A note rises from x, y and fades (on the stage; card-tied, gone with the pass).
function note(run, C, x, y, i) {
  const S = sprites(), sp = i % 2 ? S.note2 : S.note1, el = run.actor(sp, "note");
  el.dataset.sfTied = "";
  const dx = (Math.random() - 0.5) * 26, at = (t) => ({ transform: `translate(${Math.round(x - sp.w / 2 + dx * t + 4 * Math.sin(t * 6))}px,${Math.round(y - sp.h - 34 * t)}px)`, opacity: t < 0.15 ? t / 0.15 : t > 0.7 ? (1 - t) / 0.3 : 1 });
  C.actors.push({ el, walk: [] }); // removed with the troupe
  C.move(el, Array.from({ length: 7 }, (_, k) => at(k / 6)), 1500 + Math.random() * 400, "ease-out").then(() => el.remove());
}
// Breath in the cold: a small white cloud at the mouth.
const breath = (run, a, mouth) => { const p = spot(a, mouth[0] + 1, mouth[1]); puff(run, p.x, p.y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650 }); };

// ---- the carollers (lead)
const MOUTH = [8, 5]; // a child's mouth (art px of a still frame)
// The star's wear position on the child: its pole's foot in the front hand.
const STAR_AT = [(10 - STAR_FOOT[0]) * 2, (8 - STAR_FOOT[1]) * 2 + 2];
function caroller(run, C, S, who, look) {
  const dr = dressFor(who, look);
  return C.actor(S[dr.key], who === "star" ? "steaua" : "caroller", {
    who,
    speed: 58, cycle: 520,
    dress: (el, a) => {
      if (dr.star) {
        a.star = run.wear(el, S[dr.star], STAR_AT[0], STAR_AT[1], "steaua");
        a.star.style.transformOrigin = `${(STAR_FOOT[0] + 1.5) * 2}px ${(STAR_FOOT[1] + 1) * 2}px`;
        if (look.glow) a.starGlow = run.glow(el.fl, 74, STAR_AT[0] + 15, STAR_AT[1] + 15);
      }
      if (dr.umbrella) LOOKS.dress(run, el, look, { umbrella: [4, -16] });
    },
  });
}
// The song at a card: mouths open, notes rise, the star sways and twinkles;
// breath clouds in the cold. Shorter in a storm.
async function sing(run, C, team, look, ctx, ms) {
  const cold = ctx.band === "freezing" || ctx.band === "cold";
  team.forEach((a, k) => C.pose(a, { from: 6, n: 2, ms: 560 + k * 40 }));
  const star = team.find((a) => a.star);
  if (star) run.fx(star.star, [0, -12, 0, 12, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1400, iterations: Math.ceil(ms / 1400), easing: "ease-in-out" });
  if (star && star.starGlow) run.fx(star.starGlow, [{ opacity: 0.7 }, { opacity: 1 }, { opacity: 0.7 }], { duration: 700, iterations: Math.ceil(ms / 700) });
  for (let t = 0, i = 0; t < ms; t += 420, i++) {
    const a = team[i % team.length], m = spot(a, MOUTH[0] + 1, MOUTH[1] - 2);
    if (i % 2 === 0) note(run, C, m.x + a.d * 4, m.y, i);
    if (cold && i % 3 === 1) breath(run, a, MOUTH);
    if (star && i % 2 === 1) { const p = at(star, STAR_AT[0] + 15 + (Math.random() - 0.5) * 16, STAR_AT[1] + 15 + (Math.random() - 0.5) * 16); puff(run, p.x, p.y, { n: 3, spread: 14, colour: "#fff3a8", ms: 500 }); }
    if (!(await C.wait(420))) return false;
  }
  team.forEach((a) => C.pose(a, 6));
  return C.wait(200);
}
// One sequence of the lead-up: the carollers come over the cards, sing at
// one or two cards and the cards get their rewards.
async function carols(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.xmSide = -(run.xmSide || -1);
  const side = run.xmSide, songMs = look.hurry ? 1700 : 3400;
  await onCards(run, side, async (C, legs) => {
    const team = p.team.map((who) => caroller(run, C, S, who, look));
    if (!legs) return troupeStroll(run, C, team, side);
    const rewarded = new Set(run.xmRewards ? run.xmRewards.data.spots.map((s) => s.el) : []);
    const fresh = legs.map((g, i) => i).filter((i) => !rewarded.has(legs[i].c.el));
    const order = (fresh.length ? fresh : legs.map((g, i) => i)).sort(() => Math.random() - 0.5);
    const stopAt = order.slice(0, Math.min(p.stops, legs.length)).sort((a, b) => a - b);
    const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0);
    const slip = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
    return troupeRoute(run, C, team, legs, {
      side, stopAt, slip,
      stop: async (g, x, d) => {
        if (!(await sing(run, C, team, look, ctx, songMs))) return false;
        if (!rewarded.has(g.c.el)) { rewarded.add(g.c.el); giveReward(run, g.c, x + d * 20, Math.floor(Math.random() * 3)); }
        team.forEach((a) => run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-8px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 380, delay: 200 + Math.random() * 200, easing: "ease-out" }));
        return C.wait(700);
      },
    });
  });
}

// ---- the dancers (after)
function dancer(run, C, S, who, look) {
  const dr = dressFor(who, look);
  const speed = who === "ursul" ? 52 : who === "capra" ? 64 : 58, cycle = who === "ursul" ? 640 : who === "capra" ? 420 : 520;
  return C.actor(S[dr.key], who, {
    who, speed, cycle,
    dress: (el) => { if (dr.umbrella) LOOKS.dress(run, el, look, { umbrella: [4, -16] }); if (look.glow && who === "drum") run.glow(el.fl, 64, 14, 18); },
  });
}
// The dance at a card: the drum beats, the goat clacks its jaw, hops and
// spins, the bear stomps and turns round (and shakes off the rain).
async function dance(run, C, team, look, ctx, ms) {
  const k = look.hurry ? 0.75 : 1, wet = ctx.family === "rain" || ctx.family === "storm", cold = ctx.band === "freezing" || ctx.band === "cold";
  for (const a of team) {
    if (a.who === "drum") C.pose(a, { from: 6, n: 2, ms: 360 * k });
    else if (a.who === "capra") C.pose(a, { from: 6, n: 2, ms: 300 * k });
    else C.pose(a, { from: 6, n: 2, ms: 800 * k });
  }
  const spin = (a, ms2) => run.fx(a.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)", offset: 0.25 }, { transform: "scaleX(1)", offset: 0.5 }, { transform: "scaleX(-1)", offset: 0.75 }, { transform: "scaleX(1)" }], { duration: ms2, easing: "linear" });
  const hop = (a, hgt, ms2) => run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: `translateY(${-hgt}px)`, offset: 0.45 }, { transform: "translateY(0)" }], { duration: ms2, easing: "ease-out" });
  for (let t = 0, i = 0; t < ms; t += 360 * k, i++) {
    for (const a of team) {
      if (a.who === "drum") {
        if (i % 2 === 0) { const p = spot(a, 11, 8); puff(run, p.x, p.y, { n: 2, spread: 10, colour: "#ffe08a", ms: 300 }); }
        if (i % 3 === 0) { const m = spot(a, MOUTH[0] + 1, MOUTH[1] - 3); note(run, C, m.x, m.y, i); }
      } else if (a.who === "capra") {
        if (i % 2 === 0) hop(a, 9, 330 * k);
        if (i % 4 === 1) { const p = spot(a, 12, 9); puff(run, p.x, p.y, { n: 3, spread: 12, colour: "#ffd84a", ms: 380 }); } // the bells
        if (i === 5) spin(a, 700 * k);
      } else {
        if (i % 2 === 0) run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.1,.9)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 300, easing: "ease-out" });
        if (i === 3) hop(a, 12, 520 * k);
        if (i === 6) spin(a, 900 * k);
        if (wet && i === 1) { run.fx(a.el.sq, [0, -9, 9, -7, 7, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }); const p = spot(a, 8, 8); puff(run, p.x, p.y, { n: 9, spread: 44, colour: "#9ad0ff", ms: 520 }); }
        if (cold && i % 4 === 2) breath(run, a, [9, 7]);
      }
    }
    if (!(await C.wait(360 * k))) return false;
  }
  team.forEach((a) => C.pose(a, 6));
  return C.wait(300);
}
async function dancers(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.xmSide = -(run.xmSide || -1);
  const side = run.xmSide, danceMs = look.hurry ? 2200 : 3600;
  const ok = await onCards(run, side, async (C, legs) => {
    // the costumes go first, the drummer behind them
    const team = p.team.slice(1).map((who) => dancer(run, C, S, who, look)).concat([dancer(run, C, S, p.team[0], look)]);
    if (!legs) return troupeStroll(run, C, team, side);
    const idx = legs.map((g, i) => i).sort(() => Math.random() - 0.5);
    const stopAt = idx.slice(0, Math.min(p.stops, legs.length)).sort((a, b) => a - b);
    const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0);
    const slip = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
    return troupeRoute(run, C, team, legs, { side, stopAt, slip, stop: () => dance(run, C, team, look, ctx, danceMs) });
  });
  if (ok && p.far && !run.xmHome && (await run.sleep(1500))) {
    run.xmHome = true;
    await sleighHome(run, ctx);
  }
}

// ---- one sequence
async function christmas(run, ctx) {
  const p = plan(ctx);
  if (p.show === "santa") {
    if (p.tree != null && (await run.settle(1500))) setTheScene(run, p);
    return santaShow(run, ctx);
  }
  if (!(await run.settle(1500))) return;
  await setTheScene(run, p);
  if (p.show === "carols") await carols(run, ctx, p);
  else await dancers(run, ctx, p);
  await run.sleep(1200);
}

defineSeason({
  id: "christmas",
  name: "Christmas",
  date: DATE.fixed(12, 25),
  parts: { lead: { days: 4 }, after: { days: 3 } },
  snowCaps: true,
  play: christmas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "Santa", select: '[data-sf-actor="santa"]' },
    flyby: { name: "sleigh", select: '[data-sf-actor="sleigh"]' },
  },
  internals: {
    UPPER, UPPER_B, PASS, SANTA, SNOW_ON, SHADES, overlay, SLEIGH, GIFT, gift, ART, sprites, santaPass, sleighPass,
    XM_PAL, KID_UP, kid, KIDS, drummer, STEAUA, STEAUA_WET, STAR_FOOT, STAR_AT, CAPRA, CAPRA_SNOW, BEAR, BEAR_SNOW,
    TREE, TREE_SNOW, TREE_STAGES, LIGHTS, REWARDS, REWARD_KINDS, WRAPS, plan, santaNight, dressFor, slot, spacing, CAROLLERS, DANCERS,
  },
});
} // end of season christmas

// ==== season dragobete (src/seasons/dragobete.js) ====
{ // a block: names declared in this season stay local to it
// dragobete: Dragobete, 24 Feb (lead-up 22–23: two great tits call from card to card and hop closer while snowdrops sprout and a lad picks them; the day: the birds build a nest twig by twig, the lad gives the snowdrops to a girl and they walk the cards hand in hand, pairs of birds fly over; afterglow 25–26: the pair keeps the nest, food then eggs, among snowdrops and crocuses in bloom)
//
// Dragobete is the Romanian folk day of love and the herald of spring: the
// day birds choose their mates and start their nests, and young people go out
// to pick the first flowers ("Dragobetele sărută fetele"). A folk, not a
// religious, celebration. Dragobete himself is played by a lad in folk
// costume (lamb's-wool căciulă, white shirt with red embroidery, sheepskin
// vest, red sash, opinci) and his sweetheart wears an embroidered ie, a fotă
// and a flower in her braid. Kept sweet and innocent: snowdrops, holding
// hands, one kiss on the cheek and a few small hearts at that moment only
// (this is not a Valentine's card).
//
// The birds, the nest, the flowers and the meeting are card decorations
// (run.decorate: they fade on scroll and come back where they were); the lad
// and the couple walk the cards (cardPass); the flock of pairs and the
// butterflies are fixed to the screen (flyby). Weather: snow (snowdrops push
// through the caps, the birds fluff up, snow on hats), rain (one umbrella for
// the two, the birds shelter under a card's bottom edge), freezing (the birds
// huddle, breath puffs), sunny and mild (brimstone butterflies), night (the
// birds asleep under a few twinkling stars), wind (a twig blows off the nest
// and the bird fetches it back).

// ---- art
const DR_PAL = {
  ...PAL,
  h: "#3d3436", // căciulă (lamb's wool)
  j: "#7f8f3c", // tit: olive back
  z: "#8193aa", // tit: blue-grey wing, beak
  f: "#efdc86", // the hen's paler breast
  i: "#8fd463", // fresh green shoot
  c: "#8a5fd0", // crocus
  q: "#c8acf2", // crocus, light
  m: "#f3a6b6", // a blush
  t: "#9a6c3c", // twig
  x: "#5f4126", // twig, dark
};
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
// Replace characters in the given rows (all rows when rows is omitted).
const recolour = (rows, map, only) => rows.map((r, i) => (only && !only.includes(i) ? r : [...r].map((ch) => map[ch] || ch).join("")));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = blank(W, f.length + 2).map((r) => [...r]);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return g.map((r) => r.join(""));
  });
}

// The lad (Dragobete), 13 × 18, facing right: căciulă, white shirt with red
// embroidery, sheepskin vest, red sash, white trousers, opinci.
const LAD_UP = padTo([
  "....hhhh....", "...hkhhkh...", "...hhkhhh...", "...hkhhkh...", "..hhhhhhhh..", "..aassssss..", "..asssssks..", "...ssssssss.",
  "....sssss...", "...lwrrwl...", "..llwwwwll..", ".wllwwrwllw.", ".wllwwwwllw.", ".s.rrrrrr.s.", "...wwwwww...",
], 13);
const LAD_LEGS = [
  ["...ww..ww....", "..ww....ww...", ".bbb....bbb.."], ["....wwww.....", "....wwww.....", "....bbbbb...."],
  ["...ww..ww....", "...ww...ww...", "..bbb...bbb.."], ["....wwww.....", "....ww.w.....", "....bbbbb...."],
  ["..ww....ww...", ".ww......ww..", ".bb......bb.."], ["..ww....ww...", ".ww......ww..", "bb........bb."],
];
const LAD_JUMP = { 8: ".s..sssss.s..", 9: ".w.lwrrwl.w..", 10: ".wllwwwwllw..", 11: "..llwwrwll...", 12: "..llwwwwll...", 13: "...rrrrrr...." };
const LAD_SLIP = { 11: "wwllwwrwllww.", 12: "s.llwwwwll.s.", 13: "...rrrrrr...." };
const ladFrames = (up = LAD_UP) => LAD_LEGS.map((legs, f) => [...fr(up, f === 4 ? LAD_JUMP : f === 5 ? LAD_SLIP : {}), ...legs]);
const LAD = ladFrames();

// The girl, 12 × 18, facing right: braid with a red flower, embroidered ie,
// red sash, dark fotă with red stripes, opinci.
const GIRL_UP = [
  "............", "............", "....aaaa....", "...aaaaaa...", "..raaaaaaa..", "..aassssss..", "..aassssks..", ".a.sssssss..",
  ".a..sssss...", ".a.wwrrww...", "..wrwwwwrw..", "..wrwwwwrw..", ".s..rrrr..s.", "...kkrkkk...", "..kkkrkkkk..",
  "..kkrkkkrk..",
];
const GIRL_LEGS = [
  ["...s....s...", "..bb....bb.."], ["....ss.s....", "....bbbb...."], ["....s..s....", "...bb..bb..."], ["....s.ss....", "....bbbb...."],
  ["..s......s..", ".bb......bb."], [".s........s.", "bb........bb"],
];
const GIRL_STAND = [...GIRL_UP, "...ss..ss...", "..bbb..bbb.."];
// Snowdrops: a posy (5 × 6) with a red thread, and its small form (3 × 4).
const POSY = [".n.n.", "nnnnn", "n.n.n", ".eie.", ".rer.", "..e.."];
const POSY_SIZES = [
  [".....", ".....", "..n..", "..e..", "..e..", "..e.."],
  [".....", ".n...", "nnn.n", "..enn", "..e..", "..e.."],
  POSY,
];
const MINI_POSY = [".n.", "nnn", ".e.", ".e."];

// The lad at the meeting, 17 × 18: walking with the posy (0–3), offering it
// with his arm out (4), leaning in for the kiss on the cheek (5).
const SUITOR = (() => {
  const w = 17, base = LAD.slice(0, 4).map((f) => stamp(padTo(f, w), POSY, 9, 8));
  const give = stamp(padTo([...fr(LAD_UP, { 11: ".wllwwrwllwww", 12: ".wllwwwwll..s", 13: ".s.rrrrrr...." }), ...LAD_LEGS[0]], w), POSY, 11, 7);
  const lean = padTo([...stamp(blank(13, 9), LAD_UP.slice(0, 9), 1, 0), ...LAD_UP.slice(9), ...LAD_LEGS[0]], w);
  return [...base, give, lean];
})();
// The girl at the meeting, 12 × 18: waiting (0), holding the posy (1), eyes
// shut with a blush after the kiss (2).
const MAIDEN = [
  GIRL_STAND,
  stamp(fr(GIRL_STAND, { 12: "....rrrr.s.." }), POSY, 7, 7),
  stamp(fr(GIRL_STAND, { 6: "..aassssas..", 7: ".a.sssmssss.", 12: "....rrrr.s.." }), POSY, 7, 7),
];

// The two hand in hand, 25 × 18: him on the left, her on the right with the
// small posy in her free hand; 4 walk frames, jump, slip.
const COUPLE = LAD.map((lad, f) => {
  const girl = [...GIRL_UP.map((r, y) => (f === 5 && y === 12 ? ".s..rrrr...s" : r)), ...GIRL_LEGS[f === 4 ? 4 : f === 5 ? 5 : (f + 2) % 4]];
  const ladF = f === 4 ? [...LAD_UP, ...LAD_LEGS[4]] : f === 5 ? [...fr(LAD_UP, { 11: "wwllwwrwllw..", 12: "s.llwwwwllw..", 13: "...rrrrrr.s.." }), ...LAD_LEGS[5]] : lad;
  let rows = stamp(stamp(blank(25, 18), ladF), girl, 11, 0);
  rows = stamp(rows, MINI_POSY, 21, 9);
  return rows.map((r, y) => (y === 13 ? r.slice(0, 11) + "s" + r.slice(12) : r)); // the joined hands
});

// The great tits, 10 × 9, facing right: cock (bold black stripe) and hen
// (paler breast, thin stripe). Frames: sit, sing, wings up, wings down,
// fluffed up, asleep.
const TIT = [
  ["..........", ".....kkk..", "....kkknk.", "....nnnkkz", "..jjjnnkk.", ".jjzzzykyy", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
  [".....kkk..", "....kkknkz", "....nnnkk.", "....nnnkkz", "..jjjnnkk.", ".jjzzzykyy", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
  ["...z......", "..zz.kkk..", "..zzkkknk.", "...znnnkkz", "..jjjnnkk.", ".jjjjjykyy", "jj..yyykyy", "j....yyyy.", ".........."],
  ["..........", ".....kkk..", "....kkknk.", "....nnnkkz", "..jjjnnkk.", ".jjjjjykyy", "jjzzzyykyy", "j.zzz.yyy.", "...z......"],
  ["..........", "..........", ".....kkk..", "...jkkknk.", "..jjnnnkkz", ".jjzznnkky", "jjzzzzykyy", "jjzzzyykyy", "j..yyyyyy."],
  ["..........", "..........", ".....kkk..", "...jkkkkk.", "..jjnnnkk.", ".jjzznnkky", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
];
const SIT = 0, SING = 1, FLAP = 2, FLUFF = 4, SLEEP = 5;
const HEN = TIT.map((f) => recolour(recolour(f, { y: "f" }), { k: "f" }, [6, 7]));
// A twig in the beak (7 × 3) and a caterpillar for the sitting bird (4 × 2).
const TWIG = ["t......", ".tttxt.", "......t"];
const GRUB = [".ii.", "i..i"];
// A little branch under the birds when they shelter under a card (16 × 2).
const PERCH = ["tttxtttttxtttt..", "....t.....t....."];

// The nest, 16 × 8: built bottom-up in six stages (0–5); full with one
// egg (6) or two (7) peeking over the rim; the snowy form whitens the rim.
const NEST_FULL = [
  "................", "................", ".t...t....t...t.", "ttxtttxttxtttxtt", ".txxtxxtxxtxxtx.", "..ttxttxttxttt..", "...xtxxtxxtxt...", ".....tttttt.....",
];
const NEST = [
  ...[0, 1, 2, 3, 4, 5].map((s) => NEST_FULL.map((r, y) => (y < 7 - s ? ".".repeat(16) : r))),
  stamp(NEST_FULL, ["......gg........", ".....gggg......."]),
  stamp(NEST_FULL, ["......gg.gg.....", ".....ggggggg...."]),
];
const NEST_SNOW = NEST.map((f) => f.map((r, y) => (y === 2 || y === 3 ? r.replace(/t/g, "n") : r)));
const NEST_DONE = 5;

// Flowers, a cluster of 9 × 9: shoots (0), leaves (1), a bud (2), one
// snowdrop open (3), two open (4), a snowdrop and a crocus (5), picked:
// only the leaves left (6). Snowy: a little mound of snow round the stems.
const SHOOT = [".....", ".....", ".....", ".....", ".....", ".....", "..i..", ".ii..", ".ei.."];
const LEAF = [".....", ".....", ".....", "..i..", "..i..", ".ii..", ".iei.", "..i..", ".eie."];
const BUD = ["..ii.", ".i..i", ".n..i", ".n..i", "....i", "...ii", "..eei", "....i", "...ei"];
const DROP = ["..ii.", ".i..i", "nnn.i", "nnn.i", "n.n.i", "....i", "...ei", "..e.i", "...ei"];
const CROCUS = [".....", ".....", ".....", ".c.c.", "ccqcc", "cqyqc", ".ccc.", "..i..", ".eie."];
const cluster = (a, b) => stamp(stamp(blank(9, 9), a, 0, 0), b, 4, 0);
const FLOWERS = [
  cluster(SHOOT, SHOOT), cluster(LEAF, SHOOT), cluster(BUD, LEAF), cluster(DROP, mirror(BUD)), cluster(DROP, mirror(DROP)),
  cluster(DROP, CROCUS), cluster(LEAF, LEAF),
];
const FLOWERS_SNOW = FLOWERS.map((f) => fr(f, { 7: f[7].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 8: f[8].replace(/\./g, "n") }));
const PICKED = 6;
const pickable = (frame) => frame === 3 || frame === 4 || frame === 5;

// Small things: a note (4 × 5), a heart (5 × 4), a star (5 × 5).
const NOTE = [".nn.", ".n.n", ".n..", "nn..", "nn.."];
const HEART = ["rr.rr", "rmrrr", ".rrr.", "..r.."];
const STAR = ["..y..", ".yyy.", "yynyy", ".yyy.", "..y.."];
// A brimstone butterfly (the first of spring), 7 × 5: wings open, closed.
const BUTTERFLY = [
  ["yy...yy", "yfy.yfy", ".yykyy.", ".yy.yy.", "...k..."],
  ["...y...", "..yy...", "..yky..", "...yy..", "...k..."],
];
// Pairs of birds flying over, 42 × 14: three pairs, wings up and down.
const V_UP = ["k...k", ".k.k.", "..k.."], V_DOWN = ["..k..", ".k.k.", "k...k"];
const FLOCK = [V_UP, V_DOWN].map((a) => {
  const b = a === V_UP ? V_DOWN : V_UP;
  return [[0, 5], [15, 0], [29, 9]].reduce((g, [x, y]) => stamp(stamp(g, a, x, y + 2), b, x + 8, y), blank(42, 14));
});

const ART = {
  lad: { frames: LAD, pal: DR_PAL }, ladSnow: { frames: snowTop(LAD), ring: false },
  posy1: { frames: [POSY_SIZES[0]], pal: DR_PAL }, posy2: { frames: [POSY_SIZES[1]], pal: DR_PAL }, posy3: { frames: [POSY_SIZES[2]], pal: DR_PAL },
  suitor: { frames: SUITOR, pal: DR_PAL }, maiden: { frames: MAIDEN, pal: DR_PAL },
  couple: { frames: COUPLE, pal: DR_PAL }, coupleSnow: { frames: snowTop(COUPLE), ring: false },
  cock: { frames: TIT, pal: DR_PAL }, hen: { frames: HEN, pal: DR_PAL },
  twig: { frames: [TWIG], pal: DR_PAL }, grub: { frames: [GRUB], pal: DR_PAL }, perch: { frames: [PERCH], pal: DR_PAL },
  nest: { frames: NEST, pal: DR_PAL }, nestSnow: { frames: NEST_SNOW, pal: DR_PAL },
  flowers: { frames: FLOWERS, pal: DR_PAL }, flowersSnow: { frames: FLOWERS_SNOW, pal: DR_PAL },
  note: { frames: [NOTE], pal: DR_PAL }, heart: { frames: [HEART], pal: DR_PAL }, star: { frames: [STAR], scale: 1, pal: DR_PAL },
  butterfly: { frames: BUTTERFLY, pal: DR_PAL }, flock: { frames: FLOCK, pal: DR_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the outlined grids (px): the umbrella's top-left (its
// shaft ends in the lad's front hand / between the joined hands), the mouths
// (from the sprite's centre and top), the posy in the lad's hand.
const LAD_UMBRELLA = [4, -10], COUPLE_UMBRELLA = [6, -10], LAD_POSY = [16, 14];
const LAD_MOUTH = [[7, 16]], COUPLE_MOUTHS = [[-8, 16], [14, 18]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
// What the weather and daylight do to this story.
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm";
  return {
    fluff: ctx.family === "snow" || ctx.band === "freezing", // the birds fluff up
    huddle: ctx.band === "freezing", // and huddle together
    shelter: wet, // under a card's bottom edge
    sleep: ctx.phase === "night",
    wind: !wet && WINDY.has(ctx.condition),
    butterflies: (ctx.family === "clear" || ctx.family === "partly") && ["mild", "warm", "hot"].includes(ctx.band) && ctx.phase !== "night" && ctx.phase !== "dawn",
    flock: !wet && ctx.phase !== "night",
  };
}
// The flowers on the cards at the start of a window, one cluster per card.
function flowerPlan(part, dayIndex) {
  if (part === "lead") return dayIndex === 0 ? [0, 1, 3] : [1, 2, 3, 0, 4];
  if (part === "day") return [4, PICKED, 3];
  return dayIndex === 0 ? [4, 4, 3, 4] : [4, 5, 4, 5, 4, 5];
}
// How far the nest has come on the day by the time of day (it grows during the day).
const nestBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 3, dusk: 4, night: NEST_DONE })[phase] ?? 1;
// The birds' distance (in cards along the upper cards) at the start of a lead-up window.
const leadGap = (daysToDay, n) => Math.max(1, Math.min(n - 1, daysToDay >= 2 ? 5 : 2));
function plan(ctx) {
  const w = weatherOf(ctx), flowers = flowerPlan(ctx.part, ctx.dayIndex || 0);
  if (ctx.part === "lead") return { scene: "court", flowers, sing: !w.sleep, w };
  if (ctx.part === "day") return { scene: w.sleep ? "night" : "nest", flowers, nest: nestBase(ctx.phase), meet: !w.sleep, w };
  return { scene: w.sleep ? "night" : "brood", flowers, nest: NEST_DONE, eggs: (ctx.daysFromDay || 1) >= 2 ? 2 : 0, w };
}

// ---- helpers
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Room under a card's bottom edge to shelter in: on screen, and no card just below it.
function roomBelow(c, cards) {
  const b = c.top + c.height;
  return b < innerHeight - 50 && !cards.some((o) => o !== c && o.top > b - 2 && o.top < b + 46 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
// A sprite frame as html: a window of one frame over the strip.
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (a note, a heart).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Twinkling stars above a box (night).
function stars(run, box, n = 3) {
  const sp = sprites().star;
  for (let i = 0; i < n; i++) {
    const el = pix(sp, 4 + ((box.w - 14) * (i + 0.5)) / n + (i % 2 ? 6 : -6), -14 - (i % 2) * 12 - Math.random() * 6);
    box.el.appendChild(el);
    run.fx(el, [{ opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }], { duration: 1800 + i * 500, iterations: Infinity, easing: "ease-in-out", delay: -i * 600 });
  }
}
// Where an actor stands now (feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Follow an actor while it is on the stage: tick(pos, el) every ~100 ms.
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}

// ---- the flowers: one cluster per chosen card (a decoration)
const FRACS = [0.5, 0.42, 0.58, 0.46, 0.54, 0.5]; // mid-card: the birds keep to the ends
function flowersFor(run, frames, avoid) {
  const st = run.dg;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const S = sprites(), sp = S.flowers;
  const list = cards.slice(0, frames.length).map((c, i) => ({ el: c.el, frac: FRACS[i % FRACS.length], frame: frames[i] }));
  return (st.flowers = run.decorate({
    id: "snowdrops", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", k = snow ? S.flowersSnow : sp;
      box.el.style.overflow = "hidden";
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, s.frame, left, 0, "fl"));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        s.box = box.el.lastChild;
        s.k = k;
      }
    },
    // Sprouting: each cluster pushes up out of the card (through the snow).
    grow: (box) => [...box.el.children].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 1400, delay: 300 + box.i * 260 + i * 120, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(500 + box.i * 260, () => puff(run, box.x + parseFloat(el.style.left) + sp.w / 2, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 18 }));
    }),
  }));
}
// Some clusters come on by a stage (shoot → leaves → bud → open), with a pop.
function blossom(run, d, n) {
  if (!d || d.dead) return;
  const ready = d.data.spots.filter((s) => s.frame < 3).sort(() => Math.random() - 0.5).slice(0, n);
  for (const s of ready) {
    s.frame++;
    if (s.box && s.box.isConnected) {
      setFrame(s.box, s.k, s.frame);
      run.fx(s.box, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    }
  }
}
const spotAt = (d, pos, reach = 12) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);

// ---- the birds on separate cards (lead-up): a decoration with one box per card
// The birds' perches: the upper cards in a band (the top-most row of
// platforms, whose tops may differ a little), left to right, so "one card
// closer" is closer on screen.
function birdRow(cards) {
  const U = upperCards(cards);
  return U.length ? U.filter((c) => c.top <= U[0].top + 80).sort((a, b) => a.left - b.left) : U;
}
const birdSp = (who) => sprites()[who];
function birdFrame(data) { return data.sleep ? SLEEP : data.fluff ? FLUFF : SIT; }
function birdsFor(run, p) {
  const st = run.dg, w = p.w, key = `${w.shelter}|${w.fluff}|${w.sleep}`;
  if (st.birds && !st.birds.dead && st.birds.data.key === key) return st.birds;
  const old = st.birds && !st.birds.dead ? st.birds : null, all = birdRow(DECOR.forPass(run.owner));
  // In rain they shelter under cards that have room below; without two such cards they sit tight, fluffed up.
  const dry = all.filter((c) => roomBelow(c, DECOR.cards)), under = w.shelter && dry.length >= 2 && (!old || old.data.birds.every((b) => dry.some((c) => c.el === b.el)));
  const U = under ? dry : all;
  if (U.length < 2) return null;
  let list;
  if (old) { list = old.data.birds; DECOR.retire(old); }
  else {
    const gap = leadGap(run.ctx().daysToDay, U.length);
    list = [{ who: "cock", el: U[0].el, frac: 0.9, face: 1 }, { who: "hen", el: U[gap].el, frac: 0.1, face: -1 }];
  }
  const sp = birdSp("cock"), P = sprites().perch;
  return (st.birds = run.decorate({
    id: "tits", zone: under ? "bottom" : "top", h: sp.h + (under ? P.h : 0), inset: 8, sink: under ? -2 : 2,
    data: { birds: list, key, fluff: w.fluff || w.shelter, sleep: w.sleep, under },
    pick: (cards, d) => cards.filter((c) => d.data.birds.some((b) => b.el === c.el)),
    draw(box) {
      for (const b of box.data.birds) {
        if (b.el !== box.card.el) continue;
        const k = birdSp(b.who), left = Math.round(b.frac * (box.w - k.w));
        if (box.data.under) box.el.insertAdjacentHTML("beforeend", frameHtml(P, 0, Math.max(0, Math.min(box.w - P.w, left - 4)), k.h - 4));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, birdFrame(box.data), left, 0, "bird", b.face < 0));
        b.node = box.el.lastChild;
        b.x = box.x + left;
        b.y = box.y;
      }
      if (box.data.sleep) stars(run, box, 2);
    },
    grow: (box) => box.el.querySelectorAll(".bird").forEach((el) => run.fx(el, [{ transform: "translate(-30px,-40px)", opacity: 0 }, { transform: "translate(0,0)", opacity: 1 }], { duration: 900, easing: "ease-out", fill: "backwards" })),
  }));
}
// One bird sings: head up, a note or two from its beak.
async function sing(run, d, b) {
  if (!d || d.dead || !b.node || !b.node.isConnected) return run.sleep(900);
  const k = birdSp(b.who), box = b.node.parentNode;
  setFrame(b.node, k, SING);
  const bx = parseFloat(b.node.style.left) + (b.face > 0 ? k.w - 4 : 4);
  rise(run, box, sprites().note, bx, 4, { dx: b.face * 12, up: 26 });
  rise(run, box, sprites().note, bx, 4, { dx: b.face * 20, up: 34, delay: 380 });
  const ok = await run.sleep(900);
  if (b.node && b.node.isConnected) setFrame(b.node, k, birdFrame(d.data));
  return ok;
}
// One bird hops (flies a little arc) one card closer to the other.
async function hopCloser(run, d, mover, other) {
  const U = birdRow(DECOR.cards).filter((c) => !d.data.under || roomBelow(c, DECOR.cards));
  const i = U.findIndex((c) => c.el === mover.el), j = U.findIndex((c) => c.el === other.el);
  if (i < 0 || j < 0 || Math.abs(i - j) <= 1) return run.sleep(600);
  const to = U[i + Math.sign(j - i)], frac = j > i ? 0.1 : 0.9;
  const z = zoneBox(d, to), k = birdSp(mover.who);
  if (mover.node && mover.node.isConnected && z) {
    const tx = z.x + Math.round(frac * (z.w - k.w)) - mover.x, ty = z.y - mover.y;
    const kf = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return { transform: `translate(${tx * t}px,${ty * t - (40 + Math.abs(tx) * 0.12) * 4 * t * (1 - t)}px)` }; });
    const img = mover.node.querySelector("img");
    if (tx < 0 !== mover.face < 0) mover.node.firstChild.style.transform = tx < 0 ? "scaleX(-1)" : "";
    run.fx(img, [{ transform: `translateX(${-FLAP * k.w}px)` }, { transform: `translateX(${-(FLAP + 2) * k.w}px)` }], { duration: 180, iterations: Infinity, easing: "steps(2)" });
    run.fx(mover.node, kf, { duration: 900, easing: "ease-in-out", fill: "forwards" });
  }
  const ok = await run.sleep(950);
  mover.el = to.el;
  mover.frac = frac;
  mover.face = Math.sign(j - i) || mover.face;
  DECOR.redraw(d);
  return ok;
}

// ---- the nest (the day and after): a decoration on one card, with the pair
const NBOX_W = 84;
function nestFor(run, p) {
  const st = run.dg, w = p.w, key = `${w.shelter}`;
  if (st.nest && !st.nest.dead && st.nest.data.key === key) return st.nest;
  const old = st.nest && !st.nest.dead ? st.nest : null;
  const S = sprites(), sp = S.nest, bird = S.cock;
  let data;
  const U = upperCards(DECOR.forPass(run.owner), 120);
  if (old) { data = { ...old.data, key }; DECOR.retire(old); }
  else {
    // In rain it goes under a card with room below if there is one.
    const free = w.shelter ? U.filter((c) => roomBelow(c, DECOR.cards)) : [];
    // Else a card in a lower row (the nest is tall: on the top row it would cover the header above).
    const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.6);
    const c = free[0] || low[0] || U[U.length > 1 ? 1 : 0];
    if (!c) return null;
    data = { key, el: c.el, stage: p.nest, eggs: p.eggs || 0, sitter: true, mate: p.scene === "night" || (p.scene === "nest" && p.nest >= NEST_DONE) ? "in" : "rim", hearted: p.nest >= NEST_DONE };
  }
  const card = U.find((c) => c.el === data.el), under = !!(w.shelter && card && roomBelow(card, DECOR.cards));
  Object.assign(data, { sleep: w.sleep, fluff: w.fluff || (w.shelter && !under), under, huddle: w.huddle });
  if (w.sleep || w.shelter) data.mate = "in"; // asleep, or sitting out the rain together
  return (st.nest = run.decorate({
    id: "nest", zone: under ? "bottom" : "centre-top", at: 0.72, w: NBOX_W, h: bird.h + sp.h - 2 + (under ? S.perch.h : 0), inset: 10, sink: under ? -2 : 3, data,
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawNest(run, box); },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  }));
}
// Positions inside the nest box (px): the nest, the sitter in it, the mate on the rim.
function nestSpots(box) {
  const S = sprites(), sp = S.nest, b = S.cock, nx = Math.round((box.w - sp.w) / 2), ny = b.h - 6;
  return { nx, ny, sit: [nx + 1, ny - b.h + 12], pair: [nx - 6, ny - b.h + 12], pair2: [nx + sp.w - b.w + 6, ny - b.h + 12], rim: [nx + sp.w - 8, ny - b.h + 7] };
}
function drawNest(run, box) {
  const S = sprites(), D = box.data, snow = box.ctx && box.ctx.family === "snow", sp = snow ? S.nestSnow : S.nest, P = nestSpots(box);
  // The eggs show only while the sitter stands up (they are under her otherwise).
  const f = D.stage < NEST_DONE ? D.stage : D.eggs && (D.reveal || !D.sitter) ? 5 + D.eggs : NEST_DONE, bf = birdFrame(D);
  let html = "";
  if (D.under) html += frameHtml(S.perch, 0, P.nx, P.ny + sp.h - 6);
  const together = D.mate === "in" && D.sitter;
  if (together) {
    html += frameHtml(S.cock, bf, P.pair[0], P.pair[1], "cock") + frameHtml(S.hen, bf, P.pair2[0], P.pair2[1], "hen", true);
  } else if (D.sitter) html += frameHtml(S.hen, bf, P.sit[0], P.sit[1], "hen");
  html += frameHtml(sp, f, P.nx, P.ny, "nst");
  if (D.mate === "rim") html += frameHtml(S.cock, bf, P.rim[0], P.rim[1], "cock", true);
  else if (D.mate === "in" && !D.sitter) html += frameHtml(S.cock, bf, P.sit[0], P.sit[1], "cock");
  box.el.innerHTML = html;
  // The sitters sit in the nest: the nest's front covers their feet.
  if (D.sleep) stars(run, box, 3);
}
const nestBox = (run) => firstBox(run.dg.nest);
// The mate flies in to the rim from off the card (with a twig or a grub), or out again.
async function flight(run, d, out, carry, side) {
  const box = firstBox(d), S = sprites(), k = S.cock;
  if (!box || DECOR.state !== "shown") return run.sleep(1500);
  const P = nestSpots(box), [rx, ry] = P.rim, far = [rx + side * Math.max(160, innerWidth * 0.25), ry - 110];
  const el = document.createElement("div");
  el.innerHTML = frameHtml(k, FLAP, 0, 0, "fly", side > 0);
  const node = el.firstChild;
  node.style.left = `${rx}px`;
  node.style.top = `${ry}px`;
  if (carry) node.insertAdjacentHTML("beforeend", frameHtml(carry, 0, side > 0 ? -6 : k.w - 6, 4));
  box.el.appendChild(node);
  const [fx, fy] = [far[0] - rx, far[1] - ry];
  const a = out ? [0, 0] : [fx, fy], b = out ? [fx, fy] : [0, 0];
  const kf = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return { transform: `translate(${a[0] + (b[0] - a[0]) * t}px,${a[1] + (b[1] - a[1]) * t - 30 * Math.sin(Math.PI * t)}px)`, opacity: out ? (t > 0.85 ? 0 : 1) : t < 0.15 ? t / 0.15 : 1 }; });
  const img = node.querySelector("img");
  run.fx(img, [{ transform: `translateX(${-FLAP * k.w}px)` }, { transform: `translateX(${-(FLAP + 2) * k.w}px)` }], { duration: 200, iterations: Infinity, easing: "steps(2)" });
  run.fx(node, kf, { duration: 1500, easing: out ? "ease-in" : "ease-out", fill: "forwards" });
  const ok = await run.sleep(1550);
  node.remove();
  return ok;
}
// A twig delivered: the nest grows by one stage.
async function bringTwig(run, d, side) {
  if (!d || d.dead || d.data.stage >= NEST_DONE) return true;
  const S = sprites();
  d.data.mate = "away";
  DECOR.redraw(d);
  if (!(await flight(run, d, false, S.twig, side))) return false;
  d.data.stage++;
  d.data.mate = d.data.huddle ? "in" : "rim"; // in the frost they huddle at once
  DECOR.redraw(d);
  const box = firstBox(d);
  if (box) {
    const P = nestSpots(box);
    puff(run, box.x + P.nx + 18, box.y + P.ny + 4, { parent: d.g, n: 5, spread: 22, colour: "#9a6c3c" });
    run.fx(box.el.querySelector(".nst"), [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.9)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    if (d.data.stage >= NEST_DONE && !d.data.hearted) { d.data.hearted = true; rise(run, box.el, S.heart, box.w / 2, P.ny - 8, { dx: 0, up: 40, ms: 2200 }); }
  }
  return run.sleep(1200);
}
// Wind: a twig blows off the nest; the bird goes after it and brings it back.
async function windTwig(run, d, side) {
  const box = firstBox(d), S = sprites();
  if (!box || d.data.stage < 2 || DECOR.state !== "shown") return true;
  const P = nestSpots(box), el = pix(S.twig, P.nx + 10, P.ny + 2);
  box.el.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${side * 90}px,-40px) rotate(${side * 300}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${side * 220}px,-20px) rotate(${side * 600}deg)`, opacity: 0 }], { duration: 1500, easing: "ease-out", fill: "forwards" });
  d.data.stage--;
  d.data.hearted = d.data.hearted && d.data.stage >= NEST_DONE;
  if (!(await run.sleep(400))) return false;
  if (d.data.mate !== "away") { d.data.mate = "away"; DECOR.redraw(d); if (!(await flight(run, d, true, null, side))) return false; }
  if (!(await run.sleep(500))) return false;
  return bringTwig(run, d, side);
}
// Food for the sitting bird: in, a peck, and away again (or stay and huddle when freezing).
async function bringFood(run, d, side, huddle) {
  if (!d || d.dead) return true;
  d.data.mate = "away";
  DECOR.redraw(d);
  if (!(await flight(run, d, false, sprites().grub, side))) return false;
  d.data.mate = "rim";
  DECOR.redraw(d);
  const box = firstBox(d), hen = box && box.el.querySelector(".hen"), S = sprites();
  if (hen) {
    setFrame(hen, S.hen, SING);
    if (!(await run.sleep(700))) return false;
    if (hen.isConnected) setFrame(hen, S.hen, birdFrame(d.data));
  }
  if (!(await run.sleep(1200))) return false;
  if (huddle) { d.data.mate = "in"; DECOR.redraw(d); return run.sleep(2500); }
  d.data.mate = "away";
  DECOR.redraw(d);
  return flight(run, d, true, null, side);
}
// The mate's errand this sequence: a twig or food; in wind it fetches a
// blown-off twig; in rain they sit it out together in the nest.
function tend(run, d, w, side, kind) {
  if (!d || d.dead) return true;
  if (w.shelter) return run.sleep(1800);
  if (w.wind) return windTwig(run, d, side);
  return kind === "twig" ? bringTwig(run, d, side) : bringFood(run, d, side, w.huddle);
}
// The sitting bird stands up a moment: the eggs show.
async function showEggs(run, d) {
  const box = firstBox(d), hen = box && box.el.querySelector(".hen");
  if (!hen) return run.sleep(500);
  const up = "translate(-12px,-12px)";
  run.fx(hen, [{ transform: "translate(0,0)" }, { transform: up, offset: 0.15 }, { transform: up, offset: 0.85 }, { transform: "translate(0,0)" }], { duration: 3000, easing: "ease-in-out" });
  if (!(await run.sleep(400))) return false;
  d.data.reveal = true;
  const nst = box.el.querySelector(".nst");
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, 5 + d.data.eggs); // same frame grid in snow
  if (!(await run.sleep(2100))) return false;
  d.data.reveal = false;
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, NEST_DONE);
  return run.sleep(700);
}

// ---- the meeting (the day): she waits on a card; he comes with the posy
function meetingFor(run, avoid) {
  const cards = upperCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  const c = cards.sort((a, b) => b.width - a.width)[0] || upperCards(DECOR.cards, 150).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  const S = sprites();
  return run.decorate({
    id: "meeting", zone: "top", h: S.suitor.h, inset: 10, sink: 2, data: { el: c.el, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawMeeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".maiden"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
// Where they stand in the meeting box (px): her, and him at the meeting point.
function meetSpots(box) {
  const S = sprites(), gx = Math.round(Math.min(box.w - S.maiden.w - 4, Math.max(S.suitor.w + 30, box.w * 0.62)));
  return { gx, meet: gx - S.suitor.w + 8, start: 0 };
}
// In rain he carries the umbrella, and holds it over her once he is there.
function umbrellaOn(el, x, y) {
  const u = sharedArt().umbrella;
  if (el) el.insertAdjacentHTML("beforeend", `<img alt="" data-look="umbrella" src="${u.url}" width="${u.w}" height="${u.h}" style="position:absolute;left:${x}px;top:${y}px">`);
}
function drawMeeting(run, box) {
  const S = sprites(), D = box.data, P = meetSpots(box), wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  if (D.stage === "together") {
    // Along the card to its end, then a hop down off it, fading.
    const t = Math.min(1, (performance.now() - D.t0) / D.ms), x0 = P.meet - 2, dx = Math.max(0, box.w - S.couple.w + 6 - x0);
    box.el.innerHTML = frameHtml(S.couple, 0, x0, 0, "pair");
    const el = box.el.firstChild, img = el.querySelector("img");
    if (wet) umbrellaOn(el, COUPLE_UMBRELLA[0], COUPLE_UMBRELLA[1]);
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.couple.w}px)` }], { duration: 640, iterations: Infinity, easing: "steps(4)" });
    const o1 = t < 0.82 ? (0.82 - t) / (1 - t) : 0, o2 = o1 + (1 - o1) * 0.5;
    run.fx(el, [{ transform: `translate(${dx * Math.min(1, t / 0.82)}px,0)`, opacity: 1 }, ...(o1 ? [{ transform: `translate(${dx}px,0)`, opacity: 1, offset: o1 }] : []),
      { transform: `translate(${dx + 22}px,-14px)`, opacity: 0.7, offset: o2 }, { transform: `translate(${dx + 40}px,12px)`, opacity: 0 }],
    { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
    return;
  }
  const gf = D.stage === "give" ? 1 : D.stage === "kiss" ? 2 : 0;
  let html = frameHtml(S.maiden, gf, P.gx, 0, "maiden", true);
  if (D.stage === "walk") {
    const t = Math.min(1, (performance.now() - D.t0) / D.ms);
    html += frameHtml(S.suitor, 0, P.start + (P.meet - P.start) * t, 0, "suitor");
    box.el.innerHTML = html;
    const el = box.el.querySelector(".suitor"), img = el.querySelector("img");
    if (wet) umbrellaOn(el, LAD_UMBRELLA[0], LAD_UMBRELLA[1]);
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.suitor.w}px)` }], { duration: 560, iterations: Infinity, easing: "steps(4)" });
    run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${(P.meet - P.start) * (1 - t)}px)` }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
    return;
  }
  if (D.stage !== "wait") html += frameHtml(S.suitor, D.stage === "give" ? 4 : 5, P.meet, 0, "suitor");
  box.el.innerHTML = html;
  if (wet && D.stage !== "wait") umbrellaOn(box.el.querySelector(".suitor"), 16, LAD_UMBRELLA[1]); // over both
}
async function meeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  // She waits and looks about; he jumps down onto the card's end and walks to her.
  if (!(await run.sleep(1600))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1500, ((meetSpots(box).meet - meetSpots(box).start) / 60) * 1000) : 2500;
  set("walk", walkMs);
  box = firstBox(d);
  const lad = box && box.el.querySelector(".suitor");
  if (lad) for (const part of lad.children) run.fx(part, [{ transform: "translateY(-60px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  // He offers the snowdrops; she takes them.
  set("give");
  if (!(await run.sleep(1500))) return false;
  // A kiss on the cheek, and a few small hearts: the one moment for them.
  set("kiss");
  box = firstBox(d);
  if (box) {
    const P = meetSpots(box);
    [[-6, 0], [6, 350], [0, 700]].forEach(([dx, delay]) => rise(run, box.el, S.heart, P.gx + 2, 0, { dx, delay, up: 36, ms: 2000 }));
  }
  if (!(await run.sleep(2200))) return false;
  // Hand in hand along the card and away.
  box = firstBox(d);
  const off = box ? Math.max(1500, ((box.w - sprites().couple.w - meetSpots(box).meet) / 45) * 1000 / 0.82) : 2500;
  set("together", off);
  if (!(await run.sleep(off))) return false;
  set("gone");
  DECOR.retire(d);
  return true;
}

// ---- characters on the cards
function dressUp(run, el, look, sp, umbrella, snowSp, glow) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, umbrella[0], umbrella[1], "umbrella");
  else if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow");
  if (look.glow) run.glow(el, glow, sp.w / 2, sp.h / 2);
}
function breath(run, cold, mouths) {
  let next = 0, i = 0;
  return (pos) => {
    if (!cold || performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    const m = mouths[i++ % mouths.length];
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}
// The lad's pass in the lead-up: he picks every open snowdrop he walks over.
function ladPass(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), fl = run.dg.flowers, posies = [];
  const p = cardPass(run, {
    sprite: S.lad, name: "lad", side, look,
    dress: (el) => {
      dressUp(run, el, look, S.lad, LAD_UMBRELLA, S.ladSnow, 100);
      for (const k of [S.posy1, S.posy2, S.posy3]) { const img = run.wear(el, k, LAD_POSY[0], LAD_POSY[1], "posy"); img.style.opacity = "0"; posies.push(img); }
    },
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="lad"]')].pop();
  let picked = Math.min(2, run.dg.posy || 0);
  const show = () => posies.forEach((img, i) => { img.style.opacity = i === Math.min(2, picked - 1) ? "1" : "0"; });
  show();
  const puffs = breath(run, ctx.band === "freezing", LAD_MOUTH);
  if (el) follow(run, el, (pos, e) => {
    puffs(pos);
    const s = spotAt(fl, pos);
    if (!s || !pickable(s.frame)) return;
    s.frame = PICKED;
    if (s.box && s.box.isConnected) setFrame(s.box, s.k, PICKED);
    puff(run, s.cx, s.top - 10, { parent: fl.g, n: 5, spread: 16, colour: "#ffffff" });
    run.fx(e.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.92)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    picked = run.dg.posy = (run.dg.posy || 0) + 1;
    show();
  });
  return p;
}
// The two hand in hand on the cards (the day and after).
function couplePass(run, ctx, side, slow) {
  const S = sprites(), look = LOOKS.of(ctx);
  const p = cardPass(run, {
    sprite: S.couple, name: "couple", side, look, speed: slow ? 42 : 60, cycle: slow ? 640 : 520,
    dress: (el) => dressUp(run, el, look, S.couple, COUPLE_UMBRELLA, S.coupleSnow, 130),
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="couple"]')].pop();
  if (el && ctx.band === "freezing") follow(run, el, breath(run, true, COUPLE_MOUTHS));
  return p;
}

// ---- fixed to the screen
function flock(run, d) {
  return flyby(run, {
    sprite: sprites().flock, name: "flock", dir: d, ms: 7000, frames: 2, frameMs: 260,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 13 + 3 * Math.sin(t * Math.PI) - 3 * t }),
  });
}
function butterfly(run, d) {
  return flyby(run, {
    sprite: sprites().butterfly, name: "butterfly", dir: d, ms: 11000, frames: 2, frameMs: 150,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 58 + 9 * Math.sin(t * Math.PI * 5) - 10 * t }), slope: () => 0,
  });
}

// ---- one sequence
async function dragobete(run, ctx) {
  const st = run.dg || (run.dg = { seq: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const extras = [];
  if (w.butterflies && st.seq % 2 === 1) extras.push(run.sleep(2500).then((ok) => ok && butterfly(run, -side)));

  if (p.scene === "court") {
    // The lead-up: shoots on the cards, two birds calling from card to card,
    // one hop closer each time; the lad picks the first snowdrops.
    const birds = birdsFor(run, p);
    const fl = flowersFor(run, p.flowers, []);
    if (st.seq > 1) blossom(run, fl, 1 + Math.floor(Math.random() * 2));
    if (birds && !(await run.sleep(1200))) return;
    if (birds && p.sing) {
      const [a, b] = st.seq % 2 ? birds.data.birds : [...birds.data.birds].reverse();
      if (!(await run.beats(() => sing(run, birds, a), 500, () => sing(run, birds, b), 400, () => hopCloser(run, birds, a, b), 400, () => sing(run, birds, a)))) return;
    } else if (!(await run.sleep(1500))) return;
    if (await run.settle(1500)) await ladPass(run, ctx, side);
  } else if (p.scene === "nest") {
    // The day: the nest grows twig by twig; she waits on a card and he comes
    // with the snowdrops (once a window); then they walk the cards hand in
    // hand while pairs of birds fly over.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (w.flock && (st.seq === 1 || st.seq % 2 === 0)) extras.push(run.sleep(st.seq === 1 ? 3000 : 6000).then((ok) => ok && flock(run, side)));
    if (!st.met) {
      st.met = true;
      const m = meetingFor(run, nest ? [nest.data.el] : []);
      if (m && !(await meeting(run, m))) return;
      if (!m && (await run.settle(1500))) await couplePass(run, ctx, side);
      if (!(await run.sleep(600)) || !(await tend(run, nest, w, -side, "twig"))) return;
    } else {
      if (!(await tend(run, nest, w, side, "twig"))) return;
      if (nest && nest.data.stage >= NEST_DONE && nest.data.mate !== "in") { nest.data.mate = "in"; nest.data.sitter = true; DECOR.redraw(nest); }
      if (await run.settle(1500)) await couplePass(run, ctx, side);
    }
  } else if (p.scene === "brood") {
    // Afterwards: the nest holds the pair, one sitting, one bringing food (and
    // on the second day, two eggs); snowdrops and crocuses in bloom; the two
    // stroll slowly.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (nest && nest.data.eggs && !(await showEggs(run, nest))) return;
    if (!(await tend(run, nest, { ...w, wind: w.wind && st.seq % 2 === 0 }, side, "food"))) return;
    if (await run.settle(1500)) await couplePass(run, ctx, side, true);
  } else {
    // Night: the pair asleep in the nest under a few stars; the two stroll home.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (!(await run.sleep(2500))) return;
    if (await run.settle(1500)) await couplePass(run, ctx, side, true);
  }
  await Promise.all(extras);
  await run.sleep(1200);
}

defineSeason({
  id: "dragobete",
  name: "Dragobete",
  date: DATE.fixed(2, 24),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: dragobete,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    flyby: { name: "the pairs of birds", select: '[data-sf-actor="flock"]' },
    decor: { name: "the nest", id: "nest", min: 1 },
  },
  internals: {
    ART, DR_PAL, LAD, GIRL_UP, SUITOR, MAIDEN, COUPLE, TIT, HEN, NEST, NEST_SNOW, FLOWERS, FLOWERS_SNOW, POSY, HEART, FLOCK, BUTTERFLY,
    SIT, SING, FLAP, FLUFF, SLEEP, NEST_DONE, PICKED, pickable, weatherOf, flowerPlan, nestBase, leadGap, plan, upperCards, snowTop, stamp, sprites,
  },
});
} // end of season dragobete

// ==== season florii (src/seasons/florii.js) ====
{ // a block: names declared in this season stay local to it
// florii: Florii, Orthodox Palm Sunday (Orthodox Easter − 7; lead-up Fri–Sat: willow twigs bud on the card corners and fatten into catkins while a grandmother and her grandchild gather branches from a willow leaning in at the screen's edge; the day: the child tucks a bundle of catkin willow on card after card, hands the grandmother a violet for her name day, bees and swallows in fair weather; afterglow Mon–Tue: only the bundles stay, still and quiet)
//
// Florii is Palm Sunday in the Orthodox calendar. In Romania willow branches
// with silver catkins (mâțișori) take the place of palms: people bring
// branches home and put them at the door and the windows, and it is the name
// day of everyone named after a flower (Florin, Florina, Viorica, Margareta…).
// It is a religious feast: following the agreed rule only the folk custom and
// nature are shown (a child, a grandmother, a willow, spring), never clergy,
// a church, icons, crosses, a procession or the Gospel scene. The Monday and
// Tuesday after are in Holy Week: the afterglow is QUIET, the bundles simply
// stay where they were put (in wind their catkins sway a little), nothing else.
//
// Card-tied (fade on scroll and come back): the twigs and the bundles
// (run.decorate), the name-day greeting (a decoration scene), the walkers
// (cardPass), the bees at the catkins (drawn inside the bundles' boxes).
// Fixed to the screen: the willow at the edge and the gathering under it, the
// swallows and the butterfly (flyby), catkin fluff in the wind.
// Weather: rain (an umbrella over the walkers, rain beads on the catkins),
// snow (a pinch of snow on the catkins, snow caps, snow on the walkers' heads),
// wind (catkin fluff drifts across the screen; afterwards the bundles sway),
// sunny and mild (bees at the catkins, a butterfly), night (no gathering, no
// bees: the bundles rest, a lantern glow on the walkers), freezing (breath).

// ---- art
const FL_PAL = {
  ...PAL,
  h: "#3b3448", // the grandmother's kerchief (basma)
  m: "#8a5a6c", // her knitted cardigan
  f: "#47546f", // her skirt
  t: "#9a4c30", // willow twig (red-brown)
  x: "#64301f", // bud scale, twig dark
  c: "#d9dde3", // catkin, silver
  z: "#a3aab5", // catkin, shade
  i: "#c3cb63", // willow strand, yellow-green
  q: "#8456c8", // violet
  j: "#e07a2e", // butterfly, orange
};
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill("."));
const rowsOf = (g) => g.map((r) => r.join(""));
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
function put(g, x, y, ch) { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch; }
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) put(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
const setAt = (rows, y, x, ch) => rows.map((r, i) => (i === y ? r.slice(0, x) + ch + r.slice(x + 1) : r));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = grid(W, f.length + 2);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return rowsOf(g);
  });
}

// The grandmother, 13 × 18, facing right: a dark kerchief tied under the
// chin, a white blouse with red embroidery, a knitted cardigan, a long dark
// skirt with an embroidered hem.
const GRAN_UP = [
  "....hhhhh....", "..hhhhhhhh...", ".hhhhhhhhhh..", ".hhhhhsssh...", ".hhhhsssks...", ".hhhhssssss..", "..hhhhssss...", "...hhhhrh....",
  "...mmmwwmm...", "..mmmmrwmmm..", "..mmmmwrmmm..", "..smmmmmmms..", "..fffffffff..", "..fffffffff..", ".ffffffffff..", ".frfrfrfrfrf.",
];
const GRAN_LEGS = [
  ["..kk....kk...", ".aaa....aaa.."], ["....kkkk.....", "....aaaaa...."], ["...kk..kk....", "..aaa..aaa..."], ["....kkkk.....", "....aaaa....."],
  ["..kk.....kk..", ".aa.......aa."], [".kk.......kk.", "aa.........aa"],
];
const GRAN_JUMP = { 9: "s.mmmmrwmmm.s", 10: "smmmmmwrmmmms", 11: "..mmmmmmmmm.." };
const GRAN_SLIP = { 10: "smmmmmwrmmmms", 11: "..mmmmmmmmm.." };
const granFrame = (f, up = GRAN_UP) => [...fr(up, f === 4 ? GRAN_JUMP : f === 5 ? GRAN_SLIP : {}), ...GRAN_LEGS[f]];
// Standing for the greeting: waiting (0), her hand out (1), the violet held
// to her chest with a happy squint (2).
const GRAN_STAND = [
  granFrame(1),
  granFrame(1, fr(GRAN_UP, { 10: "..mmmmwrmmmss", 11: "..smmmmmmm..." })),
  granFrame(1, fr(GRAN_UP, { 4: ".hhhhsskks...", 7: "...hhhhrh.qq.", 8: "...mmmwwmmqq.", 9: "..mmmmrwmmse.", 10: "..mmmmwrmmms." })),
];

// The grandchild, 11 × 14, facing right: brown hair with a red bow, a green
// spring coat, white socks, red shoes.
const KID_UP = [
  "...llll....", "..llllll...", ".rlllllll..", ".rllsssks..", "..lssssss..", "...ssss....", "..eeeeee...", ".eeeeeeee..",
  ".s.eeeee.s.", "...eeeee...", "..eeeeeee..",
];
const KID_LEGS = [
  ["...w...w...", "..w.....w..", ".dd.....dd."], ["....w.w....", "....w.w....", "....dddd..."],
  ["....w..w...", "...w....w..", "..dd....dd."], ["....ww.....", "....ww.....", "....dddd..."],
  ["..w.....w..", ".w.......w.", ".d.......d."], [".w.......w.", "w.........w", "d.........d"],
];
const KID_JUMP = { 6: "s.eeeeee.s.", 7: "seeeeeeeees", 8: "...eeeee..." };
const KID_SLIP = { 7: "seeeeeeeees", 8: "...eeeee..." };
const kidFrame = (f, up = KID_UP) => [...fr(up, f === 4 ? KID_JUMP : f === 5 ? KID_SLIP : {}), ...KID_LEGS[f]];
const KID = [0, 1, 2, 3, 4, 5].map((f) => kidFrame(f));
// The child at the greeting: walking (0–3), holding out a violet (4).
const KID_GIVE = [...KID.slice(0, 4), kidFrame(1, fr(KID_UP, { 4: "..lssssssqq", 5: "...ssss..qq", 6: "..eeeeee.e.", 7: ".eeeeeeesss", 8: ".s.eeeee..." }))];

// The two hand in hand, 23 × 18: the grandmother on the left, the child in
// front; 4 walk frames, jump, slip.
const PAIR = [0, 1, 2, 3, 4, 5].map((f) => {
  const kf = f < 4 ? (f + 2) % 4 : f;
  let g = stamp(stamp(blank(23, 18), granFrame(f)), kidFrame(kf), 12, 4);
  if (f < 4) g = setAt(setAt(g, 11, 11, "s"), 12, 12, "s"); // the joined hands
  return g;
});

// What the child carries: a bundle growing as they gather (5 × 9, 3 sizes).
const CARRY = [
  [".....", ".....", ".....", "..c..", "..z..", "..t..", "..t..", "..r..", "..t.."],
  [".....", "c....", "z..c.", ".t.z.", ".tct.", "..tz.", "..t..", "..r..", "..t.."],
  ["c..c.", "zc.zc", ".tct.", "c.tz.", "zttc.", ".ttz.", "..t..", ".rr..", "..t.."],
];
// A violet (3 × 5), for the name day.
const VIOLET = [".q.", "qyq", ".q.", ".e.", "ee."];

// A catkin at bud (x, y), grown to stage s (0 bud … 3 fat and fluffy), leaning
// left (-1) or right (1).
function catkin(g, x, y, s, lean = -1) {
  put(g, x, y, "x");
  if (s >= 1) put(g, x, y - 1, "c");
  if (s >= 2) put(g, x, y - 2, "c");
  if (s >= 3) { put(g, x, y - 1, "z"); put(g, x, y - 3, "n"); put(g, x + lean, y - 1, "c"); put(g, x + lean, y - 2, "c"); }
}
// Willow twigs for a card corner (10 × 15), leaning out (to the left), in four
// stages: bare with red-brown buds (0), the first silver showing (1), small
// catkins (2), fat fluffy catkins (3).
const TWIG_LINES = [[6, 14, 5, 9], [5, 9, 2, 4], [2, 4, 1, 3], [5, 10, 8, 6], [8, 6, 9, 5], [4, 7, 1, 8]];
const TWIG_BUDS = [[1, 2, -1], [4, 5, 1], [8, 4, -1], [2, 7, 1], [6, 8, 1]];
const TWIGS = [0, 1, 2, 3].map((s) => {
  const g = grid(10, 15);
  for (const [a, b, c, d] of TWIG_LINES) line(g, a, b, c, d, "t");
  for (const [x, y, l] of TWIG_BUDS) catkin(g, x, y, s, l);
  return rowsOf(g);
});
const TWIG_FULL = 3;
// A bundle of catkin willow tied with a red thread (12 × 16): dry, with rain
// beads, with a pinch of snow on the catkins.
const BUNDLE_LINES = [[6, 15, 6, 10], [6, 10, 2, 3], [6, 10, 5, 2], [6, 10, 8, 3], [6, 10, 11, 5], [7, 15, 7, 10]];
const BUNDLE_BUDS = [[2, 3, 1], [4, 6, -1], [5, 2, 1], [8, 3, -1], [10, 5, 1], [7, 7, 1], [3, 7, 1]];
function bundle(kind) {
  const g = grid(12, 16);
  for (const [a, b, c, d] of BUNDLE_LINES) line(g, a, b, c, d, "t");
  for (const [x, y, l] of BUNDLE_BUDS) catkin(g, x, y, 3, l);
  for (const [x, y] of [[5, 12], [6, 12], [7, 12], [8, 13]]) put(g, x, y, "r");
  if (kind === "rain") for (const [x, y] of [[1, 4], [9, 7], [4, 8], [11, 6]]) put(g, x, y, "v");
  if (kind === "snow") for (const [x, y] of [[2, 0], [3, 0], [5, 0], [8, 0], [10, 1], [11, 1], [4, 2]]) put(g, x, y, "n");
  return rowsOf(g);
}
const BUNDLE = [bundle(), bundle("rain"), bundle("snow")];
const DRY = 0, BEADED = 1, SNOWY = 2;

// The willow leaning in at the edge of the screen (40 × 60, facing right):
// a trunk from the bottom corner, an arching crown, strands hanging down with
// silver catkins along them. The strand tips (where a sprig is picked) are
// listed for the gathering.
const WILLOW_TIPS = [];
const WILLOW = (() => {
  const g = grid(40, 60);
  // trunk (dark brown, a lighter edge), leaning in
  const trunk = (t) => [Math.round(2 + 12 * t + 3 * Math.sin(t * 2.4)), Math.round(59 - 44 * t)];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44, [x, y] = trunk(t), w = Math.max(2, Math.round(5 - 3 * t));
    for (let k = 0; k < w; k++) put(g, x + k, y, k === w - 1 ? "b" : "a");
  }
  // crown: arching boughs from the top of the trunk
  const top = trunk(1), boughs = [[top, [26, 6], [38, 13]], [top, [8, 4], [1, 11]], [[top[0] + 1, top[1] + 4], [24, 14], [33, 22]], [top, [18, 1], [30, 4]]];
  const hang = [];
  for (const [a, m, b] of boughs) for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * m[0] + t * t * b[0], y = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * m[1] + t * t * b[1];
    put(g, Math.round(x), Math.round(y), "b");
    if (i % 4 === 2) hang.push([Math.round(x), Math.round(y) + 1]);
  }
  // strands: hanging down with a slight drift out, catkins every few pixels
  hang.forEach(([x, y], k) => {
    const len = 10 + ((k * 7) % 9) + Math.round(x * 0.45);
    let px = x;
    for (let j = 0; j < len; j++) {
      const yy = y + j;
      if (j && j % 6 === 0) px += x > 14 ? 1 : -1;
      put(g, px, yy, j % 4 === 3 ? "c" : "i");
    }
    WILLOW_TIPS.push([px, y + len - 1]);
  });
  return rowsOf(g);
})();

// Small things: a bee (5 × 4: wings up, down), a butterfly (7 × 5), swallows
// (three, 46 × 16: wings up, down).
const BEE = [["..gg.", "..gg.", "ykykk", ".yky."], [".....", "..gg.", "ykykk", ".yky."]];
const BUTTERFLY = [
  ["jj...jj", "jkj.jkj", ".jjkjj.", ".jj.jj.", "...k..."],
  ["...j...", "..jj...", "..jkj..", "...jj..", "...k..."],
];
const SW_UP = ["..kk........", "...kk.......", "....kkk.....", "k...kuuuuk..", ".kkkkkwwwrk.", "k...........", "............", "............"];
const SW_DOWN = ["............", "............", "............", "k...kuuuuk..", ".kkkkkwwwrk.", "k...kkk.....", "...kk.......", "..kk........"];
const SWALLOWS = [SW_UP, SW_DOWN].map((a) => {
  const b = a === SW_UP ? SW_DOWN : SW_UP;
  return stamp(stamp(stamp(blank(46, 16), a, 0, 5), b, 17, 0), a, 34, 8);
});

const ART = {
  gran: { frames: GRAN_STAND, pal: FL_PAL }, kid: { frames: KID, pal: FL_PAL }, kidSnow: { frames: snowTop(KID), ring: false },
  kidGive: { frames: KID_GIVE, pal: FL_PAL }, pair: { frames: PAIR, pal: FL_PAL }, pairSnow: { frames: snowTop(PAIR), ring: false },
  carry1: { frames: [CARRY[0]], pal: FL_PAL }, carry2: { frames: [CARRY[1]], pal: FL_PAL }, carry3: { frames: [CARRY[2]], pal: FL_PAL },
  violet: { frames: [VIOLET], pal: FL_PAL }, twigs: { frames: TWIGS, pal: FL_PAL }, bundle: { frames: BUNDLE, pal: FL_PAL },
  willow: { frames: [WILLOW], pal: FL_PAL }, bee: { frames: BEE, pal: FL_PAL }, butterfly: { frames: BUTTERFLY, pal: FL_PAL },
  swallows: { frames: SWALLOWS, pal: FL_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the outlined grids (px, sprite facing right): the
// bundle in the child's front hand (solo and in the pair), the umbrella's
// top-left (its shaft ends at the hands), the violet at the grandmother's
// chest in the pair, the mouths for breath puffs (from the centre and top).
const KID_CARRY = [12, 4], PAIR_CARRY = [36, 12], KID_UMBRELLA = [2, -12], PAIR_UMBRELLA = [6, -10], PAIR_VIOLET = [20, 12];
const KID_MOUTH = [[6, 12]], PAIR_MOUTHS = [[-2, 12], [16, 20]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", night = ctx.phase === "night";
  const fair = (ctx.family === "clear" || ctx.family === "partly") && !night && ctx.phase !== "dawn";
  return {
    wet, night,
    snow: ctx.family === "snow",
    wind: !wet && WINDY.has(ctx.condition),
    breath: ctx.band === "freezing",
    bees: fair && ["mild", "warm", "hot"].includes(ctx.band),
    butterfly: fair && ["mild", "warm", "hot"].includes(ctx.band),
    swallows: !wet && !night && ctx.family !== "fog" && ctx.family !== "snow",
  };
}
// The catkins on the twigs in the lead-up: where each window starts and how
// far they may swell that day (Friday: just the first silver; Saturday: fat).
const twigStages = (dayIndex) => (dayIndex >= 1 ? { start: [2, 1, 2, 2, 1], max: TWIG_FULL } : { start: [0, 0, 1], max: 1 });
// How the bundles' catkins look in this weather.
const bundleLook = (w) => (w.snow ? SNOWY : w.wet ? BEADED : DRY);
// At most this many new bundles per walk on the day (more cards each sequence).
const TUCKS_PER_PASS = 2;
const MAX_BUNDLES = 6;
function plan(ctx) {
  const w = weatherOf(ctx), part = ctx.part;
  if (part === "lead") {
    const tw = twigStages(ctx.dayIndex || 0);
    return { scene: "gather", gather: !w.night, twigs: tw, bees: w.bees && tw.max >= TWIG_FULL, butterfly: w.butterfly && tw.max >= TWIG_FULL, swallows: false, fluff: w.wind, w };
  }
  if (part === "day") return { scene: "tuck", greet: !w.night, bees: w.bees, butterfly: w.butterfly, swallows: w.swallows, fluff: w.wind, w };
  // Holy Week: nothing but the bundles, still (a gentle sway in the wind).
  return { scene: "rest", sway: w.wind, bees: false, butterfly: false, swallows: false, fluff: false, w };
}
// Which end of a card a bundle goes to: the end the child walks towards.
const tuckEnd = (dir) => (dir < 0 ? -1 : 1);

// ---- helpers
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// n cards spread over the list (not all in the top row).
function spread(cards, n) {
  if (cards.length <= n) return cards.slice();
  const step = cards.length / n;
  return Array.from({ length: n }, (_, i) => cards[Math.floor(i * step)]);
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
// A sprite frame as html: a window of one frame over the strip.
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent.
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Where an actor stands now (feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Follow an actor while it is on the stage: tick(pos, el) every ~100 ms.
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
// Breath puffs in the frost, from each mouth in turn.
function breath(run, mouths) {
  let next = 0, i = 0;
  return (pos) => {
    if (performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    const m = mouths[i++ % mouths.length];
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}
function dress(run, el, look, sp, umbrella, snowSp) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, umbrella[0], umbrella[1], "umbrella");
  else if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow");
  if (look.glow) run.glow(el, Math.max(100, sp.w * 2), sp.w / 2, sp.h / 2);
}

// ---- the twigs (lead-up): a few bare twigs at card corners, budding
function twigsFor(run, p) {
  const st = run.fl;
  if (st.twigs && !st.twigs.dead) return st.twigs;
  const cards = upperCards(DECOR.forPass(run.owner));
  if (cards.length < 2) return null;
  const sp = sprites().twigs, start = p.twigs.start;
  const spots = spread(cards, start.length).map((c, i) => ({ el: c.el, end: i % 2 ? 1 : -1, stage: start[i] }));
  return (st.twigs = run.decorate({
    id: "willow-twigs", zone: "top", h: sp.h, inset: 2, sink: 2, data: { spots, max: p.twigs.max },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, s.stage, s.end < 0 ? 0 : box.w - sp.w, 0, "tw", s.end > 0));
        s.node = box.el.lastChild;
      }
    },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el.firstChild, [{ transform: `${el.firstChild.style.transform} scaleY(0)` }, { transform: `${el.firstChild.style.transform} scaleY(1)` }], { duration: 900, delay: 200 + box.i * 220, easing: "ease-out", fill: "backwards" })),
  }));
}
// Some buds swell by a stage, with a little pop.
function swell(run, d, n) {
  if (!d || d.dead) return;
  const sp = sprites().twigs, ready = d.data.spots.filter((s) => s.stage < d.data.max).sort(() => Math.random() - 0.5).slice(0, n);
  for (const s of ready) {
    s.stage++;
    if (s.node && s.node.isConnected) {
      setFrame(s.node, sp, s.stage);
      run.fx(s.node, [{ transform: "scale(1)" }, { transform: "scale(1.12)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 600, easing: "ease-out" });
    }
  }
}

// ---- the bundles (the day and after): at one end of each card they reach
function bundlesFor(run, spots) {
  const st = run.fl;
  if (st.bundles && !st.bundles.dead) return st.bundles;
  const sp = sprites().bundle;
  return (st.bundles = run.decorate({
    id: "willow-bundles", zone: "top", h: sp.h, inset: 4, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const ctx = box.ctx || {}, look = bundleLook(weatherOf(ctx)), sway = ctx.part === "after" && weatherOf(ctx).wind;
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = s.end < 0 ? 0 : box.w - sp.w;
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, look, left, 0, "bu", s.end > 0));
        s.node = box.el.lastChild;
        s.cx = box.x + left + sp.w / 2;
        s.top = box.y;
        if (s.fresh) {
          s.fresh = false;
          run.fx(s.node, [{ transform: "translateY(6px) scale(.5)", opacity: 0 }, { transform: "translateY(-2px) scale(1.08)", opacity: 1, offset: 0.6 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, easing: "ease-out" });
        }
        if (sway) run.fx(s.node.firstChild, [{ transform: `${s.end > 0 ? "scaleX(-1) " : ""}rotate(-3deg)` }, { transform: `${s.end > 0 ? "scaleX(-1) " : ""}rotate(3deg)` }], { duration: 2600 + Math.random() * 900, direction: "alternate", iterations: Infinity, easing: "ease-in-out", delay: -Math.random() * 2000 });
      }
    },
  }));
}
// The bundles of the afterglow: every upper card, alternating ends, as they were left.
function restingSpots(cards) {
  return spread(upperCards(cards), MAX_BUNDLES).map((c, i) => ({ el: c.el, end: i % 2 ? 1 : -1 }));
}
// Add a bundle to a card (by element) at an end; false if it has one already.
function tuck(d, el, end) {
  if (!d || d.dead || d.data.spots.some((s) => s.el === el) || d.data.spots.length >= MAX_BUNDLES) return false;
  d.data.spots.push({ el, end, fresh: true });
  DECOR.redraw(d);
  return true;
}

// ---- bees at the catkins (in a bundle's or a twig's box: card-tied)
function bees(run, d, n = 2) {
  if (!d || d.dead || DECOR.state !== "shown") return;
  const sp = sprites().bee, spots = d.data.spots.filter((s) => s.node && s.node.isConnected).sort(() => Math.random() - 0.5).slice(0, n);
  spots.forEach((s, k) => {
    const box = s.node.parentNode, cx = parseFloat(s.node.style.left) + parseFloat(s.node.style.width) / 2, cy = 4;
    const el = pix(sp, cx - sp.w / 2, cy - sp.h / 2);
    box.appendChild(el);
    const wings = run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 160, iterations: Infinity, easing: "steps(2)" });
    const r = 12 + k * 3, side = s.end < 0 ? 1 : -1;
    const kf = [{ transform: `translate(${side * 120}px,-70px)`, opacity: 0 }];
    for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 4; kf.push({ transform: `translate(${Math.round(Math.cos(a) * r)}px,${Math.round(Math.sin(a * 2) * 5 - 4)}px)`, opacity: 1 }); }
    kf.push({ transform: `translate(${-side * 140}px,-80px)`, opacity: 0 });
    run.fx(el, kf, { duration: 6500 + k * 900, delay: k * 700, easing: "ease-in-out", fill: "both" }).finished.then(() => { wings.cancel(); el.remove(); }, () => el.remove());
  });
}

// ---- catkin fluff drifting across the screen in the wind (fixed to the screen)
function fluff(run, dir, n = 9) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.cssText = "background:#f6f4ec;width:5px;height:5px;border-radius:3px;box-shadow:0 0 0 1px rgba(110,112,125,.5);opacity:0";
    run.stage.appendChild(p);
    const y0 = 20 + Math.random() * 55, amp = 2 + Math.random() * 4, kf = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, u = dir > 0 ? t : 1 - t;
      kf.push({ transform: `translate(calc(${(u * 104 - 2).toFixed(1)}vw),calc(${(y0 + amp * Math.sin(t * 7 + i) + 6 * t).toFixed(1)}vh))`, opacity: t < 0.08 || t > 0.92 ? 0 : 0.85 });
    }
    run.fx(p, kf, { duration: 7000 + Math.random() * 4000, delay: i * 600 + Math.random() * 400, easing: "linear", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// ---- the willow at the edge and the gathering under it (fixed to the screen)
// side: -1 = the left edge, 1 = the right edge. The willow leans in.
const WILLOW_OFF = 10; // px of it beyond the edge
// Horizontal position (CSS) of a thing x px in from the willow's edge, w wide.
const fromEdge = (side, x, w) => (side < 0 ? `${Math.round(x)}px` : `calc(100vw - ${Math.round(x + w)}px)`);
async function willowIn(run, side) {
  const st = run.fl;
  if (st.willow && st.willow.isConnected) return true;
  const sp = sprites().willow, el = run.actor(sp, "willow");
  if (side > 0) el.fl.style.transform = "scaleX(-1)";
  st.willow = el;
  st.willowSide = side;
  const at = (dx) => ({ transform: `translate(calc(${fromEdge(side, -WILLOW_OFF, sp.w)} + ${dx}px),calc(100vh - ${sp.h}px))` });
  return run.move(el, [at(side * sp.w), at(0)], 1400, "cubic-bezier(.2,.8,.3,1)");
}
async function willowOut(run) {
  const st = run.fl, el = st.willow;
  if (!el || !el.isConnected) return true;
  const sp = sprites().willow, side = st.willowSide;
  const at = (dx, o) => ({ transform: `translate(calc(${fromEdge(side, -WILLOW_OFF, sp.w)} + ${dx}px),calc(100vh - ${sp.h}px))`, opacity: o });
  const ok = await run.move(el, [at(0, 1), at(side * sp.w, 0)], 1200, "ease-in");
  el.remove();
  st.willow = null;
  return ok;
}
// The grandmother and the child come out from behind the willow, the child
// hops for a strand tip, a sprig drops into the bundle; they go back.
async function gather(run, ctx, side, carried) {
  const S = sprites(), sp = S.pair, wl = S.willow, look = LOOKS.of(ctx), w = weatherOf(ctx);
  const tips = WILLOW_TIPS.filter(([x, y]) => x >= 24 && y >= 32).sort((a, b) => b[1] - a[1]);
  const tip = tips[run.fl.seq % Math.max(1, tips.length)] || [32, 40];
  const tipX = -WILLOW_OFF + (tip[0] + 1) * 2, tipY = wl.h - (tip[1] + 1) * 2; // px from the edge / up from the bottom
  const kidX = (12 + 5 + 1) * 2; // the child's centre in the pair (px)
  const stand = Math.max(20, tipX - kidX); // the pair's left (from the edge) with the child under the tip
  const el = run.actor(sp, "gatherers");
  dress(run, el, look, sp, PAIR_UMBRELLA, S.pairSnow);
  const carry = [S.carry1, S.carry2, S.carry3].map((k) => { const img = run.wear(el, k, PAIR_CARRY[0], PAIR_CARRY[1], "carry"); img.style.opacity = "0"; return img; });
  const showCarry = (n) => carry.forEach((img, i) => { img.style.opacity = i === Math.min(2, n - 1) ? "1" : "0"; });
  showCarry(carried);
  const img = el.querySelector("img.st"), strips = el.querySelectorAll("img.st");
  const facing = (d) => { el.fl.style.transform = (side < 0) === (d > 0) ? "" : "scaleX(-1)"; };
  const at = (x, lift = 0) => ({ transform: `translate(calc(${fromEdge(side, x, sp.w)}),calc(100vh - ${sp.h + lift}px))` });
  const loop = () => [...strips].map((s) => run.loop(s, sp.w, 520, 4));
  const still = (f) => strips.forEach((s) => { s.style.transform = `translateX(${-f * sp.w}px)`; });
  const puffs = w.breath ? breath(run, PAIR_MOUTHS) : null;
  try {
    facing(1);
    let walking = loop();
    if (puffs) follow(run, el, puffs);
    if (!(await run.move(el, [at(-sp.w - 10), at(stand)], 1800))) return false;
    walking.forEach((a) => a.cancel());
    still(0);
    if (!(await run.sleep(500))) return false;
    // the child hops for the strand tip; the willow strand gives a little
    still(4);
    run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-12px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 560, easing: "ease-out" });
    if (run.fl.willow) run.fx(run.fl.willow.sq, [{ transform: "skewX(0deg)" }, { transform: `skewX(${side < 0 ? 1.5 : -1.5}deg)`, offset: 0.4 }, { transform: "skewX(0deg)" }], { duration: 900, easing: "ease-out" });
    // the sprig falls from the tip into the child's arms
    const sprig = run.actor(S.carry1, "sprig");
    const sx = (x) => fromEdge(side, x - S.carry1.w / 2, S.carry1.w);
    const from = { transform: `translate(calc(${sx(tipX)}),calc(100vh - ${tipY + 4}px))` }, to = { transform: `translate(calc(${sx(stand + PAIR_CARRY[0] + 6)}),calc(100vh - ${sp.h - PAIR_CARRY[1] + 4}px))` };
    await run.move(sprig, [from, to], 650, "cubic-bezier(.5,0,1,1)");
    sprig.remove();
    still(0);
    showCarry(carried + 1);
    run.fx(carry[Math.min(2, carried)], [{ transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
    if (!(await run.sleep(700))) return false;
    // and back behind the willow, homeward
    facing(-1);
    walking = loop();
    const ok = await run.move(el, [at(stand), at(-sp.w - 10)], 1700);
    walking.forEach((a) => a.cancel());
    return ok;
  } finally {
    el.remove();
  }
}

// ---- characters on the cards
// The two hand in hand, the child carrying the willow (lead) or the
// grandmother with her violet (the day).
function pairPass(run, ctx, side, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), sp = S.pair;
  let el = null;
  const p = cardPass(run, {
    sprite: sp, name: "pair", side, look, speed: 50, cycle: 560,
    dress: (e) => {
      el = e;
      dress(run, e, look, sp, PAIR_UMBRELLA, S.pairSnow);
      if (o.carry) run.wear(e, [S.carry1, S.carry2, S.carry3][Math.min(2, o.carry - 1)], PAIR_CARRY[0], PAIR_CARRY[1], "carry");
      if (o.violet) run.wear(e, S.violet, PAIR_VIOLET[0], PAIR_VIOLET[1], "violet");
    },
  });
  if (el && ctx.band === "freezing") follow(run, el, breath(run, PAIR_MOUTHS));
  return p;
}
// The child alone with a bundle, tucking one at the end of each card it
// reaches that has none yet (at most TUCKS_PER_PASS per pass).
function kidPass(run, ctx, side, d) {
  const S = sprites(), look = LOOKS.of(ctx), sp = S.kid;
  let el = null, tucked = 0;
  const p = cardPass(run, {
    sprite: sp, name: "child", side, look,
    dress: (e) => {
      el = e;
      dress(run, e, look, sp, KID_UMBRELLA, S.kidSnow);
      run.wear(e, S.carry3, KID_CARRY[0], KID_CARRY[1], "carry");
    },
  });
  const puffs = ctx.band === "freezing" ? breath(run, KID_MOUTH) : null;
  if (el) follow(run, el, (pos, e) => {
    if (puffs) puffs(pos);
    if (tucked >= TUCKS_PER_PASS || !d || d.dead || DECOR.state !== "shown") return;
    const c = DECOR.cards.find((k) => Math.abs(pos.y - k.top) < 6 && pos.x > k.left && pos.x < k.left + k.width);
    if (!c || !upperCards([c]).length) return;
    const end = tuckEnd(pos.d), edge = end > 0 ? c.left + c.width - 4 - S.bundle.w / 2 : c.left + 4 + S.bundle.w / 2;
    if (Math.abs(pos.x - edge) > 34) return;
    if (tuck(d, c.el, end)) {
      tucked++;
      run.fx(e.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.9)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    }
  });
  return p;
}

// ---- the name-day greeting (the day): she waits on a card, the child comes
// with a violet; a few little flowers rise. A decoration scene (card-tied).
function greetingFor(run, avoid) {
  const cards = upperCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  const c = cards.sort((a, b) => b.width - a.width)[0];
  if (!c) return null;
  const S = sprites();
  return run.decorate({
    id: "name-day", zone: "top", h: S.gran.h, inset: 10, sink: 2, data: { el: c.el, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawGreeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".gran"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
function greetSpots(box) {
  const S = sprites(), gx = Math.round(Math.min(box.w - S.gran.w - 4, Math.max(S.kidGive.w + 40, box.w * 0.62)));
  return { gx, meet: gx - S.kidGive.w + 4, start: 0 };
}
function drawGreeting(run, box) {
  const S = sprites(), D = box.data, P = greetSpots(box), ctx = box.ctx || {}, wet = ctx.family === "rain" || ctx.family === "storm";
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  const gf = D.stage === "give" ? 1 : D.stage === "thanks" ? 2 : 0;
  let html = frameHtml(S.gran, gf, P.gx, 0, "gran", true);
  const t = Math.min(1, (performance.now() - D.t0) / D.ms);
  const kx = D.stage === "walk" ? P.start + (P.meet - P.start) * t : P.meet;
  if (D.stage !== "wait") html += frameHtml(S.kidGive, D.stage === "give" ? 4 : 0, kx, S.gran.h - S.kidGive.h, "kid");
  box.el.innerHTML = html;
  const umb = sharedArt().umbrella, k = box.el.querySelector(".kid");
  if (wet && k) k.insertAdjacentHTML("beforeend", `<img alt="" data-look="umbrella" src="${umb.url}" width="${umb.w}" height="${umb.h}" style="position:absolute;left:${KID_UMBRELLA[0]}px;top:${KID_UMBRELLA[1]}px">`);
  if (D.stage === "walk" && k) {
    run.fx(k.querySelector("img"), [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.kidGive.w}px)` }], { duration: 480, iterations: Infinity, easing: "steps(4)" });
    run.fx(k, [{ transform: "translateX(0)" }, { transform: `translateX(${(P.meet - P.start) * (1 - t)}px)` }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
  }
}
async function greeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  if (!(await run.sleep(1400))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1400, ((greetSpots(box).meet - greetSpots(box).start) / 60) * 1000) : 2500;
  set("walk", walkMs);
  box = firstBox(d);
  const k = box && box.el.querySelector(".kid");
  if (k) run.fx(k.firstChild, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  set("give");
  if (!(await run.sleep(1500))) return false;
  set("thanks");
  box = firstBox(d);
  if (box) { const P = greetSpots(box); [[-8, 0], [8, 380], [0, 760]].forEach(([dx, delay]) => rise(run, box.el, S.violet, P.gx + S.gran.w / 2, 2, { dx, delay, up: 34, ms: 2000 })); }
  if (!(await run.sleep(2600))) return false;
  set("gone");
  DECOR.retire(d);
  return true;
}

// ---- fixed to the screen
function swallows(run, d) {
  return flyby(run, {
    sprite: sprites().swallows, name: "swallows", dir: d, ms: 4200, frames: 2, frameMs: 180,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 14 + 9 * Math.sin(t * Math.PI) - 6 * t }),
  });
}
function butterfly(run, d) {
  return flyby(run, {
    sprite: sprites().butterfly, name: "butterfly", dir: d, ms: 11000, frames: 2, frameMs: 150,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 56 + 8 * Math.sin(t * Math.PI * 5) - 10 * t }), slope: () => 0,
  });
}

// ---- one sequence
async function florii(run, ctx) {
  const st = run.fl || (run.fl = { seq: 0, carried: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  const extras = [];
  if (p.fluff) extras.push(run.sleep(1500).then((ok) => ok && fluff(run, side)));
  if (p.butterfly && st.seq % 2 === 1) extras.push(run.sleep(4000).then((ok) => ok && butterfly(run, -side)));

  if (p.scene === "gather") {
    // The lead-up: the twigs on the card corners bud a little more; the
    // willow leans in at an edge; the two gather a sprig under it and walk
    // the cards homeward with the growing bundle.
    if (!(await run.settle(1500))) return;
    const tw = twigsFor(run, p);
    if (st.seq > 1) swell(run, tw, 1 + Math.floor(Math.random() * 2));
    if (p.bees && st.seq > 1) bees(run, tw, 1);
    const wside = st.wside || (st.wside = Math.random() < 0.5 ? -1 : 1);
    if (p.gather) {
      if (!(await willowIn(run, wside))) return;
      if (st.carried < 3) {
        if (!(await gather(run, ctx, wside, st.carried))) return;
        st.carried++;
      } else if (!(await run.sleep(1200))) return;
    }
    if (await run.settle(1500)) await pairPass(run, ctx, -wside, { carry: Math.max(1, st.carried) });
    if (run.left() < 6000) await willowOut(run);
  } else if (p.scene === "tuck") {
    // The day: the first bundle is already on a card (at the door); the child
    // tucks one on card after card; once a window, by daylight, the child
    // gives the grandmother a violet for her name day; bees and swallows.
    if (!(await run.settle(1500))) return;
    let d = st.bundles && !st.bundles.dead ? st.bundles : null;
    if (!d) {
      const first = upperCards(DECOR.forPass(run.owner))[0];
      d = bundlesFor(run, first ? [{ el: first.el, end: -1 }] : []);
    }
    if (p.swallows && st.seq % 2 === 1) extras.push(run.sleep(st.seq === 1 ? 2500 : 5000).then((ok) => ok && swallows(run, side)));
    if (p.bees) extras.push(run.sleep(1000).then((ok) => ok && bees(run, d, 2)));
    if (p.greet && !st.greeted) {
      st.greeted = true;
      const g = greetingFor(run, d.data.spots.map((s) => s.el));
      if (g && !(await greeting(run, g))) return;
    }
    const full = d.data.spots.length >= Math.min(MAX_BUNDLES, upperCards(DECOR.cards).length);
    if (await run.settle(1500)) {
      if (full && st.greeted) await pairPass(run, ctx, side, { violet: true });
      else await kidPass(run, ctx, side, d);
    }
  } else {
    // Monday and Tuesday of Holy Week: the bundles stay where they were put.
    if (!(await run.settle(1500))) return;
    if (!st.bundles || st.bundles.dead) bundlesFor(run, restingSpots(DECOR.forPass(run.owner)));
    if (!(await run.sleep(12000))) return;
  }
  await Promise.all(extras);
  await run.sleep(1000);
}

defineSeason({
  id: "florii",
  name: "Florii",
  date: DATE.orthodoxEaster(-7),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true, // late snow happens in April: caps while it snows
  play: florii,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" }, // like the others (a late snow): the cleanup count stays stable whatever the real weather
    caps: true,
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the willow bundles", id: "willow-bundles", min: 1 },
  },
  internals: {
    ART, FL_PAL, GRAN_UP, GRAN_STAND, KID, KID_GIVE, PAIR, CARRY, VIOLET, TWIGS, TWIG_FULL, BUNDLE, DRY, BEADED, SNOWY, WILLOW, WILLOW_TIPS,
    BEE, BUTTERFLY, SWALLOWS, TUCKS_PER_PASS, MAX_BUNDLES, weatherOf, twigStages, bundleLook, plan, tuckEnd, restingSpots, upperCards, snowTop, stamp, sprites,
  },
});
} // end of season florii

// ==== season ignat (src/seasons/ignat.js) ====
{ // a block: names declared in this season stay local to it
// ignat: Ignat, 20 Dec (lead-up 18–19, afterglow 21–22): a comedy escape. The pig naps and dreams of the farmer's rope, then wakes and packs a bundle; on the day he out-runs the puffing farmer over the cards and takes a victory lap (sled in snow, skates on ice, leaf in rain, lantern at night; a tiptoe gag in fog); afterwards he munches an apple in a scarf while the farmer feeds the hens
//
// Romanian tradition: on St Ignatius' day (20 Dec) rural households used to
// get the pig ready for the Christmas table, and folklore says the pig dreams
// of it the night before. Played here as a silent-cartoon chase that the pig
// always wins: nothing grim, no blade, nothing caught or harmed. The saint is
// not shown. The pig is the hero; the farmer (sheepskin vest, fur hat) is a
// harmless, puffing, always-too-slow chaser who ends up a friend.

// ---- art (one string per pixel row; colours on top of the shared PAL)
const IG_PAL = {
  ...PAL,
  p: "#f4a7b9", q: "#d47791", m: "#fbd0da", // pig: pink, shade, snout
  h: "#6b5e57", f: "#f1e6cf", // farmer: fur of the hat, fleece of the vest
  i: "#79c25c", j: "#8a6440", z: "#bcd2e6", // leaf highlight, mud, skate blade
};
const W18 = ".".repeat(18);
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Pixels [[x, y, ch], …] (relative to ox, oy) on top of rows.
function dots(rows, list, ox = 0, oy = 0) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y + oy] && x + ox >= 0 && x + ox < g[y + oy].length) g[y + oy][x + ox] = ch;
  return g.map((r) => r.join(""));
}
// One row of width w with ch at the given columns.
const at = (w, cols, ch) => [...".".repeat(w)].map((c, i) => (cols.includes(i) ? ch : c)).join("");

// The pig, 18 wide, facing right: body 10 rows, legs below.
const PIG_BODY = [
  "..........qq.qq...",
  "...ppppppppqppq...",
  "..pppppppppppppp..",
  ".ppppppppppppkppp.",
  "qppppppppppppppmmm",
  "qppppppppppppppmkm",
  ".ppppppppppppppmmm",
  ".pppppppppppppqpp.",
  "..pppppppppppppp..",
  "...qqqqqqqqqqqq...",
];
const PIG_EYE = [13, 3];
const legs2 = (q, a) => [at(18, q, "q"), at(18, a, "a")];
// 13 rows: a still frame has a blank top row; a passing frame rides 1 px higher.
const pigStill = (body, l) => [W18, ...body, ...l];
const pigBob = (body, q) => [...body, at(18, q, "q"), at(18, q, "q"), at(18, q, "a")];
const PIG_STARTLE = fr(PIG_BODY, { 0: "..........qq.qq...", 3: ".pppppppppppnkppp." });
const PIG = [ // walk 1–4 (a quick trot), jump (legs tucked), startled (ears up, eye wide, legs splayed)
  pigStill(PIG_BODY, legs2([3, 7, 10, 14], [2, 8, 9, 15])),
  pigBob(PIG_BODY, [5, 12]),
  pigStill(PIG_BODY, legs2([4, 6, 11, 13], [3, 7, 10, 14])),
  pigBob(PIG_BODY, [6, 13]),
  [W18, ...PIG_BODY, at(18, [4, 6, 11, 13], "a"), W18],
  ["..........q..q....", ...PIG_STARTLE, ...legs2([2, 7, 10, 15], [1, 8, 9, 16])],
];
// Where the body's top-left sits in each PIG frame (still frames: row 1).
const bodyTop = (frame) => (frame[0] === W18 ? 1 : 0);

// Things the pig carries, in body coordinates (x, y from the body's top-left).
const BINDLE = [ // a red dotted bundle on a stick, resting on his back
  [1, -4, "r"], [2, -4, "r"], [3, -4, "r"],
  [0, -3, "r"], [1, -3, "n"], [2, -3, "r"], [3, -3, "r"], [4, -3, "b"],
  [0, -2, "r"], [1, -2, "r"], [2, -2, "r"], [3, -2, "n"], [4, -2, "r"], [5, -2, "b"],
  [1, -1, "r"], [2, -1, "r"], [3, -1, "r"], [6, -1, "b"],
  [7, 0, "b"], [8, 0, "b"], [9, 1, "b"],
];
const SCARF = [ // a tiny striped scarf
  [10, 1, "r"], [11, 1, "r"], [10, 2, "r"], [11, 2, "y"], [10, 3, "r"], [11, 3, "r"], [10, 4, "r"], [11, 4, "r"],
  [10, 5, "y"], [11, 5, "r"], [10, 6, "r"], [11, 6, "r"], [10, 7, "r"], [11, 7, "y"], [10, 8, "r"], [11, 8, "r"],
  [9, 1, "r"], [8, 1, "y"], [7, 1, "r"], [6, 1, "r"],
];
const SHADES_ON = [[12, 3, "k"], [13, 3, "k"], [14, 3, "k"], [12, 2, "k"], [13, 2, "g"]];
const LANTERN_STICK = [ // a stick over his head with a lantern hanging in front
  [6, 0, "b"], [7, -1, "b"], [8, -1, "b"], [9, -2, "b"], [10, -2, "b"], [11, -3, "b"], [12, -3, "b"], [13, -4, "b"], [14, -4, "b"], [15, -4, "b"], [16, -4, "k"],
  [15, -3, "k"], [16, -3, "k"], [17, -3, "k"], [15, -2, "k"], [16, -2, "y"], [17, -2, "k"], [15, -1, "k"], [16, -1, "y"], [17, -1, "k"], [15, 0, "k"], [16, 0, "k"], [17, 0, "k"],
];
const LEAF_STICK = [ // a big burdock leaf on a stick: his umbrella
  ...[".....iiiiiii......", "...iieeeeeeeii....", ".iieeeeeeeeeeeii..", "ieeeeeeeaeeeeeeei.", "e.ee.e..a..e.ee.e."]
    .flatMap((row, y) => [...row].map((ch, x) => [x, y - 9, ch]).filter((p) => p[2] !== ".")),
  [8, -4, "a"], [8, -3, "a"], [8, -2, "a"], [8, -1, "a"], [8, 0, "a"],
];
// The pig's frames with things on (opts: { bindle, scarf, shades, lantern, leaf }),
// on a canvas `above` rows taller.
function pigWith(frames, opts, above = 0) {
  return frames.map((f) => {
    let g = [...blank(18, above), ...f];
    const top = bodyTop(f) + above;
    if (opts.scarf) g = dots(g, SCARF, 0, top);
    if (opts.shades) g = dots(g, SHADES_ON, 0, top);
    if (opts.bindle) g = dots(g, BINDLE, 0, top);
    if (opts.lantern) g = dots(g, LANTERN_STICK, 0, top);
    if (opts.leaf) g = dots(g, LEAF_STICK, 0, top);
    return g;
  });
}
const PIG_RUN = pigWith(PIG, { bindle: true }, 4); // the escape: 18 × 17
const PIG_FREE = pigWith(PIG, { scarf: true }); // the afterglow stroll: 18 × 13

// Asleep (18 × 10): eye closed, a hoof tucked under; an ear flick; one eye open.
const NAP_BODY = fr(PIG_BODY, { 3: ".ppppppppppppqppp.", 9: "...qqqqqqqqqqqaa.." });
const NAP = [NAP_BODY, fr(NAP_BODY, { 0: "..........qq...q.." }), fr(NAP_BODY, { 3: ".ppppppppppppkppp." })];
const BLANKET = [ // a woollen blanket over the sleeper (freezing nights)
  ...["..rrrrrrrrrr", ".rnrnrnrnrnr", "rrrrrrrrrrrr", "rnrnrnrnrnrn", "rrrrrrrrrrrr", "r.r.r.r.r.r."]
    .flatMap((row, y) => [...row].map((ch, x) => [x + 1, y + 2, ch]).filter((p) => p[2] !== ".")),
];
const SNOW_BACK = [[3, 0, "n"], [4, 0, "n"], [5, 0, "n"], [6, 0, "n"], [7, 0, "n"], [8, 0, "n"], [2, 1, "n"], [3, 1, "n"], [4, 1, "n"], [5, 1, "n"], [6, 1, "n"], [7, 1, "n"], [8, 1, "n"], [9, 1, "n"], [5, -1, "n"], [6, -1, "n"]];
const napWith = (o) => NAP.map((f) => {
  let g = [W18, ...f];
  if (o.blanket) g = dots(g, BLANKET, 0, 1);
  if (o.snow) g = dots(g, SNOW_BACK, 0, 1);
  if (o.shades) g = dots(g, SHADES_ON.filter((p) => p[1] === 3), 0, 1);
  if (o.bindle) g = dots(g, BINDLE.map(([x, y, ch]) => [x + 1, y + 1, ch]), 0, 1); // the packed bundle propped behind him
  return g;
});

// Sitting up (17 × 15), facing right, in a tiny scarf, a hoof raised to the snout; chewing.
const SIT = [
  "..........qq.qq..",
  ".........ppqppqp.",
  "........pppppppp.",
  "........ppppppkpp",
  "........pppppppmm",
  "........ppppppmkm",
  "........pppppqpmm",
  ".......rrrrrrpp..",
  "......pprrryrpqq.",
  ".....pppppprpppq.",
  "....pppppppypqp..",
  "...ppppppppr.qp..",
  "q.pppppppppr.q...",
  ".qppppppppp..q...",
  "..qqqaaqqq...a...",
];
const SIT_CHEW = fr(SIT, { 6: "........pppppkpmm" });
const PIG_SIT = [SIT, SIT_CHEW];
const SIT_SHADES = PIG_SIT.map((f) => dots(f, [[13, 3, "k"], [14, 3, "k"], [15, 3, "k"], [14, 2, "g"]]));

// The farmer, 15 × 19, facing right: fur hat (căciulă), moustache, sheepskin
// vest (cojoc) with red stitching over a white shirt, dark trousers, boots.
const FARMER_UP = [
  ".....hkkkh.....",
  "....khkhkkk....",
  "....kkkkhkk....",
  "....kkkkkkkk...",
  "....sssssss....",
  "....sssskss....",
  "....ssssssss...",
  "....sskkkkks...",
  ".....ssssss....",
  "...fllllllf....",
  "...flrlllrf....",
  "...fllllllf....",
  "...flrlrllf....",
  "...ffffffff....",
  "....aaaaaaa....",
];
const ARMS = {
  backDown: [[2, 10, "n"], [2, 11, "n"], [2, 12, "s"]], backUp: [[2, 9, "n"], [2, 8, "n"], [2, 7, "n"], [2, 6, "s"]],
  backOut: [[2, 10, "n"], [1, 9, "n"], [0, 8, "s"]], backSwing: [[2, 10, "n"], [1, 11, "n"], [1, 12, "s"]],
  frontDown: [[11, 10, "n"], [11, 11, "n"], [11, 12, "s"]], frontUp: [[11, 9, "n"], [12, 8, "n"], [13, 7, "n"], [13, 6, "s"]],
  frontOut: [[11, 10, "n"], [12, 9, "n"], [13, 8, "s"]], frontFwd: [[11, 10, "n"], [12, 10, "n"], [13, 10, "s"]],
  lamp: [[13, 11, "k"], [12, 12, "k"], [13, 12, "y"], [14, 12, "k"], [12, 13, "k"], [13, 13, "y"], [14, 13, "k"], [13, 14, "k"]],
};
const F_LEGS = {
  stride: ["...aa....aa....", "..aa......aa...", ".kk.......kkk.."],
  stride2: ["....aa..aa.....", "...aa....aa....", "..kk.....kkk..."],
  pass: ["....aaaaaa.....", ".....aa.aa.....", ".....aa.aa.....", ".....kk.kkk...."],
  stand: ["....aa..aa.....", "....aa..aa.....", "....kk..kkk...."],
  jump: ["...aaa..aaa....", "..kk....kkk....", "..............."],
  slip: ["..aa......aa...", ".aa........aa..", "kk..........kk."],
};
const W15 = ".".repeat(15);
function farmer(arms, legs, extra = []) {
  const up = dots(FARMER_UP, [...arms.flat(), ...extra]);
  return legs.length === 4 ? [...up, ...legs] : [W15, ...up, ...legs];
}
const L = F_LEGS, A = ARMS;
const OPEN_MOUTH = [[7, 7, "r"], [8, 7, "k"]];
const SWEAT = [[3, 4, "g"], [3, 5, "v"]];
const FARMER = [ // walk 1–4 (arms waving), jump, slip, tired (puffing), shrug, feeding the hens
  farmer([A.backUp, A.frontDown], L.stride),
  farmer([A.backDown, A.frontDown], L.pass),
  farmer([A.backDown, A.frontUp], L.stride2),
  farmer([A.backDown, A.frontDown], L.pass),
  farmer([A.backUp, A.frontUp], L.jump),
  farmer([A.backOut, A.frontOut], L.slip, OPEN_MOUTH),
  farmer([A.backDown, A.frontDown], L.stand, [...OPEN_MOUTH, ...SWEAT]),
  farmer([A.backOut, A.frontOut], L.stand),
  farmer([A.backDown, A.frontFwd], L.stand),
  farmer([A.backDown, A.frontDown], L.stand),
];
// The same ten frames with a lantern held out in front (fog, night).
const LAMP = [A.frontFwd, A.lamp];
const FARMER_LAMP = [
  farmer([A.backDown, ...LAMP], L.stride),
  farmer([A.backSwing, ...LAMP], L.pass),
  farmer([A.backDown, ...LAMP], L.stride2),
  farmer([A.backSwing, ...LAMP], L.pass),
  farmer([A.backUp, ...LAMP], L.jump),
  farmer([A.backOut, ...LAMP], L.slip, OPEN_MOUTH),
  farmer([A.backDown, ...LAMP], L.stand, [...OPEN_MOUTH, ...SWEAT]),
  farmer([A.backOut, ...LAMP], L.stand),
  farmer([A.backDown, ...LAMP], L.stand),
  farmer([A.backDown, ...LAMP], L.stand),
];
const F = { walk: 4, jump: 4, slip: 5, tired: 6, shrug: 7, feed: 8, stand: 9 };

// A hen, 9 × 8: standing, pecking.
const HEN = [
  ["......r..", ".....wwr.", ".....wkwy", "w...wwww.", "ww.wwwww.", "wwwwwwww.", ".wwwwww..", "...y.y..."],
  [".........", ".........", "w........", "ww.www...", "wwwwwwwr.", ".wwwwwwkw", ".wwwwwwwy", "...y.y..."],
];
// Snacks, three bites each: an apple (5 × 5), a corn cob (4 × 8).
const APPLE = [
  ["..b..", ".rer.", "rrrrr", "rrrrr", ".rrr."],
  ["..b..", ".re..", "rrrw.", "rrrw.", ".rr.."],
  ["..b..", "..w..", ".rw..", "..w..", ".rr.."],
];
const CORN = [
  [".yy.", "yyyy", "yyyy", "yyyy", "yyyy", "eyye", "e..e", ".ee."],
  [".ll.", "llll", "lyyl", "yyyy", "yyyy", "eyye", "e..e", ".ee."],
  [".ll.", "llll", "llll", "llll", "llyl", "elle", "e..e", ".ee."],
];
// The dream: a cloud with the farmer's rope swinging after a running piglet (24 × 17).
const CLOUD = [
  ".....nnnnn....nnnnn.....",
  "...nnnnnnnnnnnnnnnnnnn..",
  "..nnnnnnnnnnnnnnnnnnnnn.",
  ".nnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  ".nnnnnnnnnnnnnnnnnnnnnnn",
  "..nnnnnnnnnnnnnnnnnnnnn.",
  "....nnnnnn...nnnnnnnn...",
  "........................",
  "...................nn...",
  "...................nn...",
  ".....................n..",
];
const DREAM_A = [ // 18 × 9, stamped into the cloud at (3, 2)
  "..bbb.............",
  ".b...b............",
  "..bbbk............",
  "...kk.k...........",
  "...kkkk.....q.q...",
  "..kkkk.....ppppmm.",
  "..kkkk....pppppkm.",
  "..k..k.....pppp...",
  ".k....k....q..q...",
];
const DREAM_B = [
  "....bbb...........",
  "...b...b..........",
  "....bbb...........",
  "...kk.k...........",
  "...kkkk......q.q..",
  "..kkkk......ppppmm",
  "..kkkk.....pppppkm",
  "...kk.......pppp..",
  "...k.k.......qq...",
];
const DREAM = [stamp(CLOUD, DREAM_A, 3, 2), stamp(CLOUD, DREAM_B, 3, 2)];
const ZED = ["uuuu", "..u.", ".u..", "uuuu"];
const LANTERN = ["..k..", ".kkk.", ".kyk.", "kyyyk", "kyyyk", ".kyk.", ".kkk."];
const LEAF = [ // over a resting pig in the rain
  ".....iiiiiiiiii.....", "...iieeeeeeeeeeii...", ".iieeeeeeaeeeeeeeii.", "ieeeeeeeeaeeeeeeeeei", "e.ee.ee..a...ee.ee.e", ".........a..........",
  ".........a..........", ".........a..........",
];
const MUD = ["....jjjjjjjjjjjjjjjj....", "..jjjajjjjjjjajjjjjjjj..", "jjjjjjjjjjjjjjjjjjjjjjjj"];

// Victory laps: on a sled (snow), on skates (ice), plain trot (also in shades,
// under a leaf, with a lantern).
const SLED = (() => {
  let g = blank(24, 17);
  g = stamp(g, [...fr(PIG_BODY, { 7: ".pppppppppppppqpp." })], 3, 4);
  g = dots(g, SCARF.map(([x, y, ch]) => [x + 3, y + 4, ch]));
  g = dots(g, [[8, 4, "r"], [7, 3, "y"], [6, 3, "r"], [5, 2, "r"], [4, 2, "r"]]); // the scarf end flies back
  g = dots(g, BINDLE.map(([x, y, ch]) => [x + 3, y + 4, ch]));
  g = stamp(g, ["..lllllllllllllllllll.k.", "...a.....a.....a...a..k", "kkkkkkkkkkkkkkkkkkkkkkk."], 0, 14);
  return [g];
})();
const SKATE_LEGS = [
  [at(18, [4, 6, 11, 13], "q"), at(18, [4, 6, 11, 13], "a"), "..zzzzzz..zzzzzz.."],
  [at(18, [3, 6, 11, 13], "q"), at(18, [2, 6, 11, 13], "a"), ".z....zz..zzzzzz.."],
];
const SKATE = SKATE_LEGS.map((l) => pigWith([[W18, ...PIG_BODY, ...l]], { bindle: true, scarf: true }, 4)[0]);
const LAP = {
  plain: pigWith(PIG.slice(0, 4), { bindle: true }, 4),
  shades: pigWith(PIG.slice(0, 4), { bindle: true, shades: true }, 4),
  leaf: pigWith(PIG.slice(0, 4), { leaf: true }, 9),
  lantern: pigWith(PIG.slice(0, 4), { lantern: true }, 4),
};

const ART = {
  pig: { frames: PIG_RUN, pal: IG_PAL },
  pigShades: { frames: pigWith(PIG, { bindle: true, shades: true }, 4), pal: IG_PAL },
  pigFree: { frames: PIG_FREE, pal: IG_PAL },
  pigPlain: { frames: PIG, pal: IG_PAL },
  nap: { frames: napWith({}), pal: IG_PAL },
  napBlanket: { frames: napWith({ blanket: true }), pal: IG_PAL },
  napSnow: { frames: napWith({ snow: true }), pal: IG_PAL },
  napShades: { frames: napWith({ shades: true }), pal: IG_PAL },
  napPacked: { frames: napWith({ bindle: true }), pal: IG_PAL },
  sit: { frames: PIG_SIT, pal: IG_PAL },
  sitShades: { frames: SIT_SHADES, pal: IG_PAL },
  farmer: { frames: FARMER, pal: IG_PAL },
  farmerLamp: { frames: FARMER_LAMP, pal: IG_PAL },
  hen: { frames: HEN, pal: IG_PAL },
  apple: { frames: APPLE, pal: IG_PAL },
  corn: { frames: CORN, pal: IG_PAL },
  dream: { frames: DREAM, pal: IG_PAL },
  zed: { frames: [ZED], pal: IG_PAL },
  lantern: { frames: [LANTERN], pal: IG_PAL },
  leaf: { frames: [LEAF], pal: IG_PAL },
  mud: { frames: [MUD], pal: IG_PAL },
  sled: { frames: SLED, pal: IG_PAL },
  skate: { frames: SKATE, pal: IG_PAL },
  lapPlain: { frames: LAP.plain, pal: IG_PAL },
  lapShades: { frames: LAP.shades, pal: IG_PAL },
  lapLeaf: { frames: LAP.leaf, pal: IG_PAL },
  lapLantern: { frames: LAP.lantern, pal: IG_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure, for the unit tests)
// lead: the dream night (2+ days to go), then the wake-up and the packing (the eve).
const eveBeat = (ctx) => (ctx.daysToDay >= 2 ? "dream" : "wake");
// The sleeping pig's look: a blanket on freezing nights, snow on his back, shades in a heatwave.
const napKind = (ctx, packed) => (packed ? "napPacked" : ctx.family === "snow" ? "napSnow" : ctx.band === "freezing" ? "napBlanket" : ctx.band === "hot" ? "napShades" : "nap");
// The day: a tiptoe gag in fog, else the chase; how the farmer comes off worst varies per pass.
const TRICKS = ["slip", "wrong", "leap", "tired"];
const trickFor = (pass, ctx) => (ctx.family === "fog" ? "fog" : ctx.band === "freezing" && ctx.family !== "snow" && pass % 2 ? "slip" : TRICKS[(pass - 1) % TRICKS.length]);
// The victory lap: sled in snow, skates on ice, a leaf in the rain, a lantern after dark, shades in the heat.
function lapKind(ctx) {
  const f = ctx.family;
  if (f === "snow") return "sled";
  if (ctx.band === "freezing") return "skate";
  if (f === "rain" || f === "storm") return "leaf";
  if (ctx.phase === "night" || ctx.phase === "dusk") return "lantern";
  return ctx.band === "hot" ? "shades" : "plain";
}
// after: an apple the first day; the second day they are friends: corn from the farmer, on his card.
const afterFood = (ctx) => (ctx.daysFromDay >= 2 ? "corn" : "apple");
const friends = (ctx) => ctx.daysFromDay >= 2;

// ---- the cast: the pig and the farmer on the card tops at once
// cardPass (core/70-toolkit.js) runs one character; the chase needs two
// together, so this is a small local version with the same rules: card-tied
// (data-sf-tied), a scroll / resize / dialog (run.halt) ends it at once with
// a hop-out of everyone, footprints in the snow caps and a puff on landing;
// without two cards the actors are fixed to the screen (data-sf-fixed).
// PROMOTE candidate: cast(run, tied) / onCards(run, side, script).
const PAD = 26;
function cast(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    if (o.dress) o.dress(el);
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: o.n || 4, speed: o.speed || 70, cycle: o.cycle || 480, jumpK: o.jumpK || 1, strips: el.querySelectorAll("img.st") };
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const a = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(a);
    a.finished.then(() => {
      live.delete(a);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      a.cancel();
      res(true);
    }, () => { live.delete(a); res(false); });
  });
  C.wait = async (ms) => (await run.sleep(ms)) && !C.halted && !run.dead;
  // frame -1 = the walk cycle
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame < 0) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
  };
  C.jump = (a, x1, y1, lift, frame = 4, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1400, 420 + dist * 0.7) * a.jumpK);
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    a.x = x;
    a.y = g.y;
    C.pose(a, 4, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const a of live) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  // run.halt() (scroll, resize, dialog) only flags run.halted for us: look every 40 ms.
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs null
// without two usable cards (then the actors are fixed to the screen).
// Resolves true if it played to the end.
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD, innerWidth, innerHeight, side);
  const C = cast(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
// Along the bottom edge of the screen (no cards): u 0…1 across, fixed to the viewport.
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
function stroll(C, a, d, ms) {
  C.pose(a, -1, d);
  return C.move(a.el, [bottomAt(a, d > 0 ? 0 : 1), bottomAt(a, d > 0 ? 1 : 0)], ms);
}

// ---- the day: the great escape
async function pigRun(C, pig, legs, i) {
  for (; i < legs.length; i++) {
    const g = legs[i];
    if (!(await C.walk(pig, g, g.x1))) return false;
    const next = legs[i + 1];
    if (!next) break;
    if (!(await C.jump(pig, next.x0, next.y, 26 + Math.abs(next.x0 - pig.x) * 0.15))) return false;
    C.land(pig, next);
  }
  if (!(await C.jump(pig, pig.x, pig.y, 14, 5, 320))) return false; // a cheeky hop
  return C.exit(pig);
}
// The farmer stops, puffs (white breath), shrugs and trudges home the other way.
async function giveUp(run, C, far) {
  C.pose(far, F.tired);
  for (let i = 0; i < 3; i++) {
    puff(run, far.x + far.d * 12, far.y - 30, { n: 3, spread: 10 });
    run.fx(far.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.05,.94)" }, { transform: "scale(1,1)" }], { duration: 420 });
    if (!(await C.wait(460))) return false;
  }
  C.pose(far, F.shrug);
  if (!(await C.wait(900))) return false;
  return C.exit(far, -far.d);
}
// Slips, slides, lands on his back seeing stars, gets up.
async function tumble(run, C, far) {
  C.pose(far, F.slip);
  const x1 = far.x + far.d * 30;
  if (!(await C.move(far.el, [C.at(far, far.x, far.y), C.at(far, x1, far.y)], 550, "cubic-bezier(.2,.7,.3,1)"))) return false;
  far.x = x1;
  if (!(await C.move(far.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${-80 * far.d}deg)` }], 260, "ease-in"))) return false;
  puff(run, far.x - far.d * 14, far.y - 10);
  for (let i = 0; i < 2; i++) {
    puff(run, far.x - far.d * 18, far.y - 22, { n: 5, spread: 22, colour: "#f2c443" });
    if (!(await C.wait(450))) return false;
  }
  return C.move(far.el.sq, [{ transform: `rotate(${-80 * far.d}deg)` }, { transform: "rotate(0deg)" }], 320, "ease-out");
}
// Another card near the farmer, not on the route: where he lands by mistake.
function wrongCard(cards, legs, a) {
  const used = new Set(legs.map((g) => g.c));
  let best = null, cost = Infinity;
  for (const c of cards) {
    if (used.has(c) || c.r - c.l < 2 * PAD + 20) continue;
    const x = Math.min(c.r - PAD, Math.max(c.l + PAD, a.x + a.d * 60)), y = c.top - (c.cap ? 2 : 0);
    const dx = Math.abs(x - a.x), dy = Math.abs(y - a.y);
    if (dx > 260 || dy > 200 || dx + dy < 30) continue;
    if (dx + dy < cost) { cost = dx + dy; best = { c, x0: x, y }; }
  }
  return best;
}
// The farmer runs the route from leg i; at leg `at` he comes off worst (how).
async function farmerRun(run, C, far, legs, cards, i, how, at) {
  for (; i < legs.length; i++) {
    const g = legs[i];
    if (i === at && how === "slip") {
      if (!(await C.walk(far, g, far.x + (g.x1 - far.x) * 0.4))) return false;
      return (await tumble(run, C, far)) && giveUp(run, C, far);
    }
    if (!(await C.walk(far, g, g.x1))) return false;
    const next = legs[i + 1];
    if (!next) break;
    if (how === "wrong" && at === i + 1) {
      const w = wrongCard(cards, legs, far);
      if (w) {
        if (!(await C.jump(far, w.x0, w.y, 34 + Math.abs(w.x0 - far.x) * 0.15))) return false;
        C.land(far, w);
        const d = far.d;
        for (const dir of [-d, d, -d]) { C.pose(far, F.stand, dir); if (!(await C.wait(520))) return false; }
        C.pose(far, F.shrug, d);
        if (!(await C.wait(900))) return false;
        return C.exit(far, d);
      }
    }
    if (!(await C.jump(far, next.x0, next.y, 30 + Math.abs(next.x0 - far.x) * 0.15))) return false;
    C.land(far, next);
  }
  return giveUp(run, C, far);
}
async function escape(run, ctx, S, look, side) {
  const trick = trickFor(run.pass, ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const night = ctx.phase === "night";
  return onCards(run, side, async (C, legs, cards) => {
    const pig = C.actor(ctx.band === "hot" ? S.pigShades : S.pig, "pig", { speed: 150 * k, cycle: 260 / k, jumpK: 0.8 });
    const far = C.actor(night ? S.farmerLamp : S.farmer, "farmer", {
      speed: 80 * k, cycle: 440 / k,
      dress: (el) => {
        if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 6, -16, "umbrella");
        if (night) run.glow(el, 90, 29, 29);
      },
    });
    run.igDir = side;
    if (!legs) { // no cards: along the bottom of the screen
      await Promise.all([stroll(C, pig, side, 4500), C.wait(800).then((ok) => ok && stroll(C, far, side, 7500))]);
      return;
    }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side, len = Math.abs(g.x1 - g.x0);
    if (trick === "leap" && len >= 120) {
      // the farmer comes first, looking for him; the pig drops in behind him and leaps over his head
      if (!(await C.drop(far, g, g.x0 + (g.x1 - g.x0) * 0.55, d))) return;
      for (const dir of [d, -d, d]) { C.pose(far, F.stand, dir); if (!(await C.wait(450))) return; }
      if (!(await C.drop(pig, g, g.x0, d)) || !(await C.walk(pig, g, far.x - d * 34))) return;
      if (!(await C.jump(pig, far.x + d * 34, far.y, 58, 4, 620))) return;
      await Promise.all([
        pigRun(C, pig, legs, 0),
        (async () => (await C.jump(far, far.x, far.y, 16, F.jump, 340)) && (await C.wait(250)) && farmerRun(run, C, far, legs, cards, 0, "tired", -1))(),
      ]);
    } else {
      // the pig first, the farmer puffing after him
      const how = trick === "leap" ? "slip" : trick;
      const at = how === "tired" ? -1 : 1 + Math.floor(Math.random() * (legs.length - 1));
      if (!(await C.drop(pig, g, g.x0, d))) return;
      await Promise.all([
        pigRun(C, pig, legs, 0),
        (async () => (await C.wait(800)) && (await C.drop(far, g, g.x0, d)) && farmerRun(run, C, far, legs, cards, 0, how, at))(),
      ]);
    }
    run.igDir = pig.d;
  });
}
// Fog: the farmer searches with a lantern; the pig tiptoes right behind him
// and leaps over him every time he turns round.
async function hideAndSeek(run, ctx, S, side) {
  return onCards(run, side, async (C, legs) => {
    const far = C.actor(S.farmerLamp, "farmer", { speed: 38, cycle: 640, dress: (el) => run.glow(el, 100, 29, 29) });
    const pig = C.actor(S.pig, "pig", { speed: 38, cycle: 640, jumpK: 0.8 });
    if (!legs) {
      await Promise.all([stroll(C, far, side, 11000), C.wait(1100).then((ok) => ok && stroll(C, pig, side, 11000))]);
      return;
    }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side, len = Math.abs(g.x1 - g.x0);
    const f0 = g.x0 + d * Math.min(40, len * 0.3);
    if (!(await C.drop(far, g, f0, d))) return;
    C.pose(far, F.stand, d);
    if (!(await C.wait(400)) || !(await C.drop(pig, g, g.x0, d))) return;
    const stop = (g.x1 - d * 44 - f0) * d > 0 ? g.x1 - d * 44 : f0;
    if (stop !== f0) {
      const ms = (Math.abs(stop - f0) / 38) * 1000, pd = Math.abs(stop - d * 30 - pig.x);
      if (!(await Promise.all([C.walk(far, g, stop), C.walk(pig, g, stop - d * 38, Math.max(10, (pd / ms) * 1000))])).every(Boolean)) return;
    }
    C.pose(far, F.stand, d);
    C.pose(pig, 2, d);
    for (let turn = 0, n = 2 + (run.pass % 3 === 0 ? 2 : 0); turn < n; turn++) {
      if (!(await C.wait(500 + Math.random() * 600))) return;
      const dir = turn % 2 ? d : -d; // the way he is about to face
      const leap = C.jump(pig, far.x - dir * 38, far.y, 58, 4, 680);
      if (!(await C.wait(330))) return;
      C.pose(far, F.shrug, dir); // turns round, lantern up: nobody there
      if (!(await leap)) return;
      C.pose(pig, 2, d);
      if (!(await C.wait(700))) return;
      C.pose(far, F.stand, dir);
    }
    if (!(await C.wait(500))) return;
    C.pose(far, F.shrug, d);
    if (!(await C.wait(800))) return;
    // they part: the farmer searches on, the pig tiptoes away the other way
    const next = legs[1];
    await Promise.all([
      (async () => {
        if (next && (await C.jump(far, next.x0, next.y, 30 + Math.abs(next.x0 - far.x) * 0.15))) { C.land(far, next); if (!(await C.walk(far, next, next.x1))) return; }
        return C.exit(far, far.d);
      })(),
      (async () => (await C.wait(600)) && (await C.jump(pig, pig.x, pig.y, 12, 5, 300)) && C.exit(pig, -d))(),
    ]);
  });
}
// The victory lap across the screen (fixed to the viewport).
function victoryLap(run, ctx, S, d) {
  const kind = lapKind(ctx), u = (t) => (d > 0 ? t : 1 - t), flat = () => 0;
  const dark = ctx.phase === "night" || ctx.phase === "dusk";
  const base = { name: "pig-lap", dir: d, glow: null };
  if (kind === "sled") return flyby(run, { ...base, sprite: S.sled, ms: 3600, path: (t) => ({ u: u(t), yv: 24 + 44 * t }), trail: { colour: "#ffffff", rear: 4 }, glow: dark ? { size: 90, x: 30 } : null });
  if (kind === "skate") return flyby(run, { ...base, sprite: S.skate, ms: 4200, frames: 2, frameMs: 520, slope: flat, path: (t) => ({ u: u(t), yv: 66 + 3 * Math.sin(t * Math.PI * 2) }), trail: { colour: "#bcd2e6", rear: 4 }, glow: dark ? { size: 90, x: 20 } : null });
  const sprite = { leaf: S.lapLeaf, lantern: S.lapLantern, shades: S.lapShades, plain: S.lapPlain }[kind];
  return flyby(run, {
    ...base, sprite, ms: 4300, frames: 4, frameMs: 150, slope: flat,
    path: (t) => ({ u: u(t), yv: 70 - 7 * Math.abs(Math.sin(t * Math.PI * 6)) }),
    glow: kind === "lantern" ? { size: 80, x: 35, y: 9 } : null,
  });
}

// ---- spots on the cards (decorations): the nap, the snack, the farmyard
// A sprite frame as HTML, at x, y in a decoration box; cls names it; flip mirrors it.
function pix(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px${flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;max-width:none;image-rendering:pixelated;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const glowHtml = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px"></div>`;
// A card for a spot: wide enough, in the upper part of the screen, not one in avoid; one of the
// top four. room: px wanted above the card (the dream bubble), if any card has it; own: the
// weather card itself (its text stays readable).
function pickCard(cards, need, avoid = [], room = 0, own = null) {
  const fit = (top) => cards.filter((c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= top && c.top < innerHeight * 0.75).sort((a, b) => a.top - b.top || a.left - b.left);
  const ok = fit(room ? 56 + room : 0).length ? fit(56 + room) : fit(0);
  return ok.length ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
const inner = (el) => el && el.firstChild; // the frame window of a pix() element
const boxesOf = (d) => [...d.boxes.values()];

const NAP_W = 44, NAP_H = 40, NAP_INSET = 34;
function napSpot(run, c, at, S) {
  return run.decorate({
    id: "pig-nap", zone: "centre-top", at, w: NAP_W, h: NAP_H, inset: NAP_INSET, sink: 2,
    data: { card: c.el, sp: napKind(run.ctx(), false), f: 0, flip: false },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data;
      let h = "";
      if (ctx.band === "hot") h += pix(S.mud, 0, (NAP_W - S.mud.w) / 2, NAP_H - S.mud.h + 2);
      if (ctx.phase === "night" || ctx.family === "fog") h += glowHtml(70, -8, NAP_H - 12) + pix(S.lantern, 0, -16, NAP_H - S.lantern.h);
      const sp = S[dt.sp];
      h += pix(sp, dt.f, 2, NAP_H - sp.h, "ig-pig", dt.flip);
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(S.leaf, 0, NAP_W / 2 - S.leaf.w / 2, NAP_H - sp.h - S.leaf.h + 12);
      box.el.innerHTML = h;
      if (dt.sp.startsWith("nap") && !run.dead) run.fx(inner(box.el.querySelector(".ig-pig")), [{ transform: "scaleY(1)" }, { transform: "scaleY(1.06)" }, { transform: "scaleY(1)" }], { duration: 2400, iterations: Infinity, easing: "ease-in-out" });
    },
    grow: (box) => box.el.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 800, easing: "ease-out" }),
  });
}
// Change the napping pig's sprite / frame / facing (kept in data for redraws).
function setPig(d, sp, f, flip = false) {
  Object.assign(d.data, { sp, f, flip });
  DECOR.redraw(d);
}
// Things that float off the pig's head: Zzz, the dream.
function zeds(run, d, S, n) {
  return (async () => {
    for (let i = 0; i < n; i++) {
      for (const box of boxesOf(d)) {
        const z = document.createElement("div");
        z.innerHTML = pix(S.zed, 0, NAP_W - 16, NAP_H - 34);
        box.el.appendChild(z);
        run.fx(z, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: "translate(4px,-8px) scale(.9)", opacity: 1, offset: 0.25 }, { transform: "translate(14px,-30px) scale(1.1)", opacity: 0 }],
          { duration: 2000, easing: "ease-out", fill: "forwards" }).finished.then(() => z.remove(), () => z.remove());
      }
      if (!(await run.sleep(600))) return false;
    }
    return true;
  })();
}
function dream(run, d, S, ms) {
  for (const box of boxesOf(d)) {
    const b = document.createElement("div");
    b.innerHTML = pix(S.dream, 0, NAP_W - S.dream.w + 2, NAP_H - 22 - S.dream.h);
    box.el.appendChild(b);
    run.loop(b.querySelector("img"), S.dream.w, 900, 2);
    run.fx(b, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 400, easing: "ease-out" });
    run.later(ms, () => run.fx(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => b.remove(), () => b.remove()));
  }
  return true;
}
function wobble(run, d, kf, ms) {
  for (const box of boxesOf(d)) { const el = box.el.querySelector(".ig-pig"); if (el) run.fx(el, kf, { duration: ms, easing: "ease-out" }); }
  return true;
}
const HOP = [{ transform: "translateY(0)" }, { transform: "translateY(-12px)", offset: 0.4 }, { transform: "translateY(0)" }];
const TWITCH = [{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0)" }];
const TIPTOE = [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }];
function twitch(run, d) {
  const f = d.data.f;
  setPig(d, d.data.sp, 1);
  wobble(run, d, TWITCH, 360);
  run.later(380, () => { if (!d.dead) setPig(d, d.data.sp, f); });
  return true;
}
function puffAt(run, d, dx, dy, o) {
  for (const box of boxesOf(d)) puff(run, box.x + dx, box.y + dy, { parent: d.g, ...o });
  return true;
}

// The lead-up: the pig naps on a card and dreams; on the eve he wakes and packs.
async function eve(run, ctx, S, look, side) {
  const st = run.ig || (run.ig = {});
  if (!st.nap || st.nap.dead) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), c = cards.length >= 2 ? pickCard(cards, NAP_W + 2 * NAP_INSET + 8, [], 90, ownCard(run)) : null;
    if (!c) { await cardPass(run, { sprite: S.pigPlain, name: "pig", side, look, speed: 40, cycle: 700 }); return; } // a sleepy stroll along the bottom
    st.nap = napSpot(run, c, 0.35 + Math.random() * 0.3, S);
    if (st.nap.dead || !(await run.sleep(900))) return;
  }
  const d = st.nap, nap = () => napKind(run.ctx(), !!st.packed);
  if (eveBeat(ctx) === "dream") {
    const twitches = 1 + (run.pass % 3);
    const steps = [() => zeds(run, d, S, 3), 900, () => dream(run, d, S, 4200 + twitches * 700)];
    for (let i = 0; i < twitches; i++) steps.push(1100 + Math.random() * 500, () => twitch(run, d));
    if (run.pass % 2 === 0) steps.push(700, () => wobble(run, d, HOP, 420)); // a little jump in his sleep
    await run.beats(...steps, 2600, () => zeds(run, d, S, 2), 2200);
    return;
  }
  if (!st.packed) {
    // the eve: a bad dream, a start, a look round, the bundle packed
    await run.beats(() => zeds(run, d, S, 2), 500, () => dream(run, d, S, 2600), 1600, () => twitch(run, d), 1400,
      () => { setPig(d, "pigPlain", 5); return wobble(run, d, HOP, 420) && puffAt(run, d, NAP_W - 8, 8, { n: 4, spread: 16, colour: "#ffffff" }); }, 1000,
      () => setPig(d, "pigPlain", 2, true), 700, () => setPig(d, "pigPlain", 2, false), 700, () => setPig(d, "pigPlain", 2, true), 500, () => setPig(d, "pigPlain", 2, false), 600,
      () => { st.packed = true; puffAt(run, d, 10, NAP_H - 26, { n: 6, spread: 20, colour: "#d63a33" }); return setPig(d, "pig", 2); }, 900,
      () => wobble(run, d, TIPTOE, 900), 2000);
    return;
  }
  if (run.pass % 2) { // checks the coast, tiptoeing
    await run.beats(() => setPig(d, "pig", 2, true), 800, () => wobble(run, d, TIPTOE, 900), 900, () => setPig(d, "pig", 2, false), 800, () => wobble(run, d, TIPTOE, 900), 1500, () => wobble(run, d, HOP, 420), 1500);
  } else { // pretends to sleep, one eye open
    await run.beats(() => setPig(d, nap(), 0), 600, () => zeds(run, d, S, 2), 1200, () => setPig(d, nap(), 2), 1400, () => setPig(d, nap(), 0), 800,
      () => zeds(run, d, S, 1), 1600, () => setPig(d, "pig", 2), 1500);
  }
}

// The afterglow: the farmyard (the farmer and his hens) and the pig's snack.
const HEN_GAP = 4, YARD_H = 44;
const yardW = (S, lamp) => S.farmer.w + 2 * (S.hen.w + HEN_GAP) + (lamp ? 18 : 0);
const SNACK_W = 52, SNACK_H = 36, SPOT_INSET = 8;
function yardSpot(run, c, at, S) {
  const lamp = (x) => x.phase === "night" || x.family === "fog", w = yardW(S, lamp(run.ctx()));
  return run.decorate({
    id: "farmyard", zone: "centre-top", at, w, h: YARD_H, inset: SPOT_INSET, sink: 2,
    data: { card: c.el, ff: F.stand, flip: false, hen: [0, 0] },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, fw = S.farmer.w;
      let h = "";
      if (lamp(ctx)) h += glowHtml(80, w - 8, YARD_H - 12) + pix(S.lantern, 0, w - 14, YARD_H - S.lantern.h);
      h += pix(S.farmer, dt.ff, 0, YARD_H - S.farmer.h, "ig-far", dt.flip);
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(sharedArt().umbrella, 0, 6, YARD_H - S.farmer.h - 16);
      dt.hen.forEach((f, i) => { h += pix(S.hen, f, fw + HEN_GAP + i * (S.hen.w + HEN_GAP), YARD_H - S.hen.h, "", i === 1); });
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}
function snackSpot(run, c, at, S, food) {
  return run.decorate({
    id: "pig-snack", zone: "centre-top", at, w: SNACK_W, h: SNACK_H, inset: SPOT_INSET, sink: 2,
    data: { card: c.el, f: 0, bite: 0, food },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, hot = ctx.band === "hot", sp = hot ? S.sitShades : S.sit;
      let h = "";
      if (hot) h += pix(S.mud, 0, (SNACK_W - S.mud.w) / 2, SNACK_H - S.mud.h + 2);
      h += pix(sp, dt.f, 0, SNACK_H - sp.h, "ig-pig");
      const fd = S[dt.food];
      h += pix(fd, Math.min(2, dt.bite), dt.food === "corn" ? 32 : 30, dt.food === "corn" ? 6 : 10, "ig-food");
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(S.leaf, 0, -2, SNACK_H - sp.h - S.leaf.h + 10);
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ transform: "translateY(-60px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.7 }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 900, easing: "ease-in" }),
  });
}
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } return true; };
async function munch(run, d) {
  for (let i = 0; i < 3; i++) {
    set(d, { f: 1 });
    if (!(await run.sleep(220))) return false;
    set(d, { f: 0 });
    if (!(await run.sleep(260))) return false;
  }
  if (d.dead) return true;
  puffAt(run, d, 36, 14, { n: 3, spread: 10, colour: d.data.food === "corn" ? "#f2c443" : "#d63a33" });
  return set(d, { bite: d.data.bite + 1 });
}
async function feed(run, yard) {
  if (!yard || yard.dead) return true;
  set(yard, { ff: F.feed, flip: false });
  puffAt(run, yard, 34, YARD_H - 16, { n: 7, spread: 30, colour: "#f2c443", ms: 700 });
  for (let i = 0; i < 4; i++) {
    set(yard, { hen: i % 2 ? [1, 0] : [0, 1] });
    if (!(await run.sleep(330))) return false;
  }
  return set(yard, { ff: F.stand, hen: [0, 0] });
}
async function afterglow(run, ctx, S, look, side) {
  const st = run.ig || (run.ig = {});
  const food = afterFood(ctx), pals = friends(ctx);
  if (!st.started) {
    st.started = true;
    if (!(await run.settle(1500))) return;
    let cards = DECOR.forPass(run.owner);
    const lampW = yardW(S, ctx.phase === "night" || ctx.family === "fog"), both = lampW + SNACK_W + 4 * SPOT_INSET + 12;
    const yc = cards.length >= 2 ? (pals && pickCard(cards, both, [], 0, ownCard(run))) || pickCard(cards, lampW + 2 * SPOT_INSET + 4, [], 0, ownCard(run)) : null;
    if (yc) st.yard = yardSpot(run, yc, pals && yc.width >= both ? (SPOT_INSET + lampW / 2) / yc.width : 0.5, S);
    // the free pig strolls over the cards (tracks in the snow), then settles down to eat
    if (await run.settle(1500)) await cardPass(run, { sprite: S.pigFree, name: "pig", side, look, speed: 55, cycle: 420 });
    if (run.dead) return;
    cards = DECOR.forPass(run.owner);
    const yardCard = st.yard && !st.yard.dead ? cards.find((k) => k.el === st.yard.data.card) : null;
    const sc = pals && yardCard && yardCard.width >= both ? yardCard : cards.length >= 2 ? pickCard(cards, SNACK_W + 2 * SPOT_INSET + 4, st.yard ? [st.yard.data.card] : [], 0, ownCard(run)) : null;
    if (sc) st.snack = snackSpot(run, sc, sc === yardCard ? 1 - (SPOT_INSET + SNACK_W / 2) / sc.width : 0.5, S, food);
    if (!st.snack && !st.yard) return;
    if (!(await run.sleep(1000))) return;
  }
  const snack = st.snack && !st.snack.dead ? st.snack : null, yard = st.yard && !st.yard.dead ? st.yard : null;
  if (!snack && !yard) { if (await run.settle(1500)) await cardPass(run, { sprite: S.pigFree, name: "pig", side, look, speed: 55, cycle: 420 }); return; }
  const eat = async () => {
    if (!snack) return true;
    if (snack.data.bite > 2) { // all gone: another one (from the farmer, once they are friends)
      if (pals && yard && !(await feed(run, yard))) return false;
      set(snack, { bite: 0 });
      wobble(run, snack, HOP, 380);
      return run.sleep(500);
    }
    return munch(run, snack);
  };
  const shrug = async () => {
    if (!yard) return true;
    set(yard, { ff: F.shrug, flip: !!snack && !pals && run.pass % 2 === 0 });
    if (!(await run.sleep(1100))) return false;
    return set(yard, { ff: F.stand, flip: false });
  };
  await run.beats(eat, 900, () => feed(run, yard), 1200, eat, 800, pals ? () => feed(run, yard) : shrug, 1200, eat, 1600);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  if (ctx.part === "lead") return eve(run, ctx, S, look, side);
  if (ctx.part === "after") return afterglow(run, ctx, S, look, side);
  if (!(await run.settle(1500))) return;
  if (trickFor(run.pass, ctx) === "fog") { await hideAndSeek(run, ctx, S, side); return; }
  const done = await escape(run, ctx, S, look, side);
  if (done && (await run.sleep(500))) await victoryLap(run, run.ctx(), S, run.igDir || side);
}

defineSeason({
  id: "ignat",
  name: "Ignat",
  date: DATE.fixed(12, 20),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the pig", select: '[data-sf-actor="pig"]' },
    flyby: { name: "the pig's victory lap", select: '[data-sf-actor="pig-lap"]' },
  },
  internals: {
    ART, PIG, PIG_RUN, PIG_BODY, FARMER, FARMER_LAMP, F, DREAM, IG_PAL, stamp, dots,
    eveBeat, napKind, trickFor, TRICKS, lapKind, afterFood, friends, pickCard, wrongCard, sprites,
  },
});
} // end of season ignat

// ==== season martisor (src/seasons/martisor.js) ====
{ // a block: names declared in this season stay local to it
// martisor: Mărțișor and the days of Baba Dochia, 1–9 Mar (lead-up the two days before 1 Mar: snowdrops push up through the cards while a child twists the red-and-white cord; 1 Mar: a swallow brings a long cord across the screen and the child pins mărțișoare on the cards; 1–9 Mar: Baba Dochia walks the cards with her sheep and sheds one of her nine sheepskin coats a day, reacting to the real weather, the shed coats left hanging on card corners, in her blouse on the 9th she sits down content with a plate of mucenici; afterglow 10–11 Mar: bows thinning out, crocuses and violets, a stork builds on a card corner, the sheep graze)
//
// Mărțișor (1 March) is the Romanian welcome of spring: people give each
// other a small charm tied with a twisted red-and-white cord (the șnur) and
// wear it on the chest; snowdrops are its flower and the swallows and storks
// come back. 1–9 March are also "zilele Babelor": Baba Dochia, a stubborn
// old woman of the folk tales, drove her sheep up the mountain wearing nine
// sheepskin coats (cojoace) and took one off each day as the weather turned
// mild, until the frost caught her; the weather of these nine days is
// proverbially capricious. This season is built on that: Baba Dochia, an
// affectionate, stubborn grandmother (headscarf, grey fringe, rosy cheeks,
// a crooked staff), comments on the REAL weather of each day while she
// sheds the day's coat. 8 March belongs to another season (Women's Day, its
// only main day, so Mărțișor yields it); the story counts days by the date,
// so a skipped day only means one coat was hung while she was away.
//
// The child, the cord, the snowdrops, the charms, the coats, the scene of
// the day, the stork's nest and the grazing sheep are card decorations
// (run.decorate); the child pinning charms and Baba Dochia with her sheep
// walk the cards (cardPass, the sheep follow her trail); the swallows and
// the stork are fixed to the screen (flyby).

// ---- art
const MA_PAL = {
  ...PAL,
  c: "#e9cf9c", // sheepskin leather (cojoc)
  f: "#fff6e2", // fleece trim
  h: "#3c3552", // headscarf (basma)
  j: "#cfc9c4", // grey fringe
  m: "#f2a0a8", // rosy cheeks
  q: "#6b5d55", // sheep face and legs
  i: "#ddd6cb", // fleece in shade
  t: "#28356b", // swallow back
  x: "#93d466", // fresh green
  p: "#8a5fd0", // crocus, violet
  z: "#c8acf2", // crocus, light
};
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
// A mutable pixel grid: g.set(x, y, ch), g.row(x0, x1, y, ch), g.line(...), g.rows().
function grid(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill("."));
  return {
    w, h,
    set(x, y, ch) { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = ch; },
    get: (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? g[y][x] : "."),
    row(x0, x1, y, ch) { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) this.set(x, y, ch); },
    line(x0, y0, x1, y1, ch) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) this.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
    },
    rows: () => g.map((r) => r.join("")),
  };
}
// An overlay on another sprite's outlined grid (ring: false): its own dark
// outline drawn in, so it reads on top of the body.
function outlined(rows) {
  const H = rows.length, W = rows[0].length, at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return rows.map((r, y) => [...r].map((ch, x) => (ch !== "." ? ch : at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1) !== "...." ? "o" : ".")).join(""));
}
// Snow on the top pixel of every column (rows ≤ maxRow), on the outlined grid.
function snowTop(rows, maxRow) {
  const W = rows[0].length + 2, g = grid(W, rows.length + 2);
  for (let x = 0; x < rows[0].length; x++) for (let y = 0; y <= maxRow; y++) if (rows[y][x] !== ".") { g.set(x + 1, y, "n"); g.set(x + 1, y + 1, "n"); break; }
  return g.rows();
}

// Baba Dochia, 26 × 24 (4 rows of headroom for the coat held overhead and
// the lantern), facing right, frontal like the other characters: basma with
// red dots, grey fringe, rosy cheeks, a crooked staff in her front hand. Her
// silhouette grows with the coats she wears (0 = the embroidered blouse and
// a dark fotă; 9 = very round). Frames: walk 0–3, jump, slip (cardPass),
// then the scene: stand, fan (2), hug (shivering), reach, sit.
const BW = 26, TOP = 4, BH = TOP + 20, CX = 12;
const F = { stand: 6, fan: 7, fan2: 8, hug: 9, reach: 10, sit: 11 };
const T_BASE = [4, 5, 5, 5, 5, 5, 5, 5, 5], T_GROW = [0.2, 0.4, 0.55, 0.62, 0.62, 0.6, 0.52, 0.42, 0.3];
const torsoHw = (coats, i) => T_BASE[i] + Math.round(coats * T_GROW[i]);
const widest = (coats) => Math.max(...T_BASE.map((_, i) => torsoHw(coats, i)));
const staffX = (coats) => CX + widest(coats) + 2;
const LEGS = {
  w0: ["...kk.kk...", "..kk...kk..", ".bbb...bbb."], w1: ["....kkk....", "....kkk....", "....bbbb..."],
  w2: ["...kk.kk...", "...kk..kk..", "..bbb..bbb."], w3: ["....kkk....", "....kk.k...", "....bbbb..."],
  jump: ["..kk...kk..", ".kk.....kk.", ".bb.....bb."], slip: ["..kk...kk..", ".kk.....kk.", "bb.......bb"],
  stand: ["...kk.kk...", "...kk.kk...", "..bbb.bbb.."],
};
const POSES = ["w0", "w1", "w2", "w3", "jump", "slip", "stand", "fan", "fan2", "hug", "reach", "sit"];
function babaFrame(coats, pose) {
  const g = grid(BW, BH), sit = pose === "sit", dy = sit ? 2 : 0, Y = (r) => TOP + r + dy;
  const blouse = coats === 0, cloth = blouse ? "w" : "c", sx = staffX(coats);
  // head: basma, fringe, face
  g.row(CX - 2, CX + 2, Y(0), "h"); g.row(CX - 3, CX + 3, Y(1), "h"); g.set(CX - 1, Y(1), "r"); g.set(CX + 2, Y(1), "r");
  for (let r = 2; r <= 4; r++) { g.set(CX - 4, Y(r), "h"); g.set(CX + 4, Y(r), "h"); g.row(CX - 3, CX + 3, Y(r), "s"); }
  g.row(CX - 3, CX + 3, Y(2), "j");
  g.row(CX - 3, CX + 3, Y(5), "h"); g.row(CX - 2, CX + 2, Y(5), "s");
  const shut = pose === "hug" || sit;
  if (shut) { g.row(CX - 2, CX - 1, Y(3), "k"); g.row(CX + 1, CX + 2, Y(3), "k"); } else { g.set(CX - 1, Y(3), "k"); g.set(CX + 2, Y(3), "k"); }
  g.set(CX - 2, Y(4), "m"); g.set(CX + 3, Y(4), "m");
  if (pose === "hug") { g.set(CX - 1, Y(5), "k"); g.set(CX, Y(5), "d"); g.set(CX + 1, Y(5), "k"); }
  else if (pose === "reach") g.row(CX, CX + 1, Y(4), "d");
  else g.row(CX, CX + 1, Y(5), "d");
  // torso: rows 6–14
  for (let i = 0; i < 9; i++) {
    const hw = torsoHw(coats, i), y = Y(6 + i);
    if (blouse && i >= 6) { g.row(CX - hw - (i - 5), CX + hw + (i - 5), y, "k"); continue; } // the fotă flares
    g.row(CX - hw, CX + hw, y, cloth);
  }
  if (blouse) {
    // ie: red embroidery on shoulders, chest and sleeve bands; dark fotă with a red stripe
    for (const s of [-1, 1]) { g.set(CX + s * 3, Y(7), "r"); g.set(CX + s * 4, Y(7), "r"); g.set(CX + s * torsoHw(0, 3), Y(9), "r"); g.set(CX + s * (torsoHw(0, 3) - 1), Y(9), "r"); }
    g.set(CX, Y(8), "r"); g.set(CX, Y(10), "r"); g.set(CX - 1, Y(9), "r"); g.set(CX + 1, Y(9), "r");
    g.row(CX - 6, CX + 6, Y(12), "r");
    for (let x = CX - 7; x <= CX + 7; x += 2) g.set(x, Y(14), "r");
    g.row(CX - 7, CX + 7, Y(15), "k"); g.row(CX - 7, CX + 7, Y(16), "k");
  } else {
    // cojoc: fleece collar, front edge and hem, red flowers embroidered
    for (let x = CX - torsoHw(coats, 0); x <= CX + torsoHw(coats, 0); x++) g.set(x, Y(6), "f");
    for (let r = 7; r <= 13; r++) g.set(CX, Y(r), "f");
    g.row(CX - torsoHw(coats, 8), CX + torsoHw(coats, 8), Y(14), "f");
    for (const s of [-1, 1]) {
      g.set(CX + s * 2, Y(8), "r"); g.set(CX + s * 2, Y(11), "r"); g.set(CX + s * 3, Y(11), "d");
      if (coats >= 3) { const e = torsoHw(coats, 5) - 2; g.set(CX + s * e, Y(10), "r"); g.set(CX + s * e, Y(12), "r"); g.set(CX + s * (e + 1), Y(11), "r"); g.set(CX + s * (e - 1), Y(11), "r"); }
    }
    // inner coats peep out under the hem, then the skirt
    const inner = Math.min(coats - 1, 2);
    for (let r = 0; r < 2; r++) g.row(CX - 6 + r, CX + 6 - r, Y(15 + r), r < inner ? (r ? "f" : "l") : "k");
  }
  // arms and hands (row 10); the front hand holds the staff
  const hy = Y(10), hwA = torsoHw(coats, 4);
  if (pose === "hug") {
    g.row(CX - hwA + 1, CX + hwA - 1, Y(9), blouse ? "w" : "l");
    g.set(CX - 3, Y(10), "s"); g.set(CX + 3, Y(10), "s");
  } else {
    g.set(CX - hwA - 1, hy, "s");
    if (!sit) { g.row(CX + hwA + 1, sx - 2, hy, cloth); g.set(sx - 1, hy, "s"); }
    else g.set(CX + hwA + 1, hy, "s");
  }
  if (pose === "fan" || pose === "fan2") {
    // the back hand up by her face, waving a white kerchief
    const sh = torsoHw(coats, 1);
    g.set(CX - hwA - 1, hy, cloth);
    g.line(CX - sh, Y(7), CX - 6, Y(4), cloth); g.set(CX - 6, Y(3), "s");
    if (pose === "fan") { g.row(CX - 8, CX - 7, Y(1), "n"); g.row(CX - 8, CX - 7, Y(2), "n"); }
    else { g.row(CX - 9, CX - 8, Y(3), "n"); g.row(CX - 9, CX - 8, Y(4), "n"); }
  }
  if (pose === "reach") {
    const sh = torsoHw(coats, 1);
    g.row(CX + sh + 1, BW - 2, Y(7), cloth); g.set(BW - 1, Y(7), "s");
  }
  // the staff (not while sitting: laid down beside her)
  if (!sit) {
    for (let y = TOP; y <= TOP + 19; y++) g.set(sx, y, "b");
    g.set(sx - 1, TOP - 1, "b"); g.set(sx - 2, TOP, "b"); g.set(sx - 2, TOP + 1, "b"); // the crook
  }
  // legs
  if (sit) {
    g.row(CX - 6, CX + 9, Y(15), "k"); g.row(CX + 7, CX + 9, Y(16), "k"); g.row(CX + 9, CX + 11, Y(17), "b");
    g.row(CX - 9, CX + 1, Y(17), "b");
  } else {
    const L = LEGS[{ w0: "w0", w1: "w1", w2: "w2", w3: "w3", jump: "jump", slip: "slip" }[pose] || "stand"];
    L.forEach((row, r) => [...row].forEach((ch, k) => { if (ch !== ".") g.set(CX - 5 + k, TOP + 17 + r, ch); }));
  }
  return g.rows();
}
const babaFrames = (coats) => POSES.map((p) => babaFrame(coats, p));
const BABA = Array.from({ length: 10 }, (_, n) => babaFrames(n));
// The coat of the day held over her head in the rain (an overlay on her
// outlined grid, with the two arms up to it), per coat count.
function roofFrame(coats) {
  const g = grid(BW + 2, BH + 2), sh = torsoHw(coats, 1), x0 = CX - sh - 1, x1 = CX + sh + 1, o = 1;
  g.row(x0 + 3 + o, x1 - 3 + o, 0, "c"); g.row(x0 + o, x1 + o, 1, "c"); g.row(x0 - 1 + o, x1 + 1 + o, 2, "c");
  g.set(x0 + 3 + o, 1, "r"); g.set(x1 - 3 + o, 1, "r"); g.set(CX + o, 1, "f"); g.set(CX + o, 2, "f");
  // its sleeves dangle at both ends, fleece cuffs
  for (const x of [x0 - 2, x1 + 2]) { g.set(x + o, 2, "c"); g.set(x + o, 3, "c"); g.set(x + o, 4, "c"); g.set(x + o, 5, "f"); }
  // her arms up to it
  for (let y = 3; y <= TOP + 7; y++) { g.set(x0 + o, y + o, "c"); g.set(x1 + o, y + o, "c"); }
  g.set(x0 + o, 2 + o, "s"); g.set(x1 + o, 2 + o, "s");
  return outlined(g.rows());
}
const ROOF = Array.from({ length: 10 }, (_, n) => [roofFrame(n)]);
const SNOW_ON = Array.from({ length: 10 }, (_, n) => [snowTop(BABA[n][F.stand], TOP + 7)]);
const LANTERN = ["..a..", ".kkk.", "kyyyk", "kynyk", "kyyyk", ".kkk."];
// Where the lantern hangs (px, on her outlined grid): from the staff's crook.
const lanternAt = (coats) => [(staffX(coats) - 4) * 2, (TOP + 2) * 2];

// The sheep, 12 × 9, facing right (white fleece, grey-brown face): stand,
// graze (2), walk 0–3, jump, lying down asleep.
const SHEEP_TOP = ["..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnqq.", "nnnnnnnnqkqq", "innnnnnnnqq.", ".innnnnnni..", "..iiiiiiii.."];
const SHEEP_GRAZE = ["..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnn..", "nnnnnnnnnnn.", "innnnnnnnnq.", ".innnnnnnqqq", "..iiiiiiiqkq"];
const S_LEGS = {
  stand: ["..q.q..q.q..", "..q.q..q.q.."], w0: ["..q.q..q.q..", ".q...q.q..q."], w1: ["...qq...qq..", "...qq...qq.."],
  w2: ["..q.q..q.q..", "...q.q..q.q."], jump: ["..qq....qq..", "............"],
};
const SHEEP = [
  [...SHEEP_TOP, ...S_LEGS.stand],
  [...SHEEP_GRAZE, "..q.q..q.qq.", "..q.q..q.q.."],
  [...SHEEP_GRAZE.slice(0, 6), "..iiiiiiiqke", "..q.q..q.q..", "..q.q..q.q.."],
  [...SHEEP_TOP, ...S_LEGS.w0], [...SHEEP_TOP, ...S_LEGS.w1], [...SHEEP_TOP, ...S_LEGS.w2], [...SHEEP_TOP, ...S_LEGS.w1],
  [...SHEEP_TOP, ...S_LEGS.jump],
  ["............", "............", "..nnn.nn....", ".nnnnnnnn...", "nnnnnnnnnnqq", "nnnnnnnnnqqq", "innnnnnnnnq.", ".iiiiiiiiii.", "............"],
];
const SH = { stand: 0, graze: 1, graze2: 2, walk: 3, jump: 7, lie: 8 };
const SHEEP_SNOW = SHEEP.map((f) => snowTop(f, 4));

// The child, 11 × 16, facing right: a red-and-white striped knitted cap with
// a pom-pom, a green coat with a mărțișor on the chest. Walk 0–3, jump, slip.
const CHILD_UP = [
  ".....r.....", "....nrn....", "...rnrnr...", "..rnrnrnr..", "..assssss..", "..assssks..", "..assmsss..", "...sssss...",
  "..eeeeeee..", ".eernneee..", ".eeeeeeeee.", ".seeeeeees.", "..eeeeeee..",
];
const C_LEGS = [
  ["...uu.uu...", "..uu...uu..", "..bb...bb.."], ["....uuu....", "....uuu....", "....bbb...."],
  ["...uu.uu...", "...uu..uu..", "...bb..bb.."], ["....uuu....", "....uu.u...", "....bbbb..."],
  ["..uu...uu..", ".uu.....uu.", ".bb.....bb."], ["..uu...uu..", ".uu.....uu.", "bb.......bb"],
];
const CHILD = C_LEGS.map((legs, f) => [...(f === 4 ? fr(CHILD_UP, { 10: "seeeeeeeees", 11: "..eeeeeee.." }) : f === 5 ? fr(CHILD_UP, { 11: "seeeeeeeees" }) : CHILD_UP), ...legs]);
// Sitting on a card twisting the cord (2 frames), then holding up the
// finished mărțișor (13 × 13).
const SIT_HEAD = CHILD_UP.slice(0, 8).map((r) => r + "..");
const CHILD_SIT = [
  [...SIT_HEAD, "..eeeeeee....", ".eernneeee...", ".eeeeeeeess..", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
  [...SIT_HEAD, "..eeeeeee....", ".eernneeess..", ".eeeeeeeee...", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
  [...fr(SIT_HEAD, { 2: "...rnrnr..s..", 3: "..rnrnrnr.e..", 4: "..assssss.e..", 5: "..assssks.e..", 6: "..assmsss.e..", 7: "...sssss.e..." }),
    "..eeeeeeee...", ".eernneee....", ".eeeeeeeee...", ".eeeeeeeuuubb", "..eeeeeeuuu.."],
];
// The twisted cord, 2 strands (a long strip clipped to the length reached).
const CORD = [[0, 1].map((r) => Array.from({ length: 96 }, (_, x) => (((x >> 1) + r) % 2 ? "r" : "n")).join(""))];

// A mărțișor charm, 7 × 9: a pin, the red-white bow and a small charm.
const BOW = ["...k...", "nr...rn", ".rnrnr.", "..n.r.."];
const CHARMS = [
  [...BOW, ".rr.rr.", "rmrrrrr", ".rrrrr.", "..rrr..", "...r..."], // heart
  [...BOW, ".ee.ee.", ".exexe.", ".ee.ee.", "...e...", "....e.."], // four-leaf clover
  [...BOW, "..kkk..", ".rrkrr.", ".krkkr.", ".rrkrk.", "..r.r.."], // ladybird
  [...BOW, ".y...y.", ".y...y.", ".y...y.", "..yyy..", "......."], // horseshoe
  [...BOW, "...x...", "..nnn..", ".nnnnn.", "..n.n..", "......."], // snowdrop
].map((f) => [f]);

// Snowdrops, crocuses and violets: a cluster of 9 × 9. Frames: shoots (0),
// leaves (1), a bud (2), one open (3), two open (4), with a crocus (5), with
// a violet (6), crocus and violet (7). Snowy: a mound of snow round the stems.
const SHOOT = [".....", ".....", ".....", ".....", ".....", ".....", "..x..", ".xx..", ".ex.."];
const LEAF = [".....", ".....", ".....", "..x..", "..x..", ".xx..", ".xex.", "..x..", ".exe."];
const BUD = ["..xx.", ".x..x", ".n..x", ".n..x", "....x", "...xx", "..eex", "....x", "...ex"];
const DROP = ["..xx.", ".x..x", "nnn.x", "nnn.x", "n.n.x", "....x", "...ex", "..e.x", "...ex"];
const CROCUS = [".....", ".....", ".p.p.", "pzpzp", "pzyzp", ".ppp.", "..x..", ".exe.", "..x.."];
const VIOLET = [".....", ".....", ".....", "pp.pp", ".pyp.", "pp.pp", "..e..", ".eee.", "..e.."];
const cluster = (a, b) => stamp(stamp(blank(9, 9), a, 0, 0), b, 4, 0);
const FLOWERS = [
  cluster(SHOOT, SHOOT), cluster(LEAF, SHOOT), cluster(BUD, LEAF), cluster(DROP, mirror(BUD)), cluster(DROP, mirror(DROP)),
  cluster(DROP, CROCUS), cluster(mirror(DROP), VIOLET), cluster(CROCUS, VIOLET),
];
const FLOWERS_SNOW = FLOWERS.map((f) => fr(f, { 7: f[7].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 8: f[8].replace(/\./g, "n") }));
const OPEN = 3; // from this frame on a cluster is in bloom

// A shed coat hanging from a peg on a card corner, 11 × 10, its sleeves
// dangling; three embroideries.
const COAT = [".....a.....", "....a.a....", "...fc.cf...", ".ccccfcccc.", "cccxcfcxccc", "cc.ccfcc.cc", "cc.cxfxc.cc", "ff.ccfcc.ff", "...ccfcc...", "...fffff..."];
const COATS = ["r", "u", "e"].map((x) => [COAT.map((r) => r.replace(/x/g, x))]);
// The coat of the day flying off (folded), 9 × 6.
const COAT_FLY = [["..f...f..", ".fccfccf.", "fcrcfcrcf", "ccccfcccc", ".ccccccc.", "..fffff.."]];

// The swallow, 13 × 8, facing right: forked tail, dark blue back, red
// throat, white belly; wings up and down.
const SWALLOW = [
  ["......t......", ".....tt......", "....ttt......", "tt.ttttttrrk.", ".ttttnnnnnr..", "t...nnnnn....", ".............", "............."],
  [".............", ".............", ".............", "tt.ttttttrrk.", ".ttttnnnnnr..", "t...tttnn....", ".....ttt.....", "......t......"],
];
// The swallow of 1 March trailing a long twisted cord with a bow, 47 × 13.
function cordSwallow(f) {
  const g = grid(47, 13), sw = SWALLOW[f];
  for (let x = 0; x <= 34; x++) {
    const y = 6 + Math.round(2.2 * Math.sin((x / 34) * Math.PI * 1.6 + f * 0.9) * (1 - x / 60));
    const a = (x >> 1) % 2 ? "r" : "n";
    g.set(x, y, a); g.set(x, y + 1, a === "r" ? "n" : "r");
  }
  const y0 = 6 + Math.round(2.2 * Math.sin(f * 0.9));
  ["rn.nr", ".rnr.", "n.r.n"].forEach((r, k) => [...r].forEach((ch, i) => { if (ch !== ".") g.set(i, y0 - 1 + k, ch); }));
  sw.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g.set(34 + x, y + 2, ch); }));
  return g.rows();
}
const CORD_SWALLOW = [cordSwallow(0), cordSwallow(1)];
// Swallows back from the south: three of them, 34 × 14.
const SWALLOWS = [0, 1].map((f) => [[0, 5, f], [12, 0, 1 - f], [21, 6, f]].reduce((g, [x, y, k]) => stamp(g, SWALLOW[k], x, y), blank(34, 14)));

// The stork, 14 × 12 standing in its nest (legs hidden): stand, beak
// clattering (head thrown back), asleep (head tucked). White, black flight
// feathers, a long red beak.
const STORK_BODY = [".nnnnnnnnn....", "kknnnnnnnn....", "kkkkknnnnn....", ".kkkkkknnn....", "...kkkkkk....."];
const STORK = [
  [".......nn.....", "......nnkn....", "......nnnrrrrr", "......nn......", "......nn......", ".....nnn......", "..nnnnnnn.....", ...STORK_BODY],
  ["........r.....", "........r.....", ".......rr.....", "......nnk.....", "......nn......", ".....nnn......", "..nnnnnnn.....", ...STORK_BODY],
  ["..............", "..............", "..............", "..............", "......nnn.....", ".....nnknrrr..", "..nnnnnnn.....", ...STORK_BODY],
];
// The nest on a card corner, 18 × 5, in three stages.
const NEST_FULL = [".b..a.b..a..b.a.b.", "bbabbabbbabbabbab.", ".babbabbabbabbab..", "..aabbaabbaabba...", "....aaaaaaaa......"];
const NEST = [2, 3, 5].map((k) => NEST_FULL.map((r, y) => (y < 5 - k ? ".".repeat(18) : r)));
// The stork flying in with a twig, 28 × 9, wings up and down.
const STORK_FLY = [
  ["..........kkk...............", "........kknnkk..............", ".......knnnnnk..............", "......knnnnnn...............", "....nnnnnnnnnnnnn...........", "rr.nnnnnnnnnnnnnnnnnnnnnrrr.", "...kkknnnnnnnnnnn....bbbbb..", "............................", "............................"],
  ["............................", "............................", "............................", "............................", "....nnnnnnnnnnnnn...........", "rr.nnnnnnnnnnnnnnnnnnnnnrrr.", "...kkknnnnnnnnnnn....bbbbb..", "......knnnnnk...............", ".......kknnkk..............."],
];

// A plate of mucenici (figure-eight pastries with honey and walnuts), 13 × 7.
const PASTRY = [".ll.", "lyyl", ".ll.", "lyyl", ".ll."];
const MUCENICI = stamp(stamp(stamp([...blank(16, 5), "nnnnnnnnnnnnnnnn", ".wwwwwwwwwwwwww."], PASTRY, 1, 0), PASTRY, 6, 0), PASTRY, 11, 0);
// Small things: a sparkle (5 × 5), a grumble cloud (8 × 6), a raindrop (2 × 2).
const SPARK = ["..y..", ".yny.", "ynnny", ".yny.", "..y.."];
const GRUMBLE = ["..nnnn..", ".nnnnnn.", "nnknknnn", "nknknknn", ".nnnnnn.", "..n....."];
const DRIP = ["v.", "u."];

const ART = {
  ...Object.fromEntries(BABA.map((frames, n) => [`baba${n}`, { frames, pal: MA_PAL }])),
  ...Object.fromEntries(ROOF.map((frames, n) => [`roof${n}`, { frames, ring: false, pal: MA_PAL }])),
  ...Object.fromEntries(SNOW_ON.map((frames, n) => [`babaSnow${n}`, { frames, ring: false, pal: MA_PAL }])),
  lantern: { frames: [LANTERN], pal: MA_PAL },
  sheep: { frames: SHEEP, pal: MA_PAL }, sheepSnow: { frames: SHEEP_SNOW, ring: false, pal: MA_PAL },
  child: { frames: CHILD, pal: MA_PAL }, childSnow: { frames: CHILD.map((f) => snowTop(f, 4)), ring: false, pal: MA_PAL },
  childSit: { frames: CHILD_SIT, pal: MA_PAL }, cord: { frames: CORD, pal: MA_PAL },
  ...Object.fromEntries(CHARMS.map((frames, n) => [`charm${n}`, { frames, pal: MA_PAL }])),
  flowers: { frames: FLOWERS, pal: MA_PAL }, flowersSnow: { frames: FLOWERS_SNOW, pal: MA_PAL },
  ...Object.fromEntries(COATS.map((frames, n) => [`coat${n}`, { frames, pal: MA_PAL }])),
  coatFly: { frames: COAT_FLY, pal: MA_PAL },
  swallow: { frames: SWALLOW, pal: MA_PAL }, cordSwallow: { frames: CORD_SWALLOW, pal: MA_PAL }, swallows: { frames: SWALLOWS, pal: MA_PAL },
  stork: { frames: STORK, pal: MA_PAL }, nest: { frames: NEST, pal: MA_PAL }, storkFly: { frames: STORK_FLY, pal: MA_PAL },
  mucenici: { frames: [MUCENICI], pal: MA_PAL },
  spark: { frames: [SPARK], pal: MA_PAL }, grumble: { frames: [GRUMBLE], pal: MA_PAL }, drip: { frames: [DRIP], ring: false, pal: MA_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
// Baba Dochia's reaction to the real weather of the day.
//   rain: the coat over her head; cold (snow, or frost): she shivers,
//   grumbles and reaches for the coat (it still comes off); wind: the coat
//   blows off; lantern (fog, or night): she peers about with a lantern on
//   her staff; sun: she fans herself and sheds it happily; plain: a shrug.
function mood(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm") return "rain";
  if (f === "snow") return "cold";
  if (WINDY.has(ctx.condition)) return "wind";
  if (f === "fog") return "lantern";
  if (ctx.band === "freezing") return "cold";
  if (ctx.phase === "night") return "lantern";
  if (f === "clear" || f === "partly") return "sun";
  return "plain";
}
// Coats she wears when the day starts, and once the coat of the day is off.
const coatsAtStart = (dayIndex) => Math.max(1, 9 - dayIndex);
const coatsAfter = (dayIndex) => coatsAtStart(dayIndex) - 1;
// How far the cord is twisted in the lead-up: [from, to] of its full length.
const cordSpan = (dayIndex) => (dayIndex <= 0 ? [0, 0.5] : [0.5, 1]);
// Flowers at the start of a window (one cluster per card).
function flowerPlan(part, dayIndex) {
  if (part === "lead") return dayIndex === 0 ? [0, 1, 0] : [1, 2, 3, 0, 2];
  if (part === "day") return dayIndex === 0 ? [4, 3, 4] : [4, 3];
  return dayIndex === 0 ? [4, 5, 3, 4] : [5, 6, 7, 4, 6];
}
// Charms already on the cards when a window starts.
function charmsAtStart(part, dayIndex) {
  if (part === "day") return dayIndex === 0 ? 2 : 3;
  if (part === "after") return dayIndex === 0 ? 3 : 1;
  return 0;
}
const fine = (ctx) => (ctx.family === "clear" || ctx.family === "partly") && ctx.phase !== "night" && ctx.band !== "freezing";
function plan(ctx) {
  const part = ctx.part, di = ctx.dayIndex || 0, m = mood(ctx);
  const base = { part, mood: m, flowers: flowerPlan(part, di), charms: charmsAtStart(part, di), lantern: ctx.phase === "night" || ctx.family === "fog", cold: ctx.band === "freezing" };
  if (part === "lead") { const [from, to] = cordSpan(di); return { ...base, cordFrom: from, cordTo: to, tie: di >= 1 }; }
  if (part === "day") {
    return {
      ...base, martisor: di === 0, coatsStart: coatsAtStart(di), coatsEnd: coatsAfter(di), hung: di, sit: coatsAfter(di) === 0, mucenici: di === 8,
      swallows: fine(ctx),
    };
  }
  return { ...base, nest: di === 0 ? 1 : 2, storkFlies: di === 0, sleep: ctx.phase === "night", swallows: fine(ctx) };
}
// The order of the day's sequences: 1 Mar opens with the swallow and the
// child, then the coat of the day; other days start with the coat.
function dayStep(p, seq) {
  if (p.martisor) return seq === 1 ? "martisor" : seq === 2 ? "shed" : seq % 2 ? "martisor" : "walk";
  if (seq === 1) return "shed";
  return p.sit ? "rest" : "walk";
}

// ---- helpers
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// A card for a tall scene: preferably in a row below the top one (on the top
// row it would cover what is above the cards), in the upper part of the
// screen, the widest of the first few; else the widest top card.
function stageCard(cards, minW, avoid = []) {
  const U = upperCards(cards, minW).filter((c) => !avoid.includes(c.el));
  if (!U.length) return null;
  const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.62);
  const pool = (low.length ? low : U).slice(0, 4);
  return pool.slice().sort((a, b) => b.width - a.width)[0];
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const imgHtml = (sp, x, y, cls = "") => `<img alt="" class="${cls}" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="left:${Math.round(x)}px;top:${Math.round(y)}px">`;
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (a sparkle, a grumble).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Drops falling from (x, y) in parent (rain off the coat).
function drips(run, parent, x0, x1, y, n = 4) {
  const sp = sprites().drip;
  for (let i = 0; i < n; i++) {
    const el = pix(sp, x0 + Math.random() * (x1 - x0), y);
    parent.appendChild(el);
    run.fx(el, [{ transform: "translateY(0)", opacity: 0.9 }, { transform: "translateY(26px)", opacity: 0 }], { duration: 700, delay: i * 260 + Math.random() * 200, easing: "ease-in", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
// Where an actor stands now (feet), read from its running transform.
function actorAt(el) {
  const t = getComputedStyle(el).transform, mx = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: mx.m41 + w / 2, y: mx.m42 + h - 2, top: mx.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Breath clouds in the frost.
function breath(run, x, y) { puff(run, x, y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650 }); }
const actorOf = (run, name) => [...run.stage.querySelectorAll(`[data-sf-actor="${name}"]`)].pop();

// ---- the snowdrops: one cluster per chosen card (a decoration)
const FRACS = [0.62, 0.38, 0.7, 0.3, 0.55, 0.45];
function flowersFor(run, frames, avoid = []) {
  const st = run.ma;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const S = sprites(), sp = S.flowers;
  const spots = cards.slice(0, frames.length).map((c, i) => ({ el: c.el, frac: FRACS[i % FRACS.length], frame: frames[i] }));
  return (st.flowers = run.decorate({
    id: "ghiocei", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const k = box.ctx && box.ctx.family === "snow" ? S.flowersSnow : sp;
      box.el.style.overflow = "hidden";
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, s.frame, left, 0, "fl"));
        s.node = box.el.lastChild;
        s.k = k;
      }
    },
    // Sprouting: each cluster pushes up out of the card (through the snow cap).
    grow: (box) => [...box.el.children].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 1500, delay: 300 + box.i * 280 + i * 120, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(600 + box.i * 280, () => puff(run, box.x + parseFloat(el.style.left) + sp.w / 2, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 18 }));
    }),
  }));
}
// Some clusters come on by a stage (shoot → leaves → bud → open), with a pop.
function blossom(run, d, n, max = 4) {
  if (!d || d.dead) return;
  for (const s of d.data.spots.filter((s) => s.frame < max).sort(() => Math.random() - 0.5).slice(0, n)) {
    s.frame++;
    if (s.node && s.node.isConnected) {
      setFrame(s.node, s.k, s.frame);
      run.fx(s.node, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    }
  }
}

// ---- the mărțișoare pinned on the cards (hanging from their top edge)
const CHARM_SINK = 20;
function charmsFor(run, n, avoid = []) {
  const st = run.ma;
  if (st.charms && !st.charms.dead) return st.charms;
  const sp = sprites().charm0, cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  const spots = cards.filter((_, i) => i % 2 === 0).concat(cards.filter((_, i) => i % 2)).slice(0, n)
    .map((c, i) => ({ el: c.el, frac: [0.22, 0.5, 0.3, 0.42][i % 4], kind: i % CHARMS.length }));
  return (st.charms = run.decorate({
    id: "martisoare", zone: "top", h: sp.h, inset: 8, sink: CHARM_SINK, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const S = sprites();
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const k = S[`charm${s.kind}`], left = Math.round(s.frac * Math.max(0, box.w - k.w));
        box.el.insertAdjacentHTML("beforeend", imgHtml(k, left, 0, "charm"));
        s.node = box.el.lastChild;
        s.x = box.x + left;
      }
      // a gentle sway from the pin
      for (const img of box.el.children) { img.style.transformOrigin = "50% 0"; run.fx(img, [{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], { duration: 1700 + Math.random() * 500, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.3)", opacity: 1, offset: 0.6 }, { transform: "scale(1)" }], { duration: 600, delay: 400 + box.i * 300 + i * 150, easing: "ease-out", fill: "backwards" })),
  }));
}
// Pin a new charm on card c at viewport x (with a pop and a sparkle).
function pinCharm(run, d, c, x) {
  if (!d || d.dead) return false;
  const k = sprites().charm0, z = zoneBox(d, c);
  if (!z || d.data.spots.some((s) => s.el === c.el && Math.abs(s.x + k.w / 2 - x) < 36)) return false;
  const frac = Math.max(0, Math.min(1, (x - k.w / 2 - z.x) / Math.max(1, z.w - k.w)));
  const s = { el: c.el, frac, kind: (d.data.spots.length * 2 + 1) % CHARMS.length };
  d.data.spots.push(s);
  DECOR.redraw(d);
  if (s.node && s.node.isConnected) {
    run.fx(s.node, [{ transform: "scale(0)" }, { transform: "scale(1.4)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 500, easing: "ease-out" });
    rise(run, s.node.parentNode, sprites().spark, parseFloat(s.node.style.left) + k.w / 2, 4, { up: 22, ms: 1200 });
  }
  return true;
}

// ---- the coats hanging on card corners
const COAT_SINK = 16;
function coatsSpec(sp) { return { zone: "top", h: sp.h, inset: 2, sink: COAT_SINK }; }
// Corner slots: right corners of the upper cards, then their left corners.
function coatSlots(cards, sceneEl) {
  const U = upperCards(cards, 80), first = U.filter((c) => c.el === sceneEl);
  const rest = U.filter((c) => c.el !== sceneEl);
  return [...first.map((c) => ({ el: c.el, side: 1 })), ...rest.map((c) => ({ el: c.el, side: 1 })), ...U.map((c) => ({ el: c.el, side: -1 }))];
}
function coatsFor(run, p, sceneEl) {
  const st = run.ma;
  if (st.coats && !st.coats.dead) return st.coats;
  const sp = sprites().coat0, slots = coatSlots(DECOR.forPass(run.owner), sceneEl);
  // the previous days' coats; the scene card's right corner is kept for today's
  const hung = slots.slice(sceneEl ? 1 : 0, (sceneEl ? 1 : 0) + p.hung).map((s, i) => ({ ...s, kind: i % 3 }));
  return (st.coats = run.decorate({
    id: "cojoace", ...coatsSpec(sp), data: { hung, today: slots[0] && sceneEl ? slots[0] : null, todayOn: false },
    pick: (cards, d) => cards.filter((c) => d.data.hung.some((s) => s.el === c.el) || (d.data.today && d.data.todayOn && d.data.today.el === c.el)),
    draw(box) {
      const S = sprites(), list = [...box.data.hung, ...(box.data.todayOn ? [{ ...box.data.today, kind: p.hung % 3, today: true }] : [])];
      for (const s of list) {
        if (s.el !== box.card.el) continue;
        const k = S[`coat${s.kind}`], x = s.side > 0 ? box.w - k.w : 0;
        box.el.insertAdjacentHTML("beforeend", imgHtml(k, x, 0, s.today ? "coat today" : "coat"));
        const img = box.el.lastChild;
        img.style.transformOrigin = "50% 2px";
        run.fx(img, [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], { duration: 2200 + Math.random() * 600, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 600, delay: 300 + box.i * 200 + i * 120, easing: "ease-out", fill: "backwards" })),
  }));
}
// Where today's coat lands, in viewport px (the top-left of its picture).
function todaySlotAt(d) {
  const t = d && !d.dead && d.data.today, c = t && DECOR.cards.find((k) => k.el === t.el);
  if (!c) return null;
  const sp = sprites().coat0, z = zoneBox({ ...coatsSpec(sp), w: sp.w }, c);
  return z ? { x: t.side > 0 ? z.x + z.w - sp.w : z.x, y: z.y } : null;
}

// ---- the scene of the day: Baba Dochia and her sheep on a card
function sceneFor(run, p) {
  const st = run.ma;
  if (st.scene && !st.scene.dead) return st.scene;
  const c = stageCard(DECOR.forPass(run.owner), 150);
  if (!c) return null;
  const S = sprites();
  return (st.scene = run.decorate({
    id: "dochia", zone: "top", h: S.baba0.h, inset: 6, sink: 2,
    data: { el: c.el, coats: p.coatsStart, frame: F.stand, flip: false, roof: false, lantern: p.lantern, plate: false, sheep: SH.graze, gone: false, x: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawScene(run, box); },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 650, easing: "cubic-bezier(.5,0,1,1)", fill: "backwards" })),
  }));
}
// Positions in the scene box (px): Baba and her two sheep behind her.
function sceneSpots(box) {
  const S = sprites(), b = S.baba0, sh = S.sheep;
  const bx = Math.round(Math.max(2 * sh.w + 12, Math.min(box.w - b.w - 4, box.w * 0.56 - b.w / 2)));
  return { bx, s1: [bx - sh.w + 4, b.h - sh.h], s2: [bx - 2 * sh.w + 2, b.h - sh.h - 1] };
}
// A sheep (frame f) with its snow strip on the same frame grid in snow.
function sheepHtml(f, x, y, snow, cls = "sheep") {
  const S = sprites(), k = S.sheep;
  let h = frameHtml(k, f, x, y, cls);
  if (snow) h = h.replace("</div></div>", `<img alt="" src="${S.sheepSnow.url}" width="${k.w * k.n}" height="${k.h}" style="position:absolute;left:0;top:0;transform:translateX(${-f * k.w}px)"></div></div>`);
  return h;
}
// Every strip inside el nibbles (frames graze, graze2).
function nibble(run, el, ms) {
  const w = sprites().sheep.w;
  el.querySelectorAll("img").forEach((img) => run.fx(img, [{ transform: `translateX(${-SH.graze * w}px)` }, { transform: `translateX(${-(SH.graze + 2) * w}px)` }], { duration: ms, iterations: Infinity, easing: "steps(2)" }));
}
function drawScene(run, box) {
  const S = sprites(), D = box.data, P = sceneSpots(box), snow = !!(box.ctx && box.ctx.family === "snow");
  if (D.gone) { box.el.innerHTML = ""; return; }
  const b = S[`baba${D.coats}`], sh = S.sheep;
  let html = sheepHtml(D.sheep, P.s2[0], P.s2[1], snow, "sheep s2") + sheepHtml(D.sheep === SH.lie ? SH.lie : SH.graze2, P.s1[0], P.s1[1], snow, "sheep s1");
  html += frameHtml(b, D.frame, P.bx + D.x, 0, "baba", D.flip);
  if (D.plate) html += imgHtml(S.mucenici, P.bx + D.x + b.w - 4, b.h - S.mucenici.h, "plate");
  box.el.innerHTML = html;
  const bel = box.el.querySelector(".baba"), inner = bel.firstChild;
  if (snow && !D.roof) inner.insertAdjacentHTML("beforeend", imgHtml(S[`babaSnow${D.coats}`], 0, 0, "snow"));
  if (D.roof) inner.insertAdjacentHTML("beforeend", imgHtml(S[`roof${D.coats}`], 0, 0, "roof"));
  if (D.lantern && D.frame !== F.sit) {
    const [lx, ly] = lanternAt(D.coats);
    inner.insertAdjacentHTML("beforeend", imgHtml(S.lantern, lx, ly, "lantern"));
    run.glow(bel, 96, b.w / 2 + (D.flip ? -1 : 1) * (lx + S.lantern.w / 2 - b.w / 2), ly + 8);
  }
  for (const img of box.el.querySelectorAll("img")) img.style.position = "absolute";
  // the sheep graze, nibbling
  if (D.sheep !== SH.lie) box.el.querySelectorAll(".sheep").forEach((el, i) => nibble(run, el, 900 + i * 260));
}
const babaEl = (d) => { const box = firstBox(d); return box && box.el.querySelector(".baba"); };
function setScene(d, o) { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } }
// Alternate two frames n times (fanning).
async function flicker(run, d, a, b, n, ms) {
  for (let i = 0; i < n; i++) { setScene(d, { frame: i % 2 ? b : a }); if (!(await run.sleep(ms))) return false; }
  return true;
}
// A shiver: quick little shakes of her picture.
function shiver(run, d, ms = 1600) {
  const el = babaEl(d);
  if (el) run.fx(el, [0, -1.5, 1.5, -1.5, 1.5, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 260, iterations: Math.round(ms / 260) });
}
// The coat of the day comes off (she is visibly slimmer at once, a puff of
// fleece) and flies to its peg on the card's corner (an arc; in wind, blown
// off with a tumble and an overshoot).
async function shed(run, d, coats, windy, already = false) {
  const S = sprites(), box = firstBox(d);
  if (!already) setScene(d, { coats: d.data.coats - 1, frame: F.stand });
  const el = babaEl(d);
  if (!box || !el) return run.sleep(900);
  const P = sceneSpots(box), b = S[`baba${d.data.coats}`], cx = box.x + P.bx + d.data.x + b.w / 2, cy = box.y + (already ? 10 : b.h * 0.55);
  if (!already) {
    run.fx(el.firstChild, [{ transform: "scale(1.12,.9)" }, { transform: "scale(.94,1.06)", offset: 0.5 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
    puff(run, cx, cy, { parent: d.g, n: 8, spread: 40, colour: "#fff6e2", ms: 560 });
  }
  const to = todaySlotAt(coats), k = S.coatFly;
  if (!to) return run.sleep(900);
  const fly = pix(k, cx - k.w / 2, cy - k.h / 2);
  d.g.appendChild(fly);
  const dx = to.x - (cx - k.w / 2), dy = to.y + 4 - (cy - k.h / 2), lift = windy ? 90 : 46, spin = windy ? 540 : 20;
  const kf = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10, over = windy ? Math.sin(t * Math.PI) * 30 : 0;
    return { transform: `translate(${dx * t + over}px,${dy * t - lift * 4 * t * (1 - t)}px) rotate(${spin * t}deg)` };
  });
  run.fx(fly, kf, { duration: windy ? 1300 : 900, easing: "ease-in-out", fill: "forwards" }).finished.then(() => fly.remove(), () => fly.remove());
  if (!(await run.sleep(windy ? 1300 : 900))) return false;
  fly.remove();
  if (!coats.dead) {
    coats.data.todayOn = true;
    DECOR.redraw(coats);
    const t = firstBox(coats) && [...coats.boxes.values()].map((bx) => bx.el.querySelector(".today")).find(Boolean);
    if (t) run.fx(t, [{ transform: "rotate(-16deg)" }, { transform: "rotate(9deg)", offset: 0.4 }, { transform: "rotate(-4deg)", offset: 0.75 }, { transform: "rotate(0)" }], { duration: 900, easing: "ease-out" });
  }
  return true;
}
// Baba Dochia's moment on the card: the reaction to the weather, the coat of
// the day, then she leaves with her sheep (or, on the 9th, sits down).
async function sceneDay(run, ctx, p) {
  const st = run.ma, d = sceneFor(run, p);
  if (!d) return true;
  const coats = coatsFor(run, p, d.data.el), S = sprites();
  if (!(await run.sleep(1400))) return false;
  const box = () => firstBox(d), mouth = () => { const b = box(), P = b && sceneSpots(b); return b ? [b.x + P.bx + d.data.x + (d.data.flip ? 12 : S.baba0.w - 12), b.y + 2 * (TOP + 5) + 2] : null; };
  const m = p.mood;
  if (m === "sun") {
    if (!(await flicker(run, d, F.fan, F.fan2, 8, 260))) return false;
    const b = box();
    if (b) for (let i = 0; i < 3; i++) rise(run, b.el, S.spark, sceneSpots(b).bx + 8 + i * 14, 6, { delay: i * 260, up: 26 });
    if (!(await shed(run, d, coats, false))) return false;
    if (!(await flicker(run, d, F.fan, F.fan2, 4, 260))) return false;
    setScene(d, { frame: F.stand });
  } else if (m === "cold") {
    setScene(d, { frame: F.hug });
    shiver(run, d, 2400);
    const b = box();
    if (b) rise(run, b.el, S.grumble, sceneSpots(b).bx + S.baba0.w - 8, 4, { dx: 10, up: 22, ms: 2200 });
    for (let i = 0; i < 3; i++) { const q = mouth(); if (q && (p.cold || ctx.family === "snow")) breath(run, q[0], q[1]); if (!(await run.sleep(700))) return false; }
    if (!(await shed(run, d, coats, false))) return false;
    // she reaches for it to put it back on … but the day's count still goes down
    setScene(d, { frame: F.reach });
    if (!(await run.sleep(1400))) return false;
    setScene(d, { frame: F.hug });
    shiver(run, d, 1800);
    if (!(await run.sleep(1800))) return false;
  } else if (m === "rain") {
    // off it comes, straight over her head; then she hangs it up to drip
    // (and takes the next one over her head for the walk)
    if (!(await run.sleep(500))) return false;
    setScene(d, { coats: d.data.coats - 1, roof: true });
    const e0 = babaEl(d);
    if (e0) run.fx(e0.firstChild, [{ transform: "scale(1.1,.92)" }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    for (let i = 0; i < 3; i++) {
      const b = box();
      if (b) { const P = sceneSpots(b), w = S.baba0.w; drips(run, b.el, P.bx + 4, P.bx + w - 4, 10, 3); }
      if (!(await run.sleep(1000))) return false;
    }
    setScene(d, { roof: false });
    if (!(await shed(run, d, coats, false, true))) return false;
  } else if (m === "wind") {
    if (!(await run.sleep(600))) return false;
    if (!(await shed(run, d, coats, true))) return false;
    setScene(d, { frame: F.reach });
    const b = box();
    if (b) b.el.querySelectorAll(".sheep").forEach((el, i) => run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-8px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, delay: i * 140 }));
    if (!(await run.sleep(1500))) return false;
    setScene(d, { frame: F.stand });
  } else if (m === "lantern") {
    for (const flip of [true, false, true, false]) { setScene(d, { flip }); if (!(await run.sleep(900))) return false; }
    if (!(await shed(run, d, coats, false))) return false;
  } else {
    const el = babaEl(d);
    if (el) run.fx(el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.3 }, { transform: "translateY(0)" }], { duration: 500, iterations: 2 });
    if (!(await run.sleep(1400)) || !(await shed(run, d, coats, false))) return false;
  }
  if (!(await run.sleep(900))) return false;
  if (p.sit) {
    // 9 March: in her blouse at last, she sits down content, mucenici by her side
    setScene(d, { frame: F.sit, flip: false, plate: !!p.mucenici, sheep: SH.lie });
    const b = box();
    if (b) for (let i = 0; i < 3; i++) rise(run, b.el, S.spark, sceneSpots(b).bx + 10 + i * 12, 8, { delay: 300 + i * 300, up: 24 });
    st.sitting = true;
    return run.sleep(2500);
  }
  // off along the card and down from its end
  const b = box();
  if (b) {
    const P = sceneSpots(b), dist = Math.max(30, b.w - P.bx - S.baba0.w / 2);
    for (const el of b.el.children) {
      run.fx(el, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${dist}px,0)`, opacity: 1, offset: 0.8 }, { transform: `translate(${dist + 30}px,16px)`, opacity: 0 }], { duration: (dist / 50) * 1000 + 600, fill: "forwards" });
    }
    const img = b.el.querySelector(".baba img");
    if (img) run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.baba0.w}px)` }], { duration: 560, iterations: Infinity, easing: "steps(4)" });
    b.el.querySelectorAll(".sheep img").forEach((im) => run.fx(im, [{ transform: `translateX(${-SH.walk * S.sheep.w}px)` }, { transform: `translateX(${-(SH.walk + 4) * S.sheep.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" }));
    if (!(await run.sleep((dist / 50) * 1000 + 600))) return false;
  }
  setScene(d, { gone: true });
  DECOR.retire(d);
  return true;
}

// ---- characters on the cards
// Baba Dochia's pass with her sheep following her trail (two actors that
// replay her positions a moment later; card-tied like her).
async function dochiaPass(run, ctx, p, side) {
  const S = sprites(), look = LOOKS.of(ctx), n = p.coatsEnd, b = S[`baba${n}`];
  const pass = cardPass(run, {
    sprite: b, name: "dochia", side, look, speed: 46, cycle: 620,
    dress: (el) => {
      if (look.acc === "umbrella") run.wear(el, S[`roof${n}`], 0, 0, "roof");
      else if (look.acc === "snow") run.wear(el, S[`babaSnow${n}`], 0, 0, "snow");
      if (p.lantern) { const [lx, ly] = lanternAt(n); run.wear(el, S.lantern, lx, ly, "lantern"); run.glow(el, 100, lx + S.lantern.w / 2, ly + 8); }
    },
  });
  const el = actorOf(run, "dochia");
  if (el) herd(run, el, ctx);
  return pass;
}
// The sheep follow her trail, each a little later (fx only: run.move would
// become the pass's current animation, which a scroll cancels).
async function herd(run, lead, ctx) {
  const S = sprites(), sp = S.sheep, snow = ctx.family === "snow", cold = ctx.band === "freezing";
  const sheep = [700, 1300].map((delay) => {
    const el = run.actor(sp, "sheep");
    el.dataset.sfTied = "";
    el.style.opacity = "0";
    if (snow) run.wear(el, S.sheepSnow, null, null, "snow");
    return { el, delay, img: [...el.querySelectorAll("img.st")], at: null, a: null, loop: null, pose: -2 };
  });
  const trail = [], t0 = performance.now();
  let lastBreath = 0;
  const pose = (s, f) => {
    if (s.pose === f) return;
    s.pose = f;
    if (s.loop) { s.loop.forEach((a) => a.cancel()); s.loop = null; }
    if (f < 0) s.loop = s.img.map((img) => run.fx(img, [{ transform: `translateX(${-SH.walk * sp.w}px)` }, { transform: `translateX(${-(SH.walk + 4) * sp.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" }));
    else s.img.forEach((img) => { img.style.transform = `translateX(${-f * sp.w}px)`; });
  };
  const place = (s, q) => {
    const to = `translate(${Math.round(q.x - sp.w / 2)}px,${Math.round(q.y - sp.h + 2)}px)`;
    if (s.a) s.a.cancel();
    s.a = run.fx(s.el, [{ transform: s.at || to }, { transform: to }], { duration: 110, fill: "forwards" });
    s.at = to;
  };
  try {
    while (!run.dead) {
      const alive = lead.isConnected && !run.halted;
      if (alive) {
        const q = actorAt(lead), now = performance.now() - t0;
        if (q.x > -500) trail.push({ t: now, ...q });
      }
      if (run.halted) break;
      const now = performance.now() - t0;
      let moving = false;
      for (const s of sheep) {
        const tt = now - s.delay;
        let i = trail.length - 1;
        while (i > 0 && trail[i].t > tt) i--;
        const q = trail[i];
        if (!q || trail[0].t > tt) continue;
        moving = true;
        if (s.el.style.opacity === "0") s.el.style.opacity = "1";
        const prev = trail[Math.max(0, i - 2)], dx = q.x - prev.x, dy = q.y - prev.y;
        if (Math.abs(dx) > 0.5) s.el.fl.style.transform = dx < 0 ? "scaleX(-1)" : "";
        pose(s, Math.abs(dy) > 1.5 ? SH.jump : Math.abs(dx) > 0.3 ? -1 : SH.stand);
        place(s, q);
        if (cold && performance.now() - lastBreath > 1400 && Math.abs(dy) < 1) { lastBreath = performance.now(); puff(run, q.x + (dx < 0 ? -12 : 12), q.y - 14, { n: 2, spread: 6, colour: "#eef3fb", ms: 600 }); }
      }
      // done: she has left and the last sheep has reached the end of her trail
      if (!alive && (!trail.length || now - sheep[1].delay > trail[trail.length - 1].t + 150)) break;
      if (!alive && !moving && now > 4000) break;
      if (!(await run.sleep(100))) break;
    }
  } finally {
    for (const s of sheep) {
      if (s.loop) s.loop.forEach((a) => a.cancel());
      const fade = run.fx(s.el, [{ opacity: +s.el.style.opacity || 0 }, { opacity: 0 }], { duration: 150, fill: "forwards" });
      fade.finished.then(() => s.el.remove(), () => s.el.remove());
      if (run.dead) s.el.remove();
    }
  }
}
// The child on 1 March: walks the cards and pins a mărțișor wherever she
// stops on a card that has none near.
function childPass(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), d = run.ma.charms;
  const p = cardPass(run, {
    sprite: S.child, name: "child", side, look,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [2, -14], strips: { snow: S.childSnow }, glow: 90 }),
  });
  const el = actorOf(run, "child");
  let pinned = 0, lastX = null, wait = 0, lastBreath = 0;
  (async () => {
    while (el && el.isConnected && !run.dead && !run.halted) {
      const q = actorAt(el);
      if (ctx.band === "freezing" && performance.now() - lastBreath > 1300) { lastBreath = performance.now(); breath(run, q.x + q.d * 8, q.top + 14); }
      const c = DECOR.cards.find((k) => Math.abs(q.y - (k.top - (k.cap ? 2 : 0))) < 3 && q.x > k.l + 20 && q.x < k.r - 20);
      if (c && pinned < 3 && (lastX === null || Math.abs(q.x - lastX) > 60) && --wait <= 0 && pinCharm(run, d, c, q.x)) {
        pinned++;
        lastX = q.x;
        wait = 6;
        run.fx(el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.9)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
      }
      if (!(await run.sleep(100))) return;
    }
  })();
  return p;
}

// ---- the lead-up: the child twisting the cord on a card
const CORD_MAX = 60; // art px of cord when it is done
function cordFor(run, p) {
  const st = run.ma;
  if (st.cord && !st.cord.dead) return st.cord;
  const S = sprites(), c = stageCard(DECOR.forPass(run.owner), 160) || stageCard(DECOR.cards, 120);
  if (!c) return null;
  return (st.cord = run.decorate({
    id: "snur", zone: "top", h: S.childSit.h + 14, inset: 8, sink: 2,
    data: { el: c.el, len: Math.round(p.cordFrom * CORD_MAX), frame: 0, done: false, wet: false, lantern: p.lantern },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawCord(run, box); },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el, [{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" })),
  }));
}
function drawCord(run, box) {
  const S = sprites(), D = box.data, k = S.childSit, cs = S.cord, top = 14, x = 10;
  const wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  const L = Math.min(cs.w - 4, Math.max(0, D.len * 2)), cx = x + k.w - 6, cy = top + k.h - 8;
  let html = "";
  // in rain an umbrella in her hand, its shaft behind her (column 8 at her hands)
  if (wet) { const u = sharedArt().umbrella; html += imgHtml(u, x + 2 * 10 + 1 - 17, top - u.h + 20, "umbrella"); }
  html += frameHtml(k, D.done ? 2 : D.frame, x, top, "kid");
  html += `<div class="cord" style="position:absolute;left:${cx}px;top:${cy}px;width:${L + 2}px;height:${cs.h}px;overflow:hidden"><img alt="" src="${cs.url}" width="${cs.w}" height="${cs.h}" style="position:absolute;left:0;top:0"></div>`;
  if (D.done) html += imgHtml(S.charm0, x + k.w - 10, top - 4, "made");
  if (D.lantern) html += imgHtml(S.lantern, x - S.lantern.w + 2, top + k.h - S.lantern.h, "lantern");
  box.el.innerHTML = html;
  for (const img of box.el.querySelectorAll(":scope > img")) img.style.position = "absolute";
  if (D.lantern) run.glow(box.el, 110, x + 6, top + k.h - 10);
  if (D.done) { const m = box.el.querySelector(".made"); m.style.transformOrigin = "50% 0"; run.fx(m, [{ transform: "rotate(-8deg)" }, { transform: "rotate(8deg)" }], { duration: 900, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
  if (box.ctx && WINDY.has(box.ctx.condition)) { const c = box.el.querySelector(".cord"); c.style.transformOrigin = "0 50%"; run.fx(c, [{ transform: "rotate(0)" }, { transform: "rotate(-6deg)" }], { duration: 700, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }); }
}
// Twist the cord for a while: it grows a little at every turn.
async function twist(run, d, p, steps) {
  const goal = Math.round(p.cordTo * CORD_MAX);
  for (let i = 0; i < steps; i++) {
    if (!d || d.dead) return true;
    d.data.frame = i % 2;
    if (i % 2 === 0 && d.data.len < goal) d.data.len = Math.min(goal, d.data.len + 2);
    DECOR.redraw(d);
    const box = firstBox(d);
    if (box && p.cold && i % 4 === 0) breath(run, box.x + 10 + 18, box.y + 14 + 12);
    if (!(await run.sleep(520))) return false;
  }
  return true;
}

// ---- the afterglow: the stork's nest on a card corner and the sheep grazing
function nestFor(run, p) {
  const st = run.ma;
  if (st.nest && !st.nest.dead) return st.nest;
  const S = sprites(), U = upperCards(DECOR.forPass(run.owner), 120);
  const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.7);
  const c = low[0] || U[1] || U[0];
  if (!c) return null;
  return (st.nest = run.decorate({
    id: "barza", zone: "top-right", w: S.nest.w + 4, h: S.stork.h + S.nest.h - 6, inset: 4, sink: 3,
    data: { el: c.el, stage: p.storkFlies ? 0 : 2, stork: !p.storkFlies, frame: p.sleep ? 2 : 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, k = S.stork, n = S.nest, sy = box.h - n.h;
      let html = "";
      if (D.stork) html += frameHtml(k, D.frame, Math.round((box.w - k.w) / 2) + 2, 0, "stork");
      html += frameHtml(n, D.stage, 2, sy, "nst");
      box.el.innerHTML = html;
    },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.5)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  }));
}
async function clatter(run, d) {
  if (!d || d.dead || !d.data.stork || d.data.frame === 2) return run.sleep(1200);
  for (let i = 0; i < 6; i++) { d.data.frame = i % 2; DECOR.redraw(d); if (!(await run.sleep(220))) return false; }
  d.data.frame = 0;
  DECOR.redraw(d);
  return run.sleep(600);
}
function grazeFor(run, p, avoid) {
  const st = run.ma;
  if (st.graze && !st.graze.dead) return st.graze;
  const S = sprites(), c = stageCard(DECOR.forPass(run.owner), 150, avoid);
  if (!c) return null;
  return (st.graze = run.decorate({
    id: "oi", zone: "top", h: S.sheep.h, inset: 6, sink: 2, data: { el: c.el, off: 0, sleep: p.sleep },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, k = S.sheep, room = Math.max(0, box.w - 2 * k.w - 20), x0 = Math.min(room, D.off);
      const snow = box.ctx && box.ctx.family === "snow";
      box.el.innerHTML = sheepHtml(D.sleep ? SH.lie : SH.graze, x0 + 4, 0, snow) + sheepHtml(D.sleep ? SH.lie : SH.graze2, x0 + k.w + 14, 0, snow);
      box.el.querySelectorAll(".sheep").forEach((el, i) => {
        el.querySelectorAll("img").forEach((img) => { img.style.position = "absolute"; });
        if (!D.sleep) nibble(run, el, 800 + i * 300);
      });
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "backwards" }),
  }));
}
// The sheep nibble their way along the card, a step at a time.
async function graze(run, d, steps) {
  for (let i = 0; i < steps; i++) {
    if (!d || d.dead) return true;
    if (!d.data.sleep) {
      d.data.off += 8;
      DECOR.redraw(d);
      const b2 = firstBox(d);
      if (b2) b2.el.querySelectorAll(".sheep").forEach((el) => run.fx(el, [{ transform: "translateX(-8px)" }, { transform: "translateX(0)" }], { duration: 500, easing: "ease-out" }));
    }
    if (!(await run.sleep(1500))) return false;
  }
  return true;
}

// ---- fixed to the screen
function cordSwallowPass(run, d) {
  return flyby(run, {
    sprite: sprites().cordSwallow, name: "swallow", dir: d, ms: 6500, frames: 2, frameMs: 220,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 22 + 6 * Math.sin(t * Math.PI * 2) - 6 * t }),
  });
}
function swallowsPass(run, d) {
  return flyby(run, {
    sprite: sprites().swallows, name: "swallows", dir: d, ms: 5000, frames: 2, frameMs: 200,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 14 + 5 * Math.sin(t * Math.PI * 1.5) }),
  });
}
function storkPass(run, d) {
  return flyby(run, {
    sprite: sprites().storkFly, name: "stork", dir: d, ms: 6000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 12 + 10 * t * t }),
  });
}

// ---- one sequence
async function martisor(run, ctx) {
  const st = run.ma || (run.ma = { seq: 0 }), p = plan(ctx);
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  if (p.part === "lead") {
    // Snowdrops push up through the cards; a child twists the red-and-white
    // cord (it grows turn by turn; on the second day she ties the bow and
    // holds up the finished mărțișor).
    const cd = cordFor(run, p);
    const fl = flowersFor(run, p.flowers, cd ? [cd.data.el] : []);
    if (st.seq > 1) blossom(run, fl, 1 + (st.seq % 2), p.tie ? 4 : 2);
    if (!(await twist(run, cd, p, 16))) return;
    if (cd && !cd.dead && p.tie && cd.data.len >= CORD_MAX && !cd.data.done) {
      cd.data.done = true;
      DECOR.redraw(cd);
      const b = firstBox(cd);
      if (b) for (let i = 0; i < 3; i++) rise(run, b.el, sprites().spark, 34 + i * 10, 12, { delay: i * 250, up: 24 });
      if (!(await run.sleep(3500))) return;
    }
    if (cd && cd.data.done) { blossom(run, fl, 1, 4); if (!(await run.sleep(3000))) return; }
    await run.sleep(1000);
    return;
  }
  if (p.part === "day") {
    const step = dayStep(p, st.seq);
    const sc = step === "shed" || st.sitting ? sceneFor(run, p) : null;
    if (sc || st.scene || p.hung) coatsFor(run, p, sc ? sc.data.el : st.scene ? st.scene.data.el : null);
    charmsFor(run, p.charms, sc ? [sc.data.el] : []);
    flowersFor(run, p.flowers, sc ? [sc.data.el] : []);
    if (step === "martisor") {
      // 1 March: the swallow brings the cord across the sky; the child pins
      // mărțișoare on the cards
      if (!(await cordSwallowPass(run, side))) return;
      if (await run.settle(1500)) await childPass(run, ctx, -side);
    } else if (step === "shed") {
      if (!(await sceneDay(run, ctx, p))) return;
      if (!p.sit && (await run.settle(1500))) await dochiaPass(run, ctx, p, side);
    } else if (step === "rest") {
      // 9 March, later on: she rests content with her sheep; swallows fly over
      const d = st.scene, el = babaEl(d);
      if (el) run.fx(el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)", offset: 0.5 }, { transform: "translateY(0)" }], { duration: 900, iterations: 3 });
      if (p.swallows) { if (!(await swallowsPass(run, side))) return; } else if (!(await run.sleep(4000))) return;
      await run.sleep(3000);
      return;
    } else {
      if (await run.settle(1500)) await dochiaPass(run, ctx, p, side);
      if (p.swallows && st.seq % 2 === 0 && (await run.sleep(1500))) await swallowsPass(run, -side);
    }
    await run.sleep(1200);
    return;
  }
  // The afterglow: the charms thin out, crocuses and violets join the
  // snowdrops, a stork builds on a card corner, the sheep graze.
  const nest = nestFor(run, p);
  const gz = grazeFor(run, p, nest ? [nest.data.el] : []);
  charmsFor(run, p.charms, [gz && gz.data.el].filter(Boolean));
  flowersFor(run, p.flowers, [nest && nest.data.el, gz && gz.data.el].filter(Boolean));
  if (nest && !nest.data.stork && !p.sleep) {
    const fly = storkPass(run, side);
    const arrive = run.sleep(3600).then((ok) => { if (ok && !nest.dead) { nest.data.stork = true; nest.data.stage = p.nest; DECOR.redraw(nest); } return ok; });
    if (!(await graze(run, gz, 3))) return;
    await Promise.all([fly, arrive]);
  } else if (!(await graze(run, gz, 2))) return;
  if (!(await clatter(run, nest))) return;
  if (p.swallows && st.seq % 2 === 0 && !(await swallowsPass(run, side))) return;
  if (!(await graze(run, gz, 3))) return;
  await run.sleep(1000);
}

defineSeason({
  id: "martisor",
  name: "Mărțișor",
  date: DATE.fixed(3, 1, 3, 9),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: martisor,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" }, // 1 March in a late snow: caps, the swallow still brings the cord
    caps: true,
    flyby: { name: "the swallow with the cord", select: '[data-sf-actor="swallow"]' },
    decor: { name: "the mărțișoare", id: "martisoare", min: 1 },
  },
  internals: {
    ART, MA_PAL, BABA, F, BW, BH, TOP, CX, ROOF, SNOW_ON, SHEEP, SH, CHILD, CHILD_SIT, CORD, CHARMS, FLOWERS, FLOWERS_SNOW, OPEN, COATS, COAT_FLY,
    SWALLOW, CORD_SWALLOW, SWALLOWS, STORK, NEST, STORK_FLY, MUCENICI, CORD_MAX,
    torsoHw, widest, staffX, babaFrame, mood, coatsAtStart, coatsAfter, cordSpan, flowerPlan, charmsAtStart, plan, dayStep, coatSlots, upperCards, sprites,
  },
});
} // end of season martisor

// ==== season mos-nicolae (src/seasons/mos-nicolae.js) ====
{ // a block: names declared in this season stay local to it
// mos-nicolae: Moș Nicolae, 4–8 Dec (lead-up 4–5: a child polishes boots and sets them out, on the 5th from dusk they stand ready; the day 6: at night Moș Nicolae walks the cards and fills each boot he passes (one gets the twig), by day the child finds them full and he leaves far away; afterglow 7–8: the child eats an orange among the wrappers, then only the twig is left)
//
// The Romanian St Nicholas eve: on 5 December children polish their boots and
// set them by the door; in the night Moș Nicolae, an old man in a long
// burgundy coat, a fur căciulă and a walking staff, with a sack on his back,
// fills them with an orange, sweets and nuts; a child who was a little
// naughty also finds a thin twig (nuielușa), alongside the sweets. He is a
// folk gift-bringer, drawn deliberately unlike this card's Santa: long coat
// to the ankles, round fur hat, staff and sack, burgundy and fur-brown
// instead of red and white trim. Not a bishop: no mitre, crozier or cross.
//
// The boots are the heart: one card decoration ("boots", a pair per card)
// whose state per card goes plain → polished → full → full with the twig.
// Card-tied things go through cardPass and run.decorate; the far figure on
// the day is a viewport flyby. Weather: snow (snow on hats, cuffs and toes,
// footprints in the caps), rain (umbrellas; no staff then), night or fog (a
// lantern hangs from his staff; the child carries a warm glow), freezing
// (breath puffs), hot (he carries his coat over his arm), storm (hurry).

// ---- art
const MN_PAL = {
  ...PAL,
  m: "#7d2140", q: "#521629", f: "#5b4638", h: "#8d7461", i: "#dfe3ea", c: "#f28a1d", t: "#7a4b25", x: "#3a2b2a",
}; // m burgundy coat, q its dark hem, f / h fur hat, i beard shade, c orange, t staff wood, x boot leather
const pad = (rows, n) => rows.map((r) => r + ".".repeat(n));
// Lay a layer over rows: every non-"." character of the layer wins.
const over = (rows, layer) => rows.map((r, i) => (layer[i] ? [...r].map((ch, j) => (layer[i][j] && layer[i][j] !== "." ? layer[i][j] : ch)).join("") : r));
// Replace characters in some rows: { row: [[from, to], …] }.
const recolour = (rows, map) => rows.map((r, i) => (map[i] ? map[i].reduce((s, [a, b]) => s.split(a).join(b), r) : r));

// Moș Nicolae, 16 × 22 art before the staff column (18 × 22 with it). Rows
// 0–19: căciulă, face, long beard, the sack on his back (left), the coat
// with a woven sash; rows 20–21: the feet under the long hem.
const MN_BODY = [
  ".....hhhhh......", "....hfhhfhfh....", "....ffffffff....", "....fhffhffh....", "....nsssssss....", "....nssssskss...",
  "....nnnnnnnns...", "...lnnnnnnnnn...", "..llmnnnnnnnm...", ".lllmmnnnnnmmm..", ".lblmmmnnnmmmm..", ".lllmmmmnmmmmss.",
  ".lblaaaaaaaaa...", ".lllmmmmmmmmm...", "..lbmmmmmmmmm...", "...mmmmmmmmmm...", "...qmmmmmmmmm...", "...qmmmmmmmmmm..",
  "..qqmmmmmmmmmm..", "..qqqqqqqqqqqq..",
];
const MN_FEET = [
  ["...kk.....kk....", "..kkk.....kkk..."], [".....kk.kk......", "....kkk.kkk....."],
  ["..kk.......kk...", ".kkk.......kkk.."], ["......kkkk......", ".....kkkkkk....."],
  ["...kkk...kkk....", "................"], [".kk..........kk.", "kkk..........kkk"], // jump, slip
];
const MN_HEMS = ["..qqqqqqqqqqqq..", "...qqqqqqqqqqq..", "..qqqqqqqqqqqq..", "...qqqqqqqqqqq..", "..qqqqqqqqqqqq..", ".qqqqqqqqqqqqqq."];
// In the heat: shirt sleeves and trousers, the coat folded over his arm.
const MN_HOT = {
  8: "..llwnnnnnnnw...", 9: ".lllwwnnnnnwww..", 10: ".lblwwwnnnwwww..", 11: ".lllwwwwnwwwwss.", 12: ".lblaaaaaaammm..",
  13: ".lll.aaaaaqmmm..", 14: "..lb.aaaaaqmmq..", 15: ".....aaaaa.qmq..", 16: ".....aa.aa..q...", 17: ".....aa.aa......",
  18: ".....aa.aa......", 19: ".....aa.aa......",
};
const MN_HOT_FEET = [
  ["....kk..kk......", "....kkk.kkk....."], ["....kk.kk.......", "....kkkkkk......"], ["....kk..kk......", "....kkk.kkk....."],
  [".....kkkk.......", ".....kkkkk......"], ["....kkk.kkk.....", "................"], ["...kk....kk.....", "..kkk....kkk...."],
];
// Snow on the căciulă, the shoulders and the sack.
const MN_SNOW = { 0: [["h", "n"]], 1: [["f", "n"]], 7: [["l", "n"]], 8: [["m", "n"]] };
// The staff (col 14, gripped at row 11), optionally with a lantern on a short arm.
const STAFF = Array.from({ length: 22 }, (_, i) => (i === 1 ? "..............a..." : i >= 2 ? "..............t..." : ".................."));
const LANTERN = fr(STAFF, { 1: "..............aaa.", 2: "..............t.k.", 3: "..............tkkk", 4: "..............tkyk", 5: "..............tkyk", 6: "..............tkkk" });
// The six frames (walk 0–3, jump, slip) of one look: hold "staff" | "lantern" | "none" (umbrella), coat "coat" | "snow" | "hot".
function nicolae(hold, coat) {
  return MN_FEET.map((feet, f) => {
    let body = [...fr(MN_BODY, { 19: MN_HEMS[f] }), ...(coat === "hot" ? MN_HOT_FEET[f] : feet)];
    if (coat === "hot") body = fr(body, MN_HOT);
    if (coat === "snow") body = recolour(body, MN_SNOW);
    if (f === 5) body = fr(body, { 9: "slllmmnnnnnmmm.." }); // slip: the back arm flung out
    body = pad(body, 2);
    return hold === "none" ? body : over(hold === "lantern" ? LANTERN : STAFF, body);
  });
}
const HOLDS = ["staff", "lantern", "none"], COATS = ["coat", "snow", "hot"];
const mnKey = (hold, coat) => `mn_${hold}_${coat}`;
// Which of his looks for this sequence (pure: the unit tests check it).
function nicolaeLook(look, band) {
  const hold = look.acc === "umbrella" ? "none" : look.glow ? "lantern" : "staff";
  const coat = band === "hot" ? "hot" : look.acc === "snow" ? "snow" : "coat";
  return { key: mnKey(hold, coat), hold, coat };
}
// Where the umbrella goes on him (its shaft ends in his front hand) and the lantern's centre (px on the outlined grid).
const MN_UMBRELLA = [13, -8], MN_LAMP = [34, 11], MN_MOUTH = [8, 15];

// The child, 12 × 16: knitted green hat with a pom-pom, yellow scarf, blue coat.
const CH_TOP = [
  "....nn......", "...eeee.....", "..eeeeee....", "..wewewe....", "..asssss....", "..assskss...", "...sssrs....",
  "...yyyyyy...", "..yuuuuuu...", "..uuuuuuuss.", "..uuuuuuu...", "..uuuuuuu...", "...kkkkk....",
];
const CH_LEGS = [
  ["...kk.kk....", "..kk...kk...", ".aaa....aaa."], ["....kkk.....", "....kkk.....", "....aaaa...."],
  ["...kk.kk....", "...kk..kk...", "..aaa..aaa.."], ["....kkk.....", "....kk.k....", "....aaaaa..."],
  ["...kk.kk....", "..kk...kk...", "..aa....aa.."], [".kk.....kk..", "kk.......kk.", "aa.......aa."],
];
function child(snow) {
  return CH_LEGS.map((legs, f) => {
    let top = CH_TOP;
    if (f === 4) top = fr(top, { 8: "s.yuuuuuu.s.", 9: "..uuuuuuu..." }); // jump: arms up
    if (f === 5) top = fr(top, { 9: ".suuuuuuuus." }); // slip: arms out
    if (snow) top = fr(top, { 1: "...nnnn....." });
    return [...top, ...legs];
  });
}
const CH_UMBRELLA = [5, -12], CH_MOUTH = [6, 15];
// The child sitting on a card's edge eating an orange, 13 × 15 (rows 12–14
// hang over the front of the card): orange in the lap, a segment to the
// mouth, chewing (eyes shut, happy).
const SIT = [
  "....nn.......", "...eeee......", "..eeeeee.....", "..wewewe.....", "..asssss.....", "..assskss....", "...sssrs.....",
  "...yyyyyy....", "..yuuuuuu....", "..uuuuuuscc..", "..uuuuuuucc..", "..kkkkkkkkkk.", ".........kk..", ".........kk..", ".........aaa.",
];
const SITTING = [SIT, fr(SIT, { 6: "...sssrsc....", 7: "...yyyyyys...", 9: "..uuuuuuucc.." }), fr(SIT, { 5: "..assskks....", 6: "...sssrk....." })];

// A pair of boots, 13 × 13: rows 0–4 the filling (or nothing), rows 5–12 the
// boots (dark leather, light cuffs; a white glint when polished). Frames:
// plain, polished, full (an orange, wrapped sweets, nuts), full with the twig.
const BOOTS = [
  ".llll.llll...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxxxxxxxx..", ".xxxxxxxxxxxx", ".aaaaaaaaaaaa",
];
const EMPTY5 = Array(5).fill(".".repeat(13));
const FILL = ["........e....", ".......ccc...", "..v...ccccc..", ".yry..ccccc..", ".lvl.l.ccc..."];
const TWIG_IN = ["...b.b.......", "....b........", "...rbr.......", "....b........", "....b........"];
const BOOT_FRAMES = [
  [...EMPTY5, ...BOOTS],
  [...EMPTY5, ...fr(BOOTS, { 2: ".xnxx.xnxx...", 3: ".xnxx.xnxx..." })],
  [...FILL, ...BOOTS],
  [...over(FILL, TWIG_IN), ...BOOTS],
];
const BOOT_SNOW = BOOT_FRAMES.map((f) => fr(f, { 5: ".nnnn.nnnn...", 10: ".xxxxxxxxxxnn" }));
const PLAIN = 0, POLISHED = 1, FULL = 2, TWIG = 3;
// The twig left over, propped on a card corner, 7 × 14, with a little red bow.
const TWIG_ART = [
  ".....b.", ".b...b.", "..b.b..", "...bb..", "..rbr..", "...b...", "..b....", "..b....", "..b....", ".b.....", ".b.....", ".b.....", "b......", "b......",
];
// Sweet wrappers and orange peel, 16 × 4.
const LITTER = ["......r.........", ".cc..yry.....v..", "c..c.........vv.", "........ll..c.cc"];

const ART = {
  ...Object.fromEntries(HOLDS.flatMap((hold) => COATS.map((coat) => [mnKey(hold, coat), { frames: nicolae(hold, coat), pal: MN_PAL }]))),
  far: { frames: nicolae("staff", "coat").slice(0, 4), scale: 1, pal: MN_PAL },
  farLamp: { frames: nicolae("lantern", "coat").slice(0, 4), scale: 1, pal: MN_PAL },
  child: { frames: child(false), pal: MN_PAL }, childSnow: { frames: child(true), pal: MN_PAL },
  sitting: { frames: SITTING, pal: MN_PAL },
  boots: { frames: BOOT_FRAMES, pal: MN_PAL }, bootsSnow: { frames: BOOT_SNOW, pal: MN_PAL },
  twig: { frames: [TWIG_ART], pal: MN_PAL }, litter: { frames: [LITTER], pal: MN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: polish | tiptoe (lead), fill | joy (day), orange | twig (after)
//   boots: how many pairs stand on cards; frame: their state at the start
function plan(ctx) {
  const late = ctx.phase === "dusk" || ctx.phase === "night";
  if (ctx.part === "lead") {
    const eve = ctx.daysToDay <= 1; // 5 Dec
    return { scene: eve && late ? "tiptoe" : "polish", boots: eve ? 4 : 2, frame: POLISHED };
  }
  if (ctx.part === "after") {
    return ctx.daysFromDay <= 1 ? { scene: "orange", boots: 2, frame: PLAIN, litter: true } : { scene: "twig", boots: 0, frame: PLAIN, twig: true };
  }
  return ctx.phase === "night" || ctx.phase === "dawn" ? { scene: "fill", boots: 5, frame: POLISHED } : { scene: "joy", boots: 5, frame: FULL, far: true };
}

// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => a.top - b.top || a.left - b.left);
}

// One decoration of little things standing on chosen cards: spots = [{ el
// (the card), frac (along its top), frame }]. sprite(box) picks the picture
// (e.g. with snow); frames sit side by side, shown through a window.
function spots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = `<div style="position:absolute;left:${left}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-(s.frame || 0) * sp.w}px)"></div>`;
      s.cx = box.x + left + sp.w / 2;
      s.top = box.card.top;
      if (o.drawn) o.drawn(box, s);
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-14px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, delay: box.i * 160, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Change one spot's frame in place (and remember it for redraws).
function setFrame(d, s, frame) {
  s.frame = frame;
  const box = d.boxes.get(s.el), img = box && box.el.querySelector("img");
  if (!img) return null;
  img.style.transform = `translateX(${-frame * parseFloat(img.parentNode.style.width)}px)`;
  return box.el.firstChild;
}

// The boots of this window: made once (on the first sequence), on the upper cards.
function bootsFor(run, p) {
  if (run.mnBoots && !run.mnBoots.dead) return run.mnBoots;
  const cards = upperCards(DECOR.forPass(run.owner), 100);
  if (cards.length < 2 || !p.boots) return null;
  const list = cards.slice(0, p.boots).map((c) => ({ el: c.el, frac: 0.18 + Math.random() * 0.64, frame: p.frame }));
  if (p.scene === "joy") list[Math.floor(Math.random() * list.length)].frame = TWIG;
  const S = sprites();
  return (run.mnBoots = spots(run, "boots", list, { h: S.boots.h, sink: 3, sprite: (box) => (box.ctx && box.ctx.family === "snow" ? S.bootsSnow : S.boots) }));
}

// Where an actor stands now (feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Follow an actor while it is on the stage: tick(pos, el) every ~100 ms.
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
// The spot an actor's feet are at (on that card's top, within reach), or null.
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
// Breath in the cold: a small white puff from the mouth every ~1.5 s.
function breath(run, look, mouth) {
  let next = 0;
  return (pos) => {
    if (!look.cold || performance.now() < next) return;
    next = performance.now() + 1300 + Math.random() * 600;
    puff(run, pos.x + pos.d * mouth[0], pos.top + mouth[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}
const SWEETS = ["#f28a1d", "#f2c443", "#d63a33", "#5a8fd6", "#3f9a4a"];
const sweetsPuff = (run, d, x, y) => SWEETS.forEach((colour) => puff(run, x, y, { parent: d.g, n: 2, spread: 26, colour, ms: 520 }));

// A character pass on the cards with the season's looks; tick follows it.
function pass(run, ctx, who, o = {}) {
  const S = sprites(), look = { ...LOOKS.of(ctx), cold: ctx.band === "freezing" };
  run.mnSide = -(run.mnSide || -1);
  let sp, dress;
  if (who === "nicolae") {
    const nl = nicolaeLook(look, ctx.band);
    sp = S[nl.key];
    dress = (el) => {
      LOOKS.dress(run, el, look, { umbrella: MN_UMBRELLA });
      if (nl.hold === "lantern") run.glow(el.fl, 72, MN_LAMP[0], MN_LAMP[1]);
      else if (look.glow) run.glow(el.fl, 72, MN_UMBRELLA[0] + 17, 26); // under the umbrella at night
    };
  } else {
    sp = look.acc === "snow" ? S.childSnow : S.child;
    dress = (el) => LOOKS.dress(run, el, look, { umbrella: CH_UMBRELLA, glow: 64 });
  }
  const id = who === "nicolae" ? { name: "nicolae" } : { name: "child" };
  const p = cardPass(run, { sprite: sp, ...id, side: run.mnSide, look, dress, ...o.pass });
  const el = [...run.stage.querySelectorAll(`[data-sf-actor="${id.name}"]`)].pop();
  const puffs = breath(run, look, who === "nicolae" ? MN_MOUTH : CH_MOUTH);
  if (el) follow(run, el, (pos, e) => { puffs(pos); if (o.tick) o.tick(pos, e); });
  return p;
}
// A little hop for joy on the spot (the frame window jumps; cardPass keeps walking).
const hop = (run, el) => run.fx(el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 460, easing: "ease-out" });

// The child peeks up from the bottom corner of the screen at the boots, looks
// round and ducks away (fixed to the screen).
async function peek(run, ctx) {
  const S = sprites(), sp = ctx.family === "snow" ? S.childSnow : S.child, el = run.actor(sp, "child-peek");
  el.dataset.sfFixed = "";
  const left = run.mnSide > 0 ? "6vw" : `calc(94vw - ${sp.w}px)`;
  if (run.mnSide < 0) el.fl.style.transform = "scaleX(-1)";
  const at = (dy) => ({ transform: `translate(${left},calc(100vh - ${dy}px))` });
  const ok = await run.beats(
    () => run.move(el, [at(0), at(sp.h * 0.6)], 700, "ease-out"), 1200,
    () => { el.fl.style.transform = el.fl.style.transform ? "" : "scaleX(-1)"; return true; }, 700,
    () => { el.fl.style.transform = el.fl.style.transform ? "" : "scaleX(-1)"; return true; }, 900,
    () => run.move(el, [at(sp.h * 0.6), at(0)], 500, "ease-in"),
  );
  el.remove();
  return ok;
}

// The far figure: Moș Nicolae small and slow along the top of the screen, leaving.
function farAway(run, ctx) {
  const S = sprites(), lamp = ctx.phase === "dusk" || ctx.family === "fog", d = run.mnSide > 0 ? 1 : -1;
  return flyby(run, {
    sprite: lamp ? S.farLamp : S.far, name: "nicolae-far", dir: d, ms: 15000, frames: 4, frameMs: 720,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 9 + 0.6 * Math.sin(t * Math.PI * 14) }), slope: () => 0,
    glow: lamp ? { size: 40, x: 17, y: 5 } : null,
  });
}

// ---- one sequence
async function mosNicolae(run, ctx) {
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const d = bootsFor(run, p);
  if (p.scene === "polish" || p.scene === "tiptoe") {
    if (p.scene === "tiptoe") {
      for (const box of d ? d.boxes.values() : []) run.fx(box.el.firstChild, [{ opacity: 1 }, { opacity: 0.75 }, { opacity: 1 }], { duration: 1800, iterations: 3, delay: box.i * 300 });
      if (!(await peek(run, ctx)) || !(await run.settle(1500))) return;
    }
    // By day the child walks past, giving each pair a last shine; at dusk on the eve it tiptoes.
    const done = new Set();
    await pass(run, ctx, "child", {
      pass: p.scene === "tiptoe" ? { speed: 34, cycle: 820, footprints: true } : {},
      tick: (pos) => { const s = spotAt(d, pos); if (s && !done.has(s)) { done.add(s); puff(run, s.cx, s.top - 18, { parent: d.g, n: 6, spread: 20, colour: "#fff3b0" }); } },
    });
    await run.sleep(1500);
  } else if (p.scene === "fill") {
    // In the night: he fills every pair he passes; one per sequence also gets the twig.
    let twig = !run.mnTwig;
    await pass(run, ctx, "nicolae", {
      pass: { speed: 46, cycle: 640 },
      tick: (pos) => {
        const s = spotAt(d, pos, 17);
        if (!s || s.frame >= FULL) return;
        const g = setFrame(d, s, twig ? TWIG : FULL);
        if (twig) run.mnTwig = true;
        twig = false;
        if (g) run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.3 }, { transform: "translateY(-4px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 480, easing: "ease-out" });
        sweetsPuff(run, d, s.cx, s.top - 22);
      },
    });
    await run.sleep(2000);
  } else if (p.scene === "joy") {
    // By day: the child finds the boots full and jumps for joy; far away he leaves.
    const found = new Set();
    await pass(run, ctx, "child", {
      tick: (pos, el) => { const s = spotAt(d, pos); if (s && !found.has(s)) { found.add(s); hop(run, el); sweetsPuff(run, d, s.cx, s.top - 22); } },
    });
    if (await run.sleep(800)) await farAway(run, ctx);
  } else if (p.scene === "orange") {
    // The day after: plain boots, wrappers and peel; the child sits on a card eating an orange.
    if (!run.mnSit) {
      const cards = upperCards(DECOR.forPass(run.owner), 120).filter((c) => !(d && d.data.spots.some((s) => s.el === c.el)));
      const c = cards[0];
      if (c) {
        const S = sprites();
        run.mnSit = spots(run, "child-orange", [{ el: c.el, frac: 0.3, frame: 0 }], {
          h: S.sitting.h, sink: 8, sprite: () => S.sitting,
          drawn: (box) => {
            const img = box.el.querySelector("img"), w = S.sitting.w, k = (n) => ({ transform: `translateX(${-n * w}px)`, easing: "steps(1,end)" });
            run.fx(img, [0, 0, 1, 2, 2, 1, 2, 0, 0].map((n, i, a) => ({ ...k(n), offset: i / (a.length - 1) })), { duration: 6400, iterations: Infinity });
          },
        });
        spots(run, "wrappers", [{ el: c.el, frac: 0.62, frame: 0 }], { h: S.litter.h, sink: 1, sprite: () => S.litter });
      }
    }
    const sit = run.mnSit;
    for (let i = 0; i < 4; i++) {
      if (!(await run.sleep(3000 + Math.random() * 1500))) return;
      const box = sit && !sit.dead && [...sit.boxes.values()][0];
      if (box) puff(run, box.data.spots[0].cx + 8, box.y + 14, { parent: sit.g, n: 3, spread: 14, colour: "#f28a1d", ms: 600 });
    }
  } else {
    // The last day: only the twig is left on a card corner; the child strolls past, the twig sways.
    if (!run.mnTwigLeft) {
      const c = upperCards(DECOR.forPass(run.owner))[1], S = sprites();
      if (c) run.mnTwigLeft = run.decorate({
        id: "twig", zone: "top-right", w: S.twig.w, h: S.twig.h, inset: 8, sink: 2, data: { el: c.el },
        pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
        draw: (box) => { box.el.style.transformOrigin = "30% 100%"; box.el.innerHTML = `<img alt="" src="${S.twig.url}" width="${S.twig.w}" height="${S.twig.h}">`; },
        grow: (box) => run.fx(box.el, [{ transform: "rotate(-30deg)", opacity: 0 }, { transform: "rotate(0)", opacity: 1 }], { duration: 700, easing: "ease-out" }),
      });
    }
    const tw = run.mnTwigLeft;
    let swayed = 0;
    await pass(run, ctx, "child", {
      pass: { speed: 55 },
      tick: (pos) => {
        const box = tw && !tw.dead && [...tw.boxes.values()][0];
        if (!box || performance.now() < swayed || Math.abs(pos.y - box.card.top) > 8 || Math.abs(pos.x - (box.x + box.w / 2)) > 24) return;
        swayed = performance.now() + 2000;
        run.fx(box.el, [0, 9, -6, 3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1100, easing: "ease-in-out" });
      },
    });
    await run.sleep(1500);
  }
}

defineSeason({
  id: "mos-nicolae",
  name: "Moș Nicolae",
  date: DATE.fixed(12, 6),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: mosNicolae,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" },
    caps: true,
    actor: { name: "Moș Nicolae", select: '[data-sf-actor="nicolae"]' },
    decor: { name: "the boots", id: "boots", min: 2 },
  },
  internals: { ART, MN_PAL, MN_BODY, BOOT_FRAMES, BOOT_SNOW, TWIG_ART, SITTING, nicolae, child, nicolaeLook, plan, upperCards, PLAIN, POLISHED, FULL, TWIG, sprites },
});
} // end of season mos-nicolae

// ==== season opt-martie (src/seasons/opt-martie.js) ====
{ // a block: names declared in this season stay local to it
// opt-martie: 8 Martie, 8 Mar (lead-up 6–7: a child draws a card for mum, an "8" and a tulip, and hides a bouquet behind a card; the day: a flower grows on every card and opens through the day, the child brings a flower and the card to a grandmother, a mother and a teacher waiting on the cards, one hug and one heart each, bees in mild sun; afterglow 9–10: the bouquet in a vase on a card beside the card, petals falling on the second day)
//
// 8 Martie (International Women's Day) as it is kept in Romania: the day of
// mothers, grandmothers and women teachers, with spring flowers (tulips,
// hyacinths, mimosa branches) and a card the children draw themselves. It is
// about appreciation: the women are shown as different people (a grandmother
// in a shawl with her glasses, a mother in a coat, a teacher with a book) and
// never with kitchen or housework things; the one heart comes with the hug.
//
// The date sits inside Mărțișor's days (1–9 March): on 8 March both are on
// their main day, and by the overlap rule the holiday with more main days
// (Mărțișor, nine) yields the date, so 8 Martie keeps its only day. 6–7 and
// 9–10 March are Mărțișor's, so the lead-up and the afterglow show only in
// preview; they are kept light but real.
//
// Card-tied (run.decorate): the flowers on the cards, the drawing, the hidden
// bouquet, the meeting, the vase. On the cards (cardPass): the child.
// Fixed to the screen (flyby): the bees, the petals in the wind. Weather:
// snow (the flowers come up through the snow caps and wear a little snow
// hat), rain (the child keeps the bouquet under an umbrella, droplets sparkle
// on the flowers), freezing (the bouquet wrapped in paper, breath puffs),
// wind (petals blow across the screen), night (flowers closed; the card and
// the bouquet wait on a card in a lantern glow), hot (the flowers droop until
// the child comes round with a watering can).

// ---- art
const WM_PAL = {
  ...PAL,
  p: "#ef7fae", // pink tulip
  m: "#f6a9bd", // a blush
  c: "#8a5fd0", // hyacinth
  q: "#c3a2f2", // hyacinth, light
  i: "#8fd463", // fresh green
  f: "#fbe9a0", // mimosa, light
  h: "#b4b4be", // grey hair
  x: "#dedee6", // light grey (paper, hair shine)
  j: "#3f7f88", // teal coat
  t: "#a55a8a", // plum shawl
  z: "#cbe8f0", // vase glass
};
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
const recolour = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = blank(W, f.length + 2).map((r) => [...r]);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return g.map((r) => r.join(""));
  });
}

// The child, 11 × 16, facing right: dark hair, red jumper, blue trousers.
// The front hand (art 9, 10) holds what the child carries.
const CHILD_UP = [
  "...aaaa....", "..aaaaaa...", ".aaaaaaaa..", ".aassssss..", ".aassskss..", ".aassssss..", "..ssssms...", "...ssss....",
  "..rrrrrr...", ".rrrrrrr...", ".rrrrrrrss.", ".rrrrrr....", "..uuuuu....",
];
const CHILD_LEGS = [
  ["..uu.uu....", ".uu...uu...", ".kk...kkk.."], ["...uuu.....", "...uuu.....", "...kkkk...."],
  ["..uu.uu....", "..uu..uu...", "..kk..kkk.."], ["...uuu.....", "...u.uu....", "...kkkk...."],
  ["..uu..uu...", ".uu....uu..", ".kk....kk.."], [".uu....uu..", "uu......uu.", "kk......kk."],
];
const CHILD_SLIP = { 9: "srrrrrrr.s.", 10: ".rrrrrrrss." };
const CHILD = CHILD_LEGS.map((legs, f) => [...fr(CHILD_UP, f === 5 ? CHILD_SLIP : {}), ...legs]);
// Offering: the arm raised towards the person (the bouquet goes up with it).
const CHILD_GIVE = [...fr(CHILD_UP, { 9: ".rrrrrrrss.", 10: ".rrrrrr...." }), ...CHILD_LEGS[1]];
// Sitting on a card, drawing (12 × 13): the crayon hand moves (2 frames).
const CHILD_SIT_UP = CHILD_UP.slice(0, 9).map((r) => r + ".");
const CHILD_SIT = [
  [...CHILD_SIT_UP, ".rrrrrrrsy..", ".rrrrrr.....", ".uuuuuuuuu..", ".uuuuuuuuukk"],
  [...CHILD_SIT_UP, ".rrrrrrr....", ".rrrrrrsy...", ".uuuuuuuuu..", ".uuuuuuuuukk"],
];

// What the child carries (on the outlined grid; HOLD: where it goes on the
// child, px from the child's top-left, so its grip is in the front hand).
const BOUQUET = [".r..p..", "rrr.ppp", "rrryppp", ".ryfyp.", ".eiyie.", "..eie..", "..uuu..", "..eie..", "...e..."];
const BOUQUET_WRAP = [".r..p..", "rrrypp.", "wrryypw", "wwwwwww", ".wxwwx.", ".wwwxw.", "..uuu..", "..wxw..", "...w..."];
const CAN = [".vvv....", "v...v..v", "vvvvv.v.", "vvvvvv..", "vvvvv..."];
const HOLD = { bouquet: [12, 8], give: [12, 6], can: [14, 20] };
const UMB = [2, -12]; // the shared umbrella's top-left: its shaft ends in the front hand

// The women, 13 × 20, facing right; frames: waiting (0), holding the tulip
// she was given (1). A grandmother (grey bun, glasses, plum shawl), a mother
// (long hair, teal coat, boots), a teacher (dark bob, red cardigan, a book).
const GRAN_W = [
  ".....hh......", "....hhhh.....", "...hxhhhh....", "..hhhhhhhh...", "..hhhssssss..", "..hhskkskks..", "..hhsssssss..", "...hssssms...",
  ".....ssss....", "....ttttt....", "...ttttttt...", "..ttttttttt..", "..ttwtttttt..", "..ttttttttts.", "..uuuuuuuu...", "..uuuuuuuu...",
  "..uuuuuuuu...", "..uuuuuuuuu..", "..uuuuuuuuu..", "...kk...kk...",
];
const MUM_W = [
  ".............", "....aaaa.....", "...aaaaaa....", "..aaaaaaaa...", "..aaassssss..", "..aaassskss..", "..aaassssss..", "..aaasssms...",
  "..aa..sss....", "...jjjjjjj...", "..jjjjjjjjj..", "..jjjyjjjjj..", "..jjjjjjjjj..", "..jjjyjjjjs..", "..jjjjjjjj...", "..jjjyjjjj...",
  "..jjjjjjjj...", "...kk..kk....", "...kk..kk....", "..bbb..bbb...",
];
const TEACHER_W = [
  ".............", "....kkkk.....", "...kkkkkk....", "..kkkkkkkk...", "..kkkssssss..", "..kkksskss...", "..kkksssss...", "..kk.ssmss...",
  ".....ssss....", "...dddwddd...", "..ddddwdddd..", "..dduuuuddd..", "..ddunnudd...", "..dduuuudds..", "...aaaaaaa...", "...aaaaaaa...",
  "..aaaaaaaaa..", "....ss.ss....", "....ss.ss....", "...kkk.kkk...",
];
// Holding the tulip in the front hand, a little smile (the mouth row).
const holding = (w) => stamp(fr(w, { 13: w[13].slice(0, 10) + "..." }), ["..p", ".pp", "..e", "..e", "..e", ".se"], 10, 7);
const WOMEN = { gran: [GRAN_W, holding(GRAN_W)], mum: [MUM_W, holding(MUM_W)], teacher: [TEACHER_W, holding(TEACHER_W)] };
const SLEEVE = { gran: "t", mum: "j", teacher: "d" };
// The hug, 21 × 20: the child (left, facing right) and the woman (right,
// facing left) with her arm round the child's back.
function hugFrame(who) {
  const s = SLEEVE[who], w = mirror(WOMEN[who][0]);
  let g = stamp(blank(21, 20), [...CHILD_UP, ...CHILD_LEGS[1]], 1, 4);
  g = stamp(g, w, 8, 0);
  g = fr(g, { 12: g[12].slice(0, 3) + "s" + s.repeat(6) + g[12].slice(10), 13: g[13].slice(0, 4) + s.repeat(5) + g[13].slice(9) });
  return g;
}
const HUGS = Object.fromEntries(Object.keys(WOMEN).map((k) => [k, [hugFrame(k)]]));
const RECIPIENTS = ["gran", "mum", "teacher"];

// The hand-drawn card, 9 × 10 (propped up): blank (0), the "8" (1), the
// stem and leaves (2), the tulip and a small heart (3: done).
const SHEET_DONE = [
  "wwwwwwwww", "wpwpwuuuw", "wpppwuwuw", "wpppwuuuw", "wwewwuwuw", "weewwuuuw", "wwewwwwww", "wweewrwrw", "wwewwrrrw", "wwwwwwrww",
];
const SHEET = [
  SHEET_DONE.map((r) => r.replace(/[^w]/g, "w")),
  SHEET_DONE.map((r) => r.replace(/[^wu]/g, "w")),
  SHEET_DONE.map((r) => r.replace(/[^wue]/g, "w")),
  SHEET_DONE,
];
const SHEET_STAGES = SHEET.length - 1;

// Flowers on the cards, 7 × 12: sprout (0), bud (1), open (2), closed for
// the night (3), drooping in the heat (4). Kinds: three tulips, a hyacinth,
// a mimosa branch.
const STEM = ["...e...", "...e.i.", ".i.eii.", ".iie...", "..ie...", "...e...", "..eee.."];
const SPROUT = [...blank(7, 8), "...i...", "..ii...", "..ie...", "..eee.."];
const HEADS = {
  tulip: {
    bud: [".......", ".......", "...i...", "..CiC..", "..CCC.."], open: [".......", ".C.C.C.", ".CCCCC.", ".CCCCC.", "..CCC.."],
    closed: [".......", "..C.C..", "..CCC..", "..CCC..", "...C..."], droop: ["....ee.", "...e..e", "...e.CC", ".i.eCCC", ".iie.C."],
  },
  hyacinth: {
    bud: [".......", ".......", "...i...", "..iqi..", "..qiq.."], open: ["...q...", "..qcq..", ".cqcqc.", ".qcqcq.", "..cqc.."],
    closed: [".......", "...q...", "..qcq..", "..cqc..", "..qcq.."], droop: ["....ee.", "...e.qc", "...ecqc", ".i.eqcq", ".iie.c."],
  },
  mimosa: {
    bud: [".......", ".......", "..i.i..", ".iei.i.", "..ie..."], open: [".y..f..", "yfy.yfy", ".y.e.y.", "..fye.y", ".yfe..."],
    closed: [".......", "..y....", ".yy.y..", "..ye.y.", "..ye..."], droop: ["....ee.", "...e.yf", "...eyfy", ".i.e.y.", ".iie..."],
  },
};
function flowerFrames(kind, colour) {
  const H = HEADS[kind], c = (rows) => rows.map((r) => r.replace(/C/g, colour));
  const top = (head) => [...c(head), ...STEM];
  const droop = [...blank(7, 3), ...c(H.droop), ...STEM.slice(3), "...e...", "..eee.."].slice(0, 12);
  return [SPROUT, top(H.bud), top(H.open), top(H.closed), droop];
}
const KINDS = [["tulip", "r"], ["hyacinth", "c"], ["tulip", "p"], ["mimosa", "y"], ["tulip", "y"]];
const FLOWERS = KINDS.map(([k, c]) => flowerFrames(k, c));
// In snow: a little snow hat on each head and a mound round the stem.
const snowHat = (f, i) => {
  if (i === 0) return fr(f, { 11: "nneeenn" });
  const g = f.map((r) => [...r]);
  for (let x = 0; x < 7; x++) for (let y = 0; y < 8; y++) if (g[y][x] !== ".") { if (g[y][x] !== "e" && g[y][x] !== "i") g[y][x] = "n"; break; }
  g[11] = [..."nneeenn"];
  g[10] = [...g[10].join("").replace(/^\.\./, "nn").replace(/\.\.$/, "nn")];
  return g.map((r) => r.join(""));
};
const FLOWERS_SNOW = FLOWERS.map((frames) => frames.map(snowHat));
const SPROUTF = 0, BUD = 1, OPEN = 2, CLOSED = 3, DROOP = 4;

// The bouquet in a jar (the night of the day), 7 × 13, and in a vase (the
// afterglow), 11 × 16: full (0), a tulip losing its petals (1).
const JAR = [...BOUQUET.slice(0, 6), ".zzzzz.", ".zeiez.", ".zvvvz.", ".zvvvz.", ".zvvvz.", ".zzzzz.", "......."].slice(0, 13);
const VASE_FULL = [
  "..p...r....", ".ppp.rrr...", ".ppp.rrr.y.", "q.p.c.r.yfy", "cq.eqee..y.", ".ce.ce.e.e.", "..eeeeee...", "...eeeee...",
  "..zzzzzzz..", "..zeeeeez..", "..zveveez..", "..zvvvvvz..", "...zvvvz...", "...zvvvz...", "..zzvvvzz..", "..zzzzzzz..",
];
const VASE = [VASE_FULL, fr(VASE_FULL, { 0: "......r....", 1: "..p..rrr...", 2: ".p.p.rrr.y.", 3: "q...c.r.yfy" })];

// Small things: the one heart (5 × 4), a bee (7 × 5, wings up / down),
// petals (3 × 2, tumbling).
const HEART = ["rr.rr", "rmrrr", ".rrr.", "..r.."];
const BEE = [["..nn...", ".nnn...", "kykyky.", "ykykyk.", ".k.k..."], [".......", ".......", "kykyky.", "ykykykn", ".k.knn."]];
const PETAL = (c) => [[`${c}${c}.`, `.${c}${c}`], [`.${c}.`, `${c}${c}${c}`]];

const ART = {
  child: { frames: CHILD, pal: WM_PAL }, childSnow: { frames: snowTop(CHILD), ring: false },
  childGive: { frames: [CHILD_GIVE], pal: WM_PAL }, childSit: { frames: CHILD_SIT, pal: WM_PAL },
  bouquet: { frames: [BOUQUET], pal: WM_PAL }, bouquetWrap: { frames: [BOUQUET_WRAP], pal: WM_PAL }, can: { frames: [CAN], pal: WM_PAL },
  gran: { frames: WOMEN.gran, pal: WM_PAL }, mum: { frames: WOMEN.mum, pal: WM_PAL }, teacher: { frames: WOMEN.teacher, pal: WM_PAL },
  hugGran: { frames: HUGS.gran, pal: WM_PAL }, hugMum: { frames: HUGS.mum, pal: WM_PAL }, hugTeacher: { frames: HUGS.teacher, pal: WM_PAL },
  sheet: { frames: SHEET, pal: WM_PAL },
  ...Object.fromEntries(FLOWERS.map((f, i) => [`flower${i}`, { frames: f, pal: WM_PAL }])),
  ...Object.fromEntries(FLOWERS_SNOW.map((f, i) => [`flowerSnow${i}`, { frames: f, pal: WM_PAL }])),
  jar: { frames: [JAR], pal: WM_PAL }, vase: { frames: VASE, pal: WM_PAL },
  heart: { frames: [HEART], pal: WM_PAL }, bee: { frames: BEE, pal: WM_PAL },
  petalP: { frames: PETAL("p"), pal: WM_PAL }, petalR: { frames: PETAL("r"), pal: WM_PAL }, petalY: { frames: PETAL("y"), pal: WM_PAL },
};
const sprites = lazyArt(ART);
const HUG_SP = { gran: "hugGran", mum: "hugMum", teacher: "hugTeacher" };
const CHILD_MOUTH = [[5, 14]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", night = ctx.phase === "night";
  return {
    wet, night,
    snow: ctx.family === "snow",
    freezing: ctx.band === "freezing",
    hot: ctx.band === "hot" && !wet && !night,
    wind: WINDY.has(ctx.condition),
    // Bees: sunny or bright and mild or warmer (a clear, cool March afternoon will do too).
    bees: ((ctx.family === "clear" || ctx.family === "partly") && ["mild", "warm", "hot"].includes(ctx.band) || (ctx.family === "clear" && ctx.band === "cool"))
      && !night && ctx.phase !== "dawn" && !WINDY.has(ctx.condition),
  };
}
// How far the flowers are at the start of a window on the day (they open
// through the day, a little more every sequence).
const bloomBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 2, dusk: 3, night: 3 })[phase] ?? 1;
// One flower's frame: its own lag behind the bloom level, closed at night,
// drooping in the heat until watered.
function flowerFrame(level, lag, w, watered) {
  const s = Math.max(SPROUTF, Math.min(OPEN, level - lag));
  if (w.night) return s >= BUD ? CLOSED : s;
  if (w.hot && s === OPEN && !watered) return DROOP;
  return s;
}
// Which flowers a card gets: n-th card seen (reading order), j-th flower on it.
const KIND_SEQ = [0, 3, 1, 2, 3, 4, 1, 0, 4, 2];
const kindOf = (n, j) => KIND_SEQ[(n + j * 5) % KIND_SEQ.length];
const lagOf = (n, j) => (n * 2 + j) % 3;
// Who waits on the n-th meeting of the window.
const recipient = (seq) => RECIPIENTS[(Math.max(1, seq) - 1) % RECIPIENTS.length];
function plan(ctx) {
  const w = weatherOf(ctx), di = ctx.dayIndex || 0;
  const carry = w.freezing ? "bouquetWrap" : "bouquet";
  if (ctx.part === "lead") {
    // 6 Mar: the drawing begins (the 8, the stem); 7 Mar: it is finished and the bouquet is hidden.
    return { scene: "draw", sheetFrom: di === 0 ? 0 : 2, sheetTo: di === 0 ? 2 : SHEET_STAGES, hide: di >= 1, carry, w };
  }
  if (ctx.part === "day") {
    if (w.night) return { scene: "night", level: bloomBase("night"), carry, w };
    return { scene: "give", level: bloomBase(ctx.phase), water: w.hot, carry, w };
  }
  const second = (ctx.daysFromDay || 1) >= 2;
  return { scene: w.night ? "vase-night" : "vase", who: second ? "mum" : "gran", petals: second, vase: second ? 1 : 0, w };
}

// ---- helpers
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Cards below the top row (tall things on the top row would cover the header above it), else any.
function lowCards(cards, minW) {
  const U = upperCards(cards, minW), low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.7);
  return low.length ? low : U;
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="display:block;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
// A picture pinned inside a frameHtml element (an item in a hand, an umbrella).
function pinHtml(sp, x, y, look) {
  return `<img alt="" data-look="${look}" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="position:absolute;left:${x}px;top:${y}px">`;
}
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="display:block">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (the heart).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  el.className = o.cls || "";
  parent.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: "translate(0,-8px) scale(1)", opacity: 1, offset: 0.25 }, { transform: `translate(0,-${o.up || 34}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 2200, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
function breath(run, cold, mouths) {
  let next = 0, i = 0;
  return (pos) => {
    if (!cold || performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    const m = mouths[i++ % mouths.length];
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}

// ---- the flowers: one or two on every card (a decoration)
function flowersFor(run, p) {
  const st = run.wm;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const h = sprites().flower0.h;
  return (st.flowers = run.decorate({
    id: "flowers", zone: "top", h, inset: 4, sink: 3,
    data: { level: p.level, cards: new Map(), seen: 0, watered: new Set(), spots: [], last: new Map() },
    pick: (cards) => cards.filter((c) => c.width >= 60),
    draw(box) { drawFlowers(run, box); },
    grow: (box) => [...box.el.querySelectorAll(".fl")].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${h}px)` }, { transform: "translateY(0)" }], { duration: 1300, delay: 200 + box.i * 220 + i * 140, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(400 + box.i * 220, () => puff(run, box.x + parseFloat(el.style.left) + 9, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 16 }));
    }),
  }));
}
function drawFlowers(run, box) {
  const S = sprites(), D = box.data, ctx = box.ctx || run.ctx(), w = weatherOf(ctx), snow = w.snow;
  let info = D.cards.get(box.card.el);
  if (!info) D.cards.set(box.card.el, (info = { n: D.seen++, count: box.w > 300 ? 2 : 1 }));
  D.spots = D.spots.filter((s) => s.card !== box.card.el);
  const sp0 = S.flower0, fracs = info.count === 2 ? [0.06, 0.94] : [info.n % 2 ? 0.08 : 0.92];
  box.el.style.overflow = "visible";
  fracs.forEach((frac, j) => {
    const kind = kindOf(info.n, j), key = `${info.n}-${j}`, k = (snow ? S[`flowerSnow${kind}`] : S[`flower${kind}`]);
    const f = flowerFrame(D.level, lagOf(info.n, j), w, D.watered.has(key));
    const left = Math.round(frac * Math.max(0, box.w - sp0.w));
    box.el.insertAdjacentHTML("beforeend", frameHtml(k, f, left, 0, "fl"));
    const node = box.el.lastChild;
    node.dataset.frame = f;
    node.dataset.kind = kind;
    D.spots.push({ card: box.card.el, key, cx: box.x + left + sp0.w / 2, top: box.card.top, node, frame: f });
    const was = D.last.get(key);
    D.last.set(key, f);
    if (was != null && was !== f && !box.first) run.fx(node, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.1)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    // Rain: droplets sparkle on the petals.
    if (w.wet && (f === OPEN || f === BUD)) for (let d = 0; d < 2; d++) {
      const dot = document.createElement("div");
      dot.className = "pt drop";
      dot.style.cssText = `left:${left + 4 + d * 7}px;top:${4 + d * 3}px;background:#eaf7ff;width:2px;height:2px`;
      box.el.appendChild(dot);
      run.fx(dot, [{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }], { duration: 900 + d * 400 + info.n * 70, iterations: Infinity, easing: "ease-in-out" });
    }
  });
}
// The flowers come on a little more (redrawn with a pop where a frame changed).
function bloom(run, d) {
  if (!d || d.dead) return;
  d.data.level++;
  DECOR.redraw(d);
}
const droopy = (d) => !!d && !d.dead && d.data.spots.some((s) => s.frame === DROOP);
const spotAt = (d, pos, reach = 14) => (d && !d.dead ? d.data.spots.find((s) => Math.abs(pos.y - s.top) < 10 && Math.abs(pos.x - s.cx) < reach) : null);

// ---- the lead-up: the drawing on a card, the bouquet hidden behind another
function drawingFor(run, p) {
  const st = run.wm;
  if (st.drawing && !st.drawing.dead) return st.drawing;
  const S = sprites(), c = lowCards(DECOR.forPass(run.owner), 120)[0];
  if (!c) return null;
  return (st.drawing = run.decorate({
    id: "drawing", zone: "top-left", w: S.childSit.w + S.sheet.w + 10, h: S.childSit.h, inset: 24, sink: 2,
    data: { el: c.el, sheet: p.sheetFrom, child: true, arm: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, ctx = box.ctx || run.ctx(), w = weatherOf(ctx);
      let html = frameHtml(S.sheet, D.sheet, S.childSit.w + 2, box.h - S.sheet.h, "sheet");
      if (D.child) html += frameHtml(S.childSit, D.arm, 0, 0, "sitter");
      box.el.innerHTML = html;
      if (D.child && w.wet) box.el.querySelector(".sitter").insertAdjacentHTML("beforeend", pinHtml(sharedArt().umbrella, 4, -24, "umbrella"));
      if (w.night || ctx.family === "fog") run.glow(box.el, 110, box.w / 2, box.h / 2);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }),
  }));
}
// The child draws a while (the crayon hand moves), one stage of the card at a time.
async function drawAWhile(run, d, to) {
  if (!d || d.dead) return run.sleep(3000);
  const S = sprites();
  for (let i = 0; i < 12; i++) {
    const box = firstBox(d), sitter = box && box.el.querySelector(".sitter");
    d.data.arm = i % 2;
    if (sitter) setFrame(sitter, S.childSit, d.data.arm);
    if (i % 4 === 3 && d.data.sheet < to) {
      d.data.sheet++;
      const sh = box && box.el.querySelector(".sheet");
      if (sh) {
        setFrame(sh, S.sheet, d.data.sheet);
        run.fx(sh, [{ transform: "scale(1)" }, { transform: "scale(1.12)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
      }
    }
    if (!(await run.sleep(380))) return false;
  }
  return true;
}
function hiddenFor(run, avoid) {
  const st = run.wm;
  if (st.hidden && !st.hidden.dead) return st.hidden;
  const S = sprites(), b = S.bouquet, show = 14;
  const cards = upperCards(DECOR.forPass(run.owner), 120).filter((c) => !avoid.includes(c.el));
  const c = cards[cards.length > 1 ? 1 : 0] || cards[0];
  if (!c) return null;
  return (st.hidden = run.decorate({
    id: "hidden", zone: "top-right", w: b.w, h: show, inset: 18, sink: 0, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    // Only the flower heads show over the card's edge: the rest is behind it.
    draw(box) { box.el.style.overflow = "hidden"; box.el.innerHTML = `<img alt="" src="${b.url}" width="${b.w}" height="${b.h}" style="display:block">`; },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: `translateY(${-b.h}px)` }, { transform: `translateY(${-b.h}px)`, offset: 0.2 }, { transform: "translateY(0)" }], { duration: 1500, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" }),
  }));
}

// ---- the day: one woman waits on a card; the child brings a flower and the card
function meetingFor(run, who, avoid) {
  const S = sprites(), st = run.wm;
  const cards = lowCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const c = cards[(st.meets || 0) % cards.length];
  st.meets = (st.meets || 0) + 1;
  return run.decorate({
    id: "meeting", zone: "top", h: S[who].h, inset: 10, sink: 2, data: { el: c.el, who, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawMeeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".woman"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
function meetSpots(box, who) {
  const S = sprites(), W = S[who], gx = Math.round(Math.min(box.w - W.w - 4, Math.max(S.child.w + 40, box.w * 0.62)));
  return { gx, meet: gx - S.child.w + 4, cy: W.h - S.child.h, hug: gx - 14 };
}
function drawMeeting(run, box) {
  const S = sprites(), D = box.data, P = meetSpots(box, D.who), ctx = box.ctx || run.ctx(), w = weatherOf(ctx);
  const W = S[D.who], carry = w.freezing ? S.bouquetWrap : S.bouquet, umb = sharedArt().umbrella;
  const t = Math.min(1, (performance.now() - D.t0) / D.ms);
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  if (D.stage === "hug") {
    box.el.innerHTML = frameHtml(S[HUG_SP[D.who]], 0, P.hug, 0, "hug");
    if (w.wet) box.el.firstChild.insertAdjacentHTML("beforeend", pinHtml(umb, 2, -14, "umbrella"));
    return;
  }
  let html = frameHtml(W, D.stage === "wait" || D.stage === "walk" || D.stage === "give" ? 0 : 1, P.gx, 0, "woman", true);
  if (D.stage === "after" || D.stage === "leave") html += frameHtml(S.sheet, SHEET_STAGES, P.gx - S.sheet.w + 2, W.h - S.sheet.h + 2, "card");
  box.el.innerHTML = html;
  if (D.stage !== "walk" && D.stage !== "give" && D.stage !== "leave") return;
  // The child: walking in, offering, or walking back off the card.
  const back = D.stage === "leave", giving = D.stage === "give";
  const sp = giving ? S.childGive : S.child;
  box.el.insertAdjacentHTML("beforeend", frameHtml(sp, 0, P.meet, P.cy, "kid", back));
  const kid = box.el.lastChild, inner = kid.firstChild;
  const [hx, hy] = giving ? HOLD.give : HOLD.bouquet;
  inner.insertAdjacentHTML("beforeend", pinHtml(carry, hx, hy, "bouquet"));
  if (w.wet) inner.insertAdjacentHTML("beforeend", pinHtml(umb, UMB[0], UMB[1], "umbrella"));
  if (D.stage === "walk" || back) {
    const img = inner.querySelector("img");
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * sp.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" });
    const from = back ? 0 : -P.meet, to = back ? -P.meet - sp.w : 0; // walks in from the card's left end
    const x = from + (to - from) * t;
    run.fx(kid, [{ transform: `translateX(${x}px)`, opacity: 1 }, { transform: `translateX(${to}px)`, opacity: back ? 0 : 1 }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
  }
}
async function meeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  if (!(await run.sleep(1400))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1500, (meetSpots(box, d.data.who).meet / 58) * 1000) : 2500;
  // The child jumps down onto the card's end and walks to her.
  set("walk", walkMs);
  box = firstBox(d);
  const kid = box && box.el.querySelector(".kid");
  if (kid) run.fx(kid.firstChild, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  set("give");
  if (!(await run.sleep(1300))) return false;
  // The hug, and the one heart.
  set("hug");
  box = firstBox(d);
  if (box) rise(run, box.el, S.heart, meetSpots(box, d.data.who).hug + S[HUG_SP[d.data.who]].w / 2, 2, { cls: "heart" });
  if (!(await run.sleep(2200))) return false;
  // She holds the tulip, the card at her feet; the child goes on.
  box = firstBox(d);
  set("leave", box ? Math.max(1200, (meetSpots(box, d.data.who).meet / 70) * 1000) : 1800);
  if (!(await run.sleep(d.data.ms))) return false;
  set("after");
  return run.sleep(1500);
}
// Night: the card and the bouquet in a jar wait on a card, in a lantern glow.
function waitingFor(run) {
  const st = run.wm;
  if (st.waiting && !st.waiting.dead) return st.waiting;
  const S = sprites(), cards = lowCards(DECOR.forPass(run.owner), 120);
  if (!cards.length) return null;
  const c = cards[Math.min(1, cards.length - 1)];
  return (st.waiting = run.decorate({
    id: "waiting", zone: "centre-top", at: 0.5, w: S.jar.w + S.sheet.w + 6, h: S.jar.h, inset: 12, sink: 2, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      box.el.innerHTML = frameHtml(S.jar, 0, 0, 0, "jar") + frameHtml(S.sheet, SHEET_STAGES, S.jar.w + 4, box.h - S.sheet.h, "card");
      run.glow(box.el, 120, box.w / 2, box.h / 2);
    },
  }));
}

// ---- the afterglow: the bouquet in a vase on a card, beside the card
function vaseFor(run, p) {
  const st = run.wm;
  if (st.vase && !st.vase.dead) return st.vase;
  const S = sprites(), c = lowCards(DECOR.forPass(run.owner), 160)[0], W = S.gran;
  if (!c) return null;
  return (st.vase = run.decorate({
    id: "vase", zone: "centre-top", at: 0.62, w: S.vase.w + S.sheet.w + W.w + 14, h: W.h, inset: 12, sink: 2,
    data: { el: c.el, who: p.who, frame: p.vase, woman: p.scene === "vase", petals: [] },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, ctx = box.ctx || run.ctx();
      let html = frameHtml(S.vase, D.frame, 0, box.h - S.vase.h, "vs") + frameHtml(S.sheet, SHEET_STAGES, S.vase.w + 2, box.h - S.sheet.h, "card");
      if (D.woman) html += frameHtml(S[D.who], 0, S.vase.w + S.sheet.w + 10, 0, "woman", true);
      box.el.innerHTML = html;
      // Fallen petals lie on the card under the vase.
      for (const [x, c] of D.petals) box.el.insertAdjacentHTML("beforeend", frameHtml(S[c], 0, x, box.h - S[c].h + 1, "lying"));
      if (ctx.phase === "night" || ctx.family === "fog") run.glow(box.el, 130, S.vase.w, box.h / 2);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out", fill: "backwards" }),
  }));
}
// Day 2: a petal or two let go of the vase and float down onto the card.
async function petalsFall(run, d, n) {
  const S = sprites();
  for (let i = 0; i < n; i++) {
    const box = firstBox(d);
    if (!box) return run.sleep(800);
    const c = ["petalP", "petalR", "petalY"][i % 3], sp = S[c], x0 = 6 + Math.random() * 10, x1 = -10 - Math.random() * 18;
    const el = pix(sp, x0, box.h - S.vase.h + 2);
    el.className = "falling";
    box.el.appendChild(el);
    const fall = S.vase.h - sp.h - 1; // down to the card top
    run.fx(el, [{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${x1 * 0.5}px,${fall * 0.5}px) rotate(120deg)`, offset: 0.5 }, { transform: `translate(${x1}px,${fall - 2}px) rotate(200deg)` }],
      { duration: 2600, easing: "ease-in-out", fill: "forwards" });
    if (!(await run.sleep(2700))) return false;
    if (d.data.petals.length < 6) d.data.petals.push([x0 + x1, c]);
    DECOR.redraw(d);
  }
  return true;
}
// The woman leans towards the flowers a moment (she smells them).
async function admire(run, d) {
  const box = firstBox(d), wm = box && box.el.querySelector(".woman");
  if (!wm) return run.sleep(1500);
  run.fx(wm, [{ transform: "rotate(0)" }, { transform: "translateX(-3px) rotate(-6deg)", offset: 0.3 }, { transform: "translateX(-3px) rotate(-6deg)", offset: 0.7 }, { transform: "rotate(0)" }], { duration: 2400, easing: "ease-in-out" });
  return run.sleep(2600);
}

// ---- the child on the cards
function childPass(run, ctx, side, carry, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx);
  const p = cardPass(run, {
    sprite: S.child, name: "child", side, look, speed: o.speed || 62, cycle: o.speed ? 600 : 460,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: UMB, strips: { snow: S.childSnow }, glow: 100 });
      if (carry) { const [x, y] = HOLD[carry === "can" ? "can" : "bouquet"]; run.wear(el, S[carry], x, y, carry === "can" ? "can" : "bouquet"); }
    },
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="child"]')].pop();
  const puffs = breath(run, ctx.band === "freezing", CHILD_MOUTH);
  if (el && (ctx.band === "freezing" || o.tick)) follow(run, el, (pos, e) => { puffs(pos); if (o.tick) o.tick(pos, e); });
  return p;
}
// Hot: the child comes round with the can; every drooping flower it passes gets water and stands up.
function wateringPass(run, ctx, side, fl) {
  return childPass(run, ctx, side, "can", {
    tick: (pos) => {
      const s = spotAt(fl, pos);
      if (!s || s.frame !== DROOP || fl.data.watered.has(s.key)) return;
      fl.data.watered.add(s.key);
      puff(run, s.cx, s.top - 18, { n: 6, spread: 12, colour: "#7fc0ff", ms: 520 });
      run.later(250, () => DECOR.redraw(fl));
    },
  });
}

// ---- fixed to the screen
function bee(run, d, y = 42) {
  return flyby(run, {
    sprite: sprites().bee, name: "bee", dir: d, ms: 9000, frames: 2, frameMs: 90,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: y + 7 * Math.sin(t * Math.PI * 4) - 10 * t }), slope: () => 0,
  });
}
// Wind: a handful of petals blow across the screen.
function petalsBlow(run, d) {
  const S = sprites(), list = [];
  for (let i = 0; i < 5; i++) {
    const sp = S[["petalP", "petalR", "petalY"][i % 3]], y = 22 + i * 11 + Math.random() * 8, ph = Math.random() * 6;
    list.push(run.sleep(i * 450).then((ok) => ok && flyby(run, {
      sprite: sp, name: "petal", dir: d, ms: 4200 + Math.random() * 1500, frames: 2, frameMs: 160,
      path: (t) => ({ u: d > 0 ? t : 1 - t, yv: y + 4 * Math.sin(ph + t * Math.PI * 3) + 6 * t }), slope: () => 0,
    })));
  }
  return Promise.all(list);
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.wm || (run.wm = { seq: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const extras = [];
  if (w.wind) extras.push(run.sleep(1500).then((ok) => ok && petalsBlow(run, -side)));

  if (p.scene === "draw") {
    // The lead-up: the child draws the card on a card top, then goes for a
    // walk (on the 7th with the bouquet, which ends up hidden behind a card).
    const dr = drawingFor(run, p);
    if (dr) {
      dr.data.child = true;
      DECOR.redraw(dr);
      if (!(await run.sleep(600)) || !(await drawAWhile(run, dr, st.seq === 1 ? Math.min(p.sheetTo, p.sheetFrom + 1) : p.sheetTo))) return;
      dr.data.child = false;
      DECOR.redraw(dr);
    } else if (!(await run.sleep(1500))) return;
    const carry = p.hide && !st.hid ? p.carry : null;
    if (await run.settle(1500)) await childPass(run, ctx, side, carry);
    if (carry) { st.hid = true; hiddenFor(run, dr ? [dr.data.el] : []); }
    if (!(await run.sleep(1200))) return;
  } else if (p.scene === "give") {
    // The day: flowers open on the cards; a woman waits on a card and the
    // child brings her a flower and the card (a hug, one heart); then the
    // child goes on along the cards with the bouquet. Bees in mild sun.
    const fl = flowersFor(run, p);
    if (st.seq > 1) bloom(run, fl);
    if (w.bees && st.seq % 2 === 1) extras.push(run.sleep(2500).then((ok) => ok && bee(run, -side)));
    if (w.hot && droopy(fl) && (await run.settle(1500))) {
      if (!(await wateringPass(run, ctx, side, fl)) && run.dead) return;
    }
    if (st.meet && !st.meet.dead) DECOR.retire(st.meet);
    const m = (st.meet = meetingFor(run, recipient(st.seq), []));
    if (m && !(await meeting(run, m))) return;
    if (!w.hot && (await run.settle(1500))) await childPass(run, ctx, -side, p.carry);
  } else if (p.scene === "night") {
    // The night of the day: flowers closed; the card and the bouquet wait in
    // a lantern glow; the child tiptoes by with a light.
    const fl = flowersFor(run, p);
    if (fl && st.seq === 1) DECOR.redraw(fl);
    waitingFor(run);
    if (!(await run.sleep(2500))) return;
    if (await run.settle(1500)) await childPass(run, ctx, side, null, { speed: 42 });
  } else {
    // The afterglow: the bouquet in a vase beside the card, she admires it;
    // on the second day a petal or two falls; the child strolls by.
    const v = vaseFor(run, p);
    if (!(await run.sleep(1200))) return;
    if (v && p.scene === "vase" && !(await admire(run, v))) return;
    if (v && p.petals && !(await petalsFall(run, v, 2))) return;
    if (w.bees && !p.petals && st.seq % 2 === 1) extras.push(bee(run, side, 50));
    if (await run.settle(1500)) await childPass(run, ctx, side, w.hot ? "can" : null, { speed: 48 });
  }
  await Promise.all(extras);
  await run.sleep(1000);
}

defineSeason({
  id: "opt-martie", // "8 Martie" read aloud; a season id must start with a letter
  name: "8 Martie",
  date: DATE.fixed(3, 8),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  // Inside Mărțișor's days (1–9 March): its one main day wins the 8th.
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon", temperature: 18 },
    flyby: { name: "the bee", select: '[data-sf-actor="bee"]' },
    decor: { name: "the flowers", id: "flowers", min: 2 },
  },
  internals: {
    ART, WM_PAL, CHILD, CHILD_GIVE, CHILD_SIT, WOMEN, HUGS, RECIPIENTS, SHEET, SHEET_STAGES, FLOWERS, FLOWERS_SNOW, KINDS, BOUQUET, BOUQUET_WRAP, CAN,
    JAR, VASE, HEART, BEE, SPROUTF, BUD, OPEN, CLOSED, DROOP,
    weatherOf, bloomBase, flowerFrame, kindOf, lagOf, recipient, plan, sprites,
  },
});
} // end of season opt-martie

// ==== season paste (src/seasons/paste.js) ====
{ // a block: names declared in this season stay local to it
// paste: Paște, Orthodox Easter Sunday–Tuesday (lead-up Good Friday: red eggs dyed and drying, quietly, no characters; Holy Saturday: grandmother and child paint egg patterns while a cozonac rises and a hen wanders; Sunday: children knock red eggs, a lamb skips, the table with cozonac and red eggs; Monday–Tuesday: the hare's egg hunt by daylight (by sight, by the glint at dawn and dusk, asleep by his basket among glowing eggs at night) while a hen lays one more; afterglow Wednesday–Thursday: the full basket, shells, the hare naps, then walks off with the lamb)
//
// Paște is the biggest feast of the Romanian year. This season keeps to the
// folk customs and spring around it: red eggs (dyed on Good Friday, painted
// with fine patterns, "ouă încondeiate", on Saturday), cozonac rising, new
// clothes for the children, egg knocking ("ciocnitul ouălor") on Sunday, a
// lamb in the meadow (a cute spring animal, never food), and the newer egg
// hunt with the Easter hare. Nothing sacred is shown: no clergy, saints,
// churches, crosses, candles or light of the night service, no Gospel scene.
// Good Friday is the most solemn day: only quiet preparation, no characters.
//
// The pot, the eggs, the painting, the table, the knocking pairs, the hidden
// eggs and the nap are card decorations (run.decorate: they fade on scroll
// and come back where they were); the hen and the lamb walk the cards
// (cardPass); the hare's hunt is a card pass of its own (huntPass below:
// hops from egg to egg, stops, sniffs, finds), with the same scrolling rule.
// Weather: rain (eggs tucked under card bottoms, the hare under an umbrella,
// umbrellas for the children), snow (eggs easy to spot in the snow caps,
// footprints), fog (the hare finds eggs by bumping into them), wind (ears and
// the basket ribbon stream), heat (he rests under a burdock leaf between
// finds), freezing (breath puffs), night (animals asleep, eggs glowing).

// ---- art
const PE_PAL = {
  ...PAL,
  h: "#b98d62", // hare fur
  j: "#7e5a3c", // hare shade, hind feet
  f: "#f3e6d2", // cream: belly, tail, wool shade
  m: "#f2a5b4", // pink: inner ear, nose
  p: "#f4a49a", // an egg blushing in the dye
  z: "#f4dca6", // dough
  t: "#c98a3e", // cozonac crust
  i: "#86c96f", // fresh green
  c: "#2d5ea8", // clothes (the children's palettes change it)
  x: "#d63a33", // embroidery
  q: "#6a4a2a", // hair
};
// The children's new clothes: main colour, embroidery, hair.
const KID_COLOURS = {
  blue: { c: "#2d5ea8", x: "#d63a33", q: "#6a4a2a" },
  pink: { c: "#e0609a", x: "#f2c443", q: "#c99a63" },
  green: { c: "#3f9a4a", x: "#f2c443", q: "#3d2a1c" },
  red: { c: "#c4302b", x: "#f2c443", q: "#2e2a2a" },
};
const kidPal = (k) => ({ ...PE_PAL, ...KID_COLOURS[k] });

const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Pixels [[x, y, ch], …] on top of rows.
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = blank(W, f.length + 2).map((r) => [...r]);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return g.map((r) => r.join(""));
  });
}

// Eggs, 6 × 7: white (just out of the pot), blushing, red, three painted
// ones (white zigzag band, yellow with red and green, blue with white dots),
// cracked at the tip, and shell bits left after the knocking.
const EGG = [
  ["..ww..", ".nwww.", ".wwww.", "wwwwwf", "wwwwwf", "fwwwff", ".ffff."],
  ["..pp..", ".nppp.", ".pppp.", "pppppr", "pppppr", "rppprr", ".rrrr."],
  ["..rr..", ".nrrr.", ".rrrr.", "rrrrrd", "rrrrrd", "drrrdd", ".dddd."],
  ["..rr..", ".nrrr.", ".wwww.", "rwrwrw", "wrwrwr", "wwwwww", ".dddd."],
  ["..yy..", ".nyyy.", ".rrrr.", "yeyyey", "yyeeyy", "rrrrrr", ".llll."],
  ["..uu..", ".vuuu.", ".unun.", "uuuuuu", "nununu", "uuuuuu", ".uuuu."],
  ["..nw..", ".wwkw.", ".kwkk.", "rkrrkd", "rrrrrd", "drrrdd", ".dddd."],
  ["......", "......", "......", "......", ".r..w.", "rd.rr.", ".rd.dr"],
];
const WHITE = 0, BLUSH = 1, RED = 2, PAINTED = [3, 4, 5], CRACKED = 6, SHELLS = 7;
// The egg in a child's hand, 4 × 5: red, cracked.
const HAND_EGG = [[".rr.", "rnrr", "rrrr", "rrrd", ".dd."], [".w..", "kwkr", "rkrr", "rrrd", ".dd."]];

// The hare, 16 × 16, facing right: head with long ears on a body that
// hops. Frames: hop cycle (crouch, stretch, crouch, land), jump, slip,
// sniff (head down), rest (sitting, eyes half shut), asleep (curled).
const HARE_HEAD = ["..hh....", ".hmh.hh.", ".hmhhmh.", ".hmhhmh.", "..hhhmh.", "..hhhh..", ".hhhhhh.", "hhhhkhhh", "hhhhhhhm"];
// The same head in the wind: the ears streaming back and up (over the basket).
const HARE_HEAD_WIND = ["hhh........", "hmmhhh.....", ".hhmmmhh...", "...hhhmmhh.", ".....hhhhh.", ".....hhhh..", "....hhhhhh.", "...hhhhkhhh", "...hhhhhhhm"];
const HARE_BODIES = {
  crouch: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", "..jhhhhhhjhhf...", ".jjjhhh..hh.....", ".jjjjj...ff....."],
  stretch: ["..ff...hhhhhhhf.", ".fffhhhhhhhhhff.", "..fhhhhhhhhhhf..", "..jjhhhh...hhf..", ".jjjj.......hf..", "jjjj.........ff.", "................"],
  land: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", "..jjjhhhhhhhf...", "...jjj...hhf....", "........fff....."],
  slip: ["..ff..hhhhhhf...", ".fffhhhhhhhhff..", ".ffhhhhhhhhhff..", "..hhhhhhhhhhf...", ".jjhhhhhhhhhhf..", "jjj.........hf..", "jj...........ff."],
};
function hareFrame(head, body, hx = 7, hy = 0) {
  return stamp([...blank(16, 9), ...HARE_BODIES[body]], head, hx - (head[0].length - 8), hy);
}
const HARE_SLEEP = [
  "................", "................", "................", "................", "................", "................", "................",
  "..hhhhhhh.......", ".hmmmmmhhh.hh...", "..hhhhhhhhhhhh..", ".ffhhhhhhhhjhhh.", "fffhhhhhhhhhhhm.", ".ffhhhhhhhhhhhh.", "..ffhhhhhhhhhh..", "..jjjjjjj.fff...", "................",
];
function hareFrames(head) {
  const rest = hareFrame(head, "crouch").map((r, y) => (y === 7 ? r.replace("k", "j") : r));
  return [
    hareFrame(head, "crouch"), hareFrame(head, "stretch", 8), hareFrame(head, "crouch"), hareFrame(head, "land"),
    hareFrame(head, "stretch", 8), hareFrame(head, "slip"), hareFrame(head, "crouch", 8, 5), rest, HARE_SLEEP,
  ];
}
const HARE = hareFrames(HARE_HEAD), HARE_WIND = hareFrames(HARE_HEAD_WIND);
const HOP = 0, JUMP = 4, SLIP = 5, SNIFF = 6, REST = 7, ASLEEP = 8;

// The basket, 11 × 8: wicker with a handle and a red ribbon bow; filling
// up (0 empty … 5 heaped); in the wind the ribbon streams back.
const BASKET_BASE = ["...rbbbb...", "..rb....b..", "...b....b..", "..lllllllll", "..lblblblbl", "...lblblbl.", "....lllll..", "..........."];
const FILL = [[[4, 2, "r"], [5, 2, "r"]], [[6, 2, "y"], [7, 2, "y"]], [[4, 1, "u"], [5, 1, "u"]], [[6, 1, "r"], [7, 1, "p"]], [[2, 2, "y"], [9, 2, "u"]]]; // heaped: eggs bulging over the sides
const BASKET = [0, 1, 2, 3, 4, 5].map((n) => dots(BASKET_BASE, FILL.slice(0, n).flat()));
const BASKET_WIND = BASKET.map((f) => dots(f, [[2, 1, "."], [2, 0, "r"], [1, 0, "r"], [0, 1, "r"]]));
const FULL = 5;

// A burdock leaf held as a sunshade in the heat, 13 × 12 (stem in column 6).
const LEAF = [
  "....eeeee....", "..eeiiieiee..", ".eiieeieeiie.", "eeeeeeieeeeee", "e.e..eke..e.e", "......k......",
  "......k......", "......k......", "......k......", "......k......", "......k......", "......k......",
];

// The lamb, 16 × 13, facing right: walk (4), jump, slip; and asleep, 16 × 9.
const LAMB_HEAD = [".nnn..", "nnnnn.", "mwwkww", ".wwwwm", "..www.", "......"];
const LAMB_BODY = ["..n.nn.n.n..", ".nnnnnnnnnn.", "nnfnnnfnnnnn", "nnnnfnnnnfnn", "nfnnnnnfnnn.", ".nnnnnnnnnn.", "..nn.nn.nn.."];
const LAMB_LEGS = [
  ["..a.a....a.a....", "..k.k....k.k...."], [".a...a..a...a...", ".k...k..k...k..."],
  ["..a.a....a.a....", "..k.k....k.k...."], ["...aa.....aa....", "...kk.....kk...."],
  ["..aa.....aa.....", "................"], ["a.......a......a", "k......k.......k"],
];
const LAMB_UP = stamp([...blank(16, 4), ...LAMB_BODY.map((r) => r + "....")], LAMB_HEAD, 10, 0);
const LAMB = LAMB_LEGS.map((legs) => [...LAMB_UP, ...legs]);
const LAMB_SLEEP = [
  "................", "...n.nn.n.nnn...", "..nnnnnnnnnnnn..", ".nnfnnnfnnmwwwn.", "nnnnnfnnnnwwkkw.",
  "nfnnnnnnfnnwwwm.", ".nnnnnnnnnnnww..", "..kk.......kk...", "................",
];

// The hen, 12 × 11, facing right: walk (4), jump, slip.
const HEN_UP = ["........r.r.", "........rrr.", ".......bbbby", ".......bkbyy", "b......bbbr.", "bb....bbbb..", "bbbbbbbbbb..", ".bbllllbbb..", "..blllbbb...", "...bbbbb...."];
const HEN = ["....y..y....", ".....yy.....", "...y....y...", ".....yy.....", "...y.y......", "..y......y.."].map((l) => [...HEN_UP, l]);

// The children, 10 × 15, facing right, in new clothes: a boy (embroidered
// shirt, vest, dark trousers) and a girl (braid, embroidered blouse,
// skirt). Frames: holding the egg out (0), cheering (1), looking at a
// cracked egg (2). Where the egg sits in the hand, per frame (grid px).
const BOY = (() => {
  const up = ["...qqqq...", "..qqqqqqq.", "..qqqssss.", "..qqsskss.", "..qsssssss", "...sssss..", "....ss...."];
  const low = ["..cnnnnc..", "..cxnnnnss", "..cnnxnc..", "..cccccc..", "...kkkk...", "...kk.kk..", "...kk.kk..", "..aaa.aaa."];
  const hold = [...up, ...low];
  const cheer = fr(hold, { 6: "s...ss...s", 7: ".scnnnncs.", 8: "..cxnnnc.." });
  const sad = fr(hold, { 3: "..qqsssss.", 4: "..qssskss.", 8: "..cxnnnc..", 9: "..cnnxnss." });
  return [hold, cheer, sad];
})();
const GIRL = (() => {
  const hold = [
    "...qqqq...", "..qqqqqqq.", ".qqqqssss.", ".qqqsskss.", ".qqsssssss", ".qq.sssss.", ".q..ss....",
    ".q.nnnnn..", "..nxnnnnss", "..cnxnnc..", "..cccccc..", ".cccxcccc.", ".cxcccxcc.", "...s..s...", "..kk..kk..",
  ];
  const cheer = fr(hold, { 6: "sq..ss...s", 7: ".snnnnnns.", 8: "..nxnnnn.." });
  const sad = fr(hold, { 3: ".qqqsssss.", 4: ".qqsskssss", 8: "..nxnnnn..", 9: "..cnxnnss." });
  return [hold, cheer, sad];
})();
const HOLD = 0, CHEER = 1, SAD = 2;
const KID_HAND = [[20, 18], [20, 12], [18, 20]]; // centre of the egg in the hand, px on the outlined grid (scale 2)

// The grandmother, 12 × 18, facing right: headscarf, embroidered blouse,
// dark skirt with a red apron band; the fine brush (kistiță) up (0) and
// dabbing (1).
const GRAN_UP = [
  "....kkkk....", "...kkrkkkk..", "..kkkkkkrkk.", "..kkrkkssss.", "..kkkkssksss", "..kkkksssss.", "...kkk.sss..",
  "..wwwwwww...", ".wwrwwrwww..",
];
const GRAN_LOW = [".aaaaaaaaa..", ".arrrrrrra..", ".aaaaaaaaa..", ".aaaaaaaaaa.", "aaaaaaaaaaa.", "..k.....k...", ".kk....kk..."];
const GRAN = [
  [...GRAN_UP, ".wwwwwwwwssk", ".waaaaaaww..", ...GRAN_LOW],
  [...GRAN_UP, ".wwwwwwwww..", ".waaaaaawssk", ...GRAN_LOW],
];
// A little table for the painting, 12 × 6.
const TABLE = ["llllllllllll", "bbbbbbbbbbbb", ".a........a.", ".a........a.", ".a........a.", ".a........a."];

// The pot of red dye, 16 × 10 (with its lid on in the rain: frame 1).
const POT = [
  ["..dddddddddddd..", ".drrrrrrrrrrrrd.", ".uuuuuuuuuuuuuu.", "kuvuuuuuuuuuuuuk", "kuvuuuuuuuuuuuuk", ".uvuuuuuuuuuuuu.", ".uvuuuuuuuuuuuu.", ".uuuuuuuuuuuuuu.", "..uuuuuuuuuuuu..", "...kk......kk..."],
];
POT.push(fr(POT[0], { 0: "......kkkk......", 1: ".vvvvvvvvvvvvvv." }));

// The cozonac in its tin, 14 × 9: dough (0), rising (1), risen (2), baked
// and braided (3).
const COZ_TIN = ["azzzzzzzzzzzza", "aaaaaaaaaaaaaa", ".aaaaaaaaaaaa."];
const COZ_TIN_BAKED = ["atttttttttttta", "aaaaaaaaaaaaaa", ".aaaaaaaaaaaa."];
const COZONAC = [
  [...blank(14, 6), ...COZ_TIN],
  [...blank(14, 4), "...zzzzzzzz...", ".zzzzzzzzzzzz.", ...COZ_TIN],
  [...blank(14, 2), "....zzzzzz....", "..zzzzzzzzzz..", ".zzzzzzzzzzzz.", ".zzzzzzzzzzzz.", ...COZ_TIN],
  [".....tttt.....", "...ttyttytt...", "..tbttbttbtt..", ".ttyttbttyttt.", ".tbttbttbttbt.", ".tttttttttttt.", ...COZ_TIN_BAKED],
];
const BAKED = 3;
// A bowl of red eggs for the table, 14 × 7.
const BOWL = ["....rr.rr.....", "..rrnrrrnrr...", ".rrrrdrrrrdrr.", "uuuuuuuuuuuuuu", ".wwwwwwwwwwww.", "..wwwwwwwwww..", "....wwwwww...."];

// Small things: the "toc" of two eggs meeting (7 × 7), a glint (5 × 5),
// a sleepy Z (4 × 4), a surprised mark (2 × 6).
const TOC = ["...y...", ".y.y.y.", "..yny..", "yyn.nyy", "..yny..", ".y.y.y.", "...y..."];
const GLINT = ["..n..", "..n..", "nnynn", "..n..", "..n.."];
const ZED = ["gggg", "..g.", ".g..", "gggg"];
const BANG = ["yy", "yy", "yy", "yy", "..", "yy"];

// The lamb and the hare walking off together, 33 × 16: walk (4), jump, slip.
const FRIENDS = LAMB.map((lamb, f) => stamp(stamp(blank(33, 16), lamb, 0, 3), HARE[f === 4 ? JUMP : f === 5 ? SLIP : f], 17, 0));

const ART = {
  egg: { frames: EGG, pal: PE_PAL }, handEgg: { frames: HAND_EGG, pal: PE_PAL },
  hare: { frames: HARE, pal: PE_PAL }, hareWind: { frames: HARE_WIND, pal: PE_PAL }, hareSnow: { frames: snowTop(HARE, 10), ring: false },
  basket: { frames: BASKET, pal: PE_PAL }, basketWind: { frames: BASKET_WIND, pal: PE_PAL }, leaf: { frames: [LEAF], pal: PE_PAL },
  lamb: { frames: LAMB, pal: PE_PAL }, lambSleep: { frames: [LAMB_SLEEP], pal: PE_PAL }, hen: { frames: HEN, pal: PE_PAL },
  ...Object.fromEntries(Object.keys(KID_COLOURS).flatMap((k) => [[`boy-${k}`, { frames: BOY, pal: kidPal(k) }], [`girl-${k}`, { frames: GIRL, pal: kidPal(k) }]])),
  gran: { frames: GRAN, pal: PE_PAL }, table: { frames: [TABLE], pal: PE_PAL }, pot: { frames: POT, pal: PE_PAL },
  cozonac: { frames: COZONAC, pal: PE_PAL }, bowl: { frames: [BOWL], pal: PE_PAL },
  toc: { frames: [TOC], pal: PE_PAL }, glint: { frames: [GLINT], ring: false, pal: PE_PAL }, zed: { frames: [ZED], pal: PE_PAL }, bang: { frames: [BANG], pal: PE_PAL },
  friends: { frames: FRIENDS, pal: PE_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the hare's outlined grid (px): the basket's top-left
// (on his back, like a pannier: the eggs fly over his head into it), the
// umbrella's and the leaf's top-left (the shaft or stem in his front paw),
// his mouth (breath).
const BASKET_AT = [0, 8], HARE_UMBRELLA = [5, -16], LEAF_AT = [11, -8], HARE_MOUTH = [14, 18];
// The pairs of children who knock eggs, one pair per sequence.
const PAIRS = [["boy-blue", "girl-pink"], ["girl-green", "boy-red"], ["girl-pink", "girl-green"], ["boy-red", "boy-blue"]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    wet, snow: f === "snow", fog: f === "fog", wind: !wet && WINDY.has(ctx.condition),
    hot: ctx.band === "hot", freezing: ctx.band === "freezing",
    night: ctx.phase === "night", low: ctx.phase === "dawn" || ctx.phase === "dusk",
  };
}
// The scene for the beat: Good Friday dyeing, Saturday painting, Sunday
// knocking, Monday–Tuesday the hunt, the afterglow's nap and farewell.
function plan(ctx) {
  const w = weatherOf(ctx), i = ctx.dayIndex || 0;
  if (ctx.part === "lead") return i === 0 ? { scene: "dye", characters: false, w } : { scene: "paint", characters: !w.night, hen: !w.night && !w.wet, w };
  if (ctx.part === "day") {
    if (i === 0) return { scene: "knock", characters: !w.night, lamb: !w.night, w };
    return { scene: w.night ? "hunt-night" : "hunt", characters: true, hen: !w.night && !w.wet, w };
  }
  return { scene: i === 0 || w.night ? "nap" : "farewell", characters: true, lamb: !w.night, last: i >= (ctx.partDays || 2) - 1, w };
}
// How the hare hunts by the light (and the fog, and the heat).
function huntMode(ctx) {
  const w = weatherOf(ctx);
  if (w.night) return { sense: "asleep", finds: 0, speed: 0, sniff: 0, glint: false, glow: true, rest: 0, hide: w.wet ? "bottom" : "top" };
  const sense = w.fog ? "bump" : w.low ? "glint" : "sight";
  return {
    sense, finds: sense === "sight" ? 3 : 2, speed: sense === "sight" ? 1 : 0.65, sniff: sense === "bump" ? 0 : sense === "glint" ? 1300 : 500,
    glint: sense === "glint", glow: false, rest: w.hot ? 1500 : 0, hide: w.wet ? "bottom" : "top",
  };
}
// Good Friday: how many of the six eggs are already red at the start of a window.
const DYE_EGGS = 6;
const dyedBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 3, dusk: 4, night: DYE_EGGS })[phase] ?? 1;
// Holy Saturday: how many of the red eggs are painted already.
const paintedBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 2, dusk: 4, night: DYE_EGGS })[phase] ?? 1;
// The cozonac rises through Saturday, one stage per sequence; baked by night.
const cozonacStage = (phase, seq) => Math.min(BAKED, (({ dawn: 0, morning: 0, afternoon: 1, dusk: 2, night: BAKED })[phase] ?? 0) + Math.max(0, seq - 1));
// The basket fills over the two hunting days (dayIndex 1, 2) and as the hare finds eggs.
function basketBase(dayIndex, phase) {
  const p = ({ dawn: 0, morning: 0, afternoon: 1, dusk: 2, night: 2 })[phase] ?? 0;
  return Math.min(FULL - 1, Math.max(0, dayIndex - 1) * 2 + p);
}
const basketFill = (base, found) => Math.min(FULL, base + Math.ceil(found / 2));
// Spots for eggs on cards, deterministic per card: up to n, one per card,
// then a second one on cards wide enough (well apart from the first);
// every other card first, so they spread over the dashboard.
const FRACS = [0.2, 0.78, 0.5, 0.34, 0.66, 0.12, 0.88];
function spotsOn(cards, n, avoid = []) {
  const free = cards.filter((c) => !avoid.includes(c.el)), pool = free.length ? free : cards, out = [];
  const use = [...pool.filter((_, i) => i % 2 === 0), ...pool.filter((_, i) => i % 2)]; // every other card first: spread out
  for (let round = 0; round < 2 && out.length < n; round++) {
    use.forEach((c, i) => {
      if (out.length >= n || (round && c.width < 200)) return;
      const f0 = FRACS[i % FRACS.length];
      out.push({ el: c.el, frac: round ? (Math.abs(f0 - 0.5) < 0.2 ? (f0 < 0.5 ? f0 + 0.4 : f0 - 0.4) : 1 - f0) : f0, i });
    });
  }
  return out;
}
// The eggs the hare looks for this pass: the one nearest his side first,
// then each time the nearest one left (on the same row preferred).
function chooseTargets(eggs, side, n) {
  const left = eggs.slice(), out = [];
  let px = side > 0 ? -1e5 : 1e5, py = null;
  while (out.length < n && left.length) {
    left.sort((a, b) => Math.abs(a.cx - px) + (py == null ? 0 : Math.abs(a.top - py) * 1.5) - (Math.abs(b.cx - px) + (py == null ? 0 : Math.abs(b.top - py) * 1.5)));
    const e = left.shift();
    out.push(e);
    px = e.cx;
    py = e.top;
  }
  return out;
}
// Which egg frame a hidden egg gets (mostly red, some painted), by its index.
const hiddenFrame = (i, dayIndex) => [RED, PAINTED[0], RED, PAINTED[1], RED, PAINTED[2]][(i + dayIndex) % 6];

// ---- helpers
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Room above a card for a standing scene h px tall: no other card just over it.
function roomAbove(c, cards, h) {
  return !cards.some((o) => o !== c && o.top + (o.height || 0) > c.top - h && o.top < c.top - 2 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
const PIX = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:pixelated";
// A sprite frame as html: a window of one frame over the strip.
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIX};transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIX}">`;
  return el;
}
const pop = (run, el, delay = 0) => el && run.fx(el, [{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1, offset: 0.6 }, { transform: "scale(1)", opacity: 1 }], { duration: 480, delay, easing: "ease-out", fill: "backwards" });
// A small thing rising and fading from (x, y) in parent (a Z, a toc).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Where an actor stands now (feet), read from its running transform.
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Follow an actor while it is on the stage: tick(pos, el) every ~100 ms.
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
// Breath puffs in the frost from a mouth at m = [dx, dy] (from the centre, the top).
function breath(run, m) {
  let next = 0;
  return (pos) => {
    if (performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}
// A pause in a card pass that ends at once when the pass is halted (scroll, dialog).
async function hold(run, ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    if (run.halted || run.dead) return false;
    if (!(await run.sleep(Math.min(60, end - performance.now())))) return false;
  }
  return !run.halted;
}
// A frame window pinned on an actor (it moves and flips with it).
function wearFrame(run, el, sp, x, y, look) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, 0, x, y, ""));
  const w = el.fl.lastChild;
  w.dataset.look = look;
  return w;
}
const stateOf = (run) => run.pe || (run.pe = { seq: 0 });

// ---- eggs on the card tops (Friday drying, Saturday painted, shells after)
function eggsFor(run, spots) {
  const st = stateOf(run);
  if (st.eggs && !st.eggs.dead) return st.eggs;
  const sp = sprites().egg;
  return (st.eggs = run.decorate({
    id: "eggs", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        s.node = null;
        if (s.frame < 0) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, s.frame, left, 0, "egg"));
        s.node = box.el.lastChild;
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
      }
    },
    grow: (box) => [...box.el.children].forEach((el, i) => pop(run, el, 250 + (box.i * 2 + i) * 160)),
  }));
}
// An egg changes (appears, blushes, reddens, gets its pattern) with a little pop and a glint.
function eggTo(run, d, s, frame, glint) {
  if (!d || d.dead) return;
  const was = s.frame;
  s.frame = frame;
  if (was < 0 || !s.node || !s.node.isConnected) { DECOR.redraw(d); pop(run, s.node); return; }
  setFrame(s.node, sprites().egg, frame);
  run.fx(s.node, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.9)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  if (glint) { const g = pix(sprites().glint, parseFloat(s.node.style.left) + 1, -4); s.node.parentNode.appendChild(g); run.fx(g, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)", offset: 0.4 }, { opacity: 0, transform: "scale(.3)" }], { duration: 900, fill: "forwards" }).finished.then(() => g.remove(), () => g.remove()); }
}

// ---- one thing on one card (the pot, the painting, the table, the nap)
function oneOn(run, key, o) {
  const st = stateOf(run);
  if (st[key] && !st[key].dead) return st[key];
  const all = DECOR.forPass(run.owner), up = upperCards(all, o.minW || 90).filter((c) => !(o.avoid || []).includes(c.el));
  const roomy = up.filter((c) => roomAbove(c, all, o.spec.h)), cards = roomy.length ? roomy : up;
  const c = o.choose ? o.choose(cards) : cards[0];
  if (!c) return null;
  return (st[key] = run.decorate({ zone: "centre-top", inset: 8, sink: 3, ...o.spec, data: { el: c.el, ...(o.spec.data || {}) }, pick: (cards, d) => cards.filter((k) => k.el === d.data.el) }));
}
const used = (run, ...keys) => keys.map((k) => stateOf(run)[k]).filter((d) => d && !d.dead).map((d) => d.data.el);

// Good Friday: the pot of red dye; steam wisps rise (not in the rain: the lid is on).
function potFor(run, w) {
  const S = sprites();
  return oneOn(run, "pot", {
    choose: (cards) => cards[Math.min(1, cards.length - 1)],
    spec: {
      id: "dye-pot", at: 0.5, w: S.pot.w, h: S.pot.h, data: { lid: w.wet },
      draw(box) { box.el.innerHTML = frameHtml(S.pot, box.data.lid ? 1 : 0, 0, 0, "pot"); },
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1400, easing: "ease-out", fill: "backwards" }),
    },
  });
}
function steam(run, d, n = 3) {
  const box = firstBox(d);
  if (!box || box.data.lid || DECOR.state !== "shown") return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.background = "#c6d0dc";
    box.el.appendChild(p);
    const x = 8 + Math.random() * (box.w - 16), base = `translate(${Math.round(x)}px,2px)`;
    run.fx(p, [{ transform: `${base} scale(1)`, opacity: 0 }, { transform: `${base} translate(${(Math.random() - 0.5) * 6}px,-10px) scale(1.4)`, opacity: 0.8, offset: 0.3 }, { transform: `${base} translate(${(Math.random() - 0.5) * 14}px,-30px) scale(2)`, opacity: 0 }],
      { duration: 2600, delay: i * 700, easing: "ease-out", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Holy Saturday: the grandmother at a little table painting an egg, the child watching.
function paintingFor(run) {
  const S = sprites();
  const W = S.gran.w + S.table.w + S["girl-pink"].w - 6;
  return oneOn(run, "painting", {
    minW: W + 16, choose: (cards) => cards.slice().sort((a, b) => b.width - a.width)[0],
    spec: {
      id: "painting", at: 0.5, w: W, h: S.gran.h, data: { egg: RED, brush: 0 },
      draw(box) {
        const D = box.data, h = box.h, tx = S.gran.w - 4, kx = tx + S.table.w - 2;
        box.el.innerHTML = frameHtml(S.gran, D.brush, 0, h - S.gran.h, "gran") + frameHtml(S.table, 0, tx, h - S.table.h, "table")
          + frameHtml(S.egg, D.egg, tx + (S.table.w - S.egg.w) / 2, h - S.table.h - S.egg.h + 4, "tegg") + frameHtml(S["girl-pink"], HOLD, kx, h - S["girl-pink"].h, "kid", true);
      },
      grow: (box) => [...box.el.children].forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, delay: i * 150, easing: "ease-out", fill: "backwards" })),
    },
  });
}
// One egg painted: brush dabs, the pattern appears; then it joins the others on the cards.
async function paintOne(run, d, eggs) {
  const S = sprites(), box = firstBox(d);
  if (!box) return run.sleep(1500);
  const next = eggs ? eggs.data.spots.find((s) => s.frame === RED) : null;
  const pattern = next ? PAINTED[eggs.data.spots.indexOf(next) % 3] : PAINTED[stateOf(run).seq % 3];
  const kid = box.el.querySelector(".kid");
  if (kid) run.fx(kid, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 600, iterations: 3, easing: "ease-in-out" });
  for (let k = 0; k < 8; k++) {
    d.data.brush = k % 2;
    setFrame(box.el.querySelector(".gran"), S.gran, d.data.brush);
    if (k === 5) { d.data.egg = pattern; const te = box.el.querySelector(".tegg"); setFrame(te, S.egg, pattern); run.fx(te, [{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 400 }); }
    if (!(await run.sleep(320))) return false;
  }
  d.data.brush = 0;
  setFrame(box.el.querySelector(".gran"), S.gran, 0);
  if (!(await run.sleep(900))) return false;
  if (next) eggTo(run, eggs, next, pattern, true);
  d.data.egg = RED;
  DECOR.redraw(d);
  return run.sleep(600);
}

// The cozonac rising (Saturday) or the Easter table: baked cozonac and a bowl of red eggs (Sunday).
function tableFor(run, withBowl, avoid) {
  const S = sprites(), W = S.cozonac.w + (withBowl ? S.bowl.w + 4 : 0);
  return oneOn(run, "table", {
    avoid, choose: (cards) => cards[cards.length > 2 ? 2 : cards.length - 1],
    spec: {
      id: withBowl ? "table" : "cozonac", at: 0.4, w: W, h: S.cozonac.h, data: { stage: withBowl ? BAKED : 0 },
      draw(box) {
        box.el.innerHTML = frameHtml(S.cozonac, box.data.stage, 0, 0, "coz") + (withBowl ? frameHtml(S.bowl, 0, S.cozonac.w + 4, S.cozonac.h - S.bowl.h, "bowl") : "");
      },
      grow: (box) => [...box.el.children].forEach((el, i) => pop(run, el, 300 + i * 250)),
    },
  });
}
function riseTo(run, d, stage) {
  if (!d || d.dead || d.data.stage === stage) return;
  d.data.stage = stage;
  const box = firstBox(d), el = box && box.el.querySelector(".coz");
  if (!el) return;
  setFrame(el, sprites().cozonac, stage);
  run.fx(el, [{ transform: "scaleY(.82)" }, { transform: "scaleY(1.06)", offset: 0.7 }, { transform: "scaleY(1)" }], { duration: 1400, easing: "ease-out" });
}

// Sunday: two children meet on a card, each with a red egg; they knock.
function knockFor(run, pair, loser, avoid) {
  const S = sprites(), st = stateOf(run), a = S[pair[0]];
  const all = DECOR.forPass(run.owner), up = upperCards(all, 110).filter((c) => !avoid.includes(c.el));
  const roomy = up.filter((c) => roomAbove(c, all, a.h)), cards = roomy.length ? roomy : up;
  if (!cards.length) return null;
  const c = cards[st.seq % cards.length];
  return run.decorate({
    id: "knock", zone: "top", h: a.h + 4, inset: 8, sink: 2, data: { el: c.el, pair, loser, stage: "meet" },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawKnock(run, box); },
    grow: (box) => box.el.querySelectorAll(".kid").forEach((el, i) => run.fx(el, [{ opacity: 0, transform: "translateY(-50px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 500, delay: i * 350, easing: "cubic-bezier(.5,0,1,1)", fill: "backwards" })),
  });
}
const KNOCK_GAP = 6;
function drawKnock(run, box) {
  const S = sprites(), D = box.data, wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  const [A, B] = D.pair.map((k) => S[k]), cx = Math.round(box.w / 2), h = box.h;
  const frames = [0, 1].map((i) => (D.stage !== "done" ? HOLD : i === D.loser ? SAD : CHEER));
  const xs = [cx - KNOCK_GAP - A.w + 6, cx + KNOCK_GAP - 6];
  let html = "";
  [A, B].forEach((sp, i) => {
    html += frameHtml(sp, frames[i], xs[i], h - sp.h, `kid k${i}`, i === 1);
    const [hx, hy] = KID_HAND[frames[i]], e = S.handEgg, ex = i === 0 ? xs[0] + hx : xs[1] + sp.w - hx;
    const cracked = D.stage === "done" && i === D.loser;
    html += frameHtml(e, cracked ? 1 : 0, ex - e.w / 2, h - sp.h + hy - e.h / 2, `hegg e${i}`, i === 1);
    if (wet) html += `<img alt="" data-look="umbrella" src="${sharedArt().umbrella.url}" width="${sharedArt().umbrella.w}" height="${sharedArt().umbrella.h}" style="${PIX};left:${Math.round(xs[i] + sp.w / 2 - sharedArt().umbrella.w / 2 + (i ? 6 : -6))}px;top:${h - sp.h - 22}px">`;
  });
  box.el.innerHTML = html;
}
async function knock(run, d, ctx) {
  if (!d || d.dead) return true;
  const S = sprites();
  if (!(await run.sleep(1500))) return false;
  const box = firstBox(d);
  if (box) {
    const e0 = box.el.querySelector(".e0"), k0 = box.el.querySelector(".k0");
    // Two little taps: "toc", "toc".
    for (const el of [e0, k0]) if (el) run.fx(el, [{ transform: "translateX(0)" }, { transform: "translateX(4px)", offset: 0.3 }, { transform: "translateX(0)", offset: 0.5 }, { transform: "translateX(4px)", offset: 0.8 }, { transform: "translateX(0)" }], { duration: 900, easing: "ease-in-out" });
    const x = box.w / 2, y = box.h - S["boy-blue"].h + KID_HAND[HOLD][1];
    rise(run, box.el, S.toc, x, y - 4, { dx: 0, up: 14, ms: 600, delay: 220 });
    rise(run, box.el, S.toc, x, y - 4, { dx: 0, up: 14, ms: 600, delay: 650 });
    if (ctx.band === "freezing") for (let i = 0; i < 2; i++) puff(run, box.x + x + (i ? 14 : -14), box.y + box.h - S["boy-blue"].h + 8, { parent: d.g, n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  }
  if (!(await run.sleep(1000))) return false;
  d.data.stage = "done";
  DECOR.redraw(d);
  const b2 = firstBox(d);
  if (b2) {
    const loser = b2.el.querySelector(`.e${d.data.loser}`), winner = b2.el.querySelector(`.k${1 - d.data.loser}`), wegg = b2.el.querySelector(`.e${1 - d.data.loser}`);
    if (loser) puff(run, b2.x + parseFloat(loser.style.left) + 6, b2.y + parseFloat(loser.style.top) + 4, { parent: d.g, n: 5, spread: 14, colour: "#d63a33" });
    for (const el of [winner, wegg]) if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-10px)", offset: 0.25 }, { transform: "translateY(0)", offset: 0.5 }, { transform: "translateY(-10px)", offset: 0.75 }, { transform: "translateY(0)" }], { duration: 1100, easing: "ease-in-out" });
  }
  if (!(await run.sleep(2600))) return false;
  await DECOR.retire(d);
  return true;
}

// ---- the egg hunt (Monday, Tuesday): eggs tucked behind card edges
function huntFor(run, ctx, mode) {
  const st = stateOf(run), key = mode.hide;
  if (st.hunt && !st.hunt.dead && st.hunt.data.key === key) return st.hunt;
  const old = st.hunt && !st.hunt.dead ? st.hunt : null;
  const S = sprites(), sp = S.egg, under = key === "bottom";
  let eggs;
  if (old) { eggs = old.data.eggs.filter((e) => !e.fresh); DECOR.retire(old); }
  else {
    const cards = upperCards(DECOR.forPass(run.owner), 80);
    eggs = spotsOn(cards, 8, used(run, "nap")).map((s, i) => ({ ...s, frame: hiddenFrame(i, ctx.dayIndex || 0), found: false }));
  }
  const snow = ctx.family === "snow", show = snow ? 11 : 8;
  return (st.hunt = run.decorate({
    id: "hidden-eggs", zone: under ? "bottom" : "top", h: sp.h, inset: 6, sink: under ? 0 : snow ? 2 : 0,
    data: { key, eggs, under, show, mode, found: old ? old.data.found : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.eggs.some((e) => e.el === c.el && !e.found)),
    draw(box) { drawHidden(run, box); },
    grow: (box) => box.el.querySelectorAll(".hid").forEach((el, i) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 300 + (box.i + i) * 200, fill: "backwards" })),
  }));
}
function drawHidden(run, box) {
  const S = sprites(), sp = S.egg, D = box.data, M = D.mode, h = box.h;
  box.el.innerHTML = "";
  D.eggs.forEach((e, i) => {
    if (e.el !== box.card.el || e.found) return;
    const left = Math.round(e.frac * Math.max(0, box.w - sp.w));
    const full = e.fresh, show = full ? sp.h : D.show;
    // Only a sliver peeks out: over the top edge, or under the bottom edge in the rain.
    const top = full ? h - sp.h + 3 : D.under ? 0 : h - show, imgTop = D.under && !full ? show - sp.h : 0;
    const w = document.createElement("div");
    w.className = "hid";
    w.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${sp.w}px;height:${show}px;overflow:hidden`;
    w.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIX};top:${imgTop}px;transform:translateX(${-e.frame * sp.w}px)">`;
    if (M.glow) { // night: the eggs glow softly, like little lamps
      const g = document.createElement("div");
      g.className = "glow";
      g.style.cssText = `width:44px;height:44px;left:${left + sp.w / 2 - 22}px;top:${top + show / 2 - 22}px`;
      box.el.appendChild(g);
    }
    box.el.appendChild(w);
    if (M.glint && !full) { // dawn, dusk: a tiny sparkle shows where one is
      const g = pix(S.glint, left + sp.w / 2 - S.glint.w / 2, D.under ? show - 2 : top - S.glint.h + 4);
      box.el.appendChild(g);
      run.fx(g, [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)", offset: 0.08 }, { opacity: 0, transform: "scale(.3)", offset: 0.18 }, { opacity: 0 }], { duration: 2600, delay: (i * 610) % 2600, iterations: Infinity });
    }
    e.wrap = w;
    e.cx = box.x + left + sp.w / 2;
    e.cy = box.y + top + show / 2;
    e.top = box.card.top;
    e.c = box.card;
  });
}
// The eggs left to find; when (almost) all are found the children hide them again.
function huntLeft(run, d) {
  if (!d || d.dead) return [];
  let left = d.data.eggs.filter((e) => !e.found);
  if (left.length < 2) {
    d.data.eggs = d.data.eggs.filter((e) => !e.fresh).map((e) => ({ ...e, found: false, wrap: null }));
    DECOR.redraw(d);
    const box = [...d.boxes.values()];
    box.forEach((b, i) => b.el.querySelectorAll(".hid").forEach((el) => pop(run, el, i * 160)));
    left = d.data.eggs;
  }
  return left.filter((e) => e.cx != null && d.boxes.has(e.el));
}

// The hare's hunt: he drops onto a card, hops to an egg, stops, sniffs
// (or, in fog, bumps into it), the egg pops into his basket, and on to the
// next one; then away. A card pass (data-sf-tied): a scroll, resize or
// dialog ends it at once with a hop-out, like cardPass.
async function huntPass(run, ctx, d, side, mode) {
  const S = sprites(), w = weatherOf(ctx), sp = w.wind ? S.hareWind : S.hare, bk = w.wind ? S.basketWind : S.basket;
  const cards = DECOR.forPass(run.owner), eggs = huntLeft(run, d);
  const fill = () => basketFill(stateOf(run).basketBase || 0, d && !d.dead ? d.data.found : 0);
  if (cards.length < 2 || !eggs.length) { // no cards to hunt on: a stroll with the basket
    return cardPass(run, { sprite: sp, name: "hare", side, look: { ...LOOKS.of(ctx), acc: null }, dress: (el) => setFrame(wearFrame(run, el, bk, BASKET_AT[0], BASKET_AT[1], "basket"), bk, fill()) });
  }
  const targets = chooseTargets(eggs, side, mode.finds), { w: W, h: H } = sp, vw = innerWidth;
  const el = run.actor(sp, "hare");
  el.dataset.sfTied = "";
  const basket = wearFrame(run, el, bk, BASKET_AT[0], BASKET_AT[1], "basket");
  setFrame(basket, bk, fill());
  if (w.wet) run.wear(el, sharedArt().umbrella, HARE_UMBRELLA[0], HARE_UMBRELLA[1], "umbrella");
  else if (w.snow) run.wear(el, S.hareSnow, null, null, "snow");
  const leaf = w.hot ? run.wear(el, S.leaf, LEAF_AT[0], LEAF_AT[1], "leaf") : null;
  if (leaf) leaf.style.opacity = "0";
  const strips = el.querySelectorAll("img.st"), flying = new Set();
  const k = mode.speed || 1, HOP_MS = 300 / k, HOP_PX = 24;
  let loops = [], x = 0, y = 0, d0 = side;
  const at = (X, Y) => ({ transform: `translate(${Math.round(X - W / 2)}px,${Math.round(Y - H + 2)}px)` });
  const yOn = (c) => c.top - (c.cap ? 2 : 0);
  const pose = (f, dir) => {
    loops.forEach((a) => a.cancel());
    loops = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => { if (f < 0) loops.push(run.loop(img, W, HOP_MS * 2, 4)); else img.style.transform = `translateX(${-f * W}px)`; });
  };
  const land = (c) => {
    run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (c.cap) { puff(run, x, y); CAPS.dent(c, x); }
  };
  // Hop along a card to X1: little bounces, a footprint in the snow at each landing.
  const hopTo = (c, X1) => {
    const dist = Math.abs(X1 - x), n = Math.max(1, Math.round(dist / HOP_PX)), dir = Math.sign(X1 - x) || d0, kf = [];
    if (dist < 2) return Promise.resolve(true);
    pose(-1, dir);
    for (let i = 0; i <= n * 4; i++) {
      const t = i / (n * 4), q = (i % 4) / 4;
      kf.push(at(x + (X1 - x) * t, y - 9 * 4 * q * (1 - q)));
    }
    if (c.cap) for (let i = 1; i <= n; i++) run.later(i * HOP_MS, () => { if (!run.halted) CAPS.dent(c, x + ((X1 - x) * i) / n - dir * 4); });
    const p = run.move(el, kf, n * HOP_MS);
    x = X1;
    d0 = dir;
    return p;
  };
  const leap = (c, X1) => {
    const Y1 = yOn(c), dist = Math.hypot(X1 - x, Y1 - y), lift = 30 + Math.abs(X1 - x) * 0.15, x0 = x, y0 = y;
    pose(JUMP, Math.sign(X1 - x) || d0);
    d0 = Math.sign(X1 - x) || d0;
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return at(x0 + (X1 - x0) * t, y0 + (Y1 - y0) * t - lift * 4 * t * (1 - t)); });
    x = X1;
    y = Y1;
    return run.move(el, kf, Math.min(1400, 420 + dist * 0.7) / Math.sqrt(k));
  };
  // The egg pops out and flies into the basket.
  const find = (e) => {
    e.found = true;
    if (e.wrap) e.wrap.style.opacity = "0";
    const g = run.actor(S.egg, "egg");
    g.dataset.sfTied = "";
    g.querySelector("img").style.transform = `translateX(${-e.frame * S.egg.w}px)`;
    flying.add(g);
    const bx = x + d0 * (BASKET_AT[0] + bk.w / 2 - W / 2), by = y - H + 2 + BASKET_AT[1] + 4;
    const kf = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8, X = e.cx + (bx - e.cx) * t, Y = e.cy + (by - e.cy) * t - 34 * 4 * t * (1 - t);
      return { transform: `translate(${Math.round(X - S.egg.w / 2)}px,${Math.round(Y - S.egg.h / 2)}px) scale(${1 - 0.45 * t})`, opacity: t > 0.85 ? 0 : 1 };
    });
    run.fx(g, kf, { duration: 650, easing: "ease-out", fill: "forwards" }).finished.then(() => { flying.delete(g); g.remove(); }, () => { flying.delete(g); g.remove(); });
    puff(run, e.cx, e.cy, { n: 5, spread: 16, colour: w.snow ? "#ffffff" : "#f2c443" });
    run.later(600, () => { if (d && !d.dead) { d.data.found++; setFrame(basket, bk, fill()); run.fx(basket, [{ transform: "scale(1)" }, { transform: "scale(1.2,.85)" }, { transform: "scale(1)" }], { duration: 300 }); } });
  };
  run.halted = false;
  run.tied = true;
  if (w.freezing) follow(run, el, breath(run, HARE_MOUTH));
  try {
    const t0 = targets[0], c0 = t0.c;
    x = Math.min(c0.r - W / 2, Math.max(c0.l + W / 2, t0.cx - side * 70));
    y = yOn(c0);
    d0 = Math.sign(t0.cx - x) || side;
    pose(JUMP, d0);
    let ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) land(c0);
    let cur = c0;
    for (const t of targets) {
      if (!ok || run.halted) break;
      const dir = t.c === cur ? Math.sign(t.cx - x) || d0 : Math.sign(t.cx - x) || d0;
      const reach = mode.sense === "bump" ? W / 2 - 4 : W / 2 + 4;
      const stand = Math.min(t.c.r - 4, Math.max(t.c.l + 4, t.cx - dir * reach));
      if (t.c !== cur) {
        ok = await leap(t.c, stand);
        if (ok) land(t.c);
        cur = t.c;
      } else ok = await hopTo(cur, stand);
      if (!ok || run.halted) break;
      d0 = Math.sign(t.cx - x) || d0;
      if (mode.sense === "bump") {
        // He bumps into it, a start, a step back: oh, an egg.
        pose(HOP, d0);
        run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.82,1.12)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 320 });
        ok = await run.move(el, [at(x, y), at(x - d0 * 6, y - 5), at(x - d0 * 8, y)], 300);
        x -= d0 * 8;
        if (ok) rise(run, el, S.bang, W / 2 + d0 * 6, 0, { dx: 0, up: 14, ms: 700 });
        if (ok) ok = await hold(run, 700);
      } else {
        pose(SNIFF, d0);
        ok = await hold(run, mode.sniff / 2);
        if (ok) { run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(1px)" }, { transform: "translateY(0)" }], { duration: 220, iterations: 3 }); ok = await hold(run, mode.sniff / 2); }
      }
      if (!ok) break;
      pose(HOP, d0);
      find(t);
      ok = await hold(run, 650);
      if (ok && mode.rest) { // the heat: a rest under the burdock leaf
        pose(REST, d0);
        if (leaf) run.fx(leaf, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" });
        ok = await hold(run, mode.rest);
        if (leaf) run.fx(leaf, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      }
    }
    if (ok && !run.halted) {
      pose(JUMP, d0);
      const x0 = x, x1 = d0 > 0 ? vw + W : -W;
      ok = await run.move(el, Array.from({ length: 9 }, (_, i) => { const t = i / 8; return at(x0 + (x1 - x0) * t, y + 100 * t - 90 * 4 * t * (1 - t)); }), Math.min(1400, 500 + Math.abs(x1 - x0) * 0.7));
    }
    if (run.halted && !run.dead) {
      pose(JUMP, d0);
      flying.forEach((g) => g.remove());
      await run.move(el, hopOut(el), 350, "ease-out");
    }
  } finally {
    loops.forEach((a) => a.cancel());
    run.tied = false;
    flying.forEach((g) => g.remove());
    el.remove();
  }
  return d0;
}

// The hen wanders the cards; on the hunting days she lays one more egg on a card.
async function henPass(run, ctx, side, hunt) {
  const S = sprites(), look = { ...LOOKS.of(ctx), acc: null, glow: false };
  const p = cardPass(run, { sprite: S.hen, name: "hen", side, look, speed: 45, cycle: 420 });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="hen"]')].pop();
  if (el) {
    const t0 = performance.now(), cold = ctx.band === "freezing" ? breath(run, [10, 8]) : null;
    let laid = !hunt;
    follow(run, el, (pos) => {
      if (cold) cold(pos);
      if (laid || performance.now() - t0 < 3000 || !hunt || hunt.dead || DECOR.state !== "shown") return;
      const c = DECOR.cards.find((k) => Math.abs(k.top - (k.cap ? 2 : 0) - pos.y) < 2 && pos.x > k.l + 24 && pos.x < k.r - 24);
      const z = c && zoneBox(hunt, c);
      if (!z) return;
      laid = true;
      const sp = S.egg, frac = Math.min(1, Math.max(0, (pos.x - pos.d * 16 - z.x - sp.w / 2) / Math.max(1, z.w - sp.w)));
      hunt.data.eggs.push({ el: c.el, frac, frame: WHITE, found: false, fresh: true });
      DECOR.redraw(hunt);
      const fresh = hunt.data.eggs[hunt.data.eggs.length - 1];
      pop(run, fresh.wrap);
      puff(run, pos.x - pos.d * 16, pos.y - 6, { n: 4, spread: 12, colour: "#f3e6d2" });
    });
  }
  return p;
}

// The lamb skips along the card tops.
function lambPass(run, ctx, side, slow) {
  const S = sprites(), look = { ...LOOKS.of(ctx), acc: null, glow: false };
  if (ctx.family === "rain" || ctx.family === "storm") look.hurry = true; // it hurries through the rain
  const p = cardPass(run, { sprite: S.lamb, name: "lamb", side, look, speed: slow ? 50 : 80, cycle: slow ? 520 : 380 });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="lamb"]')].pop();
  if (el && ctx.band === "freezing") follow(run, el, breath(run, [14, 8]));
  return p;
}
// The lamb and the hare walking off together (the last day).
function friendsPass(run, ctx, side) {
  const S = sprites(), look = { ...LOOKS.of(ctx), glow: false };
  const p = cardPass(run, {
    sprite: S.friends, name: "friends", side, look, speed: 45, cycle: 560,
    dress: (el) => { if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 24, -12, "umbrella"); },
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="friends"]')].pop();
  if (el && ctx.band === "freezing") follow(run, el, breath(run, [16, 18]));
  return p;
}

// The nap: the hare asleep on a card beside his basket (the lamb too, at night after).
function napFor(run, fill, lamb, avoid = []) {
  const S = sprites(), W = S.hare.w + S.basket.w + (lamb ? S.lambSleep.w : 0);
  return oneOn(run, "nap", {
    avoid, minW: W + 20, choose: (cards) => cards[cards.length > 1 ? 1 : 0],
    spec: {
      id: "nap", at: 0.35, w: W, h: S.hare.h, data: { hare: "sleep", fill, lamb },
      draw(box) {
        const D = box.data, h = box.h;
        let html = "";
        if (D.hare) html += frameHtml(S.hare, D.hare === "sleep" ? ASLEEP : REST, 0, 0, "hare");
        html += frameHtml(S.basket, D.fill, S.hare.w - 6, h - S.basket.h, "basket");
        if (D.lamb) html += frameHtml(S.lambSleep, 0, S.hare.w + S.basket.w - 6, h - S.lambSleep.h, "lamb");
        box.el.innerHTML = html;
        // Asleep: a slow breath.
        box.el.querySelectorAll(D.hare === "sleep" ? ".hare, .lamb" : ".lamb").forEach((el, i) => run.fx(el, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.07)" }, { transform: "scaleY(1)" }], { duration: 2600, delay: -i * 900, iterations: Infinity, easing: "ease-in-out" }));
      },
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "backwards" }),
    },
  });
}
// Zs rising from the sleepers for a while.
async function snooze(run, d, ms) {
  const S = sprites(), end = performance.now() + ms;
  for (let i = 0; performance.now() < end; i++) {
    const box = firstBox(d);
    if (box && box.data.hare === "sleep") rise(run, box.el, S.zed, 22 + (i % 2) * 3, 12, { dx: 8 + (i % 3) * 3, up: 26, ms: 2200 });
    if (box && box.data.lamb && i % 2) rise(run, box.el, S.zed, box.w - 12, 6, { dx: 6, up: 22, ms: 2200 });
    if (!(await run.sleep(1300))) return false;
  }
  return true;
}
// The last morning: the hare wakes, stretches and hops off the nap card.
async function wake(run, d) {
  const box = firstBox(d);
  if (!box || !d.data.hare) return true;
  if (!(await snooze(run, d, 2600))) return false;
  d.data.hare = "rest";
  DECOR.redraw(d);
  const el = firstBox(d) && firstBox(d).el.querySelector(".hare");
  if (el) run.fx(el, [{ transform: "scale(1,1)" }, { transform: "scale(.9,1.15)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 700, easing: "ease-in-out" });
  if (!(await run.sleep(1400))) return false;
  const e2 = firstBox(d) && firstBox(d).el.querySelector(".hare");
  if (e2) await run.move(e2, [{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(-20px,-26px)", opacity: 1, offset: 0.5 }, { transform: "translate(-40px,10px)", opacity: 0 }], 700, "ease-out");
  d.data.hare = null;
  DECOR.redraw(d);
  return run.sleep(500);
}

// ---- one sequence
async function paste(run, ctx) {
  const st = stateOf(run), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;

  if (p.scene === "dye") {
    // Good Friday: quiet. The pot of red dye; one by one the eggs come out
    // white, blush and turn red, and dry on the cards. Nothing else.
    const pot = potFor(run, w);
    const cards = upperCards(DECOR.forPass(run.owner));
    const base = dyedBase(ctx.phase);
    const eggs = eggsFor(run, spotsOn(cards, DYE_EGGS, used(run, "pot")).map((s, i) => ({ ...s, frame: i < base ? RED : -1 })));
    if (!w.night) steam(run, pot);
    if (!(await run.sleep(2500))) return;
    const todo = eggs && !eggs.dead ? eggs.data.spots.filter((s) => s.frame < RED) : [];
    for (const s of todo.slice(0, w.night ? 0 : 2)) {
      if (!w.night) steam(run, pot, 2);
      if (!(await run.sleep(800))) return;
      eggTo(run, eggs, s, WHITE);
      if (!(await run.sleep(1800))) return;
      eggTo(run, eggs, s, BLUSH);
      if (!(await run.sleep(1800))) return;
      eggTo(run, eggs, s, RED, true);
      if (!(await run.sleep(2200))) return;
    }
    if (!todo.length || w.night) { steam(run, pot, 2); if (!(await run.sleep(6000))) return; }
  } else if (p.scene === "paint") {
    // Holy Saturday: the red eggs on the cards; the grandmother paints the
    // patterns and the child watches; the cozonac rises; the hen wanders.
    const cards = upperCards(DECOR.forPass(run.owner));
    const painting = p.characters ? paintingFor(run) : null;
    const coz = tableFor(run, false, used(run, "painting"));
    riseTo(run, coz, cozonacStage(ctx.phase, st.seq));
    const base = paintedBase(ctx.phase);
    const eggs = eggsFor(run, spotsOn(cards, DYE_EGGS, used(run, "painting", "table")).map((s, i) => ({ ...s, frame: i < base ? PAINTED[i % 3] : RED })));
    if (!(await run.sleep(1200))) return;
    if (painting && !(await paintOne(run, painting, eggs))) return;
    if (p.hen) { if (await run.settle(1500)) await henPass(run, ctx, side, null); }
    else if (!(await run.sleep(painting ? 1500 : 7000))) return;
    if (painting && st.seq % 2 === 0 && !(await paintOne(run, painting, eggs))) return;
  } else if (p.scene === "knock") {
    // Easter Sunday: the table with cozonac and red eggs; pairs of children
    // in new clothes knock eggs on the cards, one cracks, the winner hops;
    // the lamb skips by. At night: the table, and the lamb asleep.
    const table = tableFor(run, true, []);
    if (!p.characters) {
      const nap = oneOn(run, "lambNap", {
        avoid: used(run, "table"), spec: {
          id: "lamb-sleep", at: 0.6, w: sprites().lambSleep.w, h: sprites().lambSleep.h,
          draw(box) { box.el.innerHTML = frameHtml(sprites().lambSleep, 0, 0, 0, "lamb"); run.fx(box.el.firstChild, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.07)" }, { transform: "scaleY(1)" }], { duration: 2600, iterations: Infinity }); },
        },
      });
      const end = performance.now() + 9000;
      for (let i = 0; performance.now() < end; i++) {
        const b = firstBox(nap);
        if (b) rise(run, b.el, sprites().zed, b.w - 10, 6, { dx: 6, up: 22, ms: 2200 });
        if (!(await run.sleep(1500))) return;
      }
    } else {
      const pair = PAIRS[(st.seq - 1) % PAIRS.length], d = knockFor(run, pair, (st.seq * 7) % 3 === 1 ? 0 : 1, used(run, "table"));
      if (d && !(await knock(run, d, ctx))) return;
      if (!d && !(await run.sleep(2000))) return;
      if (table && await run.settle(1500)) await lambPass(run, ctx, side);
    }
  } else if (p.scene === "hunt" || p.scene === "hunt-night") {
    // Easter Monday and Tuesday: the egg hunt. Eggs tucked behind the card
    // edges; the hare hunts by sight in the day, by the glint at dawn and
    // dusk, by bumping into them in fog; at night he sleeps by his basket
    // and the eggs glow. The hen lays one more now and then.
    const mode = huntMode(ctx);
    st.basketBase = basketBase(ctx.dayIndex || 1, ctx.phase);
    if (p.scene === "hunt-night") {
      const nap = napFor(run, st.basketBase, false);
      huntFor(run, ctx, mode);
      if (!(await snooze(run, nap, 11000))) return;
    } else {
      const hunt = huntFor(run, ctx, mode);
      if (!(await run.sleep(1500))) return;
      if (await run.settle(1500)) await huntPass(run, ctx, hunt, side, mode);
      if (p.hen && st.seq % 2 === 0 && (await run.settle(1500))) await henPass(run, ctx, -side, hunt);
    }
  } else {
    // Afterwards: the basket full on a card, cracked shells here and there,
    // the hare asleep beside it; the lamb skips by. On the last day the hare
    // wakes and the two walk off together.
    const nap = napFor(run, FULL, !p.lamb);
    const cards = upperCards(DECOR.forPass(run.owner));
    eggsFor(run, spotsOn(cards, 3, used(run, "nap")).map((s, i) => ({ ...s, frame: i % 2 ? SHELLS : CRACKED })));
    if (p.scene === "nap") {
      if (!(await snooze(run, nap, p.lamb ? 4000 : 10000))) return;
      if (p.lamb && (await run.settle(1500))) await lambPass(run, ctx, side, true);
    } else {
      if (nap && nap.data.hare && !(await wake(run, nap))) return;
      if (await run.settle(1500)) await friendsPass(run, ctx, side);
    }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "paste",
  name: "Paște",
  date: DATE.orthodoxEaster(0, 3), // Easter Sunday, Monday, Tuesday
  parts: { lead: { days: 2 }, after: { days: 2 } }, // Good Friday, Holy Saturday; Wednesday, Thursday
  snowCaps: true, // a late snow in April shows the eggs in the caps
  play: paste,
  art: ART,
  selftest: {
    part: "day",
    // Snowy like the other seasons: a late snow, caps with the eggs in them.
    // (With a non-snowy weather here the self-test's element count runs
    // while the page's own snow caps are still fading out, and fails.)
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the lamb", select: '[data-sf-actor="lamb"]' },
    decor: { name: "the Easter table", id: "table", min: 1 },
  },
  internals: {
    ART, PE_PAL, KID_COLOURS, EGG, HAND_EGG, HARE, HARE_WIND, BASKET, BASKET_WIND, LEAF, LAMB, LAMB_SLEEP, HEN, BOY, GIRL, GRAN, TABLE, POT, COZONAC, BOWL, FRIENDS, PAIRS,
    WHITE, BLUSH, RED, PAINTED, CRACKED, SHELLS, HOP, JUMP, SLIP, SNIFF, REST, ASLEEP, HOLD, CHEER, SAD, FULL, BAKED, DYE_EGGS, KID_HAND,
    weatherOf, plan, huntMode, dyedBase, paintedBase, cozonacStage, basketBase, basketFill, spotsOn, chooseTargets, hiddenFrame, upperCards, snowTop, stamp, sprites,
  },
});
} // end of season paste

// ==== season rusalii (src/seasons/rusalii.js) ====
{ // a block: names declared in this season stay local to it
// rusalii: Rusalii (Orthodox Pentecost, Easter +49, Sunday and Monday) with the Călușari (lead-up Fri–Sat: green walnut and lime branches on the cards, the dancers arrive one at a time to stretch and practise the leap, the flag is planted; the days: the troupe dances the Căluș along the card tops behind the flag, stick taps, bells and the high leap passing down the line like a wave, a fiddler keeps time, on Monday the masked Mut tags along; afterglow Tue–Wed: the branches wilt, the dancers walk home, the flag bearer leaves last with the pole, one dancer rests on a card fanning himself with his hat)
//
// A small story over six days (the folk custom only: no clergy, no church,
// no doves, no flames):
//   lead  (Fri–Sat)   green walnut and lime branches appear on the corners of
//                     the top cards (2 on Friday, 4 on Saturday). Friday: one
//                     dancer drops onto the cards, stretches, walks and
//                     practises a single high leap. Saturday: the flag (a
//                     pole with garlic and wormwood tied at the top and a
//                     white cloth) is planted on a card, and two or three
//                     dancers arrive one after another to stretch and practise.
//   day   (Sun–Mon)   branches on up to six cards; a fiddler on a card plays
//                     (notes rise in time with the steps). The troupe (four
//                     dancers, five on wide screens) follows the flag bearer
//                     along the card tops in step: stick taps all together
//                     (a little star where the stick hits), bells at the
//                     ankles (sparkles), and the high Căluș leap on every leg,
//                     one dancer after the other like a wave, and from card to
//                     card. On Monday the Mut (a masked jester in a sheepskin)
//                     tags along at the end, out of step, hopping when the
//                     others leap and sitting down hard once.
//   after (Tue–Wed)   the branches wilt (fewer and browner on Wednesday).
//                     Tuesday: the flag still stands; two tired dancers walk
//                     home, then the flag bearer pulls up the pole and leaves
//                     last. Wednesday: one dancer sits on a card fanning
//                     himself with his hat while another strolls home.
// Weather: wind streams the hat ribbons, the flag cloth and the branches;
// rain soaks them (the ribbons darken and hang, the cloth clings to the pole)
// and the dancers keep dancing with splashes at every landing; heat makes the
// dance bouts shorter and the dancers mop their brows (sweat drops); a storm
// hurries them and now and then they all duck; fog: the bells sparkle before
// the dancers come out of the mist; dusk and night: lanterns on the flag
// pole and a warm glow around everyone; snow: snow on the hats, caps on the
// cards.

// ---- art
const RU_PAL = {
  ...PAL,
  x: "#a3b48f", // wormwood, grey-green
  E: "#7ccc52", // a young leaf, light green
  f: "#a3a03a", F: "#c8bd5a", // wilting leaves
  h: "#a87a3a", H: "#d2a85c", // dry leaves
  M: "#b4452f", // the Mut's mask
  L: "#fff2b0", // lantern light
};

// The dancers are drawn from the front (like the hora of 1 Decembrie), 14
// columns, padded to 16 below. Rows 0–7 the head: a black felt hat with a
// band of beads and long ribbons hanging beside the face (or streaming in the
// wind, or dark and limp in the rain), a moustache; rows 8–14 the white shirt
// with the two red sashes crossed over the chest, a red belt, an embroidered
// hem; rows 15–18 white trousers, bells at the ankles, opinci. The stick is
// in the right hand (column 13).
const HEADS = {
  hang: [".....kkkk.....", "....kyreyk....", "...kkkkkkkk...", "...rssssssu...", "...rskssksy...", "...ussbbsse...", "...y.ssss.r...", "...e..ss..u..."],
  stream: [".....kkkk.....", "....kyreyk....", "rryekkkkkkk...", "uey.ssssss....", "..r.skssks....", "....ssbbss....", ".....ssss.....", "......ss......"],
  wet: [".....kkkk.....", "....kdadak....", "..kkkkkkkkkk..", "..k.ssssss.k..", "..d.skssks.u..", "..a.ssbbss.d..", "..d..ssss..a..", "..u...ss...d.."],
};
const BODY = {
  down: ["..nrnnnnnnrn..", ".n.nrnnnnrn.n.", ".n.nnrnnrnn.n.", ".n.nnnrrnnn.s.", ".s.nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  up: ["..nrnnnnnnrn..", "...nrnnnnrn...", "...nnrnnrnn...", "...nnnrrnnn...", "...nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  // the bearer: the right hand holds the pole, the left arm swings
  pole: ["..nrnnnnnnrn..", ".n.nrnnnnrn.n.", ".n.nnrnnrnn.s.", ".n.nnnrrnnn...", ".s.nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  poleUp: ["..nrnnnnnnrn..", "...nrnnnnrn.n.", "...nnrnnrnn.s.", "...nnnrrnnn...", "...nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
};
const LEGS = {
  stand: ["....ww..ww....", "....ww..ww....", "....yy..yy....", "...aaa..aaa..."],
  kneeR: ["....ww..ww....", "....ww..yy....", "....yy.aaa....", "...aaa........"],
  kneeL: ["....ww..ww....", "....yy..ww....", "...aaa..yy....", "........aaa..."],
  click: ["...ww....ww...", "..ww......ww..", "...yy....yy...", ".....aaaa....."], // the leap: knees out, heels together
  bent: ["...ww....ww...", "...ww....ww...", "...yy....yy...", "..aaa....aaa.."],
  crouch: ["..wwwwwwwwww..", "..yy......yy..", ".aaa......aaa."],
};
const B14 = ".".repeat(14), B16 = ".".repeat(16);
const pad16 = (rows) => rows.map((r) => `.${r}.`);
// put ch at (x, y) of a frame (rows of strings), only over clear pixels unless force
function put(rows, pts, ch, force) {
  const g = rows.map((r) => r.split(""));
  for (const [x, y] of pts) if (g[y] && g[y][x] !== undefined && (force || g[y][x] === ".")) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
const col = (x, y0, y1) => Array.from({ length: y1 - y0 + 1 }, (_, i) => [x, y0 + i]);
// arms raised beside the hat (hands at row 3)
const armsUp = (head, left = true, right = true) => put(put(head, [...(left ? col(1, 4, 7) : []), ...(right ? col(12, 4, 7) : [])], "n", true), [...(left ? [[1, 3]] : []), ...(right ? [[12, 3]] : [])], "s", true);
const ground = (f) => [B16, ...f], hop = (f) => [...f, B16];

// One dancer's frames for a ribbon style (hang | stream | wet):
//   0–3 the dance step (stand, right knee up with a hop, stand, left knee up
//   with a hop), 4 the leap, 5 the stick tap, 6 a stretch, 7 mopping the
//   brow, 8 ducking, 9–12 a plain walk (no hop) for the way home.
function calusar(rib) {
  const H = HEADS[rib];
  const stick = (f, y0, y1) => put(f, col(13, y0, y1), "b");
  const body = (head, b, legs, s = [5, 16]) => stick([...head, ...BODY[b], ...LEGS[legs]], ...s);
  const stand = body(H, "down", "stand");
  const f = {
    stand, kneeR: body(H, "down", "kneeR"), kneeL: body(H, "down", "kneeL"),
    leap: body(armsUp(H), "up", "click", [0, 9]),
    tap: stick([...H, ...fr(BODY.down, { 3: ".n.nnnrrnnn.n.", 4: ".s.nnrnnrnn.s." }), ...LEGS.bent], 9, 18),
    stretch: body(armsUp(H), "up", "stand", [0, 9]),
    mop: body(put(put(H, col(2, 4, 7), "n", true), [[3, 3]], "s", true), "down", "stand"),
  };
  f.mop = fr(f.mop, { 9: "...nrnnnnrn.n.", 10: "...nnrnnrnn.n.", 11: "...nnnrrnnn.s.", 12: "...nnrnnrnn..." });
  const duckHead = put(put(H, [[3, 1], [10, 1]], "s", true), [[2, 2], [11, 2]], "n", true);
  const duck = [...Array(5).fill(B14), ...duckHead, BODY.up[0], BODY.up[1], BODY.up[2], BODY.up[5], ...LEGS.crouch];
  const p = (r) => pad16(r);
  return [
    ground(p(f.stand)), hop(p(f.kneeR)), ground(p(f.stand)), hop(p(f.kneeL)),
    hop(p(f.leap)), ground(p(f.tap)), ground(p(f.stretch)), ground(p(f.mop)), p(duck),
    ground(p(f.stand)), ground(p(f.kneeR)), ground(p(f.stand)), ground(p(f.kneeL)),
  ];
}
// Which frames make each pose, per kind of character: [first, n] is a cycle.
const POSES = {
  calusar: { walk: [0, 4], stroll: [9, 4], jump: 4, leap: 4, tap: 5, stretch: 6, mop: 7, duck: 8 },
  bearer: { walk: [0, 4], stroll: [5, 4], jump: 4, leap: 4 },
  mut: { walk: [0, 4], stroll: [0, 4], jump: 4, leap: 4, tumble: 5, duck: 6 },
};

// The flag (steagul): a white cloth on a tall pole, garlic and wormwood tied
// at the top with a red thread. 16 columns, the pole in column 14. Cloth
// styles: two flutter frames, two streaming in the wind, one wet and limp.
const BUNDLE = [".............x.x", ".............exe", ".............nen", ".............nrn"];
const POLE_ROW = "..............b.";
const CLOTH = {
  a: ["......nnnnnnnnb.", ".....nnnnnnnnnb.", ".....nnnnnnnnnb.", "......nrrnrrnnb.", ".....nnnnnnnnnb.", "......nn.nnnn.b."],
  b: [".....nnnnnnnnnb.", "......nnnnnnnnb.", ".....nnnnnnnnnb.", ".....nrrnrrnnnb.", "......nnnnnnnnb.", ".......nnn.nn.b."],
  sa: [".nnnnnnnnnnnnnb.", "nnnnnrrnrrnnnnb.", ".nn.nnnnnnnnnnb.", POLE_ROW, POLE_ROW, POLE_ROW],
  sb: ["nnnnnnnnnnnnnnb.", ".nnnnrrnrrnnnnb.", "nn.nnnn.nnnnnnb.", POLE_ROW, POLE_ROW, POLE_ROW],
  wet: ["...........nnnb.", "...........nnnb.", "...........nrnb.", "...........nnnb.", "...........nrnb.", "...........nnnb."],
};
const WET_TAIL = ["............nnb.", "............n.b."];
const flagTop = (c) => [...BUNDLE, ...CLOTH[c], ...(c === "wet" ? WET_TAIL : [POLE_ROW, POLE_ROW]), POLE_ROW, POLE_ROW]; // 14 rows
const FLAG_TOP_H = 14;
// The bearer: a dancer holding the pole, the flag above his head. Frames:
// 0–3 the dance step (the cloth flutters with it), 4 a leap (left arm up),
// 5–8 the plain walk.
function bearer(rib) {
  const H = HEADS[rib], cl = rib === "stream" ? ["sa", "sb"] : rib === "wet" ? ["wet", "wet"] : ["a", "b"];
  const man = (b, legs, head = H) => pad16(put([...head, ...BODY[b], ...LEGS[legs]], col(13, 0, 16), "b"));
  const full = (cloth, b, legs, up, head) => { const f = [...flagTop(cloth), ...man(b, legs, head)]; return up ? hop(f) : ground(f); };
  return [
    full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeR", true), full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeL", true),
    full(cl[0], "poleUp", "click", true, armsUp(H, true, false)),
    full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeR"), full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeL"),
  ];
}
// The planted flag (a decoration): the same top on a pole in a little mound.
// Frames: a, b (flutter), sa, sb (wind), wet.
const PLANTED = ["a", "b", "sa", "sb", "wet"].map((c) => [...flagTop(c), ...Array(16).fill(POLE_ROW), ".............aaa", "............aaaa"]);
const FLAG_FRAMES = { still: [0, 2], wind: [2, 2], wet: [4, 1] };

// The Mut: a tall red cap with a bell, a red mask, a white wool beard, a
// sheepskin coat with a red belt, a short stick. Frames: 0–3 his (out of
// step) dance, 4 a flailing hop, 5 sitting down hard, 6 ducking.
const MUT_TOP = ["......y.......", "......r.......", ".....rrr......", ".....rdr......", "....rrrrr.....", "...kkkkkkk....", "...MMMMMMM....", "...MnMMMnM....", "...MMMlMMM....", "...nMlllMn....", "..lnnnnnnnl..."];
const MUT_BODY = [".l.lnnnnnl.l..", ".l.llblbll.l..", ".s.rrrrrrr.s..", "...lllllll...."];
const MUT_LEGS = {
  stand: ["....ww.ww.....", "....ww.ww.....", "....yy.yy.....", "...aaa.aaa...."],
  kneeR: ["....ww.ww.....", "....ww.yy.....", "....yy.aaa....", "...aaa........"],
  kneeL: ["....ww.ww.....", "....yy.ww.....", "...aaa.yy.....", ".......aaa...."],
  split: ["...ww...ww....", "..ww.....ww...", ".yy.......yy..", "aa.........aa."],
};
function mut() {
  const stick = (f) => put(f, col(12, 10, 16), "b");
  const m = (legs, body = MUT_BODY, top = MUT_TOP) => pad16(stick([...top, ...body, ...MUT_LEGS[legs]]));
  const flail = put(put(MUT_TOP, [[1, 9], [11, 9]], "s", true), [[1, 10], [11, 10]], "l", true);
  const flailBody = MUT_BODY.map((r) => `...${r.slice(3, 11)}...`);
  const sit = pad16([...Array(3).fill(B14), ...MUT_TOP, MUT_BODY[0], MUT_BODY[2], "aaww.....wwaa.", ".yy.......yy..", "...lllllll...."]);
  const duck = pad16([...Array(3).fill(B14), ...put(MUT_TOP, [[4, 4], [9, 4]], "s", true), MUT_BODY[1], MUT_BODY[3], "...wwwwwww....", "..yy.....yy...", ".aaa.....aaa.."]);
  return [ground(m("stand")), hop(m("kneeR")), ground(m("stand")), hop(m("kneeL")), hop(pad16([...flail, ...flailBody, ...MUT_LEGS.split])), ground(sit), ground(duck)];
}

// The fiddler (lăutar): black hat and waistcoat, the fiddle under his chin,
// the bow pushed in (0) and drawn out (1).
const FIDDLER_TOP = ["......kkkk......", ".....kkkkkk.....", "....kkkkkkkk....", ".....ssssss.....", ".....skssks.....", "..l..ssbbss.....", ".lbl..ssss......"];
const FIDDLER_LOW = ["..ll..knnnkn....", "......knnnk.s...", "......rrrrr.....", "......knnnk.....", "......kkkkk.....", "......kk.kk.....", "......kk.kk.....", "......kk.kk.....", ".....aaa.aaa...."];
const FIDDLER = [
  [...FIDDLER_TOP, "lbbbl.kknkk.....", "sbbaaaaaaaas....", ".lbbl.knnnkn....", ...FIDDLER_LOW],
  [...FIDDLER_TOP, "lbbbl.kknkkn....", "sbbbl.aaaaaaaas.", ".lbbl.knnnk.....", ...FIDDLER_LOW],
];
// A dancer resting on the edge of a card (the seat is row 12; the legs hang
// over the card's face), fanning himself with his hat: hat up, hat down.
const RESTER_LOW = ["....rrrrrrrr....", "....wwwwwwww....", ".....ww..ww.....", ".....yy..yy.....", "....aaa..aaa...."];
const RESTER = [
  ["............kk..", "......aaaa.kyrk.", ".....aaaaaakkkk.", ".....ssssss..s..", ".....skssks..n..", ".....ssbbss.n...", "......ssss.n....", "....nrnnnnrn....", "...n.nrnnrn.....", "...n.nnrrnn.....", "...s.nrnnrn.....", ...RESTER_LOW],
  ["................", "......aaaa......", ".....aaaaaa.....", ".....ssssss.....", ".....skssks.kk..", ".....ssbbsskyrk.", "......ssss.kkkk.", "....nrnnnnrns...", "...n.nrnnrnn....", "...n.nnrrnn.....", "...s.nrnnrn.....", ...RESTER_LOW],
];
const RESTER_SEAT = 12; // the row he sits on

// A sprig of walnut or lime leaves for a card corner (twig at the bottom
// left): fresh, wilting, dry.
const LEAVES = [
  ["........ee..", ".......eEee.", ".ee....bEe..", "eEEeeeb.....", ".ee..beeee..", "....b.eEEee.", "...b...eee..", "..bb........"],
  ["............", "........ff..", ".......bFff.", ".ff...b..f..", "fFFffb.ffff.", ".ff.b..fFFf.", "...b....fff.", "..bb........"],
  ["............", "............", ".......b.h..", "......b.hHh.", ".hh..b...h..", "hHhhb.......", "...b...hh...", "..bb...Hh..."],
];
const NOTE = [".xx.", ".x.x", ".x..", ".x..", "xx..", "xx.."];
const STAR = ["..y..", ".yny.", "ynnny", ".yny.", "..y.."];
const LANTERN = [".k.", "kkk", "yLy", "yLy", "kkk"];

// Snow on what sticks up (hats, caps): on the outlined grid (ring: false),
// above the top pixel of each column whose top is within maxRow rows of the
// figure's own top.
function snowOn(frames, maxRow) {
  return frames.map((f) => {
    const g = Array.from({ length: f.length + 2 }, () => Array(f[0].length + 2).fill("."));
    let top = 0;
    while (top < f.length && !/[^.]/.test(f[top])) top++;
    for (let x = 0; x < f[0].length; x++) {
      let y = 0;
      while (y < f.length && f[y][x] === ".") y++;
      if (y >= f.length || y - top > maxRow || f[y][x] === "b") continue;
      g[y][x + 1] = "n";
      g[y + 1][x + 1] = "n";
    }
    return g.map((r) => r.join(""));
  });
}

const CAL = { hang: calusar("hang"), stream: calusar("stream"), wet: calusar("wet") };
const BEAR = { hang: bearer("hang"), stream: bearer("stream"), wet: bearer("wet") };
const MUT = mut();
const ART = {
  calusar: { frames: CAL.hang, pal: RU_PAL }, calusarWind: { frames: CAL.stream, pal: RU_PAL }, calusarWet: { frames: CAL.wet, pal: RU_PAL },
  calusarSnow: { frames: snowOn(CAL.hang, 2), ring: false, pal: RU_PAL },
  bearer: { frames: BEAR.hang, pal: RU_PAL }, bearerWind: { frames: BEAR.stream, pal: RU_PAL }, bearerWet: { frames: BEAR.wet, pal: RU_PAL },
  mut: { frames: MUT, pal: RU_PAL }, mutSnow: { frames: snowOn(MUT, 4), ring: false, pal: RU_PAL },
  flag: { frames: PLANTED, pal: RU_PAL },
  fiddler: { frames: FIDDLER, pal: RU_PAL },
  rester: { frames: RESTER, pal: RU_PAL },
  leaves0: { frames: [LEAVES[0]], pal: RU_PAL }, leaves1: { frames: [LEAVES[1]], pal: RU_PAL }, leaves2: { frames: [LEAVES[2]], pal: RU_PAL },
  noteY: { frames: [NOTE.map((r) => r.replace(/x/g, "y"))], pal: RU_PAL }, noteW: { frames: [NOTE.map((r) => r.replace(/x/g, "n"))], pal: RU_PAL },
  star: { frames: [STAR], pal: RU_PAL },
  lantern: { frames: [LANTERN], pal: RU_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Wind for ribbons, cloth and leaves: 0 wet and limp (rain), 1 a breeze, 2 windy, 3 a storm.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
// The ribbon (and cloth) style: streaming in wind, wet in rain, else hanging.
const ribbons = (ctx) => { const w = windOf(ctx); return w >= 2 ? "stream" : w === 0 ? "wet" : "hang"; };
const SWAY = [{ deg: 1, ms: 2600 }, { deg: 3, ms: 2000 }, { deg: 8, ms: 800 }, { deg: 12, ms: 520 }];
const lanterns = (ctx) => ctx.phase === "night" || ctx.phase === "dusk";
// The branches per beat: how many cards, how wilted (0 fresh, 1 wilting, 2 dry).
function leafPlan(ctx) {
  if (ctx.part === "lead") return { n: ctx.dayIndex >= 1 ? 4 : 2, stage: 0 };
  if (ctx.part === "day") return { n: 6, stage: 0 };
  return ctx.dayIndex >= 1 ? { n: 3, stage: 2 } : { n: 4, stage: 1 };
}
// Is the flag planted on a card at the start of this beat? (Saturday and
// Tuesday; on the days the bearer carries it.)
const flagPlanted = (ctx) => (ctx.part === "lead" && ctx.dayIndex >= 1) || (ctx.part === "after" && ctx.dayIndex === 0);
// Who walks the cards in this sequence, and how. step: the sequence number in
// the window (0, 1, …); wide: a wide screen. → {
//   members: kinds in order (the first leads), gap (ms between them),
//   speed (px/s), cycle (ms per step cycle), walk ("walk" | "stroll"),
//   leaps: "all" | leg indexes, lift (× the jump between cards), stretch (ms),
//   taps, ducks (how many), mop (ms), legs (max legs), takesFlag }
function troupePlan(ctx, step = 0, wide = false) {
  const hot = ctx.band === "hot", storm = ctx.family === "storm", k = storm ? 1.4 : 1;
  const base = { gap: 700, speed: 46 * k, cycle: 560 / k, walk: "walk", leaps: [], lift: 1, stretch: 0, taps: false, ducks: storm ? 2 : 0, mop: hot ? 900 : 0, legs: hot ? 2 : 4, takesFlag: false };
  if (ctx.part === "lead") {
    const n = ctx.dayIndex >= 1 ? 2 + (step % 2) : 1;
    return { ...base, members: Array(n).fill("calusar"), gap: 1700, speed: 40 * k, stretch: storm ? 0 : 1100, leaps: [1], lift: 1.1 };
  }
  if (ctx.part === "day") {
    const members = ["bearer", ...Array(wide ? 5 : 4).fill("calusar"), ...(ctx.dayIndex >= 1 ? ["mut"] : [])];
    return { ...base, members, leaps: "all", lift: 1.3, taps: true };
  }
  const tired = { ...base, speed: 32 * k, cycle: 720 / k, walk: "stroll", lift: 0.6, ducks: storm ? 1 : 0, mop: hot ? 900 : 0 };
  if (ctx.dayIndex >= 1) return { ...tired, members: ["calusar"] };
  if (step === 1) return { ...tired, members: ["bearer"], speed: 30 * k, takesFlag: true };
  return { ...tired, members: step === 0 || step % 2 === 0 ? ["calusar", "calusar"] : ["calusar"], gap: 1100 };
}
// The path of a pass for one character, from route() legs (card tops):
// drop in, (stretch), walk each leg (a high leap in place on the chosen legs),
// jump to the next card, jump off. Times in ms from the start; points are the
// feet. clumsy (the Mut): every leap is a small hop, and the first one ends
// sitting on the ground. → { pts: [{ t, x, y, easing }], segs: [{ pose, t0,
// t1, dir }], lands: [{ t, x, y, c }], T }
function buildPath(legs, o) {
  const pts = [], segs = [], lands = [];
  let t = 0, x = legs[0].x0, y = legs[0].y, d = o.side || 1, sat = false;
  const P = (easing) => pts.push({ t, x, y, easing: easing || "linear" });
  const hold = (pose, ms) => { segs.push({ pose, t0: t, t1: t + ms, dir: d }); t += ms; P(); };
  const arc = (x1, y1, lift, ms, pose, c) => {
    const x0 = x, y0 = y, t0 = t;
    segs.push({ pose, t0, t1: t0 + ms, dir: Math.sign(x1 - x0) || d });
    for (let i = 1; i <= 8; i++) {
      const u = i / 8;
      t = t0 + ms * u;
      x = x0 + (x1 - x0) * u;
      y = y0 + (y1 - y0) * u - lift * 4 * u * (1 - u);
      P();
    }
    y = y1;
    if (c !== undefined) lands.push({ t, x, y, c });
  };
  const walkTo = (x1) => {
    const ms = (Math.abs(x1 - x) / o.speed) * 1000;
    if (ms < 1) return;
    segs.push({ pose: "walk", t0: t, t1: t + ms, dir: d });
    t += ms;
    x = x1;
    P();
  };
  // drop in from the top of the screen (the keep-clear safety net starts it
  // under the weather strip, fading in on the way down)
  y = -8;
  P("cubic-bezier(.5,0,1,1)");
  const drop = Math.min(1000, 450 + legs[0].y * 0.6);
  segs.push({ pose: "jump", t0: 0, t1: drop, dir: d });
  t = drop;
  y = legs[0].y;
  P();
  lands.push({ t, x, y, c: legs[0].c });
  if (o.stretch) hold("stretch", o.stretch);
  const leapOn = (i) => o.leaps === "all" || (Array.isArray(o.leaps) && (o.leaps.includes(i) || (i === legs.length - 1 && o.leaps.some((k) => k >= legs.length))));
  legs.forEach((g, i) => {
    d = Math.sign(g.x1 - g.x0) || d;
    if (leapOn(i) && Math.abs(g.x1 - x) >= 36) {
      walkTo(x + (g.x1 - x) * 0.4);
      const fwd = d * Math.min(18, Math.abs(g.x1 - x) * 0.5);
      if (o.clumsy) {
        if (!sat) { sat = true; arc(x + fwd, y, 8, 380, "leap", g.c); hold("tumble", 380); }
        else { arc(x + fwd / 2, y, 8, 380, "leap", g.c); arc(x + fwd / 2, y, 8, 380, "leap", g.c); }
      } else arc(x + fwd, y, o.leapLift || 40, 760, "leap", g.c);
    }
    walkTo(g.x1);
    if (o.mop && i === legs.length - 1) hold("mop", o.mop);
    if (i < legs.length - 1) {
      const n = legs[i + 1], dist = Math.hypot(n.x0 - x, n.y - y);
      arc(n.x0, n.y, (30 + Math.abs(n.x0 - x) * 0.15) * (o.lift || 1), Math.min(1400, 420 + dist * 0.7), "jump", n.c);
    }
  });
  // off the screen
  const xe = d > 0 ? o.vw + 40 : -40;
  arc(xe, y + 100, 90 * Math.min(1, o.lift || 1), Math.min(1400, 420 + Math.abs(xe - x) * 0.7), "jump");
  return { pts, segs, lands, T: t };
}
// The segment a character is in at time t of its own path.
const segAt = (segs, t) => segs.find((s) => t >= s.t0 && t < s.t1) || null;

// ---- small helpers
const pxImg = (sp, css = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;display:block;max-width:none;image-rendering:pixelated;${css}">`;
// Keep a choice of cards by element: the chosen ones still measured, topped
// up with the top-most cards that pass ok, up to max.
function keepCards(cards, chosen, max, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of cards.slice().sort((a, b) => a.top - b.top || a.left - b.left)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}
// A sprite strip in its own clipped window (appended to el), showing frames
// [a, a + n) in a loop (or frame a alone).
function stripIn(el, sp, a, n, ms) {
  const win = document.createElement("div");
  win.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden`;
  win.innerHTML = pxImg(sp, `left:0;top:0;transform:translateX(${-a * sp.w}px)`);
  el.appendChild(win);
  if (n > 1) win.firstChild.animate([{ transform: `translateX(${-a * sp.w}px)` }, { transform: `translateX(${-(a + n) * sp.w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity, delay: -Math.random() * ms });
  return win;
}
// A little picture rising and fading from x, y (in parent): notes, stars.
function rise(run, parent, sp, x, y, o = {}) {
  const n = document.createElement("img");
  n.alt = "";
  n.src = sp.url;
  n.width = sp.w;
  n.height = sp.h;
  n.style.cssText = "position:absolute;left:0;top:0;image-rendering:pixelated";
  parent.appendChild(n);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.3) * 22, dy = o.dy != null ? o.dy : -36, at = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)`;
  run.fx(n, [{ transform: `${at} scale(.6)`, opacity: 0 }, { transform: `${at} translate(${dx * 0.3}px,${dy * 0.3}px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `${at} translate(${dx}px,${dy}px) rotate(10deg)`, opacity: 0 }],
    { duration: o.ms || 1600, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
}

// ---- decorations
function leavesDecor(run, S, plan) {
  const sp = S[`leaves${plan.stage}`];
  return run.decorate({
    id: "leaves", zone: "top", inset: 0, sink: 4, h: sp.h,
    data: { plan, cards: new Set() },
    pick: (cards, d) => keepCards(cards.filter((c) => c.width >= 2 * sp.w + 40), d.data.cards, d.data.plan.n),
    draw: (box) => {
      const sw = SWAY[windOf(box.ctx)], st = box.data.plan.stage;
      box.el.innerHTML = "";
      for (const side of [0, 1]) {
        if (st === 2 && (box.i + side) % 2) continue; // dry: some sprigs are gone
        const wrap = document.createElement("div");
        wrap.style.cssText = `position:absolute;left:${side ? box.w - sp.w : 0}px;top:0;width:${sp.w}px;height:${sp.h}px;transform:${side ? "scaleX(-1)" : "none"}`;
        wrap.innerHTML = pxImg(sp, "left:0;top:0;transform-origin:12% 92%");
        box.el.appendChild(wrap);
        wrap.firstChild.animate([{ transform: `rotate(${-sw.deg}deg)` }, { transform: `rotate(${sw.deg}deg)` }],
          { duration: sw.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * sw.ms });
      }
    },
    grow: (box) => box.el.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 700, delay: box.i * 160, easing: "ease-out", fill: "backwards" }),
  });
}

// One thing standing on one card (the flag, the fiddler, the rester).
function standOn(run, id, sp, at, sink, avoid, draw, extra = {}) {
  return run.decorate({
    id, zone: "centre-top", at, w: sp.w, h: sp.h, inset: 10, sink,
    data: { cards: new Set() },
    pick: (cards, d) => keepCards(cards, d.data.cards, 1, (c) => c.width >= sp.w + 80 && !avoid().has(c.el)),
    draw, grow: (box) => box.el.animate([{ transform: "translateY(-16px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 500, easing: "ease-out" }),
    ...extra,
  });
}

function flagDecor(run, S, avoid) {
  const sp = S.flag;
  return standOn(run, "flag", sp, 0.55, 4, avoid, (box) => {
    const ctx = box.ctx || {}, w = windOf(ctx), [a, n] = w === 0 ? FLAG_FRAMES.wet : w >= 2 ? FLAG_FRAMES.wind : FLAG_FRAMES.still;
    stripIn(box.el, sp, a, n, [0, 1100, 420, 300][w]);
    if (lanterns(ctx)) {
      const L = S.lantern, g = document.createElement("div");
      g.className = "glow";
      g.style.cssText = `width:90px;height:90px;left:${26 - 45}px;top:${34 - 45}px`;
      box.el.insertBefore(g, box.el.firstChild);
      box.el.insertAdjacentHTML("beforeend", pxImg(L, `left:${26 - L.w / 2}px;top:${30}px`));
    }
  }, {
    // pulled up by the bearer: it rises and fades
    leave: (g) => g.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-30px)", opacity: 0 }], { duration: 700, easing: "ease-in", fill: "forwards" }).finished,
  });
}

function fiddlerDecor(run, S, avoid, cycle) {
  const sp = S.fiddler;
  const d = standOn(run, "fiddler", sp, 0.3, 2, avoid, (box) => {
    stripIn(box.el, sp, 0, 2, cycle);
    if (lanterns(box.ctx || {})) {
      const g = document.createElement("div");
      g.className = "glow";
      g.style.cssText = `width:80px;height:80px;left:${sp.w / 2 - 40}px;top:${sp.h / 2 - 40}px`;
      box.el.insertBefore(g, box.el.firstChild);
    }
  });
  // notes rise in time with the dance
  let k = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown") for (const box of d.boxes.values()) rise(run, d.g, k++ % 2 ? S.noteW : S.noteY, box.x + 6 + Math.random() * 6, box.y + 6);
    run.later(cycle * 2, tick);
  };
  run.later(600, tick);
  return d;
}

function resterDecor(run, S, avoid, hot) {
  const sp = S.rester, sink = sp.h - (RESTER_SEAT + 1) * 2; // he sits on the card's top edge
  const d = standOn(run, "rester", sp, 0.62, sink, avoid, (box) => { stripIn(box.el, sp, 0, 2, hot ? 460 : 760); });
  if (hot) {
    const tick = () => {
      if (d.dead || d.leaving || run.dead) return;
      if (DECOR.state === "shown") for (const box of d.boxes.values()) puff(run, box.x + sp.w / 2 - 4, box.y + 10, { parent: d.g, n: 1, spread: 8, colour: "#9ad0ff", ms: 700 });
      run.later(900, tick);
    };
    tick();
  }
  return d;
}

// ---- the troupe on the cards
// data-sf-actor of each kind (the self-test looks for the dancers)
const ACTORS = { calusar: { name: "calusar" }, bearer: { name: "flag-bearer" }, mut: { name: "mut" } };
// Several characters follow one path along the card tops, each a little
// later than the one before (so a leap passes down the line like a wave),
// their steps in time with each other. Card-tied like cardPass: a scroll,
// resize or dialog (run.halt) ends it at once with a hop-out; without two
// usable cards they stroll along the bottom edge of the screen instead.
async function troupe(run, S, ctx, plan, side) {
  const vw = innerWidth, vh = innerHeight, rib = ribbons(ctx), snow = ctx.family === "snow", night = ctx.phase === "night", fog = ctx.family === "fog", wet = windOf(ctx) === 0;
  const SPR = { calusar: S[rib === "stream" ? "calusarWind" : rib === "wet" ? "calusarWet" : "calusar"], bearer: S[rib === "stream" ? "bearerWind" : rib === "wet" ? "bearerWet" : "bearer"], mut: S.mut };
  const epoch = performance.now();
  const members = plan.members.map((kind, i) => {
    const sp = SPR[kind], el = run.actor(sp, ACTORS[kind].name);
    // hidden until its animation shows it (on the card tops the drop-in's
    // fill sets the opacity from the start), so a hop-out never starts from
    // 1 even if commitStyles fails; the bottom-edge stroll clears it
    el.style.opacity = "0";
    if (snow && kind === "calusar") run.wear(el, S.calusarSnow, null, null, "snow");
    if (snow && kind === "mut") run.wear(el, S.mutSnow, null, null, "snow");
    if (kind === "bearer" && lanterns(ctx)) { run.wear(el, S.lantern, 26 - S.lantern.w / 2, 24, "lantern"); run.glow(el, 90, 26, 32); }
    if (night) run.glow(el, 64, sp.w / 2, sp.h - 24);
    return { kind, sp, el, i, delay: i * plan.gap, strips: el.querySelectorAll("img.st"), loops: [], seg: null, cycle: kind === "mut" ? plan.cycle * 0.8 : plan.cycle, phase: kind === "mut" ? plan.cycle * 0.4 : 0 };
  });
  const pose = (m, p, dir) => {
    m.loops.forEach((a) => a.cancel());
    m.loops = [];
    if (dir) m.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const map = POSES[m.kind], f = map[p] != null ? map[p] : map.walk, w = m.sp.w;
    m.pose = p;
    m.strips.forEach((img) => {
      if (Array.isArray(f)) {
        const a = run.fx(img, [{ transform: `translateX(${-f[0] * w}px)` }, { transform: `translateX(${-(f[0] + f[1]) * w}px)` }], { duration: m.cycle, easing: `steps(${f[1]})`, iterations: Infinity });
        a.currentTime = (performance.now() - epoch + m.phase) % m.cycle; // everyone in step
        m.loops.push(a);
      } else img.style.transform = `translateX(${-f * w}px)`;
    });
  };
  const at = (m, x, y) => `translate(${Math.round(x - m.sp.w / 2)}px,${Math.round(y - m.sp.h + 2)}px)`;
  let live = true;
  const later = (ms, fn) => run.later(Math.max(0, ms), () => { if (live && !run.halted && !run.dead) fn(); });
  const legs0 = route(DECOR.forPass(run.owner), 24, vw, vh, side);
  const legs = legs0 && legs0.slice(0, Math.max(2, plan.legs));
  const clock = document.createElement("div");
  run.stage.appendChild(clock);
  const anims = [];
  let total;
  try {
    if (legs) {
      run.halted = false;
      run.tied = true;
      const o = { side, vw, speed: plan.speed, leaps: plan.leaps, lift: plan.lift, stretch: plan.stretch, mop: plan.mop };
      const main = buildPath(legs, o), clumsy = buildPath(legs, { ...o, clumsy: true });
      total = 0;
      for (const m of members) {
        m.el.dataset.sfTied = "";
        const path = m.kind === "mut" ? clumsy : main;
        m.path = path;
        total = Math.max(total, m.delay + path.T);
        const kf = path.pts.map((p) => ({ transform: at(m, p.x, p.y), offset: Math.min(1, p.t / path.T), easing: p.easing }));
        m.el.style.transform = kf[0].transform;
        m.anim = run.fx(m.el, kf, { duration: path.T, delay: m.delay, fill: "both" });
        anims.push(m.anim);
        if (fog) run.fx(m.el.sq, [{ opacity: 0.1 }, { opacity: 0.1, offset: 0.45 }, { opacity: 1 }], { duration: m.delay + 5200, fill: "both" });
        pose(m, "jump", side);
        for (const s of path.segs) later(m.delay + s.t0, () => { m.seg = s; pose(m, s.pose === "walk" ? plan.walk : s.pose, s.dir); });
        for (const l of path.lands) later(m.delay + l.t, () => land(m, l));
      }
      // stick taps, all together (each where he is), while walking
      if (plan.taps) for (let tt = 2000; tt < total - 600; tt += 2300) {
        later(tt, () => { for (const m of members) if (m.kind === "calusar") briefly(m, tt - m.delay, "tap", 280, true); });
        later(tt + 380, () => { for (const m of members) if (m.kind === "mut") briefly(m, tt + 380 - m.delay, "leap", 260); }); // late, and a hop
      }
      // storm: now and then everyone ducks together (nothing of our own
      // flashes: the card's sky draws the storm)
      for (let k = 0; k < plan.ducks; k++) {
        const tt = 2500 + Math.random() * Math.max(1000, total - 5000);
        later(tt, () => { for (const m of members) if (m.kind !== "bearer") briefly(m, tt - m.delay, "duck", 650); });
      }
      bells(members, () => live);
    } else {
      // fallback: a stroll along the bottom edge, fixed to the screen
      const ms = Math.min(16000, ((vw + 80) / plan.speed) * 1000);
      total = ms + (members.length - 1) * plan.gap;
      for (const m of members) {
        m.el.dataset.sfFixed = "";
        m.el.style.opacity = "";
        const bottom = (t) => { const u = side > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * m.sp.w}px),calc(100vh - ${m.sp.h}px))` }; };
        m.el.style.transform = bottom(0).transform;
        anims.push(run.fx(m.el, [bottom(0), bottom(1)], { duration: ms, delay: m.delay, fill: "both" }));
        pose(m, plan.walk, side);
      }
    }
    const ok = await run.move(clock, [{ opacity: 0 }, { opacity: 0 }], total);
    live = false;
    if (!ok && run.halted && !run.dead) {
      // hop out, everyone at once (those still to come stay hidden)
      for (const m of members) {
        const a = m.anim;
        if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
        pose(m, "jump", 0);
        run.fx(m.el, hopOut(m.el), { duration: 300, easing: "ease-out", fill: "forwards" });
      }
      await run.sleep(320);
    }
    const segs = members[0] && members[0].path && members[0].path.segs;
    return segs && segs.length ? segs[segs.length - 1].dir : side;
  } finally {
    live = false;
    run.tied = false;
    for (const m of members) { m.loops.forEach((a) => a.cancel()); m.el.remove(); }
    anims.forEach((a) => a.cancel());
    clock.remove();
  }

  // a short pose while walking (tap, duck, the Mut's hop), then back to the step
  function briefly(m, local, p, ms, star) {
    const s = segAt(m.path.segs, local);
    const dur = s ? Math.min(ms, s.t1 - local - 60) : 0; // shortened near the end of the walk
    if (!s || s.pose !== "walk" || dur < 220) return;
    pose(m, p, s.dir);
    if (star) {
      const r = m.el.getBoundingClientRect(), sx = s.dir < 0 ? r.left + m.sp.w - 31 : r.left + 31;
      rise(run, run.stage, S.star, sx, r.bottom - 4, { dx: 0, dy: -10, ms: 520 });
      if (wet) puff(run, sx, r.bottom - 2, { n: 4, spread: 14, colour: "#a8d4ff" });
    }
    later(dur, () => { if (m.seg === s) pose(m, plan.walk, s.dir); });
  }
  function land(m, l) {
    run.fx(m.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.14,.82)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (wet) puff(run, l.x, l.y, { n: 8, spread: 30, colour: "#a8d4ff" });
    else if (l.c && l.c.cap) puff(run, l.x, l.y);
    if (m.seg && m.seg.pose === "mop") puff(run, l.x, l.y - m.sp.h + 10, { n: 3, spread: 10, colour: "#9ad0ff", ms: 700 });
  }
  // the bells: sparkles at the ankles of those stepping (in fog, brighter
  // and before the dancers themselves show); sweat when mopping
  async function bells(list, on) {
    while (on() && !run.dead) {
      for (const m of list) {
        if (!m.el.isConnected || !m.seg) continue;
        const r = m.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
        if (m.seg.pose === "walk" || m.seg.pose === "leap") puff(run, r.left + r.width / 2 + (Math.random() - 0.5) * 12, r.bottom - 6, { n: fog ? 2 : 1, spread: 8, colour: "#ffe27a", ms: fog ? 600 : 380 });
        else if (m.seg.pose === "mop") puff(run, r.left + r.width / 2 - 6, r.top + 14, { n: 2, spread: 8, colour: "#9ad0ff", ms: 700 });
      }
      if (!(await run.sleep(300))) return;
    }
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.ru || (run.ru = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1, wide = innerWidth >= 700;
  const taken = () => new Set([st.flag, st.fiddler, st.rester].filter((d) => d && !d.dead).flatMap((d) => [...d.data.cards]));
  if (!st.leaves) st.leaves = leavesDecor(run, S, leafPlan(ctx));
  if (flagPlanted(ctx) && !st.flag && !st.flagGone) st.flag = flagDecor(run, S, () => { const s = taken(); if (st.flag) for (const c of st.flag.data.cards) s.delete(c); return s; });
  const plan = troupePlan(ctx, step, wide);
  if (ctx.part === "day" && !st.fiddler) st.fiddler = fiddlerDecor(run, S, () => { const s = taken(); for (const c of st.fiddler ? st.fiddler.data.cards : []) s.delete(c); return s; }, plan.cycle);
  if (ctx.part === "after" && ctx.dayIndex >= 1 && !st.rester) st.rester = resterDecor(run, S, () => { const s = taken(); for (const c of st.rester ? st.rester.data.cards : []) s.delete(c); return s; }, ctx.band === "hot");
  if (plan.takesFlag && st.flag && !st.flag.dead) {
    // the bearer pulls up the pole and leaves last with it
    if (!(await run.settle(1500))) return;
    await DECOR.retire(st.flag);
    st.flagGone = true;
  }
  if (await run.settle(1500)) await troupe(run, S, ctx, plan, side);
  await run.sleep(ctx.part === "day" ? 1200 + Math.random() * 800 : 1800);
}

defineSeason({
  id: "rusalii",
  name: "Rusalii",
  date: DATE.orthodoxEaster(49, 2), // Pentecost Sunday and Monday (both public holidays in Romania)
  // 1 June (Children's Day, one main day) falls on Pentecost Monday in some
  // years, e.g. 2026: by the overlap rule the holiday with more main days
  // yields, so 1 Iunie takes that Monday and Rusalii keeps its Sunday.
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true, // June snow is rare, but the self-test runs in snow
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the Călușari", select: '[data-sf-actor="calusar"]' },
    decor: { name: "the green branches", id: "leaves", min: 1 },
  },
  internals: {
    RU_PAL, HEADS, BODY, LEGS, CAL, BEAR, MUT, PLANTED, FLAG_FRAMES, FIDDLER, RESTER, RESTER_SEAT, LEAVES, POSES, ART, sprites, snowOn,
    windOf, ribbons, SWAY, lanterns, leafPlan, flagPlanted, troupePlan, buildPath, segAt, keepCards, FLAG_TOP_H,
  },
});
} // end of season rusalii

// ==== season sanziene (src/seasons/sanziene.js) ====
{ // a block: names declared in this season stay local to it
// sanziene: Sânziene (Drăgaica), 22–26 Jun (lead-up 22–23: yellow sânziene flowers spring up on the cards, a girl in an ia gathers them, on the 23rd she sits on a card weaving a wreath; 24 Jun: by day she tosses flower wreaths onto the card "roofs" (most stay, now and then one slides off and she tries again), at dusk and night the Sânziene fairies dance in a ring from card to card among fireflies, the flowers glow and on a clear night the heavens open with shooting stars; afterglow 25–26: the wreaths that stayed dry on the roofs, fewer fireflies, a bundle of healing herbs drying on a card corner)
//
// The Romanian folk midsummer. The Sânziene are gentle fairies who dance at
// night around 24 June and bless the crops; sânziene are also the yellow
// wildflowers (lady's bedstraw) that bloom then. Girls weave wreaths of them
// and throw them onto the roof of the house: a wreath that stays is a good
// sign. It is also the day of the Romanian blouse (ia) and a night of
// fireflies and healing herbs; it is said the heavens open that night. The
// church feast on the same day is not depicted: this is the folk midsummer.
//
// The cards are roofs. Everything on them goes through DECOR (flowers,
// wreaths, the girl standing or sitting, the herbs, lights peeking in a
// storm), cardPass (the girl walking) or a small local troupe (the fairies:
// several actors at once, card-tied, hop-out on scroll). Fireflies and
// shooting stars are fixed to the screen.
//
// Weather: clear night → more fireflies and shooting stars; rain → the girl
// shelters the wreath (umbrella, shawl), the fireflies hide under the cards'
// bottom edges and glow there; wind (condition windy) → wreaths roll along
// the roof and slide off more often, the flowers sway; fog → the fairies'
// glow spreads into wide halos; heat → she fans herself and the flowers
// droop in the afternoon (they revive at dusk); storm → no dance, only a few
// lights peek from behind the cards. Night → the girl carries a soft glow.

// ---- art
const SZ_PAL = { ...PAL, y: "#f5c833", j: "#ffe680", q: "#e3c97a", m: "#8a9a4a", x: "#b39466" };
// y / j: the sânziene yellows; q: straw; m: olive (drying leaves); x: dry brown
const FAIRY_PAL = { ...SZ_PAL, p: "#fbfaf4", i: "#cfd6f2", c: "#f3d27a", t: "#fbe0cc", o: "#6d6496" };
// p: the white dress; i: its lavender shade; c: golden hair; t: pale skin; o: a soft violet outline

// The girl, 14 × 22: dark braid, an ia (white blouse, red-black altiță on the
// shoulders, red-black bands on chest and sleeves), a red brâu, a dark red
// fota with black stripes, the white hem of the ia, opinci. Faces right.
const GIRL_TOP = [
  "....aaaaaa....", "...aaaaaaaa...", "..aaaaassss...", "..aaaasssks...", "..aaaassssss..", "..aaaasssrs...", "..aa...sss....",
  "..a.nnnrnnnn..", "..arkrnnnrkr..", "..annnnnnnnn..", "...rnnnknnnr..", "...nnnrkrnnn..", "...s.rrrrr.s..",
  ".....dkdkd....", ".....dkdkd....", "....ddkdkdd...", "....ddkdkdd...", "....rrrrrrr...", "....nnnnnnn...",
];
// The flower crown she wears from the day on (and a red ribbon at the back).
const CROWN = { 0: "...yeyjyey....", 2: ".raaaaassss..." };
const GIRL_LEGS = [
  [".....s..s.....", "....s....s....", "...kk....kk..."], [".....s.s......", ".....s.s......", ".....kkkk....."],
  ["......s..s....", "......s..s....", ".....kk...kk.."], ["......ss......", "......ss......", "......kkk....."],
  ["....s....s....", "...s......s...", "..kk......kk.."], [".....s...s....", "....s.....s...", "..kk.......kk."],
];
const ARMS_UP = { 6: ".saa...sss..s.", 7: ".nanrnnrnnnrn.", 8: "..akrnnnnnrk..", 9: "..a.nnnnnnn...", 10: "....nnnknnn...", 11: "....nnrkrnn...", 12: ".....rrrrr...." };
const ARMS_OUT = { 9: "srnnnnnnnnnnrs", 10: "....nnnknnn...", 11: "....nnrkrnn...", 12: ".....rrrrr...." };
// Walk 0–3, jump (arms up), slip (arms out): what cardPass expects.
function girl(crown) {
  const top = crown ? fr(GIRL_TOP, CROWN) : GIRL_TOP;
  return GIRL_LEGS.map((legs, f) => [...(f === 4 ? fr(top, ARMS_UP) : f === 5 ? fr(top, ARMS_OUT) : top), ...legs]);
}
// Standing on a roof, tossing (always with the crown): stand, arms up
// (release / cheer), hands clasped (oh! / holding the wreath close in the
// rain), fanning herself (two frames).
const STAND_LEGS = [".....s..s.....", ".....s..s.....", "....kk..kk...."];
const STAND = 0, UP = 1, CLASP = 2, FAN_A = 3, FAN_B = 4;
const FAN_ARM = { 6: "..aa...sss.s..", 10: "...rnnnknnn...", 11: "...nnnrkrnn...", 12: "...s.rrrrr...." };
function stander() {
  const top = fr(GIRL_TOP, CROWN);
  return [
    top, fr(top, ARMS_UP),
    fr(top, { 10: "...nnnsssnnn..", 11: "...nnnnrnnnn..", 12: ".....rrrrr...." }),
    fr(top, { ...FAN_ARM, 3: "..aaaasssks.rl", 4: "..aaaassssssrl", 5: "..aaaasssrs.rl" }),
    fr(top, { ...FAN_ARM, 3: "..aaaasssksrl.", 4: "..aaaassssssr.", 5: "..aaaasssrs.lr" }),
  ].map((f) => [...fr(f, { 0: "...yeyjyey...." }), ...STAND_LEGS]);
}
// Where the wreath she holds goes (px, top-left of the wreath sprite, on her unmirrored box).
const HOLD_AT = { [STAND]: [17, 18], [CLASP]: [3, 15], [FAN_A]: [-8, 20], [FAN_B]: [-8, 20] };
const STAND_UMBRELLA = [-3, -14]; // the shared umbrella's top-left: its shaft ends in her clasped hands
// Sitting on a roof's edge, 16 × 16 (rows 13–15 hang over the front):
// weaving (two frames), holding the finished wreath up, under a shawl in
// the rain (the wreath tucked in), fanning (two frames).
const SIT = [
  ".....aaaaaa.....", "....aaaaaaaa....", "...aaaaassss....", "...aaaasssks....", "...aaaassssss...", "...aaaasssrs....", "...aa...sss.....",
  "...a.nnnrnnnn...", "...arkrnnnrkr...", "...annnnnnnnnn..", "....rnnnknnnrs..", ".....rrrrrr.yey.", "....ddddddddjey.",
  "..........dd....", "..........ss....", ".........kkk....",
];
const WEAVE_A = 0, WEAVE_B = 1, SHOW = 2, SHAWL = 3, SFAN_A = 4, SFAN_B = 5;
const SFAN = { 4: "...aaaassssss.s.", 5: "...aaaasssrs..s.", 6: "...aa...sss...s.", 7: "...a.nnnrnnnnn..", 9: "...annnnnnnnn...", 10: "....rnnnknnnr..." };
const SITTING = [
  SIT,
  fr(SIT, { 9: "...annnnnnnnns.y", 10: "....rnnnknnnr...", 11: ".....rrrrrr.eyj.", 12: "....ddddddddyje." }),
  fr(SIT, {
    0: ".....aaaaaa.yjy.", 1: "....aaaaaaaay.e.", 2: "...aaaaasssseyj.", 3: "...aaaasssks.s..", 4: "...aaaassssss.s.", 5: "...aaaasssrs..s.",
    6: "...aa...sss..s..", 7: "...a.nnnrnnnns..", 8: "...arkrnnnrkr...", 9: "...annnnnnnnn...", 10: "....rnnnknnn....", 11: ".....rrrrrr.....", 12: "....dddddddd....",
  }),
  fr(SIT, {
    0: ".....dddddd.....", 1: "....dkdddddd....", 2: "...dddddssss....", 3: "...ddddsssks....", 4: "...ddddssssss...", 5: "...ddddsssrs....", 6: "...dddd.sss.....",
    7: "...dddddddddd...", 8: "...ddrdddrdddd..", 9: "...dddddddddddd.", 10: "....ddkdkdkddsd.", 11: ".....rrrrrrrddd.", 12: "....dddddddddkd.",
  }),
  fr(SIT, { ...SFAN, 2: "...aaaaassss.rl.", 3: "...aaaasssks.lr." }),
  fr(SIT, { ...SFAN, 2: "...aaaaassss..rl", 3: "...aaaasssks.rl." }),
];
// A Sânziană, 12 × 17: a white flowing dress, golden hair down her back, a
// crown of white flowers, bare feet barely touching. Four dance frames
// (arms out / up, the hem swirling).
const FAIRY = [
  "....nynyn...", "...cccccc...", "..cccctttt..", "..ccccttkt..", "..cccctttt..", "..ccc.ttt...", ".ccc..tt....", ".cc.ppppp...",
  ".ctpppppppt.", "...ppippp...", "...pppipp...", "..ppipppip..", "..pppippppp.", ".pppipppippp", "pppppipppipp", ".ipp.ipp.ip.", "....t..t....",
];
const F_UP = { 6: "tccc..tt..t.", 7: "pcc.ppppp.p.", 8: ".c.ppppppp.." };
const F_SWIRL = { 13: "pppipppipppp", 14: "ppppipppippp", 15: "..ipp.ipp.ip" };
const FAIRIES = [FAIRY, fr(FAIRY, F_UP), fr(FAIRY, F_SWIRL), fr(fr(FAIRY, F_UP), F_SWIRL)];
// A wreath of sânziene, 11 × 6, with a red ribbon; fresh, drying, dry.
const WREATH = ["...yjyey...", ".ey.....ye.", "y.........j", "j.........y", ".ye.....ej.", "...eyryj..."];
const FRESH = 0, DRYING = 1, DRY = 2, WREATH_W = (WREATH[0].length + 2) * 2; // px, painted
const recolour = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
const WREATHS = [WREATH, recolour(WREATH, { y: "q", e: "m" }), recolour(WREATH, { y: "x", j: "q", e: "x", r: "l" })];
// A tuft of sânziene (lady's bedstraw), 7 × 9: sprouting, in bloom, drooping in the heat.
const SPROUT = 0, BLOOM = 1, DROOP = 2;
const TUFTS = [
  [".......", ".......", ".......", ".......", ".......", "...y...", ".e.e.e.", "..eee..", "...e..."],
  ["..jyj..", ".yjyjy.", "jy.e.yj", ".y.e.y.", "..eee..", "...e...", ".e.e.e.", "..eee..", "...e..."],
  [".......", ".......", ".....j.", "...eyjy", "..e.jyj", "..e..y.", ".e.e...", "..eee..", "...e..."],
];
const POSY = [".yjy.", "yjyjy", ".yey.", "..e..", "..e.."];
const FAN = ["rlr", "lrl", ".a."];
// Healing herbs drying upside down from a little peg on the roof's corner, 9 × 16.
const HERBS = [
  ".b.......", ".bbbbbbb.", ".b....r..", ".b....r..", ".b...rrr.", ".b...eme.", ".b..ememe", ".b..meme.",
  ".b.emmeem", ".b.mememe", ".b.yemuey", ".b.uyjyuy", ".b..yuyj.", ".b...y...", ".b.......", "bbb......",
];
// A shooting star (no outline), 14 × 3.
const STAR = ["..........jn..", "..jjjjjnnnnnnn", "..........jn.."];

const ART = {
  girl: { frames: girl(false), pal: SZ_PAL }, girlCrown: { frames: girl(true), pal: SZ_PAL },
  stand: { frames: stander(), pal: SZ_PAL }, sitting: { frames: SITTING, pal: SZ_PAL },
  fairy: { frames: FAIRIES, pal: FAIRY_PAL },
  wreath: { frames: WREATHS, pal: SZ_PAL }, tuft: { frames: TUFTS, pal: SZ_PAL },
  posy: { frames: [POSY], pal: SZ_PAL }, fan: { frames: [FAN], pal: SZ_PAL }, herbs: { frames: [HERBS], pal: SZ_PAL },
  star: { frames: [STAR], ring: false, pal: SZ_PAL },
};
const sprites = lazyArt(ART);
const GIRL_UMBRELLA = [7, -10], POSY_AT = [20, 16], FAN_AT = [24, 2];

// ---- the story, as a plan per beat (pure; the unit tests check it)
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";
const dark = (ctx) => ctx.phase === "dusk" || ctx.phase === "night";
// Fireflies over the screen for this beat (0: none; in rain they shelter under the cards instead).
function fireflies(ctx) {
  const f = ctx.family;
  if (!dark(ctx) || f === "rain" || f === "storm" || f === "snow") return 0;
  let n;
  if (ctx.part === "day") n = { clear: 14, partly: 10, cloudy: 8, fog: 6 }[f] || 8;
  else if (ctx.part === "lead") n = ctx.daysToDay <= 1 ? 3 : 0; // the eve: the first few
  else n = ctx.daysFromDay <= 1 ? 5 : 3; // fewer each night after
  return ctx.phase === "dusk" ? Math.ceil(n / 2) : n;
}
// scene: gather | weave (lead), toss | dance | hide (day), omen | herbs (after)
function plan(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", hot = ctx.band === "hot";
  const base = { ff: fireflies(ctx), shelter: dark(ctx) && ctx.family === "rain", fan: hot && !wet, cover: wet, windy: windy(ctx) };
  if (ctx.part === "lead") {
    return ctx.daysToDay >= 2
      ? { ...base, scene: "gather", flowers: { cards: 3, per: 3, young: true } }
      : { ...base, scene: "weave", flowers: { cards: 5, per: 5, young: false } };
  }
  if (ctx.part === "after") {
    return ctx.daysFromDay <= 1
      ? { ...base, scene: "omen", flowers: { cards: 3, per: 3, young: false }, wreaths: 3, wreathFrame: DRYING }
      : { ...base, scene: "herbs", flowers: { cards: 2, per: 2, young: false }, wreaths: 2, wreathFrame: DRY, herbs: true };
  }
  const flowers = { cards: 5, per: 5, young: false };
  if (!dark(ctx)) return { ...base, scene: "toss", flowers, wreaths: ctx.phase === "afternoon" ? 2 : 0, wreathFrame: FRESH };
  if (ctx.family === "storm") return { ...base, scene: "hide", flowers, wreaths: 4, wreathFrame: FRESH };
  return {
    ...base, scene: "dance", flowers, wreaths: 4, wreathFrame: FRESH, fairies: ctx.family === "rain" ? 2 : 3,
    halo: ctx.family === "fog", stars: ctx.family === "clear" && ctx.phase === "night" ? 2 : 0,
  };
}
// The flowers' frame for this context: drooping on a hot afternoon, else blooming (or sprouting).
const tuftFrame = (ctx, young) => (young ? SPROUT : ctx && ctx.band === "hot" && ctx.phase === "afternoon" ? DROOP : BLOOM);
// The flowers glow faintly on the night of the day itself.
const tuftsGlow = (ctx) => !!ctx && ctx.part === "day" && dark(ctx);
// Chance that a tossed wreath slides off the roof (the first of a window and a retry always stay).
const slideChance = (p) => (p.windy ? 0.5 : 0.22);
// How the walking girl looks: the crown from the day on, an umbrella in the
// wet, a fan in the heat when dry, a soft glow at night or in fog.
function girlLook(look, ctx) {
  return { key: ctx.part === "lead" ? "girl" : "girlCrown", umbrella: look.acc === "umbrella", fan: ctx.band === "hot" && look.acc !== "umbrella", glow: look.glow };
}
// A dancer's place in the ring at angle th (seen from the side: the ones
// behind sit a little higher, smaller and dimmer), light hops, facing the
// way she moves (the ring turns with growing th).
function ringAt(i, n, cx, y, R, th) {
  const a = th + (2 * Math.PI * i) / n, s = Math.sin(a);
  return { x: cx + R * Math.cos(a), y: y - 3 - 4 * (1 - s) / 2 - 5 * Math.abs(Math.sin(2 * a)), scale: 0.84 + 0.16 * (s + 1) / 2, opacity: 0.78 + 0.22 * (s + 1) / 2, d: -s >= 0 ? 1 : -1 };
}

// ---- small helpers (local; see "Promote" in the report)
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => a.top - b.top || a.left - b.left);
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// Roofs for a scene: the upper cards, not the weather card itself nor a card
// right under it (its text stays readable: a scene stands up to `tall` px
// over a card). Falls back to every upper card but its own.
function roofs(run, minW = 90, tall = 56) {
  const own = ownCard(run), o = own && own.getBoundingClientRect ? own.getBoundingClientRect() : null;
  const all = upperCards(DECOR.forPass(run.owner), minW).filter((c) => c.el !== own);
  const ok = all.filter((c) => !(o && c.top >= o.top && c.top - o.bottom < tall && c.l < o.right && c.r > o.left));
  return ok.length >= 2 ? ok : all;
}
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const side = (run) => (run.szSide = -(run.szSide || -1));
// Where an actor stands now (feet), from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42 };
}
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
const sparkle = (run, x, y, parent) => { for (const colour of ["#ffe680", "#f5c833", "#ffffff"]) puff(run, x, y, { parent, n: 3, spread: 22, colour, ms: 560 }); };
const hop = (run, el, px = 12) => run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(-${px}px)`, offset: 0.45 }, { transform: "translateY(0)" }], { duration: 440, easing: "ease-out" });
// Nested images in decoration boxes get none of DECOR's ".db>img" rule: crisp pixels and no max-width here.
const PIX = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated;";
// A frame of a sprite strip as HTML (a window onto the strip).
const frameHtml = (sp, frame, x, y, extra = "") => `<div style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%;${extra}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIX}transform:translateX(${-frame * sp.w}px)"></div>`;
// A soft glow (pale gold for the flowers, moonlight white for the fairies).
const GLOWS = { gold: "radial-gradient(circle,rgba(255,236,130,.8) 0%,rgba(255,220,90,.32) 42%,rgba(255,220,90,0) 70%)",
  moon: "radial-gradient(circle,rgba(255,255,245,.7) 0%,rgba(215,225,255,.28) 42%,rgba(210,220,255,0) 70%)",
  halo: "radial-gradient(circle,rgba(255,255,245,.42) 0%,rgba(225,232,255,.2) 50%,rgba(220,228,255,0) 72%)" };
const glowHtml = (size, x, y, kind) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px;background:${GLOWS[kind]}"></div>`;
// A deterministic number 0…1 for a card (stable across redraws).
const cardRnd = (c, k = 1) => { const v = Math.sin(Math.round(c.left) * 12.9898 + Math.round(c.width) * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };

// ---- decorations
// The sânziene along the card tops: per card a few tufts at fractions along
// the top. Picked ones are gone until the next sequence (they bloom again).
function flowersFor(run, p) {
  if (run.szFlowers && !run.szFlowers.dead) return run.szFlowers;
  // on the gathering day along the top-most roofs (where her walk goes), else spread over the upper ones
  const cards = p.scene === "gather" ? roofs(run, 90, 0).slice(0, p.flowers.cards) : shuffle(roofs(run, 90, 30).slice(0, 10)).slice(0, p.flowers.cards);
  if (cards.length < 2) return null;
  const spots = [];
  cards.forEach((c, ci) => { for (let k = 0; k < p.flowers.per; k++) spots.push({ el: c.el, frac: (k + 0.5 + (Math.random() - 0.5) * 0.5) / p.flowers.per, young: p.flowers.young && (k + ci) % 2 === 0 }); });
  const S = sprites(), sp = S.tuft;
  return (run.szFlowers = run.decorate({
    id: "sanziene", zone: "top", h: sp.h + 10, inset: 6, sink: 3, data: { spots },
    pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const ctx = box.ctx, glow = tuftsGlow(ctx), sway = ctx && windy(ctx);
      let html = "";
      box.data.spots.forEach((s, i) => {
        if (s.el !== box.card.el) return;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        if (s.picked) return;
        if (glow && !s.young) html += glowHtml(30, left + sp.w / 2, box.h - sp.h + 8, "gold");
        html += frameHtml(sp, tuftFrame(ctx, s.young), left, box.h - sp.h, "").replace("<div ", `<div data-k="${i}" `);
      });
      box.el.innerHTML = html;
      if (sway) box.el.querySelectorAll("[data-k]").forEach((el, i) => run.fx(el, [{ transform: "rotate(-7deg)" }, { transform: "rotate(5deg)" }], { duration: 900 + (i % 3) * 140, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }));
    },
    grow: (box) => box.el.querySelectorAll("[data-k]").forEach((el, i) => run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 700, delay: box.i * 120 + i * 90, easing: "ease-out", fill: "backwards" })),
  }));
}
// The picked flowers bloom again (a new sequence of the lead-up).
function regrow(run, d) {
  const back = d.data.spots.filter((s) => s.picked);
  if (!back.length) return;
  back.forEach((s) => { s.picked = false; });
  DECOR.redraw(d);
  for (const box of d.boxes.values()) box.el.querySelectorAll("[data-k]").forEach((el) => {
    if (back.includes(d.data.spots[+el.dataset.k])) run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 800, easing: "ease-out", fill: "backwards" });
  });
}

// The wreaths on the roofs: spots { el (card), frac, frame }.
function wreathsFor(run) {
  if (run.szWreaths && !run.szWreaths.dead) return run.szWreaths;
  const sp = sprites().wreath;
  return (run.szWreaths = run.decorate({
    id: "wreaths", zone: "top", h: sp.h, inset: 4, sink: 3, data: { spots: [] },
    pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      let html = "";
      box.data.spots.forEach((s, i) => {
        if (s.el !== box.card.el) return;
        const left = Math.min(box.w - sp.w, Math.max(0, s.frac * box.w - sp.w / 2));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        html += frameHtml(sp, s.frame, left, 0).replace("<div ", `<div data-k="${i}" `);
      });
      box.el.innerHTML = html;
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  }));
}
// Wreaths already on the roofs when the window starts (from earlier in the day, or drying after).
function placeWreaths(run, p) {
  const W = wreathsFor(run);
  if (W.data.spots.length || !p.wreaths) return W;
  // the day after, on the top-most roofs (where her walk goes, so she finds them); else anywhere up there
  const cards = p.scene === "omen" ? roofs(run, 80, 0).slice(0, p.wreaths) : shuffle(roofs(run, 80, 24).slice(0, 8)).slice(0, p.wreaths);
  W.data.spots.push(...cards.map((c) => ({ el: c.el, frac: 0.2 + Math.random() * 0.6, frame: p.wreathFrame })));
  DECOR.redraw(W);
  return W;
}
const wreathAt = (W, i) => { for (const box of W.boxes.values()) { const el = box.el.querySelector(`[data-k="${i}"]`); if (el) return el; } return null; };

// ---- fireflies: fixed to the screen, for the whole window (each one drifts and blinks)
const FIREFLY = { name: "firefly" }; // data-sf-actor (the self-test looks for it)
function fireflyEl(run, i) {
  const el = document.createElement("div");
  el.className = "a";
  el.dataset.sfActor = FIREFLY.name;
  el.dataset.sfFixed = "";
  el.style.cssText = "width:5px;height:5px";
  el.innerHTML = '<div style="position:absolute;inset:0;border-radius:50%;background:#f1ff9a;box-shadow:0 0 6px 3px rgba(215,255,110,.65)"></div>';
  run.stage.appendChild(el);
  const pts = Array.from({ length: 5 }, () => ({ u: 4 + Math.random() * 92, v: 28 + Math.random() * 66 }));
  run.fx(el, pts.map((q) => ({ transform: `translate(${q.u.toFixed(1)}vw,${q.v.toFixed(1)}vh)` })), { duration: 11000 + Math.random() * 7000, iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -i * 900 });
  run.fx(el.firstChild, [{ opacity: 0.1 }, { opacity: 1, offset: 0.25 }, { opacity: 0.35, offset: 0.55 }, { opacity: 0.95, offset: 0.75 }, { opacity: 0.1 }], { duration: 1800 + Math.random() * 1800, iterations: Infinity, delay: -Math.random() * 2000 });
  return el;
}
function ensureFireflies(run, n) {
  const have = (run.szFlies = (run.szFlies || []).filter((e) => e.isConnected));
  for (let i = have.length; i < n; i++) have.push(fireflyEl(run, i));
}
// In the rain: fireflies tucked under the cards' bottom edges, glowing there (card-tied).
function shelterFor(run) {
  if (run.szShelter && !run.szShelter.dead) return run.szShelter;
  const cards = upperCards(DECOR.forPass(run.owner), 80).slice(0, 5).map((c) => c.el);
  return (run.szShelter = run.decorate({
    id: "fireflies-shelter", zone: "bottom", h: 12, inset: 10, sink: 0, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      const n = 2 + Math.floor(cardRnd(box.card) * 3);
      let html = "";
      for (let k = 0; k < n; k++) {
        const x = Math.round((0.12 + 0.76 * cardRnd(box.card, k + 2)) * box.w), y = 3 + Math.round(cardRnd(box.card, k + 9) * 5);
        html += `<div data-f style="position:absolute;left:${x}px;top:${y}px;width:4px;height:4px;border-radius:50%;background:#f1ff9a;box-shadow:0 0 6px 3px rgba(215,255,110,.65)"></div>`;
      }
      box.el.innerHTML = html;
      box.el.querySelectorAll("[data-f]").forEach((el, k) => run.fx(el, [{ opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }], { duration: 1600 + k * 450, iterations: Infinity, delay: -k * 500 }));
    },
  }));
}
// In a storm: a few lights peek over the cards' top edges from behind and duck again.
function peekFor(run) {
  if (run.szPeek && !run.szPeek.dead) return run.szPeek;
  const cards = shuffle(roofs(run, 80, 30).slice(0, 8)).slice(0, 4).map((c) => c.el);
  return (run.szPeek = run.decorate({
    id: "peeking-lights", zone: "top", h: 22, inset: 14, sink: 0, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      box.el.style.overflow = "hidden";
      const x = Math.round((0.15 + 0.7 * cardRnd(box.card, 5)) * (box.w - 22));
      box.el.innerHTML = `<div data-p style="position:absolute;left:${x}px;top:0;width:22px;height:22px;transform:translateY(24px)">${glowHtml(22, 11, 11, "moon")}<div style="position:absolute;left:9px;top:9px;width:4px;height:4px;border-radius:50%;background:#fffef0"></div></div>`;
      run.fx(box.el.firstChild, [{ transform: "translateY(24px)" }, { transform: "translateY(24px)", offset: 0.3 }, { transform: "translateY(6px)", offset: 0.45 }, { transform: "translateY(6px)", offset: 0.7 }, { transform: "translateY(24px)", offset: 0.85 }, { transform: "translateY(24px)" }],
        { duration: 5200 + box.i * 700, iterations: Infinity, delay: -box.i * 1900, easing: "ease-in-out" });
    },
  }));
}

// ---- the girl walking the roofs (cardPass), with a tick that follows her
function girlPass(run, ctx, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), gl = girlLook(look, ctx);
  const dress = (el) => {
    LOOKS.dress(run, el, look, { umbrella: GIRL_UMBRELLA, glow: 70 });
    if (gl.fan) {
      const fan = run.wear(el, S.fan, FAN_AT[0], FAN_AT[1], "fan");
      fan.style.transformOrigin = "50% 100%";
      run.fx(fan, [{ transform: "rotate(-18deg)" }, { transform: "rotate(14deg)" }], { duration: 260, direction: "alternate", iterations: Infinity });
    }
  };
  const p = cardPass(run, { sprite: S[gl.key], name: "girl", side: side(run), look, dress, ...o.pass });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="girl"]')].pop();
  if (el && o.tick) follow(run, el, (pos) => o.tick(pos, el));
  return p;
}

// Lead-up, 22 Jun: the flowers spring up; she walks the roofs and picks a posy.
async function gather(run, ctx, p) {
  const F = flowersFor(run, p);
  if (F) regrow(run, F);
  let posy = false;
  await girlPass(run, ctx, {
    tick: (pos, el) => {
      if (!F || F.dead) return;
      const s = F.data.spots.find((k) => !k.picked && !k.young && k.top != null && Math.abs(pos.y - k.top) < 8 && Math.abs(pos.x - k.cx) < 9);
      if (!s) return;
      s.picked = true;
      const i = F.data.spots.indexOf(s);
      for (const box of F.boxes.values()) { const t = box.el.querySelector(`[data-k="${i}"]`); if (t) t.style.opacity = "0"; }
      puff(run, s.cx, s.top - 10, { parent: F.g, n: 5, spread: 16, colour: "#f5c833", ms: 520 });
      if (!posy) { posy = true; run.wear(el, sprites().posy, POSY_AT[0], POSY_AT[1], "posy"); }
    },
  });
  await run.sleep(1500);
}

// Lead-up, 23 Jun: she sits on a roof's edge weaving; each finished wreath is set beside her.
function weaverOn(run, c) {
  const S = sprites(), sp = S.sitting;
  return run.decorate({
    id: "weaver", zone: "centre-top", at: 0.3, w: sp.w, h: sp.h, inset: 10, sink: 8, data: { el: c.el, mode: "weave", fan: false },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw(box) {
      const m = box.data.mode, f = m === "show" ? SHOW : m === "shawl" ? SHAWL : WEAVE_A;
      box.el.innerHTML = (box.ctx && LOOKS.of(box.ctx).glow ? glowHtml(70, sp.w / 2, sp.h / 2, "gold") : "") + frameHtml(sp, f, 0, 0);
      box.data.x = box.x;
      box.data.y = box.y;
      if (m !== "weave") return;
      const seq = box.data.fan ? [WEAVE_A, WEAVE_B, WEAVE_A, WEAVE_B, SFAN_A, SFAN_B, SFAN_A, SFAN_B] : [WEAVE_A, WEAVE_B, WEAVE_A, WEAVE_A, WEAVE_B, WEAVE_B];
      run.fx(box.el.querySelector("img"), [...seq, seq[0]].map((n, i, a) => ({ transform: `translateX(${-n * sp.w}px)`, easing: "steps(1,end)", offset: i / (a.length - 1) })), { duration: seq.length * 420, iterations: Infinity });
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 600, easing: "ease-out" }),
  });
}
async function weave(run, ctx, p) {
  const F = flowersFor(run, p);
  if (F) regrow(run, F);
  if (!run.szWeaver || run.szWeaver.dead) {
    const c = roofs(run, 150, 40)[0];
    run.szWeaver = c ? weaverOn(run, c) : null;
  }
  const d = run.szWeaver;
  if (!d || d.dead || !d.boxes.size) return gather(run, ctx, p); // no roof to sit on: she walks instead
  d.data.fan = p.fan;
  d.data.mode = p.cover ? "shawl" : "weave";
  DECOR.redraw(d);
  const W = wreathsFor(run);
  for (let k = 0; k < 2; k++) {
    if (!(await run.sleep(6500))) return;
    if (p.cover || d.dead) continue; // in the rain the wreath stays under her shawl
    d.data.mode = "show";
    DECOR.redraw(d);
    const box = [...d.boxes.values()][0];
    if (box) sparkle(run, box.x + 28, box.y + 2, d.g);
    run.szWoven = run.szWoven || 0;
    if (box && run.szWoven < 3) {
      const c = box.card, inset = 4, frac = Math.min(0.92, (box.x + box.w + 10 + run.szWoven * 30 - c.left - inset) / Math.max(1, c.width - 2 * inset));
      W.data.spots.push({ el: c.el, frac, frame: FRESH });
      run.szWoven++;
      DECOR.redraw(W);
    }
    if (!(await run.sleep(1800))) return;
    if (d.dead) return;
    d.data.mode = "weave";
    DECOR.redraw(d);
  }
}

// ---- the day by day: she stands on a roof and tosses wreaths onto the others
function standOn(run, c, at, p) {
  const S = sprites(), sp = S.stand;
  return run.decorate({
    id: "girl", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 16, sink: 2, data: { el: c.el, frame: p.cover ? CLASP : STAND, dir: 1, hold: true, umbrella: p.cover },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw(box) {
      const b = box.data, hold = b.hold && HOLD_AT[b.frame];
      let html = frameHtml(sp, b.frame, 0, 0);
      if (hold) html += frameHtml(S.wreath, FRESH, hold[0], hold[1]);
      if (b.umbrella) { const u = sharedArt().umbrella; html += `<img alt="" src="${u.url}" width="${u.w}" height="${u.h}" style="${PIX}left:${STAND_UMBRELLA[0]}px;top:${STAND_UMBRELLA[1]}px">`; }
      if (box.ctx && LOOKS.of(box.ctx).glow) html = glowHtml(72, sp.w / 2, sp.h / 2, "gold") + html;
      box.el.innerHTML = `<div style="position:absolute;inset:0;transform:scaleX(${b.dir});transform-origin:50% 100%">${html}</div>`;
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-36px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.3,1.4,.6,1)" }),
  });
}
const setGirl = (d, o) => { Object.assign(d.data, o); DECOR.redraw(d); return [...d.boxes.values()][0] || null; };
// A roof to aim at: another card, not too far, with room between the wreaths already there.
function pickTarget(cards, from, own, W) {
  const sp = { w: WREATH_W }, taken = (W && W.data.spots) || [];
  const ok = cards.filter((c) => c.el !== own && c.r - c.l >= 70 && c.top < innerHeight * 0.88 && Math.abs((c.l + c.r) / 2 - from.x) < Math.max(360, innerWidth * 0.55)
    && taken.filter((s) => s.el === c.el).length < 2)
    .sort((a, b) => Math.hypot((a.l + a.r) / 2 - from.x, a.top - from.y) - Math.hypot((b.l + b.r) / 2 - from.x, b.top - from.y));
  for (const c of ok.slice(0, 4).sort(() => Math.random() - 0.5)) {
    for (let tries = 0; tries < 6; tries++) {
      const X = c.l + 16 + sp.w / 2 + Math.random() * Math.max(1, c.r - c.l - 32 - sp.w);
      if (!taken.some((s) => s.el === c.el && s.cx != null && Math.abs(s.cx - X) < 34)) return { c, X };
    }
  }
  return null;
}
// The wreath flies in an arc (spinning) from her hands onto the target roof.
// → "stay" (it is now a decoration spot), "slid" (rolled off the edge), or false.
async function flyWreath(run, from, t, o) {
  const sp = sprites().wreath, { w, h } = sp, el = run.actor(sp, "wreath");
  el.dataset.sfTied = "";
  const y1 = t.c.top + 3, g = { el, card: t.c.el, x: t.X, top: t.c.top };
  run.gifts.add(g);
  const at = (x, y, r = 0) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h)}px) rotate(${Math.round(r)}deg)` });
  const lift = Math.max(50, from.y - y1 + 70), spin = 720 * (t.X >= from.x ? 1 : -1);
  const kf = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return at(from.x + (t.X - from.x) * u, from.y + (y1 - from.y) * u - lift * 4 * u * (1 - u), spin * u); });
  const live = () => run.gifts.has(g) && !run.dead;
  const go = (k, ms, easing = "linear") => run.fx(el, k, { duration: ms, easing, fill: "forwards" }).finished.then(() => live(), () => false);
  try {
    if (!(await go(kf, 900 + Math.min(500, Math.hypot(t.X - from.x, y1 - from.y)), "cubic-bezier(.3,.1,.7,.9)"))) return false;
    run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.2,.75)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260, easing: "ease-out" });
    let x = t.X;
    const roll = (x1, ms) => { const a = at(x, y1), b = at(x1, y1, ((x1 - x) / (Math.PI * w * 0.8)) * 360); x = x1; return go([a, b], ms, "ease-out"); };
    if (o.slide) {
      const d = o.windDir || (x - t.c.l < t.c.r - x ? -1 : 1), edge = d > 0 ? t.c.r + w / 2 : t.c.l - w / 2;
      if (!(await run.sleep(250)) || !live() || !(await roll(edge, Math.min(1600, 300 + Math.abs(edge - x) * 6)))) return false;
      await go([at(x, y1, 0), at(x + d * 22, y1 + 70, d * 160)].map((k, i) => ({ ...k, opacity: 1 - i })), 600, "ease-in");
      return "slid";
    }
    if (o.windDir) { // in the wind it rolls on a little before it settles
      const x1 = Math.min(t.c.r - w / 2 - 4, Math.max(t.c.l + w / 2 + 4, x + o.windDir * (18 + Math.random() * 24)));
      if (!(await roll(x1, 700))) return false;
    }
    const W = wreathsFor(run), inset = 4;
    if (W.dead) return false;
    W.data.spots.push({ el: t.c.el, frac: (x - t.c.left - inset) / Math.max(1, t.c.width - 2 * inset), frame: FRESH });
    DECOR.redraw(W);
    return "stay";
  } finally {
    run.gifts.delete(g);
    el.remove();
  }
}
async function toss(run, ctx, p) {
  flowersFor(run, p);
  const W = placeWreaths(run, p);
  const cards = roofs(run, 110, 56);
  const c = cards.length >= 2 ? cards[Math.floor(Math.random() * Math.min(4, cards.length))] : null;
  if (!c) { await girlPass(run, ctx); return; } // no roofs: she strolls along the bottom of the screen
  if (run.szGirl && !run.szGirl.dead) await DECOR.retire(run.szGirl);
  const G = (run.szGirl = standOn(run, c, 0.25 + Math.random() * 0.5, p));
  if (G.dead) return;
  const windDir = p.windy ? (run.szWind = run.szWind || (Math.random() < 0.5 ? -1 : 1)) : 0;
  if (p.cover) { // the rain: she keeps her wreath close under the umbrella and waits
    for (let k = 0; k < 4; k++) {
      if (!(await run.sleep(3200))) return;
      const box = [...G.boxes.values()][0];
      if (box) hop(run, box.el, 3);
    }
    return;
  }
  let retry = false;
  for (let k = 0; k < 4; k++) {
    if (!(await run.settle(3000)) || G.dead) return;
    let box = [...G.boxes.values()][0];
    if (!box) { if (!(await run.sleep(1200))) return; continue; }
    const from0 = { x: box.x + box.w / 2, y: box.y + 10 };
    const t = pickTarget(roofs(run, 70, 24), from0, c.el, W);
    if (!t) { box = setGirl(G, { frame: UP, hold: false }); if (box) hop(run, box.el); if (!(await run.sleep(2500))) return; continue; }
    const dir = t.X >= from0.x ? 1 : -1;
    box = setGirl(G, { frame: STAND, hold: true, dir });
    if (!(await run.sleep(700)) || G.dead) return;
    if (box) run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.06,.9)" }, { transform: "scale(1,1)" }], { duration: 360, easing: "ease-in-out" });
    if (!(await run.sleep(300)) || G.dead || !run.calm()) continue;
    box = setGirl(G, { frame: UP, hold: false });
    if (!box) continue;
    const from = { x: box.x + box.w / 2 + dir * 6, y: box.y + 8 };
    const stay = retry || !W.data.spots.length || Math.random() >= slideChance(p);
    const r = await flyWreath(run, from, t, { slide: !stay, windDir });
    if (r === false) { if (run.dead) return; continue; }
    retry = r === "slid";
    box = setGirl(G, { frame: r === "stay" ? UP : CLASP, hold: false });
    if (box) { if (r === "stay") { hop(run, box.el); sparkle(run, t.X, t.c.top - 10, W.g); } else run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.94)" }, { transform: "scale(1,1)" }], { duration: 420 }); }
    if (!(await run.sleep(900))) return;
    if (p.fan) for (let f = 0; f < 6; f++) { setGirl(G, { frame: f % 2 ? FAN_B : FAN_A, hold: true }); if (!(await run.sleep(260))) return; }
    setGirl(G, { frame: STAND, hold: true });
    if (!(await run.sleep(500))) return;
  }
}

// ---- the night of the day: the Sânziene dance in a ring from roof to roof
// A small local troupe (several actors on the cards at once), with
// cardPass's rules: card-tied (data-sf-tied); a scroll, resize or dialog
// (run.halt) ends it at once with a hop-out of everyone. (Like Ignat's and
// Boboteaza's cast(): PROMOTE together.)
function troupe(run) {
  const live = new Set(), C = { halted: false, done: false, list: [], hops: null };
  C.add = (sp, name, halo) => {
    const el = run.actor(sp, name);
    el.dataset.sfTied = "";
    el.style.opacity = "0";
    el.insertAdjacentHTML("afterbegin", glowHtml(halo ? 130 : 64, sp.w / 2, sp.h / 2, halo ? "halo" : "moon"));
    el.loop = run.loop(el.querySelector("img.st"), sp.w, 3200, 4);
    C.list.push(el);
    return el;
  };
  C.move = (el, kf, ms, easing = "linear", delay = 0) => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), delay, easing, fill: "both" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.list.filter((el) => el.isConnected).map((el) => {
      return run.fx(el, hopOut(el), { duration: 300, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
const place = (sp, x, y, scale = 1, extra = "") => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px) scale(${scale.toFixed(3)})${extra}`;
// One turn (or more) of the ring on a roof: every dancer's keyframes, and her facing.
function ringDance(run, C, fs, st, th0, revs, ms) {
  const sp = sprites().fairy, n = fs.length, K = Math.round(24 * revs);
  return Promise.all(fs.map((el, i) => {
    const pts = Array.from({ length: K + 1 }, (_, k) => ringAt(i, n, st.cx, st.y, st.R, th0 + (2 * Math.PI * revs * k) / K));
    run.fx(el.fl, pts.map((q, k) => ({ transform: `scaleX(${q.d})`, easing: "steps(1,end)", offset: k / K })), { duration: ms, fill: "forwards" });
    return C.move(el, pts.map((q) => ({ transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity })), ms);
  }));
}
// Float, light as air, from where each dancer is to her place in the next ring.
function floatTo(C, fs, from, to, th) {
  const sp = sprites().fairy, n = fs.length;
  return Promise.all(fs.map((el, i) => {
    const a = ringAt(i, n, from.cx, from.y, from.R, th), b = ringAt(i, n, to.cx, to.y, to.R, th), lift = 46 + Math.abs(b.y - a.y) * 0.3;
    el.fl.style.transform = b.x < a.x ? "scaleX(-1)" : "";
    const kf = Array.from({ length: 9 }, (_, k) => { const u = k / 8, s = a.scale + (b.scale - a.scale) * u; return { transform: place(sp, a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u - lift * 4 * u * (1 - u), s), opacity: 1 }; });
    return C.move(el, kf, 1500, "ease-in-out", i * 170);
  }));
}
async function dance(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  for (let i = 0; i < p.stars; i++) run.later(5000 + i * 6500 + Math.random() * 1500, () => shootingStar(run));
  if (!(await run.settle(1500))) return;
  const S = sprites(), sp = S.fairy, legs = route(roofs(run, 80, 50), 46, innerWidth, innerHeight, side(run));
  if (!legs) return fairiesFly(run, p); // no roofs: they float across the screen
  const stops = legs.slice(0, Math.random() < 0.5 ? 2 : 3).map((g) => ({ cx: (g.x0 + g.x1) / 2, y: g.c.top - (g.c.cap ? 2 : 0), R: Math.max(16, Math.min(40, (g.c.r - g.c.l) / 2 - 20)) }));
  const C = troupe(run);
  run.halted = false;
  run.tied = true;
  C.watch();
  try {
    const fs = Array.from({ length: p.fairies }, () => C.add(sp, "fairy", p.halo));
    let th = Math.random() * Math.PI * 2;
    // they come down softly onto the first roof
    const ok = await Promise.all(fs.map((el, i) => {
      const q = ringAt(i, fs.length, stops[0].cx, stops[0].y, stops[0].R, th);
      return C.move(el, [{ transform: place(sp, q.x, q.y - 90, q.scale), opacity: 0 }, { transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity }], 1400, "ease-out", i * 260);
    }));
    if (ok.includes(false)) return;
    for (let s = 0; s < stops.length; s++) {
      const revs = s === 0 ? 1.25 : 1, ms = 5200 * revs;
      if ((await ringDance(run, C, fs, stops[s], th, revs, ms)).includes(false)) return;
      th += 2 * Math.PI * revs;
      if (s + 1 < stops.length && (await floatTo(C, fs, stops[s], stops[s + 1], th)).includes(false)) return;
    }
    // and rise into the night
    const last = stops[stops.length - 1];
    await Promise.all(fs.map((el, i) => {
      const q = ringAt(i, fs.length, last.cx, last.y, last.R, th);
      return C.move(el, [{ transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity }, { transform: place(sp, q.x + (i - 1) * 16, q.y - 130, q.scale), opacity: 0 }], 1800, "ease-in", i * 200);
    }));
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const el of C.list) { el.loop.cancel(); el.remove(); }
    run.tied = false;
  }
  await run.sleep(1200);
}
// Without roofs: the fairies drift across the screen in a gentle wave (fixed to the screen).
async function fairiesFly(run, p) {
  const S = sprites(), d = side(run), n = p.fairies;
  for (let i = 0; i < n; i++) {
    const f = flyby(run, { sprite: S.fairy, name: "fairy", dir: d, ms: 9000, frames: 4, frameMs: 800, slope: () => 0, glow: { size: p.halo ? 120 : 60, x: S.fairy.w / 2 },
      path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 46 + i * 7 + 6 * Math.sin(t * Math.PI * 4 + i) }) });
    if (i === n - 1) await f;
    else if (!(await run.sleep(900))) return;
  }
}
// The heavens open: a shooting star across the top of the screen.
function shootingStar(run) {
  const d = Math.random() < 0.5 ? 1 : -1, y0 = 5 + Math.random() * 8;
  return flyby(run, { sprite: sprites().star, name: "shooting-star", dir: d, ms: 1300, trail: { colour: "#fff6c8", rear: 4 },
    path: (t) => ({ u: d > 0 ? 0.12 + 0.6 * t : 0.88 - 0.6 * t, yv: y0 + 16 * t }) });
}
// A stormy night: no dance; a few lights peek from behind the cards.
async function hide(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  peekFor(run);
  await run.sleep(14000);
}

// ---- the afterglow: the wreaths that stayed, drying; the herbs
async function omen(run, ctx, p) {
  flowersFor(run, p);
  const W = placeWreaths(run, p);
  const seen = new Set();
  await girlPass(run, ctx, {
    tick: (pos, el) => { // a wreath still on the roof: a good sign, a little hop for joy
      const s = W.data.spots.find((k) => k.top != null && !seen.has(k) && Math.abs(pos.y - k.top) < 8 && Math.abs(pos.x - k.cx) < 16);
      if (!s) return;
      seen.add(s);
      hop(run, el.fr);
      sparkle(run, s.cx, s.top - 12, W.g);
    },
  });
  await run.sleep(1500);
}
function herbsFor(run) {
  if (run.szHerbs && !run.szHerbs.dead) return run.szHerbs;
  const c = roofs(run, 120, 40)[1] || roofs(run, 120, 40)[0], sp = sprites().herbs;
  if (!c) return null;
  return (run.szHerbs = run.decorate({
    id: "herbs", zone: "top-right", w: sp.w, h: sp.h, inset: 8, sink: 2, data: { el: c.el },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0, "transform-origin:30% 10%"); },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 700, easing: "ease-out" }),
  }));
}
async function herbs(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  const H = herbsFor(run);
  let swayed = 0;
  await girlPass(run, ctx, {
    pass: { speed: 50, cycle: 600 },
    tick: (pos) => {
      const box = H && !H.dead && [...H.boxes.values()][0];
      if (!box || performance.now() < swayed || Math.abs(pos.y - box.card.top) > 8 || Math.abs(pos.x - (box.x + box.w / 2)) > 26) return;
      swayed = performance.now() + 2000;
      const b = box.el.firstChild;
      if (b) run.fx(b, [0, 8, -6, 3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1200, easing: "ease-in-out" });
      puff(run, box.x + box.w / 2 + 4, box.y + box.h - 8, { parent: H.g, n: 4, spread: 14, colour: "#8a9a4a", ms: 600 });
    },
  });
  await run.sleep(1500);
}

// ---- one sequence
const SCENES = { gather, weave, toss, dance, hide, omen, herbs };
async function sanziene(run, ctx) {
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  ensureFireflies(run, p.ff);
  if (p.shelter) shelterFor(run);
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "sanziene",
  name: "Sânziene",
  date: DATE.fixed(6, 24),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  play: sanziene,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    flyby: { name: "a firefly", select: '[data-sf-actor="firefly"]' },
    decor: { name: "the sânziene flowers", id: "sanziene", min: 2 },
  },
  internals: {
    ART, SZ_PAL, FAIRY_PAL, GIRL_TOP, SITTING, FAIRIES, WREATHS, TUFTS, HERBS, STAR, POSY, FAN, girl, stander, plan, fireflies, tuftFrame, tuftsGlow, slideChance, girlLook, ringAt, upperCards, pickTarget,
    FRESH, DRYING, DRY, SPROUT, BLOOM, DROOP, STAND, UP, CLASP, FAN_A, FAN_B, WEAVE_A, WEAVE_B, SHOW, SHAWL, sprites,
  },
});
} // end of season sanziene

// ==== season sf-andrei (src/seasons/sf-andrei.js) ====
{ // a block: names declared in this season stay local to it
// sf-andrei: Sfântul Andrei, 28 Nov – 2 Dec (lead-up 28–29: a girl hangs garlic on the cards, a wolf about at dusk; 30 Nov: by night wolves run the cards and friendly ghosts shy away from the garlic, by day she sows wheat in a dish; afterglow: the wheat sprouts, a last ghost peeks and leaves)
//
// Romanian folklore of St Andrew's (the night of 29–30 November, "the night
// of the wolves and the spirits"): garlic at doors and windows keeps the
// spirits (strigoi) away, wolves gather and are said to speak, and on the day
// wheat is sown in a dish to read the coming year's luck. The saint himself
// is not shown. Spooky-cute, never frightening: round friendly wolves, sheet
// ghosts with pink cheeks that shut their eyes at the garlic.
//
// The story (ctx.part, ctx.dayIndex, ctx.phase; the weather through ctx):
//   lead 0 (28 Nov)  the girl hangs garlic (three bulbs) on up to 3 cards she
//                    walks on; from dusk a wolf: howling on a card under a
//                    clear night sky, else a dark shape trotting along the
//                    bottom edge of the screen
//   lead 1 (29 Nov)  yesterday's two braids are up; she hangs longer ones (up
//                    to 6 in all); the wolf; at night a first ghost tries the
//                    garlic and swerves around it
//   day (30 Nov)     dusk and night: the grey and the pale wolf run the card
//                    tops, 2–3 ghosts drift across, keeping a circle around
//                    every braid (eyes shut as they pass); a howl under a
//                    clear sky. Dawn to afternoon: she sows wheat in a dish on
//                    a card, then walks the cards; at dawn a sleepy ghost
//                    heads home
//   after 0 / 1      the dish shows short sprouts / tall wheat; a last ghost
//                    peeks over a card edge (shy of the garlic still up on
//                    the first day; waving goodbye on the second) and leaves.
//                    1 Dec is National Day, so usually only 2 Dec plays here
// Weather: fog → more, fainter ghosts; rain → the ghosts shelter under card
// bottoms, the girl has an umbrella; snow → snow caps with wolf tracks, snow
// on her scarf; freezing → breath puffs from the wolves and the girl (and the
// toolkit's slip on ice); night or fog → her lantern glow.

// ---- art: one string per pixel row ("." = clear); extra colours on top of PAL.
const AND_PAL = {
  ...PAL,
  G: "#7f8794", H: "#c3c9d2", J: "#565d69", P: "#f29aa6", // wolf grey, light grey, dark grey, pink
  W: "#f4efe1", Q: "#d8ccb0", V: "#a97bb5", S: "#cfa955", // garlic bulb, its shade, violet streak, straw
  T: "#c0683f", U: "#7e3b22", M: "#5b3b25", F: "#8fd16f", E: "#3c8a3a", // dish, dish rim, soil, sprout, sprout dark
  Z: "#d5dff0", X: "#e8d9bb", // ghost shade, sheepskin
};
// White wolf: the same frames, a paler coat.
const PALE_PAL = { ...AND_PAL, G: "#bcc3cd", H: "#eef1f5", J: "#8d95a2" };
// Night silhouette: one dark ink, two warm eyes.
const SHADOW_PAL = { ...AND_PAL, G: "#2b3245", H: "#2b3245", J: "#2b3245", P: "#2b3245", n: "#2b3245", k: "#ffd46b" };

// The wolf, 20 × 14, facing right: big head and ears, fluffy tail, a pink
// cheek. Friendly: no teeth. Walk 1–4, jump (legs stretched), slip (legs out, "oh").
const WOLF_TOP = [
  "............J...J...",
  "............JJ.JJ...",
  "...........GJGGGJG..",
  "...........GGGGGGG..",
  "HH........GGGnkGGGH.",
  "HGH.......GGGGGGHHHk",
  ".GGH.JJJJGGGGGPHHHH.",
  "..GGGGGGGGGGGGGHHH..",
  "..GGGGGGGGGGGGGGG...",
  "..GGGGGGGGGGGGGGG...",
  "...HHHHGGGGHHHHGG...",
];
const WOLF_LEGS = [
  ["..GG..GG...GG...GG..", ".GG....GG.GG.....GG.", ".JJ....JJ.JJ.....JJ."], // stride
  ["...GG.GG....GG.GG...", "...GG.GG....GG.GG...", "...JJ.JJ....JJ.JJ..."], // passing
  ["...GGGG.....GGGG....", "..GG..GG...GG..GG...", "..JJ..JJ...JJ..JJ..."], // stride, the other pair
  ["...GG.GG....GG.GG...", "...GG.GG....GG.GG...", "...JJ.JJ....JJ.JJ..."],
];
const WOLF = [
  ...WOLF_LEGS.map((l) => [...WOLF_TOP, ...l]),
  [...WOLF_TOP, "..GG.........GGG....", ".GG.............GG..", "JJ...............JJ."], // jump
  [...fr(WOLF_TOP, { 4: "HH........GGkkkkGGH.", 6: ".GGH.JJJJGGGGGPHHkH." }), "..GG.........GG.....", ".GG...........GG....", "JJ.............JJ..."], // slip
];

// Sitting wolf howling at the moon, 16 × 19: [rest, howl].
const HOWL_BODY = [
  "........GGGGHH..",
  ".......GGGGGHH..",
  "......GGGGGGHHH.",
  ".....GGGGGGGHHH.",
  "....GGGGGGGGHHH.",
  "...GGGGGGGGGGHH.",
  "..GGGGGGGGGGGHH.",
  "HGGGGGGGGGGGGGH.",
  "HHGGGGGGGGGGGGG.",
  ".HHGGGGGG.GG.GG.",
  "...JJJJJJ.JJ.JJ.",
];
const HOWL = [
  ["................", "................", ".........J...J..", ".........JJ.JJ..", "........GGGGGGG.", "........GGnkGGHH", "........GGGGPHHk", ".........GGGHHH.", ...HOWL_BODY],
  ["..............k.", ".............HH.", ".........J..HHP.", ".........JJGHHH.", "........GGGGGG..", "........GkkGGG..", "........GGGGGG..", ".........GGGHH..", ...HOWL_BODY],
];
// A note of the howl rising, 6 × 7.
const NOTE = [["...nnn", "...n.n", "...n..", "...n..", ".nnn..", "nnnn..", ".nn..."]];

// The girl, 14 × 18, red headscarf (basma), embroidered blouse, sheepskin
// vest, dark skirt with a red band, opinci. Walk 1–4, jump (arms up), slip.
const GIRL_TOP = [
  ".....rrrr.....",
  "....rryyrr....",
  "...rrrrrrrr...",
  "...rssssssr...",
  "...rsksskssr..",
  "...rPssssPsr..",
  "....rssssrr...",
  "...XwwrrwwX...",
  "..XXwrwwrwXX..",
  "..XXwwrrwwXX..",
  "..sXwrwwrwXs..",
  "....rrrrrr....",
  "...kkkkkkkk...",
  "...krrrrrrk...",
  "...kkkkkkkk...",
];
const GIRL_TOP_B = fr(GIRL_TOP, { 10: "...XwrwwrwXs.." });
const GIRL_STEP = [["....ww..ww....", "...bb....bb...", "..bbb....bbb.."], ["....ww.ww.....", "....bb.bb.....", "...bbb.bbb...."]];
const GIRL = [
  [...GIRL_TOP, ...GIRL_STEP[0]],
  [...GIRL_TOP_B, ...GIRL_STEP[1]],
  [...GIRL_TOP, ...GIRL_STEP[0]],
  [...GIRL_TOP_B, ...GIRL_STEP[1]],
  [...fr(GIRL_TOP, { 7: ".s.XwrrwwX.s..", 8: ".sXXwrwwrwXXs.", 10: "...XwrwwrwX..." }), "...ww....ww...", "..bb......bb..", ".bb........bb."], // jump: arms up
  [...fr(GIRL_TOP, { 4: "...rskssksr...", 9: "ssXXwwrrwwXXss", 10: "...XwrwwrwX..." }), "..ww......ww..", ".bb........bb.", "bbb........bbb"], // slip: arms out
];
// Snow on her headscarf, on the outlined 16 × 20 grid.
const GIRL_SNOW = (() => {
  const e = ".".repeat(16), still = [e, "......nnnn......", ".....n....n.....", ...Array(17).fill(e)];
  return [still, still, still, still, still, still];
})();

// A garlic braid hung from a nail, 8 × 19: [three bulbs, five bulbs].
const BULB_L = ["..W.....", ".WWW....", "WWVWW...", "WWWWW...", ".QQQ...."];
const BULB_R = [".....W..", "....WWW.", "...WWVWW", "...WWWWW", "....QQQ."];
const BRAID_TOP = ["...aa...", "...SS...", "...SS..."];
const GARLIC = [
  [...BRAID_TOP, ...fr(BULB_L, { 4: ".QQQS..." }), ...fr(BULB_R, { 0: "...S.W.." }), ...BULB_L.slice(0, 5), "........", "........", "........", "........", "........", "........"].slice(0, 19),
  [...BRAID_TOP, ...fr(BULB_L, { 4: ".QQQS..." }), ...fr(BULB_R, { 0: "...S.W..", 4: "...SQQQ." }), ...fr(BULB_L, { 4: ".QQQS..." }), ...fr(BULB_R, { 0: "...S.W..", 4: "...SQQQ." }), ...BULB_L].slice(0, 19),
];

// A friendly ghost, 12 × 13: [float, float (hem waves), shy (eyes shut, arms up), peek/wave].
const GHOST_HEAD = [
  "....nnnn....",
  "..nnnnnnnn..",
  ".nnnnnnnnnn.",
  ".nnknnnnknn.",
  ".nnknnnnknn.",
  "nnPnnnnnnPnn",
  "nnnnnkknnnnn",
  ".nnnnnnnnnn.",
  ".nnnnnnnnnn.",
  ".ZnnnnnnnnZ.",
  ".ZZnnnnnnZZ.",
];
const GHOST = [
  [...GHOST_HEAD, ".Zn.nZZn.nZ.", ".n...nn...n."],
  [...GHOST_HEAD, "..nZn..nZn..", "..n.n..n.n.."],
  [...fr(GHOST_HEAD, { 2: "nnnnnnnnnnnn", 3: "nnkknnnnkknn", 4: ".nnnnnnnnnn.", 5: ".nPnnnnnnPn.", 6: ".nnnnkknnnn." }), ".Zn.nZZn.nZ.", ".n...nn...n."],
  [...fr(GHOST_HEAD, { 4: ".nnknnnnknnn", 5: "nnPnnnnnnPnn", 6: "nnnnnnnnnnn." }), "..nZn..nZn..", "..n.n..n.n.."],
];

// The wheat dish (strachină), 16 × 12: [bare soil, sown, short sprouts, tall wheat].
const DISH = ["MMMMMMMMMMMMMMMM", "UTTTTTTTTTTTTTTU", ".TTyTTTyTTTyTTT.", "..TTTTTTTTTTTT..", "....UUUUUUUU...."];
const EMPTY = Array(7).fill(".".repeat(16));
const WHEAT = [
  [...EMPTY, ...DISH],
  [...EMPTY, "MyMMyMMMyMMyMMyM", ...DISH.slice(1)],
  [...EMPTY.slice(0, 4), "..F..F...F..F...", ".FE.FE.F.EF.FE.F", ".E..E..E..E..E..", ...DISH],
  ["..F...F....F....", ".FE..FE.F..EF.F.", ".E.F.E..E.F.E.EF", "FE.E.EF.EFE.FE.E", "E..EFE..E.E.E..E", ".EFE.E.FE.EFE.E.", ".E.E..E.E..E..E.", ...DISH],
];

const ART = {
  wolf: { frames: WOLF, pal: AND_PAL }, wolfPale: { frames: WOLF, pal: PALE_PAL }, wolfShadow: { frames: WOLF, pal: SHADOW_PAL },
  howl: { frames: HOWL, pal: AND_PAL }, note: { frames: NOTE, pal: AND_PAL },
  girl: { frames: GIRL, pal: AND_PAL }, girlSnow: { frames: GIRL_SNOW, ring: false, pal: AND_PAL },
  garlic: { frames: GARLIC, pal: AND_PAL }, ghost: { frames: GHOST, pal: AND_PAL }, wheat: { frames: WHEAT, pal: AND_PAL },
};
const sprites = lazyArt(ART);

// ---- small helpers (local; see "Promote" in the report)
const spooky = (ctx) => ctx.phase === "dusk" || ctx.phase === "night";
const moonlit = (ctx) => ctx.phase === "night" && (ctx.family === "clear" || ctx.family === "partly");
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const rnd = (a, b) => a + Math.random() * (b - a);
const BREATH = "#eef4ff";

// Where an actor is now (its running animation included): the feet (x, y in
// viewport px) and the way it faces. Reads only the computed transform.
function posOf(el) {
  const t = el.isConnected ? getComputedStyle(el).transform : "none";
  if (!t || t === "none") return null;
  const m = new DOMMatrixReadOnly(t), w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { l: m.m41, t: m.m42, x: m.m41 + w / 2, y: m.m42 + h - 2, w, h, dir: /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1 };
}
// Call fn(pos) every `every` ms while the actor is on the stage.
async function follow(run, el, every, fn) {
  while (el.isConnected && !run.dead) {
    const p = posOf(el);
    if (p && !run.halted) fn(p);
    if (!(await run.sleep(every))) return;
  }
}
// The newest actor of that name (cardPass makes its actor synchronously).
const newest = (run, name) => { const all = run.stage.querySelectorAll(`[data-sf-actor="${name}"]`); return all[all.length - 1] || null; };
// Cards, top rows first; ok(c) filters.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);

// ---- garlic braids on the top-right corners of cards: a nail just above the
// edge, the braid hanging down the card's face. data.cards: the card elements
// that carry one (kept by element, so they follow re-measuring).
function garlicOn(run, ctx) {
  const sp = sprites().garlic, cards = DECOR.forPass(run.owner);
  const long = ctx.part !== "lead" || ctx.dayIndex > 0;
  // Already up: yesterday's braids on the second lead-up day; on the day
  // every other card; in the afterglow the first two (the next day: taken down).
  const ok = (c) => c.width >= 90;
  const pre = ctx.part === "lead" ? (ctx.dayIndex > 0 ? byTop(cards, ok).slice(0, 2) : [])
    : ctx.part === "day" ? byTop(cards, ok).filter((c, i) => i % 3 !== 1).slice(0, 6) // about every other card, both columns on a phone
    : ctx.dayIndex === 0 ? byTop(cards, ok).slice(0, 2) : [];
  const d = run.decorate({
    id: "garlic", zone: "top-right", w: sp.w, h: sp.h, inset: 14, sink: sp.h - 8,
    data: { cards: pre.map((c) => c.el), fresh: new Set(), long, max: ctx.part === "lead" ? (ctx.dayIndex > 0 ? 6 : 3) : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      box.el.style.overflow = "hidden";
      box.el.style.transformOrigin = "50% 7px";
      box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${box.data.long ? -sp.w : 0}px)">`;
      if (box.data.fresh.delete(box.card.el)) {
        run.fx(box.el, [-28, 16, -9, 5, -2, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1300, easing: "ease-out" });
        puff(run, box.x + box.w / 2, box.y + 7, { parent: box.el.parentNode, n: 5, spread: 16, colour: "#cfa955" });
      }
    },
  });
  return d;
}
// Hang one more braid on card c (an entry of DECOR.cards).
function hang(d, c) {
  if (d.dead || d.data.cards.includes(c.el) || d.data.cards.length >= d.data.max) return false;
  d.data.cards.push(c.el);
  d.data.fresh.add(c.el);
  DECOR.redraw(d);
  return true;
}
// The braids now: their centres in viewport px (the ghosts keep away from them).
const braids = (run) => (run.sfa.garlic && !run.sfa.garlic.dead ? [...run.sfa.garlic.boxes.values()].map((b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 })) : []);

// ---- the girl on the card tops (umbrella in rain, snow on her scarf, a
// lantern glow at night or in fog, her breath when freezing). With `garlic`,
// she hangs a braid on each card she walks on, up to the day's number.
async function girlPass(run, ctx, look, side, garlic) {
  const S = sprites();
  const pass = cardPass(run, {
    sprite: S.girl, name: "girl", side, look, speed: 62,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -12], strips: { snow: S.girlSnow }, glow: 96 }),
  });
  const el = newest(run, "girl");
  let breath = 0;
  if (el) follow(run, el, 160, (p) => {
    if (ctx.band === "freezing" && (breath = (breath + 1) % 6) === 0) puff(run, p.l + p.w / 2 + p.dir * 7, p.t + 14, { n: 3, spread: 8, colour: BREATH, ms: 650 });
    if (!garlic || garlic.dead) return;
    const c = DECOR.cards.find((k) => Math.abs(p.y - (k.top - (k.cap ? 2 : 0))) <= 3 && p.x >= k.l + 10 && p.x <= k.r - 10 && k.width >= 90);
    if (c) hang(garlic, c);
  });
  return pass;
}

// ---- a wolf on the card tops (the grey one or the pale one); footprints in
// snow caps come with cardPass; breath puffs from the snout when freezing.
async function wolfPass(run, ctx, look, side, pale) {
  const S = sprites();
  const pass = cardPass(run, { sprite: pale ? S.wolfPale : S.wolf, name: "wolf", side, look, speed: 92, cycle: 380 });
  const el = newest(run, "wolf");
  if (el) el.dataset.coat = pale ? "pale" : "grey";
  let n = 0;
  if (el && ctx.band === "freezing") follow(run, el, 150, (p) => {
    if ((n = (n + 1) % 5) === 0) puff(run, p.dir > 0 ? p.l + p.w - 2 : p.l + 2, p.t + 12, { n: 3, spread: 9, colour: BREATH, ms: 600 });
  });
  return pass;
}

// ---- a wolf's dark silhouette trotting along the bottom of the screen
// (fixed to the screen), two warm eyes.
async function shadowTrot(run, dir) {
  const sp = sprites().wolfShadow, { w, h } = sp, el = run.actor(sp, "wolf-shadow");
  el.dataset.sfFixed = "";
  if (dir < 0) el.fl.style.transform = "scaleX(-1)";
  const cyc = run.loop(el.querySelector("img.st"), w, 380, 4);
  const at = (t) => { const u = dir > 0 ? t : 1 - t; return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(100vh - ${h - 2}px))` }; };
  const ok = await run.move(el, Array.from({ length: 5 }, (_, i) => at(i / 4)), Math.min(9000, ((innerWidth + 2 * w) / 120) * 1000));
  cyc.cancel();
  el.remove();
  return ok;
}

// ---- a friendly ghost drifting across the screen (fixed to the screen).
// It keeps a circle of R px around every garlic braid (going over or under
// it), shutting its eyes as it passes. o: { dir, yv (vh), alpha, ms, to:
// { x, y } (stop there instead of leaving; the ghost stays and is returned) }.
const SHY_R = 66;
const GHOST_HALO = "drop-shadow(0 0 3px rgba(140,180,255,.85))";
const GHOST_ACTOR = { name: "ghost" }; // data-sf-actor of the drifting ghosts (the self-test looks for it)
// top: the highest the ghost's centre may go (under the weather strip, the
// keep-clear zone): braids it could not pass over are passed under.
function ghostPath(from, to, garlic, ampl, phase, N = 64, top = -Infinity) {
  const base = (t) => from.y + (to.y - from.y) * t + ampl * Math.sin(phase + t * Math.PI * 3) * (to.stop ? 1 - t : 1);
  // Each braid is passed on one side, over or under, as the ghost's own course
  // would take it there (so it never cuts through a braid between samples).
  const at = (g) => base(Math.max(0, Math.min(1, (g.x - from.x) / (to.x - from.x || 1e-6))));
  const side = garlic.map((g) => (at(g) > g.y ? 1 : -1));
  // Two braids too close to slip between (one above the other): go round both
  // on the side nearer the course.
  for (let changed = true, n = 0; changed && n < 8; n++) {
    changed = false;
    garlic.forEach((a, i) => garlic.forEach((b, j) => {
      if (a.y >= b.y || side[i] !== 1 || side[j] !== -1 || Math.abs(a.x - b.x) >= 2 * SHY_R || b.y - a.y >= 2 * SHY_R) return;
      const y = (at(a) + at(b)) / 2, s = y - a.y < b.y - y ? -1 : 1; // a is the upper braid
      side[i] = side[j] = s;
      changed = true;
    }));
  }
  garlic.forEach((g, j) => { if (g.y - SHY_R < top) side[j] = 1; });
  const pts = [], shy = [];
  let near = false;
  for (let i = 0; i <= N; i++) {
    const t = i / N, X = from.x + (to.x - from.x) * t;
    let Y = base(t), hit = false;
    for (let pass = 0; pass < 2; pass++) garlic.forEach((g, j) => {
      const dx = X - g.x, dy = Y - g.y;
      if (Math.abs(dx) >= SHY_R) return;
      const lim = Math.sqrt(SHY_R * SHY_R - dx * dx);
      if (dy * side[j] < lim) { Y = g.y + side[j] * lim; hit = true; }
    });
    if (hit && !near) shy.push(t);
    near = hit;
    pts.push({ t, x: X, y: Math.max(top, Y) });
  }
  return { pts, shy };
}
async function drift(run, o) {
  const sp = sprites().ghost, { w, h } = sp, vw = innerWidth, vh = innerHeight, d = o.dir || 1;
  const el = run.actor(sp, GHOST_ACTOR.name), img = el.querySelector("img.st");
  el.dataset.sfFixed = "";
  el.style.opacity = String(o.alpha || 0.92);
  el.style.filter = GHOST_HALO; // reads on white cards and on a dark sky alike
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  const from = { x: d > 0 ? -w : vw + w, y: (o.yv * vh) / 100 };
  const to = o.to ? { ...o.to, stop: true } : { x: d > 0 ? vw + w : -w, y: from.y + rnd(-0.08, 0.08) * vh };
  const top = keepClear(run.owner).y + h / 2 + 4; // fixed to the screen, but under the weather strip
  const { pts, shy } = ghostPath(from, to, braids(run), o.ampl != null ? o.ampl : 16, rnd(0, 6), 64, top);
  let cyc = run.loop(img, w, 900, 2);
  const ms = o.ms || rnd(6500, 9000);
  for (const t of shy) run.later(Math.max(0, t * ms - 250), () => {
    if (!el.isConnected) return;
    cyc.cancel();
    img.style.transform = `translateX(${-2 * w}px)`;
    run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.88,1.12)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
    run.later(900, () => { if (el.isConnected) { img.style.transform = ""; cyc = run.loop(img, w, 900, 2); } });
  });
  const ok = await run.move(el, pts.map((p) => ({ transform: `translate(${Math.round(p.x - w / 2)}px,${Math.round(p.y - h / 2)}px)` })), ms, o.to ? "ease-out" : "linear");
  cyc.cancel();
  if (o.to && ok) return el;
  el.remove();
  return null;
}

// Where a ghost can hang under a card's bottom edge without sitting on the
// card below: { c, x } (x = the ghost's centre), preferring free space; else
// any card bottom in view. used: card elements already taken.
function shelterSpot(cards, used, w, h, vh, rand = Math.random) {
  const ok = byTop(cards, (k) => k.width >= 110 && !used.has(k.el) && k.top + k.height < vh - h - 12 && k.top + k.height > 140);
  const free = (c, x) => !cards.some((k) => k !== c && k.l < x + w / 2 + 4 && k.r > x - w / 2 - 4 && k.top < c.top + c.height + h + 6 && k.top + k.height > c.top + c.height);
  const spots = [];
  for (const c of ok) for (const f of [0.2, 0.35, 0.5, 0.65, 0.8]) { const x = c.left + c.width * f; if (free(c, x)) spots.push({ c, x }); }
  if (spots.length) return spots[Math.floor(rand() * Math.min(spots.length, 8))];
  return ok.length ? { c: ok[0], x: ok[0].left + ok[0].width * (0.25 + 0.5 * rand()) } : null;
}

// In rain a ghost takes shelter under a card's bottom edge (a decoration on
// that card: it fades with scrolling like the card's other things), peeks out
// for a while, then slips away.
async function shelter(run, dir, alpha) {
  const sp = sprites().ghost, vh = innerHeight;
  const cards = DECOR.forPass(run.owner), used = run.sfa.sheltered || (run.sfa.sheltered = new Set());
  const g = run.sfa.garlic, skip = new Set([...used, ...(g && !g.dead ? g.data.cards : [])]); // not under the garlic
  const spot = shelterSpot(cards, skip, sp.w, sp.h, vh);
  if (!spot) return drift(run, { dir, yv: rnd(25, 60), alpha });
  const { c, x } = spot, y = c.top + c.height + sp.h / 2 - 2;
  used.add(c.el);
  const el = await drift(run, { dir, yv: rnd(20, 50), alpha, to: { x, y }, ms: rnd(3800, 5200), ampl: 10 });
  if (!el) return null;
  el.remove();
  if (run.dead || !run.calm() || DECOR.state !== "shown") return null; // the cards moved while it flew
  const inset = 3, dx = x - (c.left + inset) - sp.w / 2;
  const d = run.decorate({
    id: "shelter", zone: "bottom", h: sp.h, inset, sink: 2, data: { card: c.el, dx },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      // the strip's last frame (peeking) only: shifted left, clipped to that frame
      const f = sp.n - 1;
      box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="left:${Math.round(box.data.dx - f * sp.w)}px;clip-path:inset(0 0 0 ${f * sp.w}px);opacity:${alpha};filter:${GHOST_HALO}">`;
      run.fx(box.el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(2px)" }, { transform: "translateY(0)" }], { duration: 1500, iterations: Infinity, easing: "ease-in-out" });
    },
    leave: (g) => run.fx(g, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(10px)" }], { duration: 700, fill: "forwards" }).finished,
  });
  if (!(await run.sleep(rnd(5000, 7000)))) return null;
  await DECOR.retire(d);
  return null;
}

// A handful of ghosts: fewer and clearer normally, more and fainter in fog;
// in rain they shelter under the cards.
function ghosts(run, ctx) {
  const fog = ctx.family === "fog", n = fog ? 4 + Math.floor(rnd(0, 2)) : wet(ctx) ? 2 : 2 + Math.floor(rnd(0, 2));
  const out = [];
  let dir = Math.random() < 0.5 ? 1 : -1;
  for (let i = 0; i < n; i++, dir = -dir) {
    const alpha = fog ? rnd(0.4, 0.6) : 0.92, yv = 18 + ((i * 47) % 55) + rnd(-4, 4), go = dir;
    out.push(run.sleep(i * rnd(1000, 1700)).then((ok) => ok && (wet(ctx) ? shelter(run, go, alpha) : drift(run, { dir: go, yv, alpha }))));
  }
  return Promise.all(out);
}

// ---- a wolf sits on a card and howls at the moon (a decoration: it hops in,
// howls two or three times with little rings of sound rising, hops off).
async function howl(run) {
  const S = sprites(), sp = S.howl, cards = DECOR.forPass(run.owner);
  const c = byTop(cards, (k) => k.width >= 100 && k.top < innerHeight * 0.7)[Math.floor(rnd(0, 3))];
  if (!c) return run.sleep(2000);
  const d = run.decorate({
    id: "howl", zone: "centre-top", at: rnd(0.3, 0.7), w: sp.w, h: sp.h, inset: 8, sink: 2, data: { card: c.el, frame: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) { box.el.style.overflow = "hidden"; box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.frame * sp.w}px)">`; },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-36px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "ease-out" }),
    leave: (g) => run.fx(g, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-24px)", opacity: 0 }], { duration: 400, fill: "forwards" }).finished,
  });
  const set = (f) => { d.data.frame = f; for (const b of d.boxes.values()) if (b.el.firstChild) b.el.firstChild.style.transform = `translateX(${-f * sp.w}px)`; };
  const ring = () => {
    for (const b of d.boxes.values()) {
      const n = document.createElement("div"), x = b.x + b.w - 6, y = b.y - 2;
      n.className = "db";
      n.style.cssText = `left:${x}px;top:${y}px;width:${S.note.w}px;height:${S.note.h}px`;
      n.innerHTML = `<img alt="" src="${S.note.url}" width="${S.note.w}" height="${S.note.h}">`;
      d.g.appendChild(n);
      run.fx(n, [{ transform: "translate(0,0) scale(.8)", opacity: 1 }, { transform: `translate(${8 + rnd(0, 10)}px,-36px) scale(1)`, opacity: 0 }], { duration: 1400, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
    }
  };
  if (!(await run.sleep(1100))) return;
  for (let k = 2 + Math.floor(rnd(0, 2)); k > 0; k--) {
    if (d.dead) break;
    set(1);
    ring();
    if (!(await run.sleep(500))) return;
    ring();
    if (!(await run.sleep(900))) return;
    set(0);
    if (!(await run.sleep(rnd(700, 1100)))) return;
  }
  await DECOR.retire(d);
}

// ---- the wheat dish on a card; with the girl beside it while she sows.
// data: { card, frame (WHEAT), sower, gf (her frame) }.
function dishOn(run, c, frame, sower) {
  const S = sprites(), g = S.girl, sp = S.wheat, gap = 2, w = g.w + gap + sp.w, h = g.h;
  return run.decorate({
    id: "wheat", zone: "centre-top", at: rnd(0.3, 0.6), w, h, inset: 8, sink: 2,
    data: { card: c.el, frame, sower, gf: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const D = box.data;
      box.el.innerHTML = (D.sower ? `<img alt="" src="${g.url}" width="${g.w * g.n}" height="${g.h}" data-part="girl" style="clip-path:inset(0 ${(g.n - 1 - D.gf) * g.w}px 0 ${D.gf * g.w}px);left:${-D.gf * g.w}px">` : "")
        + `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" data-part="dish" style="clip-path:inset(0 ${(sp.n - 1 - D.frame) * sp.w}px 0 ${D.frame * sp.w}px);left:${g.w + gap - D.frame * sp.w}px;top:${h - sp.h}px">`;
    },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1.08)", opacity: 1, offset: 0.7 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  });
}
const setGirl = (d, f) => { d.data.gf = f; DECOR.redraw(d); };
// A good card for the dish: wide, in the upper part of the screen; one of the top four.
function dishCard(cards) {
  const ok = byTop(cards, (c) => c.width >= 150 && c.top < innerHeight * 0.7);
  return ok.length && cards.length >= 2 ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}

// The girl hops onto a card with her dish and sows: arms up, a handful of
// seed falls into the soil, again; the soil shows the seeds; she hops off.
async function sow(run) {
  if (!(await run.settle(1500))) return false;
  const c = dishCard(DECOR.forPass(run.owner));
  if (!c) return false;
  const d = (run.sfa.dish = dishOn(run, c, 0, true)), S = sprites();
  if (d.dead) return false;
  if (!(await run.sleep(900))) return false;
  for (let k = 0; k < 4 && !d.dead; k++) {
    setGirl(d, 4);
    for (const b of d.boxes.values()) for (let i = 0; i < 5; i++) {
      const p = document.createElement("div"), x0 = b.x + S.girl.w - 6, y0 = b.y + 16, x1 = b.x + S.girl.w + 6 + rnd(0, S.wheat.w - 10), y1 = b.y + b.h - 10;
      p.className = "pt";
      p.style.background = "#f2c443";
      d.g.appendChild(p);
      run.fx(p, [{ transform: `translate(${x0}px,${y0}px)`, opacity: 1 }, { transform: `translate(${(x0 + x1) / 2}px,${y0 - 8}px)`, opacity: 1, offset: 0.35 }, { transform: `translate(${x1}px,${y1}px)`, opacity: 0.9 }], { duration: 650 + i * 70, easing: "ease-in", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(550))) return false;
    setGirl(d, 0);
    if (k === 1) { d.data.frame = 1; DECOR.redraw(d); }
    if (!(await run.sleep(650))) return false;
  }
  if (d.dead) return false;
  for (const b of d.boxes.values()) {
    const girl = b.el.querySelector('[data-part="girl"]');
    if (girl) run.fx(girl, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-28px)", opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" });
  }
  if (!(await run.sleep(400))) return false;
  d.data.sower = false;
  DECOR.redraw(d);
  return true;
}

// ---- a last ghost peeks over a card's top edge (from behind the card: the
// box clips it), looks around, then floats up and away; on the last day it
// waves goodbye. A decoration: it follows the card.
async function peek(run, ctx) {
  const sp = sprites().ghost, cards = DECOR.forPass(run.owner);
  const dish = run.sfa.dish && run.sfa.dish.data.card;
  const c = byTop(cards, (k) => k.width >= 100 && k.top < innerHeight * 0.75 && k.el !== dish)[Math.floor(rnd(0, 3))];
  if (!c) return false;
  const H = sp.h * 2, Y = { hide: sp.h, peek: Math.round(sp.h * 0.45), up: 0, gone: -sp.h };
  const d = run.decorate({
    id: "peek", zone: "centre-top", at: rnd(0.25, 0.75), w: sp.w, h: H, inset: 10, sink: 0, data: { card: c.el, y: "hide", frame: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.style.overflow = "hidden";
      box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="top:${sp.h}px;filter:${GHOST_HALO};transform:translate(${-box.data.frame * sp.w}px,${Y[box.data.y]}px)">`;
    },
  });
  const to = async (y, ms, frame = d.data.frame) => {
    const a = Y[d.data.y];
    d.data.y = y;
    d.data.frame = frame;
    const anims = [...d.boxes.values()].map((b) => run.fx(b.el.firstChild, [{ transform: `translate(${-frame * sp.w}px,${a}px)` }, { transform: `translate(${-frame * sp.w}px,${Y[y]}px)` }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.catch(() => {}));
    await Promise.all(anims);
    return run.sleep(1);
  };
  const shy = braids(run).length > 0;
  const steps = [() => to("peek", 900), 1400, () => to("peek", 1, shy ? 2 : 0), 900, () => to("up", 600, ctx.dayIndex > 0 ? 3 : 0), ctx.dayIndex > 0 ? 1200 : 400, () => to("gone", 1500, 0)];
  const ok = await run.beats(...steps);
  if (!d.dead) DECOR.remove(d, false);
  return ok;
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.sfa || (run.sfa = { pass: 0 });
  const look = LOOKS.of(ctx);
  st.pass++;
  let side = st.pass % 2 ? 1 : -1;
  if (!st.garlic && (ctx.part !== "after" || ctx.dayIndex === 0)) st.garlic = garlicOn(run, ctx);
  if (ctx.part === "lead") {
    // Preparations: she hangs garlic on the cards she walks on; from dusk a
    // wolf is about (howling on a card under a clear night sky, else a dark
    // shape trotting along the bottom); on the eve a first ghost tries the garlic.
    if (await run.settle(1500)) side = await girlPass(run, ctx, look, side, st.garlic);
    if (!spooky(ctx)) return void (await run.sleep(1500));
    if (!(await run.sleep(rnd(800, 1800)))) return;
    if (moonlit(ctx)) await howl(run);
    else await shadowTrot(run, -side);
    if (ctx.dayIndex > 0 && (await run.sleep(600))) await drift(run, { dir: side, yv: rnd(25, 45), alpha: ctx.family === "fog" ? 0.5 : 0.85 });
  } else if (ctx.part === "day" && spooky(ctx)) {
    // The night of the wolves: two wolves run the card tops, ghosts drift
    // over (keeping clear of the garlic), and under a clear sky a wolf howls.
    const g = run.sleep(2500).then((ok) => ok && ghosts(run, ctx));
    if (await run.settle(1500)) side = await wolfPass(run, ctx, look, side, false);
    if ((await run.sleep(rnd(300, 900))) && (await run.settle(1500))) side = await wolfPass(run, ctx, look, -side, true);
    await g;
    if (moonlit(ctx) && !run.dead) await howl(run);
  } else if (ctx.part === "day") {
    // Daytime of St Andrew's: she sows wheat in a dish (it will tell the
    // year's luck), then walks the cards; at dawn a sleepy ghost heads home.
    if (!st.dish && !(await sow(run)) && run.dead) return;
    if (ctx.phase === "dawn" && !st.home) { st.home = true; drift(run, { dir: -side, yv: 30, alpha: 0.7, ms: 9000, ampl: 24 }); }
    if (await run.settle(1500)) await girlPass(run, ctx, look, side, null);
  } else {
    // Afterglow: the wheat has sprouted (taller on the second day); a last
    // ghost peeks over a card and leaves; she comes to look at the wheat.
    if (!st.dish && (await run.settle(1500))) {
      const c = dishCard(DECOR.forPass(run.owner));
      if (c) st.dish = dishOn(run, c, ctx.dayIndex > 0 ? 3 : 2, false);
    }
    if (run.dead) return;
    if (!st.peeked && (await run.settle(1500))) { st.peeked = true; if (!(await peek(run, ctx)) && run.dead) return; }
    if (await run.settle(1500)) await girlPass(run, ctx, look, side, null);
  }
}

defineSeason({
  id: "sf-andrei",
  name: "Sfântul Andrei",
  date: DATE.fixed(11, 30),
  snowCaps: true, // wolf tracks in the snow (the default is off for a November day)
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" }, // the night of the wolves, tracks in the snow
    caps: true,
    actor: { name: "the wolf", select: '[data-sf-actor="wolf"]' },
    flyby: { name: "a ghost", select: '[data-sf-actor="ghost"]' },
    decor: { name: "garlic braids", id: "garlic", min: 1 },
  },
  internals: { ART, WOLF, HOWL, GIRL, GIRL_SNOW, GARLIC, GHOST, WHEAT, AND_PAL, spooky, moonlit, ghostPath, SHY_R, dishCard, byTop, shelterSpot, play },
});
} // end of season sf-andrei

// ==== season sf-ilie (src/seasons/sf-ilie.js) ====
{ // a block: names declared in this season stay local to it
// sf-ilie: Sfântul Ilie, 18–22 Jul (lead-up 18–19: midsummer heat, bees between flowers and hives on the cards, the beekeeper checks them with his smoker, a small dark cloud on the eve; 20 Jul: the fire chariot crosses the sky, often, big and with spark showers in a real storm, high and small in fair weather, while the beekeeper shares the first honey with a child; afterglow 21–22: honey jars on the cards, a scorched spark trail fading the first day, the beekeeper carries the hives away, the child eats an apple)
//
// Romanian folklore of St Elijah (20 July): he rides across the sky in a
// chariot of fire; the wheels make the thunder and the lightning chases evil
// away, so it is the proverbial day of summer storms. It is also the
// beekeepers' day (the first honey and honeycomb are cut and shared), the
// first apples and grapes are tasted, and fairs are held in the mountains.
// The saint is a sacred figure and is NOT shown: the stand-in is his chariot,
// a blazing car drawn by two fiery horses, with nobody in it (the high body
// panel hides any driver and none is drawn). The people of the day: a
// beekeeper (straw hat with a veil, long white shirt) and a child.
//
// The story (ctx.part, ctx.dayIndex; the weather through ctx):
//   lead 0 (18 Jul)  hives and flowers on two cards, bees flying between them;
//                    the beekeeper walks the cards with a smoking smoker; on
//                    every other sequence the child follows
//   lead 1 (19 Jul)  the same, and a small dark cloud drifts across the sky
//                    with a far rumble (it wobbles): the bees go in under it
//   day (20 Jul)     honey jars, honeycomb and a basket of the first apples on
//                    the cards; the fire chariot crosses the sky (the bees hide
//                    in the hive until it has passed); the beekeeper walks the
//                    cards; then he cuts honeycomb and gives a jar to the child
//                    (a little scene on a card), or the child walks the cards
//                    carrying the jar
//   after 0 / 1      fewer honey jars; on the first day a scorched spark trail
//                    high in the sky fades away; the beekeeper carries the
//                    hives away one by one; the child eats an apple (bites)
// Weather: a real storm (lightning) → the chariot rides right on it: twice a
// sequence, larger, lower, rumbling (its spark trail shakes) and each pass
// ends in a slow spark shower. Fair → once a sequence, high and small, a
// distant sunset glow. Rain → the hives are covered, the bees stay in,
// umbrellas. Heat → the flowers shimmer, bees fan the hive entrance, the
// child holds a parasol. Night → the chariot is the only light, with a long
// ember trail; fireflies near the hives. Fog → only the chariot's glow shows.
// Wind → the spark trail streams sideways, the flowers sway. Cool or colder
// (southern hemisphere) or snow → no bees flying, the hives wrapped in straw.
// Epilepsy-safe: nothing flashes; sparks and glows fade smoothly (the card's
// own sky draws the lightning).

// ---- art: one string per pixel row ("." = clear); extra colours on top of PAL.
const ILIE_PAL = {
  ...PAL,
  H: "#e9c46a", h: "#b98b3a", N: "#d9dee3", // straw hat, straw shade, the veil
  F: "#ff8c1a", Y: "#ffd94d", R: "#e0401b", G: "#e8b030", // flames, gold
  M: "#f07a2a", m: "#b9471c", // the fiery horses
  A: "#e0911a", B: "#f8c95a", C: "#f4d67e", W: "#f6ecc9", // honey, its light, wax, apple flesh
  P: "#d8342c", Q: "#9cc944", K: "#f4a7b9", p: "#f29aa6", // apples, parasol, cheek
  Z: "#dcb962", X: "#8a5a2c", T: "#4f7f9a", // straw wrap, hive wood, tarp
  U: "#4f86c6", I: "#86b4e6", // hive paint (blue)
  D: "#8a93a5", E: "#5b6273", // the dark cloud
};
const HIVE_YELLOW_PAL = { ...ILIE_PAL, U: "#d29a2a", I: "#f2cf6b" };

// The beekeeper, 16 × 22, facing right: straw hat with a red band, a veil of
// net over his face, long embroidered white shirt, belt, dark trousers.
// Walk 1–4, jump (arms up), slip (arms out); then three poses for the honey
// scene: stand, cut (holding up a honeycomb, honey dripping), give (a jar).
const KEEPER_TOP = [
  ".....HHHHHH.....",
  ".....rrrrrr.....",
  "..HHHHHHHHHHHH..",
  "...NNNNNNNNNN...",
  "...NNsNsNkNsN...",
  "...NsNsNsNsNN...",
  "...NNsNsNsNsN...",
  "....NNNNNNNNN...",
  "....wwwwwwww....",
  "...wwwrwwrwww...",
  "...wwwrwwrwww...",
  "...wwwrwwrwww...",
  "...swwwwwwwws...",
  "....bbbbbbbb....",
  "....wwwwwwww....",
  "....aaaaaaaa....",
];
const KEEPER_LEGS = {
  stride: ["....aaa..aaa....", "...aaa....aaa...", "...aa......aa...", "...aa......aa...", "...aa......aa...", "...bbb.....bbb.."],
  pass: [".....aaaaaa.....", ".....aaa.aa.....", "......aa.aa.....", "......aa.aa.....", "......aa.aa.....", "......bbb.bbb..."],
  spread: ["....aaaaaaaa....", "...aaa....aaa...", "..aaa......aaa..", "..aa........aa..", "..aa........aa..", ".bbb........bbb."],
};
const KEEPER = [
  [...KEEPER_TOP, ...KEEPER_LEGS.stride],
  [...KEEPER_TOP, ...KEEPER_LEGS.pass],
  [...KEEPER_TOP, ...KEEPER_LEGS.stride],
  [...KEEPER_TOP, ...KEEPER_LEGS.pass],
  [...fr(KEEPER_TOP, { 8: "..s.wwwwwwww.s..", 9: "..swwwrwwrwwws..", 12: "....wwwwwwww...." }), ...KEEPER_LEGS.spread], // jump
  [...fr(KEEPER_TOP, { 10: ".sswwwrwwrwwwss.", 12: "....wwwwwwww...." }), ...KEEPER_LEGS.spread], // slip
];
const KEEPER_POSE = [
  [...KEEPER_TOP, ...KEEPER_LEGS.pass], // stand
  [...fr(KEEPER_TOP, { 5: "...NsNsNsNsNNCCC", 6: "...NNsNsNsNsNCAC", 7: "....NNNNNNNNNCCC", 8: "....wwwwwwwwsA..", 12: "...swwwwwwww...." }), ...KEEPER_LEGS.pass], // cut
  [...fr(KEEPER_TOP, { 9: "...wwwrwwrwww.rn", 10: "...wwwrwwrwwwsAA", 11: "...wwwrwwrwww.AA", 12: "...swwwwwwww.AA." }), ...KEEPER_LEGS.pass], // give
];

// The child, 12 × 16, facing right: fair hair with a braid, white blouse,
// red skirt with white dots. Walk 1–4, jump, slip; poses: stand, holding a
// jar, happy (arms up).
const CHILD_TOP = [
  "...yyyyy....",
  "..yyyyyyy...",
  "..yyssks....",
  "..ysssps....",
  "..yy.sss....",
  "..ywwwwww...",
  "..ywrwwrw...",
  "..swwrrwws..",
  "...rrrrrr...",
  "..rrnrrnrr..",
  "..rrrrrrrr..",
];
const CHILD_LEGS = {
  stride: ["....s..s....", "...s....s...", "...s....s...", "..s......s..", "..kk.....kk."],
  pass: ["....s.s.....", "....s.s.....", "....s.s.....", "....s.s.....", "....kk.kk..."],
  spread: ["...s....s...", "..s......s..", "..s......s..", ".s........s.", ".kk......kk."],
};
const CHILD_UP = fr(CHILD_TOP, { 5: ".sywwwwwws..", 7: "...wwrrww..." });
const CHILD = [
  [...CHILD_TOP, ...CHILD_LEGS.stride],
  [...CHILD_TOP, ...CHILD_LEGS.pass],
  [...CHILD_TOP, ...CHILD_LEGS.stride],
  [...CHILD_TOP, ...CHILD_LEGS.pass],
  [...CHILD_UP, ...CHILD_LEGS.spread], // jump
  [...fr(CHILD_TOP, { 7: ".sswwrrwwss." }), ...CHILD_LEGS.spread], // slip
];
const CHILD_POSE = [
  [...CHILD_TOP, ...CHILD_LEGS.pass], // stand
  [...fr(CHILD_TOP, { 6: "..ywrwwrw.rn", 7: "..swwrrwwsAA", 8: "...rrrrrr.AA" }), ...CHILD_LEGS.pass], // holding the jar
  [...CHILD_UP, ...CHILD_LEGS.pass], // happy
];

// Things held: the smoker (4 × 6), a small honey jar (4 × 5), an apple being
// eaten (4 × 5: whole, bitten, core), a parasol (13 × 12, shaft in column 6).
const SMOKER = [[".k..", "kk..", "NNN.", "NlNb", "NlNb", "NNN."]];
const JAR_SMALL = [["rnrn", "bbbb", "ABAA", "AAAA", ".AA."]];
const APPLE = [
  ["..ae", "PPPP", "PnPP", "PPPP", ".PP."],
  ["..ae", "PPP.", "PnW.", "PPP.", ".PP."],
  ["..a.", ".PW.", "..W.", ".WW.", ".PP."],
];
const PARASOL = [["....KKKKK....", "..KKnKKKnKK..", ".KKnKKKKKnKK.", "KnKKnKKKnKKnK", ...Array(8).fill("......k......")]];

// A painted box hive, 12 × 13: [open, covered with a tarp (rain), wrapped in straw (cold)].
// The entrance is the dark slot in row 9, columns 4–7.
const HIVE_ROOF = [".....XX.....", "...XXXXXX...", ".XXXXXXXXXX.", "XXXXXXXXXXXX"];
const HIVE_FOOT = ["XXXXXXXXXXXX", ".X........X."];
const HIVE = [
  [...HIVE_ROOF, ".UUUUUUUUUU.", ".UIIIIIIIIU.", ".UIIIIIIIIU.", ".UUUUUUUUUU.", ".UIIIIIIIIU.", ".UIIkkkkIIU.", ".UUUUUUUUUU.", ...HIVE_FOOT],
  [".....TT.....", "...TTTTTT...", ".TTTTTTTTTT.", "TTTTTTTTTTTT", "TTTTTTTTTTTT", "TgTTTTTTTTgT", "bbbbbbbbbbbb", "TTTTTTTTTTTT", "TUIIIIIIIIUT", ".UIIkkkkIIU.", ".UUUUUUUUUU.", ...HIVE_FOOT],
  [...HIVE_ROOF, "ZZZZZZZZZZZZ", "ZhZZhZZhZZhZ", "ZZZZZZZZZZZZ", "bbbbbbbbbbbb", "ZZhZZhZZhZZZ", "ZZZZkkkkZZZZ", "ZZZZZZZZZZZZ", ...HIVE_FOOT],
];
// A clump of summer flowers, 14 × 9: chamomile, cornflower, poppy.
const FLOWERS = [[
  "..n.......r...",
  ".nyn..v..rkr..",
  "..n..vuv..r...",
  "..e...e...e...",
  ".ee..nyn.ee...",
  "..e..en...e.v.",
  "..ee.e..eee.e.",
  ".eeeeee.eeeee.",
  "eeeeeeeeeeeeee",
]];
// A bee, 5 × 3, two wing beats (drawn without an outline, tiny).
const BEE = [["..nn.", "ykykk", ".k.k."], [".nn..", "ykykk", ".k.k."]];

// Honey on a card, 20 × 10: [two jars and a honeycomb, a basket of apples and a jar, one jar and comb].
const JAR = ["......", "......", "rnrnrn", ".rnrn.", ".bbbb.", "ABAAAA", "ABAAAA", "AAAAAA", "AAAAAA", ".AAAA."];
const COMB = [".......", ".......", ".......", ".......", ".......", ".CCCCC.", "CACACAC", "ACACACA", "CACACAC", "lllllll"];
const BASKET = ["............", "............", "...PP..QQ...", "..PPPPQQQQ..", ".PPQQPPPPQQ.", "llllllllllll", "lbllbllbllbl", ".llbllbllbl.", ".blllblllbl.", "..llllllll.."];
const row = (parts, i) => parts.map((p) => (typeof p === "string" ? p : p[i])).join("");
const HONEY = [
  JAR.map((_, i) => row([JAR, ".", JAR, COMB], i)),
  JAR.map((_, i) => row([BASKET, "..", JAR], i)),
  JAR.map((_, i) => row([JAR, "..", COMB, "....."], i)),
];

// The fire chariot, 50 × 17, facing right: two fiery horses with manes and
// tails of flame, the gold-rimmed red car with a big spoked wheel and a high
// front panel, flames streaming from its back. Nobody rides in it: above the
// car's rim there is only the front panel. Four frames: the wheel turns, the legs gallop, the flames flicker.
const HORSE_TOP = [
  "...............F.Y....",
  "..............FYFY.M..",
  ".............FYFYMMM..",
  "............FYFMMMkMM.",
  "...........FYFMMMMMMMM",
  "..........FYFMMMM..mMM",
  "..FY.....FYMMMMM......",
  ".FYFMMMMMMMMMMMMM.....",
  "FYF.MMMMMMMMMMMMMM....",
  "YF..MMMMMMMMMMMMMm....",
  "F...mMMMMMMMMMMMm.....",
];
const HORSE_LEGS = [
  ["...mm.........mm......", "..mm...........mm.....", ".GG.............GG...."],
  [".....mm......mm.......", "......mm....mm........", "......GG....GG........"],
  ["....mm.......m.m......", "....m.m......m..m.....", "...GG.GG....GG..GG...."],
];
const CAR = [
  "..............GG..",
  "..............GGG.",
  "FY.GGGGGGGGGGGGGG.",
  "YFRGrrrrrrrrrrrrG.",
  ".FYGrrYrrrYrrrrrG.",
  "FY.GrrrrrrrrrrrrG.",
  "...GdrrrrrrrrrrdG.",
  "....GGGGGGGGGGGG..",
];
const WHEEL = [
  ["...GGGGG...", ".GG..G..GG.", ".G...G...G.", "G....G....G", "G....G....G", "GGGGGaGGGGG", "G....G....G", "G....G....G", ".G...G...G.", ".GG..G..GG.", "...GGGGG..."],
  ["...GGGGG...", ".GG.....GG.", ".GG.....GG.", "G..G...G..G", "G...G.G...G", "G....a....G", "G...G.G...G", "G..G...G..G", ".GG.....GG.", ".GG.....GG.", "...GGGGG..."],
];
const CHARIOT_W = 50, CHARIOT_H = 17;
// Stamp rows onto a grid at x, y ("." leaves what is below); map recolours.
function stamp(g, rows, x, y, map) {
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch !== "." && g[y + j] && x + i >= 0 && x + i < g[0].length) g[y + j][x + i] = (map && map[ch]) || ch;
  }));
}
const FLICKER = { F: "Y", Y: "F" };
const CHARIOT = [0, 1, 2, 3].map((f) => {
  const g = Array.from({ length: CHARIOT_H }, () => Array(CHARIOT_W).fill("."));
  const flick = f % 2 ? FLICKER : null;
  stamp(g, ["GGGGGGGGGGG"], 17, 11); // the pole
  stamp(g, [...HORSE_TOP, ...HORSE_LEGS[[1, 2, 0, 2][f]]], 24, 2, { M: "m", ...(flick ? { F: "R", Y: "F" } : { F: "F", Y: "R" }) }); // the far horse, in shade
  stamp(g, CAR, 0, 1, flick);
  stamp(g, WHEEL[f % 2], 5, 6);
  stamp(g, [...HORSE_TOP, ...HORSE_LEGS[[0, 2, 1, 2][f]]], 28, 3, flick);
  return g.map((r) => r.join(""));
});
// Where the sparks come from (the back of the wheel's rim), in art pixels of the outlined grid.
const CHARIOT_REAR = { x: 6, y: 15 };

// A small dark cloud, 26 × 9 (the eve's far thunder).
const CLOUD = [[
  ".........DDDD.............",
  "......DDDDDDDD..DDD.......",
  "....DDDDDDDDDDDDDDDDD.....",
  "..DDDEEEDDDDDDDEEDDDDDD...",
  ".DDEEEEEEEEEEEEEEEEEEEDD..",
  "DEEEEEEEEEEEEEEEEEEEEEEED.",
  "EEEEEEEEEEEEEEEEEEEEEEEEEE",
  ".EEEEEEEEEEEEEEEEEEEEEEEE.",
  "...EEEE..EEEEEEE...EEEE...",
]];

const ART = {
  keeper: { frames: KEEPER, pal: ILIE_PAL }, keeperPose: { frames: KEEPER_POSE, pal: ILIE_PAL },
  child: { frames: CHILD, pal: ILIE_PAL }, childPose: { frames: CHILD_POSE, pal: ILIE_PAL },
  smoker: { frames: SMOKER, pal: ILIE_PAL }, jar: { frames: JAR_SMALL, pal: ILIE_PAL }, apple: { frames: APPLE, pal: ILIE_PAL }, parasol: { frames: PARASOL, pal: ILIE_PAL },
  hiveBlue: { frames: HIVE, pal: ILIE_PAL }, hiveYellow: { frames: HIVE, pal: HIVE_YELLOW_PAL },
  flowers: { frames: FLOWERS, pal: ILIE_PAL }, bee: { frames: BEE, ring: false, pal: ILIE_PAL },
  honey: { frames: HONEY, pal: ILIE_PAL },
  chariot: { frames: CHARIOT, pal: ILIE_PAL }, chariotBig: { frames: CHARIOT, scale: 3, pal: ILIE_PAL },
  cloud: { frames: CLOUD, pal: ILIE_PAL },
};
const sprites = lazyArt(ART);

// ---- the weather, as the story reads it (pure; unit-tested)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";
const WARM = ["mild", "warm", "hot"];
// Bees fly on dry, warm-enough days (not at night, not in fog or snow).
const beesFly = (ctx) => !wet(ctx) && ctx.family !== "snow" && ctx.family !== "fog" && ctx.phase !== "night" && WARM.includes(ctx.band);
// The hive's look: 0 open, 1 covered (rain), 2 wrapped in straw (cool or colder, snow).
const hiveLook = (ctx) => (wet(ctx) ? 1 : ctx.family === "snow" || !WARM.includes(ctx.band) ? 2 : 0);
const parasol = (ctx) => ctx.band === "hot" && !wet(ctx);
// How the chariot rides in this weather.
function chariotPlan(ctx) {
  const storm = ctx.family === "storm", night = ctx.phase === "night", fog = ctx.family === "fog";
  return {
    big: storm, passes: storm ? 2 : 1, shower: storm,
    ms: storm ? 4600 : 8000, high: !storm,
    alpha: fog ? 0.14 : 1, // in fog only the glow shows
    glow: fog ? 220 : night ? 190 : storm ? 150 : 90,
    embers: night ? 2 : 1, // night: a long ember trail
    wind: windy(ctx), shake: storm ? 3 : 1,
  };
}
// What each part puts on the cards and who comes.
function plan(ctx) {
  const P = { hives: 2, honey: [], cloud: false, share: false, scorch: false, carry: false, apple: false, smoker: false };
  if (ctx.part === "lead") return { ...P, cloud: ctx.dayIndex > 0, smoker: true };
  if (ctx.part === "day") return { ...P, honey: [0, 1, 0], share: !wet(ctx) };
  return { ...P, hives: ctx.dayIndex > 0 ? 1 : 2, honey: ctx.dayIndex > 0 ? [2] : [0, 2], scorch: ctx.dayIndex === 0, carry: true, apple: true };
}

// ---- small helpers (local; see "Promote" in the report)
const rnd = (a, b) => a + Math.random() * (b - a);
const IMG = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:pixelated";
// Cards, top rows first, then left to right; ok(c) filters.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// One frame of a sprite strip in a clipping box at x, y (HTML).
const framed = (sp, f, x, y, extra = "", attrs = "") => `<div ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;${extra}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${IMG};transform:translateX(${-f * sp.w}px)"></div>`;
// Pin one frame of a sprite to an actor at x, y (moves and mirrors with it);
// returns a setter for the frame.
function pin(el, sp, x, y, f = 0, name = "") {
  el.fl.insertAdjacentHTML("beforeend", framed(sp, f, x, y, "", `data-look="${name}"`));
  const img = el.fl.lastElementChild.firstChild;
  return (k) => { img.style.transform = `translateX(${-k * sp.w}px)`; };
}
// Where an actor is now (its running animation included): top-left, size and facing.
function posOf(el) {
  const t = el.isConnected ? getComputedStyle(el).transform : "none";
  if (!t || t === "none") return null;
  const m = new DOMMatrixReadOnly(t);
  return { l: m.m41, t: m.m42, w: parseFloat(el.style.width), h: parseFloat(el.style.height), dir: /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1 };
}
// Call fn(pos) every `every` ms while the actor is on the stage and its pass runs.
async function follow(run, el, every, fn) {
  while (el.isConnected && !run.dead) {
    const p = posOf(el);
    if (p && !run.halted) fn(p);
    if (!(await run.sleep(every))) return;
  }
}
const newest = (run, name) => { const all = run.stage.querySelectorAll(`[data-sf-actor="${name}"]`); return all[all.length - 1] || null; };
// A particle on the show stage (a .pt square), animated once and removed.
function spark(run, base, kf, opts, colour, size, glow) {
  const p = document.createElement("div");
  p.className = "pt";
  p.style.background = colour;
  if (size) { p.style.width = p.style.height = `${size}px`; }
  if (glow) p.style.boxShadow = `0 0 ${glow}px ${colour}`;
  run.stage.appendChild(p);
  run.fx(p, kf.map((k) => ({ ...k, transform: `${base} ${k.transform || ""}` })), { fill: "forwards", ...opts }).finished.then(() => p.remove(), () => p.remove());
  return p;
}
const EMBERS = ["#ffd94d", "#ff8c1a", "#e0401b", "#ffb347"];

// A viewport-fixed pass along path (vw/vh), driven by run.fx so it never
// takes part in a card pass's halt (it may run while a character walks).
// o: { sprite, name, dir, path(t) → { u, yv }, ms, frames, frameMs, glow:
// { size, x, y }, alpha (the sprite only, not its glow), during(t, el) per
// tick, every (ms between ticks) }. Resolves true if it flew the whole way.
// Like flyby(), the path is lowered to pass under the weather strip
// (clearPath: the keep-clear zone).
async function glide(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name), path = clearPath(run, o.path, h, false, { w });
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  const img = el.querySelector("img.st");
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  if (o.alpha != null) img.style.opacity = String(o.alpha);
  const cyc = (o.frames || 1) > 1 ? run.loop(img, w, o.frameMs || 300, o.frames) : null;
  const aspect = innerHeight / innerWidth;
  const kf = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12, { u, yv } = path(t), a = path(Math.max(0, t - 0.02)), b = path(Math.min(1, t + 0.02));
    const deg = ((Math.atan(((b.yv - a.yv) * aspect) / (((b.u - a.u) * 100) || 1e-6) * d) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const a = run.fx(el, kf, { duration: o.ms, easing: "linear", fill: "forwards" }), t0 = performance.now();
  let flying = true;
  const done = a.finished.then(() => !run.dead, () => false).then((ok) => { flying = false; return ok; });
  while (o.during && flying) {
    const t = (performance.now() - t0) / o.ms;
    if (t > 0.98) break;
    o.during(t, el);
    if (!(await run.sleep(o.every || 50))) break;
  }
  const ok = await done;
  if (cyc) cyc.cancel();
  el.remove();
  return ok;
}

// ---- the apiary: a hive and a clump of flowers on the top-left of a card,
// bees flying between them (or fanning the entrance in the heat, or staying
// in), fireflies at night. data.cards: the card elements (kept by element).
const AP = { W: 82, H: 50 };
function apiaryOn(run, ctx, cardEls) {
  const S = sprites();
  return run.decorate({
    id: "apiary", zone: "top-left", w: AP.W, h: AP.H, inset: 8, sink: 2,
    data: { cards: cardEls.slice(), all: cardEls.slice(), bees: beesFly(ctx) ? "out" : "in", look: hiveLook(ctx), fan: ctx.band === "hot" && beesFly(ctx), night: ctx.phase === "night", sway: windy(ctx) ? 2 : ctx.band === "hot" ? 1 : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      const D = box.data, hive = D.all.indexOf(box.card.el) % 2 ? S.hiveYellow : S.hiveBlue, fl = S.flowers;
      box.el.innerHTML = framed(hive, D.look, 0, AP.H - hive.h, "", 'data-part="hive"') + framed(fl, 0, AP.W - fl.w, AP.H - fl.h, "transform-origin:50% 100%", 'data-part="flowers"');
      const flowers = box.el.lastElementChild;
      if (D.sway) run.fx(flowers, [{ transform: `skewX(${-2 * D.sway}deg)` }, { transform: `skewX(${2 * D.sway}deg)` }], { duration: D.sway > 1 ? 900 : 1800, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      if (D.bees === "out") addBees(run, box, D.fan);
      if (D.night) addFireflies(run, box);
    },
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 600, delay: box.i * 120, easing: "ease-out", fill: "backwards" }); },
  });
}
// Points in the apiary box (px): the hive entrance and the flower heads.
const ENTRANCE = { x: 14, y: AP.H - 9 };
const BLOOMS = [{ x: 56, y: AP.H - 18 }, { x: 64, y: AP.H - 16 }, { x: 72, y: AP.H - 18 }, { x: 64, y: AP.H - 12 }];
function beeEl(box, sp) {
  box.el.insertAdjacentHTML("beforeend", framed(sp, 0, 0, 0, "", "data-bee"));
  return box.el.lastElementChild;
}
function addBees(run, box, fan) {
  const sp = sprites().bee, at = (p, flip = 1) => ({ transform: `translate(${Math.round(p.x - sp.w / 2)}px,${Math.round(p.y - sp.h / 2)}px) scaleX(${flip})` });
  const n = fan ? 4 : 3;
  for (let i = 0; i < n; i++) {
    const b = beeEl(box, sp);
    run.loop(b.firstChild, sp.w, 160, 2);
    if (fan && i < 2) {
      // fanning at the entrance: hover in place, wings going
      const p = { x: ENTRANCE.x - 6 + i * 12, y: ENTRANCE.y - 4 };
      run.fx(b, [at(p), at({ x: p.x + 1, y: p.y - 2 })], { duration: 500 + i * 90, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      continue;
    }
    const a = BLOOMS[(i + 1) % 4], c = BLOOMS[(i + 3) % 4], j = () => rnd(-4, 4);
    const pts = [ENTRANCE, { x: 30 + j(), y: 10 + j() }, { x: a.x + j(), y: a.y - 6 }, a, { x: (a.x + c.x) / 2, y: 6 + j() }, c, { x: 36 + j(), y: 14 + j() }, ENTRANCE];
    const dur = rnd(4200, 6400);
    run.fx(b, pts.map((p, k) => ({ ...at(p, k > 0 && k < 6 && p.x < pts[k - 1].x ? -1 : 1), opacity: k === 0 || k === pts.length - 1 ? 0.2 : 1 })), { duration: dur, delay: -rnd(0, dur), iterations: Infinity, easing: "ease-in-out" });
  }
}
function addFireflies(run, box) {
  for (let i = 0; i < 3; i++) {
    box.el.insertAdjacentHTML("beforeend", '<div data-firefly style="position:absolute;left:0;top:0;width:3px;height:3px;border-radius:50%;background:#eaff8f;box-shadow:0 0 5px 2px rgba(220,255,120,.7)"></div>');
    const f = box.el.lastElementChild, x0 = 8 + i * 26, y0 = 10 + (i % 2) * 14;
    run.fx(f, [{ transform: `translate(${x0}px,${y0}px)`, opacity: 0.15 }, { transform: `translate(${x0 + 10}px,${y0 - 6}px)`, opacity: 0.9 }, { transform: `translate(${x0 + 4}px,${y0 + 8}px)`, opacity: 0.4 }, { transform: `translate(${x0 - 6}px,${y0 + 2}px)`, opacity: 0.85 }, { transform: `translate(${x0}px,${y0}px)`, opacity: 0.15 }],
      { duration: 5200 + i * 900, iterations: Infinity, easing: "ease-in-out" });
  }
}
// The bees go home (they fly into the entrance); out again later.
function beesHome(run, d) {
  if (!d || d.dead || d.data.bees === "in") return;
  d.data.bees = "in";
  const sp = sprites().bee;
  for (const box of d.boxes.values()) for (const b of box.el.querySelectorAll("[data-bee]")) {
    const now = getComputedStyle(b).transform;
    b.getAnimations().forEach((a) => a.cancel());
    run.fx(b, [{ transform: now === "none" ? "" : now, opacity: 1 }, { transform: `translate(${ENTRANCE.x - sp.w / 2}px,${ENTRANCE.y - sp.h / 2}px) scale(.6)`, opacity: 0 }], { duration: rnd(450, 800), easing: "ease-in", fill: "forwards" }).finished.then(() => b.remove(), () => b.remove());
  }
}
function beesOut(d, ctx) {
  if (!d || d.dead || d.data.bees === "out" || !beesFly(ctx)) return;
  d.data.bees = "out";
  DECOR.redraw(d);
}

// ---- honey on the cards (top-right): jars, comb, the apple basket.
function honeyOn(run, cardEls, frames) {
  const sp = sprites().honey;
  return run.decorate({
    id: "honey", zone: "top-right", w: sp.w, h: sp.h, inset: 12, sink: 2,
    data: { cards: cardEls.slice(), frames },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) { box.el.innerHTML = framed(sp, box.data.frames[box.data.cards.indexOf(box.card.el)] || 0, 0, 0); },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-18px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, delay: 300 + box.i * 160, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  });
}

// Which cards carry the hives and the honey: hives on every other card from
// the top (wide enough), honey on the others; a hive card also takes honey
// when it is wide enough for both. → { apiary: [card], honey: [card] }
function pickCards(cards, nHives, nHoney) {
  const ok = byTop(cards, (c) => c.width >= AP.W + 30);
  const apiary = [], honey = [];
  ok.forEach((c, i) => { if (apiary.length < nHives && (i % 2 === 0 || ok.length - i <= nHives - apiary.length)) apiary.push(c); });
  for (const c of byTop(cards, (k) => k.width >= 80)) if (honey.length < nHoney && !apiary.includes(c)) honey.push(c);
  for (const c of apiary) if (honey.length < nHoney && c.width >= 180) honey.push(c);
  return { apiary, honey };
}
// Where the honey scene goes: a card with nothing on it, else the free middle
// of a card with honey (left part) or with both. → { c, at } | null
function shareSpot(cards, vh, apiaryEls, honeyEls) {
  const ok = byTop(cards, (c) => c.width >= 110 && c.top > 110 && c.top < vh * 0.8);
  const free = ok.find((c) => !apiaryEls.includes(c.el) && !honeyEls.includes(c.el));
  if (free) return { c: free, at: 0.5 };
  const left = ok.find((c) => !apiaryEls.includes(c.el) && c.width >= 200);
  if (left) return { c: left, at: 0.3 };
  const mid = ok.find((c) => c.width >= 320);
  return mid ? { c: mid, at: 0.5 } : null;
}

// ---- the people on the card tops
// The beekeeper: an umbrella in rain; in the lead-up his smoker puffs; in the
// afterglow he carries a hive (o.hive: its sprite and look).
async function keeperPass(run, ctx, look, side, o = {}) {
  const S = sprites();
  const pass = cardPass(run, {
    sprite: S.keeper, name: "keeper", side, look, speed: 56,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [8, -12] });
      if (o.hive) pin(el, o.hive.sp, 10, 18, o.hive.look, "hive");
      else if (o.smoker) pin(el, S.smoker, 24, 24, 0, "smoker");
    },
  });
  const el = newest(run, "keeper");
  let n = 0;
  if (el && o.smoker && !o.hive) follow(run, el, 150, (p) => {
    if ((n = (n + 1) % 3) === 0) puff(run, p.l + (p.dir > 0 ? 27 : p.w - 27), p.t + 25, { n: 2, spread: 8, colour: "#e6e6e6", ms: 900 });
  });
  return pass;
}
// The child: umbrella in rain, parasol in the heat; carrying a jar, or eating an apple (three bites).
async function childPass(run, ctx, look, side, o = {}) {
  const S = sprites();
  let bite = null;
  const pass = cardPass(run, {
    sprite: S.child, name: "child", side, look, speed: 64, cycle: 420,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [2, -18] });
      if (look.acc !== "umbrella" && parasol(ctx)) pin(el, S.parasol, 6, -9, 0, "parasol");
      if (o.jar) pin(el, S.jar, 16, 14, 0, "jar");
      if (o.apple) bite = pin(el, S.apple, 17, 8, 0, "apple");
    },
  });
  const el = newest(run, "child");
  if (el && bite) {
    for (const [ms, f] of [[2600, 1], [6200, 2]]) run.later(ms, () => {
      const p = el.isConnected && !run.halted && posOf(el);
      if (!p) return;
      bite(f);
      puff(run, p.l + (p.dir > 0 ? 26 : p.w - 26), p.t + 14, { n: 3, spread: 8, colour: "#f6ecc9", ms: 500 });
    });
  }
  return pass;
}

// ---- the honey scene: on a card the beekeeper holds up a honeycomb he has
// cut (honey drips), hands a jar to the child, who hops for joy; they leave.
async function share(run, st) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), K = S.keeperPose, Ch = S.childPose, gap = 4, W = K.w + gap + Ch.w, H = K.h;
  const spot = shareSpot(DECOR.forPass(run.owner), innerHeight, st.apiary ? st.apiary.data.cards : [], st.honey ? st.honey.data.cards : []);
  if (!spot) return false;
  const cx = K.w + gap, cy = H - Ch.h;
  const d = run.decorate({
    id: "share", zone: "centre-top", at: spot.at, w: W, h: H, inset: 10, sink: 2, data: { card: spot.c.el, kf: 0, cf: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.innerHTML = framed(K, box.data.kf, 0, 0, "", 'data-part="keeper"') + framed(Ch, box.data.cf, cx, cy, "transform:scaleX(-1)", 'data-part="child"');
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-30px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "ease-out" }),
    leave: (g) => run.fx(g, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-26px)", opacity: 0 }], { duration: 420, fill: "forwards" }).finished,
  });
  if (d.dead) return false;
  const set = (kf, cf) => {
    Object.assign(d.data, { kf, cf });
    for (const b of d.boxes.values()) {
      b.el.querySelector('[data-part="keeper"] img').style.transform = `translateX(${-kf * K.w}px)`;
      b.el.querySelector('[data-part="child"] img').style.transform = `translateX(${-cf * Ch.w}px)`;
    }
  };
  const drip = () => {
    for (const b of d.boxes.values()) for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = b.x + 30 + i * 2, y = b.y + 18;
      p.className = "pt";
      p.style.background = ILIE_PAL.A;
      d.g.appendChild(p);
      run.fx(p, [{ transform: `translate(${x}px,${y}px)`, opacity: 1 }, { transform: `translate(${x}px,${y + 14 + i * 4}px) scale(.6)`, opacity: 0 }], { duration: 700 + i * 160, delay: i * 140, easing: "ease-in", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
  };
  const hop = () => {
    for (const b of d.boxes.values()) {
      const c = b.el.querySelector('[data-part="child"]');
      run.fx(c, [{ transform: "scaleX(-1) translateY(0)" }, { transform: "scaleX(-1) translateY(-9px)", offset: 0.45 }, { transform: "scaleX(-1) translateY(0)" }], { duration: 420, easing: "ease-out" });
    }
  };
  const ok = await run.beats(900,
    () => { set(1, 0); drip(); }, 900, () => { set(0, 0); }, 350, () => { set(1, 0); drip(); }, 900,
    () => set(2, 0), 700, () => set(0, 1), 900,
    () => { set(0, 2); hop(); }, 520, () => hop(), 700, () => set(0, 1), 900);
  if (!d.dead) await DECOR.retire(d);
  return ok;
}

// ---- the fire chariot across the sky (bees hide while it passes)
async function chariotPass(run, ctx, st) {
  const S = sprites(), P = chariotPlan(ctx), sp = P.big ? S.chariotBig : S.chariot, k = P.big ? 3 : 2;
  const dir = (st.dir = st.dir > 0 ? -1 : 1);
  const path = clearPath(run, P.big // under the weather strip; the sparks follow the same path
    ? (t) => ({ u: dir > 0 ? t : 1 - t, yv: 14 + 14 * Math.sin(t * Math.PI) * (0.75 + 0.25 * t) })
    : (t) => ({ u: dir > 0 ? t : 1 - t, yv: 16 - 4 * Math.sin(t * Math.PI) }), sp.h, false, { w: sp.w });
  beesHome(run, st.apiary);
  const rear = { x: (CHARIOT_REAR.x + 1) * k, y: (CHARIOT_REAR.y + 1) * k };
  const ok = await glide(run, {
    sprite: sp, name: "chariot", dir, path, ms: P.ms * rnd(0.92, 1.08), frames: 4, frameMs: P.big ? 280 : 360, alpha: P.alpha,
    glow: { size: P.glow, x: sp.w * 0.42 }, every: P.big ? 40 : 55,
    during: (t, el) => trail(run, path, t, sp, dir, rear, P),
  });
  if (ok && P.shower) shower(run, path, sp, dir, P);
  if (st.apiary) run.later(1400, () => beesOut(st.apiary, ctx));
  return ok;
}
// A spark (or ember) from the back of the wheel at path(t): it drifts back
// and falls (streams sideways in wind), shaking with the rumble.
function trail(run, path, t, sp, dir, rear, P) {
  const { u, yv } = path(t), w = sp.w, h = sp.h, rx = dir > 0 ? rear.x : w - rear.x;
  for (let i = 0; i < (P.big ? 2 : 1); i++) {
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rx + rnd(-3, 3))}px),calc(${yv.toFixed(2)}vh + ${Math.round(rear.y - h / 2 + rnd(-3, 3))}px))`;
    const dx = P.wind ? -dir * rnd(50, 95) : -dir * rnd(6, 20), dy = P.wind ? rnd(-6, 5) : rnd(8, 22), j = P.shake;
    const at = (f, s = 1) => ({ transform: `translate(${(dx * f).toFixed(1)}px,${(dy * f + (f > 0 && f < 1 ? (Math.round(f * 4) % 2 ? -j : j) : 0)).toFixed(1)}px) scale(${s})` });
    spark(run, base, [{ ...at(0), opacity: P.alpha < 1 ? 0.45 : 1 }, at(0.25), at(0.5), at(0.75), { ...at(1, 0.4), opacity: 0 }],
      { duration: rnd(650, 1000) * P.embers * (P.wind ? 1.3 : 1), easing: "ease-out" }, EMBERS[Math.floor(Math.random() * (P.embers > 1 ? 4 : 3))], P.big ? 4 : 3, P.big || P.embers > 1 ? 4 : 0);
  }
}
// After a pass in a storm: sparks rain slowly down from where it rode.
function shower(run, path, sp, dir, P) {
  for (let i = 0; i < 30; i++) run.later(i * 50, () => {
    const t = rnd(0.08, 0.92), { u, yv } = path(t);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * sp.w + sp.w * 0.4 + rnd(-20, 20))}px),calc(${yv.toFixed(2)}vh + ${Math.round(sp.h * 0.3)}px))`;
    const dx = P.wind ? -dir * rnd(40, 90) : rnd(-16, 16), dy = rnd(70, 160);
    spark(run, base, [{ transform: "translate(0,0)", opacity: 0.95 }, { transform: `translate(${(dx / 2).toFixed(1)}px,${(dy / 2).toFixed(1)}px)`, opacity: 0.8 }, { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(.5)`, opacity: 0 }],
      { duration: rnd(2000, 3000), easing: "ease-in" }, EMBERS[i % 4], i % 3 ? 4 : 5, 5);
  });
}

// ---- the eve: a small dark cloud drifts over with a far rumble; the bees go in under it.
async function cloudPass(run, ctx, st) {
  const sp = sprites().cloud, dir = Math.random() < 0.5 ? 1 : -1, ms = rnd(13000, 16000);
  let home = false, rumbles = 0;
  const ok = await glide(run, {
    sprite: sp, name: "cloud", dir, ms, path: (t) => ({ u: dir > 0 ? t : 1 - t, yv: 11 + 2 * Math.sin(t * 5) }), alpha: 0.92, every: 200,
    during: (t, el) => {
      if (!home && t > 0.25) { home = true; beesHome(run, st.apiary); }
      if (rumbles < 2 && t > 0.4 + rumbles * 0.2) {
        rumbles++;
        run.fx(el.sq, [0, -1.5, 1.5, -1, 1, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 700, easing: "ease-in-out" });
      }
    },
  });
  if (st.apiary) beesOut(st.apiary, ctx);
  return ok;
}

// ---- the day after: a scorched spark trail high in the sky, fading away.
function scorch(run) {
  const dir = Math.random() < 0.5 ? 1 : -1, N = 34;
  const line = clearPath(run, (t) => ({ u: t, yv: 10 - 3.5 * Math.sin(t * Math.PI) }), 16); // under the weather strip
  for (let i = 0; i < N; i++) {
    const t = 0.06 + (0.88 * i) / (N - 1), u = dir > 0 ? t : 1 - t, yv = line(t).yv + rnd(-0.6, 0.6);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round(rnd(-4, 4))}px),${yv.toFixed(2)}vh)`;
    const colour = ["#a5512b", "#c9783a", "#6d625c", "#8f4a2a"][i % 4], hold = rnd(7000, 10000);
    spark(run, base, [{ transform: "translate(0,0)", opacity: 0 }, { transform: "translate(0,-1px)", opacity: 0.7, offset: 0.08 }, { transform: `translate(${rnd(-3, 3).toFixed(1)}px,-5px)`, opacity: 0.45, offset: 0.6 }, { transform: `translate(${rnd(-5, 5).toFixed(1)}px,-9px) scale(.6)`, opacity: 0 }],
      { duration: hold, delay: i * 40, easing: "ease-out" }, colour, i % 3 ? 3 : 2);
  }
}

// ---- the afterglow: the beekeeper takes a hive off its card (the bees go
// in first, a puff of dust) and carries it over the card tops.
async function carryAway(run, ctx, look, side, st) {
  const S = sprites(), d = st.apiary;
  let hv = { sp: S.hiveBlue, look: hiveLook(ctx) };
  if (d && !d.dead && d.data.cards.length) {
    beesHome(run, d);
    if (!(await run.sleep(800))) return side;
    const el = d.data.cards[d.data.cards.length - 1], box = d.boxes.get(el);
    hv = { sp: d.data.all.indexOf(el) % 2 ? S.hiveYellow : S.hiveBlue, look: d.data.look };
    if (box) puff(run, box.x + 14, box.y + AP.H - 4, { n: 6, spread: 26, colour: "#d9c08a" });
    d.data.cards.pop();
    DECOR.redraw(d);
    run.later(1500, () => beesOut(d, ctx));
  }
  if (!(await run.settle(1500))) return side;
  return keeperPass(run, ctx, look, side, { hive: hv });
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.ilie || (run.ilie = { pass: 0, dir: -1 });
  const look = LOOKS.of(ctx), P = plan(ctx);
  st.pass++;
  let side = st.pass % 2 ? 1 : -1;
  if (!st.setup) {
    st.setup = true;
    const { apiary, honey } = pickCards(DECOR.forPass(run.owner), P.hives, P.honey.length);
    st.apiary = apiaryOn(run, ctx, apiary.map((c) => c.el));
    if (P.honey.length) st.honey = honeyOn(run, honey.map((c) => c.el), P.honey);
  }
  if (ctx.part === "lead") {
    // Midsummer heat builds: the beekeeper checks the hives with his smoker;
    // the child comes along every other time; on the eve a dark cloud passes.
    const cloud = P.cloud ? run.sleep(rnd(600, 2400)).then((ok) => ok && cloudPass(run, ctx, st)) : null;
    if (await run.settle(1500)) side = await keeperPass(run, ctx, look, side, { smoker: true });
    if (!run.dead && st.pass % 2 === 0 && (await run.settle(1500))) await childPass(run, ctx, look, -side);
    if (cloud) await cloud;
    if (!run.dead) await run.sleep(1200);
  } else if (ctx.part === "day") {
    // Sfântul Ilie: the chariot of fire crosses the sky (twice in a real
    // storm); the beekeeper walks the cards, then shares the first honey.
    const C = chariotPlan(ctx);
    if (!(await run.sleep(700)) || !(await chariotPass(run, ctx, st))) return;
    if (await run.settle(1500)) side = await keeperPass(run, ctx, look, side);
    if (run.dead) return;
    if (C.passes > 1 && (!(await run.sleep(rnd(500, 1200))) || !(await chariotPass(run, ctx, st)))) return;
    if (P.share && st.pass % 2 === 1) { if (!(await share(run, st)) && run.dead) return; }
    else if (await run.settle(1500)) await childPass(run, ctx, look, -side, { jar: true });
  } else {
    // The afterglow: honey jars still out; the first day a scorched trail
    // fades high in the sky; the hives go, one by one; the child eats an apple.
    if (P.scorch && !st.scorched) { st.scorched = true; scorch(run); }
    side = await carryAway(run, ctx, look, side, st);
    if (run.dead) return;
    if (await run.settle(1500)) await childPass(run, ctx, look, -side, { apple: true });
  }
}

defineSeason({
  id: "sf-ilie",
  name: "Sfântul Ilie",
  date: DATE.fixed(7, 20),
  // Snow caps only for the live self-test (it forces snowy weather to check
  // the cleanup); a real July snow is a southern-hemisphere winter: wrapped hives.
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the beekeeper", select: '[data-sf-actor="keeper"]' },
    flyby: { name: "the fire chariot", select: '[data-sf-actor="chariot"]' },
    decor: { name: "honey jars", id: "honey", min: 1 },
  },
  internals: { ART, ILIE_PAL, KEEPER, KEEPER_POSE, CHILD, CHILD_POSE, HIVE, FLOWERS, BEE, HONEY, CHARIOT, CLOUD, APPLE, PARASOL, CAR, beesFly, hiveLook, parasol, windy, chariotPlan, plan, pickCards, shareSpot, byTop, play },
});
} // end of season sf-ilie

// ==== season sf-maria (src/seasons/sf-maria.js) ====
{ // a block: names declared in this season stay local to it
// sf-maria: Sfânta Maria and Ziua Marinei, 13–17 Aug (lead-up 13–14: pilgrims set out over the cards with bundles and flowers, lanterns from dusk; signal-flag bunting goes up, a paper boat on a card; the day 15 Aug: a brig dressed in signal flags sails along the bottom of the screen with gulls, sailors wave, climb a card edge and play tug-of-war, flowers and grapes on a card; at dusk the walkers lay flowers and the ship passes far off with lit portholes; afterglow 16–17: the bunting comes down, a straw hat is hung up, swallows gather on a wire, the walkers go home)
//
// 15 August is two feasts in one: Adormirea Maicii Domnului ("Sfânta Maria
// Mare"), one of the great days of the Romanian year, and Ziua Marinei, Navy
// Day on the Black Sea coast. The sacred side is told only through ordinary
// people on a journey: walkers with bundles, flowers, a basket of grapes and,
// after dark, a lantern. Nobody sacred is shown in any form; no icons,
// churches, crosses, clergy, candles or processions with religious objects
// (the signal flags too are chosen without crosses). The festive side belongs
// to the sailors and the ship.
//
//   lead  (13–14 Aug)  pilgrims set out, always walking the same way (left to
//                      right): one or two on the first day, two or three on the
//                      second. Signal-flag bunting on 2 cards, then on 4; a
//                      paper boat sits on a card.
//   day   (15 Aug)     by day: a brig with white sails and a line of signal
//                      flags glides along a ribbon of waves at the bottom of
//                      the screen, gulls following; on the cards a sailor waves
//                      at it, or climbs a card edge like a mast, or two sailors
//                      play tug-of-war across the gap between two cards.
//                      Bunting on up to 6 cards; flowers, basil and a basket of
//                      grapes on a card.
//                      At dusk and night, the quiet beat: the walkers cross
//                      slowly with lanterns, the last one lays flowers on a
//                      card, and the ship passes far off with lit portholes.
//   after (16–17 Aug)  "after Sfânta Maria the hats are put away": a sailor
//                      walks the cards and takes the bunting down card by card;
//                      a straw hat hangs on a card corner; the paper boat is
//                      still there; swallows gather on a wire on a card top
//                      (more of them on the second day, when they also take off
//                      together and settle again), and the walkers go home
//                      (right to left), the man now bare-headed.
// Weather: wind fills the sails (the ship is faster) and makes the flags
// stream; calm heat leaves the sails slack and a rowing boat tows the ship;
// a storm reefs the sails, the ship heels and pitches, the sailor holds on;
// rain puts the sailors in oilskins and the walkers under umbrellas; fog
// hides the ship (only its ripples show) and a lighthouse on a card sweeps a
// slow, soft beam; night lights the portholes and the lanterns; cold (in
// August that is the southern hemisphere) puts the sailors in pea coats, and
// snow gives caps on the cards and snow on the hats.

// ---- art
const SM_PAL = {
  ...PAL,
  c: "#f6f6f2", m: "#f6f6f2", x: "#1d2f5e", N: "#22335f", G: "#1d2f5e", // sailor: cap, light stripe, dark stripe / band, trousers, button (= stripe)
  t: "#e8c870", T: "#b8913e", // straw
  p: "#e8609a", P: "#9a6ad0", V: "#6b3a8c", E: "#2f7a3a", // flowers, lilac, grapes, basil
  C: "#d8ceb0", h: "#7a4a28", H: "#4e2e18", j: "#2e3a4a", L: "#ffd86a", // sail shade, hull, portholes, lamp
  q: "#3d78ad", z: "#8cc4ea", Q: "#2c5f8f", // the sea
};
const OILSKIN = { ...SM_PAL, c: "#f2c230", m: "#f2c230", x: "#d39b16", N: "#d39b16", G: "#d39b16" };
const PEACOAT = { ...SM_PAL, m: "#24345e", x: "#24345e", G: "#e0b040" };
const NIGHT = { ...SM_PAL, j: "#ffd86a" }; // lit portholes
const SEA_NIGHT = { ...SM_PAL, q: "#1d3557", z: "#3c5f86", Q: "#142640", n: "#9fb4cc" };
const SEA_FOG = { ...SM_PAL, q: "#8fa6b8", z: "#c3d0da", Q: "#7b93a6", n: "#e4eaef" };
const BLK = (w) => ".".repeat(w);
const B12 = BLK(12), B10 = BLK(10);

// Snow on what sticks up (hats, caps): drawn on the outlined grid (ring:
// false), on the outline above the top pixel of each column whose top pixel
// is within the first maxRow rows, and on that pixel. (The same as in
// seasons/ziua-nationala.js: PROMOTE.)
function autoSnow(frames, maxRow) {
  return frames.map((f) => {
    const g = Array.from({ length: f.length + 2 }, () => Array(f[0].length + 2).fill("."));
    for (let x = 0; x < f[0].length; x++) {
      let y = 0;
      while (y < f.length && f[y][x] === ".") y++;
      if (y > maxRow || y >= f.length) continue;
      g[y][x + 1] = "n";
      g[y + 1][x + 1] = "n";
    }
    return g.map((r) => r.join(""));
  });
}
// A walker's six frames for cardPass / the cast: four steps (the body bobs a
// pixel on the passing step), a jump (feet tucked) and a slip (feet wide).
const walker = (body, L, blank) => [
  [blank, ...body, ...L.A], [...body, ...L.B, blank], [blank, ...body, ...L.C], [...body, ...L.B, blank],
  [...body, ...L.tuck, blank], [blank, ...body, ...L.wide],
];

// The walkers, in profile facing right (12 × 20; the child 10 × 16).
// The woman: red kerchief, embroidered white blouse, dark skirt; flowers held
// in front (they are laid down at night: WOMAN0 is without them).
const WOMAN_BODY = [
  "....rrrr....", "...rrrrrr...", "...rrssss...", "...rrssks...", "...rrssss...", "....rsss..p.",
  "...nnnnn.pyp", "..nnrnnnn.e.", "..nnnnnnnse.", "..nrnrnrn...", "..kkkkkkk...", "..krkkkrk...",
  "..kkkkkkk...", ".kkkkkkkkk..", ".krkkrkkrk..", ".nnnnnnnnn..",
];
const WOMAN_LEGS = {
  A: ["...s...s....", "..s.....s...", ".aa.....aa.."], B: ["....s.s.....", "....s.s.....", "...aa.aa...."],
  C: ["...s...s....", "...s....s...", "..aa....aa.."], tuck: ["...ss.ss....", "...aa.aa....", B12],
  wide: ["..s.....s...", ".s.......s..", "aa.......aa."],
};
const WOMAN = walker(WOMAN_BODY, WOMAN_LEGS, B12);
const WOMAN0 = walker(fr(WOMAN_BODY, { 5: "....rsss....", 6: "...nnnnn....", 7: "..nnrnnnn...", 8: "..nnnnnnns.." }), WOMAN_LEGS, B12);
// The man: straw hat, white shirt, woven bag (traistă) on his back, a walking
// stick. MAN0: bare-headed (the hat is put away after the feast).
const MAN_BODY = [
  ".....tttt...", ".....aaaa...", "....tttttt..", ".....sssk...", ".....ssss...", "......ss....",
  "....nnnnn...", "...nnnnnnn..", "..rnnnnnnsb.", ".rrynnnnn.b.", ".ryrnnnnn.b.", ".rrraaaaa.b.",
  "....wwwww.b.", "....wwwww.b.", "....ww.ww.b.", "....ww.ww.b.",
];
const MAN_LEGS = {
  A: ["...w...w..b.", "..w.....w.b.", ".aa.....aab."], B: ["....w.w...b.", "....w.w...b.", "...aa.aa..b."],
  C: ["...w...w..b.", "...w....w.b.", "..aa....aab."], tuck: ["...ww.ww..b.", "...aa.aa..b.", B12],
  wide: ["..w.....w.b.", ".w.......wb.", "aa.......ab."],
};
const MAN = walker(MAN_BODY, MAN_LEGS, B12);
const MAN0 = walker(fr(MAN_BODY, { 0: B12, 1: ".....aaa....", 2: "....aaaaa..." }), MAN_LEGS, B12);
// The child: fair hair, blue shirt, a little basket of grapes on the arm.
const KID_BODY = [
  "...yyyy...", "..yyyyyy..", "..yyssss..", "..ysssks..", "...sssss..", "...uuuu.V.",
  "..uuuuuVVV", "..uuuuusll", "..uuuuu.ll", "..kkkkk...", "..kkkkk...", "...s..s...",
];
const KID_LEGS = {
  A: ["..s...s...", ".s.....s..", "aa.....aa."], B: ["...s.s....", "...s.s....", "..aa.aa..."],
  C: ["..s...s...", "..s....s..", ".aa....aa."], tuck: ["...ss.....", "..aa.aa...", B10],
  wide: [".s.....s..", "s.......s.", "a........a"],
};
const KID = walker(KID_BODY, KID_LEGS, B10);
const LANTERN = [".kk.", "kyyk", "kLLk", "kLLk", ".kk."];

// The sailor (12 × 20): white cap with a dark band and ribbon, striped shirt,
// bell-bottoms. Letters c/m/x/N/G are recoloured by the palette: stripes,
// oilskins (rain) or a pea coat with gold buttons (cold).
// Frames: 0–3 walk, 4 jump, 5 slip, 6–7 wave, 8–9 climb, 10–11 pull, 12 hold on.
const SAILOR_BODY = [
  "....cccc....", "...cccccc...", "..xxxxxxx...", ".x..sssss...", "....sssks...", "....sssss...",
  ".....sss....", "...xxxxxx...", "..mmmmmmmmm.", "..xxxxxxGxx.", "..mmmmmmm.s.", "..xxxxxxG...",
  "..NNNNNNN...", "..NNNNNNN...", "..NNN.NNN...", "..NNN.NNN...",
];
const SAILOR_LEGS = {
  A: ["..NN...NN...", ".NN.....NN..", ".kk.....kk.."], B: ["...NN.NN....", "...NN.NN....", "...kk.kk...."],
  C: ["..NN....NN..", "..NN.....NN.", "..kk.....kk."], tuck: ["..NN..NN....", "..kk..kk....", B12],
  wide: [".NN.....NN..", "NN.......NN.", "kk.......kk."],
};
const STAND = ["...NN.NN....", "...NN.NN....", "..kkk.kkk..."];
const ARM_UP = { 2: "..xxxxxxx.s.", 3: ".x..sssss.s.", 4: "....sssks.s.", 5: "....sssss.m.", 6: ".....sss.mm.", 7: "...xxxxxxm..", 8: "..mmmmmmmm..", 9: "..xxxxxxGx..", 10: "..mmmmmmm..." };
const WAVE_A = fr(SAILOR_BODY, { ...ARM_UP, 0: "....cccc..s.", 1: "...cccccc.s." });
const WAVE_B = fr(SAILOR_BODY, { ...ARM_UP, 0: "....cccc...s", 1: "...cccccc.s.", 2: "..xxxxxxx.s." });
const CLIMB_B = fr(SAILOR_BODY, { 3: ".x..sssss.s.", 4: "....sssks.s.", 5: "....sssss.m.", 6: ".....sss.mm.", 7: "...xxxxxxm..", 8: "..mmmmmmmm..", 9: "..xxxxxxGx..", 10: "..mmmmmmm..." });
const PULL = fr(SAILOR_BODY, { 8: "..mmmmmmmm..", 9: "..xxxxxxGxss", 10: "..mmmmmmm..." });
const SAILOR = [
  ...walker(SAILOR_BODY, SAILOR_LEGS, B12),
  [B12, ...WAVE_A, ...STAND], [B12, ...WAVE_B, ...STAND],
  [B12, ...WAVE_A, "...NNNN.....", ".....NNN....", "......kk...."], [B12, ...CLIMB_B, "...NN.NN....", "...NN..NNN..", "...kk...kk.."],
  [B12, ...PULL, ".NN....NN...", "NN......NN..", "kk.......kk."], [B12, ...PULL, "..NN...NN...", ".NN.....NN..", ".kk......kk."],
  [B12, B12, B12, B12, ...SAILOR_BODY.slice(0, 12), "..NNNNNNN...", ".NNN..NNNs..", "NN.....NNs..", "kk.....kks.."],
];
const SF = { walk: 4, jump: 4, slip: 5, wave: 6, climb: 8, pull: 10, hold: 12 };

// The brig, in profile facing right (46 × 30), built from a few parts: two
// masts with three square sails each, a jib and a spanker, a hull with a row
// of portholes, and the ship "dressed overall": a line of signal flags from
// the bowsprit over both mastheads to the stern. sails: full (wind: bellied),
// normal, slack (calm heat: hanging in folds), reef (storm: top sails furled).
// Frame 1: the flags flutter.
const SHIP_W = 46, SHIP_H = 30, MASTS = [16, 30];
const SHIP_FLAGS = ["r", "y", "u", "n", "r", "y", "k", "n", "u", "y"];
function grid(w, h) { return Array.from({ length: h }, () => Array(w).fill(".")); }
const put = (g, x, y, ch) => { if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch; };
function line(x0, y0, x1, y1, every = 1) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), out = [];
  for (let i = 0; i <= n; i += every) out.push([Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n)]);
  return out;
}
function brig(sails, f) {
  const g = grid(SHIP_W, SHIP_H);
  for (const m of MASTS) for (let y = 1; y <= 21; y++) put(g, m, y, "b");
  for (const [x, y] of line(38, 21, 45, 17)) put(g, x, y, "b"); // bowsprit
  // the spanker, aft of the main mast (not in a storm)
  if (sails !== "reef") for (let y = 9; y <= 20; y++) {
    const a = 9 - Math.floor((y - 9) / 4) + (sails === "slack" ? Math.floor((y - 9) / 3) : 0);
    for (let x = a; x < MASTS[0]; x++) put(g, x, y, sails === "slack" ? ((x - a) % 3 === 1 ? "C" : "c") : x === a ? "C" : "c");
  }
  // the jib: a triangle from the fore masthead to the bowsprit
  const jib = sails === "reef" ? [[33, 14], [42, 18], [34, 20]] : sails === "slack" ? [[31, 5], [40, 19], [33, 20]] : [[31, 3], [44, 18], [33, 20]];
  const [[ax, ay], [bx, by], [cx, cy]] = jib, side = (px, py, x1, y1, x2, y2) => (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
  for (let y = 0; y < 22; y++) for (let x = 30; x < SHIP_W; x++) {
    const d1 = side(x, y, ax, ay, bx, by), d2 = side(x, y, bx, by, cx, cy), d3 = side(x, y, cx, cy, ax, ay);
    if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) put(g, x, y, sails === "slack" && (x + y) % 3 === 0 ? "C" : "c");
  }
  // square sails: [from row, to row, half width] for each mast
  for (const m of MASTS) [[4, 7, 4], [10, 14, 5], [16, 20, 6]].forEach(([y0, y1, hw], k) => {
    for (let x = m - hw - 1; x <= m + hw + 1; x++) put(g, x, y0 - 1, "b"); // the yard
    if (sails === "reef" && k < 2) { for (let x = m - hw; x <= m + hw; x++) put(g, x, y0, "C"); return; } // furled
    const low = sails === "reef" ? y0 + 2 : y1;
    for (let y = y0; y <= low; y++) {
      const t = (y - y0) / Math.max(1, low - y0);
      let a = m - hw, b = m + hw;
      if (sails === "full") b += Math.round(1.6 * Math.sin(t * Math.PI)); // the belly, forward
      if (sails === "slack") { a += Math.round(t * 1.5); b -= Math.round(t * 1.5); }
      for (let x = a; x <= b; x++) put(g, x, y, sails === "slack" ? ((x - a) % 3 === 1 ? "C" : "c") : x === a || y === low ? "C" : "c");
    }
  });
  // the hull: [from, to, colour] per row from the deck down; portholes in the white band
  [[2, 40, "a"], [2, 41, "h"], [3, 41, "n"], [3, 40, "h"], [4, 39, "h"], [5, 37, "H"], [7, 35, "H"], [9, 32, "H"]].forEach(([a, b, ch], i) => {
    for (let x = a; x <= b; x++) put(g, x, 22 + i, ch);
  });
  for (let x = 7; x <= 37; x += 4) put(g, x, 24, "j");
  for (let x = 2; x <= 6; x++) put(g, x, 21, "a"); // the raised stern
  put(g, 2, 20, "j"); // the stern lamp
  // dressed overall: flags along bowsprit → fore masthead → main masthead → stern
  let k = 0;
  for (const [x0, y0, x1, y1] of [[45, 17, 30, 0], [30, 0, 16, 0], [16, 0, 2, 19]]) for (const [x, y] of line(x0, y0, x1, y1, 2)) {
    const ch = SHIP_FLAGS[k++ % SHIP_FLAGS.length];
    put(g, x, y + 1, ch);
    if (f === 0) put(g, x, y + 2, ch);
    else put(g, x - 1, y + 1, ch);
  }
  return g.map((r) => r.join(""));
}
const SHIP = { full: [brig("full", 0), brig("full", 1)], normal: [brig("normal", 0), brig("normal", 1)], slack: [brig("slack", 0), brig("slack", 0)], reef: [brig("reef", 0), brig("reef", 1)] };

// The rowing boat that tows the ship in calm heat (26 × 9, facing right):
// the tow rope at the back, two rowers in striped shirts; frame 1: the oars back.
function rowboat(f) {
  const g = grid(26, 9);
  for (const [x, y] of line(0, 3, 6, 5)) put(g, x, y, "b");
  for (const [x, y] of line(6, 5, 12, 5)) put(g, x, y, "b");
  for (const x of [16, 21]) {
    put(g, x, 0, "c"); put(g, x + 1, 0, "c"); put(g, x, 1, "s"); put(g, x + 1, 1, "s");
    put(g, x, 2, "m"); put(g, x + 1, 2, "m"); put(g, x, 3, "x"); put(g, x + 1, 3, "x");
  }
  [[12, 25, "h"], [13, 24, "h"], [15, 22, "H"]].forEach(([a, b, ch], i) => { for (let x = a; x <= b; x++) put(g, x, 4 + i, ch); });
  for (const x of [16, 21]) for (const [ox, oy] of f ? [[-1, 3], [-2, 4], [-3, 5], [-4, 6], [-5, 7]] : [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]) put(g, x + ox, oy, "b");
  return g.map((r) => r.join(""));
}
const ROWBOAT = [rowboat(0), rowboat(1)];
// Waves: a 16 × 8 tile repeated along the bottom of the screen (no outline).
const WAVES = [
  "......nn........", "....nnzzn.......", "..zzzzqqzz....zz", "zzqqqqqqqqzzzzqq",
  "qqqqqqqqqqqqqqqq", "qqqQqqqqqqqQqqqq", "QqqqqqqQqqqqqqQq", "qQqqqqqqqqQqqqqq",
];
const GULL = [["n.....n", ".n...n.", "..nnny.", "......."], [".......", "..nnny.", ".n...n.", "n.....n"]];
const SWALLOW = ["...xx.", "..xxxr", ".xxxnn", "xx.nn.", "x...k."];
const SWALLOW_FLY = [["x.....x", ".xx.xx.", "..xxxr.", "...n..."], [".......", "..xxxr.", ".xx.xx.", "x.....x"]];

// Small things on the cards.
const PAPER_BOAT = ["....n....", "...ngn...", "..nnggn..", "nnnnnnnnn", ".gnnnnng.", "..ggggg.."];
const BASKET = ["..VVe...", ".VVVVe..", "VVVVVVe.", "llbllbll", "lbllbllb", ".llbllb.", "..llll.."];
const BOUQUET = ["......pnp.", "eeeeeepyp.", "..eeeeppyp", "......pnp."];
const BASIL = [".P.P.", "PEPEP", "EEEEE", ".EEE.", "..e..", "..e..", "..e.."];
const HAT = ["...tttt....", "..tttttt...", "..aaaaaa...", "ttttttttttt", ".TTTTTTTTT."];
const LIGHTHOUSE = [
  "...kk...", "..kLLk..", "..kLLk..", ".kkkkkk.", "..nnnn..", "..rrrr..", "..rrrr..", "..nnnn..", "..nnnn..",
  ".rrrrrr.", ".rrrrrr.", ".nnnnnn.", ".nnnnnn.", ".rrrrrr.", ".rrrrrr.", "nnnnnnnn", "aaaaaaaa",
];
// Signal flags (5 × 4), International Code patterns without crosses: Oscar
// (red/yellow diagonal), Papa (blue, white centre), November (checks), Uniform
// (red/white checks), Yankee (diagonal stripes), Bravo (red swallowtail).
const SIGNALS = {
  O: ["rrrry", "rrryy", "rryyy", "ryyyy"], P: ["uuuuu", "unnnu", "unnnu", "uuuuu"], N: ["uunnu", "uunnu", "nnuun", "nnuun"],
  U: ["rrnnr", "rrnnr", "nnrrn", "nnrrn"], Y: ["rryyr", "ryyrr", "yyrry", "yrryy"], B: ["rrrrr", "rrrr.", "rrrr.", "rrrrr"],
};
const SIGNAL_KEYS = Object.keys(SIGNALS);

const ART = {
  woman: { frames: WOMAN, pal: SM_PAL }, woman0: { frames: WOMAN0, pal: SM_PAL }, womanSnow: { frames: autoSnow(WOMAN, 3), ring: false, pal: SM_PAL },
  man: { frames: MAN, pal: SM_PAL }, man0: { frames: MAN0, pal: SM_PAL }, manSnow: { frames: autoSnow(MAN, 3), ring: false, pal: SM_PAL }, man0Snow: { frames: autoSnow(MAN0, 4), ring: false, pal: SM_PAL },
  kid: { frames: KID, pal: SM_PAL }, kidSnow: { frames: autoSnow(KID, 3), ring: false, pal: SM_PAL },
  lantern: { frames: [LANTERN], pal: SM_PAL },
  sailor: { frames: SAILOR, pal: SM_PAL }, sailorRain: { frames: SAILOR, pal: OILSKIN }, sailorCold: { frames: SAILOR, pal: PEACOAT },
  sailorSnow: { frames: autoSnow(SAILOR, 5), ring: false, pal: SM_PAL },
  shipFull: { frames: SHIP.full, pal: SM_PAL }, shipNormal: { frames: SHIP.normal, pal: SM_PAL }, shipSlack: { frames: SHIP.slack, pal: SM_PAL }, shipReef: { frames: SHIP.reef, pal: SM_PAL },
  shipFar: { frames: SHIP.normal, pal: NIGHT, scale: 1 },
  rowboat: { frames: ROWBOAT, pal: SM_PAL },
  waves: { frames: [WAVES], ring: false, pal: SM_PAL }, wavesNight: { frames: [WAVES], ring: false, pal: SEA_NIGHT }, wavesFog: { frames: [WAVES], ring: false, pal: SEA_FOG },
  gull: { frames: GULL, pal: SM_PAL }, swallow: { frames: [SWALLOW], pal: SM_PAL }, swallowFly: { frames: SWALLOW_FLY, pal: SM_PAL },
  paperBoat: { frames: [PAPER_BOAT], pal: SM_PAL }, basket: { frames: [BASKET], pal: SM_PAL }, bouquet: { frames: [BOUQUET], pal: SM_PAL }, basil: { frames: [BASIL], pal: SM_PAL },
  hat: { frames: [HAT], pal: SM_PAL }, lighthouse: { frames: [LIGHTHOUSE], pal: SM_PAL },
  ...Object.fromEntries(SIGNAL_KEYS.map((k) => [`flag${k}`, { frames: [SIGNALS[k]], pal: SM_PAL }])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Wind for the sails and the flags: 0 still (rain), 1 a breeze, 2 windy, 3 a storm.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
// The ship's sails: reefed in a storm, full in the wind, slack in calm heat
// (then a rowing boat tows it), else normal.
function sailsOf(ctx) {
  const w = windOf(ctx);
  if (w === 3) return "reef";
  if (w === 2) return "full";
  if (ctx.band === "hot" && (ctx.family === "clear" || ctx.family === "partly")) return "slack";
  return "normal";
}
// ms for the ship to cross the screen: faster in the wind, slowest when towed.
const SHIP_MS = { full: 12000, normal: 16000, reef: 14000, slack: 22000, far: 24000 };
const lampOn = (ctx) => ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog";
// The quiet beat of the day: at dusk and night.
const quiet = (ctx) => ctx.part === "day" && (ctx.phase === "dusk" || ctx.phase === "night");
// What the sailors wear: oilskins in rain, pea coats in the cold, else stripes.
function dressOf(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "oilskin";
  if (ctx.band === "cold" || ctx.band === "freezing") return "peacoat";
  return "stripes";
}
// The bunting: on how many cards; after the day, it is taken down.
function flagPlan(ctx) {
  if (ctx.part === "lead") return { max: ctx.dayIndex >= 1 ? 4 : 2, down: false };
  if (ctx.part === "day") return { max: 6, down: false };
  return ctx.dayIndex >= 1 ? { max: 0, down: false } : { max: 4, down: true };
}
// The walkers: always the same way on the way there (left to right), home
// the other way. Who walks: one or two on the first lead-up day, two or three
// on the second, three on the evening of the day, one or two going home. The
// woman (who lays the flowers) walks last.
const walkDir = (ctx) => (ctx.part === "after" ? -1 : 1);
function walkersFor(ctx, pass) {
  const odd = pass % 2 === 1;
  if (ctx.part === "lead") return ctx.dayIndex >= 1 ? (odd ? ["man", "kid", "woman"] : ["man", "woman"]) : odd ? ["woman"] : ["man", "woman"];
  if (ctx.part === "day") return ["man", "kid", "woman"];
  return odd ? ["man0"] : ["man0", "woman0"];
}
// The scene on the cards by day: wave at the ship, climb a card edge, or a
// tug-of-war across a gap (not in a storm: then they hold on).
function dayScene(ctx, pass) {
  const k = pass % 3;
  if (k === 1) return "climb";
  if (k === 2 && windOf(ctx) < 3) return "tug";
  return "wave";
}
// The swallows on the wire after the day: how many at the start of the
// window and how many it grows to (one more each sequence); on the second
// day they also take off together now and then.
const swallowsFor = (ctx) => (ctx.part !== "after" ? null : ctx.dayIndex >= 1 ? { start: 5, max: 9, fly: true } : { start: 2, max: 5, fly: false });
// Signal flags along a string of width W: centres and patterns.
function flagsAlong(W, seed = 0) {
  const n = Math.max(2, Math.floor((W - 12) / 14)), out = [];
  for (let i = 0; i < n; i++) out.push({ i, x: 2 + ((i + 0.5) * (W - 4)) / n, k: SIGNAL_KEYS[(i + seed) % SIGNAL_KEYS.length] });
  return out;
}
// How the flags hang on the string (hung by their top edge): a base angle
// (they stream to the left in the wind) and a flutter.
const FLAP = [{ base: 0, deg: 2, ms: 2600 }, { base: 0, deg: 7, ms: 1600 }, { base: 62, deg: 9, ms: 360 }, { base: 72, deg: 12, ms: 240 }];
// Two cards side by side with a gap between them (tug-of-war across it):
// about the same top, gap 6–180 px, both wide enough; the upper-most pair.
function tugPair(cards) {
  let best = null;
  for (const A of cards) for (const B of cards) {
    if (A === B || A.r - A.l < 80 || B.r - B.l < 80) continue;
    const gap = B.l - A.r;
    if (gap < 6 || gap > 180 || Math.abs(A.top - B.top) > 24) continue;
    if (!best || A.top < best.A.top - 4 || (Math.abs(A.top - best.A.top) <= 4 && gap < best.B.l - best.A.r)) best = { A, B };
  }
  return best;
}
// A card whose side edge (left when side = 1) can be climbed: tall enough,
// the edge on screen, not too low; the top-most such card.
function climbable(cards, side, vw, vh) {
  const ok = cards.filter((c) => {
    const edge = side > 0 ? c.left : c.left + c.width;
    return c.height >= 56 && c.width >= 100 && edge >= 22 && edge <= vw - 22 && c.top < vh - 110;
  });
  return ok.sort((a, b) => a.top - b.top || side * (a.left - b.left))[0] || null;
}
// The walkers never turn round: a route is cut at its first leg that goes
// the other way (the walkers then leave from the end of the last good leg).
function sameWay(legs, dir) {
  if (!legs) return null;
  const out = [];
  for (const g of legs) { if (Math.sign(g.x1 - g.x0) !== dir) break; out.push(g); }
  return out.length ? out : null;
}
// Keep a choice of cards by element: the chosen ones still measured, topped
// up with the top-most cards that pass ok, up to max. (As in ziua-nationala.)
function keepChoice(cards, chosen, max, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of cards.slice().sort((a, b) => a.top - b.top || a.left - b.left)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}

// ---- the cast: several characters on the card tops at once
// cardPass (core/70-toolkit.js) runs one character; the walkers and the
// tug-of-war need several together. The same small cast as Boboteaza's and
// Ignat's (card-tied, run.halt ends it at once with a hop-out of everyone,
// footprints and puffs in the snow caps), plus cycle() for a frame loop that
// does not start at frame 0: PROMOTE.
const PAD = 26;
// The actor names (data-sf-actor) the tests and the self-test look for.
const ACT = { sailor: { name: "sailor" }, pilgrim: { name: "pilgrim" }, brig: { name: "brig" }, gull: { name: "gull" }, rowboat: { name: "rowboat" } };
function cast(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    if (o.dress) o.dress(el);
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], speed: o.speed || 60, cycle: o.cycle || 560, strips: el.querySelectorAll("img.st") };
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  // A pause that a halt cuts short (so the hopped-out actors are removed at
  // once, not when a long pose, e.g. a wave, would have ended).
  C.wait = async (ms) => {
    const end = performance.now() + ms;
    for (;;) {
      if (C.halted || run.dead) return false;
      const left = end - performance.now();
      if (left <= 0) return true;
      if (!(await run.sleep(Math.min(left, 60)))) return false;
    }
  };
  // frame -1 = the walk cycle (frames 0–3); else that frame
  C.pose = (a, frame, dir = a.d) => C.cycle(a, frame < 0 ? 0 : frame, frame < 0 ? 4 : 1, a.cycle, dir);
  // n frames from `from`, looping every ms
  C.cycle = (a, from, n, ms, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      img.style.transform = `translateX(${-from * a.w}px)`;
      if (n > 1) a.walk.push(run.fx(img, [{ transform: `translateX(${-from * a.w}px)` }, { transform: `translateX(${-(from + n) * a.w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity }));
    });
  };
  C.swap = (a, sp) => { a.strips[0].src = sp.url; };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
  };
  C.jump = (a, x1, y1, lift, frame = SF.jump, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1400, 420 + dist * 0.7));
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    C.place(a, x, g.y, d);
    C.pose(a, SF.jump, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  C.watch = async () => { // run.halt() (scroll, resize, dialog) only flags run.halted: look every 40 ms
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs is
// null without two usable cards (the actors are then fixed to the screen).
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD, innerWidth, innerHeight, side);
  const C = cast(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
function stroll(C, a, d, ms) {
  C.pose(a, -1, d);
  return C.move(a.el, [bottomAt(a, d > 0 ? 0 : 1), bottomAt(a, d > 0 ? 1 : 0)], ms);
}
const legOf = (c) => ({ c, y: c.top - (c.cap ? 2 : 0) });

// ---- dressing the characters
const LAMP_AT = { woman: [-6, 18], woman0: [-6, 18], man: [22, 18], man0: [22, 18] }; // lantern positions (px in the sprite)
function dressWalker(run, S, kind, look, ctx) {
  return (el) => {
    if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, kind === "kid" ? -2 : 4, kind === "kid" ? -26 : -20, "umbrella");
    else if (look.acc === "snow") { const sn = S[`${kind}Snow`] || S[`${kind.replace("0", "")}Snow`]; if (sn) run.wear(el, sn, null, null, "snow"); }
    const at = LAMP_AT[kind];
    if (lampOn(ctx) && at) {
      run.glow(el.fl, 96, at[0] + S.lantern.w / 2, at[1] + S.lantern.h / 2);
      run.wear(el, S.lantern, at[0], at[1], "lantern");
    }
  };
}
const sailorSprite = (S, ctx) => S[{ oilskin: "sailorRain", peacoat: "sailorCold", stripes: "sailor" }[dressOf(ctx)]];
function dressSailor(run, S, look) {
  return (el) => {
    if (look.acc === "snow") run.wear(el, S.sailorSnow, null, null, "snow");
    if (look.glow) run.glow(el, 90, 14, 22);
  };
}

// ---- decorations
const pxImg = (sp, css = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;display:block;max-width:none;image-rendering:pixelated;${css}">`;
// Claims: one card per single-card decoration, so they do not pile up.
function claimPick(st, id, max, fits) {
  return (cards, d) => {
    const vis = keepChoice(cards, d.data.cards, max, (c) => fits(c) && (!st.claim.has(c.el) || st.claim.get(c.el) === id));
    for (const c of vis) st.claim.set(c.el, id);
    return vis;
  };
}
// Signal-flag bunting on the card tops: a string between two posts, the
// flags hung from it by their top edge, fluttering (streaming in the wind).
const BUNT_H = 20, POST = 14;
function drawFlags(box, S) {
  const D = box.data, W = box.w, ctx = box.ctx || {}, top = BUNT_H - 2 - POST, sag = 3, snow = ctx.family === "snow";
  const y = (x) => top + 4 * sag * ((x - 2) / (W - 4)) * (1 - (x - 2) / (W - 4));
  const flap = FLAP[windOf(ctx)], down = D.taking.has(box.card.el);
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<div style="position:absolute;left:${W - 2}px;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<svg width="${W}" height="${BUNT_H}" style="left:0;top:0;filter:none"><path d="M1 ${top}Q${W / 2} ${top + 2 * sag} ${W - 1} ${top}" fill="none" stroke="${snow ? "#ffffff" : "#3a2a20"}" stroke-width="${snow ? 2 : 1}"/></svg>`;
  if (down) return; // a bare string while it is being taken down
  for (const p of flagsAlong(W, Math.round(box.card.left / 7))) {
    const sp = S[`flag${p.k}`], left = Math.round(p.x - sp.w / 2), t = Math.round(y(p.x)) - 2;
    const wrap = document.createElement("div");
    wrap.className = "sm-flag";
    wrap.style.cssText = `position:absolute;left:${left}px;top:${t}px;width:${sp.w}px;height:${sp.h}px`;
    wrap.innerHTML = pxImg(sp, `left:0;top:0;transform-origin:50% 0;transform:rotate(${flap.base}deg)`);
    box.el.appendChild(wrap);
    wrap.firstChild.animate([{ transform: `rotate(${flap.base - flap.deg}deg)` }, { transform: `rotate(${flap.base + flap.deg}deg)` }],
      { duration: flap.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * flap.ms });
  }
}
function flagsDecor(run, S, st, plan) {
  return run.decorate({
    id: "flags", zone: "top", inset: 4, sink: 2, h: BUNT_H,
    data: { cards: new Set(), down: new Set(), taking: new Set() },
    pick: (cards, d) => {
      const vis = keepChoice(cards, d.data.cards, plan.max, (c) => c.width >= 100 && !st.claim.has(c.el) && !d.data.down.has(c.el));
      return vis.filter((c) => !d.data.down.has(c.el));
    },
    draw: (box) => drawFlags(box, S),
    grow: (box) => [...box.el.querySelectorAll(".sm-flag")].forEach((f, i) => f.animate([{ opacity: 0, transform: "translateY(-6px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 200 + i * 70, easing: "ease-out", fill: "backwards" })),
  });
}
// Take the bunting down on one card: the flags drop one after the other and
// the string goes. Resolves when done.
async function takeDown(run, d, el) {
  const box = d.boxes.get(el);
  if (!box || d.data.taking.has(el) || d.data.down.has(el)) return;
  const flags = [...box.el.querySelectorAll(".sm-flag")];
  d.data.taking.add(el);
  flags.forEach((f, i) => run.fx(f, [{ transform: "none", opacity: 1 }, { transform: `translateY(-4px) rotate(${i % 2 ? 20 : -20}deg)`, opacity: 1, offset: 0.25 }, { transform: `translateY(14px) rotate(${i % 2 ? 60 : -60}deg)`, opacity: 0 }],
    { duration: 520, delay: i * 90, easing: "ease-in", fill: "both" }));
  await run.sleep(flags.length * 90 + 600);
  run.fx(box.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
  await run.sleep(420);
  d.data.down.add(el);
  d.data.taking.delete(el);
  DECOR.redraw(d);
}
// One thing standing on one card (the paper boat, the offering, the lighthouse).
function standOn(run, st, id, w, h, zone, at, fits, draw, o = {}) {
  return run.decorate({
    id, zone, at, w, h, inset: o.inset != null ? o.inset : 12, sink: o.sink != null ? o.sink : 2,
    data: { cards: new Set() },
    pick: claimPick(st, id, 1, (c) => c.width >= w + 40 && fits(c)),
    draw, keep: o.keep,
    grow: (box) => box.el.animate([{ transform: "translateY(-14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}
// The paper boat rocks (more in the wind; in the rain as if in a puddle).
function paperBoatDecor(run, S, st) {
  const sp = S.paperBoat;
  return standOn(run, st, "paper-boat", sp.w, sp.h, "centre-top", 0.3, () => true, (box) => {
    const w = windOf(box.ctx), deg = [7, 4, 9, 12][w];
    box.el.innerHTML = pxImg(sp, "left:0;top:0;transform-origin:50% 100%");
    box.el.firstChild.animate([{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }], { duration: [1500, 2400, 900, 600][w], iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  });
}
// Flowers, basil and a basket of grapes, brought for the feast.
function offeringDecor(run, S, st) {
  const b = S.basket, q = S.bouquet, z = S.basil, w = b.w + q.w + z.w - 4, h = Math.max(b.h, q.h, z.h);
  return standOn(run, st, "offering", w, h, "centre-top", 0.55, () => true, (box) => {
    box.el.innerHTML = pxImg(z, `left:0;top:${h - z.h}px`) + pxImg(b, `left:${z.w - 2}px;top:${h - b.h}px`) + pxImg(q, `left:${z.w + b.w - 4}px;top:${h - q.h}px`);
  });
}
// Flowers laid on a card at night, where the walker stopped.
function laidFlowers(run, S, cardEl, at) {
  const sp = S.bouquet;
  return run.decorate({
    id: "laid-flowers", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 6, sink: 2, data: { card: cardEl },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.card),
    draw: (box) => { box.el.innerHTML = pxImg(sp, "left:0;top:0"); },
    grow: (box) => box.el.animate([{ transform: "translateY(-6px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// A straw hat hung on a card corner: summer is over.
function hatDecor(run, S, st) {
  const sp = S.hat;
  return run.decorate({
    id: "hat", zone: "top-right", w: sp.w, h: sp.h, inset: -6, sink: 6, data: { cards: new Set() },
    pick: claimPick(st, "hat", 1, (c) => c.width >= 100 && c.left + c.width < innerWidth - 8),
    draw: (box) => {
      const deg = [1, 2, 6, 9][windOf(box.ctx)];
      box.el.innerHTML = pxImg(sp, "left:0;top:0;transform-origin:85% 40%;transform:rotate(16deg)");
      box.el.firstChild.animate([{ transform: `rotate(${16 - deg}deg)` }, { transform: `rotate(${16 + deg}deg)` }], { duration: 1700, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    },
    grow: (box) => box.el.animate([{ transform: "translate(-30px,-40px) rotate(-90deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: "cubic-bezier(.3,.7,.4,1)" }),
  });
}
// The lighthouse in fog: a soft beam sweeping slowly from a card (never flashing).
function lighthouseDecor(run, S, st) {
  const sp = S.lighthouse;
  return standOn(run, st, "lighthouse", sp.w, sp.h, "top-left", null, () => true, (box) => {
    box.el.innerHTML = `<div class="sm-beam" style="position:absolute;left:${sp.w / 2}px;top:-4px;width:190px;height:26px;transform-origin:0 50%;pointer-events:none;`
      + "background:linear-gradient(90deg,rgba(255,240,190,.55),rgba(255,240,190,0));clip-path:polygon(0 42%,100% 0,100% 100%,0 58%)\"></div>" + pxImg(sp, "left:0;top:0");
    box.el.firstChild.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(-1)" }], { duration: 4800, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  }, { inset: 8, keep: () => run.ctx().family === "fog" });
}
// Swallows gathering on a wire on a card top, as on a telegraph wire before
// they leave. data.n birds now; fresh: the newest flies in.
const WIRE_H = 26;
function swallowsDecor(run, S, st, plan) {
  const sp = S.swallow;
  return run.decorate({
    id: "swallows", zone: "top", inset: 14, sink: 2, h: WIRE_H, data: { cards: new Set(), n: plan.start, fresh: -1 },
    pick: claimPick(st, "swallows", 1, (c) => c.width >= 150),
    draw: (box) => {
      const W = box.w, D = box.data, wy = WIRE_H - 2 - 16, n = Math.min(D.n, Math.floor((W - 20) / 15));
      box.el.innerHTML = `<div style="position:absolute;left:0;top:${wy - 2}px;width:2px;height:${WIRE_H - wy}px;background:#6a4a2a"></div>`
        + `<div style="position:absolute;left:${W - 2}px;top:${wy - 2}px;width:2px;height:${WIRE_H - wy}px;background:#6a4a2a"></div>`
        + `<div style="position:absolute;left:1px;top:${wy}px;width:${W - 2}px;height:1px;background:#3a2a20"></div>`;
      const slots = Array.from({ length: n }, (_, i) => Math.round(10 + ((i + 0.5) * (W - 20)) / n + ((i * 37) % 7) - 3));
      slots.forEach((x, i) => {
        const b = document.createElement("div");
        b.className = "sm-bird";
        b.style.cssText = `position:absolute;left:${x - sp.w / 2}px;top:${wy - sp.h + 3}px;width:${sp.w}px;height:${sp.h}px`;
        b.innerHTML = pxImg(sp, `left:0;top:0${i % 3 === 1 ? ";transform:scaleX(-1)" : ""}`);
        box.el.appendChild(b);
        if (i === D.fresh) b.animate([{ transform: "translate(60px,-70px)", opacity: 0 }, { transform: "translate(20px,-24px)", opacity: 1, offset: 0.6 }, { transform: "none", opacity: 1 }], { duration: 1100, easing: "ease-out" });
      });
    },
    grow: (box) => [...box.el.querySelectorAll(".sm-bird")].forEach((b, i) => b.animate([{ transform: "translate(70px,-80px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 1000, delay: 300 + i * 350, easing: "ease-out", fill: "backwards" })),
  });
}
// The swallows all take off, circle and settle again.
function swallowsFly(run, d) {
  for (const box of d.boxes.values()) [...box.el.querySelectorAll(".sm-bird")].forEach((b, i) => {
    const r = 30 + (i % 3) * 12, s = i % 2 ? 1 : -1;
    run.fx(b, [{ transform: "none" }, { transform: `translate(${s * r * 0.6}px,${-r}px)`, offset: 0.25 }, { transform: `translate(${s * r}px,${-r * 1.6}px)`, offset: 0.5 },
      { transform: `translate(${-s * r * 0.4}px,${-r}px)`, offset: 0.75 }, { transform: "none" }], { duration: 2600, delay: i * 60, easing: "ease-in-out" });
  });
}

// ---- the sea (the day): fixed to the bottom of the screen
// A ribbon of waves along the bottom of the viewport: scenery for the ship
// (no data-sf-* tag; it ignores scrolling and goes with the ship).
function seaOn(run, ctx) {
  const S = sprites(), sp = ctx.phase === "night" || ctx.phase === "dusk" ? S.wavesNight : ctx.family === "fog" ? S.wavesFog : S.waves, H = sp.h;
  const el = document.createElement("div");
  el.className = "sm-sea";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${H}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${H}px;image-rendering:pixelated"></div>`;
  run.stage.appendChild(el);
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: windOf(ctx) >= 2 ? 700 : 1600, iterations: Infinity });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "forwards" });
  return {
    el, H,
    async remove() {
      if (!run.dead) await run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.catch(() => {});
      el.remove();
    },
  };
}
// Something cruising along the sea, fixed to the screen: x by u (0 just off
// the left … 1 just off the right) with an offset in px, its bottom `sink` px
// into the waves. Uses run.fx, never run.move (a card pass may be running).
function cruise(run, el, w, h, dir, ms, o = {}) {
  const dx = o.dx || 0, lift = o.lift || 0, kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, u = dir > 0 ? t : 1 - t, bob = o.bob ? o.bob * Math.sin(t * Math.PI * 6 + (o.phase || 0)) : 0;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + dx)}px),calc(100vh - ${Math.round(h + lift + bob)}px))` };
  });
  return run.fx(el, kf, { duration: ms, easing: "linear", fill: "forwards" }).finished.then(() => true, () => false);
}
// The ship's pass: the brig on the waves (faint in fog, with ripples), gulls
// following by day, a rowing boat towing it in calm heat, far off and small
// with lit portholes at night. Resolves when it has crossed.
async function sailShip(run, ctx, dir) {
  const S = sprites(), far = quiet(ctx), fog = ctx.family === "fog", sails = sailsOf(ctx);
  const sp = far ? S.shipFar : S[`ship${sails[0].toUpperCase()}${sails.slice(1)}`], ms = SHIP_MS[far ? "far" : sails];
  const sea = seaOn(run, ctx), sink = far ? 6 : 12, lift = sea.H - sink;
  if (!(await run.sleep(500))) return void sea.el.remove();
  const el = run.actor(sp, ACT.brig.name);
  el.dataset.sfFixed = "";
  el.style.zIndex = "1";
  if (dir < 0) el.fl.style.transform = "scaleX(-1)";
  if (fog) el.sq.style.opacity = "0.16";
  else if (far) el.sq.style.opacity = "0.85";
  const flags = run.loop(el.querySelector("img.st"), sp.w, [1000, 700, 360, 240][windOf(ctx)], 2);
  // pitching (heeling over in a storm)
  const heel = sails === "reef" ? 7 : 0, pitch = sails === "reef" ? 4 : sails === "full" ? 2 : 1.2;
  run.fx(el.sq, [{ transform: `rotate(${dir * (heel - pitch)}deg)` }, { transform: `rotate(${dir * (heel + pitch)}deg)` }], { duration: sails === "reef" ? 900 : 1800, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  if (far) run.glow(el.fl, 46, sp.w * 0.55, sp.h * 0.8);
  const parts = [cruise(run, el, sp.w, sp.h, dir, ms, { lift })];
  const extras = [];
  // in calm heat: the rowing boat ahead, towing
  if (sails === "slack" && !far) {
    const rb = run.actor(S.rowboat, ACT.rowboat.name);
    rb.dataset.sfFixed = "";
    rb.style.zIndex = "1";
    if (dir < 0) rb.fl.style.transform = "scaleX(-1)";
    extras.push(rb, run.loop(rb.querySelector("img.st"), S.rowboat.w, 900, 2));
    parts.push(cruise(run, rb, S.rowboat.w, S.rowboat.h, dir, ms, { lift: sea.H - 8, dx: dir * (sp.w - 8) }));
  }
  // gulls following by day
  if (!far && !fog && sails !== "reef") for (let i = 0; i < 3; i++) {
    const g = run.actor(S.gull, ACT.gull.name);
    g.dataset.sfFixed = "";
    if (dir < 0) g.fl.style.transform = "scaleX(-1)";
    extras.push(g, run.loop(g.querySelector("img.st"), S.gull.w, 380 + i * 60, 2));
    parts.push(cruise(run, g, S.gull.w, S.gull.h, dir, ms, { lift: lift + sp.h + 6 + i * 14, dx: dir * (-30 + i * 34), bob: 6, phase: i * 2 }));
  }
  // in fog only the ripples of its bow wave are seen
  if (fog) ripples(run, sea, sp, dir, ms);
  await Promise.all(parts);
  for (const x of extras) x.cancel ? x.cancel() : x.remove();
  flags.cancel();
  el.remove();
  await sea.remove();
}
async function ripples(run, sea, sp, dir, ms) {
  const t0 = performance.now();
  for (;;) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.95 || run.dead) return;
    const u = dir > 0 ? t : 1 - t, x = u * innerWidth + (u - 1) * sp.w + sp.w * (dir > 0 ? 0.85 : 0.15);
    const r = document.createElement("div");
    r.className = "sm-ripple";
    r.style.cssText = `position:absolute;left:0;top:0;width:24px;height:6px;border:1px solid rgba(255,255,255,.75);border-radius:50%;z-index:3`;
    run.stage.appendChild(r);
    const at = `translate(${Math.round(x - 12)}px,${Math.round(innerHeight - sea.H + 2)}px)`;
    run.fx(r, [{ transform: `${at} scale(.3)`, opacity: 0.9 }, { transform: `${at} scale(2.2,1.6)`, opacity: 0 }], { duration: 1800, easing: "ease-out", fill: "forwards" }).finished.then(() => r.remove(), () => r.remove());
    if (!(await run.sleep(650))) return;
  }
}

// ---- scenes on the cards
// The walkers: one after the other along the same route, slowly. lay: the
// last walker (the woman) stops on the second card and lays her flowers.
function pilgrims(run, S, ctx, kinds, dir, lay) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, gap = 1150 / k;
  return onCards(run, dir, async (C, route) => {
    const legs = route && (sameWay(route, dir) || [{ ...route[0], x1: route[0].x0 }]);
    const as = kinds.map((kind) => C.actor(S[kind], ACT.pilgrim.name, { speed: 36 * k, cycle: 640 / k, dress: dressWalker(run, S, kind, look, ctx) }));
    if (!legs) { await Promise.all(as.map(async (a, i) => (!i || (await C.wait(i * gap))) && stroll(C, a, dir, 16000))); return; }
    await Promise.all(as.map(async (a, i) => {
      if (i && !(await C.wait(i * gap))) return false;
      if (!(await C.drop(a, legs[0], legs[0].x0, dir))) return false;
      for (let j = 0; j < legs.length; j++) {
        const g = legs[j];
        if (lay && kinds[i] === "woman" && j === Math.min(1, legs.length - 1)) {
          const mid = g.x0 + (g.x1 - g.x0) * 0.5;
          if (!(await C.walk(a, g, mid))) return false;
          C.pose(a, 1);
          if (!(await C.wait(500))) return false;
          run.fx(a.el.sq, [{ transform: "none" }, { transform: "scale(1.05,.9)", offset: 0.5 }, { transform: "none" }], { duration: 700, easing: "ease-in-out" });
          laidFlowers(run, S, g.c.el, Math.min(0.9, Math.max(0.1, (mid + a.d * 14 - g.c.left) / g.c.width)));
          C.swap(a, S.woman0);
          if (!(await C.wait(1300))) return false;
        }
        if (!(await C.walk(a, g, g.x1))) return false;
        if (j + 1 < legs.length && !(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 26 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return false;
        if (j + 1 < legs.length) C.land(a, legs[j + 1]);
      }
      return C.exit(a, dir);
    }));
  });
}
// A sailor walks the cards and stops to wave at the ship (in a storm: holds on).
function sailorWave(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, storm = windOf(ctx) === 3;
  return onCards(run, side, async (C, legs) => {
    const a = C.actor(sailorSprite(S, ctx), ACT.sailor.name, { speed: 62 * k, cycle: 480 / k, dress: dressSailor(run, S, look) });
    if (!legs) { await stroll(C, a, side, 9000); return; }
    if (!(await C.drop(a, legs[0], legs[0].x0, Math.sign(legs[0].x1 - legs[0].x0) || side))) return;
    const stop = Math.min(1, legs.length - 1);
    for (let j = 0; j < legs.length; j++) {
      const g = legs[j];
      if (j === stop) {
        if (!(await C.walk(a, g, g.x0 + (g.x1 - g.x0) * 0.5))) return;
        if (storm) {
          C.pose(a, SF.hold);
          run.fx(a.el.sq, [-6, 5, -4, 6, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 2200, easing: "ease-in-out" });
        } else C.cycle(a, SF.wave, 2, 520);
        if (!(await C.wait(2400))) return;
      }
      if (!(await C.walk(a, g, g.x1))) return;
      if (j + 1 >= legs.length) break;
      if (!(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 30 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return;
      C.land(a, legs[j + 1]);
    }
    await C.exit(a);
  });
}
// A sailor climbs the side of a card like a mast, hand over hand, swings onto
// the top, waves, and runs off.
function sailorClimb(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const c0 = climbable(DECOR.forPass(run.owner), side, innerWidth, innerHeight);
  if (!c0) return sailorWave(run, S, ctx, side);
  return onCards(run, side, async (C, legs, cards) => {
    const c = cards.find((x) => x.el === c0.el) || c0;
    const a = C.actor(sailorSprite(S, ctx), ACT.sailor.name, { speed: 62 * k, cycle: 480 / k, dress: dressSailor(run, S, look) });
    if (!legs) { await stroll(C, a, side, 9000); return; }
    const edge = side > 0 ? c.left : c.left + c.width, x = edge - side * (a.w / 2 - 5);
    const y0 = Math.min(c.top + c.height - 4, C.vh - 24, c.top + 150), y1 = c.top + 20, g = legOf(c);
    C.place(a, x, y0, side);
    C.cycle(a, SF.climb, 2, 420 / k);
    if (!(await C.move(a.el, [{ ...C.at(a, x, y0), opacity: 0 }, { ...C.at(a, x, y0), opacity: 1 }], 300))) return;
    if (!(await C.move(a.el, [C.at(a, x, y0), C.at(a, x, y1)], ((y0 - y1) / (42 * k)) * 1000))) return;
    a.y = y1;
    const top = edge + side * 26;
    if (!(await C.jump(a, top, g.y, 20, SF.jump, 520))) return;
    C.land(a, g);
    C.cycle(a, SF.wave, 2, 520, side);
    if (!(await C.wait(1800))) return;
    const end = side > 0 ? Math.min(c.l + c.width - 30, top + 120) : Math.max(c.l + 30, top - 120);
    if (!(await C.walk(a, g, end))) return;
    await C.exit(a);
  });
}
// Tug-of-war across the gap between two cards side by side: they pull, lean
// and give way in turn; the loser is pulled over the gap, then both cheer.
function tugOfWar(run, S, ctx, side) {
  const look = LOOKS.of(ctx);
  const p0 = tugPair(DECOR.forPass(run.owner));
  if (!p0) return sailorWave(run, S, ctx, side);
  return onCards(run, side, async (C, legs, cards) => {
    const A = cards.find((x) => x.el === p0.A.el) || p0.A, B = cards.find((x) => x.el === p0.B.el) || p0.B;
    const sp = sailorSprite(S, ctx), s1 = C.actor(sp, ACT.sailor.name, { dress: dressSailor(run, S, look) }), s2 = C.actor(sp, ACT.sailor.name, { dress: dressSailor(run, S, look) });
    if (!legs) { await Promise.all([stroll(C, s1, 1, 9000), C.wait(900).then((ok) => ok && stroll(C, s2, -1, 9000))]); return; }
    const gA = legOf(A), gB = legOf(B), x1 = A.r - 22, x2 = B.l + 22;
    const dropped = await Promise.all([C.drop(s1, gA, x1, 1), C.wait(300).then((ok) => ok && C.drop(s2, gB, x2, -1))]);
    if (!dropped.every(Boolean)) return;
    // the rope from hand to hand (in s1's element: it moves with him), a red rag in the middle
    const hand = 25, len = x2 - x1 - 2 * (hand - s1.w / 2);
    const rope = document.createElement("div");
    rope.style.cssText = `position:absolute;left:${hand}px;top:21px;width:${len}px;height:2px;background:#8b5a2e`;
    rope.innerHTML = `<div style="position:absolute;left:${Math.round(len / 2) - 2}px;top:0;width:4px;height:7px;background:#d63a33"></div>`;
    s1.el.appendChild(rope);
    C.cycle(s1, SF.pull, 2, 640, 1);
    C.cycle(s2, SF.pull, 2, 640, -1);
    s1.el.sq.style.transform = "rotate(-9deg)";
    s2.el.sq.style.transform = "rotate(9deg)";
    const win = Math.random() < 0.5 ? -1 : 1; // -1: the left one wins
    let off = 0;
    const room = Math.max(4, Math.min(x1 - A.l - 18, B.r - x2 - 18, 18));
    for (let i = 0; i < 9; i++) {
      const want = Math.max(-room, Math.min(room, off + (i < 6 ? (Math.random() - 0.5) * 16 : win * 6)));
      const ok = await Promise.all([C.move(s1.el, [C.at(s1, x1 + off, gA.y), C.at(s1, x1 + want, gA.y)], 420, "ease-in-out"), C.move(s2.el, [C.at(s2, x2 + off, gB.y), C.at(s2, x2 + want, gB.y)], 420, "ease-in-out")]);
      if (!ok.every(Boolean)) return;
      off = want;
      s1.x = x1 + off;
      s2.x = x2 + off;
    }
    // the loser comes over the gap, stumbling
    rope.remove();
    s1.el.sq.style.transform = s2.el.sq.style.transform = "";
    const [wnr, lsr, g] = win < 0 ? [s1, s2, gA] : [s2, s1, gB];
    if (!(await C.jump(lsr, wnr.x - win * 22, g.y, 26, SF.slip, 640))) return;
    C.land(lsr, g);
    // both cheer: two hops with a wave
    for (let i = 0; i < 2; i++) {
      C.cycle(wnr, SF.wave, 2, 300);
      const ok = await Promise.all([C.jump(wnr, wnr.x, g.y, 12, SF.wave, 380), C.jump(lsr, lsr.x, g.y, 10, SF.jump, 380)]);
      if (!ok.every(Boolean)) return;
    }
    await Promise.all([C.exit(wnr, win), C.wait(250).then((ok) => ok && C.exit(lsr, win))]);
  });
}
// After the day: a sailor walks the cards and takes the bunting down on each
// card he lands on. He starts on a card that still has bunting, so every
// pass takes some down (a route from the top-most cards could miss them all).
async function sailorTakeDown(run, S, ctx, side, flags) {
  const look = LOOKS.of(ctx);
  const hung = (c) => !!flags && !flags.dead && !!flags.boxes && flags.boxes.has(c.el) && !flags.data.taking.has(c.el) && !flags.data.down.has(c.el);
  const p = cardPass(run, { sprite: sailorSprite(S, ctx), name: "sailor", side, look, speed: 58, dress: dressSailor(run, S, look), start: hung });
  const el = run.stage.querySelector('[data-sf-actor="sailor"]');
  while (flags && !flags.dead && el && el.isConnected && !run.dead) {
    if (!run.halted && DECOR.state === "shown") {
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2;
      for (const [cel, box] of flags.boxes) if (Math.abs(r.bottom - box.card.top) < 6 && x >= box.card.l && x <= box.card.r) takeDown(run, flags, cel);
    }
    if (!(await run.sleep(120))) break;
  }
  return p;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  run.pass = (run.pass || 0) + 1;
  const pass = run.pass, side = pass % 2 ? 1 : -1;
  const st = run.sm || (run.sm = { claim: new Map() });
  if (ctx.family === "fog" && (!st.light || st.light.dead)) st.light = lighthouseDecor(run, S, st);
  if (!st.init) {
    st.init = true;
    const plan = flagPlan(ctx), sw = swallowsFor(ctx);
    if (ctx.part === "day") st.offering = offeringDecor(run, S, st);
    else st.boat = paperBoatDecor(run, S, st);
    if (ctx.part === "after") { st.hat = hatDecor(run, S, st); st.swallows = swallowsDecor(run, S, st, sw); }
    if (plan.max) st.flags = flagsDecor(run, S, st, plan);
  }
  if (ctx.part === "lead") {
    if (await run.settle(1500)) await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), false);
    return void (await run.sleep(1000));
  }
  if (ctx.part === "day") {
    const ship = sailShip(run, ctx, quiet(ctx) ? -1 : side);
    if (quiet(ctx)) {
      if (await run.settle(1500)) await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), true);
    } else if (await run.settle(1500)) {
      const scene = dayScene(ctx, pass);
      await (scene === "climb" ? sailorClimb : scene === "tug" ? tugOfWar : sailorWave)(run, S, ctx, side);
    }
    await ship;
    return void (await run.sleep(600));
  }
  // after
  const sw = swallowsFor(ctx), birds = st.swallows;
  if (birds && !birds.dead && pass > 1 && birds.data.n < sw.max) {
    birds.data.fresh = birds.data.n;
    birds.data.n++;
    DECOR.redraw(birds);
    birds.data.fresh = -1;
  }
  if (sw.fly && birds && pass % 2 === 0) run.later(4000, () => { if (!birds.dead && DECOR.state === "shown") swallowsFly(run, birds); });
  if (await run.settle(1500)) {
    if (ctx.dayIndex === 0) await sailorTakeDown(run, S, ctx, side, st.flags);
    else await pilgrims(run, S, ctx, walkersFor(ctx, pass), walkDir(ctx), false);
  }
  await run.sleep(1200);
}

defineSeason({
  id: "sf-maria",
  name: "Sfânta Maria",
  date: DATE.fixed(8, 15),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true, // snow in August: the southern hemisphere's winter
  play,
  art: ART,
  selftest: {
    part: "day",
    // Snow makes little sense for a Black Sea August, but the live self-test's
    // checks (caps, cleanup) need it; it is the southern-hemisphere winter.
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the sailor", select: '[data-sf-actor="sailor"]' },
    flyby: { name: "the brig", select: '[data-sf-actor="brig"]' },
    decor: { name: "the signal-flag bunting", id: "flags", min: 1 },
  },
  internals: {
    ART, SM_PAL, OILSKIN, PEACOAT, NIGHT, WOMAN, WOMAN0, MAN, MAN0, KID, SAILOR, SF, SHIP, SHIP_W, SHIP_H, brig, ROWBOAT, WAVES, GULL, SWALLOW, SIGNALS, SIGNAL_KEYS,
    PAPER_BOAT, BASKET, BOUQUET, BASIL, HAT, LIGHTHOUSE, LANTERN, autoSnow, sprites,
    windOf, sailsOf, SHIP_MS, lampOn, quiet, dressOf, flagPlan, walkDir, walkersFor, dayScene, swallowsFor, flagsAlong, FLAP, tugPair, climbable, sameWay, keepChoice, play,
  },
});
} // end of season sf-maria

// ==== season snowman (src/seasons/snowman.js) ====
{ // a block: names declared in this season stay local to it
// snowman: weather moment, while it snows and no holiday is on: a snowman is built up step by step on a card (a second on another card if the window is long), with snow caps; it melts when the snow stops or the window ends
//
// Stateless: nothing is remembered between windows; each window builds its
// snowmen afresh while the condition holds. The snowmen are card decorations
// (DECOR via run.decorate): they fade while the page scrolls and come back on
// the same card, re-measured, at the stage they had reached.

// ---- art: 17 × 22, built in 8 steps (base, middle, head, coal, carrot, arms, scarf, hat)
const SNOW_PAL = { ...PAL, i: "#d3deea", c: "#ee8a2c" }; // i: snow in shade, c: carrot
const ROW = ".".repeat(17);
const MAN = [
  "......kkkkk......", "......kkkkk......", "......krrrk......", "....kkkkkkkkk....", // hat
  "......nnnnn......", ".....nknnnkn.....", ".....nnnccccc....", ".....innnnni.....", // head: eyes, carrot
  ".....rrrrrrr.....", "....nnnnrrnnn....", "b..nnnnnrrnnnn..b", ".b.nnnnnknnnnn.b.", // scarf, arms, button
  "..bnnnnnnnnnnnb..", "...innnnknnnni...", "....iinnnnnii....", // middle ball
  "...nnnnnnnnnnn...", "..nnnnnnnnnnnnn..", "..nnnnnnnnnnnnn..", "..nnnnnnnnnnnnn..", // base ball
  "..innnnnnnnnnni..", "...iinnnnnnnii...", ".....iiiiiii.....",
];
// Each step, from the finished snowman backwards: take the newest piece away.
const NO_HAT = fr(MAN, { 0: ROW, 1: ROW, 2: ROW, 3: ROW });
const NO_SCARF = fr(NO_HAT, { 8: "......nnnnn......", 9: "....nnnnnnnnn....", 10: "b..nnnnnnnnnnn..b" });
const NO_ARMS = fr(NO_SCARF, { 10: "...nnnnnnnnnnn...", 11: "...nnnnnknnnnn...", 12: "...nnnnnnnnnnn..." });
const NO_NOSE = fr(NO_ARMS, { 6: ".....nnnnnnn....." });
const NO_COAL = fr(NO_NOSE, { 5: ".....nnnnnnn.....", 11: "...nnnnnnnnnnn...", 13: "...innnnnnnnni..." });
const NO_HEAD = fr(NO_COAL, { 4: ROW, 5: ROW, 6: ROW, 7: ROW, 8: ROW });
const BASE = fr(NO_HEAD, { 9: ROW, 10: ROW, 11: ROW, 12: ROW, 13: ROW, 14: ROW });
const STAGES = [BASE, NO_HEAD, NO_COAL, NO_NOSE, NO_ARMS, NO_SCARF, NO_HAT, MAN];
const ART = { snowman: { frames: STAGES, pal: SNOW_PAL } };
const sprites = lazyArt(ART);

const STEP_MS = 1600;
const snowing = (run) => run.ctx().family === "snow";

// One snowman: a decoration on card c (by its element, so it follows the card
// through re-measuring), at a fraction `at` along its top edge.
function snowmanOn(run, c, at) {
  const sp = sprites().snowman;
  return run.decorate({
    id: "snowman", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { stage: 0, card: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.style.overflow = "hidden";
      box.el.style.transformOrigin = "50% 100%";
      box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.stage * sp.w}px)">`;
    },
    // Melting: it sinks and spreads into the snow, then is gone.
    leave: (g) => Promise.all([...g.querySelectorAll(".db")].map((el) => run.fx(el, [{ transform: "scale(1,1)", opacity: 1 }, { transform: "scale(1.25,.2)", opacity: 0 }], { duration: 1400, easing: "ease-in", fill: "forwards" }).finished)),
    keep: () => snowing(run),
  });
}

// Add the pieces one by one, with a little pop and a puff of snow each time.
async function build(run, d) {
  const sp = sprites().snowman;
  for (let s = 0; s < STAGES.length; s++) {
    if (d.dead || !snowing(run)) return false;
    d.data.stage = s;
    for (const box of d.boxes.values()) {
      box.el.firstChild.style.transform = `translateX(${-s * sp.w}px)`;
      run.fx(box.el, [{ transform: "scale(1.1,.9)" }, { transform: "scale(1,1)" }], { duration: 280, easing: "ease-out" });
      puff(run, box.x + box.w / 2, box.y + box.h - 4, { parent: d.g, n: 5, spread: 22 });
    }
    if (!(await run.sleep(STEP_MS))) return false;
  }
  return true;
}

// A card for the next snowman: wide enough, in the upper part of the screen,
// not one that already has a snowman; one of the top four at random.
function pickCard(cards, used) {
  const ok = cards.filter((c) => c.width >= 120 && !used.has(c.el) && c.top < innerHeight * 0.75).sort((a, b) => a.top - b.top || a.left - b.left);
  return ok.length ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}

// One sequence: build the next snowman (the first always; a second one if
// at least 25 s of the window are left), otherwise the snowmen give a little
// hop and the sequence rests.
async function snowman(run, ctx) {
  const st = run.snowmen || (run.snowmen = []);
  if (ctx.family !== "snow") return;
  const room = st.length === 0 || (st.length < 2 && run.left() > 25000);
  if (room) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), c = cards.length >= 2 ? pickCard(cards, new Set(st.map((d) => d.data.card))) : null;
    if (!c) { await run.sleep(3000); return; }
    const d = snowmanOn(run, c, 0.3 + Math.random() * 0.4);
    if (d.dead) return;
    st.push(d);
    await build(run, d);
    return;
  }
  for (const d of st) for (const box of d.boxes.values()) run.fx(box.el, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
  await run.sleep(3000);
}

defineSeason({
  id: "snowman",
  name: "Snowman",
  weather: (ctx) => ctx.family === "snow",
  snowCaps: true,
  play: snowman,
  art: ART,
  selftest: {
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "snowman", id: "snowman", min: 1 },
  },
  internals: { MAN, STAGES, SNOW_PAL, ART, sprites, pickCard, STEP_MS },
});
} // end of season snowman

// ==== season unu-iunie (src/seasons/unu-iunie.js) ====
{ // a block: names declared in this season stay local to it
// unu-iunie: 1 Iunie, Ziua Copilului (Children's Day): 30–31 May a girl runs the cards with a kite that will not lift (on the 31st it hops up for a moment) while chalk drawings appear on the cards; 1 June the kite flies high on its string, a boy blows soap bubbles (or eats an ice cream in the heat), balloons are tied to card corners and a girl hops a hopscotch; 2–3 June a caught balloon slowly deflates, the kite lies stuck on a card with its tail hanging, the chalk fades, a boy rides a scooter and on the 3rd the girl fetches her kite
//
// Children's Day is a public holiday in Romania: no school, a day of play
// outdoors. Three children (original characters, no names) tell it:
//   - the kite girl (brown pigtails with red bows, pink T-shirt);
//   - the bubble boy (dark hair, green T-shirt), who also rides the scooter;
//   - the hopscotch girl (blonde ponytail, light blue T-shirt).
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 30–31 May: the kite girl runs the card tops dragging a kite that
//     flops and bumps behind her; on the 31st it hops into the air for a
//     moment and falls back. Chalk drawings appear on the cards (a sun and a
//     flower; on the 31st also a hopscotch and a rainbow).
//   day 1 June: the kite flies high above her on its string (it sways with
//     her as she runs); the bubble boy stands on a card and blows soap
//     bubbles that drift up and pop on card edges (in the heat he eats an ice
//     cream in between); balloons are tied to two card corners and bob; the
//     hopscotch girl hops along the hopscotch squares and back; a heart is
//     added to the chalk.
//   after 2–3 June: one balloon caught on a card corner, softer on the 2nd,
//     limp on the 3rd; the kite lies stuck on a card top with its tail
//     hanging over the edge; the chalk fades (a lot more on the 3rd); the boy
//     rides his scooter over the cards; on the 3rd the kite girl comes back,
//     picks up her kite and leaves cheering.
// Weather and daylight (weatherOf()): wind (windy conditions) → the kite
// soars and pulls her along (hurry), the balloons strain sideways, the
// bubbles blow away sideways; hot and still → the kite droops, the ice cream
// melts and drips; rain → raincoats and rubber boots, an umbrella, no
// bubbles: the hopscotch girl jumps from puddle to puddle, the chalk washes
// away at once; storm → the kite is reeled in, she hurries, the children
// shelter under a card's bottom edge; night (and dusk) → the kite glows with
// a lit tail, fireflies over the cards, sparklers instead of bubbles; fog →
// the kite vanishes into the fog and only the string shows; cold (the
// southern-hemisphere winter, or a cold snap) → coats and hats, the bubbles
// freeze into little spheres that fall and roll along the card.
//
// The children walking the cards use the toolkit's cardPass; the hopscotch,
// the puddles and fetching the kite are short visits to one card (visit(),
// the same rules: card-tied, a scroll / resize / dialog ends it with a
// hop-out, no cards → a cardPass stroll along the bottom edge). Everything
// that stays on the cards is a decoration (run.decorate).

// ---- small pixel helpers (local; PROMOTE candidates, christmas has the same)
const blankRows = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Pixels [[x, y, ch], …] on top of rows.
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// Template letters → colours: { H: "k", … } (unknown capitals: clear).
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));
// A straight 1-px line from (x0, y0) to (x1, y1) on a w × h grid, sagging by
// `sag` px in the middle (a string).
function line(w, h, x0, y0, x1, y1, ch, sag = 0) {
  const g = blankRows(w, h).map((r) => [...r]), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 + 1;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t));
    if (g[y] && x >= 0 && x < w) g[y][x] = ch;
  }
  return g.map((r) => r.join(""));
}

// ---- art: palette (on top of the shared PAL)
const IJ_PAL = {
  ...PAL,
  p: "#ff7eb6", // pink
  m: "#b98cf0", // lilac
  c: "#ff9a3c", // orange
  f: "#ffd23f", // bright yellow (raincoat, balloon)
  i: "#8fdc63", // light green
  j: "#f7a1c4", // strawberry ice cream
  t: "#fff1b0", // warm light (the lit kite tail, sparks)
  h: "#6fc3f2", // soap bubble
  x: "#7cc4f5", // puddle
  z: "#3f8fd8", // puddle, deep
  q: "#55505e", // kite string
  // chalk on the card tops: strong enough on a white or a dark card
  1: "#ff5fa2", 2: "#f4b400", 3: "#3aa0ff", 4: "#35b85a", 5: "#ff7a2f", 6: "#a46cf5",
};

// ---- the children, 12 × 15, facing right. Template letters: H hair, X bow,
// C top, A arm (skin in a T-shirt, the sleeve in a coat), L shorts / skirt,
// K legs (skin, trousers or rubber boots), B shoes, R hat or hood, Z scarf.
// The front hand is at (10, 8) of the upper body (row 9 of a frame).
const W12 = ".".repeat(12);
const KID_UP = [
  "...HHHHH....",
  "..HHHHHHH...",
  "..HHHsssss..",
  "..HHsssskss.",
  "..HHssssss..",
  "...Hsssss...",
  "....CCCC....",
  "...CCCCCCC..",
  "..ACCCCCCAs.",
  "..sCCCCCC...",
  "...LLLLLL...",
];
const HAIR = {
  pigtails: { 2: ".XHHHsssss..", 3: ".HHHsssskss.", 4: ".HHHssssss..", 5: "X..Hsssss..." },
  short: {},
  ponytail: { 1: ".XHHHHHHH...", 2: "HHHHHsssss..", 3: "H.HHsssskss.", 4: "...Hssssss.." },
};
const HAT = { 0: "...RRRRR....", 1: "..RRRRRRR...", 2: "..RRRRRRRR..", 6: "...ZZZZZ...." };
const HOOD = { 0: "...RRRRR....", 1: "..RRRRRRR...", 2: "..RRRsssss..", 3: "..RRsssskss.", 4: "..RRssssss..", 5: "...Rsssss..." };
const SWING = { 8: "..CCCCCCCAs.", 9: "..sACCCCC..." }; // the arms swung the other way
const ARMS_UP = { 6: ".s..CCCC..s.", 7: ".ACCCCCCCA..", 8: "...CCCCCC...", 9: "...CCCCCC..." };
const ARMS_OUT = { 8: "sACCCCCCCAs.", 9: "...CCCCCC..." };
const KL = {
  a: ["..KK....KK..", ".KK......KK.", ".BB......BBB"],
  b: ["...KK..KK...", "...KK...KK..", "..BB....BBB."],
  pass: ["....KKKK....", "....KKK.....", "....KK......", "....BBB....."],
  stand: ["...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
  jump: ["..KK...KK...", ".BB.....BB..", W12],
  slip: [".KK......KK.", "KK........KK", "BB........BB"],
};
// Frames: walk 1–4, jump (arms up), slip (arms out), stand, cheer (arms up).
function kid(hair, outfit) {
  const head = outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {};
  const up = (rows) => fr(fr(fr(KID_UP, HAIR[hair] || {}), head), rows || {});
  return [
    [W12, ...up(), ...KL.a],
    [...up(), ...KL.pass],
    [W12, ...up(SWING), ...KL.b],
    [...up(SWING), ...KL.pass],
    [W12, ...up(ARMS_UP), ...KL.jump],
    [W12, ...up(ARMS_OUT), ...KL.slip],
    [W12, ...up(), ...KL.stand],
    [W12, ...up(ARMS_UP), ...KL.stand],
  ];
}
const STAND = 6, CHEER = 7, JUMP = 4;
// Colours per child and outfit (summer, coat, rain).
const KIDS = {
  kite: { hair: "pigtails",
    summer: { H: "a", X: "r", C: "p", A: "s", L: "u", K: "s", B: "n" },
    coat: { H: "a", X: "r", C: "c", A: "c", L: "c", K: "u", B: "k", R: "r", Z: "n" },
    rain: { H: "a", C: "f", A: "f", L: "f", K: "r", B: "r", R: "f" } },
  bubble: { hair: "short",
    summer: { H: "k", C: "e", A: "s", L: "l", K: "s", B: "r" },
    coat: { H: "k", C: "u", A: "u", L: "u", K: "a", B: "k", R: "f", Z: "r" },
    rain: { H: "k", C: "v", A: "v", L: "v", K: "f", B: "f", R: "v" } },
  hop: { hair: "ponytail",
    summer: { H: "y", X: "m", C: "g", A: "s", L: "p", K: "s", B: "k" },
    coat: { H: "y", X: "m", C: "p", A: "p", L: "p", K: "k", B: "k", R: "m", Z: "n" },
    rain: { H: "y", C: "p", A: "p", L: "p", K: "e", B: "e", R: "p" } },
};
const OUTFITS = ["summer", "coat", "rain"];
const kidFrames = (who, outfit) => tint(kid(KIDS[who].hair, outfit), KIDS[who][outfit]);

// The boy on his scooter, 17 × 16: four push frames (the free foot pushes
// back), a jump frame and a wobble frame. Deck, two wheels, the handlebar
// post in front of him and his hands on the bar.
function scooter(outfit) {
  const map = KIDS.bubble[outfit], body = tint([fr(fr(KID_UP, outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {}), { 8: "..ACCCCCCAAs", 9: "..sCCCCCC..." })], map)[0];
  const deck = ".....kkkkkkkkkk..", wheels = "....kn.......kn..", post = [[14, 3], [14, 4], [14, 5], [14, 6], [14, 7], [14, 8], [14, 9], [14, 10], [14, 11], [14, 12], [14, 13]];
  const K = map.K, B = map.B;
  const legs = [ // the standing leg on the deck, the pushing leg
    [[6, 12, K], [6, 13, B], [7, 13, B], [4, 12, K], [3, 13, K], [2, 14, B], [3, 14, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [5, 12, K], [5, 13, K], [4, 14, B], [5, 14, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [7, 12, K], [8, 12, K], [8, 13, B], [9, 13, B]],
    [[6, 12, K], [6, 13, B], [7, 13, B], [5, 12, K], [4, 13, K], [3, 14, B], [4, 14, B]],
  ];
  const frame = (l, dy = 0) => {
    let g = stamp(blankRows(17, 16), body.map((r) => r), 1, 1 + dy);
    g = dots(g, post.map(([x, y]) => [x, y, "k"]).concat([[13, 3, "k"], [15, 3, "k"], [12, 9 + dy, "s"], [13, 9 + dy, "s"]]));
    g = dots(g, l);
    g[14] = deck.split("").map((ch, x) => (ch !== "." ? ch : g[14][x])).join("");
    g[15] = wheels;
    return g;
  };
  return [frame(legs[0]), frame(legs[1]), frame(legs[2]), frame(legs[3]), frame(legs[2], -1), frame(legs[0])];
}

// The bubble boy on his card (a decoration), 17 × 15: holding the wand down,
// blowing (the wand at his mouth), holding an ice cream, licking it, holding
// a sparkler (two spark frames), blowing in the cold (cheeks).
function poser(outfit) {
  const f = kidFrames("bubble", outfit), base = padTo(f[STAND], 17);
  // the front arm raised to the mouth (rows 8–10 of a frame = rows 7–9 of the upper body)
  const up = padTo(tint([fr(kid("short", outfit)[STAND], { 8: "...CCCCCCAs.", 9: "..ACCCCCC...", 10: "..sCCCCCC..." })], KIDS.bubble[outfit])[0], 17);
  const wandDown = dots(base, [[11, 8, "b"], [12, 7, "b"], [12, 5, "h"], [13, 4, "h"], [14, 5, "h"], [13, 6, "h"]]);
  const blow = dots(up, [[11, 7, "b"], [11, 6, "b"], [12, 5, "h"], [13, 4, "h"], [14, 5, "h"], [13, 6, "h"], [9, 5, "k"]]);
  const cone = (g, lick) => dots(g, [[11, 8, "l"], [11, 7, "l"], [12, 7, "l"], [11, 6, "j"], [12, 6, "j"], [11, 5, "j"], [12, 5, "w"], ...(lick ? [[10, 5, "j"]] : [])]);
  const iceHold = cone(base, false), iceLick = cone(up, true);
  const spark = (k) => dots(base, [[11, 8, "a"], [12, 7, "a"], [13, 6, "a"], [14, 5, "y"], ...(k ? [[15, 4, "t"], [13, 4, "t"], [15, 6, "t"]] : [[14, 3, "t"], [16, 5, "t"], [14, 4, "y"]])]);
  return [wandDown, blow, iceHold, iceLick, spark(0), spark(1)];
}
const POSE = { WAND: 0, BLOW: 1, ICE: 2, LICK: 3, SPARK: 4 };

// The children sheltering under a card in a storm, 30 × 12: three crouched
// kids side by side, the reeled-in kite under the first one's arm.
function huddle(outfit) {
  const crouch = (who) => {
    const up = tint([fr(fr(KID_UP, HAIR[KIDS[who].hair] || {}), outfit === "rain" ? HOOD : outfit === "coat" ? HAT : {})], KIDS[who][outfit])[0];
    const m = KIDS[who][outfit];
    return [...up.slice(0, 9), up[9].replace(/s(?=[^s]*$)/, m.A === "s" ? "s" : m.A), `..${m.K}${m.K}${m.K}..${m.K}${m.K}${m.K}..`.replace(/\./g, "."), `.${m.B}${m.B}${m.B}....${m.B}${m.B}${m.B}.`];
  };
  let g = blankRows(32, 12);
  g = stamp(g, crouch("hop"), 20, 1);
  g = stamp(g, crouch("bubble"), 10, 1);
  g = stamp(g, crouch("kite"), 0, 1);
  return [g];
}

// ---- the kite: a diamond with spars (13 × 13), its tail (7 × 12, two
// wiggle frames; a lit one for the night), and the strings (no outline).
const KITE = [
  "......b......",
  ".....rby.....",
  "....rrbyy....",
  "...rrrbyyy...",
  "..rrrrbyyyy..",
  ".rrrrrbyyyyy.",
  "bbbbbbbbbbbbb",
  ".uuuuubnnnnn.",
  "..uuuubnnnn..",
  "...uuubnnn...",
  "....uubnn....",
  ".....ubn.....",
  "......b......",
];
const KITE_BRIDLE = [6, 6]; // where the string is tied
const TAIL = [
  ["...q...", "....q..", "...rqr.", "....q..", "...q...", "..q....", ".fqf...", "..q....", "...q...", "....q..", "...eqe.", "...q..."],
  ["...q...", "..q....", ".rqr...", "..q....", "...q...", "....q..", "...fqf.", "....q..", "...q...", "..q....", ".eqe...", "..q...."],
];
const TAIL_LIT = TAIL.map((f) => f.map((r) => r.replace(/[ref]/g, "t")));
// Lying on the ground behind her (lead): the tail trailing flat, 14 × 3.
const TAIL_FLAT = ["..r.....f...e.", "qqqqqqqqqqqqqq", ".r.....f...e.."];
// Strings, on the outlined grid of the kite rig (see KITE_RIG below).
const RIG = { w: 26, h: 30 }; // the flying string: hand (bottom right) → bridle (top left)
const STRING_FLY = [line(RIG.w, RIG.h, 0, 0, RIG.w - 1, RIG.h - 1, "q", 1)];
const STRING_DRAG = [line(16, 4, 15, 0, 0, 1, "q", 2)];

// ---- balloons: 7 × 9 in five colours, a softer and a limp one (after),
// and their strings (no outline).
const BALLOON = ["..XXX..", ".XXXXX.", "XXnXXXX", "XnXXXXX", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];
const BALLOON_SOFT = [".......", "..XXX..", ".XXXXX.", "XnXXXXX", "XXXXXXX", ".XXXXXX", "..XXXX.", "...XX..", "...X..."];
const BALLOON_LIMP = [".......", ".......", ".......", "..XX...", ".XXXX..", ".XXXXX.", "..XXXX.", "...XX..", "...X..."];
const BALLOON_COLOURS = ["r", "f", "u", "e", "p"];
const balloonFrames = (shape) => BALLOON_COLOURS.map((c) => shape.map((r) => r.replace(/X/g, c)));
const BSTRING = [Array.from({ length: 16 }, (_, y) => { const x = 4 + Math.round(Math.sin(y / 2.5)); return ".".repeat(x) + "q" + ".".repeat(8 - x); })];

// ---- soap bubbles: 6 × 6 (two shimmer frames), a frozen one, a pop.
const BUBBLE = [
  ["..hh..", ".h..h.", "h.n..h", "h....h", ".h..h.", "..hh.."],
  ["..hh..", ".h..h.", "h..n.h", "h....h", ".h..h.", "..hh.."],
];
const FROZEN = [["..gg..", ".gnng.", "gngggg", "gggggg", ".gggg.", "..gg.."]];

// ---- chalk drawings on the card tops, flat on the ground (seen at a low
// angle: wide and short), drawn without an outline. 6 rows high.
// Digits 1–6 for the hopscotch, 3 × 4.
const DIGITS = [
  [".3.", "33.", ".3.", "333"], ["33.", "..3", ".3.", "333"], ["333", ".33", "..3", "333"],
  ["3.3", "3.3", "333", "..3"], ["333", "33.", "..3", "33."], [".33", "3..", "333", "333"],
];
// The hopscotch: six boxes in a row, 37 × 6; HOP_SQUARES: the boxes' centres (art px).
const HOPSCOTCH = (() => {
  const rows = ["3".repeat(37), ...Array.from({ length: 4 }, () => Array.from({ length: 37 }, (_, x) => (x % 6 === 0 ? "3" : ".")).join("")), "3".repeat(37)];
  let g = rows;
  DIGITS.forEach((dg, k) => { g = stamp(g, dg.map((r) => r.replace(/3/g, "6")), 6 * k + 2, 1); });
  return g;
})();
const HOP_SQUARES = [3, 9, 15, 21, 27, 33];
const CHALK = {
  sun: ["..2...2...2..", "...2222222...", "2.225222522.2", "..222222222..", "...2255522...", "..2...2...2.."],
  flower: ["..66.66....", ".6662666...", "..66.66.44.", "....4..44..", "....4.4....", "....44....."],
  hopscotch: HOPSCOTCH,
  rainbow: ["....1111111....", "..11555555511..", ".1552222222551.", "152244444442251", "152433333334251", "1524.......4251"],
  heart: [".11...11.", "1111.1111", "111111111", ".1111111.", "..11111..", "....1...."],
};
const CHALK_KINDS = ["sun", "flower", "hopscotch", "rainbow", "heart"];
const chalkFrames = (k) => [padTo(CHALK[k], Math.max(...CHALK[k].map((r) => r.length)))];

// A puddle on a card top (rain), 14 × 3, two ripple frames.
const PUDDLE = [["...xxxxxxxx...", ".xxzzxxxxzzxx.", "xxxxxxxxxxxxxx"], ["..xxxxxxxxxx..", ".xzzxxxxxxzzx.", "xxxxxxxxxxxxxx"]];
// A melted ice-cream splat, 6 × 2.
const SPLAT = [[".jjjj.", "jjjjjj"]];

const IJ = (frames, o = {}) => ({ frames, pal: IJ_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(KIDS).flatMap((who) => OUTFITS.map((o) => [`${who}-${o}`, IJ(kidFrames(who, o))]))),
  ...Object.fromEntries(OUTFITS.flatMap((o) => [[`scooter-${o}`, IJ(scooter(o))], [`poser-${o}`, IJ(poser(o))], [`huddle-${o}`, IJ(huddle(o))]])),
  kite: IJ([KITE]), tail: IJ(TAIL), tailLit: IJ(TAIL_LIT), tailFlat: IJ([TAIL_FLAT], { ring: false }),
  stringFly: IJ(STRING_FLY, { ring: false }), stringDrag: IJ(STRING_DRAG, { ring: false }),
  balloon: IJ(balloonFrames(BALLOON)), balloonSoft: IJ(balloonFrames(BALLOON_SOFT)), balloonLimp: IJ(balloonFrames(BALLOON_LIMP)),
  bstring: IJ(BSTRING, { ring: false }),
  bubble: IJ(BUBBLE, { ring: false }), frozen: IJ(FROZEN),
  ...Object.fromEntries(CHALK_KINDS.map((k) => [`chalk-${k}`, IJ(chalkFrames(k), { ring: false })])),
  puddle: IJ(PUDDLE, { ring: false }), splat: IJ(SPLAT, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan: which beat on which day, what the weather changes (pure;
// the unit tests pin it down)
const windy = (condition) => condition === "windy" || condition === "windy-variant";
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain", storm = f === "storm", fog = f === "fog";
  const cold = ctx.band === "freezing" || ctx.band === "cold" || f === "snow";
  const hot = ctx.band === "hot", warm = hot || ctx.band === "warm";
  const night = ctx.phase === "night", lit = night || ctx.phase === "dusk";
  const wind = windy(ctx.condition) && !wet && !storm;
  return {
    outfit: wet || storm ? "rain" : cold ? "coat" : "summer",
    wet, storm, fog, cold, hot, night, lit, wind,
    droop: hot && !wind, // a hot, still day: the kite hangs low
    kite: storm ? "reeled" : wet ? "none" : "fly", // reeled in for the storm; left at home in the rain
    umbrella: wet,
    boy: storm || wet ? null : night ? "sparkler" : "bubbles", // the bubble boy's card
    ice: warm && !cold && !wet && !storm && !night, // an ice cream in the heat
    melt: hot && !wind,
    freeze: cold, // the bubbles freeze into spheres that roll
    puddles: wet || storm,
    wash: wet || storm, // the chalk washes away at once
    fireflies: night && !wet && !storm && !cold,
    shelter: storm,
  };
}
const LEAD_CHALK = [["sun", "flower"], ["sun", "flower", "hopscotch", "rainbow"]];
const ALL_CHALK = CHALK_KINDS;
function plan(ctx) {
  const w = weatherOf(ctx), part = ctx.part, i = Math.max(0, Math.min(1, ctx.dayIndex || 0));
  const p = { part, i, w, chalk: [], fresh: [], fade: 1, balloons: 0, caught: null, stuck: false, kite: null, show: ["kite"] };
  if (part === "lead") {
    p.chalk = LEAD_CHALK[i];
    p.fresh = i ? ["hopscotch", "rainbow"] : ["sun", "flower"];
    p.kite = w.kite === "fly" ? (i || w.wind ? "hop" : "drag") : w.kite; // it will not lift (31 May: for a moment)
  } else if (part === "day") {
    p.chalk = ALL_CHALK;
    p.fresh = ["heart"];
    p.balloons = 2;
    p.kite = w.kite === "fly" ? (w.wind ? "soar" : w.droop ? "droop" : "fly") : w.kite;
    p.show = ["kite", "hop"];
  } else {
    p.chalk = ALL_CHALK;
    p.fade = i ? 0.3 : 0.6;
    p.caught = i ? "limp" : "soft";
    p.stuck = true;
    p.kite = w.kite === "fly" ? "carry" : w.kite;
    p.show = i ? ["fetch", "scooter"] : ["scooter"];
  }
  if (w.storm) p.show = ["kite", "rest"]; // everyone runs for shelter
  return p;
}

// ---- cards
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 100) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Which card gets what (by card element): the hopscotch on a wide card,
// the boy at the top-left of another, the other drawings spread over the
// rest, balloons on two top-right corners, the caught balloon and the stuck
// kite on two more. Pure on the card list.
function cast(cards) {
  const all = upperCards(cards), tall = all.filter((c) => (c.height || 0) >= 50);
  const U = tall.length >= 2 ? tall : all; // not on a thin strip (a header, the weather strip): it would cover its text
  if (U.length < 2) return null;
  const wide = U.filter((c) => c.width >= 190);
  const hop = wide.find((c) => c !== U[0]) || wide[0] || null;
  const rest = U.filter((c) => c !== hop);
  const boy = rest[0] || U[0];
  const others = rest.length ? rest : U;
  const chalk = [];
  ["sun", "flower", "rainbow", "heart"].forEach((kind, k) => {
    const c = others[k % others.length], n = Math.floor(k / others.length);
    chalk.push({ el: c.el, kind, frac: [0.62, 0.32, 0.8][n % 3] });
  });
  if (hop) chalk.push({ el: hop.el, kind: "hopscotch", frac: 0.5 });
  const balloons = [U[0], U[Math.min(U.length - 1, 2)]].filter((c, k, a) => a.indexOf(c) === k).map((c) => c.el);
  const caught = U[1].el;
  const stuck = (U.slice(0, 4).filter((c) => c.el !== caught && c.width >= 140).sort((a, b) => b.width - a.width)[0] || U[0]).el;
  return { hop: hop && hop.el, boy: boy.el, chalk, balloons, caught, stuck };
}
const cardOf = (run, el) => DECOR.forPass(run.owner).find((c) => c.el === el) || null;

// ---- decorations
// One frame of a strip in a clip window (for decorations).
const frameHtml = (sp, f, cls = "", extra = "") => `<div class="${cls}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden;${extra}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;transform:translateX(${-f * sp.w}px)"></div>`;
const showFrame = (box, sel, sp, f) => { const img = box.el.querySelector(`${sel} img`); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };

// The chalk drawings: flat on the card tops, in the top band of the card
// (inside its padding). data.spots = [{ el, kind, frac }]; data.fade = how
// faint (the afterglow); data.washed once the rain took them.
function chalkFor(run, spots, p) {
  const S = sprites();
  const d = run.decorate({
    id: "chalk", zone: "top", h: 12, inset: 0, sink: 14,
    data: { spots, fade: p.fade, fresh: p.fresh, washed: false },
    pick: (cards, dd) => (dd.data.washed ? [] : cards.filter((c) => dd.data.spots.some((s) => s.el === c.el))),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const sp = S[`chalk-${s.kind}`], left = Math.round(Math.max(16, Math.min(box.w - sp.w - 16, s.frac * box.w - sp.w / 2)));
        s.x = box.x + left; // viewport px of its left edge (the hopscotch visit needs it)
        return `<div data-chalk="${s.kind}" style="position:absolute;left:${left}px;top:0;width:${sp.w}px;height:${sp.h}px;opacity:${box.data.fade};transform-origin:0 50%"><img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="position:absolute;left:0;top:0"></div>`;
      }).join("");
    },
    // today's drawings are drawn stroke by stroke (they grow from the left)
    grow: (box) => box.el.querySelectorAll("[data-chalk]").forEach((el, k) => {
      if (!box.data.fresh.includes(el.dataset.chalk)) return;
      run.fx(el, [{ transform: "scaleX(0)", opacity: 0 }, { transform: "scaleX(.05)", opacity: box.data.fade, offset: 0.05 }, { transform: "scaleX(1)", opacity: box.data.fade }], { duration: 1800, delay: 600 + k * 900, easing: "steps(9, end)", fill: "backwards" });
    }),
  });
  return d;
}
// Rain: the chalk runs and is gone (a few blue-tinted drips, then nothing).
async function washChalk(run, d) {
  if (!d || d.dead || d.data.washed || !(await run.sleep(1600)) || d.dead) return;
  for (const box of d.boxes.values()) box.el.querySelectorAll("[data-chalk]").forEach((el) => {
    run.fx(el, [{ opacity: d.data.fade, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(3px)" }], { duration: 2400, easing: "ease-in", fill: "forwards" });
    const r = el.getBoundingClientRect();
    for (let k = 0; k < 3; k++) run.later(300 + k * 500, () => puff(run, r.left + Math.random() * r.width, r.bottom, { parent: d.g, n: 3, spread: 10, colour: "#9fd3f7", ms: 500 }));
  });
  if (!(await run.sleep(2500)) || d.dead) return;
  d.data.washed = true;
  DECOR.redraw(d);
}

// Balloons tied to a card's top-right corner, three in a fan, bobbing on
// their strings; in the wind they strain sideways.
const BALLOON_BOX = { w: 18, h: 52 };
function balloonHtml(S, shape, colour, k) {
  const b = S[shape];
  return `<div class="bl" data-k="${k}" style="position:absolute;left:0;top:0;width:${BALLOON_BOX.w}px;height:${BALLOON_BOX.h}px;transform-origin:50% 100%">`
    + `<img alt="" src="${S.bstring.url}" width="${S.bstring.w}" height="${S.bstring.h}" style="position:absolute;left:0;top:20px">`
    + frameHtml(b, colour) + `</div>`;
}
function balloonsFor(run, els, w) {
  const S = sprites();
  return run.decorate({
    id: "balloons", zone: "top-right", w: BALLOON_BOX.w, h: BALLOON_BOX.h, inset: 4, sink: 2,
    data: { els },
    pick: (cards, d) => cards.filter((c) => d.data.els.includes(c.el)),
    draw(box) {
      const off = box.i * 2;
      box.el.innerHTML = [0, 1, 2].map((k) => balloonHtml(S, "balloon", (k + off) % BALLOON_COLOURS.length, k)).join("");
      const fan = [-20, 2, 22], lean = w.wind ? 28 : 0;
      box.el.querySelectorAll(".bl").forEach((el, k) => {
        const a = fan[k] + lean, sw = w.wind ? 7 : 4;
        run.fx(el, [{ transform: `rotate(${a - sw}deg)` }, { transform: `rotate(${a + sw}deg)` }, { transform: `rotate(${a - sw}deg)` }], { duration: (w.wind ? 900 : 2600) + k * 340, iterations: Infinity, easing: "ease-in-out" });
      });
    },
    grow: (box) => box.el.querySelectorAll(".bl").forEach((el, k) => run.fx(el.lastElementChild, [{ transform: "translateY(30px) scale(.3)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 700, delay: k * 220, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" })),
  });
}
// The afterglow: one balloon left, caught on a card's corner: softer on the
// 2nd (it leans), limp on the 3rd (it hangs down over the edge).
function caughtFor(run, el, stage, w) {
  const S = sprites(), shape = stage === "limp" ? "balloonLimp" : "balloonSoft";
  return run.decorate({
    id: "caught-balloon", zone: "top-right", w: BALLOON_BOX.w, h: BALLOON_BOX.h, inset: 0, sink: 2,
    data: { el },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw(box) {
      box.el.innerHTML = balloonHtml(S, shape, 0, 0);
      const a = stage === "limp" ? 128 : 34, sw = w.wind ? 9 : 3;
      run.fx(box.el.firstChild, [{ transform: `rotate(${a - sw}deg)` }, { transform: `rotate(${a + sw}deg)` }, { transform: `rotate(${a - sw}deg)` }], { duration: w.wind ? 1100 : 4200, iterations: Infinity, easing: "ease-in-out" });
    },
  });
}
// The kite after the day: stuck on a card top, tilted, its tail hanging over
// the card's right edge (it flutters in the wind). data.taken once fetched.
function stuckFor(run, el, w) {
  const S = sprites(), k = S.kite, t = S.tail;
  return run.decorate({
    id: "stuck-kite", zone: "top-right", w: k.w, h: k.h - 6, inset: 8, sink: 3,
    data: { el, taken: false },
    pick: (cards, d) => (d.data.taken ? [] : cards.filter((c) => c.el === d.data.el)),
    draw(box) {
      box.el.innerHTML = `<div class="tl" style="position:absolute;left:${box.w - 2}px;top:${box.h - 8}px;width:${t.w}px;height:${t.h}px;overflow:hidden;transform-origin:50% 0"><img alt="" src="${t.url}" width="${t.w * t.n}" height="${t.h}" style="position:absolute;left:0;top:0"></div>`
        + `<img class="kt" alt="" src="${k.url}" width="${k.w}" height="${k.h}" style="position:absolute;left:0;top:-2px;transform:rotate(-58deg);transform-origin:50% 60%">`;
      const tl = box.el.querySelector(".tl");
      run.loop(tl.firstChild, t.w, w.wind ? 400 : 1600, 2);
      if (w.wind) run.fx(tl, [{ transform: "rotate(-18deg)" }, { transform: "rotate(-34deg)" }, { transform: "rotate(-18deg)" }], { duration: 700, iterations: Infinity });
    },
  });
}

// The bubble boy on his card (top-left): blows bubbles, eats an ice cream in
// the heat, holds a sparkler at night. data.mode: bubbles | ice | sparkler.
function boyFor(run, el, w, mode) {
  const S = sprites(), sp = S[`poser-${w.outfit}`];
  return run.decorate({
    id: "bubble-boy", zone: "top-left", w: sp.w, h: sp.h, inset: 14, sink: 2,
    data: { el, mode, frame: mode === "sparkler" ? POSE.SPARK : POSE.WAND, melt: 0 },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw(box) {
      const dd = box.data, lit = dd.mode === "sparkler";
      box.el.innerHTML = (lit ? `<div class="glow" style="width:70px;height:70px;left:${sp.w - 44}px;top:-24px"></div>` : "")
        + (dd.melt ? `<img class="sp" alt="" src="${S.splat.url}" width="${S.splat.w}" height="${S.splat.h}" style="left:${sp.w - 20}px;top:${sp.h - 5}px;transform:scaleX(${Math.min(1.6, 0.6 + dd.melt * 0.15).toFixed(2)})">` : "")
        + frameHtml(sp, dd.frame, "kid");
      if (lit) run.fx(box.el.querySelector(".kid img"), [{ transform: `translateX(${-POSE.SPARK * sp.w}px)` }, { transform: `translateX(${-(POSE.SPARK + 2) * sp.w}px)` }], { duration: 260, easing: "steps(2)", iterations: Infinity });
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-26px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "cubic-bezier(.4,1.6,.6,1)" }),
  });
}
const boyBox = (d) => (d && !d.dead && DECOR.state === "shown" ? d.boxes.values().next().value || null : null);
function boyPose(d, f) {
  const box = boyBox(d);
  d.data.frame = f;
  if (box) showFrame(box, ".kid", sprites()[`poser-${box.ctx ? weatherOf(box.ctx).outfit : "summer"}`], f);
}
// Cards whose bottom edge a bubble rising from (x, y) to height y1 would
// touch first: it pops there.
function popAt(cards, x, y, y1) {
  let best = y1;
  for (const c of cards) {
    const b = c.top + (c.height || 0);
    if (x >= c.l && x <= c.r && b < y - 8 && b > best) best = b;
  }
  return best;
}
// One soap bubble from the wand: it drifts up (sideways in the wind) with a
// wobble and pops on a card's bottom edge or in the air. In the cold it
// freezes into a little sphere that falls back onto the card and rolls.
function bubble(run, d, w, x, y, cardTop) {
  const S = sprites(), sp = w.freeze ? S.frozen : S.bubble, el = document.createElement("div");
  el.className = "db";
  el.style.cssText = `left:0;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  d.g.appendChild(el);
  if (sp.n > 1) run.loop(el.firstChild, sp.w, 700, 2);
  const at = (X, Y, extra = "") => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(Y - sp.h / 2)}px)${extra}` });
  let kf, ms, end;
  if (w.freeze) {
    const up = 26 + Math.random() * 30, dx = 14 + Math.random() * 18, roll = 30 + Math.random() * 50, floor = cardTop - sp.h / 2 + 1;
    kf = [at(x, y), { ...at(x + dx * 0.5, y - up), offset: 0.3 }, { ...at(x + dx, floor), offset: 0.55 }, { ...at(x + dx + roll * 0.8, floor, " rotate(300deg)"), offset: 0.9 }, { ...at(x + dx + roll, floor, " rotate(380deg)"), opacity: 0 }];
    ms = 3600;
  } else {
    const rise = 90 + Math.random() * 150, drift = (w.wind ? 140 + Math.random() * 120 : 20 + Math.random() * 70) * (Math.random() < 0.8 ? 1 : -1);
    const y1 = Math.max(KEEP.y + sp.h / 2, popAt(DECOR.cards, x + drift * 0.6, y, y - rise)); // never up into the weather strip or the header (the keep-clear zone)
    end = { x: x + drift, y: y1 };
    kf = Array.from({ length: 7 }, (_, k) => { const t = k / 6; return at(x + drift * t + Math.sin(t * 9) * 6, y + (y1 - y) * t); });
    ms = (w.wind ? 2000 : 3200) + Math.random() * 1400;
  }
  run.fx(el, kf, { duration: ms, easing: w.freeze ? "linear" : "ease-out", fill: "forwards" }).finished.then(() => {
    if (end && el.isConnected && !d.dead) puff(run, end.x, end.y, { parent: d.g, n: 6, spread: 16, colour: "#dff6ff", ms: 380 });
    el.remove();
  }, () => el.remove());
}
// The boy's loop for the whole window: bubbles (a breath, two or three
// bubbles), or the ice cream (licks; drips and a growing splat when hot and
// still), or the sparkler (sparks).
async function boyLoop(run, d, w) {
  while (!run.dead && !d.dead) {
    const box = boyBox(d), mode = d.data.mode;
    if (box && mode === "bubbles") {
      boyPose(d, POSE.BLOW);
      if (!(await run.sleep(420))) return;
      const b = boyBox(d);
      if (b) for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) run.later(k * 160, () => { const bb = boyBox(d); if (bb) bubble(run, d, w, bb.x + 30, bb.y + 12, bb.y + bb.h - 2); });
      if (!(await run.sleep(300))) return;
      boyPose(d, POSE.WAND);
      if (!(await run.sleep(900 + Math.random() * 700))) return;
    } else if (box && mode === "ice") {
      boyPose(d, POSE.LICK);
      if (!(await run.sleep(380))) return;
      boyPose(d, POSE.ICE);
      const b = boyBox(d);
      if (b && w.melt) {
        const x = b.x + 24, y0 = b.y + 18, y1 = b.y + b.h - 3, drip = document.createElement("div");
        drip.className = "pt";
        drip.style.background = IJ_PAL.j;
        d.g.appendChild(drip);
        run.fx(drip, [{ transform: `translate(${x}px,${y0}px)` }, { transform: `translate(${x}px,${y1}px)` }], { duration: 520, easing: "ease-in", fill: "forwards" }).finished.then(() => {
          drip.remove();
          if (d.dead || !boyBox(d)) return;
          d.data.melt++;
          DECOR.redraw(d);
        }, () => drip.remove());
      }
      if (!(await run.sleep(w.melt ? 900 : 1300))) return;
    } else if (box && mode === "sparkler") {
      for (let k = 0; k < 3; k++) puff(run, box.x + 31, box.y + 12, { parent: d.g, n: 4, spread: 22, colour: k % 2 ? "#fff1b0" : "#ffd23f", ms: 360 });
      if (!(await run.sleep(300))) return;
    } else if (!(await run.sleep(400))) return;
  }
}
// Fireflies over a few cards at night: soft green-yellow lights that drift and blink.
function firefliesFor(run, cards) {
  const els = upperCards(cards).slice(0, 3).map((c) => c.el);
  return run.decorate({
    id: "fireflies", zone: "top", h: 46, inset: 10, sink: 0,
    data: { els },
    pick: (list, d) => list.filter((c) => d.data.els.includes(c.el)),
    draw(box) {
      box.el.innerHTML = "";
      for (let k = 0; k < 3; k++) {
        const f = document.createElement("div"), x = 10 + Math.random() * (box.w - 20), y = 6 + Math.random() * 30;
        f.className = "pt";
        f.style.cssText = `background:#efff8a;box-shadow:0 0 5px 2px rgba(220,255,120,.65);transform:translate(${x}px,${y}px)`;
        box.el.appendChild(f);
        const dx = (Math.random() - 0.5) * 40, dy = (Math.random() - 0.5) * 16;
        run.fx(f, [{ transform: `translate(${x}px,${y}px)`, opacity: 0.2 }, { transform: `translate(${x + dx}px,${y + dy}px)`, opacity: 1, offset: 0.5 }, { transform: `translate(${x}px,${y}px)`, opacity: 0.2 }], { duration: 2600 + Math.random() * 2000, iterations: Infinity, easing: "ease-in-out" });
      }
    },
  });
}
// Puddles on a few cards in the rain (they ripple); the hopscotch girl
// jumps into them. data.spots = [{ el, frac }].
function puddlesFor(run, spots) {
  const sp = sprites().puddle;
  return run.decorate({
    id: "puddles", zone: "top", h: sp.h, inset: 0, sink: 3,
    data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(14, Math.min(box.w - sp.w - 14, s.frac * box.w - sp.w / 2)));
        s.x = box.x + left + sp.w / 2;
        return frameHtml(sp, 0, "pd", `left:${left}px`);
      }).join("");
      box.el.querySelectorAll(".pd img").forEach((img, k) => run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 900 + k * 130, easing: "steps(2)", iterations: Infinity }));
    },
    grow: (box) => box.el.querySelectorAll(".pd").forEach((el) => run.fx(el, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1200, easing: "ease-out" })),
  });
}
// The storm: the three children shelter under a card's bottom edge, the
// kite rolled up with them; they peek out now and then.
function shelterCard(cards) {
  const U = upperCards(cards);
  let best = null, gap = -1;
  for (const c of U) {
    const b = c.top + (c.height || 0);
    if (b > innerHeight - 30) continue;
    const below = cards.filter((k) => k !== c && k.top >= b - 2 && k.l < c.r - 40 && k.r > c.l + 40).reduce((m, k) => Math.min(m, k.top - b), 1e4);
    if (below > gap) { gap = below; best = c; }
  }
  return best;
}
function shelterFor(run, w) {
  const all = DECOR.forPass(run.owner), c = all.length >= 2 ? shelterCard(all) : null;
  if (!c) return null;
  const sp = sprites()[`huddle-${w.outfit}`];
  return run.decorate({
    id: "shelter", zone: "bottom", h: sp.h, inset: 0, sink: -1,
    data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const left = Math.round(Math.max(8, box.w * 0.3 - sp.w / 2));
      box.el.innerHTML = `<img class="hd" alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="left:${left}px;transform-origin:50% 0">`;
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}

// ---- the kite on the kite girl: a rig in her mirrored layer (it turns with
// her), pivoting at her front hand. Modes: drag (bumping on the ground
// behind her), hop (drag, lifting for a moment now and then), fly / soar /
// droop (high on its string, swaying), reeled / carry (rolled up on her back).
const HAND = [23, 21]; // px in the girl's sprite box (front hand)
function rig(run, el, mode, w) {
  const S = sprites(), k = S.kite, wrap = document.createElement("div");
  wrap.className = "kr";
  wrap.style.cssText = `position:absolute;left:0;top:0;width:${el.style.width};height:${el.style.height};transform-origin:${HAND[0]}px ${HAND[1]}px`;
  el.fl.insertBefore(wrap, el.fr);
  const img = (sp, x, y, extra = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="left:${x}px;top:${y}px;${extra}">`;
  const tailSp = w.lit ? S.tailLit : S.tail, fade = w.fog ? "opacity:.1;" : "";
  // flying: string from the hand up to the bridle, the kite, its tail
  const sx = HAND[0] - (S.stringFly.w - 1), sy = HAND[1] - (S.stringFly.h - 1), bx = sx + 1, by = sy + 1;
  const kx = bx - 15, ky = by - 15, tx = kx + 15 - 9, ty = ky + 27 - 3;
  const fly = `<div class="kf">${img(S.stringFly, sx, sy)}`
    + (w.lit ? `<div class="glow" style="width:64px;height:64px;left:${bx - 32}px;top:${by - 32}px"></div>` : "")
    + `<div class="tl" style="position:absolute;left:${tx}px;top:${ty}px;width:${tailSp.w}px;height:${tailSp.h}px;overflow:hidden;${fade}">${img(tailSp, 0, 0)}</div>`
    + `<div class="kk" style="position:absolute;left:${kx}px;top:${ky}px;width:${k.w}px;height:${k.h}px;transform-origin:15px 15px;${fade}">${img(k, 0, 0)}</div></div>`;
  if (mode === "fly" || mode === "soar" || mode === "droop") {
    wrap.innerHTML = fly;
    const base = mode === "soar" ? 14 : mode === "droop" ? -34 : 0, sw = mode === "soar" ? 9 : mode === "droop" ? 2 : 5;
    // how high the swinging kite reaches above her frame (the keep-clear rule, core/40-cards.js)
    let top = 0;
    for (const a of [base - sw, base, base + sw]) for (const [x, y] of [[kx, ky], [kx + k.w, ky], [kx, ky + k.h], [kx + k.w, ky + k.h]]) {
      const r = (a * Math.PI) / 180, dx = x - HAND[0], dy = y - HAND[1];
      top = Math.min(top, HAND[1] + dx * Math.sin(r) + dy * Math.cos(r) - 4);
    }
    el.dataset.sfReach = String(Math.ceil(-top));
    run.fx(wrap, [{ transform: `rotate(${base - sw}deg)` }, { transform: `rotate(${base + sw}deg)` }, { transform: `rotate(${base - sw}deg)` }], { duration: mode === "soar" ? 1300 : mode === "droop" ? 3800 : 2400, iterations: Infinity, easing: "ease-in-out" });
    run.fx(wrap.querySelector(".kk"), [{ transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-7deg)" }], { duration: mode === "soar" ? 700 : 1700, iterations: Infinity, easing: "ease-in-out" });
    run.loop(wrap.querySelector(".tl img"), tailSp.w, mode === "soar" ? 300 : 650, 2);
    return wrap;
  }
  if (mode === "drag" || mode === "hop") {
    // dragged: a short sagging string back to the kite tumbling on the ground, its tail flat behind
    const ex = HAND[0] - (S.stringDrag.w - 1), gx = ex + 1, gy = HAND[1] + 2;
    wrap.innerHTML = `<div class="kd">${img(S.stringDrag, ex, HAND[1] - 1)}${img(S.tailFlat, gx - 15 - S.tailFlat.w + 6, 28)}`
      + `<div class="lift" style="position:absolute;left:${gx - 15}px;top:${gy - 15}px;width:${k.w}px;height:${k.h}px"><div class="kk" style="position:absolute;inset:0;transform:rotate(-45deg);transform-origin:15px 15px">${img(k, 0, 0)}</div></div></div>`
      + `<div class="kf" style="opacity:0">${img(S.stringFly, sx, sy)}</div>`;
    const kk = wrap.querySelector(".kk");
    run.fx(kk, [{ transform: "rotate(-45deg) translateY(0)" }, { transform: "rotate(-30deg) translateY(-5px)", offset: 0.35 }, { transform: "rotate(-52deg) translateY(0)", offset: 0.7 }, { transform: "rotate(-45deg) translateY(0)" }], { duration: 430, iterations: Infinity });
    return wrap;
  }
  // reeled in / carried: rolled up on her back
  wrap.innerHTML = `<div class="kk" style="position:absolute;left:-8px;top:-2px;width:${k.w}px;height:${k.h}px;transform:rotate(-24deg)">${img(k, 0, 0)}</div>`;
  return wrap;
}
// The kite hops into the air for a moment and flops back (the second lead-up day).
function liftKite(run, wrap) {
  const lift = wrap && wrap.querySelector(".lift");
  if (!lift || !lift.isConnected) return;
  const ms = 1700, dx = -20, dy = -64;
  run.fx(lift, [{ transform: "translate(0,0)" }, { transform: `translate(${dx * 0.7}px,${dy}px)`, offset: 0.42 }, { transform: `translate(${dx}px,${dy + 6}px)`, offset: 0.6 }, { transform: "translate(0,0)", offset: 0.92 }, { transform: "translate(0,0)" }], { duration: ms, easing: "ease-in-out" });
  run.fx(lift.firstChild, [{ transform: "rotate(-45deg)" }, { transform: "rotate(0deg)", offset: 0.42 }, { transform: "rotate(10deg)", offset: 0.6 }, { transform: "rotate(-80deg)", offset: 0.92 }, { transform: "rotate(-45deg)" }], { duration: ms, easing: "ease-in-out", composite: "replace" });
  const str = wrap.querySelector(".kd > img"), flyStr = wrap.querySelector(".kf");
  run.fx(str, [{ opacity: 1 }, { opacity: 0, offset: 0.2 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], { duration: ms });
  run.fx(flyStr, [{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: 1, offset: 0.6 }, { opacity: 0, offset: 0.75 }, { opacity: 0 }], { duration: ms });
}

// ---- a visit to one card (the hopscotch, the puddles, fetching the kite):
// drop onto card c from above at the side the child enters from, run the
// script, then jump off the screen. Same rules as cardPass: card-tied, a
// scroll / resize / dialog ends it with a hop-out (run.halt cancels the
// running move; we look at run.halted after every step). PROMOTE candidate.
async function visit(run, o) {
  const c = o.card, sp = o.sprite, w = sp.w, h = sp.h, el = run.actor(sp, o.name);
  el.dataset.sfTied = "";
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const y = c.top - (c.cap ? 2 : 0);
  let x = o.side > 0 ? c.l + 16 : c.r - 16, d = o.side, walk = [];
  const at = (X, Y) => ({ transform: `translate(${Math.round(X - w / 2)}px,${Math.round(Y - h + 2)}px)` });
  const pose = (frame, dir = d) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    d = dir;
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => { if (frame < 0) walk.push(run.loop(img, w, o.cycle || 480, 4)); else img.style.transform = `translateX(${-frame * w}px)`; });
  };
  const live = () => !run.halted && !run.dead;
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const V = {
    el, card: c, y,
    get x() { return x; },
    get d() { return d; },
    pose,
    squash,
    walkTo: async (x1, speed = o.speed || 70) => {
      const dir = Math.sign(x1 - x) || d, ms = (Math.abs(x1 - x) / speed) * 1000;
      if (ms < 30) return live();
      pose(-1, dir);
      const ok = await run.move(el, [at(x, y), at(x1, y)], ms);
      x = x1;
      pose(STAND, dir);
      return ok && live();
    },
    hop: async (x1, lift = 14, ms = 420) => {
      pose(JUMP, Math.sign(x1 - x) || d);
      const x0 = x, kf = Array.from({ length: 7 }, (_, i) => { const t = i / 6; return at(x0 + (x1 - x0) * t, y - lift * 4 * t * (1 - t)); });
      const ok = await run.move(el, kf, ms, "linear");
      x = x1;
      if (ok) { squash(); pose(STAND); }
      return ok && live();
    },
    wait: async (ms) => {
      for (let t = 0; t < ms; t += 80) if (!(await run.sleep(Math.min(80, ms - t))) || !live()) return false;
      return true;
    },
  };
  run.halted = false;
  run.tied = true;
  try {
    pose(JUMP, d);
    let ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok && live()) { squash(); pose(STAND); ok = await o.script(V); }
    if (ok && live()) {
      const vw = innerWidth, kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8, X = x + ((d > 0 ? vw + w : -w) - x) * t; return at(X, y + 100 * t - 90 * 4 * t * (1 - t)); });
      pose(JUMP, d);
      ok = await run.move(el, kf, Math.min(1400, 420 + Math.abs(kf.length) * 90));
    }
    if (run.halted && !run.dead) {
      pose(JUMP, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
    return ok;
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
}

// ---- the beats
const side = (run) => (run.ijSide = -(run.ijSide || -1));
const kidSprite = (who, w) => sprites()[`${who}-${w.outfit}`];
function lookOf(ctx, w) {
  const look = LOOKS.of(ctx);
  if (w.wind) look.hurry = true; // the kite pulls her along
  if (look.acc === "snow" || look.acc === "shades") look.acc = null; // the children have their own looks
  if (w.storm) look.acc = null; // she holds the kite, the hood is up: no umbrella in the gusts
  return look;
}
// The kite girl along the cards.
async function kitePass(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w);
  let wrap = null;
  const pass = cardPass(run, {
    sprite: kidSprite("kite", w), name: "kite-girl", side: side(run), look, speed: p.kite === "drag" || p.kite === "hop" ? 84 : 74,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: p.kite === "none" ? 80 : 0 });
      if (p.kite && p.kite !== "none") wrap = rig(run, el, p.kite, w);
    },
  });
  if (p.kite === "hop") {
    // a lift now and then (more often in the wind)
    for (const t of w.wind ? [1800, 4200, 6800] : [2600, 6200]) run.later(t, () => { if (!run.halted && wrap && wrap.isConnected) liftKite(run, wrap); });
  }
  return pass;
}
// The hopscotch girl: hops along the hopscotch squares and back; in the rain
// she jumps from puddle to puddle in her boots, under her umbrella.
async function hopVisit(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w), sd = side(run);
  const fallback = () => cardPass(run, { sprite: kidSprite("hop", w), name: "hop-girl", side: sd, look, dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 }) });
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 });
  if (w.puddles) {
    const pd = run.ijPuddles, spots = pd && !pd.dead ? pd.data.spots : [];
    const el = spots.length && spots[0].el, c = el && cardOf(run, el);
    if (!c || spots[0].x == null) return fallback();
    const xs = spots.filter((s) => s.el === el && s.x != null).map((s) => s.x).sort((a, b) => a - b);
    return visit(run, {
      sprite: kidSprite("hop", w), name: "hop-girl", card: c, side: 1, dress,
      script: async (V) => {
        for (const px of xs) {
          if (!(await V.walkTo(px - 22))) return false;
          if (!(await V.hop(px, 18, 480))) return false;
          puff(run, px, V.y - 2, { n: 12, spread: 46, colour: "#8fd0ff", ms: 520 });
          if (!(await V.wait(380))) return false;
          V.pose(CHEER);
          if (!(await V.wait(300))) return false;
        }
        return V.walkTo(Math.min(c.r - 16, V.x + 30));
      },
    });
  }
  const ch = run.ijChalk, spot = ch && !ch.dead && !ch.data.washed && ch.data.spots.find((s) => s.kind === "hopscotch");
  const c = spot && spot.x != null && cardOf(run, spot.el);
  if (!c) return fallback();
  const xs = HOP_SQUARES.map((a) => spot.x + a * 2);
  return visit(run, {
    sprite: kidSprite("hop", w), name: "hop-girl", card: c, side: 1, dress,
    script: async (V) => {
      if (!(await V.walkTo(xs[0] - 20))) return false;
      if (!(await V.wait(350))) return false;
      const dust = (x) => puff(run, x, V.y - 1, { n: 4, spread: 14, colour: IJ_PAL[3], ms: 360 });
      for (const x of xs) { if (!(await V.hop(x, 12, 360))) return false; dust(x); }
      V.pose(JUMP, -V.d); // turn round on the last square
      if (!(await V.hop(xs[xs.length - 1], 16, 360))) return false;
      for (const x of xs.slice(0, -1).reverse()) { if (!(await V.hop(x, 12, 360))) return false; dust(x); }
      V.pose(CHEER);
      if (!(await V.wait(600))) return false;
      V.pose(STAND, 1);
      return true;
    },
  });
}
// The scooter ride (the afterglow).
function scooterPass(run, ctx, p) {
  const w = p.w, look = lookOf(ctx, w);
  look.acc = null; // both hands on the bar
  return cardPass(run, { sprite: sprites()[`scooter-${w.outfit}`], name: "scooter", side: side(run), look, speed: 118, cycle: 640, dress: (el) => LOOKS.dress(run, el, look, { glow: 90 }) });
}
// The last day: the kite girl comes back for her kite, picks it up, cheers.
async function fetchVisit(run, ctx, p) {
  const st = run.ijStuck, w = p.w, look = lookOf(ctx, w);
  const box = st && !st.dead && !st.data.taken ? st.boxes.values().next().value : null, c = box && cardOf(run, st.data.el);
  if (!c) return kitePass(run, ctx, { ...p, kite: "none" });
  const kx = box.x + box.w / 2;
  const ok = await visit(run, {
    sprite: kidSprite("kite", w), name: "kite-girl", card: c, side: 1, speed: 80,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], glow: 80 }),
    script: async (V) => {
      if (!(await V.walkTo(Math.max(c.l + 18, kx - 26)))) return false;
      if (!(await V.wait(500))) return false;
      st.data.taken = true;
      DECOR.redraw(st);
      rig(run, V.el, "carry", w);
      puff(run, kx, V.y - 10, { n: 8, spread: 30, colour: "#fff3b0" });
      V.pose(CHEER);
      if (!(await V.hop(V.x, 14, 380))) return false;
      V.pose(CHEER);
      if (!(await V.hop(V.x, 14, 380))) return false;
      return V.wait(400);
    },
  });
  if (ok) run.ijFetched = true;
  return ok;
}
// A storm sequence without a pass: they peek out from their shelter.
async function rest(run) {
  const d = run.ijShelter;
  for (let k = 0; k < 3; k++) {
    if (d && !d.dead) for (const box of d.boxes.values()) run.fx(box.el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
    if (!(await run.sleep(2600))) return false;
  }
  return true;
}

// The decorations of the window, made on its first sequence.
function setScene(run, p) {
  if (run.ijScene) return;
  run.ijScene = true;
  const all = DECOR.forPass(run.owner), K = all.length >= 2 ? cast(all) : null, w = p.w;
  if (!K) return;
  const spots = K.chalk.filter((s) => p.chalk.includes(s.kind));
  if (spots.length) {
    run.ijChalk = chalkFor(run, spots, p);
    if (w.wash) washChalk(run, run.ijChalk);
  }
  if (w.puddles) {
    const U = upperCards(all), pc = (K.hop && U.find((c) => c.el === K.hop)) || U[0];
    run.ijPuddles = puddlesFor(run, [{ el: pc.el, frac: 0.3 }, { el: pc.el, frac: 0.72 }, ...U.filter((c) => c !== pc).slice(0, 2).map((c) => ({ el: c.el, frac: 0.55 }))]);
  }
  if (p.balloons) run.ijBalloons = balloonsFor(run, K.balloons, w);
  if (p.part === "day" && w.boy) {
    run.ijBoy = boyFor(run, K.boy, w, w.boy === "sparkler" ? "sparkler" : "bubbles");
    boyLoop(run, run.ijBoy, w);
  }
  if (p.caught) run.ijCaught = caughtFor(run, K.caught, p.caught, w);
  if (p.stuck) run.ijStuck = stuckFor(run, K.stuck, w);
  if (w.fireflies) run.ijFlies = firefliesFor(run, all);
}

// ---- one sequence
async function ziuaCopilului(run, ctx) {
  const p = plan(ctx);
  run.ijPass = (run.ijPass || 0) + 1;
  if (!(await run.settle(1500))) return;
  setScene(run, p);
  // the boy: bubbles, and an ice cream every other sequence in the heat
  const boy = run.ijBoy;
  if (boy && !boy.dead && boy.data.mode !== "sparkler") boy.data.mode = p.w.ice && run.ijPass % 2 === 0 ? "ice" : "bubbles";
  let beat = p.show[(run.ijPass - 1) % p.show.length];
  if (beat === "fetch" && run.ijFetched) beat = "scooter";
  if (beat === "kite") await kitePass(run, ctx, p);
  else if (beat === "hop") await hopVisit(run, ctx, p);
  else if (beat === "scooter") await scooterPass(run, ctx, p);
  else if (beat === "fetch") await fetchVisit(run, ctx, p);
  else await rest(run);
  if (p.w.shelter && !run.ijShelter && !run.dead) run.ijShelter = shelterFor(run, p.w);
  await run.sleep(1500);
}

defineSeason({
  id: "unu-iunie",
  name: "1 Iunie",
  date: DATE.fixed(6, 1),
  // Pentecost Monday (Rusalii, two main days) can fall on 1 June, e.g. in
  // 2026: by the overlap rule this one-day holiday keeps its day, Rusalii its
  // Sunday.
  parts: { lead: { days: 2 }, after: { days: 2 } },
  play: ziuaCopilului,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", temperature: 22, phase: "afternoon" },
    actor: { name: "the kite girl", select: '[data-sf-actor="kite-girl"]' },
    decor: { name: "balloons", id: "balloons", min: 1 },
  },
  internals: {
    ART, sprites, IJ_PAL, KID_UP, kid, KIDS, OUTFITS, kidFrames, scooter, poser, POSE, huddle, KITE, KITE_BRIDLE, TAIL, TAIL_LIT, TAIL_FLAT,
    STRING_FLY, STRING_DRAG, BALLOON, BALLOON_SOFT, BALLOON_LIMP, BALLOON_COLOURS, BUBBLE, FROZEN, CHALK, CHALK_KINDS, HOPSCOTCH, HOP_SQUARES, DIGITS, PUDDLE,
    weatherOf, plan, cast, upperCards, popAt, shelterCard, line, STAND, CHEER, JUMP, LEAD_CHALK,
  },
});
} // end of season unu-iunie

// ==== season ziua-nationala (src/seasons/ziua-nationala.js) ====
{ // a block: names declared in this season stay local to it
// ziua-nationala: 1 Decembrie, Romania's National Day, 29 Nov–3 Dec (lead-up 29–30: a child strings tricolour bunting from card to card; the day 1 Dec: hora dancers in folk costume on the cards, a tricolour smoke fly-past (fireworks at night), a child waving the flag, a steaming pot of beans; afterglow 2–3 Dec: the bunting sags, a dancer walks home humming, the last pennant flutters away)
//
// A small story over five days:
//   lead  (29–30 Nov)  a child walks the card tops and strings blue-yellow-red
//                      bunting behind them, card by card (up to 3 cards on the
//                      first day; on the second 2 are already up and it goes on
//                      to 6). Sf. Andrei usually owns these dates through the
//                      resolver; the lead-up still plays with seasonal_preview.
//   day   (1 Dec)      bunting on the top cards, a child waving a small flag on
//                      one card, a pot of beans with sausage on another; a hora
//                      (3 dancers, or 4 on wide screens) hops onto the cards and
//                      dances along them in step, then three small planes cross
//                      the sky trailing blue, yellow and red smoke. At night a
//                      little fireworks show in the three colours instead.
//   after (2–3 Dec)    the bunting sags, with gaps; a dancer walks home humming
//                      (notes in the three colours). On the second day only one
//                      bare string with a last pennant is left, and it
//                      flutters away.
// Weather: wind makes the bunting and the flag flap harder, rain makes it hang
// limp and the dancers share umbrellas, snow puts snow on the bunting, hats and
// scarves (and caps on the cards), fog hides the planes (only the coloured
// smoke shows), night brings lantern glows and fireworks, freezing air shows
// the dancers' breath, and the pot steams whenever it is cold.
// Only the Romanian tricolour (blue at the hoist, yellow, red: three clean
// vertical bands); no other flags or symbols. No soldiers, no weapons.

// ---- art
const ZN_PAL = {
  ...PAL,
  B: "#0f43a6", Y: "#fcd116", R: "#ce1126", // the tricolour
  m: "#4a4448", f: "#c0703a", h: "#9c2f22", // the pot, beans, sausage
  x: "#c9ced6", // the planes' grey
};
const COLOURS = ["B", "Y", "R"];
const SMOKE = { B: "#3a6fd0", Y: "#ffd84a", R: "#e0383f" }; // softer on a sky than the flag colours
const SPARK = { B: "#5a8cff", Y: "#ffe066", R: "#ff4a50" }; // readable on a night sky

// Dancers seen from the front, 10 columns each; neighbours join hands at the
// cell edges. Rows 0–4 head, 5–10 body (arms up "W" or low "V"), 11–16 skirt or
// trousers and feet. Woman: red headscarf, embroidered white blouse (ie),
// dark wrap skirt with red stripes (fotă). Man: black hat with a red band,
// moustache, long embroidered shirt, red sash (brâu), white trousers.
const HEAD = {
  w: ["...rrrr...", "..rrrrrr..", "..rssssr..", "..rksskr..", "...ssss..."],
  m: ["...kkkk...", "...krrk...", ".kkkkkkkk.", "..skssks..", "...sbbs..."],
};
const ARMS = {
  w: {
    up: ["s..nrrn..s", "n.nnnnnn.n", ".nnrnnrnn.", "..nnrrnn..", "..kkkkkk..", "..krkkrk.."],
    lo: ["...nrrn...", "..nnnnnn..", ".nnrnnrnn.", "n.nnrrnn.n", "s.kkkkkk.s", "..krkkrk.."],
  },
  m: {
    up: ["s..nrrn..s", "n.nnnnnn.n", ".nnrnnrnn.", "..rrrrrr..", "..nnnnnn..", "..nrnrnr.."],
    lo: ["...nrrn...", "..nnnnnn..", ".nnrnnrnn.", "n.rrrrrr.n", "s.nnnnnn.s", "..nrnrnr.."],
  },
};
const SKIRT = [".kkrkkrkk.", ".kkrkkrkk.", ".nnnnnnnn."];
const LEGS = {
  w: {
    stand: [...SKIRT, "...s..s...", "...s..s...", "..aa..aa.."],
    together: [...SKIRT, "....ss....", "....ss....", "...aaaa..."],
    kickR: [...SKIRT, "...s...s..", "...s....aa", "..aa......"],
    kickL: [...SKIRT, "..s...s...", "aa....s...", "......aa.."],
    wide: [...SKIRT, "..s....s..", ".s......s.", "aa......aa"],
  },
  m: {
    stand: ["...wwww...", "...w..w...", "...w..w...", "...w..w...", "...w..w...", "..aa..aa.."],
    together: ["...wwww...", "....ww....", "....ww....", "....ww....", "....ww....", "...aaaa..."],
    kickR: ["...wwww...", "...w..w...", "...w..w...", "...w...w..", "...w....aa", "..aa......"],
    kickL: ["...wwww...", "...w..w...", "...w..w...", "..w...w...", "aa....w...", "......aa.."],
    wide: ["...wwww...", "...w..w...", "..w....w..", "..w....w..", ".w......w.", "aa......aa"],
  },
};
const CELL = 10, BLANK10 = ".".repeat(CELL);
// One dancer, 18 rows: a blank row on top, or (hop) at the bottom.
const dancer = (kind, arms, legs, hop) => {
  const body = [...HEAD[kind], ...ARMS[kind][arms], ...LEGS[kind][legs]];
  return hop ? [...body, BLANK10] : [BLANK10, ...body];
};
// The hora's six frames for cardPass: four steps of the dance (step, kick,
// close with a hop, kick the other way), a jump (arms up, feet together) and
// a slip (arms up, feet wide).
const HORA_STEPS = [["lo", "stand", false], ["up", "kickR", false], ["lo", "together", true], ["up", "kickL", false], ["up", "together", true], ["up", "wide", false]];
// The walk home: arms low, feet stepping; jump and slip as above.
const WALK_STEPS = [["lo", "stand", false], ["lo", "kickR", true], ["lo", "stand", false], ["lo", "kickL", true], ["up", "together", true], ["up", "wide", false]];
// A chain of dancers holding hands, all in step: kinds "wmw" etc.
const chain = (kinds, steps = HORA_STEPS) => steps.map(([a, l, hop]) => {
  const cells = [...kinds].map((k) => dancer(k, a, l, hop));
  return cells[0].map((_, r) => cells.map((c) => c[r]).join(""));
});
const HORA3 = chain("wmw"), HORA4 = chain("mwmw");
const WALK_M = chain("m", WALK_STEPS), WALK_W = chain("w", WALK_STEPS);

// Snow on what sticks up (hats, scarves, a pompom): drawn on the outlined grid
// (ring: false), on the outline above the top pixel of each column whose top
// pixel is within the first maxRow rows, and on that pixel.
function autoSnow(frames, maxRow) {
  return frames.map((f) => {
    const g = Array.from({ length: f.length + 2 }, () => Array(f[0].length + 2).fill("."));
    for (let x = 0; x < f[0].length; x++) {
      let y = 0;
      while (y < f.length && f[y][x] === ".") y++;
      if (y > maxRow || y >= f.length) continue;
      g[y][x + 1] = "n";
      g[y + 1][x + 1] = "n";
    }
    return g.map((r) => r.join(""));
  });
}

// The child of the lead-up, in profile facing right: red knit hat with a
// yellow pompom, blue coat; the back hand holds the end of the bunting string.
const KID_TOP = [
  ".....y.....", "...rrrrr...", "..rrrrrrr..", "..rrsssks..", "...sssssss.", "....ssss...",
  "...uuuuu...", "..uuuuuuu..", ".suuuuuuus.", "k.uuuuuuu..", "...uuuuu...",
];
const KID_LEGS = {
  stride: ["...kk.kk...", "..kk...kk..", ".aaa...aaa."],
  pass: ["....kkk....", "....kkk....", "...aaaa...."],
  tuck: ["..kk...kk..", "..kk...kk..", "..aa...aa.."],
  wide: [".kk.....kk.", "kk.......kk", "aa.......aa"],
};
const B11 = ".".repeat(11);
const KID = [
  [B11, ...KID_TOP, ...KID_LEGS.stride],
  [...KID_TOP, ...KID_LEGS.pass, B11],
  [B11, ...fr(KID_TOP, { 8: "suuuuuuuus." }), ...KID_LEGS.stride],
  [...fr(KID_TOP, { 8: "suuuuuuuus." }), ...KID_LEGS.pass, B11],
  [...fr(KID_TOP, { 7: "suuuuuuuus", 8: "..uuuuuuu.." }).map((r) => r.padEnd(11, ".")), ...KID_LEGS.tuck, B11],
  [B11, ...fr(KID_TOP, { 7: "suuuuuuuus", 8: "..uuuuuuu.." }).map((r) => r.padEnd(11, ".")), ...KID_LEGS.wide],
];

// The child of the day, from the front, waving a small tricolour: the flag
// (6 × 4: blue at the hoist, by the pole) moves between two positions; its
// bands stay straight so it reads at this size.
const FLAG = "kBBYYRR";
const KID_FRONT = [
  "...yy...", "..rrrr..", ".rrrrrr.", ".ssssss.", ".skssks.", ".ssrrss.", "..uuuuu.",
  ".uuuuuuu", "suuuuuu.", "..uuuu..", "..k..k..", "..k..k..", ".aa..aa.",
];
const flagKid = (pole, lift) => {
  const rows = Array.from({ length: 17 }, () => ".".repeat(16).split(""));
  KID_FRONT.forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") rows[i + 4][x] = ch; }));
  // the flag: 4 rows at the top of the pole
  for (let i = 0; i < 4; i++) [...FLAG].forEach((ch, x) => { rows[lift + i][pole + x] = ch; });
  // the pole down to the hand at row 10, col 8
  for (let y = lift + 4; y < 10; y++) rows[y][y >= 8 ? 8 : pole] = "k";
  rows[10][8] = "s"; // the hand (its arm: the coat's shoulder below)
  rows[11][8] = "u";
  return rows.map((r) => r.join(""));
};
const FLAG_KID = [flagKid(8, 0), flagKid(9, 1)];

// Pennants (5 × 4) in the three colours, and with snow on top.
const PENNANT = ["xxxxx", "xxxxx", ".xxx.", "..x.."];
const pennant = (c, snow) => [PENNANT.map((r, i) => (snow && i === 0 ? r.replace(/x/g, "n") : r.replace(/x/g, c)))];

// The pot of beans with sausage (fasole cu cârnați), with a ladle.
const POT = [
  ".........a..", "........a...", "kkkkkkkakkkk", "kfhffhffhfhk", ".kmmmmmmmmk.",
  ".kmmmmmmmmk.", "..kmmmmmmk..", "...kkkkkk...", "..k......k..",
];

// A small aerobatic plane in profile, facing right, with a stripe in its
// smoke's colour (c).
const plane = (c) => [[
  "nn..............", "nnn.......gg....", ".nnnnnnnngggnn..", "..xccccccccccnnk",
  "...nnnnxxxxnnnnk", "......xxxxx.....", ".......k..k.....",
]].map((f) => f.map((r) => r.replace(/c/g, c)));

// An eighth note (humming), and a firework rocket.
const NOTE = [".xx.", ".x.x", ".x..", ".x..", "xx..", "xx.."];
const note = (c) => [NOTE.map((r) => r.replace(/x/g, c))];
const ROCKET = [".y.", "yry", "yry", ".r.", ".k.", ".k.", ".k.", ".k."];

const ART = {
  hora3: { frames: HORA3, pal: ZN_PAL }, hora4: { frames: HORA4, pal: ZN_PAL },
  hora3Snow: { frames: autoSnow(HORA3, 3), ring: false, pal: ZN_PAL }, hora4Snow: { frames: autoSnow(HORA4, 3), ring: false, pal: ZN_PAL },
  walkM: { frames: WALK_M, pal: ZN_PAL }, walkW: { frames: WALK_W, pal: ZN_PAL },
  walkMSnow: { frames: autoSnow(WALK_M, 3), ring: false, pal: ZN_PAL }, walkWSnow: { frames: autoSnow(WALK_W, 3), ring: false, pal: ZN_PAL },
  kid: { frames: KID, pal: ZN_PAL }, kidSnow: { frames: autoSnow(KID, 3), ring: false, pal: ZN_PAL },
  flagKid: { frames: FLAG_KID, pal: ZN_PAL }, flagKidSnow: { frames: autoSnow(FLAG_KID.map((f) => f.map((r) => r.slice(0, 8).padEnd(16, "."))), 6), ring: false, pal: ZN_PAL }, // on the child, not the flag
  penB: { frames: pennant("B"), pal: ZN_PAL }, penY: { frames: pennant("Y"), pal: ZN_PAL }, penR: { frames: pennant("R"), pal: ZN_PAL },
  penBs: { frames: pennant("B", true), pal: ZN_PAL }, penYs: { frames: pennant("Y", true), pal: ZN_PAL }, penRs: { frames: pennant("R", true), pal: ZN_PAL },
  pot: { frames: [POT], pal: ZN_PAL },
  planeB: { frames: plane("B"), pal: ZN_PAL }, planeY: { frames: plane("Y"), pal: ZN_PAL }, planeR: { frames: plane("R"), pal: ZN_PAL },
  noteB: { frames: note("B"), pal: ZN_PAL }, noteY: { frames: note("Y"), pal: ZN_PAL }, noteR: { frames: note("R"), pal: ZN_PAL },
  rocket: { frames: [ROCKET], pal: ZN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// How hard the wind blows for the bunting and the flag: 0 still, 1 a breeze,
// 2 windy, 3 a storm; rain makes wet pennants hang limp.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
const FLAP = [{ deg: 3, ms: 2200 }, { deg: 6, ms: 1600 }, { deg: 15, ms: 650 }, { deg: 22, ms: 420 }];
// The bunting for a beat: which cards, how it hangs, which pennants are left.
//   auto: fill the top cards up to max (else only the cards the child strung)
//   pre: cards already strung when a lead-up window starts
function buntingPlan(ctx) {
  if (ctx.part === "lead") return { auto: false, max: ctx.dayIndex >= 1 ? 6 : 3, pre: ctx.dayIndex >= 1 ? 2 : 0, sag: 3, holes: 0, lone: null };
  if (ctx.part === "day") return { auto: true, max: 8, pre: 0, sag: 3, holes: 0, lone: null };
  if (ctx.dayIndex >= 1) return { auto: true, max: 1, pre: 0, sag: 9, holes: 0, lone: "mid" }; // the last pennant
  return { auto: true, max: 4, pre: 0, sag: 7, holes: 4, lone: null }; // every 4th pennant gone
}
// The sky's beat on the day: fireworks at night, else the fly-past (in fog
// the planes are hidden and only their smoke shows).
const skyShow = (ctx) => (ctx.phase === "night" ? "fireworks" : ctx.family === "fog" ? "smoke" : "flypast");
// Steam from the pot / breath in the air.
const steams = (ctx) => ["freezing", "cold", "cool"].includes(ctx.band);
const breath = (ctx) => ctx.band === "freezing";
// Pennants along a string of width W: centres, colours in flag order from the left.
function pennants(W, plan) {
  const n = Math.max(2, Math.floor((W - 12) / 16)), out = [];
  const lone = plan.lone === "mid" ? Math.floor(n / 2) : plan.lone;
  for (let i = 0; i < n; i++) {
    if (plan.holes && i % plan.holes === plan.holes - 1) continue;
    if (lone != null && i !== lone) continue;
    out.push({ i, x: 2 + ((i + 0.5) * (W - 4)) / n, c: COLOURS[i % 3], askew: plan.holes && i % 5 === 2 ? 9 : 0 });
  }
  return out;
}
// Keep a choice of cards by element: the chosen ones still measured, topped
// up (if auto) with the top-most cards that pass ok, up to max.
function keepChoice(cards, chosen, max, auto, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  if (auto) for (const c of cards.slice().sort((a, b) => a.top - b.top || a.left - b.left)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}

// ---- decorations
const BUNT_H = 20, POST = 14; // the string's ends sit POST px above the card top
const pxImg = (sp, css = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;display:block;max-width:none;image-rendering:pixelated;${css}">`;

function drawBunting(box, S) {
  const D = box.data, W = box.w, ctx = box.ctx || {}, snow = ctx.family === "snow", top = BUNT_H - 2 - POST;
  const sag = D.plan.sag, y = (x) => top + 4 * sag * ((x - 2) / (W - 4)) * (1 - (x - 2) / (W - 4));
  const flap = FLAP[windOf(ctx)];
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<div style="position:absolute;left:${W - 2}px;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<svg width="${W}" height="${BUNT_H}" style="left:0;top:0;filter:none"><path d="M1 ${top}Q${W / 2} ${top + 2 * sag} ${W - 1} ${top}" fill="none" stroke="${snow ? "#ffffff" : "#3a2a20"}" stroke-width="${snow ? 2 : 1}"/></svg>`;
  const fresh = D.fresh && (D.fresh.all || D.fresh.el === box.card.el) ? D.fresh : null;
  if (fresh && !fresh.all) {
    // the string unrolls behind the child, from where they landed
    const from = Math.min(1, Math.max(0, (fresh.x - box.x) / W));
    const svg = box.el.querySelector("svg");
    svg.style.transformOrigin = `${from * 100}% 50%`;
    svg.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: (W / fresh.speed) * 1000, easing: "linear", fill: "backwards" });
  }
  D.spots = [];
  for (const p of pennants(W, D.plan)) {
    const sp = S[`pen${p.c}${snow ? "s" : ""}`], left = Math.round(p.x - sp.w / 2), t = Math.round(y(p.x)) - 2;
    const wrap = document.createElement("div");
    wrap.style.cssText = `position:absolute;left:${left}px;top:${t}px;width:${sp.w}px;height:${sp.h}px`;
    wrap.innerHTML = pxImg(sp, `left:0;top:0;transform-origin:50% 0;transform:rotate(${p.askew}deg)`);
    box.el.appendChild(wrap);
    D.spots.push({ x: box.x + left, y: box.y + t, c: p.c, i: p.i });
    const img = wrap.firstChild, a = flap.deg;
    img.animate([{ transform: `rotate(${p.askew - a}deg)` }, { transform: `rotate(${p.askew + a}deg)` }],
      { duration: flap.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * flap.ms });
    if (fresh) {
      const delay = fresh.all ? p.i * 60 : Math.min(4000, Math.max(0, ((box.x + p.x - fresh.x) * fresh.dir) / fresh.speed) * 1000);
      wrap.animate([{ opacity: 0, transform: "translateY(-5px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 320, delay, easing: "ease-out", fill: "backwards" });
    }
  }
}

function buntingDecor(run, S, plan) {
  return run.decorate({
    id: "bunting", zone: "top", inset: 4, sink: 2, h: BUNT_H,
    data: { plan, cards: new Set(), fresh: null, spots: [] },
    pick: (cards, d) => keepChoice(cards.filter((c) => c.width >= 100), d.data.cards, d.data.plan.max, d.data.plan.auto),
    draw: (box) => drawBunting(box, S),
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  });
}

// One thing standing on one card (the flag child, the pot), kept on its card.
function standOn(run, id, sp, zone, at, avoid, draw) {
  return run.decorate({
    id, zone, at, w: sp.w, h: sp.h, inset: 12, sink: 2,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, true, (c) => c.width >= sp.w + 60 && !avoid().has(c.el)),
    draw, grow: (box) => box.el.animate([{ transform: "translateY(-14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}

function flagKidDecor(run, S, avoid) {
  const sp = S.flagKid;
  return standOn(run, "flag-kid", sp, "top-right", null, avoid, (box) => {
    const ctx = box.ctx || {}, wind = windOf(ctx);
    box.el.style.overflow = "hidden";
    box.el.innerHTML = pxImg(sp, "left:0;top:0") + (ctx.family === "snow" ? pxImg(S.flagKidSnow, "left:0;top:0") : "");
    for (const img of box.el.querySelectorAll("img")) img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }],
      { duration: [900, 760, 420, 300][wind], easing: "steps(2)", iterations: Infinity });
  });
}

function potDecor(run, S, avoid) {
  const sp = S.pot;
  return standOn(run, "pot", sp, "centre-top", 0.32, avoid, (box) => { box.el.innerHTML = pxImg(sp, "left:0;top:0"); });
}

// The pot steams in the cold: a wisp every 650 ms while it is shown.
function steam(run, d) {
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown") for (const box of d.boxes.values()) puff(run, box.x + box.w * 0.4 + Math.random() * 6, box.y + 4, { parent: d.g, n: 2, spread: 8, colour: "#f4f6f8", ms: 900 });
    run.later(650, tick);
  };
  tick();
}

// ---- things that follow an actor while it is on the cards
// Every ms, while the named actor is on the stage and its pass not halted,
// call fn(rect, actor).
async function follow(run, name, ms, fn) {
  const el = run.stage.querySelector(`[data-sf-actor="${name}"]`);
  while (el && el.isConnected && !run.dead) {
    if (!run.halted) fn(el.getBoundingClientRect(), el);
    if (!(await run.sleep(ms))) return;
  }
}
// Breath in freezing air: a small puff at each dancer's mouth.
const breathe = (run, name, n) => follow(run, name, 1300, (r) => {
  for (let i = 0; i < n; i++) puff(run, r.left + (1 + i * CELL + 5) * 2, r.top + 12, { n: 2, spread: 10, colour: "#eef3f8", ms: 700 });
});
// Humming on the way home: notes in the three colours rising from the head.
function hum(run, S) {
  let k = 0;
  return follow(run, "walker", 850, (r) => {
    const sp = S[`note${COLOURS[k++ % 3]}`], n = document.createElement("img");
    n.alt = "";
    n.src = sp.url;
    n.width = sp.w;
    n.height = sp.h;
    run.stage.appendChild(n);
    const x = r.left + r.width / 2 + 6, y = r.top - 6, dx = (Math.random() - 0.3) * 24;
    run.fx(n, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: `translate(${x + dx * 0.4}px,${y - 12}px)`, opacity: 1, offset: 0.25 }, { transform: `translate(${x + dx}px,${y - 38}px) rotate(12deg)`, opacity: 0 }],
      { duration: 1700, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
  });
}
// The lead-up: string the bunting on each card the child lands on.
function stringAlong(run, d, side) {
  let px = null;
  return follow(run, "child", 110, (r) => {
    const x = r.left + r.width / 2, foot = r.bottom, D = d.data, dir = px == null || Math.abs(x - px) < 0.5 ? side : Math.sign(x - px);
    px = x;
    if (d.dead || DECOR.state !== "shown" || D.cards.size >= D.plan.max) return;
    const c = DECOR.cards.find((k) => k.width >= 100 && foot >= k.top - 5 && foot <= k.top + 5 && x >= k.l && x <= k.r && !D.cards.has(k.el));
    if (!c) return;
    D.cards.add(c.el);
    D.fresh = { el: c.el, x, dir, speed: 70 };
    DECOR.redraw(d);
    D.fresh = null;
  });
}

// ---- the sky
// Three planes in echelon, each with its own smoke trail (a soft ribbon of
// puffs that widen and fade). In fog the planes are hidden in the mist and
// only the smoke shows.
function flypast(run, S, dir, hidden) {
  const lag = 0.035, ms = 4400, base = 11 + Math.random() * 5;
  return Promise.all(COLOURS.map((c, i) => {
    const sp = S[`plane${c}`];
    // under the weather strip (the keep-clear zone); the smoke follows the same lowered path
    const path = clearPath(run, (t) => { const u = t * (1 + 2 * lag) - i * lag; return { u: dir > 0 ? u : 1 - u, yv: base + i * 3.4 - 6 * Math.sin(t * Math.PI) }; }, sp.h, false, { w: sp.w });
    const p = flyby(run, { sprite: sp, name: "plane", dir, path, ms });
    if (hidden) for (const el of run.stage.querySelectorAll('[data-sf-actor="plane"]')) el.sq.style.opacity = "0.06";
    smoke(run, sp, path, ms, dir, SMOKE[c], hidden ? 1 : 0.85);
    return p;
  }));
}
async function smoke(run, sp, path, ms, dir, colour, alpha) {
  // puffs every ~7 px along the way flown since the last tick, so the trail
  // reads as one ribbon whatever the frame rate
  const t0 = performance.now();
  let last = null;
  for (;;) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.98 || run.dead) return;
    const { u, yv } = path(t), vw = innerWidth, vh = innerHeight;
    const x = u * vw + (u - 1) * sp.w + (dir > 0 ? 2 : sp.w - 2), y = (yv * vh) / 100 + 2;
    const from = last || [x, y], steps = Math.min(12, Math.max(1, Math.round(Math.hypot(x - from[0], y - from[1]) / 7)));
    last = [x, y];
    for (let k = 1; k <= steps; k++) {
      const px = from[0] + ((x - from[0]) * k) / steps, py = from[1] + ((y - from[1]) * k) / steps;
      const p = document.createElement("div");
      p.className = "pt";
      p.style.cssText = `width:7px;height:7px;border-radius:4px;background:${colour}`;
      run.stage.appendChild(p);
      const at = `translate(${Math.round(px - 3)}px,${Math.round(py - 3)}px)`;
      run.fx(p, [{ transform: `${at} scale(1)`, opacity: alpha }, { transform: `${at} translate(${-dir * 6}px,6px) scale(2.2)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(50))) return;
  }
}
// Night: three rockets, each bursting in one colour of the flag, then one
// burst in all three.
async function fireworks(run, S) {
  // the bursts (rings up to ~75 px) stay under the weather strip (the keep-clear zone)
  const low = ((keepClear(run.owner).y + 76) / innerHeight) * 100, at = (yv) => Math.max(yv, low);
  const spots = [[22, 22], [50, 15], [76, 23]].map(([x, y]) => [x, at(y)]).sort(() => Math.random() - 0.5);
  for (let i = 0; i < 3; i++) {
    const [xv, yv] = spots[i];
    if (!(await rocket(run, S, xv, yv))) return false;
    burst(run, xv, yv, [SPARK[COLOURS[i]]]);
    if (!(await run.sleep(900))) return false;
  }
  if (!(await rocket(run, S, 50, at(18)))) return false;
  burst(run, 50, at(18), COLOURS.map((c) => SPARK[c]));
  return run.sleep(1500);
}
async function rocket(run, S, xv, yv) {
  const sp = S.rocket, el = run.actor(sp, "firework");
  el.dataset.sfFixed = "";
  const at = (y) => ({ transform: `translate(calc(${xv}vw - ${sp.w / 2}px),calc(${y} - ${sp.h / 2}px))` });
  const ok = await run.move(el, [at("100vh"), at(`${yv}vh`)], 1100, "cubic-bezier(.2,.6,.4,1)");
  el.remove();
  return ok;
}
function burst(run, xv, yv, colours) {
  // two rings of sparks (an outer and an inner one), drooping as they fade
  for (const [n, r0, size] of [[22, 62, 6], [12, 30, 5]]) for (let i = 0; i < n; i++) {
    const p = document.createElement("div"), a = (i / n) * Math.PI * 2 + Math.random() * 0.15, r = r0 * (0.85 + Math.random() * 0.3);
    p.className = "pt";
    p.style.cssText = `width:${size}px;height:${size}px;border-radius:${size / 2}px;background:${colours[i % colours.length]};box-shadow:0 0 6px ${colours[i % colours.length]}`;
    run.stage.appendChild(p);
    const at = `translate(calc(${xv}vw - ${size / 2}px),calc(${yv}vh - ${size / 2}px))`, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
    run.fx(p, [{ transform: `${at} translate(0,0) scale(1.5)`, opacity: 1 }, { transform: `${at} translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: 0.5 }, { transform: `${at} translate(${dx * 1.12}px,${dy * 1.12 + 26}px) scale(.5)`, opacity: 0 }],
      { duration: 1700 + Math.random() * 400, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// After, second day: the last pennant comes loose and flutters off the screen.
async function flutterAway(run, d, S) {
  const D = d.data, spot = D.spots && D.spots[0];
  if (d.dead || !spot || DECOR.state !== "shown" || !run.calm()) return false;
  const sp = S[`pen${spot.c}`], vw = innerWidth, vh = innerHeight, dir = spot.x > vw / 2 ? 1 : -1;
  D.plan = { ...D.plan, lone: -1 }; // a bare string is left
  DECOR.redraw(d);
  const u0 = (spot.x + sp.w) / (vw + sp.w), yv0 = ((spot.y + sp.h / 2) / vh) * 100, u1 = dir > 0 ? 1 : 0;
  // it rises at most to just under the weather strip (the keep-clear zone), from where it hangs
  const top = ((keepClear(run.owner).y + 8 + sp.h / 2) / vh) * 100, rise = Math.max(0, Math.min(26, yv0 - 3 - top));
  return flyby(run, { sprite: sp, name: "pennant", dir, ms: 5600, path: (t) => ({ u: u0 + (u1 - u0) * t, yv: yv0 - rise * t + 3 * Math.sin(t * Math.PI * 5) }) });
}

// ---- characters on the cards
function horaPass(run, S, ctx, side) {
  const look = LOOKS.of(ctx), n = innerWidth >= 700 && run.pass % 2 === 0 ? 4 : 3, sp = S[`hora${n}`];
  const p = cardPass(run, {
    sprite: sp, name: "hora", side, look, speed: 42, cycle: 760,
    dress: (el) => {
      // in the rain they share two umbrellas, held over the chain
      if (look.acc === "umbrella") for (const f of [0.25, 0.75]) run.wear(el, sharedArt().umbrella, Math.round(sp.w * f) - 19, -22, "umbrella");
      else if (look.acc === "snow") run.wear(el, S[`hora${n}Snow`], null, null, "snow");
      if (look.glow) run.glow(el, 140, sp.w / 2, sp.h / 2);
    },
  });
  if (breath(ctx)) breathe(run, "hora", n);
  return p;
}
function walkerPass(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = run.pass % 2 ? "M" : "W", sp = S[`walk${k}`];
  const p = cardPass(run, {
    sprite: sp, name: "walker", side, look, speed: 36, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [sp.w / 2 - 19, -22], strips: { snow: S[`walk${k}Snow`] }, glow: 90 }),
  });
  hum(run, S);
  if (breath(ctx)) breathe(run, "walker", 1);
  return p;
}
function childPass(run, S, ctx, side, d) {
  const look = LOOKS.of(ctx), sp = S.kid;
  const p = cardPass(run, {
    sprite: sp, name: "child", side, look,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [2, -20], strips: { snow: S.kidSnow }, glow: 90 }),
  });
  if (d && !d.dead) stringAlong(run, d, side);
  if (breath(ctx)) follow(run, "child", 1300, (r) => puff(run, r.left + r.width / 2 + 8, r.top + 12, { n: 2, spread: 8, colour: "#eef3f8", ms: 700 }));
  return p;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  const st = run.zn || (run.zn = {});
  if (!st.bunting) {
    st.bunting = buntingDecor(run, S, buntingPlan(ctx));
    const D = st.bunting.data;
    if (D.plan.pre && !st.bunting.dead) {
      // the second lead-up day: some strings are already up
      const cs = DECOR.forPass(run.owner).filter((c) => c.width >= 100).sort((a, b) => a.top - b.top || a.left - b.left);
      for (const c of cs.slice(0, D.plan.pre)) D.cards.add(c.el);
      D.fresh = { all: true };
      DECOR.redraw(st.bunting);
      D.fresh = null;
    }
  }
  if (ctx.part === "lead") {
    if (await run.settle(1500)) await childPass(run, S, ctx, side, st.bunting);
    return void (await run.sleep(1200));
  }
  if (ctx.part === "day") {
    if (!st.kid) {
      st.kid = flagKidDecor(run, S, () => (st.pot ? st.pot.data.cards : new Set()));
      st.pot = potDecor(run, S, () => (st.kid ? st.kid.data.cards : new Set()));
      if (steams(ctx) && !st.pot.dead) steam(run, st.pot);
    }
    let d = side;
    if (await run.settle(1500)) d = await horaPass(run, S, ctx, side);
    if (!(await run.sleep(800 + Math.random() * 1200))) return;
    const sky = skyShow(run.ctx());
    if (sky === "fireworks") await fireworks(run, S);
    else await flypast(run, S, d || 1, sky === "smoke");
    return;
  }
  // after
  const walk = run.settle(1500).then((ok) => ok && walkerPass(run, S, ctx, side));
  if (buntingPlan(ctx).lone && !st.flown) {
    if (await run.sleep(3500)) st.flown = await flutterAway(run, st.bunting, S);
  }
  await walk;
  await run.sleep(1500);
}

defineSeason({
  id: "ziua-nationala",
  name: "1 Decembrie",
  date: DATE.fixed(12, 1),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" }, // like Christmas: snow caps too; the fly-past still flies (by day)
    caps: true,
    actor: { name: "the hora dancers", select: '[data-sf-actor="hora"]' },
    flyby: { name: "the fly-past", select: '[data-sf-actor="plane"]' },
    decor: { name: "the tricolour bunting", id: "bunting", min: 1 },
  },
  internals: {
    ZN_PAL, COLOURS, HEAD, ARMS, LEGS, CELL, dancer, chain, HORA3, HORA4, WALK_M, WALK_W, autoSnow, KID, FLAG, FLAG_KID, flagKid,
    PENNANT, pennant, POT, plane, NOTE, ROCKET, ART, sprites, windOf, FLAP, buntingPlan, skyShow, steams, breath, pennants, keepChoice,
  },
});
} // end of season ziua-nationala

// ==== card/10-selftest-loader.js ====
// ---------------------------------------------------------------- live self-test loader
// The checks live in skyfolk-selftest.js next to this file and are loaded
// only on demand: ?sf_selftest=1 (or =force) in the dashboard URL, or
// card.runSelfTest(). It gets the internals through __test (below), and the
// page names it looks for through __test.names. The Promise is also kept as
// window.skyfolkSelfTest. (The dev build: skyfolk-dev-selftest.js and
// window.skyfolkDevSelfTest, from NAMES.)
const SELFTEST_API = 4;
let selfTestAuto = false;

// Pure: the self-test's URL from this module's own URL (import.meta.url):
// the same folder, and the same query string, so whatever cache tag the
// install added (?v=… from the Marketplace or a manual resource, or any
// other parameter) is carried over and both files are fetched fresh
// together. The hash is dropped. Works for /local/…, /local/community/…,
// /hacsfiles/… and the test server alike.
function selfTestUrl(moduleUrl, file = NAMES.selfTestFile) {
  const me = new URL(moduleUrl), url = new URL(file, me);
  url.search = me.search;
  url.hash = "";
  return url.href;
}

function selfTest(card, options) {
  return (window[NAMES.selfTestGlobal] = import(selfTestUrl(import.meta.url)).then((m) => m.run(card, __test, options || {})));
}

// ==== card/15-url-preview.js ====
// ---------------------------------------------------------------- preview from the page address
// For reviewing on a tablet or phone (no console, no YAML at hand):
//   ?sf_preview=paste:day:1,snowy,night,-5     (or #sf_preview=…, HA may rewrite the query)
// Comma-separated tokens in any order: one season spec (seasonal_preview
// syntax), a weather condition, a phase, a band, a number (temperature in the
// entity's unit), a date YYYY-MM-DD, "force" (play under reduced motion, this
// page only); "off" alone clears. Also as separate parameters: sf_season,
// sf_weather, sf_phase, sf_band, sf_temp, sf_date, sf_motion=force. Ignored
// while sf_selftest is in the address (the self-test owns the page).
// Remembered in URLP for the page's lifetime (HA drops the query on view
// changes); never stored anywhere. It wins over setPreview() and the YAML.
let URLP = null; // { season, overrides, force, label } or null
const URLP_WARNED = new Set();
const URLP_PARAMS = { sf_season: "season", sf_weather: "condition", sf_phase: "phase", sf_band: "band", sf_temp: "temperature", sf_date: "date", sf_motion: "force" };

// Pure: the address parts → null (no parameter), or
// { selftest, off, season, overrides, force, unknown, label }. Never throws.
function parseUrlPreview(search, hash, seasonIds) {
  try {
    const ids = seasonIds || SEASONS.map((s) => s.id);
    const q = (s) => new URLSearchParams(String(s || "").replace(/^[?#]/, "").replace(/^[^?=&]*\?/, ""));
    const params = new Map([...q(search), ...q(hash)]); // the hash wins over the query, key by key
    if (params.has("sf_selftest")) return { selftest: true, off: false, season: null, overrides: {}, force: false, unknown: [], label: "" };
    if (!params.has("sf_preview") && !Object.keys(URLP_PARAMS).some((k) => params.has(k))) return null;
    const r = { selftest: false, off: false, season: null, overrides: {}, force: false, unknown: [], label: "" };
    const kind = (t) => {
      if (t === "force") return ["force", true];
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t)) {
        const [y, m, d] = t.split("-").map(Number), dt = new Date(y, m - 1, d, 12);
        return dt.getMonth() === m - 1 && dt.getDate() === d ? ["date", `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`] : null;
      }
      if (/^[-+]?(\d+(\.\d*)?|\.\d+)°?$/.test(t)) return ["temperature", Number(t.replace("°", ""))];
      if (SF.FAMILY[t]) return ["condition", t];
      if (SF.PHASE[t]) return ["phase", t];
      if (SF.BAND[t]) return ["band", t];
      const p = parsePick(t), n = t.split(":");
      if (ids.includes(p.id) && p.part !== "?" && n.length <= 3 && Number.isInteger(p.index) && p.index >= 0 && (n.length < 3 || n[2] !== "")) return ["season", t];
      return null;
    };
    const seen = new Set();
    const take = (t, want, label) => {
      const k = kind(t);
      if (!k || (want && k[0] !== want) || seen.has(k[0])) return r.unknown.push(label);
      seen.add(k[0]);
      if (k[0] === "season") r.season = k[1];
      else if (k[0] === "force") r.force = true;
      else r.overrides[k[0]] = k[1];
    };
    const tokens = params.has("sf_preview") ? params.get("sf_preview").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
    if (tokens.length === 1 && tokens[0] === "off" && ![...params.keys()].some((k) => URLP_PARAMS[k])) return { ...r, off: true };
    for (const t of tokens) take(t, null, t);
    for (const [k, want] of Object.entries(URLP_PARAMS)) if (params.has(k)) take(params.get(k).trim().toLowerCase(), want, `${k}=${params.get(k)}`);
    const o = r.overrides;
    r.label = [r.season, o.condition, o.phase, o.band, o.temperature != null ? `${o.temperature}°` : null, o.date, r.force ? "force" : null].filter((v) => v != null).join(" · ");
    return r;
  } catch (e) {
    return null;
  }
}

// Read the current address into URLP; true when the remembered preview changed.
// No parameter in the address: keep what is remembered.
function urlPreviewRead() {
  const r = typeof location === "object" && location ? parseUrlPreview(location.search, location.hash) : null;
  if (!r) return false;
  if (r.unknown.length && !URLP_WARNED.has(r.unknown.join(","))) {
    URLP_WARNED.add(r.unknown.join(","));
    console.warn(`${NAMES.log}: sf_preview ignored: ${r.unknown.join(", ")}`);
  }
  const next = r.selftest || r.off || !r.label ? null : { season: r.season, overrides: r.overrides, force: r.force, label: r.label };
  if (JSON.stringify(next) === JSON.stringify(URLP)) return false;
  URLP = next;
  return true;
}
urlPreviewRead();

// ==== card/20-card.js ====
// ---------------------------------------------------------------- card
// Pure: the weather entity the card follows. The configured id if there is
// one (even when it is missing from the states: the strip then says
// "Weather unavailable"); else the first weather.* entity in alphabetical
// order; null when there is none.
function weatherEntity(configured, states) {
  if (configured) return configured;
  let first = null;
  for (const id in states || {}) if (id.startsWith("weather.") && (first === null || id < first)) first = id;
  return first;
}

// Whether an element named in `names` sits in the same dashboard view as
// `card` (its hui-view, walked through shadow roots like perches(); the
// document body when the card is in no view). The dev build passes the
// release card's names: a dev card stays off such a view. The release build
// has no rivals.
function rivalOnView(card, names = NAMES.rivals) {
  if (!names.length) return false;
  const want = new Set(names), stack = [viewRoot(card)];
  for (let seen = 0; stack.length && seen < 20000; seen++) {
    const n = stack.pop();
    if (n !== card && want.has(n.localName)) return true;
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
  }
  return false;
}

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config: no entity needed (see weatherEntity()).
  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    this._config = { sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3, ...config };
    this._key = null;
    this._band = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          ha-card{display:flex;align-items:center;gap:10px;padding:8px 14px;height:100%;box-sizing:border-box;cursor:pointer;
            background:rgba(255,255,255,.55);backdrop-filter:blur(6px);color:var(--primary-text-color)}
          :host-context(html[data-theme=dark]) ha-card,.dark ha-card{background:rgba(30,30,30,.55)}
          ha-icon{--mdc-icon-size:26px;color:var(--state-icon-color,var(--primary-text-color))}
          .t{font-size:15px;font-weight:500}
          .s{font-size:13px;color:var(--secondary-text-color);margin-left:auto;white-space:nowrap}
          .f{opacity:.8}
          .p{font-size:10px;text-transform:uppercase;letter-spacing:.06em;padding:1px 5px;border-radius:4px;border:1px solid currentColor;opacity:.6}
          .p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
          .p.u{text-transform:none}
          .p[hidden]{display:none}
        </style>
        <ha-card><ha-icon></ha-icon><span class="t"></span><span class="p" hidden>preview</span><span class="s"></span></ha-card>`;
      this.shadowRoot.querySelector("ha-card").addEventListener("click", () => {
        // No weather entity: nothing to open (an entity-less event would close dialogs).
        if (this._entity) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: this._entity } }));
      });
    }
    // Seasonal / preview options changed: stop or reschedule shows, re-render a forced sky.
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.seasons, c.seasonal_run, c.seasonal_pause, c.seasonal_preview, c.preview]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
  }

  // Developer override: setPreview() wins over the YAML `preview:` block, and
  // a preview from the page address (URLP, key by key) over both; null if none.
  _overrides() {
    const b = this._preview || (this._config && this._config.preview);
    const o = { ...(b && typeof b === "object" ? b : {}), ...(URLP ? URLP.overrides : {}) };
    return Object.keys(o).length ? o : null;
  }

  // The effective local date (preview `date` or today), for seasons.
  _date() {
    const v = (this._overrides() || {}).date;
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(typeof v === "string" ? v.trim() : "");
    return m ? new Date(+m[1], m[2] - 1, +m[3], 12) : new Date();
  }

  // Everything the sky depends on, from the current states. Overrides are
  // merged into the states first, so forced values take the live-data path.
  _scene(hass) {
    const o = this._overrides() || {};
    const entity = (this._entity = weatherEntity(this._config.entity, hass.states));
    let w = entity ? hass.states[entity] : undefined;
    let sun = hass.states[this._config.sun];
    if (o.condition || o.temperature != null || o.humidity != null || o.wind_speed != null) {
      const at = { ...(w && w.attributes) };
      for (const k of ["temperature", "humidity", "wind_speed"]) if (o[k] != null && o[k] !== "") at[k] = Number(o[k]);
      w = { ...w, state: o.condition || (w ? w.state : "unavailable"), attributes: at };
    }
    if (o.elevation != null || o.rising != null) {
      const at = { ...(sun && sun.attributes) };
      if (o.elevation != null) at.elevation = Number(o.elevation);
      if (o.rising != null) at.rising = !!o.rising;
      sun = { state: at.elevation < 0 ? "below_horizon" : "above_horizon", attributes: at };
    }
    const condition = w ? w.state : "unavailable";
    const a = (w && w.attributes) || {};
    const temp = Number(a.temperature);
    const unitF = (a.temperature_unit || "°C").indexOf("F") >= 0;
    const tempC = Number.isFinite(temp) ? (unitF ? ((temp - 32) * 5) / 9 : temp) : NaN;
    const feelsC = this._config.feels_like !== false
      ? SF.feelsLike(tempC, Number(a.humidity), SF.windMs(a.wind_speed, a.wind_speed_unit))
      : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, band, phase, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    if (this._off === true) return this._notice();
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    const existing = document.getElementById(LAYER_ID);
    // Repaint when the sky changed OR when the layer is missing / painted for
    // another sky (self-heal: e.g. a previous instance tore it down).
    if (this._key !== key || !existing || existing.dataset.key !== key) {
      this._key = key;
      this._paint(key);
    }
    // strip
    const icon = this.shadowRoot.querySelector("ha-icon");
    const t = this.shadowRoot.querySelector(".t");
    const s = this.shadowRoot.querySelector(".s");
    icon.setAttribute("icon", ICONS[sc.condition] || "mdi:weather-cloudy-alert");
    t.textContent = LABELS[sc.condition] || (sc.w ? sc.condition : sc.entity ? "Weather unavailable" : "No weather entity");
    if (Number.isFinite(sc.temp)) {
      const unit = (sc.w.attributes.temperature_unit || "°C");
      let text = `${Math.round(sc.temp * 10) / 10} ${unit}`;
      if (this._config.feels_like !== false && Number.isFinite(sc.feelsC)) {
        const feelsShown = sc.unitF ? (sc.feelsC * 9) / 5 + 32 : sc.feelsC;
        if (Math.abs(feelsShown - sc.temp) >= 2) text += ` · feels ${Math.round(feelsShown)}°`;
      }
      s.textContent = text;
    } else s.textContent = "";
    this.shadowRoot.querySelector("ha-card").classList.toggle("dark", sc.dark);
    const tag = this.shadowRoot.querySelector(".p");
    tag.hidden = !sc.preview;
    // A preview from the address names what it forces (full text on hover).
    const tagText = URLP ? `PREVIEW ${URLP.label}` : "preview";
    if (tag.textContent !== tagText) { tag.textContent = tagText; tag.title = URLP ? tagText : ""; }
    tag.classList.toggle("u", !!URLP);
    DECOR.sync(); // snow caps follow the weather (cheap when nothing changes)
  }

  // Developer / testing: force any of condition, temperature, humidity,
  // wind_speed, band, phase, elevation, rising, date (see the header). Unset
  // keys follow the live entities; null or {} clears. Re-renders at once.
  setPreview(overrides) {
    this._preview = overrides && typeof overrides === "object" && Object.keys(overrides).length ? { ...overrides } : null;
    this._rerender();
  }

  clearPreview() {
    this.setPreview(null);
  }

  _rerender() {
    if (!this._config) return;
    this.hass = this._hass || { states: {} };
    if (this._connected) SHOW.rearm(); // the date may have changed
  }

  connectedCallback() {
    urlPreviewChanged(); // HA may have navigated to an address with a new sf_preview
    this._connected = true;
    if (NAMES.rivals.length) {
      // The dev build draws nothing on a view that also has the release card.
      // Checked now, again once the view has settled (HA attaches the cards
      // one by one), then every second while connected (the view may change).
      // A card that was drawing and is attached again (a view re-render, edit
      // mode, a card moved) carries on at once, as the release card does:
      // waiting would leave it out of the live set for 300 ms, and the old
      // attachment's teardown timer would take the sky down and rebuild it.
      this._off = rivalOnView(this) ? true : this._off === false ? false : "wait";
      clearTimeout(this._checkT);
      clearInterval(this._watch);
      SkyfolkCard._watched.add(this);
      this._checkT = setTimeout(() => this._check(), 300);
      this._watch = setInterval(() => this._check(), 1000);
      if (this._off === true && this._hass) this._notice();
      if (this._off) return;
    }
    this._start();
  }

  // The card draws: it joins the live set (sky layer, shows, decorations).
  _start() {
    SkyfolkCard._live.add(this);
    if (this._key) this._paint(this._key);
    SHOW.arm();
    DECOR.sync();
    if (!selfTestAuto && /[?&#]sf_selftest=/.test(location.search + location.hash)) { selfTestAuto = true; this.runSelfTest(); }
  }

  // Dev build: look for the release card in this view; stop drawing when one
  // is there (the notice replaces the strip), start again when it has gone.
  // Not while the tab is hidden (nothing is drawn then); the tab coming back
  // checks at once (the listener after the class).
  _check() {
    if (!this._connected || document.hidden) return;
    if (rivalOnView(this)) {
      if (this._off === true) return;
      const drawing = this._off === false;
      this._off = true;
      if (drawing) {
        SkyfolkCard._live.delete(this);
        if (SHOW.run && SHOW.run.owner === this) SHOW.stop();
        if (SkyfolkCard._live.size === 0) SkyfolkCard._remove();
        else { SHOW.arm(); DECOR.sync(); }
      }
      if (this._hass) this._notice();
    } else if (this._off !== false) {
      this._off = false;
      this._key = null;
      this._start();
      if (this._hass) this.hass = this._hass; // the strip back, and the sky painted
    }
  }

  // The strip of a dev card that is off (see _check).
  _notice() {
    const r = this.shadowRoot;
    if (!r) return;
    r.querySelector("ha-icon").setAttribute("icon", "mdi:weather-cloudy-alert");
    r.querySelector(".t").textContent = NAMES.off;
    r.querySelector(".s").textContent = "";
    r.querySelector(".p").hidden = true;
  }

  disconnectedCallback() {
    this._connected = false;
    clearTimeout(this._checkT);
    clearInterval(this._watch);
    SkyfolkCard._watched.delete(this);
    SkyfolkCard._live.delete(this);
    // A card pass was measured in this card's view: end it.
    if (SHOW.run && SHOW.run.owner === this) SHOW.run.halt();
    // Give a re-attach (e.g. view re-render) a moment before tearing down, and
    // only tear down when no other instance is on screen: HA re-creates card
    // elements on load, and the old instance's timer used to delete the layer
    // the new instance had just painted (background shown on ~50 % of loads).
    setTimeout(() => {
      if (SkyfolkCard._live.size === 0) return SkyfolkCard._remove();
      // Another instance (e.g. on the next view) carries on: the show and the
      // decorations move to it, with a fresh window.
      if (SHOW.run && !SHOW.run.owner.isConnected) { SHOW.stop(); SHOW.arm(); }
      DECOR.sync();
    }, 300);
  }

  _paint(key) {
    if (!this._connected || this._off) return;
    const [condition, phase, darkStr, band] = key.split("|");
    const dark = darkStr === "true";
    const layer = SkyfolkCard._layer();
    const family = SF.FAMILY[condition] || "cloudy";
    const cfg = this._config;
    const sky = SF.sky(family, band, phase, {
      bandStrength: Math.min(1.6, Math.max(0.5, Number(cfg.band_strength) || 1)),
      phaseStrength: Math.min(1.5, Math.max(0.3, Number(cfg.phase_strength) || 1)),
    });
    const intensity = Math.min(1.5, Math.max(0.3, Number(cfg.intensity) || 1));
    layer.dataset.key = key;
    layer.style.background = sky.css;
    layer.className = `${sky.night ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
    // A soft tint keeps white cards readable on light skies and lifts dark mode slightly.
    const tint = dark ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.08)";
    layer.innerHTML = layersFor(condition, family, sky, band, intensity) + `<div class="l tint" style="--sf-tint:${tint}"></div>`;
    // Night skies are dark: lift the section headings and the top bar to light text.
    // (Card contents keep their own colours; cards are opaque.)
    SkyfolkCard._textVars(sky.night);
  }

  static _textVars(light) {
    const s = document.documentElement.style;
    const vars = {
      "--ha-heading-card-title-color": "#f2f5f8",
      "--ha-heading-card-subtitle-color": "#d5dbe2",
      "--app-header-text-color": "#f2f5f8",
      // the top bar is solid white by default; make it a translucent dark band at night
      "--app-header-background-color": "rgba(10,16,26,.35)",
    };
    for (const [k, v] of Object.entries(vars)) light ? s.setProperty(k, v) : s.removeProperty(k);
  }

  static _layer() {
    let el = document.getElementById(LAYER_ID);
    if (!el) {
      const style = document.createElement("style");
      style.id = LAYER_ID + "-style";
      style.textContent = CSS;
      document.head.appendChild(style);
      el = document.createElement("div");
      el.id = LAYER_ID;
      document.body.appendChild(el);
    }
    // HA paints its own opaque view background (hui-view-background, z-index -1,
    // `var(--lovelace-background, var(--primary-background-color))`). Whether our
    // body-level layer ends up above or below it depends on stacking order, so
    // make the view background transparent while the card is live. Custom
    // properties inherit through shadow roots, so setting it on <html> is enough.
    document.documentElement.style.setProperty("--lovelace-background", "transparent");
    // HA 2026.11 added a second opaque backdrop behind every panel
    // (partial-panel-resolver::before, `var(--ha-panel-background, …)`).
    document.documentElement.style.setProperty("--ha-panel-background", "transparent");
    return el;
  }

  // Start a seasonal show's active window now (id from SEASONS, optionally
  // with a part and day index: "christmas:lead:1"; default: the
  // seasonal_preview one or the one active on the effective date). Resolves
  // true once the window has played (or was stopped), false if none played.
  playSeasonal(id) {
    if (this._off) return Promise.resolve(false);
    return SHOW.play(id, this);
  }

  // Run the live self-test on this page (see tests/README.md). Resolves with
  // the JSON report; options: { force: true } also plays the show with reduced
  // motion, { panel: false } shows no results panel.
  runSelfTest(options) {
    return selfTest(this, options);
  }

  static _remove() {
    SHOW.stop();
    DECOR.stop();
    const el = document.getElementById(LAYER_ID);
    if (el) el.remove();
    const st = document.getElementById(LAYER_ID + "-style");
    if (st) st.remove();
    // The other build's sky is on the page (a dev card and a release card on
    // two views of one dashboard): the variables on <html> are its own now.
    if (OTHER_LAYERS.some((id) => document.getElementById(id))) return;
    document.documentElement.style.removeProperty("--lovelace-background");
    document.documentElement.style.removeProperty("--ha-panel-background");
    SkyfolkCard._textVars(false);
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: "full", rows: 1, min_rows: 1, max_rows: 2 };
  }
}

// Connected instances; the shared layer is removed only when this is empty.
SkyfolkCard._live = new Set();
// Dev build: the attached cards that look for a release card on their view
// (_check), drawing or not. The tab coming back checks them at once.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// The address changed (SPA navigation, edited hash): apply a new or cleared
// URL preview to every card; an address without the parameter changes nothing.
function urlPreviewChanged() {
  if (!urlPreviewRead()) return;
  SHOW.stop();
  for (const c of SkyfolkCard._live) c._rerender();
  SHOW.rearm();
}
for (const ev of ["popstate", "hashchange", "location-changed"]) window.addEventListener(ev, urlPreviewChanged);

// The card's name, and the old name as an alias (a subclass, because a
// class can be registered only once), so dashboards written for the old
// name keep working. The dev build has no alias (NAMES).
class SkyfolkLegacyAlias extends SkyfolkCard {}
if (!customElements.get(NAMES.tag)) customElements.define(NAMES.tag, SkyfolkCard);
if (NAMES.alias && !customElements.get(NAMES.alias)) customElements.define(NAMES.alias, SkyfolkLegacyAlias);

// The card picker (only the new name is listed).
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c && c.type === NAMES.tag)) {
  window.customCards.push({
    type: NAMES.tag,
    name: NAMES.title,
    description: NAMES.description,
    preview: false,
  });
}
console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

// ==== card/99-test-hook.js ====
// ---------------------------------------------------------------- test hook
// For the unit tests (tests/unit, plain Node), the browser tests and the live
// self-test only: references to the internals, nothing new is computed.
// Home Assistant loads this file as a module resource and never imports it,
// so the export changes nothing there. Not an API: names may change.
// A season's own internals: __test.season(id).internals.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, headroom, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, resolveDate, forcedBeat, parsePick,
  SEASONS, season: (id) => SEASONS.find((s) => s.id === id) || null, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, seasonOn, seasonFor, seasonCtx, beatCtx, phaseOk,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  SHOW, DECOR, CAPS, DIALOG, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
});
