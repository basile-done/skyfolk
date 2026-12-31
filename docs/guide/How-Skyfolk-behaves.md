# How Skyfolk behaves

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

## A view's background image hides the sky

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
  every weather, in either hemisphere; a few gaps remain (see [Known limits](#known-limits)).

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
`sky:0` shows the dashboard with the sky off, `sky:1` with it on. The full grammar is in [dev/DEVELOPER.md](../../dev/DEVELOPER.md).

**Live self-test:** open the dashboard with `?sf_selftest=1` at the end of the
address (`?sf_selftest=force` under reduced motion; add `&sf_season=<id>` for
one show). It checks the installed card on your real dashboard (the sky is
visible, the show plays on the cards, scrolling and dialogs behave, nothing
is left behind) and shows a PASS / FAIL / SKIP panel. It changes nothing: it
clicks nothing and calls no Home Assistant API; it scrolls the page and opens
and closes one dialog, the weather entity's. Details in
[tests/README.md](../../tests/README.md).

## Known limits

- **The visual editor is in English** (dates follow your language). On a
  phone, where the edit dialog has one column, it previews a show on the
  dashboard after the dialog closes. `puddles` has no control; set it in YAML.
- **File size:** the card, `skyfolk.js`, is about 400 KB (about 135 KB
  gzipped; the budget is 900 KB). Each show file is 6–85 KB, all its pixel art inside, and is
  fetched only when the show is due; all show files together are about
  10000 KB (about 3420 KB gzipped). The 17 helper files are 1–41 KB each,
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
- **Nine calendars** so far (the Netherlands, Germany, the United States,
  Romania, France, Portugal, Serbia, the United Kingdom, Sweden). A card that names no calendars (no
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

More open work is listed in [docs/BACKLOG.md](../../docs/BACKLOG.md).
