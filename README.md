# Skyfolk

**A living sky behind your Home Assistant dashboard, and little pixel-art
people who celebrate the holidays on top of your cards.**

[![Open your Home Assistant and show Skyfolk in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=basile-done&repository=skyfolk&category=plugin)

Skyfolk is in the Home Assistant Marketplace, free and open source. New
here? Go to the [Quick start](#quick-start).

<p align="center"><img src="docs/images/christmas-night.webp" width="100%" alt="Christmas night in the snow on a desktop dashboard: snow falls over snow-capped cards, the sleigh crosses the top of the view, a tree and gifts stand on a card, the porch camera shows the night"></p>

- **The sky is your real weather.** Clouds, rain, snow, fog, stars and storms
  follow your weather entity, the temperature and the time of day.
- **Holidays come to life.** Around holidays, 235 small pixel-art shows
  play on the dashboard cards: presents by the tree at Christmas, the ball
  dropping at New Year, trick-or-treating at Halloween, the egg hunt at
  Easter. There is also a snowman for snowy days, and fireflies for clear,
  mild nights.
- **Your cards keep working.** Characters walk along the card tops and jump
  from card to card, but every tap still reaches the card underneath.
- **You choose the holidays.** Follow one calendar or several, and switch off
  any show you do not want.

| Calendar | Holiday shows | Regional shows |
| --- | --- | --- |
| Netherlands (`netherlands`) | 29 | 18 |
| Germany (`germany`) | 42 | 25 |
| United States (`usa`) | 48 | 34 |
| Romania (`romania`) | 27 | 9 |
| France (`france`) | 31 | 17 |
| Portugal (`portugal`) | 23 | 14 |
| Serbia (`serbia`) | 27 | 10 |
| United Kingdom (`uk`) | 14 | 10 |

<details>
<summary>How the table counts</summary>

"Holiday shows" counts every holiday of the calendar, national and
regional; "Regional shows" is how many of them are customs of one region
or community (every one is listed under [The shows](#the-shows)). The
lantern walk of Martinstag is in both the German and the Dutch calendar,
and Serbia's Ramazanski bajram is listed twice, by the Novi Pazar and the
Belgrade calendar, with one show. France's Saints de glace plays the
Dutch IJsheiligen show, as Germany's Eisheilige does. Any show of any
calendar can be turned on, wherever you live. More calendars are planned.

</details>

## Quick start

You need Home Assistant 2026.11 or later and an administrator account. There
is no YAML to write.

> **Installing is only half of it.** Nothing changes on your screen until
> Skyfolk is on a dashboard (step 2).

### 1. Install Skyfolk

1. In Home Assistant, open **Settings → Marketplace**. The first time, it
   shows a warning about community projects that you have to accept.
2. Search for **Skyfolk** and open it. (The button at the top of this page
   takes you to the same place.)
3. Select **Install**, then **Install** again to confirm.
4. Reload your browser. If Home Assistant asks for a restart under
   **Settings → System → Repairs**, do that first.

### 2. Choose a dashboard: ready-made, or your own

Do **one** of these two:

- **Easiest: a new, ready-made Skyfolk dashboard** (from version 0.3.3). Open
  **Settings → Dashboards → Add dashboard**, choose **Skyfolk** and select
  **Create**. Both cards are already on it, above your rooms. **You are done:**
  there is nothing to add, so skip steps 3 and 4. Your calendars and other
  settings open with its pencil (**Edit dashboard**). More about it:
  [A ready-made dashboard](#a-ready-made-dashboard).
- **Or keep the dashboard you have** and add the Skyfolk card to it: open it
  and go to step 3. You don't need a new dashboard for this.

The ready-made way, step by step (the other way is shown in
[step 3](#3-add-the-skyfolk-card)):

<p align="center"><img src="docs/images/setup-ready-made.webp" width="100%" alt="Animation in six steps: reload the page in your browser; open Settings, then Dashboards; select Add dashboard; choose Skyfolk under Community dashboards; select Create; open Skyfolk in the sidebar. The new dashboard opens in the snow, with a Christmas show on its cards."></p>

The one page that cannot hold added cards, from Skyfolk or anyone else, is
Home Assistant's new **Overview**. It is the page that opens first in homes set
up since version 2026.2; older homes keep their old Overview, which does take
cards, unless they agreed to switch. To tell them apart, select the pencil: if
it opens **Edit Overview page**, it is the new one.

<details>
<summary>Only the new Overview? Make a dashboard of your own</summary>

- **To start empty:** open **Settings → Dashboards → Add dashboard**, choose
  **New dashboard from scratch**, give it a title and select **Create**.
- **To have Home Assistant fill it with your devices first:** choose
  **Overview (Legacy)** in that same dialog, then take control of it as
  described below.

Any dashboard can be the page that opens first: in **Settings → Dashboards**,
open the **⋮** menu next to it and select **Set as default**.

</details>

If Home Assistant still fills your dashboard by itself, as the old Overview
does, take control of it first: select **Edit dashboard** (the pencil), then
**⋮ → Take control**, and confirm. From then on that dashboard is yours to
edit, and Home Assistant no longer adds new devices to it. This cannot be
undone, but you can always create another one.

### 3. Add the Skyfolk card

Only on a dashboard of your own; the ready-made one already has it.

<p align="center"><img src="docs/images/setup-own-dashboard.webp" width="100%" alt="Animation in seven steps: reload the page in your browser; open your own dashboard and select the pencil; select a plus box to add a card; switch to the By card tab; search for Skyfolk and pick it; choose your holidays and select Save; drag the weather strip to the top and select Done. Snow falls behind the dashboard and a Christmas show plays on its cards."></p>

1. On your dashboard, select **Edit dashboard** (the pencil at the top right;
   on a phone it may be in the **⋮** menu).
2. Select **Add card** (on many dashboards it is a dashed box with a plus
   sign) and switch to the **By card** tab first (the tab it
   opens on, **By entity**, only finds devices). Search for **Skyfolk** and
   pick **Skyfolk**. (From version 0.3.3 you can also stay on **By entity**,
   pick your weather entity and choose **Skyfolk** under **Community**.) Do
   not pick the entity named **Skyfolk** there: it only shows whether an
   update is waiting.
3. Choose your weather entity and the holiday calendars you like. The ▶
   button next to a holiday lets you try its show: in the preview beside the
   settings or, on a phone, on the dashboard once you close the dialog.
4. Select **Save**. A new card may land at the bottom: move it to the top of
   the page. Then select **Done**.

The card itself is only a slim weather strip, as wide as the section or
column it sits in. The sky fills the whole page
behind your other cards, and the shows play on top of those cards, so
Skyfolk looks best on a page that has a few.

### 4. Optional: add "what's on today"

Add a second card the same way: **Skyfolk: what's on today**. It names
today's show, and a tap tells the story behind the holiday. Place it anywhere
on the same page. It has no settings of its own.

<p align="center"><img src="docs/images/setup-whats-on-today.webp" width="100%" alt="Animation in six steps: on the same page, select the pencil; select a plus box to add a card; switch to the By card tab; search for Skyfolk and pick Skyfolk: what's on today; select Save, then Done; tap the card to read about the holiday. A dialog opens with the story behind the Christmas show."></p>

### Changing something later

Select **Edit dashboard**, then **Edit** on the weather strip. All of
Skyfolk's settings are there. (On the ready-made dashboard, **Edit dashboard**
opens them directly.) If you see YAML instead of a form, select
**Show visual editor**.

## Something not right?

| What you see | What to do |
| --- | --- |
| Nothing changed after installing | Installing only adds the files. Create the ready-made dashboard, or add the card to your own: [step 2](#2-choose-a-dashboard-ready-made-or-your-own). |
| There is no **Add card** button | Select **Edit dashboard** (the pencil) first, then look for a dashed box with a plus sign: many dashboards show that instead of the words. If the pencil opens **Edit Overview page**, you are on Home Assistant's new Overview, which cannot hold added cards. If it offers **Take control**, do that first. Both are in [step 2](#2-choose-a-dashboard-ready-made-or-your-own). |
| Searching for Skyfolk says "No entity matches your search" | You are on the **By entity** tab. Switch to **By card** and search again, or (from version 0.3.3) pick your weather entity there and choose **Skyfolk** under **Community**. |
| A card named Skyfolk that only says "Up-to-date" | That is Skyfolk's update status, found under **By entity**, not the card. Delete it and add the card from the **By card** tab: [step 3](#3-add-the-skyfolk-card). |
| Skyfolk is not under **By card** | Reload the browser. In the phone app, close the app fully and open it again. |
| The strip says "No weather entity" | Add a weather integration, such as Met.no, under **Settings → Devices & services**, then pick it in the card's settings. |
| The strip is there but no sky | The page has a background image that covers it: [what to do](#a-views-background-image-hides-the-sky). |
| The sky is there but no characters | There may be no holiday today: try one with ▶ in the card's settings. If ▶ works but shows never play by themselves, your device is probably set to reduce motion or turn animations off, and Skyfolk respects that. The card's settings say so when it is the case. |
| No calendar for your country | Pick any other calendar in the card's settings. More are planned. |
| You want the shows without the sky | Switch off **Sky and weather** in the card's settings. |
| You want the sky without the shows | Switch the shows off in the card's settings. |

Still stuck? [Open an issue](https://github.com/basile-done/skyfolk/issues)
and say which Home Assistant version and which browser or device you use.

**Updating:** new versions appear under **Settings → Updates**. Install the
update, then reload the browser.

**Removing:** delete the Skyfolk cards from your dashboards, then open
Skyfolk in the Marketplace and select **⋮ → Uninstall**.

## Pictures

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

## What you see

On the dashboard the card itself is a slim weather strip (condition,
temperature, "feels like"); tapping it opens the weather entity's dialog.

After rain, small puddles lie in the card tops for up to four hours and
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

### A view's background image hides the sky

Home Assistant draws a view's own background image (set in the view's
settings) over the sky, and Skyfolk leaves it as you set it. While the
image covers the sky, the card pauses the sky, as it does in a hidden
tab: nothing of the sky is drawn or animated, the storm's lightning
included, and the top bar and headings keep your theme's colours. The
shows, the puddles and the weather strip keep playing over the image. The
sky comes back by itself as soon as the image is gone. Only a background
that fills the whole view counts: an image at a background opacity below
100% lets the sky show through, and a picture set to **Fit view** or
**Original** with **No repeat** leaves the sky showing around it, so
nothing is paused then; with **Fill view** (the default) or **Repeat
(tile)** it is. A colour or gradient written as the view's background
pauses the sky only when it is opaque, and one given through a theme
variable (`var(...)`) never does.

The Skyfolk card's editor says so in its Sky section ("This view has its
own background image, which covers the sky."), and **What can I do?** next
to that line offers the two ways out:

- **Keep the image and turn the sky off:** select **Turn off the sky** (or
  switch off **Sky and weather**), then **Save**. The shows and the weather
  strip stay (see "Only the shows, without the sky" above).
- **Remove the view's background image** to see the sky:
  1. Close the card's dialog (Save keeps your changes there). If the
     dashboard is no longer in edit mode, select **Edit dashboard** at the
     top right.
  2. Next to the view's name, select **Edit view** (the pencil).
  3. Open the **Background** tab.
  4. Under **Background image**, select **Clear picture**, or lower
     **Background opacity** to let the sky show through (not to 0: Home
     Assistant then shows the picture in full).
  5. Select **Save**, then **Done**.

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

## Requirements

- **Home Assistant 2026.11 or later.**
- **The Sun integration** (`sun.sun`): its elevation sets the time of day
  (night, dawn, morning, afternoon, dusk) and the date of the shows, which
  changes at the sun's lowest point. Most installs have it; if yours does
  not, add it under **Settings → Devices & services → Add integration →
  Sun**. Without it (or while it is unavailable) the card works out the
  sun's position in the browser from the home's location (**Settings →
  System → General**). With no location set there (none, or 0, 0), the
  sky follows a fixed day, the same everywhere: sunrise at 07:00, sunset
  at 19:00 on the browser's clock (dawn from about 06:30, dusk until about
  19:30, the day of the shows changing at 01:00), with or without the Sun
  integration, which then works its sun out for 0° N 0° E instead of the
  home; set the location under **Settings → System → General** for the
  real one.
- **A weather entity** (any `weather.*`, for example from the Met.no or
  Open-Meteo integration: **Settings → Devices & services → Add
  integration**). Without one the card plays a clear sky and its strip says
  "No weather entity".

The visual editor warns when the sun entity is missing, unavailable or unknown, and when the weather entity is missing (none at all, or the one you set).

## Install

Most people only need the [Quick start](#quick-start). This section has the
details, and the manual way.

### From the Marketplace

Follow the [Quick start](#quick-start). Skyfolk is in the default catalog, so
there is no link to add and no GitHub account to connect. The Marketplace puts
every file of the release into `www/community/skyfolk/` (from 2026.12 it takes
them in one download, the release's `skyfolk.zip`) and adds the dashboard
resource `/local/community/skyfolk/skyfolk.js` for you, with a version tag
that changes on every update. Updates need nothing more than a browser reload.

If you manage dashboard resources in YAML, the Marketplace cannot add the
resource itself: the install dialog shows the entry to add to your
configuration (type `module`).

### Manual

1. Download `skyfolk.zip` from the release's assets and unpack it, or
   download every `.js` file of the release (from the release's assets, or
   from `dist/`): `skyfolk.js`, every `skyfolk-calendar-<calendar>.js`,
   every `skyfolk-show-<id>.js`, every `skyfolk-helpers-<name>.js`,
   `skyfolk-editor.js`, `skyfolk-today.js`, every `skyfolk-about-<id>.js`
   and `skyfolk-selftest.js`.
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

### The files

Skyfolk is a set of JavaScript files that live together in one folder: the
card itself, `skyfolk.js`, loaded as a dashboard resource; one file per
calendar, `skyfolk-calendar-<calendar>.js`, the dates and facts of that
calendar's holidays, which the card loads from its own folder when it
follows that calendar (and all of them when you open the visual editor);
one file per show, `skyfolk-show-<id>.js`, which the card loads from its
own folder when that show is due; a few `skyfolk-helpers-<name>.js` files, shared pieces that
only some shows use, loaded once with the first show that needs one;
`skyfolk-editor.js`, the visual editor, loaded only when you
open the card's editor; `skyfolk-today.js`, the optional "what's on today"
card, loaded only where that card is placed; `skyfolk-about-<id>.js` files,
the text that card shows about each show, loaded only when you open it on
the show's day (or open that holiday's row in the visual editor); and `skyfolk-selftest.js`, loaded only when you run
the live self-test. Install every `.js` file of a release, always all of them
together: the card plays no show from a file of another version.

## A ready-made dashboard

From version 0.3.3, Skyfolk can build a whole dashboard for you, with both of
its cards in place:

1. Open **Settings → Dashboards**, select **Add dashboard**, then
   **Skyfolk** under **Community dashboards**, and **Create**.
2. Open it from the sidebar. The weather strip and the "what's on today"
   card are on top; below is a section for each of your areas, with what
   you can control there. What is in no area is under **Other**.

New devices and areas appear by themselves. The pencil (**Edit
dashboard**) opens Skyfolk's settings. To move or add cards, open the
menu of that dialog and select **Take control**: the dashboard becomes an
ordinary one and no longer updates by itself.

Home Assistant's new **Overview** page (the first page of homes set up since
2026.2) cannot hold custom cards, so Skyfolk never appears there.

## Configuration

Everything here is optional, and nearly all of it can be set in the card's
editor without YAML. Dashboards kept in YAML files have no card editor: see
[Setup for YAML dashboards](#setup-for-yaml-dashboards).

Add the card at the top of a view. In a sections view it fills the width of
its section; in the older column layout it is one column wide. The sky fills
the whole view either way. The minimal configuration:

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
holiday's ▶ button plays it in the dialog's preview, where the dialog
shows the editor and the preview side by side, and otherwise on the
dashboard once you close the dialog (not on a device that asks for
reduced motion). The editor only hands its own card's settings to Home
Assistant's dialog; Home Assistant saves them when you select Save. The editor writes only what
differs from the defaults; options it has no control for (`puddles`,
`preview`, `seasonal_preview`) are kept and listed under "Advanced".

**Which calendar a new card follows.** It follows the calendar of your home
(the country set in Home Assistant's **Settings → System → General**) when
Skyfolk has one, until you choose calendars in its editor; a change to the
calendars or the holidays there writes them down. A card set up before 0.3.1 with holidays ticked or unticked in its YAML but no
calendars written keeps Romania's. Where Skyfolk has no calendar for the
home, none is followed: no
holiday plays, the everyday shows still come with their weather, and the
Skyfolk card's editor and the "what's on today" card say there is no
calendar for your country yet ("No calendar for Congo - Kinshasa yet", the
name in your language; "No calendar for this home yet" when no country is
known). Any other calendar can still be followed: add it
in the Skyfolk card's editor.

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
  `type: custom:skyfolk-today-card`. It has no settings of its own, and
  its editor only points to the Skyfolk card's (on this view or which
  other one).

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
  cultures: [germany, usa]
  holidays: { karneval-de: false }
  everyday: { snowman: false }
versions: { intensity: 2 }
```

All options:

| Option | Default | Meaning |
| --- | --- | --- |
| `entity` | first `weather.*` entity | The weather entity the sky and the shows follow. |
| `sun` | `sun.sun` | The sun entity; its elevation sets the time of day (night, dawn, morning, afternoon, dusk). Missing or unavailable: the sun computed in the browser from the home's location. Without a location in Home Assistant (none, or 0, 0), a fixed day of 07:00 to 19:00, even when this entity is there. |
| `sky` | `true` | `false`: no sky behind the dashboard and no puddles; the dashboard keeps its own background and theme. The weather strip stays, and the shows still play and follow the real weather. The editor's "Sky and weather" switch. Since 0.3.0. |
| `intensity` | `100` | Speed and strength of the sky's animation, in percent: a whole number from 30 to 150. Set by hand, it needs `versions: { intensity: 2 }` (below). |
| `feels_like` | `true` | Colour the sky by the "feels like" temperature (from temperature, humidity and wind); `false` uses the plain temperature. |
| `band_strength` | `100` | How far the temperature pushes the colours, in percent: a whole number from 50 to 160. Set by hand, it needs `versions: { band_strength: 2 }`. |
| `phase_strength` | `100` | Strength of the dawn and dusk tint, in percent: a whole number from 30 to 150. Set by hand, it needs `versions: { phase_strength: 2 }`. |
| `bands` | `freezing: 0`, `cold: 8`, `cool: 16`, `mild: 24`, `warm: 30` | Upper bounds of the temperature bands in °C, whole degrees from −60 to 60; above `warm` is hot. Give only the keys you want to change. |
| `seasonal` | `true` | `false` turns all shows off (the sky stays). |
| `shows` | the whole calendar of the home's country (Home Assistant's Settings → System → General) when Skyfolk has one, else none; every everyday show on | Which shows play. `cultures`: the groups followed, now and in later releases: a calendar (`romania`, `france`, `germany`, `netherlands`, `portugal`, `serbia`, `uk`, `usa`) for all its holidays, or one half of it, `romania/national` or `romania/regional`; for example `[romania]` or `[france, germany/national]`; `[]` for none. `holidays`: single holidays switched by hand, e.g. `{ halloween-us: false, paques-fr: true }` (off inside a followed group, on outside). `everyday`: changes to the everyday shows, e.g. `{ snowman: false }`. Without `cultures`, a card with `holidays` or `everyday` entries (or the old `seasons:`) follows `romania`, 0.3.0's default. The visual editor writes this, and writes `cultures` down on every change it makes: the calendars in force, on a card without them the home's calendar (or `[]` when Skyfolk has none or no country is set). Only a new card from the card picker and "Reset all" leave `cultures` out, so the card follows its home. |
| `seasons` | none | The older way to turn single shows on or off by id, e.g. `seasons: { snowman: false }`; still read. Where `shows` names the same show, `shows` wins; the editor moves these into `shows` when it saves. |
| `breaks` | `false` | `false`: the shows play without a pause. `true`: a show plays for `play_minutes`, then rests for `break_minutes`. |
| `play_minutes` | `1` | With breaks: minutes a show keeps playing in one go, a whole number from 1 to 99. |
| `break_minutes` | `3` | With breaks: minutes of rest between two runs, a whole number from 1 to 99. |
| `puddles` | `true` | `false`: no puddles on the cards after rain (and no history request). With `sky: false` they are off unless `puddles: true` is written. |
| `seasonal_preview` | none | For trying things out: play this show whatever the date (`christmas-us`, `christmas-us:lead`, `halloween-us:after:1`). |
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
fall on the same date take turns, one run each (Noël and Weihnachten share
24 and 25 December). A regional custom names its region. Every show of
the calendars you pick, national and regional, is on by default (a card without
`shows: cultures:` follows the calendar of its home's country, or none when
Skyfolk has none yet); follow only a calendar's national or regional half if
you prefer, and switch off any show you do not want; any show of any
calendar can be turned on. In the YAML a holiday's id
goes under `shows: holidays:`, the snowman's and the fireflies' under
`shows: everyday:`.

**Netherlands** (`netherlands`):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `driekoningen-nl` | Driekoningen zingen (Noord-Brabant): three children in paper crowns behind a star go from door to door with a rommelpot, then sing for a jury and its egg cakes, one with the bean | 6 Jan |
| `strao-nl` | Straô (Zeeland): villagers look over a row of decorated heavy horses, the riders sit their horses in the shallow surf at Renesse while the leading rider blows a copper horn, then the band leads them home and flat spice cakes go round | The second Saturday of February, morning and afternoon only |
| `sint-piter-nl` | Sint Piter (Friesland): the white-cloaked rider on a black Frisian horse goes through Grou with children beside him and calls at a school; on the day balloons with name cards, his boat waved off from the quay at dusk, the shoe and the sack at the door at night | 19–21 Feb (day 21 Feb) |
| `carnaval-nl` | Carnaval (Limburg, Noord-Brabant): blue smocks on the line, the prince given the town's key, floats and the polonaise, a straw figure buried on Tuesday night, herring on Ash Wednesday | Friday before Lent to Ash Wednesday (days Western Easter − 49 to − 47) |
| `een-april-brielle-nl` | 1 april in Brielle (Zuid-Holland): windows chalked with drawings in the night, the shopkeeper's sponge, a craft stall and a lost pair of glasses | 31 Mar – 1 Apr (day 1 Apr) |
| `pasen-nl` | Pasen: a branch hung with eggs, eggs painted at the kitchen table, the hare at dawn, the egg hunt and the Easter loaf | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `paasvuren-nl` | Paasvuren (Overijssel, Gelderland, Drenthe): the stack of branches built, measured, and lit at dusk on Easter Sunday | Good Friday to Easter Sunday (day Easter Sunday, Western date) |
| `vloggeln-nl` | Vlöggeln (Overijssel): eight young men in beige raincoats and hats sing round the church, wood is brought to the Easter pile, the eight lead a long hand-in-hand chain through a house and on, small children are lifted three times | Easter Sunday and Monday (Western date) |
| `bloemencorso-bollenstreek-nl` | Bloemencorso Bollenstreek (Zuid-Holland, Noord-Holland): floats pinned with hyacinths and tulips, lit on Friday night, the Saturday parade, the floats on show on Sunday | Thursday to Sunday around the parade (day: the first Saturday on or after 17 Apr, a week earlier when that is Holy Saturday) |
| `koningsdag-nl` | Koningsdag: spots claimed with chalk on the eve, then the children's street market in orange | 26–27 Apr (day 27 Apr; 26 Apr when the 27th is a Sunday) |
| `meierblis-nl` | Meierblis (Noord-Holland): Texel's May bonfire, wood carried to the stack for two days, the stack lit at dusk, people round it, children roasting potatoes at a small fire of their own | 28–30 Apr (day 30 Apr; a day earlier when the 30th is a Sunday) |
| `dia-di-rincon-nl` | Dia di Rincon (Bonaire): the festival of the village of Rincon, a pennant raised, stalls of island food, a band, and the Simadan lines walking arm in arm | 30 Apr |
| `bevrijdingsdag-nl` | Bevrijdingsdag: runners carry the flame through the night, the flag out, the fire bowl lit on the square, a band, an evening concert on the water | 5 May |
| `ijsheiligen-nl` | IJsheiligen: a gardener reads the thermometer each morning and covers the pots on a frosty night; the seedlings are planted out on the 15th | 11–15 May (days 11–14 May) |
| `dauwtrappen-nl` | Dauwtrappen: a walk through the dew at dawn, cyclists, breakfast on a cloth | Ascension Day, dawn and morning only |
| `luilak-nl` | Luilak (Noord-Holland): children wake the street before dawn with pans, lids and tin cans until the sleepy neighbour opens up | The Saturday before Pentecost (Western Easter + 48) |
| `pinksterbruidjes-nl` | Pinksterbruidjes (Overijssel): the arches and the Whitsun crown bound with green, a rehearsal in the hall, then girls in white dancing in a ring behind the Rosa under her flowered arch, and all together under the crown | Friday to Whit Sunday (day Western Easter + 49) |
| `keti-koti-nl` | Keti Koti: the end of slavery remembered and freedom celebrated, garlands and the pot at home on the eve, a wreath laid in the park, the walk in festive dress with white parasols, heri heri shared | 30 Jun – 1 Jul (day 1 Jul) |
| `vierdaagse-nl` | De Vierdaagse (Gelderland): four days of walkers setting off at dawn whatever the weather, gladioli and the small medal on Friday | Four days from the third Tuesday of July |
| `groningens-ontzet-nl` | Groningens Ontzet (Groningen): the bells over the roofs and the funfair's merry-go-round in the morning, groomed horses led before two judges on the square in the afternoon | 28 Aug (27 Aug when the 28th is a Sunday), morning and afternoon only |
| `bloemencorso-zundert-nl` | Bloemencorso Zundert (Noord-Brabant): a giant float filled with dahlias in its tent, the Sunday parade and the jury, the floats on show on Monday | Friday to Monday (day: the first Sunday of September) |
| `leidens-ontzet-nl` | Leidens Ontzet (Zuid-Holland): hutspot ladled at a long table as a boat comes up the canal, the herring and white loaf at the weigh-house at dawn, the fair's carousel | The evening of 2 Oct and 3 Oct (day 3 Oct; a day later when the 3rd is a Sunday) |
| `dierendag-nl` | Dierendag: a dog, a cat and a rabbit are spoiled with treats and a long walk | 4 Oct |
| `martinstag-de` | Martinstag: lanterns, a goose, St Martin on the white horse at the head of the walk (also in the German calendar) | 10–11 Nov (day 11 Nov) |
| `midwinterhoorn-nl` | Midwinterhoornblazen (Overijssel, Gelderland): a long wooden horn wetted and blown over a well at dusk, a second blower answering from a far farm; a maker hollows a horn by day | The first Sunday of Advent |
| `sinterklaas-nl` | Sinterklaas: a shoe by the door with a carrot for the horse, the saint in red on the white horse over the roofs at night, the sack on the step on pakjesavond | 28 Nov – 6 Dec (day 5 Dec) |
| `ouwe-sunderklaas-nl` | Ouwe Sunderklaas (Noord-Holland): on Texel disguised islanders act out the year's news beside a painted board after dark, then the masks come off; the leftovers the next day | 12–13 Dec (day 12 Dec) |
| `kerst-nl` | Kerst: the Christmas box from work, the long family dinner on the first day, visits on the second, the tree carried out afterwards | 24–28 Dec (days 24–26 Dec) |
| `oud-en-nieuw-nl` | Oud en Nieuw: the queue at the oliebollen stall, the plate on the table, the clock striking twelve, the New Year's dive into the sea | 31 Dec – 2 Jan (days 31 Dec – 1 Jan) |

</details>

**Germany** (`germany`; the regional shows name their region):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `sternsinger-de` | Sternsinger, the star singers: three children crowned as kings, with a star on a pole and a collecting tin, sing at each door and chalk the year and C+M+B over it; the blessing stays the next day | 5–7 Jan (day 6 Jan) |
| `vogelhochzeit-de` | Vogelhochzeit (the Sorbs of Lusatia, in Saxony and Brandenburg): an empty plate on the windowsill on the eve, filled with pastry birds and sweets by the morning, the magpie bride and the raven groom leading the birds' wedding | 24–25 Jan (day 25 Jan) |
| `biikebrennen-de` | Biikebrennen (the North Frisian islands and coast of Schleswig-Holstein): brushwood and old Christmas trees piled up by the sea, the speech, the beacon lit on the evening of the 21st, a kale supper, the ashes the next day | 20–22 Feb (day 21 Feb) |
| `karneval-de` | Karneval: ties cut, street parades, Rosenmontag, the straw doll taken away, purses washed on Ash Wednesday | Thursday before Lent to Ash Wednesday (Western Easter − 52 to − 46) |
| `fastnacht-de` | Fasnet (Baden-Württemberg and Bavarian Swabia): carved wooden masks, the nightshirt parade and the fools' tree on Thursday, the children's carnival, the fools' leap on Monday, purses washed on Ash Wednesday | Wednesday before Lent to Ash Wednesday (days Western Easter − 52 to − 47) |
| `funkenfeuer-de` | Funkenfeuer (Baden-Württemberg and Bavaria, around Lake Constance, in Upper Swabia and the Allgäu): a tower of wood round a fir trunk goes up on Saturday, a small fire for the children on Sunday afternoon, the torch walk at dusk and the great fire | Saturday and first Sunday of Lent (day Western Easter − 42) |
| `sommertagszug-de` | Sommertagszug (the old Electoral Palatinate, in Baden-Württemberg, Rhineland-Palatinate and Hesse): sticks wound in coloured paper with a pretzel on top, the children's parade behind a band, the straw Winter and the green Summer, Summer the winner | Laetare Sunday (Western Easter − 21) |
| `palmsonntag-de` | Palmsonntag: children carry tall bundles of willow catkins and box, bright with ribbons, to the church, and a green twig is tucked behind the cross at home | Palm Sunday (Western Easter − 7) |
| `osterbrunnen-de` | Osterbrunnen (Franconian Switzerland in Bavaria): the village well dressed with a green crown and painted eggs, and visitors who come to see it | Good Friday to the Sunday after Easter (day Easter Sunday, Western date) |
| `osterraederlauf-de` | Osterräderlauf (Lügde in North Rhine-Westphalia): oak wheels packed with straw on Saturday, then rolled burning down the hill on the evening of Easter Sunday | Holy Saturday and Easter Sunday (Western date) |
| `ostern-de` | Ostern: twigs hung with painted eggs, the Easter fire on Saturday evening, the hare hiding eggs at dawn and the children's hunt | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `georgiritt-de` | Georgiritt (Traunstein in Bavaria): flowers plaited into the manes at dawn, horses, riders and a wagon climbing the hill path past the small church, the sword dancers' ring in the afternoon | Easter Monday (Western date) |
| `erster-mai-de` | Erster Mai: the maypole raised by hand, dancing into May on the eve, a ribboned birch at a door | 30 Apr – 2 May (day 1 May) |
| `vatertag-de` | Vatertag, Father's Day on Ascension Day: an outing with a handcart, a picnic in the green and the way home by lantern | Ascension Day (Western Easter + 39) |
| `eisheilige-de` | Eisheilige: a gardener reads the thermometer each morning and covers the pots on a frosty night; the plants go out after Cold Sophie (the same show as the Dutch IJsheiligen) | 11–16 May (days 11–15 May) |
| `kindertag-de` | Kindertag, Children's Day (the eastern states): a kite, bubbles, hopscotch, balloons (the same show as the Romanian 1 Iunie) | 1 Jun |
| `pfingsten-de` | Pfingsten: young birches carried home and hung with coloured ribbons, one stood by a front door in the night; on Whit Sunday a garlanded ox led through the village, on Whit Monday the Pfingstl covered in fresh leaves | Saturday to Whit Monday (days Western Easter + 49 and + 50) |
| `pfingstritt-de` | Pfingstritt (Bad Kötzting in Bavaria): a long file of riders behind a cross along the valley road and back into the decorated town, the young man's tiny wreath and the Whitsun wedding walk | Whit Monday (Western Easter + 50) |
| `geissbock-de` | Geißbockversteigerung (Lambrecht and Deidesheim in Rhineland-Palatinate): the newest married couple sets out before dawn with a billy goat, hands it over at the edge of the wood, walks it to Deidesheim, and it is sold at auction from the town hall stairway in the evening | Whit Tuesday (Western Easter + 51) |
| `fronleichnam-de` | Fronleichnam, Corpus Christi (Baden-Württemberg, Bavaria, Hesse, North Rhine-Westphalia, Rhineland-Palatinate and Saarland): petals plucked and sorted by colour the day before, a carpet of flowers laid at sunrise between young birches, the procession under its canopy crossing it | The day before and Corpus Christi, the day at dawn and in the morning only (day Western Easter + 60) |
| `brunnenfest-de` | Brunnenfest (Wunsiedel in Bavaria): the fountains wound with greens and flowers, a wreath and small lamps, lit at nightfall, musicians walking from fountain to fountain, the dressed fountains visited on the Sunday | Saturday and Sunday (day the Saturday before St John's Day, 17–23 Jun) |
| `johannistag-de` | Johannistag: a well hung with flowers, the last asparagus carried past, St John's fire on the hill from dusk, and a couple jumping hand in hand over the burned-down embers | 24 Jun |
| `siebenschlaefer-de` | Siebenschläfertag: a dormouse lays today's sky out as a seven-week forecast | 27 Jun |
| `schwoermontag-de` | Schwörmontag (Ulm in Baden-Württemberg): a raft built before dawn, people looking up at the Schwörhaus balcony in the morning, the Nabada of home-made rafts and boats down the Danube in the afternoon, the raft dried in the evening | The second-to-last Monday of July (18–24 Jul) |
| `friedensfest-de` | Friedensfest (Augsburg in Bavaria): the long table carried onto the square before dawn, the city sharing the food it brought, the children's living peace sign in the afternoon, the table cleared and carried away | 8 Aug |
| `mariae-himmelfahrt-de` | Mariä Himmelfahrt, the Assumption (Bavaria and Saarland): herbs gathered and bound round a tall mullein the day before, the bundles carried to church to be blessed, the bundle hung up to dry the day after | 14–16 Aug (day 15 Aug) |
| `lambertusfest-de` | Lambertusfest (Münster and the Münsterland in North Rhine-Westphalia): a pyramid of green branches hung with lanterns, children dancing round it in a ring, the farmer in his blue smock sharing out apples | 17 Sep, at dusk and at night only |
| `festzug-muenchen-de` | Münchner Festzug (Munich in Bavaria): on Saturday the Münchner Kindl ahead of brewery horse teams and garlanded barrel wagons, on Sunday the costume parade with musicians, dancers and a flag thrower | The Saturday after 15 Sep and the Sunday |
| `weltkindertag-de` | Weltkindertag, World Children's Day (the western states and Thuringia): the same show as Kindertag | 20 Sep |
| `erntedank-de` | Erntedank, harvest thanksgiving: the harvest crown bound from four grains and trimmed with flowers and ribbons the day before, the crown on the farm wagon, the procession and the gifts, the crown on the square | Saturday and first Sunday of October (day the first Sunday of October) |
| `kirchweih-de` | Kirchweih (Bavaria): the tree wreathed and raised with poles on Saturday, couples dancing round it on Sunday and Monday, the fair "buried" with comic sobs on Monday night | Saturday to Monday (days the third Sunday of October and the Monday) |
| `leonhardifahrt-de` | Leonhardifahrt (Upper Bavaria): manes plaited and bells hung at dawn, painted wagons drawn by four horses climbing round St Leonard's chapel on its hill, the whips cracked in rhythm, the horses fed and blanketed at night | 6 Nov |
| `martensmann-de` | Martensmann (Schleswig-Holstein and Mecklenburg-Vorpommern): a barrel of red wine loaded on a coach in Lübeck, the road by way of Schönberg and Rehna with children running after it, the barrel handed over in Schwerin | 9–11 Nov |
| `martinisingen-de` | Martinisingen (Lower Saxony and Bremen): children with lanterns, one a beet with a friendly face, singing at the doors and given sweets, biscuits, apples and nuts | 10 Nov, at dusk and at night only |
| `wolfauslassen-de` | Wolfauslassen (the Bavarian Forest in Bavaria): young people with great cowbells at their hips ringing in step behind the herdsman from house to house, until the householder pays | 10 Nov, at dusk and at night only |
| `advent-de` | Advent: one more candle lit on the wreath of fir on each Sunday, one flame on the first, four on the last | The four Sundays of Advent |
| `martinstag-de` | Martinstag: lanterns, a goose, St Martin on the white horse at the head of the walk, the bonfire where he shares his cloak, bread men (also in the Dutch calendar) | 10–11 Nov (day 11 Nov) |
| `barbaratag-de` | Barbaratag: bare cherry twigs cut in the cold garden and stood in a vase by the window, two of them tagged, a bud swelling a little at night | 4 Dec |
| `nikolaus-de` | Nikolaus: two boots polished and set out on the eve, filled in the night, found in the morning, then St Nicholas in bishop's cloak and mitre calls with his book and gives each child a small bag | 5–6 Dec (day 6 Dec) |
| `weihnachten-de` | Weihnachten: the Advent wreath and calendar, baking, the tree dressed on the 24th, children waiting at the closed door until the candles are lit, the goose on the 25th | 22–26 Dec (days 24–26 Dec) |
| `rummelpottlaufen-de` | Rummelpottlaufen (Schleswig-Holstein and Lower Saxony): masked children go from door to door, growl the Rummelpott, sing, and are thanked with sweets | 31 Dec, at dusk and at night only |
| `silvester-de` | Silvester: lucky charms set out, doughnuts with one filled with mustard, metal pouring, glasses raised and small fireworks at midnight, a quiet first of January | 31 Dec – 1 Jan |

</details>

**United States** (`usa`):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `pork-and-sauerkraut-us` | New Year's pork and sauerkraut (Pennsylvania): a pig roots forward along the cards while a hen scratches backward, then the lidded pot is brought to the family table | 1 Jan |
| `mummers-us` | Mummers Parade (Philadelphia): a string band in feathered suits struts by, a comic under a tiered umbrella in the afternoon; in rain they wait under an awning | 1 Jan |
| `three-kings-day-us` | Three Kings Day (Puerto Rico): fresh grass cut into a shoebox for the kings' horses on the eve, presents where the grass was in the morning, then the ring cake and its tiny figure | 5–6 Jan (day 6 Jan) |
| `epiphany-us` | Epiphany in Tarpon Springs (Florida): sponge boats at the dock, the white dove rises, boys dive from small boats and the cross is held high, then food and music on the docks | 6 Jan |
| `slaviq-us` | Slaviq (Alaska): Orthodox Christmas, carollers following a spinning tinsel star from house to house, fed at each | 7–9 Jan |
| `lunar-new-year-us` | Lunar New Year (Chinese, Vietnamese and Korean Americans): the cleaning and the red paper by the door, the reunion dinner on the eve, red envelopes and a lion and a dragon dance on the day, then the visits and lanterns | The two days before to the two days after the first day of the lunar year (late January to mid February) |
| `groundhog-day-us` | Groundhog Day: a groundhog looks for its shadow under the real sky | 2 Feb |
| `valentines-day-us` | Valentine's Day: paper-lace cards made and posted on the 13th; a card in the letterbox, schoolchildren swapping cards, roses and a heart-shaped box, two doves and a small Cupid with hearts | 13–14 Feb (day 14 Feb) |
| `mardi-gras-us` | Mardi Gras (Gulf Coast): the king cake at home, small parades by day and by torchlight, then on Tuesday the maskers, the great parade with beads to raised hands, the trucks, and at dusk the mask hung up | Sunday to Shrove Tuesday (day Shrove Tuesday) |
| `paczki-day-us` | Pączki Day (Polish American communities of the Midwest): a queue in winter coats at a bakery door from before dawn, white boxes carried home, round filled doughnuts at the table | Shrove Tuesday |
| `fastnacht-day-us` | Fastnacht Day (Pennsylvania Dutch): doughnuts fried before light, the last one out of bed teased as the Fastnacht, the frying fat rubbed on the farm tools; on Ash Wednesday the same sleepyhead carries out the ashes | Shrove Tuesday and Ash Wednesday |
| `st-urhos-day-us` | St. Urho's Day (Finnish American communities, Minnesota, Michigan): purple and green, a bearded man shouts bird-sized grasshoppers away from the grapes, a parade over at once, fish soup at dusk | 16 Mar |
| `st-patricks-day-us` | St. Patrick's Day: shamrocks set out before dawn, the river turned green, a pipe band and step dancers over the cards, a pinch for whoever forgot green, supper at dusk | 17 Mar |
| `st-josephs-day-us` | St. Joseph's Day (Louisiana): a three-tier altar of breads, lemons and candles, a lucky fava bean for every visitor, a meatless meal at a long table, bread carried to a neighbour | 19 Mar |
| `maine-maple-sunday-us` | Maine Maple Sunday (Maine): a sugarhouse open for two days, buckets on the maples, the fire lit at dawn, pancakes, the boil and a taste of syrup, a hay wagon rolling past; the real frost decides whether the sap runs | The fourth Sunday of March and the Saturday before |
| `purim-us` | Purim (Jewish communities): a quiet fast-day eve, then rattles whirled at the evening reading; costumes, three-cornered pastries in a basket for a neighbour, a parade and the feast | The eve and 14 Adar (14 Adar II in a leap year; February or March) |
| `eid-al-fitr-us` | Eid al-Fitr (Muslim communities): a family in new clothes visits relatives, an embrace and a wrapped gift for the child, sugared cookies, a balloon fair, lit windows from dusk | 1 Shawwal (calculated; it moves through the year) |
| `easter-us` | Easter: nests made from hats for the hare, baskets of coloured eggs at dawn, the egg hunt and Monday's egg race | Holy Saturday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `april-fools-day-us` | April Fools' Day: the newest workmate sent for a tool that does not exist, an unlikely story in the paper, the untied shoelace, brown-paper brownies and a purse on a string | 1 Apr |
| `patriots-day-us` | Patriots' Day (Massachusetts, Maine): two lanterns in the steeple on the eve; on the day a crowd on the town green before sunrise, a rider's warning, a fife and drum parade, runners passed cups of water, a lantern walk to an old bridge | The Sunday before and the third Monday of April |
| `arbor-day-us` | Arbor Day: schoolchildren plant a sapling in turns, a seedling handed to a child, a young tree set in by a doorstep at dusk | The last Friday of April |
| `dyngus-day-us` | Dyngus Day (Polish American communities): children splash each other by turns and tap back with pussy willow, a walk in red and white, a polka and pierogi | Easter Monday (Western date) |
| `pascha-us` | Greek Easter (Greek American communities): red eggs and the braided bread on Thursday, a quiet Friday, the light passed candle to candle and carried home in Sunday's small hours, the eggs knocked end to end | Holy Thursday to Easter Sunday (Orthodox date) |
| `passover-us` | Passover (Jewish communities): the search for leaven by candlelight with a feather and spoon, the bag burned in the morning, the seder table laid, and on both evenings the reading, the four questions, the hidden matzah and the opened door | The evening before and 14–15 Nisan (March or April) |
| `lei-day-us` | Lei Day (Hawaiʻi): a lei strung and laid over a friend's shoulders, a court of eight in the islands' colours, contest lei on a rail and the hula; on 2 May lei laid one by one on a plain stone tomb | 1–2 May (day 1 May) |
| `boys-day-us` | Boys' Day (Hawaiʻi): carp windsocks on a bamboo pole, the father's on top and the sons' below, swimming in the wind; a leaf-wrapped rice cake for each boy | 5 May |
| `mothers-day-us` | Mother's Day: a folded card and a single pink carnation in the morning, the family meal, a grown child arriving with flowers | The second Sunday of May |
| `memorial-day-us` | Memorial Day: a quiet scene at the graves, the flag at half-staff until noon, small flags, flowers and a poppy, a moment of quiet, the flag taken down at dusk | The last Monday of May |
| `juneteenth-us` | Juneteenth: a family's quiet visit to the graves, the cookout and the red table, a reading at dusk, a festival far off at night | 19 Jun |
| `noche-de-san-juan-us` | Noche de San Juan (Puerto Rico): a family camps on the sand with a small fire and falls backwards into the sea an odd number of times in the evening, a last plunge at first light | 23–24 Jun |
| `independence-day-us` | Independence Day: bunting, a hometown parade, a cookout and small fireworks | 3–4 Jul (day 4 Jul) |
| `pioneer-day-us` | Pioneer Day (Utah): a family pulls a handcart, leads a parade in the morning, stops by a rodeo arena, and sups under small far fireworks | 24 Jul |
| `labor-day-carnival-us` | Labor Day Carnival (Brooklyn's Caribbean carnival): J'Ouvert's steelband and paint before dawn, feathered mas bands, a speaker truck and the flags of seven home countries by day, one pan in the evening | The first Monday of September |
| `rosh-hashanah-us` | Rosh Hashanah (Jewish communities): a round loaf, apples and honey on the eve, crumbs cast on running water in the afternoon, a pomegranate on the second evening | The eve and 1–2 Tishrei (September or October) |
| `mid-autumn-us` | Mid-Autumn Festival (Chinese and Vietnamese American communities): children carry lit lanterns in a line at dusk, a family outdoors cuts a mooncake into wedges in the evening | The 15th day of the 8th lunar month (September or early October) |
| `sukkot-us` | Sukkot (Jewish communities): the booth's roof of branches finished and hung with fruit and paper chains, candles and the first meal on the eve, then a week of meals in the booth with the stars between the branches; rain sends the plates indoors | The eve and seven days from 15 Tishrei (September or October) |
| `halloween-us` | Halloween: pumpkins carved, then trick-or-treating card to card | 29 Oct – 1 Nov (day 31 Oct) |
| `diwali-us` | Diwali (Indian and South Asian American communities): small clay lamps set in rows and lit at dusk, a round pattern of petals at the door, a box of sweets taken to the neighbours | The new-moon night, New Delhi's date (October or November) |
| `thanksgiving-us` | Thanksgiving: the journey home and the pies, the dinner, then the leftovers | Tuesday to Friday (day the fourth Thursday of November) |
| `hanukkah-us` | Hanukkah (Jewish communities): a lamp in a window gains one light each evening, lit from its helper candle, with the dreidel, latkes and a small gift | The eve and the eight days from 25 Kislev (late November to late December) |
| `st-nicholas-day-us` | St. Nick's Day (Wisconsin and Ohio): shoes polished and set out with a carrot on the eve, full by morning with nobody seen, an orange, nuts and candy canes | 5–6 Dec (day 6 Dec) |
| `guadalupe-us` | Our Lady of Guadalupe (Mexican American communities): pilgrims walking through the night, the dawn serenade outside a parish church, roses carried to its door all day | 11–12 Dec (day 12 Dec) |
| `st-lucia-day-us` | St. Lucia Day (Swedish American communities): in the dark morning a girl with a crown of candles walks in with her attendants and star boys and sings, then saffron buns go round | 13 Dec |
| `farolitos-us` | Farolitos (New Mexico): paper bags with sand and a candle set along the card tops, lit one by one at dusk, glowing at night beside a small wood fire while walkers stroll past with bowls of stew | 24 Dec |
| `bonfires-on-the-levee-us` | Bonfires on the Levee (Louisiana): tall cones of logs topped off on the 23rd, lawn chairs set out, and in the evening of the 24th the cones lit one by one, burning with a steady glow | 23–24 Dec (day 24 Dec) |
| `christmas-us` | Christmas: baking, house lights on at dusk, stockings by the fireplace, cookies and milk for Santa, presents by the tree in the morning | 23–25 Dec (days 24–25 Dec) |
| `kwanzaa-us` | Kwanzaa (African American communities): a table of mat, corn, fruit, cup and seven candles, one more lit each evening, a feast on the 31st, the children's gifts on the 1st | 26 Dec – 1 Jan |
| `new-year-us` | New Year: a crowd in winter coats watches the ball slide down its pole, paper hats, horns, confetti and fireworks at midnight | 31 Dec – 1 Jan |

</details>

**Romania** (`romania`). Until
0.3.0 these ids had no `-ro` (`christmas` for Crăciun, `paste`, `rusalii`,
…); the old ids still work wherever you give an id (`shows:`, `seasons:`,
`seasonal_preview`, preview links), and the visual editor writes the new
ones when you save.

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `sf-andrei-ro` | Sfântul Andrei: garlic on the cards, wolves and shy ghosts by night | 28 Nov – 2 Dec (day 30 Nov) |
| `ziua-nationala-ro` | 1 Decembrie, National Day: tricolour bunting, hora dancers, a fly-past, fireworks in the evening | 29 Nov – 3 Dec (day 1 Dec) |
| `mos-nicolae-ro` | Moș Nicolae: polished boots, filled at night | 4–8 Dec (day 6 Dec) |
| `ignat-ro` | Ignat: a pig's comedy escape from the farmer | 18–22 Dec (day 20 Dec) |
| `craciun-ro` | Crăciun, Christmas: the fir tree and the baking, carollers on the eve, Moș Crăciun and his sleigh in the night, then presents and the carollers' star | 21–27 Dec (days 24–27 Dec) |
| `anul-nou-ro` | Anul Nou, New Year: Plugușorul, the goat and the bear dancing at nightfall, a child's sparkler under the midnight fireworks, a sorcova in the morning | 29 Dec – 3 Jan (days 31 Dec – 1 Jan) |
| `boboteaza-ro` | Boboteaza and Sf. Ion: frost and icicles, children calling from door to door on the eve, basil under a pillow that night, horses with ribbons, swimmers racing for a small wooden cross | 4–9 Jan (days 6–7 Jan) |
| `dragobete-ro` | Dragobete: two birds build a nest, snowdrops | 22–26 Feb (day 24 Feb) |
| `martisor-ro` | Mărțișor and Baba Dochia: snowdrops, a swallow brings the red-and-white cord, Baba Dochia sheds a coat a day | the two days before 1 Mar – 11 Mar (days 1–9 Mar) |
| `opt-martie-ro` | 8 Martie: a card and flowers for mum | 6–10 Mar (day 8 Mar) |
| `maslenita-ro` | Maslenița (Dobrogea, the Lipovan villages of the Danube Delta): Cheese Week by the lagoon, a stack of blini that grows day by day, a chain dance, young and old bowing on Forgiveness Sunday | Monday to the Monday after (day Forgiveness Sunday, Orthodox Easter − 49 days) |
| `cucii-ro` | Cucii (Muntenia, Brănești): a paper-flower mask is made, masked bell-runners scatter winter's wisps and wish a neighbour health | Saturday to Monday (day the Monday that opens Lent, Orthodox Easter − 48 days) |
| `lazarelul-ro` | Lăzărelul (Muntenia, Dobrogea): girls rehearse the chain dance; on the day the chain, one girl dressed as a bride, winds from yard to yard and shares out eggs, flour and coins; the next day the dress dries on the line | Friday to Sunday (day the Saturday before Florii, Orthodox Easter − 8 days) |
| `florii-ro` | Florii, Orthodox Palm Sunday: willow catkins on the cards, a grandmother and her grandchild; on the morning of the day the willow goes to a small church far off and comes home | Friday to Tuesday around Palm Sunday (Orthodox Easter − 7 days) |
| `paste-ro` | Paște, Orthodox Easter: eggs dyed red; in Easter Sunday's small hours the candle light carried home from a small church far off; the hare's small presents, red eggs knocked together, the lamb | Holy Thursday to the Thursday after (days Sunday–Tuesday) |
| `junii-brasovului-ro` | Junii Brașovului (Transilvania, Brașov): a blanket toss, the meadow made ready, then the riders behind their banner, the open hora and the mace by the rocks | Friday to Sunday (day the first Sunday after Orthodox Easter, + 7 days) |
| `caloianul-ro` | Caloianul (Muntenia and Dobrogea): three girls shape a clay rain-doll, tuck it under flowers and send it drifting along the card tops while a small cloud brings the first drops | Monday to Saturday (days the third Tuesday to Thursday after Orthodox Easter, + 16 to + 18 days) |
| `paparuda-ro` | Paparuda (Muntenia, Oltenia, Dobrogea): a child in green leaves dances along the cards with clapping friends while villagers empty buckets of water; in real rain the buckets become rain hats | Wednesday to Friday (day the third Thursday after Orthodox Easter, + 18 days) |
| `unu-mai-ro` | 1 Mai, Labour Day: the first grill of the year out on the grass, with mici, a ball game, a beach by the sea | 1 May |
| `armindeni-ro` | Armindeni (Transilvania, Banat, Bucovina, Moldova): a May pole carried home and raised at the gate with a fiddler and wormwood wine, then left to wait for the wheat | 30 Apr – 3 May (day 1 May) |
| `sambra-oilor-ro` | Sâmbra oilor (Maramureș, Țara Oașului): the fold built, the ewes milked and each one's milk measured and tallied, a meal and a dance, then the flock climbs to the mountain | Friday to Tuesday (day the first Sunday of May; the Sunday after when that is Orthodox Easter) |
| `tanjaua-ro` | Tânjaua de pe Mara (Maramureș): pairs of lads at dressed yoke poles pull the first ploughman on his little cart to the stream for a splash, then dance by a carved gate | Friday to Monday (day the second Sunday of May) |
| `unu-iunie-ro` | 1 Iunie, Children's Day: a kite, bubbles, hopscotch, balloons | 30 May – 3 Jun (day 1 Jun) |
| `rusalii-ro` | Rusalii, Orthodox Pentecost: green branches, the Călușari dance along the card tops | Friday to Wednesday around Pentecost (Orthodox Easter + 49 days; days Sunday–Monday) |
| `sanziene-ro` | Sânziene: yellow flowers, a wreath, night fairies and fireflies | 22–26 Jun (day 24 Jun) |
| `sf-ilie-ro` | Sfântul Ilie: bees and hives, a fire chariot across the sky with a dark driver, the first apples taken to church, the first honey | 18–22 Jul (day 20 Jul) |
| `sf-maria-ro` | Sfânta Maria and Navy Day: pilgrims with lanterns walk to a small white monastery and set candles by its gate, flag bunting, a brig with sailors, a straw hat changed for a cap | 13–17 Aug (day 15 Aug) |

</details>

**France** (`france`; the regional shows name their region):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `epiphanie-fr` | Épiphanie: the kings' cake baked and shared, a galette of puff pastry or the south's ring of brioche, and whoever finds the fève is king or queen for the day | The first Sunday after 1 January |
| `chandeleur-fr` | La Chandeleur: crêpes tossed with a coin in hand, candles on the cards, the crib's santons wrapped and packed away, and the real sky read for winter's end | 2 Feb |
| `touloulou-fr` | Carnaval de Guyane (Guyane): the Touloulou, masked and covered from head to toe, asks the men to dance at the Saturday night ball, parades in the streets, King Vaval's farewell | Dimanche gras to Ash Wednesday (Western Easter − 49 to − 46), with the two days before |
| `vaval-fr` | Le carnaval de Martinique (Martinique): Vaval, the giant carnival king, presented on Sunday, pyjama parades before sunrise and burlesque weddings on Monday, everyone in red on Tuesday, black and white on Ash Wednesday, and the vidés dancing behind a band | Dimanche gras to Ash Wednesday (Western Easter − 49 to − 46) |
| `carnaval-de-dunkerque-fr` | Carnaval de Dunkerque (Hauts-de-France): carnavaleux walking arm in arm behind a drum major, fifes and drums, smoked herrings thrown from the town hall, the rigodon round the musicians | The Trois Joyeuses, Sunday to Shrove Tuesday (Western Easter − 49 to − 47), with the day before |
| `schieweschlawe-fr` | Le Schieweschlawe (Alsace): a bonfire in a clearing above Offwiller, beech discs heated in its embers and struck off a sloping stone so that they fly glowing over the valley | The Sunday after Shrove Tuesday (Western Easter − 42), at dusk and at night |
| `mi-careme-fr` | La Mi-Carême (Guadeloupe): carnival back for one day in the middle of Lent, groups in red and black parading through the town with drums | The Thursday of the third week of Lent (Western Easter − 24), in the afternoon and at dusk |
| `paques-fr` | Pâques: the bells grow small wings and fly from the belfry on Good Friday, fly back ringing on Easter morning and drop eggs over the gardens for the children's hunt | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `omelette-de-bessieres-fr` | L'omelette géante de Bessières (Occitanie): a giant omelette cooked over a fire in the square, in a pan four metres wide, and shared with everyone | Easter Monday (Western Easter + 1) |
| `poisson-d-avril-fr` | Poisson d'avril: a child sticks paper fish on unsuspecting backs | 1 Apr |
| `premier-mai-fr` | Le 1er mai: a street seller's lily of the valley, a sprig pinned on a lapel | 1 May |
| `saints-de-glace-fr` | Les saints de glace: a gardener reads the thermometer each morning and covers the pots on a frosty night until the three Ice Saints have passed (the same show as the Dutch IJsheiligen) | 11–14 May (days 11–13 May) |
| `vingt-deux-me-fr` | 22 mé (Martinique): the day the abolition of slavery is remembered, drummers gathering early in the morning, a memorial march, bèlè dancing and torchlit marches towards evening | 22 May |
| `saint-medard-fr` | La Saint-Médard: people watch the sky for the saying's rain, forty days more if it rains, unless Saint Barnabé's fine day on the 11th cuts it short | 8–11 Jun (day 8 Jun) |
| `fete-de-la-musique-fr` | Fête de la musique: musicians tune up at dawn, a band on a lit stage at night | 21 Jun |
| `saint-jean-fr` | Feux de la Saint-Jean: the wood brought the day before, the bonfire lit at nightfall on the 23rd, a ring dance round it and the leap once it has burned low, herbs picked in the dew on the 24th | 22–24 Jun (days 23–24 Jun) |
| `flamme-du-canigou-fr` | Flama del Canigó (Occitanie): the flame kept in Perpignan's Castillet carried up the Canigou, a fire lit there on wood from the villages, then carried down in relays to light the bonfires of the plain | 21–24 Jun (days 23–24 Jun) |
| `gayant-fr` | Fêtes de Gayant (Hauts-de-France): Douai's wicker giants, Gayant, Marie Cagenon and their three children, walk and dance through the town, children are lifted to kiss Binbin, and on Tuesday night the crowd walks them home | The Sunday after 5 July to the Tuesday, with two days before and one after |
| `quatorze-juillet-fr` | Le 14 juillet: the firemen's ball on the eve, the village band, a long table, a torchlit walk and slow soft fireworks | 13–14 Jul (day 14 Jul) |
| `braderie-de-lille-fr` | Braderie de Lille (Hauts-de-France): stalls along the streets from Saturday morning, bargain hunters, mussels and chips, and the empty shells heaped outside the restaurants | The first Sunday of September and the Saturday before, with the Friday |
| `toussaint-fr` | La Toussaint: families take pots of chrysanthemums to the graves and light candles there | 1–2 Nov |
| `saint-martin-fr` | La Saint-Martin (Hauts-de-France): children carve lanterns from beets, walk the streets with them after dark and are given folards, the sweet buns | 9–10 Nov (day 10 Nov) |
| `matarii-i-nia-fr` | Matari'i i ni'a (Polynésie française): a parade of flowered floats, and the Pleiades watched as they rise in the east at sunset, with dance and song | 20 Nov, from the afternoon |
| `sainte-catherine-fr` | Sainte-Catherine: friends make a catherinette an extravagant yellow and green hat, which she wears all day, and gardeners plant a tree | 24–25 Nov (day 25 Nov) |
| `saint-nicolas-fr` | Saint-Nicolas (Grand Est and Hauts-de-France): shoes set out on the eve with a carrot for the saint's donkey, gingerbread and an orange found in them in the morning | 5–6 Dec (day 6 Dec) |
| `fete-des-lumieres-fr` | Le 8 décembre (Auvergne-Rhône-Alpes): lumignons, small candles in glasses, set along Lyon's window ledges at nightfall, and a walk through the lit city | 7–8 Dec (day 8 Dec, at dusk and at night) |
| `fet-kaf-fr` | Fèt Kaf (La Réunion): the day the abolition of slavery is remembered, with a street parade and a kabar of song, percussion and dance | 20 Dec |
| `olentzero-fr` | Olentzero (Nouvelle-Aquitaine): the charcoal burner's straw figure carried from house to house, children singing at each door for the Christmas meal | 23–24 Dec (day 24 Dec) |
| `noel-provencal-fr` | Noël en Provence (Provence-Alpes-Côte d'Azur): Saint Barbara's wheat green in its saucers, the crib with its santons, the big supper on three white cloths and the thirteen desserts | 17–27 Dec (days 24–25 Dec) |
| `noel-fr` | Noël: an Advent window a day, the long supper of the 24th ending with the bûche, shoes by the tree filled by Père Noël with his basket on his back | 22–26 Dec (days 24–25 Dec) |
| `jour-de-l-an-fr` | Jour de l'An: mistletoe over the door, the long supper and the kiss at midnight, the postal worker's calendar and good wishes in the street | 31 Dec – 2 Jan (days 31 Dec – 1 Jan) |

</details>

**Portugal** (`portugal`; the regional shows name their region):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `reis-pt` | Dia de Reis: neighbours sing the Janeiras door to door, then the ring cake and its dry bean | 4–6 Jan (day 6 Jan) |
| `santo-amaro-pt` | Santo Amaro (Madeira): the end of the Christmas season, the nativity taken down and a neighbour with a broom sweeping the cupboard of its last honey biscuits | 15 Jan |
| `fogaceiras-pt` | Festa das Fogaceiras (Aveiro, Santa Maria da Feira): girls in white carry the peaked sweet loaves on their heads to the church door | 20 Jan |
| `caretos-pt` | Caretos de Podence (Trás-os-Montes): masked bands in fringed wool with cowbells run and leap along the cards | Carnival Sunday to Shrove Tuesday (Western Easter − 49 to − 47) |
| `pascoa-pt` | Páscoa: the godparent's folar, flowers strewn before the door | Good Friday to Easter Monday (day Easter Sunday, Western date) |
| `vinte-e-cinco-de-abril-pt` | 25 de Abril: red carnations and nothing else | 25 Apr |
| `maias-pt` | As Maias: yellow broom on every door | 30 Apr – 1 May (day 1 May) |
| `maios-pt` | Os Maios (Algarve): life-size straw dolls on a bench, each with a card of verse | 30 Apr – 3 May (day 1 May) |
| `dia-da-espiga-pt` | Dia da Espiga: the bunch of wheat, olive, poppies and daisies gathered and hung behind the door | Ascension Thursday (Western Easter + 39) |
| `espirito-santo-pt` | Espírito Santo (Açores): three foliões in red, young cattle in paper flowers, the império with its red flag and white dove, a long table of bread and soup with mint for anyone who comes | Friday to Pentecost Monday (days Pentecost Sunday and Monday, Western Easter + 49) |
| `festa-da-coca-pt` | Festa da Coca (Alto Minho): a pageant knight on a frightened white horse against the canvas dragon | Corpus Christi (Western Easter + 60) |
| `santo-antonio-pt` | Santo António (Lisboa): a doorstep altar, the sardine grill, basil pots and the troupe under lantern arches | 10–13 Jun (days 12–13 Jun) |
| `sao-joao-pt` | São João (Norte, Porto): the table-top hill village, basil pots, toy hammers and a jump over the embers | 22–24 Jun (days 23–24 Jun) |
| `sao-pedro-pt` | São Pedro (Porto): Póvoa de Varzim's night for the fishermen's saint, lights over the street, sardines grilled at a door, the quarter's dancers in file with lit arches, a small ember fire jumped | 28–29 Jun |
| `senhora-da-agonia-pt` | Romaria da Senhora d'Agonia (Viana do Castelo): giants and big-heads, the salt carpet along the card tops, the decorated boats | 18–20 Aug (day 20 Aug) |
| `pao-por-deus-pt` | Pão-por-Deus: honey cakes baked on the eve, then children door to door with cloth bags | 31 Oct – 1 Nov (day 1 Nov, dawn to afternoon) |
| `sao-martinho-pt` | São Martinho: the chestnut roast, the cask, the far rider with his red cloak when the sky is fair | 10–12 Nov (day 11 Nov) |
| `nicolinas-pt` | Nicolinas (Guimarães): the students' pine hauled to the drums, pranks, gifts and the long satirical scroll | 29 Nov – 7 Dec |
| `natal-pt` | Natal: the consoada, the fried sweets, the wheat sprouting in saucers | 22–26 Dec (days 24–25 Dec) |
| `madeiro-pt` | Madeiro de Natal (Beira Interior): the great log pile hauled in and lit, the village round the embers | 22–26 Dec (days 24–25 Dec) |
| `festa-dos-rapazes-pt` | Festa dos Rapazes (Bragança): masked lads in shaggy rag suits with cowbells leap along the cards, go from door to door behind a piper, and stand with the neighbours by the embers in the evening | 25 Dec |
| `a-festa-pt` | A Festa (Madeira): music on the church steps before dawn, the market stall, the stepped nativity, visits with a covered dish | 22–28 Dec (days 24–26 Dec) |
| `passagem-de-ano-pt` | Passagem de Ano: the twelve raisins at the twelve strokes, the step into the year with the right foot, a few soft rockets | 31 Dec – 1 Jan |

</details>

**Serbia** (`serbia`; the regional shows name their region):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `bozic-rs` | Božić: the oak badnjak, the straw, the hearth, the town's badnjak fire before a small church at dusk on Badnji dan, and the first visitor | 6–9 Jan (days 7–9 Jan) |
| `korindjanje-rs` | Korinđanje (Vojvodina): children go from door to door at dusk on Christmas Eve, sing short comic verses and are given walnuts, dried plums and sweets | 6 Jan, from the afternoon |
| `srpska-nova-godina-rs` | Srpska nova godina: the Serbian New Year welcomed on the evening of the 13th, then Little Christmas with the small round vasilica breads | 13–14 Jan (day 14 Jan) |
| `bogojavljenje-rs` | Bogojavljenje: the quiet fast of the eve, then the swimmers' race through the icy river to the cross and the walk home | 18–19 Jan (day 19 Jan) |
| `sveti-sava-rs` | Sveti Sava: the school feast, the slava bread and the boiled wheat on the table while the pupils recite, sing and dance; in the village the flock kept home and a wolf watching from the edge of the trees | 27 Jan |
| `sveti-trifun-rs` | Sveti Trifun (Wine-growing districts): the patron-day bread taken among the bare vines, a vine pruned and wine poured over it for a good harvest | 14 Feb |
| `sretenje-rs` | Sretenje: a bear wakes and reads its shadow from the real sky | 15–16 Feb |
| `bele-poklade-rs` | Bele poklade: quarrels forgiven before the fast, masked children going from house to house for eggs and sweets, straw fires jumped over at dusk | The last Sunday before Lent (Orthodox Easter − 49) |
| `procka-rs` | Pročka (Sirinićka Župa): masked young men walk as a carnival wedding party with a banner, a big drum and a bride played by a young man; at dusk burning torches are whirled before the houses | The last Sunday before Lent (Orthodox Easter − 49) |
| `osmi-mart-rs` | Osmi mart: a flower stall heaped with bouquets, flowers carried home for women of every age, one red carnation | 8 Mar |
| `mladenci-rs` | Mladenci: in a couple's first year of marriage the young wife bakes forty small buns brushed with honey, and family and friends call with presents for the new home | 22 Mar |
| `vodeni-ponedeljak-rs` | Vodeni ponedeljak (Bunjevac and Croat communities): young men go visiting by carriage with bells and musicians and sprinkle the girls with water, who give flowers and decorated eggs | Easter Monday (Western Easter + 1) |
| `vrbica-rs` | Vrbica: small bells on ribbons for the children, pussy-willow twigs carried home from a small church, the twigs in a jar by the lamp at dusk | Lazarus Saturday (Orthodox Easter − 8 days) |
| `lazarice-rs` | Lazarice (Sirinićka Župa): girls in white dresses with red sashes go from house to house singing, and are given eggs, sweets and coins | Lazarus Saturday (Orthodox Easter − 8 days) |
| `vaskrs-rs` | Vaskrs: the first red egg kept as the guardian of the house, eggs dyed, the Sunday washing at dawn, egg tapping and Monday visits | Good Friday to Easter Tuesday (days Sunday to Tuesday, Orthodox date) |
| `tucanijada-rs` | Tucanijada (Banat): Mokrin's egg-tapping championship, the egg chosen by tapping it on the teeth, two eggs tapped end to end before the judge, a small cup for the champion | Orthodox Easter Sunday, with the day before |
| `prvi-maj-rs` | Prvi maj: friends pitch a tent on the eve, then a grill, a blanket and a slow second day | 30 Apr – 2 May (days 1–2 May) |
| `djurdjevdan-rs` | Đurđevdan: herbs gathered and wreaths woven on the eve; a wreath on the gate and on the cow, water taken at the mill wheel at dawn, the swing under the tree | 5–6 May (day 6 May) |
| `ivanjdan-rs` | Ivanjdan: wheat sown in a pot and a fire on the hill on the eve, flowers picked at dawn and plaited into a wreath with red thread and garlic, hung over the house door for the year | 6–9 Jul (day 7 Jul) |
| `lilanje-rs` | Lilanje (Western Serbia): children run with lilas, torches of bark on hazel sticks, at dusk on the eve of St Peter's Day, a fire at the crossroads | 9–12 Jul (day 11 Jul, at dusk and at night) |
| `duzijanca-rs` | Dužijanca (Northern Bačka): a wreath of wheat ears plaited, the bandaš and bandašica leading the carriages, the loaf of new wheat handed over, the bandašica's round dance | 13–15 Aug (day 15 Aug) |
| `dan-primirja-rs` | Dan primirja: the ramonda badge pinned on, and the dried rock flower that revives with water | 10–11 Nov (day 11 Nov) |
| `nikoljdan-rs` | Nikoljdan, the most common family slava: the slava bread baked on the eve; the candle lit and the bread broken with the eldest guest, guests arriving and seen off at night | 18–19 Dec (day 19 Dec) |
| `materice-rs` | Materice: on three Sundays a cord round the feet, the children's tied by their parents, then the mother's and the father's by the children, and each buys their freedom with sweets, cakes or presents | The third, second and first Sundays before 7 January |
| `nova-godina-rs` | Nova godina: the decorated tree and its star, Deda Mraz in his long coat handing out packets of sweets, the countdown and fireworks at midnight | 31 Dec – 2 Jan |
| `ramazanski-bajram-novi-pazar-rs` | Ramazanski bajram, Novi Pazar calendar (Muslim communities): the rugs aired, the baklava, children coming for bajramluk, guests at the table | The two days before and the three days from 1 Shawwal (it moves through the year) |
| `ramazanski-bajram-beograd-rs` | Ramazanski bajram, Belgrade calendar (Muslim communities): the same show, listed by the Belgrade calendar | The two days before and the three days from 1 Shawwal |

</details>

**United Kingdom** (`uk`; the regional shows name their region):

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `calennig-gb` | Calennig (Wales): three children carry an apple on three sticks, studded with hazelnuts and topped with a green sprig, from door to door and sing for a gift | 1 Jan, at dawn and in the morning |
| `wassail-gb` | Wassailing (Somerset and Devon): villagers sing to the biggest apple tree of the orchard, bang pots and pans and hang toast in its branches | 17 Jan, at dusk and at night only |
| `up-helly-aa-gb` | Up Helly Aa (Scotland): the squad in Viking dress marches its longship to the painted Bill and cheers it, a column of torches follows it after dark, and the torches are thrown into it | The last Tuesday of January |
| `pancake-day-gb` | Pancake Day: a batter whisked, a pancake tossed and caught, the church bell, runners racing with frying pans, a long rope skipped on a seafront road | Shrove Tuesday (Western Easter − 47) |
| `easter-gb` | Easter: hot cross buns on Good Friday, eggs wrapped in onion skins on the Saturday, chocolate eggs on the Sunday and eggs rolled down a grassy slope on the Monday | Good Friday to Easter Monday (days Easter Sunday and Monday, Western date) |
| `may-day-gb` | May Day (England): a college choir sings from an Oxford tower at dawn, the May Queen is crowned and children dance round the maypole until its ribbons plait | 1 May |
| `obby-oss-gb` | 'Obby 'Oss (Cornwall): the black hobby horse dances through Padstow behind its Teaser, sinks to the ground and springs up again, followers in white with accordions | 1 May (the 2nd when the 1st is a Sunday) |
| `notting-hill-carnival-gb` | Notting Hill Carnival (London): steel pans rolling on their racks, children in feathered headpieces on the Sunday, a mas band on the Monday | The last Monday of August and the Sunday before |
| `braemar-gathering-gb` | Braemar Gathering (Scotland): pipers and a drummer march, the caber tossed, a dancer to a piper, runners on the hill | The first Saturday of September, morning and afternoon |
| `horn-dance-gb` | Abbots Bromley Horn Dance (Staffordshire): six dancers fetch the old reindeer horns from the church, dance in two lines to a melodeon and carry them back | Wakes Monday (the Monday on or after 6 September) |
| `halloween-gb` | Halloween (Scotland): a turnip lantern carved, dookin' for apples in a basin, guisers who sing or juggle at a door before they are given sweets | 31 Oct |
| `stir-up-sunday-gb` | Stir-up Sunday: the family stirs the Christmas pudding in turns and makes a wish, then it steams and is set on a shelf until Christmas | The last Sunday before Advent |
| `christmas-gb` | Christmas: a stocking hung by the fireplace and filled by Father Christmas, crackers and paper crowns at dinner, the pudding carried in with its blue flame, a walk on Boxing Day | 24–26 Dec (days 24–26 Dec) |
| `hogmanay-gb` | Hogmanay (Scotland): the house swept and a new fire laid before the bells, hands joined in a ring at midnight, a dark-haired first-footer with coal, shortbread and black bun | 31 Dec – 2 Jan |

</details>

**Everyday shows:**

<details>
<summary>Show the list</summary>

| Id | Show | When |
| --- | --- | --- |
| `snowman` | A snowman, built step by step on a card | While it snows on a date without a holiday |
| `fireflies` | Fireflies, and a cat that watches them | On a clear or partly cloudy night that feels warmer than 16 °C, on a date without a holiday |

</details>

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
file comes from the same folder, only when somebody opens the card's editor
(or **Edit dashboard** on the ready-made dashboard); the editor reads only what the dashboard already has, stores nothing and
saves nothing itself (Home Assistant saves the card when you select Save). So
does the "what's on today" card's file, only where that card is placed.
No show file is fetched with reduced motion or `seasonal: false`. The files have
no external assets and use no other host: all pixel art is inside each
show's file.

## Accessibility and behaviour

- **Reduced motion:** when the device asks for reduced motion, no show plays,
  no snow caps or puddles are drawn, and no show file or history is fetched.
  Only a preview you ask for yourself plays: the editor's ▶, or an address
  with `force`.
- **Taps pass through:** the sky and the shows never take pointer events.
- **Hidden tab:** a hidden tab or leaving the view stops everything and
  removes the overlays; the normal theme comes back on other pages.
- **A view background image:** while the view's own background image
  covers the sky, the sky pauses as in a hidden tab (the shows go on); see
  [A view's background image hides the sky](#a-views-background-image-hides-the-sky).
- **Scrolling:** things tied to the cards fade out while you scroll and come
  back, re-measured, when scrolling stops. Things fixed to the screen (a
  sleigh flying past) keep going.
- **Dialogs:** things on the cards hide while a Home Assistant dialog is open.
- **The weather strip stays readable:** nothing of a show covers it, so the
  shows play from the second row of cards down.
- **Nothing flashes.** The only flash is the storm sky's own lightning, which
  is weather, not part of a show.
- On dark skies the top bar switches to light text. Section headings are
  light or dark, whichever reads over the sky as it is drawn, in either
  theme. Both switch back when you leave the view.

## Trying a show out of season

Add `sf_preview` to the dashboard address (the hash form is safer, because
Home Assistant sometimes rewrites the query):

```
http://homeassistant.local/<dashboard>/<view>#sf_preview=christmas-us:day,snowy,night,-8
http://homeassistant.local/<dashboard>/<view>#sf_preview=easter-us:day:1,sunny,morning
```

The tokens are comma-separated: a show and beat (`<id>`, `<id>:lead`,
`<id>:day`, `<id>:after`, plus a day index such as `christmas-us:day:1`), a
weather state, a time of day, a temperature band, a temperature, a date
(`YYYY-MM-DD`), and `force` to play even when the device asks for reduced
motion. `#sf_preview=off` or a reload without it returns to normal; nothing
is stored.
`sky:0` shows the dashboard with the sky off, `sky:1` with it on. The full grammar is in [dev/DEVELOPER.md](dev/DEVELOPER.md).

**Live self-test:** open the dashboard with `?sf_selftest=1` at the end of the
address (`?sf_selftest=force` under reduced motion; add `&sf_season=<id>` for
one show). It checks the installed card on your real dashboard (the sky is
visible, the show plays on the cards, scrolling and dialogs behave, nothing
is left behind) and shows a PASS / FAIL / SKIP panel. It changes nothing: it
clicks nothing and calls no Home Assistant API; it scrolls the page and opens
and closes one dialog, the weather entity's. Details in
[tests/README.md](tests/README.md).

## Known limits

- **The visual editor is in English** (dates follow your language). On a
  phone, where the edit dialog has one column, it previews a show on the
  dashboard after the dialog closes. `puddles` has no control; set it in YAML.
- **File size:** the card, `skyfolk.js`, is about 400 KB (about 135 KB
  gzipped; the budget is 900 KB). Each show file is 6–85 KB, all its pixel art inside, and is
  fetched only when the show is due; all show files together are about
  9700 KB (about 3360 KB gzipped). The 17 helper files are 1–41 KB each,
  about 190 KB together, each fetched once with the first show that needs it. The live self-test is a separate 46 KB file, loaded only on
  demand, and the visual editor a separate 154 KB file, loaded only when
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
- **Eight calendars** so far (the Netherlands, Germany, the United States,
  Romania, France, Portugal, Serbia, the United Kingdom). A card that names no calendars (no
  `shows: cultures:`, as a card added from the card picker) follows the
  calendar of the home's country (Settings, System, General) when Skyfolk
  has one, or none otherwise (none either when no country is set); pick
  others in the editor. A card with holiday entries but no calendars
  written keeps Romania's, as before 0.3.1. A new card also
  gets a weather entity (the first that reports a temperature). More
  holidays and calendars are planned.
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
  settings covers the sky, and Skyfolk does not override it: the sky
  pauses under it and the shows still play over it (see
  [A view's background image hides the sky](#a-views-background-image-hides-the-sky)).
- **With the sky off,** night scenes (fireworks, fireflies, lanterns, lit
  windows) are drawn for a dark sky and are fainter at night on a light
  theme; weather that is not drawn can surprise (an umbrella with no rain on
  screen); fog variants fade in out of nothing, and a storm has no lightning.

More open work is listed in [docs/BACKLOG.md](docs/BACKLOG.md).

## Contributing

- [dev/SEASONS.md](dev/SEASONS.md): adding a show (a holiday is five files:
  the show, its two tests, its text for the "what's on today" card and its
  review links).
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
  `netherlands`, `portugal`, `serbia`, `uk`, `usa`, or one half of one, such as
  `romania/national` or `romania/regional`. Without `shows: cultures:` the
  card follows the calendar of the home's country (Home Assistant's
  Settings → System → General) when Skyfolk has one, else none (none
  either when no country is set); but a card with `shows: holidays:` or
  `seasons:` entries and no `cultures` follows `romania` (0.3.0's
  default), and so does one with `shows: everyday:` entries. Every change
  made in the editor writes `cultures` down.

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
   `skyfolk-today.js`, the `skyfolk-calendar-*.js` and the
   `skyfolk-show-*.js` files next to it.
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
             cultures: [usa]        # optional; for example [france] or [germany, romania]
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
