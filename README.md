# Skyfolk

**A living sky behind your Home Assistant dashboard, and little pixel-art
people who celebrate the holidays on top of your cards.**

[![Open your Home Assistant and show Skyfolk in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=basile-done&repository=skyfolk&category=plugin)

Skyfolk is in the Home Assistant Marketplace, free and open source. New
here? Go to the [Quick start](#quick-start).

<p align="center"><img src="docs/images/christmas-night.webp" width="100%" alt="Christmas night in the snow on a desktop dashboard: snow falls over snow-capped cards, the sleigh crosses the top of the view, a tree and gifts stand on a card, the porch camera shows the night"></p>

- **The sky is your real weather.** Clouds, rain, snow, fog, stars and storms
  follow your weather entity, the temperature and the time of day.
- **Holidays come to life.** Around holidays, 294 small pixel-art shows
  play on the dashboard cards: presents by the tree at Christmas, the ball
  dropping at New Year, trick-or-treating at Halloween, the egg hunt at
  Easter. On the days in between, 80 small everyday shows take turns, each
  for its own weather: a snowman when it snows, a walker who loses a hat in
  the wind, a shark's fin in the rain.
- **Your cards keep working.** Characters walk along the card tops and jump
  from card to card, but every tap still reaches the card underneath.
- **You choose the holidays.** Follow one calendar or several, and switch off
  any show you do not want.

| Calendar | Holiday shows | Regional shows |
| --- | --- | --- |
| Netherlands (`netherlands`) | 29 | 18 |
| Germany (`germany`) | 42 | 25 |
| United States (`usa`) | 48 | 34 |
| Romania (`romania`) | 60 | 34 |
| France (`france`) | 31 | 17 |
| Portugal (`portugal`) | 23 | 14 |
| Serbia (`serbia`) | 27 | 10 |
| United Kingdom (`uk`) | 15 | 11 |
| Sweden (`sweden`) | 25 | 9 |

"Regional shows" are the holiday shows that are customs of one region or
community. Any show of any calendar can be turned on, wherever you live:
[the full list](https://github.com/basile-done/skyfolk/wiki/List-of-shows). More calendars are planned.

## Quick start

You need Home Assistant 2026.11 or later and an administrator account. There
is no YAML to write. The sky follows your weather integration, such as
Met.no.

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

- **Nothing changed after installing?** Skyfolk has to be on a dashboard first:
  [step 2](#2-choose-a-dashboard-ready-made-or-your-own).
- **Anything else:** the [troubleshooting page](https://github.com/basile-done/skyfolk/wiki/Troubleshooting) goes
  through what you may see and what to do. Still stuck?
  [Open an issue](https://github.com/basile-done/skyfolk/issues).

**Updating:** new versions appear under **Settings → Updates**. Install the
update, then reload the browser.

## Pictures

<p align="center"><img src="docs/images/sf-ilie-storm.webp" width="100%" alt="A summer thunderstorm on the Outside view: rain over the sky and the cards while Sf. Ilie's chariot of fire crosses the dashboard"></p>

<p align="center">
  <img src="docs/images/phone-koningsdag.webp" width="32%" alt="King's Day on a phone: a street market in orange on the card tops">
  <img src="docs/images/phone-halloween.webp" width="32%" alt="Halloween at dusk on a phone: children in costume go from jack-o'-lantern to jack-o'-lantern">
  <img src="docs/images/phone-martinstag.webp" width="32%" alt="Martinstag night on a phone: St Martin on the white horse leads the lantern walk across the cards, a goose in front">
</p>

<p align="center">
  <img src="docs/images/new-year-midnight.webp" width="49%" alt="New Year's Eve at midnight: neighbours in paper hats on a card top by the lit ball, confetti and a gold firework over the cards, northern lights behind">
  <img src="docs/images/junii-ride.webp" width="49%" alt="The Junii of Brașov ride past a small gate along the card tops, a banner at their head">
</p>

The pictures come from the project's demo dashboard (an invented home with drawn camera pictures), at 1920×1080 on a desktop and 390×844 on a phone; the moving ones are short loops.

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

Everything can be left as it is, and nearly all of it is set in the card's
editor. The details are in the [wiki](https://github.com/basile-done/skyfolk/wiki):

| Guide | What is in it |
| --- | --- |
| [Settings](https://github.com/basile-done/skyfolk/wiki/Settings) | Every option of the cards, with its default |
| [YAML dashboards](https://github.com/basile-done/skyfolk/wiki/YAML-dashboards) | Exact steps for dashboards kept in YAML files |
| [Manual install](https://github.com/basile-done/skyfolk/wiki/Manual-install) | Installing without the Marketplace |
| [List of shows](https://github.com/basile-done/skyfolk/wiki/List-of-shows) | Every show, its dates and its id |
| [How Skyfolk behaves](https://github.com/basile-done/skyfolk/wiki/How-Skyfolk-behaves) | Requirements, privacy, accessibility, known limits, trying a show out of season |
| [Holiday pages](https://github.com/basile-done/skyfolk/wiki) | The customs behind the shows, holiday by holiday, with sources |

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
- [docs/guide/](docs/guide): the source of the wiki guides.
- [tools/README.md](tools/README.md): screenshots of a show for review.

## Licence

MIT, see [LICENSE](LICENSE).
