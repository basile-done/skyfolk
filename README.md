# Skyfolk

Skyfolk is a dashboard card for Home Assistant. It paints a living weather sky
behind the whole dashboard: the colours and the animated layers (clouds, rain,
snow, fog, stars, a storm's lightning) follow the current weather, the
temperature and the time of day. Around holidays, 76 small pixel-art shows
play on the dashboard cards themselves: characters walk on the card tops, jump
from card to card and leave things behind. Today there are seven calendars: 26
Romanian holidays (eight of them regional customs, such as the Cucii of
Muntenia or the Tânjaua of Maramureș), 16 Portuguese (ten of them regional,
such as São João in Porto or the Caretos of Trás-os-Montes), eight French,
seven American, six German, 19 Dutch and five Serbian (the lantern walk
of 11 November is in both the German and the Dutch calendar), plus a snowman for snowy days and
fireflies for clear, mild nights without a holiday. More calendars are
planned.

<p align="center"><img src="docs/images/christmas-night.webp" width="100%" alt="Christmas night in the snow on a desktop dashboard: snow falls over snow-capped cards, the sleigh crosses the top of the view, a tree and gifts stand on a card, the porch camera shows the night"></p>

## Quick start

> **Installed it? Nothing shows until you add the cards to a dashboard.**
> Installing only puts the files in place. The steps below take about a
> minute, all in Home Assistant's dashboard editor.

1. **Install** from the Marketplace: **Settings → Marketplace → Add from
   link**, enter `https://github.com/basile-done/skyfolk`, open
   **Skyfolk**, select **Install**, then reload the browser. (A manual
   install and the details are under [Install](#install).)
2. **Open your dashboard for editing:** select the pencil (**Edit
   dashboard**) in the upper-right corner. If Home Assistant made the
   dashboard for you, it asks you to **Take control** first: accept.
3. **Add the Skyfolk card:** select **Add card**, type **Skyfolk** in the
   search box and pick **Skyfolk**. Put it at the top of the view; it takes
   the full width by itself and paints the sky behind the whole view. A
   view with a background image of its own (in the view's settings) keeps
   it, and it covers the sky: remove it there to see the sky. The editor
   says so in its Sky section.
4. **Add the "what's on today" card:** select **Add card** again, type
   **Skyfolk** and pick **Skyfolk: what's on today**. Place it anywhere on
   the same view. It names today's show and, tapped, tells what each one is
   about. It is also the easy way into Skyfolk's settings: the Skyfolk
   card's own box is hard to find, because it draws behind the view.
5. **Set Skyfolk up:** while the dashboard is still in edit mode, select
   **Edit** on the "what's on today" card. The Skyfolk settings open (if
   YAML appears instead of the form, select **Show visual editor**). Pick
   your weather entity, add a country (its national and regional
   holidays), tick or untick single holidays, and try any show with its ▶
   button (it plays on the dashboard once you close the dialog).
6. **Save**, then **Done**. The settings are written into the Skyfolk
   card; the "what's on today" card keeps nothing of its own. To change
   them later, edit the "what's on today" card again.

A new card starts with the calendar of your home's country when Skyfolk
has one (otherwise no holidays are ticked, and the "what's on today" card
asks you to pick a country). If the weather strip says "No weather
entity", see [Requirements](#requirements). Everything else is optional;
every option is under [Configuration](#configuration).

**Dashboards kept in YAML** have no card editor in Home Assistant: see
[Setup for YAML dashboards](#setup-for-yaml-dashboards) at the end.

## Requirements

- **Home Assistant 2026.11 or later.**
- **The Sun integration** (`sun.sun`): its elevation sets the time of day
  (night, dawn, morning, afternoon, dusk) and the date of the shows, which
  changes at the sun's lowest point. Most installs have it; if yours does
  not, add it under **Settings → Devices & services → Add integration →
  Sun**. Without it (or while it is unavailable) the card works out the
  sun's position in the browser from the home's location (**Settings →
  System → General**); without a location either, the sky stays in the
  afternoon.
- **A weather entity** (any `weather.*`, for example from the Met.no or
  Open-Meteo integration: **Settings → Devices & services → Add
  integration**). Without one the card plays a clear sky and its strip says
  "No weather entity".

The visual editor warns when the sun entity is missing, unavailable or unknown, and when the weather entity is missing (none at all, or the one you set).

## What you see

On the dashboard the card itself is a slim weather strip (condition,
temperature, "feels like"); tapping it opens the weather entity's dialog.

After rain, small puddles stand on the card tops for up to four hours and
dry as the rain gets older: they fill while it rains (with tiny ripples),
freeze in the cold, and shrink one size an hour once it stops. To know about
rain from before the page was opened, the card asks Home Assistant once per
page load for the weather entity's last 4 hours of history; nothing else is
ever asked.

**Only the shows, without the sky.** Switch off "Sky and weather" in the
editor (`sky: false`) and the dashboard keeps its own background and theme:
no sky, clouds, rain, snow, stars or lightning behind it, no change to the
top bar or the headings, and no puddles (nor their history request). The
weather strip stays, and the shows play on the cards as before, still
following the real weather, the sun and the temperature: snow caps come
with a show while it snows, and a figure may carry an umbrella while it
rains outside, with no rain drawn on screen.

<p align="center"><img src="docs/images/sf-ilie-storm.webp" width="100%" alt="A summer thunderstorm on the Outside view: rain over the sky and the cards while Sf. Ilie's chariot of fire crosses the dashboard"></p>

<p align="center">
  <img src="docs/images/phone-koningsdag.png" width="32%" alt="King's Day on a phone: a street market in orange on the card tops">
  <img src="docs/images/phone-halloween.png" width="32%" alt="Halloween at dusk on a phone: children in costume go from jack-o'-lantern to jack-o'-lantern">
  <img src="docs/images/phone-martinstag.webp" width="32%" alt="Martinstag night on a phone: St Martin on the white horse leads the lantern walk across the cards, a goose in front">
</p>

<p align="center">
  <img src="docs/images/new-year-midnight.png" width="49%" alt="New Year's Eve at midnight: neighbours in paper hats on a card top by the lit ball, a firework bursting over the next card">
  <img src="docs/images/junii-ride.png" width="49%" alt="The Junii of Brașov ride past a small gate along the card tops, a banner at their head">
</p>

The pictures come from the project's demo dashboard (an invented home with drawn camera pictures), at 1920×1080 on a desktop and 390×844 on a phone; the moving ones are short loops.

## What makes it different

- **The cards are the stage.** Characters use your dashboard's cards as
  platforms seen from the side: they stand and walk on the card tops, hop
  across the gaps, and things land on the cards. Nothing is drawn inside a
  card, and taps always reach the card underneath.
- **Holidays are small stories over several days.** Most shows have a lead-up
  (usually the two days before), the day itself and an afterglow (usually the
  two days after), and each day looks different.
- **Shows react to the real weather, daylight and temperature.** Umbrellas in
  rain, snow on hats and snow caps on the cards, lanterns at night and in fog,
  sunglasses in the heat, a slip on ice. The aim is that every show works in
  every weather, in either hemisphere; a few gaps remain (see Known limits).

## Install

Skyfolk is a set of JavaScript files that live together in one folder: the
card itself, `skyfolk.js`, loaded as a dashboard resource; one file per show,
`skyfolk-show-<id>.js`, which the card loads from its own folder when that
show is due; a few `skyfolk-helpers-<name>.js` files, shared pieces that
only some shows use, loaded once with the first show that needs one;
`skyfolk-editor.js`, the visual editor, loaded only when you
open the card's editor; `skyfolk-today.js`, the optional "what's on today"
card, loaded only where that card is placed; `skyfolk-about-<id>.js` files,
the text that card shows about each show, loaded only when you open it on
the show's day (or open that holiday's row in the visual editor); and `skyfolk-selftest.js`, loaded only when you run
the live self-test. Install every `.js` file of a release, always all of them
together: the card plays no show from a file of another version.

### From the Marketplace (custom repository)

Needs Home Assistant 2026.11 or later, where the Marketplace is built in, and
an administrator account.

1. In Home Assistant, open **Settings → Marketplace**, select **Add from
   link** (upper-right corner), enter `https://github.com/basile-done/skyfolk`
   under **GitHub link** and select **Add**. The first time, the Marketplace
   asks you to connect GitHub; custom repositories need that connection.
2. Open **Skyfolk** and select **Install**. The Marketplace puts every
   file of the release into `www/community/skyfolk/` (from 2026.12 it takes
   them in one download, the release's `skyfolk.zip`) and adds the dashboard
   resource `/local/community/skyfolk/skyfolk.js` for you, with a version
   tag that changes on every update.
3. Reload the browser, then add the card to a dashboard (below).

If you manage dashboard resources in YAML, the Marketplace cannot add the
resource itself: the install dialog shows the entry to add to your
configuration (type `module`).

Updates from the Marketplace need nothing more: it takes every file of the
new release and changes the version tag itself.

### Manual

1. Download `skyfolk.zip` from the release's assets and unpack it, or
   download every `.js` file of the release (from the release's assets, or
   from `dist/`): `skyfolk.js`, every `skyfolk-show-<id>.js`, every
   `skyfolk-helpers-<name>.js`, `skyfolk-editor.js`, `skyfolk-today.js`,
   every `skyfolk-about-<id>.js` and `skyfolk-selftest.js`.
2. Copy them all into one folder, `www/skyfolk/` in your Home Assistant
   configuration folder (`config/www/skyfolk/`; `www` is served as
   `/local/`, so the folder is `/local/skyfolk/`).
3. Add the resource: **Settings → Dashboards → ⋮ → Resources → Add
   resource**, URL `/local/skyfolk/skyfolk.js?v=1`, type **JavaScript
   module**.
4. After every update, copy every `.js` file of the new release over the old
   ones and bump the number (`?v=2`, `?v=3`, …): browsers cache the files,
   and the card finds its show files with the same `?v=` as itself.

**Upgrading a single-file install** (0.1.0, resource `/local/skyfolk.js`):
copy every `.js` file of the release next to your existing `skyfolk.js` (in
`www/`) and bump `?v=`; or move to the folder above, change the resource to
`/local/skyfolk/skyfolk.js?v=N` and delete the old files from `www/`.

The Marketplace adds its own version tag; for a manual install bump `?v=`.

## Configuration

Add the card at the top of a view, full width (it asks for the full width
itself). The minimal configuration:

```yaml
type: custom:skyfolk-card
```

Without `entity`, the card follows the first `weather.*` entity in
alphabetical order. If there is none, the strip says "No weather entity" and
a clear sky plays (a set entity that is missing or unavailable leaves a
neutral sky). Dashboards written for the card's old name,
`custom:weather-background`, keep working (an alias).

**Without YAML:** add the card from the card picker ("Skyfolk") and open
its editor. It has the weather entity, the shows (a switch for all of them,
the calendars, a searchable list of every holiday with its next date, the
everyday shows), the show rhythm, the sky's switch and sliders and the sun entity. A
holiday's ▶ button plays it on the dashboard once you close the dialog (not
on a device that asks for reduced motion). The editor writes only what
differs from the defaults; options it has no control for (`bands`,
`preview`) are kept and listed under "Advanced".

**The cards.** The release has two cards, both in the card picker:

- **Skyfolk** (`custom:skyfolk-card`): the sky and the shows, as above.
- **Skyfolk: what's on today** (`custom:skyfolk-today-card`, optional): a
  small card with no sky of its own. Its line names today's show; tapped,
  it explains what plays on the dashboard today, phase by phase (dawn,
  morning, afternoon, dusk, night): the show or the shows taking turns,
  whether it is the day itself, a lead-up or an afterglow, the everyday
  shows on a day without a holiday, the weather now, and a few words on
  what each show is about: what the holiday is and what each scene on the
  cards shows, with the phases that play the same scene together, and the
  sources of its facts. It reads the
  Skyfolk card on the same page (its shows, its date, its weather); on a
  page without one it takes the same keys from its own configuration
  (`entity`, `sun`, `shows`, `seasonal`). It needs no options:
  `type: custom:skyfolk-today-card`. Its visual editor edits the Skyfolk
  card's options and, on Save, writes them into the Skyfolk card's entry
  (two saves of the dashboard: Home Assistant's own, then the move); the
  editor names the Skyfolk card it edits (the first one drawing, on this
  view or another) and says why when it cannot save (no Skyfolk card yet,
  a dashboard made by a strategy or by Home Assistant). On a dashboard
  kept in YAML Home Assistant opens no card editor at all: the card's line
  and its tap dialog say how to set the Skyfolk card's YAML instead
  (`shows:` with `cultures: [...]`), and for a dashboard made by a strategy
  or by Home Assistant, to take control first. Undo in Home Assistant's
  edit mode takes back one save at a time, so a Save from this editor
  takes two undos; after one, the card says that settings are waiting in
  it.

**About the Calendars.** Holidays are grouped into Calendars, and into
national and regional ones, only to make picking easier. The grouping says
nothing about whose holidays these are, or who should see them. Anyone,
anywhere, can turn on any show.

A fuller example:

```yaml
type: custom:skyfolk-card
entity: weather.home
sun: sun.sun
intensity: 80
shows:
  holidays: { rusalii-ro: false }
  everyday: { snowman: false }
versions: { intensity: 2 }
```

All options:

| Option | Default | Meaning |
| --- | --- | --- |
| `entity` | first `weather.*` entity | The weather entity the sky and the shows follow. |
| `sun` | `sun.sun` | The sun entity; its elevation sets the time of day (night, dawn, morning, afternoon, dusk). Missing or unavailable: the sun computed in the browser from the home's location. |
| `sky` | `true` | `false`: no sky behind the dashboard and no puddles; the dashboard keeps its own background and theme. The weather strip stays, and the shows still play and follow the real weather. The editor's "Sky and weather" switch. Since 0.3.0. |
| `intensity` | `100` | Speed and strength of the sky's animation, in percent: a whole number from 30 to 150. Set by hand, it needs `versions: { intensity: 2 }` (below). |
| `feels_like` | `true` | Colour the sky by the "feels like" temperature (from temperature, humidity and wind); `false` uses the plain temperature. |
| `band_strength` | `100` | How far the temperature pushes the colours, in percent: a whole number from 50 to 160. Set by hand, it needs `versions: { band_strength: 2 }`. |
| `phase_strength` | `100` | Strength of the dawn and dusk tint, in percent: a whole number from 30 to 150. Set by hand, it needs `versions: { phase_strength: 2 }`. |
| `bands` | `freezing: 0`, `cold: 8`, `cool: 16`, `mild: 24`, `warm: 30` | Upper bounds of the temperature bands in °C, whole degrees from −60 to 60; above `warm` is hot. Give only the keys you want to change. |
| `seasonal` | `true` | `false` turns all shows off (the sky stays). |
| `shows` | the whole Romanian calendar, every everyday show on | Which shows play. `cultures`: the groups followed, now and in later releases: a calendar (`romania`, `france`, `germany`, `netherlands`, `portugal`, `serbia`, `usa`) for all its holidays, or one half of it, `romania/national` or `romania/regional`; for example `[romania]` or `[france, germany/national]`; `[]` for none. `holidays`: single holidays switched by hand, e.g. `{ rusalii-ro: false, paques-fr: true }` (off inside a followed group, on outside). `everyday`: changes to the everyday shows, e.g. `{ snowman: false }`. The visual editor writes this. |
| `seasons` | none | The older way to turn single shows on or off by id, e.g. `seasons: { snowman: false }`; still read. Where `shows` names the same show, `shows` wins; the editor moves these into `shows` when it saves. |
| `breaks` | `false` | `false`: the shows play without a pause. `true`: a show plays for `play_minutes`, then rests for `break_minutes`. |
| `play_minutes` | `1` | With breaks: minutes a show keeps playing in one go, a whole number from 1 to 99. |
| `break_minutes` | `3` | With breaks: minutes of rest between two runs, a whole number from 1 to 99. |
| `puddles` | `true` | `false`: no puddles on the cards after rain (and no history request). With `sky: false` they are off unless `puddles: true` is written. |
| `seasonal_preview` | none | For trying things out: play this show whatever the date (`craciun-ro`, `craciun-ro:lead`, `craciun-ro:after:1`). |
| `preview` | none | For trying things out: force the inputs, e.g. `preview: { condition: snowy, phase: night, temperature: -4, date: 2026-12-24 }`. Keys: `condition`, `phase`, `elevation`, `rising`, `temperature`, `humidity`, `wind_speed`, `band`, `date`, `puddles` (0–4), `noon` (the hour after solar noon), `sky` (`false` or `true`, over the `sky` option). |
| `versions` | none | The version of each setting chosen under a version above 1, written by the visual editor. When an update changes what a setting means, a value chosen under its old version has no effect (the new default applies) until you save in the editor. The sky's three strengths are at version 2 since 0.2.8 (whole percents; they were decimals before): when you set one by hand, give its entry too, e.g. `versions: { intensity: 2, phase_strength: 2 }`; nothing else needs one by hand. |

`seasonal_run` and `seasonal_pause` (the old rhythm) are no longer read:
the shows play without a pause unless you set `breaks: true`.

While a preview is active the strip shows a small PREVIEW tag. The developer
options and the card's methods are described in
[dev/DEVELOPER.md](dev/DEVELOPER.md).

## The shows

Dates are the window in which a show plays: lead-up, the day, afterglow.
When two windows meet, the day itself beats a lead-up, which beats an
afterglow, so a show may be cut short by its neighbour. Shows whose days
fall on the same date take turns, one run each (Caloianul and Paparuda share
a Thursday every year). A regional custom names its region. Every show of
the calendars you pick, national and regional, is on by default (Romania's
when you pick none); follow only a calendar's national or regional half if
you prefer, and switch off any show you do not want; any show of any
calendar can be turned on. In the YAML a holiday's id
goes under `shows: holidays:`, the snowman's and the fireflies' under
`shows: everyday:`.

**Romania** (`romania`, the calendar a card plays without `shows:`). Until
0.3.0 these ids had no `-ro` (`christmas` for Crăciun, `paste`, `rusalii`,
…); the old ids still work wherever you give an id (`shows:`, `seasons:`,
`seasonal_preview`, preview links), and the visual editor writes the new
ones when you save.

| Id | Show | When |
| --- | --- | --- |
| `sf-andrei-ro` | Sfântul Andrei: garlic on the cards, wolves and shy ghosts by night | 28 Nov – 2 Dec (day 30 Nov) |
| `ziua-nationala-ro` | 1 Decembrie, National Day: tricolour bunting, hora dancers, a fly-past | 29 Nov – 3 Dec (day 1 Dec) |
| `mos-nicolae-ro` | Moș Nicolae: polished boots, filled at night | 4–8 Dec (day 6 Dec) |
| `ignat-ro` | Ignat: a pig's comedy escape from the farmer | 18–22 Dec (day 20 Dec) |
| `craciun-ro` | Crăciun, Christmas: carollers and a fir tree, then Santa, the sleigh and gifts, then the Capra and Ursul | 21–28 Dec (day 25 Dec) |
| `anul-nou-ro` | Anul Nou, New Year: Plugușorul, a sorcova, midnight fireworks | 29 Dec – 3 Jan (days 31 Dec – 1 Jan) |
| `boboteaza-ro` | Boboteaza and Sf. Ion: frost, icicles, horses with ribbons, swimmers racing for a small wooden cross | 4–9 Jan (days 6–7 Jan) |
| `dragobete-ro` | Dragobete: two birds build a nest, snowdrops | 22–26 Feb (day 24 Feb) |
| `martisor-ro` | Mărțișor and Baba Dochia: snowdrops, a swallow brings the red-and-white cord, Baba Dochia sheds a coat a day | the two days before 1 Mar – 11 Mar (days 1–9 Mar) |
| `opt-martie-ro` | 8 Martie: a card and flowers for mum | 6–10 Mar (day 8 Mar) |
| `maslenita-ro` | Maslenița (Dobrogea, the Lipovan villages of the Danube Delta): Cheese Week by the lagoon, a stack of blini that grows day by day, a chain dance, young and old bowing on Forgiveness Sunday | Monday to the Monday after (day Forgiveness Sunday, Orthodox Easter − 49 days) |
| `cucii-ro` | Cucii (Muntenia, Brănești): a paper-flower mask is made, masked bell-runners scatter winter's wisps and wish a neighbour health | Saturday to Monday (day the Monday that opens Lent, Orthodox Easter − 48 days) |
| `lazarelul-ro` | Lăzărelul (Dobrogea, Tulcea): girls rehearse the chain dance; on the day the chain winds from yard to yard and shares out eggs, flour and coins by lantern; the next day the dress dries on the line | Friday to Sunday (day the Saturday before Florii, Orthodox Easter − 8 days) |
| `florii-ro` | Florii, Orthodox Palm Sunday: willow catkins on the cards, a grandmother and her grandchild; on the morning of the day the willow goes to a small church far off and comes home | Friday to Tuesday around Palm Sunday (Orthodox Easter − 7 days) |
| `paste-ro` | Paște, Orthodox Easter: red eggs; in Easter Sunday's small hours the candle light carried home from a small church far off; the lamb, the hare's egg hunt | Good Friday to the Thursday after (days Sunday–Tuesday) |
| `junii-brasovului-ro` | Junii Brașovului (Transilvania, Brașov): a blanket toss, the meadow made ready, then the riders behind their banner, the open hora and the mace by the rocks | Friday to Sunday (day the first Sunday after Orthodox Easter, + 7 days) |
| `caloianul-ro` | Caloianul (Muntenia and Dobrogea): three girls shape a clay rain-doll, tuck it under flowers and send it drifting along the card tops while a small cloud brings the first drops | Monday to Saturday (days the third Tuesday to Thursday after Orthodox Easter, + 16 to + 18 days) |
| `paparuda-ro` | Paparuda (Muntenia, Oltenia, Dobrogea): a child in green leaves dances along the cards with clapping friends while villagers empty buckets of water; in real rain the buckets become rain hats | Wednesday to Friday (day the third Thursday after Orthodox Easter, + 18 days) |
| `armindeni-ro` | Armindeni: a May pole carried home and raised at the gate with a fiddler and wormwood wine, then left to wait for the wheat | 30 Apr – 3 May (day 1 May) |
| `sambra-oilor-ro` | Sâmbra oilor (Maramureș, Țara Oașului): the fold built, the ewes milked and each one's milk measured and tallied, a meal and a dance, then the flock climbs to the mountain | Friday to Tuesday (day the first Sunday of May; the Sunday after when that is Orthodox Easter) |
| `tanjaua-ro` | Tânjaua de pe Mara (Maramureș): pairs of lads at dressed yoke poles pull the first ploughman on his little cart to the stream for a splash, then dance by a carved gate | Friday to Monday (day the second Sunday of May) |
| `unu-iunie-ro` | 1 Iunie, Children's Day: a kite, bubbles, hopscotch, balloons | 30 May – 3 Jun (day 1 Jun) |
| `rusalii-ro` | Rusalii, Orthodox Pentecost: green branches, the Călușari dance along the card tops | Friday to Wednesday around Pentecost (Orthodox Easter + 49 days; days Sunday–Monday) |
| `sanziene-ro` | Sânziene: yellow flowers, a wreath, night fairies and fireflies | 22–26 Jun (day 24 Jun) |
| `sf-ilie-ro` | Sfântul Ilie: bees and hives, a fire chariot across the sky with a dark driver, the first honey | 18–22 Jul (day 20 Jul) |
| `sf-maria-ro` | Sfânta Maria and Navy Day: pilgrims with lanterns walk to a small white monastery and set candles by its gate, flag bunting, a brig with sailors | 13–17 Aug (day 15 Aug) |
**France** (`france`):

| Id | Show | When |
| --- | --- | --- |
| `chandeleur-fr` | La Chandeleur: crêpes tossed with a coin in hand, candles on the cards, the crib's santons wrapped and packed away, and the real sky read for winter's end | 2 Feb |
| `paques-fr` | Pâques: the bells grow small wings and fly from the belfry on Good Friday, fly back ringing on Easter morning and drop eggs over the gardens for the children's hunt | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `poisson-d-avril-fr` | Poisson d'avril: a child sticks paper fish on unsuspecting backs | 1 Apr |
| `premier-mai-fr` | Le 1er mai: a street seller's lily of the valley, a sprig pinned on a lapel | 1 May |
| `fete-de-la-musique-fr` | Fête de la musique: musicians tune up at dawn, a band on a lit stage at night | 21 Jun |
| `quatorze-juillet-fr` | Le 14 juillet: the firemen's ball on the eve, the village band, a long table, a torchlit walk and slow soft fireworks | 13–14 Jul (day 14 Jul) |
| `noel-fr` | Noël: an Advent window a day, the long supper of the 24th ending with the bûche, shoes by the tree filled by Père Noël with his basket on his back | 22–26 Dec (days 24–25 Dec) |
| `jour-de-l-an-fr` | Jour de l'An: mistletoe over the door, the long supper and the kiss at midnight, the postal worker's calendar and good wishes in the street | 31 Dec – 2 Jan (days 31 Dec – 1 Jan) |

**Germany** (`germany`):

| Id | Show | When |
| --- | --- | --- |
| `karneval-de` | Karneval: ties cut, street parades, Rosenmontag, the straw doll taken away, purses washed on Ash Wednesday | Thursday before Lent to Ash Wednesday (Western Easter − 52 to − 46) |
| `ostern-de` | Ostern: twigs hung with painted eggs, the Easter fire on Saturday evening, the hare hiding eggs at dawn and the children's hunt | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `siebenschlaefer-de` | Siebenschläfertag: a dormouse lays today's sky out as a seven-week forecast | 27 Jun |
| `martinstag-de` | Martinstag: lanterns, a goose, St Martin on the white horse at the head of the walk, the bonfire where he shares his cloak, bread men (also in the Dutch calendar) | 10–11 Nov (day 11 Nov) |
| `weihnachten-de` | Weihnachten: the Advent wreath and calendar, baking, the tree dressed on the 24th, children waiting at the closed door until the candles are lit, the goose on the 25th | 22–26 Dec (days 24–26 Dec) |
| `silvester-de` | Silvester: lucky charms set out, doughnuts with one filled with mustard, metal pouring, glasses raised and small fireworks at midnight, a quiet first of January | 31 Dec – 1 Jan |

**Netherlands** (`netherlands`; the regional shows name their region):

| Id | Show | When |
| --- | --- | --- |
| `driekoningen-nl` | Driekoningen zingen (Noord-Brabant): three children in paper crowns behind a star sing from door to door with a rommelpot, then for a jury and its egg cakes | 6 Jan |
| `carnaval-nl` | Carnaval (Limburg, Noord-Brabant): blue smocks on the line, the prince given the town's key, floats and the polonaise, a straw figure buried on Tuesday night, herring on Ash Wednesday | Friday before Lent to Ash Wednesday (days Western Easter − 49 to − 47) |
| `een-april-brielle-nl` | 1 april in Brielle (Zuid-Holland): windows chalked with drawings in the night, the shopkeeper's sponge, a craft stall and a lost pair of glasses | 31 Mar – 1 Apr (day 1 Apr) |
| `pasen-nl` | Pasen: a branch hung with eggs, eggs painted at the kitchen table, the hare at dawn, the egg hunt and the Easter loaf | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `paasvuren-nl` | Paasvuren (Overijssel, Gelderland, Drenthe): the stack of branches built, measured, and lit at dusk on Easter Sunday | Good Friday to Easter Sunday (day Easter Sunday, Western date) |
| `bloemencorso-bollenstreek-nl` | Bloemencorso Bollenstreek (Zuid-Holland, Noord-Holland): floats pinned with hyacinths and tulips, lit on Friday night, the Saturday parade, the floats on show on Sunday | Thursday to Sunday around the parade (day: the first Saturday on or after 17 Apr, a week earlier when that is Holy Saturday) |
| `koningsdag-nl` | Koningsdag: spots claimed with chalk on the eve, then the children's street market in orange | 26–27 Apr (day 27 Apr; 26 Apr when the 27th is a Sunday) |
| `bevrijdingsdag-nl` | Bevrijdingsdag: runners carry the flame through the night, the flag out, the fire bowl lit on the square, a band, an evening concert on the water | 5 May |
| `ijsheiligen-nl` | IJsheiligen: a gardener reads the thermometer each morning and covers the pots on a frosty night; the seedlings are planted out on the 15th | 11–15 May (days 11–14 May) |
| `dauwtrappen-nl` | Dauwtrappen: a walk through the dew at dawn, cyclists, breakfast on a cloth | Ascension Day, dawn and morning only |
| `luilak-nl` | Luilak (Noord-Holland): children wake the street before dawn with pans, lids and tin cans until the sleepy neighbour opens up | The Saturday before Pentecost (Western Easter + 48) |
| `vierdaagse-nl` | De Vierdaagse (Gelderland): four days of walkers setting off at dawn whatever the weather, gladioli and the small medal on Friday | Four days from the third Tuesday of July |
| `bloemencorso-zundert-nl` | Bloemencorso Zundert (Noord-Brabant): a giant float filled with dahlias in its tent, the Sunday parade and the jury, the floats on show on Monday | Friday to Monday (day: the first Sunday of September) |
| `leidens-ontzet-nl` | Leidens Ontzet (Zuid-Holland): hutspot at a long table on the eve, herring and white bread at the weigh-house at dawn, the fair's carousel | 2–3 Oct (day 3 Oct) |
| `dierendag-nl` | Dierendag: a dog, a cat and a rabbit are spoiled with treats and a long walk | 4 Oct |
| `midwinterhoorn-nl` | Midwinterhoornblazen (Overijssel, Gelderland): a long wooden horn blown over a well at dusk, and a far farm answering | The first Sunday of Advent |
| `sinterklaas-nl` | Sinterklaas: a shoe by the door with a carrot for the horse, the saint in red on the white horse over the roofs at night, the sack on the step on pakjesavond | 28 Nov – 6 Dec (day 5 Dec) |
| `kerst-nl` | Kerst: the Christmas box from work, the long family dinner on the first day, visits on the second, the tree carried out afterwards | 24–28 Dec (days 25–26 Dec) |
| `oud-en-nieuw-nl` | Oud en Nieuw: the queue at the oliebollen stall, the plate on the table, the clock striking twelve, the New Year's dive into the sea | 31 Dec – 2 Jan (days 31 Dec – 1 Jan) |

**Portugal** (`portugal`; the regional shows name their region):

| Id | Show | When |
| --- | --- | --- |
| `reis-pt` | Dia de Reis: neighbours sing the Janeiras door to door, then the ring cake and its dry bean | 4–6 Jan (day 6 Jan) |
| `fogaceiras-pt` | Festa das Fogaceiras (Aveiro, Santa Maria da Feira): girls in white carry the peaked sweet loaves on their heads to the church door | 20 Jan |
| `caretos-pt` | Caretos de Podence (Trás-os-Montes): masked bands in fringed wool with cowbells run and leap along the cards | Carnival Sunday to Shrove Tuesday (Western Easter − 49 to − 47) |
| `vinte-e-cinco-de-abril-pt` | 25 de Abril: red carnations and nothing else | 25 Apr |
| `maias-pt` | As Maias: yellow broom on every door | 30 Apr – 1 May (day 1 May) |
| `maios-pt` | Os Maios (Algarve): life-size straw dolls on a bench, each with a card of verse | 30 Apr – 3 May (day 1 May) |
| `dia-da-espiga-pt` | Dia da Espiga: the bunch of wheat, olive, poppies and daisies gathered and hung behind the door | Ascension Thursday (Western Easter + 39) |
| `festa-da-coca-pt` | Festa da Coca (Alto Minho): a pageant knight on a frightened white horse against the canvas dragon | Corpus Christi (Western Easter + 60) |
| `santo-antonio-pt` | Santo António (Lisboa): a doorstep altar, the sardine grill, basil pots and the troupe under lantern arches | 10–13 Jun (days 12–13 Jun) |
| `sao-joao-pt` | São João (Norte, Porto): the table-top hill village, basil pots, toy hammers and a jump over the embers | 22–24 Jun (days 23–24 Jun) |
| `senhora-da-agonia-pt` | Romaria da Senhora d'Agonia (Viana do Castelo): giants and big-heads, the salt carpet along the card tops, the decorated boats | 18–20 Aug (day 20 Aug) |
| `pao-por-deus-pt` | Pão-por-Deus: honey cakes baked on the eve, then children door to door with cloth bags | 31 Oct – 1 Nov (day 1 Nov, dawn to afternoon) |
| `sao-martinho-pt` | São Martinho: the chestnut roast, the cask, the far rider with his red cloak when the sky is fair | 10–12 Nov (day 11 Nov) |
| `nicolinas-pt` | Nicolinas (Guimarães): the students' pine hauled to the drums, pranks, gifts and the long satirical scroll | 29 Nov – 7 Dec |
| `madeiro-pt` | Madeiro de Natal (Beira Interior): the great log pile hauled in and lit, the village round the embers | 22–26 Dec (days 24–25 Dec) |
| `a-festa-pt` | A Festa (Madeira): music on the church steps before dawn, the market stall, the stepped nativity, visits with a covered dish | 22–28 Dec (days 24–26 Dec) |

**Serbia** (`serbia`):

| Id | Show | When |
| --- | --- | --- |
| `bozic-rs` | Božić: the oak badnjak, the straw, the hearth, the town's badnjak fire before a small church at dusk on Badnji dan, and the first visitor | 6–9 Jan (days 7–9 Jan) |
| `sretenje-rs` | Sretenje: a bear wakes and reads its shadow from the real sky | 15–16 Feb |
| `vaskrs-rs` | Vaskrs: the first red egg kept as the guardian of the house, eggs dyed, the Sunday washing at dawn, egg tapping and Monday visits | Good Friday to Easter Tuesday (days Sunday to Tuesday, Orthodox date) |
| `prvi-maj-rs` | Prvi maj: friends pitch a tent on the eve, then a grill, a blanket and a slow second day | 30 Apr – 2 May (days 1–2 May) |
| `nova-godina-rs` | Nova godina: the decorated tree and its star, Deda Mraz in his long coat handing out packets of sweets, the countdown and fireworks at midnight | 31 Dec – 2 Jan |

**United States** (`usa`):

| Id | Show | When |
| --- | --- | --- |
| `groundhog-day-us` | Groundhog Day: a groundhog looks for its shadow under the real sky | 2 Feb |
| `easter-us` | Easter: nests made from hats for the hare, baskets of coloured eggs at dawn, the egg hunt and Monday's egg race | Holy Saturday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `independence-day-us` | Independence Day: bunting, a hometown parade, a cookout and small fireworks | 3–4 Jul (day 4 Jul) |
| `halloween-us` | Halloween: pumpkins carved, then trick-or-treating card to card | 29 Oct – 1 Nov (day 31 Oct) |
| `thanksgiving-us` | Thanksgiving: the journey home and the pies, the dinner, then the leftovers | Tuesday to Friday (day the fourth Thursday of November) |
| `christmas-us` | Christmas: baking, house lights on at dusk, stockings by the fireplace, cookies and milk for Santa, presents by the tree in the morning | 23–25 Dec (day 25 Dec) |
| `new-year-us` | New Year: a crowd in winter coats watches the ball slide down its pole, paper hats, horns, confetti and fireworks at midnight | 31 Dec – 1 Jan |

**Everyday shows:**

| Id | Show | When |
| --- | --- | --- |
| `snowman` | A snowman, built step by step on a card | While it snows on a date without a holiday |
| `fireflies` | Fireflies, and a cat that watches them | On a clear or partly cloudy night that feels warmer than 16 °C, on a date without a holiday |

## The host stays idle

Everything runs in the browser. Skyfolk adds no entities, helpers or
automations, makes no extra requests to Home Assistant's API (no forecast,
no polling) and stores nothing (no browser storage, no memory of earlier
days). It reads what the dashboard already receives for the weather and sun
entities, plus one history request per page load for the weather entity's
last 4 hours (state changes only, no attributes), for the puddles. It is
never repeated or retried, nothing waits for it, and it is not made with
reduced motion, `seasonal: false`, `puddles: false` or a hidden tab (a tab
hidden at load asks when it is first shown).
With `sky: false` it is not made either, unless `puddles: true` is written.

The only thing the card fetches is its own show files, as static files from
its own folder: a show's file when that show is due, with the helper files
it needs (each once per page), once per page load (a
dashboard left open fetches the next one shortly before it is due; a file
that failed to load is tried again a few times a day). The visual editor's
file comes from the same folder, only when somebody opens the card's editor;
the editor reads only what the dashboard already has and stores nothing. So
does the "what's on today" card's file, only where that card is placed.
No show file is fetched with reduced motion or `seasonal: false`. The files have
no external assets and use no other host: all pixel art is inside each
show's file.

## Accessibility and behaviour

- **Reduced motion:** when the device asks for reduced motion, no show plays,
  no snow caps or puddles are drawn, and no show file or history is fetched.
- **Taps pass through:** the sky and the shows never take pointer events.
- **Hidden tab:** a hidden tab or leaving the view stops everything and
  removes the overlays; the normal theme comes back on other pages.
- **Scrolling:** things tied to the cards fade out while you scroll and come
  back, re-measured, when scrolling stops. Things fixed to the screen (a
  sleigh flying past) keep going.
- **Dialogs:** things on the cards hide while a Home Assistant dialog is open.
- **The weather strip stays readable:** nothing of a show covers it, so the
  shows play from the second row of cards down.
- **Nothing flashes.** The only flash is the storm sky's own lightning, which
  is weather, not part of a show.
- On dark skies, headings and the top bar switch to light text, and switch
  back when you leave the view.

## Trying a show out of season

Add `sf_preview` to the dashboard address (the hash form is safer, because
Home Assistant sometimes rewrites the query):

```
http://<your-home-assistant>/<dashboard>/<view>#sf_preview=craciun-ro:day,snowy,night,-8
http://<your-home-assistant>/<dashboard>/<view>#sf_preview=paste-ro:day:1,sunny,morning
```

The tokens are comma-separated: a show and beat (`<id>`, `<id>:lead`,
`<id>:day`, `<id>:after`, plus a day index such as `craciun-ro:lead:1`), a
weather state, a time of day, a temperature band, a temperature, a date
(`YYYY-MM-DD`), and `force` to play even when the device asks for reduced
motion. `#sf_preview=off` or a reload without it returns to normal; nothing
is stored.
`sky:0` shows the dashboard with the sky off, `sky:1` with it on. The full grammar is in [dev/DEVELOPER.md](dev/DEVELOPER.md).

**Live self-test:** open the dashboard with `?sf_selftest=1` at the end of the
address (`?sf_selftest=force` under reduced motion; add `&sf_season=<id>` for
one show). It checks the installed card on your real dashboard (the sky is
visible, the show plays on the cards, scrolling and dialogs behave, nothing
is left behind) and shows a PASS / FAIL / SKIP panel. It is read-only: it
clicks nothing and calls no Home Assistant API. Details in
[tests/README.md](tests/README.md).

## Known limits

- **The visual editor is in English** (dates follow your language). It
  previews a show on the dashboard after the dialog closes, not inside the
  dialog. `bands` has no control; set it in YAML.
- **File size:** the card, `skyfolk.js`, is about 211 KB (about 70 KB
  gzipped; the budget is 900 KB). Each show file is 6–68 KB, all its pixel art inside, and is
  fetched only when the show is due; all show files together are about
  1210 KB (about 380 KB gzipped). The six helper files are 2–12 KB each,
  about 32 KB together, each fetched once with the first show that needs it. The live self-test is a separate 40 KB file, loaded only on
  demand, and the visual editor a separate 54 KB file, loaded only when
  somebody opens the card's editor.
- **Snow means "snowing now":** only the weather entity's current state is
  read, so snow lying on the ground without falling snow is not known.
- **Far north and south:** a part of a show tied to a time of day (Santa
  from dusk on 24 Dec, rockets at night) does not play on a day when that
  time of day never comes; the rest of the show plays. At the poles
  themselves the date, which changes at the sun's lowest point, may
  misbehave.
- **Dates follow the browser's clock:** a dashboard viewed from a time zone
  far from the home's may show the neighbouring date's show for a few hours
  around the change of date.
- **Seven calendars** so far (Romania, France, Germany, the Netherlands,
  Portugal, Serbia, the United States). A card added from the card picker
  starts with the calendar of the home's country (Settings, System, General),
  or none for a country without one yet, and with a weather entity (the first that reports a temperature); a card without `shows:` in its YAML
  plays the Romanian calendar; pick others in the editor. Portugal does not yet have
  its own Christmas, New Year or Easter; more holidays and calendars are
  planned.
- **Layout:** shows play from the second row of cards down (with the weather
  card lower on the page, on the cards above it); with a single row of cards
  in view, characters walk along the bottom of the screen.
- **Tested:** Home Assistant 2026.11; the automated tests run in Chromium at a
  desktop width (1280 px) and a phone width (390 px), and in an emulated
  Android TV (960 × 540 at ratio 2 and 4, CPU 6× slower, keyboard only:
  Tab, Enter and Escape; a remote's arrow keys are not tested yet). Safari,
  iPhones and tablets are covered only by the live self-test, and a real
  television not yet.

- **A view's own background wins:** a background image set in the view's
  settings covers the sky, and Skyfolk does not override it; the shows
  still play over it.
- **With the sky off,** night scenes (fireworks, fireflies, lanterns, lit
  windows) are drawn for a dark sky and are fainter at night on a light
  theme; weather that is not drawn can surprise (an umbrella with no rain on
  screen); fog variants fade in out of nothing, and a storm has no lightning.

More open work is listed in [docs/BACKLOG.md](docs/BACKLOG.md).

## Contributing

- [dev/SEASONS.md](dev/SEASONS.md): adding a show (a holiday is four files:
  the show, its two tests and its text for the "what's on today" card).
- [dev/DEVELOPER.md](dev/DEVELOPER.md): the build, the developer options, the
  shared machinery.
- [tests/README.md](tests/README.md): running the unit and browser tests, and
  the live self-test.
- [docs/DECISIONS.md](docs/DECISIONS.md): the design rules and product rules.
- [docs/BACKLOG.md](docs/BACKLOG.md): open work.
- [tools/README.md](tools/README.md): screenshots of a show for review.

`npm ci` once, `npm run build` to build `dist/skyfolk.js` and the show files
from `src/`, and
`npm run test:unit` plus the browser suites you touched locally, and
`npm run test:full` (the whole suite in parallel shards) before you open a
pull request to `main`; GitHub Actions runs the same full suite on that pull
request, which needs it to pass before merging
(see [tests/README.md](tests/README.md)).

## Setup for YAML dashboards

For dashboards kept in YAML files, where Home Assistant opens no card
editor. Written as exact steps, so that a person or an automated assistant
can follow them as they are. Skyfolk needs nothing outside the dashboard
and, in step 1, the resource list.

**Facts to rely on**

- Card types: `custom:skyfolk-card` (the sky and the shows) and
  `custom:skyfolk-today-card` (the "what's on today" card, optional).
- One resource loads both cards: `skyfolk.js`, type `module`. Never add a
  resource for any other Skyfolk file; `skyfolk.js` loads them from its own
  folder.
- Every setting goes on the `custom:skyfolk-card` entry. The today card
  takes no options and reads the Skyfolk card on the same view.
- Calendars for `shows: cultures:` are `romania`, `france`, `germany`,
  `netherlands`, `portugal`, `serbia`, `usa`, or one half of one, such as
  `romania/national` or `romania/regional`. Without `shows:` the card
  plays the Romanian calendar.

**Steps**

1. **The resource.** With a Marketplace install and resources managed in
   the UI (**Settings → Dashboards → ⋮ → Resources**), it is already
   listed as `/local/community/skyfolk/skyfolk.js`: change nothing. If
   resources are kept in YAML (`lovelace:` → `resources:` in
   `configuration.yaml`), make sure exactly one Skyfolk entry exists, add
   it if missing, then restart Home Assistant:

   ```yaml
   lovelace:
     resources:
       - url: /local/community/skyfolk/skyfolk.js   # manual install: /local/skyfolk/skyfolk.js?v=1
         type: module
   ```

   Check the file exists: `config/www/community/skyfolk/skyfolk.js`
   (manual install: `config/www/skyfolk/skyfolk.js`), with
   `skyfolk-today.js` and the `skyfolk-show-*.js` files next to it.
2. **The cards.** In each view that should have the sky, make
   `custom:skyfolk-card` the first card (in a sections view, the first
   card of the first section) and add `custom:skyfolk-today-card` anywhere
   in the same view. If a `custom:skyfolk-card` entry exists already, keep
   its options as they are.

   ```yaml
   views:
     - title: Home
       cards:
         - type: custom:skyfolk-card
           entity: weather.home     # optional; default: the first weather.* entity
           shows:
             cultures: [romania]    # optional; for example [france] or [germany, usa]
         - type: custom:skyfolk-today-card
         # … the view's other cards, unchanged
   ```

   Other options (all optional) are in [Configuration](#configuration).
3. **Check.** Reload the dashboard in the browser (a YAML dashboard is read
   again on reload; no restart needed for it). Expected:
   - the sky fills the view behind the cards, and the slim weather strip
     shows the condition and temperature (not "No weather entity");
   - the "what's on today" card names today's show, or says that no
     holiday plays today; tapped, it lists what plays in each part of the day;
   - the browser console has no errors that mention `skyfolk`.

   If the today card says it "could not be loaded", `skyfolk-today.js` is
   missing next to `skyfolk.js`. If it says it is "from another version",
   reload the page; for a manual install, copy every `.js` file of the
   release and bump `?v=`.

## Licence

MIT, see [LICENSE](LICENSE).
