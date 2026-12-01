# Changelog

## Unreleased

Nine regional Romanian shows (27 shows in all), and shows that share a day
now take turns.

- New show: Maslenița (#19), Cheese Week and Forgiveness Sunday of the
  Lipovan Russians of Dobrogea: a household fries blini and the stack grows
  day by day while neighbours dance in a chain; on Forgiveness Sunday young
  and old meet on a card and bow (Orthodox Easter − 49, a six-day lead-up,
  one quiet day after).
- New show: Cucii (#20), Muntenia, the Monday that opens Lent: a tall
  paper-flower mask is made on the cards, then masked runners with bell
  belts scatter the last grey wisps of winter (snow drifts when it snows)
  and wish a neighbour health with a soft tap on the shoulder or a
  handshake.
- New show: Lăzărelul (#21), Dobrogea: the girls' chain dance from yard to
  yard on the Saturday before Florii, with a rehearsal day before and a
  quiet day after (the dress drying, the basket empty).
- New show: Junii Brașovului (#22): the riders of Brașov trot the cards
  behind their banner, one of seven groups at a time, then the hora and the
  mace by the rocks; Friday's blanket toss and Saturday's meadow before it.
- New show: Caloianul (#23), the clay rain-doll (Muntenia and Dobrogea;
  the third Tuesday after Orthodox Easter to the Thursday, with a making
  day before and the feast after).
- New show: Paparuda (#24), the rain-calling dance: a leaf-clad child,
  clapping friends and buckets of water on the third Thursday after
  Orthodox Easter, with buckets drying the day after. Its lead-up (leaves
  cut the day before) falls on Caloianul's second main day, so it shows
  only with Caloianul switched off.
- New show: Armindeni (#25, 1 May), the May pole at the gate: carried home
  on the eve, raised on the day with a fiddler and a cloth of wormwood
  wine, left to wait for the wheat. Rain on the day gets its own moment.
- New show: Sâmbra oilor (#26), the measuring of the milk on the first
  Sunday of May, or the Sunday after when that is Orthodox Easter
  (Maramureș and Țara Oașului): the fold goes up, the ewes
  are milked at the gate and the milk measured and tallied, a meal with a
  fiddler, then the flock climbs to the mountain.
- New show: Tânjaua de pe Mara (#27), Maramureș, the second Sunday of May:
  the plough team cuts the first furrow, the yoke poles are dressed by a
  carved gate, pairs of lads pull the ploughman on his cart to the stream
  where a pail splashes him (in real rain the sky does it), and the village
  dances; on Monday shoots stand in the furrow.
- Shows whose main days fall on the same date take turns, one run window
  each, instead of one always winning (8 Martie and Mărțișor on 8 March,
  Caloianul and Paparuda every year, Rusalii and 1 Iunie when they meet).
  The first window after the page opens plays the show the clock gives, so
  short visits see each; whose turn it is lives in the page's memory only.
- Every holiday names where it is kept (`region`): "nationwide", or its
  regions by name. It is for people (the future editor's tags) and plays
  no part in which show plays.
- For show authors: a group walking a route with stops (`groupPass`) and
  its route helpers (`legDir`, `onLeg`, `trailSpot`, `stretchLeg`,
  `cardLeg`, `edgeLeg`, `routeStops`); a date rule that moves when it
  falls on Orthodox Easter Sunday (`DATE.nthWeekday`'s fifth argument);
  wind as a shared look (`windOf`,
  `sway`); tiled strips along a card edge (`edgeStrip`); a directed puff.
  See `dev/SEASONS.md`.
- A particle that grows as it animates (a firework's flash) is held clear
  of the weather strip at its largest.
- Tests: a browser suite at screen sizes from a phone to 6K. On a big
  screen with more than 80 cards in view, the cards after the 80th get no
  caps or shows yet (a known gap in the backlog).

## 0.1.2

**Manual installs: copy every `.js` file of this release.** The card is now
a folder of files: `skyfolk.js`, one `skyfolk-show-<id>.js` per show and
`skyfolk-selftest.js`. Put all of them in `config/www/skyfolk/` and point
the resource at `/local/skyfolk/skyfolk.js?v=N`; if you keep your 0.1.0
install at `/local/skyfolk.js`, copy every file of the release next to it
instead. Either way, bump `?v=` so browsers fetch the new files. Without
the show files the sky still works, but no show plays (the browser console
names the missing file). Marketplace installs need nothing: the update
brings every file.

The beta (0.1.2-beta.1) was checked on a real Home Assistant updated from
0.1.0 by the Marketplace: every file of the release was installed side by
side, the dashboard loaded only the core and the show that was due, and the
live self-test passed.

- Each show now ships as its own file, and the card loads a show only when
  it is due: a dashboard downloads the core (about 130 KB, 44 KB
  compressed) and the one show it plays, instead of the whole 930 KB. No
  visible change.
- A dashboard left open picks up a newly due show without a reload: the
  card loads it before the show starts and fetches the next one ahead of
  time. Everyday shows (the snowman) are loaded once after the card
  appears, if switched on.
- The card fetches nothing but its own files, from its own folder, with the
  same cache tag. Nothing is fetched with reduced motion or
  `seasonal: false`.
- A show file that cannot be loaded is skipped, the sky stays, and the card
  tries again later. A show file from another release is refused until the
  page is reloaded with matching files.
- The live self-test loads the show it checks, and reports whether its file
  loaded.

## 0.1.2-beta.1

**Manual installs: copy every `.js` file of this release.** The card is now
a folder of files: `skyfolk.js`, one `skyfolk-show-<id>.js` per show and
`skyfolk-selftest.js`. Put all of them in `config/www/skyfolk/` and point
the resource at `/local/skyfolk/skyfolk.js?v=N`; if you keep your 0.1.0
install at `/local/skyfolk.js`, copy every file of the release next to it
instead. Either way, bump `?v=` so browsers fetch the new files. Without
the show files the sky still works, but no show plays (the browser console
names the missing file). Marketplace installs need nothing: the update
brings every file.

A beta of 0.1.2, for trying the split of the card into a core file and one
file per show before the stable release. The Marketplace offers it only to
those who switch on pre-releases for Skyfolk. The changes are the ones
listed under 0.1.2 below.

## 0.1.0

First public release.

- A living weather sky behind the whole dashboard, from the weather entity
  and the sun: condition, "feels like" temperature and time of day. A slim
  weather strip on the dashboard.
- 18 shows on the dashboard cards: 17 Romanian holidays and a snowman for
  snowy days without a holiday. Each holiday is a small story over several
  days and reacts to the real weather, daylight and temperature.
- Card type `custom:skyfolk-card`; the old name `custom:weather-background`
  still works as an alias.
- `entity` is optional: without it the card follows the first `weather.*`
  entity; with none, the strip says so and the sky stays neutral.
- Listed in the dashboard's card picker.
- Try a show out of season from the page address (`#sf_preview=…`), and check
  an installed card with the live self-test (`?sf_selftest=1`), which is
  loaded from the card's own folder.
- Installable from the Home Assistant Marketplace as a custom repository, or
  by hand. The README's install steps follow the Marketplace documentation
  (Home Assistant 2026.11).
- Each release carries both files, `skyfolk.js` and `skyfolk-selftest.js`,
  so a Marketplace install gets the self-test too.
- Scrolling early in a show no longer flashes characters under the weather
  strip: characters leave from the opacity they have at that moment.
- Sfânta Maria's afterglow: the sailor now starts on a card with bunting and
  takes it down from the first pass.
