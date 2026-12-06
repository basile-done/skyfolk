# Skyfolk: the visual editor (design)

The design of the card's visual editor (#9): what Home Assistant shows when
someone edits the Skyfolk card, or the "what's on today" card, without
touching YAML. **Built** (`src/editor/`, `src/card/30-editor.js`,
`src/core/77-dashboard.js`) as decided on 5 December 2026: the rules are in
`docs/DECISIONS.md` ("Choosing shows", "Visual editor", "The 'what's on
today' card", "Design principle: the host stays idle"); this file says how
they are built. The open questions at the end are kept as the record of how
each was answered.

Contents: [Rules](#rules-the-editor-keeps) ·
[Home Assistant's editor API](#home-assistants-editor-api-checked-1-december-2026) ·
[What the user sees](#what-the-user-sees) ·
[The stored YAML](#the-stored-yaml) ·
[Controls and elements](#controls-and-elements) ·
[Preview](#preview) ·
[The today card's editor](#the-today-cards-editor) ·
[Loading the editor file](#loading-the-editor-file) ·
[Build changes](#build-changes) ·
[Core changes](#core-changes) ·
[Tests](#tests) ·
[Language](#language) ·
[Build order](#build-order) ·
[Open questions](#open-questions)

## Rules the editor keeps

- **The host stays idle.** The editor adds no entity, helper or automation
  and makes no request to Home Assistant: no WebSocket call, no REST call,
  no history, no forecast. It reads only the `hass` object it is handed
  (the states, the locale, the country) and, from the today card, the
  dashboard's configuration. The one request is the dashboard save the user
  starts (see "The today card's editor").
- **The card stores nothing, and neither does the editor.** No browser
  storage, no memory between two openings. The only thing that persists is
  the card's configuration in the dashboard, which Home Assistant saves when
  the user presses Save.
- **The editor writes the smallest YAML that says what the user chose.** A
  value equal to its default is left out; a holiday whose switch equals what
  its followed groups say is left out. A card straight from the picker stays
  `type: custom:skyfolk-card`.
- **Viewers never download the editor.** It is a separate file,
  `skyfolk-editor.js`, next to the core, fetched only when somebody opens
  the card's editor. As built, the core grew by about 9 KB (about 2.6 KB
  gzipped) with `shows:`, the calendars, the shell and the preview hook:
  from 174.7 to 183.7 KB of its 200 KB budget, and from 58.7 to 61.3 KB of
  65 KB gzipped (the build's figures, 1 KB = 1024 bytes).
- **The editor never stores a schedule.** Which show plays on which day is
  worked out by the card at runtime, every day. The editor may show the
  coming weeks, computed with the card's own function, as information only.
- **The rules for shows hold in the editor too:** nothing flashes, nothing
  plays with reduced motion, a hidden tab stops everything.

## Home Assistant's editor API (checked 1 December 2026)

Sources, all read on 1 December 2026. The developer documentation is at
`contributors.home-assistant.io`; the `developers.home-assistant.io`
addresses redirect there.

- Custom card: <https://contributors.home-assistant.io/frontend/custom-ui/card/>
- Card editor and picker: <https://contributors.home-assistant.io/frontend/custom-ui/card-editor/>
- Selectors (the list the editor page links to): <https://www.home-assistant.io/docs/blueprint/selectors/>
- Blog, 27 May 2026, "Custom card suggestions in the card picker" (2026.6)
- Blog, 31 July 2026, "Frontend component updates in 2026.8"
- Blog, 21 October 2026, "Show form fields based on other fields" (2026.11)
- Blog, 28 October 2026, "Frontend component updates in 2026.11"
- Blog, 24 November 2026, "Dashboard cards can ship as a ZIP file" (2026.12)
- Blog, 25 November 2026, "Frontend component updates in 2026.12"

What they say that matters here:

| Topic | What the documentation says |
| --- | --- |
| Custom editor element | A static `getConfigElement()` on the card class returns the editor element. Home Assistant calls `setConfig(config)` on it, sets `hass`, and sets `lovelace` when the element has that property. The documented example is synchronous and returns `document.createElement(...)`; the page does not say whether a Promise is allowed. |
| Saving | The editor fires `config-changed` (`bubbles: true`, `composed: true`) with `detail: { config }`, the **whole** new configuration. Home Assistant saves it when the user presses Save. |
| Form editor | A static `getConfigForm()` returns `{ schema, computeLabel(schema, localize), computeHelper(schema, localize), assertConfig(config) }`. Fields have `name`, `selector`, `required`, `default`, `context`, `visible` (`{ field, value }`); groups are `type: "grid"` (`column_min_width`) and `type: "expandable"` (`title`), both with `flatten`. The selectors are the ones blueprints use. If a card has both, **the element wins**. |
| Starting config | Static `getStubConfig(hass, entities, entitiesFallback)` returns the config without `type`. Skyfolk returns `{}`, or `shows: { cultures: [...] }` for the calendar of `hass.config.country` (open question 3). |
| Card picker | `window.customCards` entries take `type`, `name`, `description`, `preview` and `documentationURL` (a help link in the editor). Since 2026.6 an entry may add `getEntitySuggestion(hass, entityId)` → `null`, `{ config }` or a list with `label`s; the card is then offered in the picker's "Community" section when the user picks a matching entity. |
| Sizes | `getCardSize()` and `getGridOptions()` are unchanged; the card has both. |
| Components | Card authors may use the frontend's components, but they are internal and change: `ha-radio` went in 2026.6, `ha-md-list`, `ha-md-list-item` and `ha-formfield` in 2026.11, `ha-list`, `ha-list-item` and `ha-check-list-item` in 2026.12. None of the posts changes `ha-form` or the selectors. |
| `visible` | Documented for card forms on the editor page; the blog dates it to 2026.11 for config flows and blueprints. |
| ZIP releases | From 2026.12 the Marketplace can install a card from one ZIP. Loose `.js` files next to each other, as Skyfolk ships them, keep working. |

Consequences for this design:

1. **A custom element, not `getConfigForm()`.** A form cannot hold a
   searchable list of 18 holidays (later hundreds) with dates, tags and
   "check all". Because the element wins over the form, the card offers only
   the element, and that element embeds forms for the plain options.
2. **Plain options use `ha-form` with selector schemas,** the same schema
   language as `getConfigForm()`: Home Assistant's own entity picker, sliders
   and switches, translated labels for common names, and its look.
3. **The holiday lists use native HTML controls** (`<input type="search">`,
   `<input type="checkbox">`, `<button>`), styled with theme variables.
   Home Assistant replaced its list and checkbox-row components three times
   in 2026; a native checkbox with a real `<label>` does not break on an
   update, and it is keyboard- and screen-reader-ready as it is.
4. **`getConfigElement()` stays synchronous** and returns a small shell
   element; the shell loads the editor file. That is the documented form,
   and it leaves a place for a message when the file cannot be loaded.

## What the user sees

The editor is one column (the dialog is narrow; Home Assistant shows the
card's own preview next to or under it). Top to bottom:

```
┌──────────────────────────────────────────────────────────────┐
│ Weather                                                      │
│   Weather entity  [ weather.home                        ▾ ]  │
│   Empty: follows the first weather entity (now weather.home) │
│   [x] Colour the sky by the "feels like" temperature         │
├──────────────────────────────────────────────────────────────┤
│ Shows                                           [ on ●   ]   │
│   Romania · Serbia national · 1 added · 1 off · 23 holidays on│
│                                                              │
│   Calendars                                                  │
│   Romania    [● National (12)] [● Regional (17)] Show in list│
│   Serbia     [● National (6)]  [  Regional (0)]  Show in list│
│   Add a country [ France                                ▾ ]  │
│                                                              │
│   Holidays                                                   │
│   [ Search holidays, countries, regions…               ]     │
│   Country [All ▾]  Kind [All ▾]  State [All ▾]  Sort [Date ▾]│
│   [● Follow every national holiday of Serbia (6), also …]    │
│   [ Clear my changes ]                       23 of 61 shown  │
│   ┌────────────────────────────────────────────────────────┐ │
│   │[✓] Moș Nicolae  Romania  National           ON NOW   ▶ │ │
│   │    Sun 6 Dec 2026 · 2 days before, 2 after             │ │
│   │[ ] Paște        Romania  National  switched off by you ▶│ │
│   │[✓] Pâques       France   National                    ▶ │ │
│   │[ ] Bożić        Serbia   National  New in 0.2.6      ▶ │ │
│   │ …                                                      │ │
│   └────────────────────────────────────────────────────────┘ │
│                                                              │
│   Everyday shows                                             │
│   [● Snowman]   while it snows, on days without a holiday    │
│                                                              │
│   ▸ Coming up (the next 30 days)                             │
│   ▸ Rhythm      [● Take breaks]  Play for [1]  Rest for [3]  │
├──────────────────────────────────────────────────────────────┤
│ ▸ Sky                                                        │
│ ▸ Advanced    Sun entity · Bands: cold [  ] cool [  ] …      │
├──────────────────────────────────────────────────────────────┤
│ [ Reset all ]                                                │
│ ⓘ This device asks for reduced motion …                      │
└──────────────────────────────────────────────────────────────┘
```

From the today card the editor adds a line at the top saying which Skyfolk
card it edits (or why it cannot), see "The today card's editor".

### Weather

- **Weather entity** (`entity`): an entity picker limited to the `weather`
  domain. Empty is a valid choice and the default; the helper line names the
  entity the card follows then ("the first weather entity, now
  `weather.home`"), or says that there is none.
- **Feels like** (`feels_like`): a switch, on by default.
- **Two warnings** (`.warn`, hidden while all is well and before `hass`
  arrives; they write nothing): the weather warning says "No weather entity
  found" and that the card plays a clear sky with "No weather entity" when no
  `weather.*` exists and none is set; when a set `entity` does not exist it
  says so by name (the card shows "Weather unavailable" and a neutral sky;
  pick another or remove the option), even when another `weather.*` exists.
  The sun warning has three texts: the Sun integration is missing (the default
  `sun.sun` is absent; how to add it), the configured sun entity is not found
  (check the `sun` option), or it is unavailable or unknown (the card works
  out the time of day from the home's location meanwhile).

### Shows

- **The master switch** (`seasonal`): off greys the whole section; the sky
  stays. Off is written as `seasonal: false`; on is the default and is not
  written.
- **The summary line** under the heading is derived, never stored: the
  followed groups ("Romania", "Serbia national"), then "n added" and "n
  off" (the hand ticks and unticks), then "n holidays on". Calendars this
  version does not know are left out of it.
- **Countries** (`shows.cultures`): "Add a country" is a native dropdown of
  the calendars not followed yet (typing a name finds it); adding one
  follows both halves. Each followed country is a block with two switches,
  "National (n)" and "Regional (n)"; switching both off removes the
  country (its unticks go with it, "Choosing shows"). "Show in list" sets
  the list's Country filter to it. The section is called "Calendars"; the
  YAML key stays `cultures`.
- **Holidays** (`shows.holidays`): one list of every holiday of every
  calendar.
  - **Search** filters by name, id, country and region as the user types,
    ignoring case and accents ("sanziene" finds Sânziene, "maramures" finds
    the holidays of Maramureș); 64 characters at most; never stored.
  - **Country, Kind, State:** three native dropdowns (State: on or off).
    They only filter; nothing about them is stored.
  - **The group line:** when the filters name exactly one group (a country
    and a kind), a switch over the list follows or stops following it
    ("Follow every national holiday of Serbia (6), also those added
    later"). A kind alone, or a country alone, names no group.
  - **Four checkbox states:** a grey tick (on because a followed group
    contains it; a click unticks it by hand, and "switched off by you"
    appears); an empty box with "switched off by you" (a click gives it
    back to its group); a coloured tick (on by hand, outside the followed
    groups; a click turns it off); an empty box (off; a click ticks it by
    hand).
  - **"Clear my changes"** asks inline ("Clear 2 changes made by hand?",
    Clear or Keep) and then drops every hand tick and untick.
  - **A row** has the checkbox, the show's name, its country, the kind as
    plain text ("National", "Regional · Muntenia, Dobrogea"), "switched off
    by you", "New in <release>" while that release is installed, "ON NOW"
    when the core's resolver plays it today for this card, and ▶ (preview).
    The second line gives the next main day and the lead-up and afterglow
    days: "Sun 6 Dec 2026 · 2 days before, 2 after"; a part limited to some
    phases adds it in words.
  - **Sort:** by next date (default) or by name.
  - **Taking turns:** a row whose next main day falls on another ticked
    show's main day says so.
  - No "Check all", no region chips (decided 5 December 2026).
- **Everyday shows** (`shows.everyday`): a second, short list of the shows
  without a date (the snowman; later rain and fireflies). No dates; the
  second line says when the show plays, in words made from its weather
  condition: "while it snows, on days without a holiday".
- **Coming up** (collapsed): the next 30 days with the shows ticked now,
  computed with the card's own resolver: "4–5 Dec Moș Nicolae, lead-up ·
  6 Dec Moș Nicolae · 7–8 Dec Moș Nicolae, afterglow · 18–19 Dec Ignat,
  lead-up …", with "takes turns with …" where two share a day and a note
  where a ticked holiday is hidden behind another on some days. Read-only,
  never stored, recomputed on every change. It uses the same function the
  planned "what's on today" card (#29) needs, which belongs in the core once
  (see "Core changes").
- **Rhythm** (collapsed): see "Show rhythm" below.

### Sky (collapsed)

Three sliders in whole percents, step 1: `intensity` (30–150),
`band_strength` (50–160), `phase_strength` (30–150), each with a one-line
helper from the README and `%` as its unit; 100 is the default and is not
written. Home Assistant's slider comes with a number box: a value that is
not a whole number in the range (a decimal typed there, say) changes
nothing. Each of the three is at version 2 (decided 5 December 2026: they
were decimals, 0.3–1.5, 0.5–1.6 and 0.3–1.5, before 0.2.8), so a value the
editor writes always comes with its entry, e.g. `intensity: 80` and
`versions: { intensity: 2 }`, and a decimal stored before is "reset by an
update".

### Advanced (collapsed)

- **Sun entity** (`sun`): an entity picker limited to the `sun` domain;
  `sun.sun` is the default and is not written.
- **Bands:** five whole-number fields, cold, cool, mild, warm and hot
  (`bands`), each empty until set; a value is written only when it differs
  from the default (`BANDS_DEFAULT`), within `BAND_RANGE`. Bounds out of
  order (one not above the one before it) get a short note under the
  fields; nothing is refused, the card copes (that band is never used).
- A line listing the options that are present in the YAML but have no
  control ("Also set in YAML: `preview`"), so nobody wonders where they
  went. They are kept untouched.

### Reset, updates and what this version does not know

- **"Reset all"** asks inline ("Every setting of the card goes back to its
  default. Nothing is stored until you press Save.") and then leaves
  `type` alone, with Home Assistant's own layout keys (`grid_options`,
  `layout_options`, `view_layout`, `visibility`).
- **Reset by an update:** a setting whose stored version is not the
  installed one is named ("Reset by an update: Take breaks. The value
  stored before has no effect now; it is dropped when you change any
  setting and save.") and dropped from the editor's text at once; the
  dialog gets that text with the first change (opening hands it nothing,
  so Cancel asks nothing), and Save drops it.
- **Not in this version:** a calendar, holiday or everyday show the build
  does not know is listed ("country atlantis", "holiday zz-future") with a
  Remove button; the card ignores it, and the editor keeps it until it is
  removed.

### Reduced motion and hidden tabs

Not a setting. A note at the bottom, shown only when it applies to the
device the editor is open on: this device asks for reduced motion, so shows
and previews do not play here; the sky stays; other devices are not
affected. The README's line about hidden tabs needs no note in the editor.

## The stored YAML

The shape and its rules are decided (`docs/DECISIONS.md`, "Choosing shows"
and "Options and developer switches"); the core holds them, and the editor
calls the core:

```yaml
type: custom:skyfolk-card
shows:
  cultures: [romania, serbia/national]          # groups followed: <calendar>, <calendar>/national, <calendar>/regional
  holidays: { paste: false, paques-fr: true }   # single holidays, off or on by hand
  everyday: { snowman: false }                  # only the changes to the defaults
breaks: true
versions: { breaks: 2 }                         # only for a setting above version 1
```

### How the card reads it

One function in the core (`seasonOn(show, config)`), used by the scheduler,
the loader, the editor and the "what's on today" card alike, so they cannot
drift apart:

1. **A holiday** is on when `shows.holidays` names it → that value; else
   when the old `seasons:` names it → anything but `false` is on; else when
   a followed group contains it; else it is off.
2. **The followed groups** are `shows.cultures` when the key is a list (an
   empty list means none), else `[romania]`, the whole of Romania. An entry
   `<calendar>` contains every national and regional holiday of that
   calendar, `<calendar>/national` only its national ones,
   `<calendar>/regional` only its regional ones (`holidayKind`: from
   `region`, "nationwide" is national). Any other entry contains nothing.
3. **An everyday show** is on when `shows.everyday` names it → that value;
   else when `seasons:` names it → that value; else its own default
   (`defaultOn`): everyday shows are always followed.
4. `seasonal: false` switches every show off, as before.

Before that, a stored value counts only when its recorded version
(`versions`, 1 when absent) equals the installed version of its setting
(`settingsGate`, `cardSettings`; `SETTINGS` in `core/75-settings.js`, all 1
but `intensity`, `band_strength` and `phase_strength`, at 2 since 0.2.8). The card plays by the gated configuration (`card._config`); the
editor must gate what Home Assistant hands it before it asks `seasonOn`.

An id the build does not know (a typo, a show from a newer release) is
ignored by the card and kept by the editor.

### How the editor writes it

The editor keeps the configuration it was given and applies each change to
it. On every change it fires `config-changed` with the whole configuration
in its **canonical form**:

- A key whose value equals its default is removed: `sun: sun.sun`,
  `intensity: 100`, `feels_like: true`, `band_strength: 100`,
  `phase_strength: 100`, `seasonal: true`, `breaks: false`,
  `play_minutes: 1`, `break_minutes: 3`. The defaults come from the one
  table `setConfig` uses (`CONFIG_DEFAULTS`).
- `entity` is removed when the picker is cleared.
- **The shows part** comes from the core (`showsCanonical(cfg)` →
  `{ shows, seasons }`, or `withShows(cfg)`): `cultures` one entry per
  calendar (both halves as `<calendar>`), calendars in the core's order,
  left out when it is `[romania]`, `[]` written; `holidays` holds `false`
  only for a holiday a followed group contains and `true` only for one no
  followed group contains; `everyday` only what differs from the default;
  entries sorted; empty maps removed; ids, entries and keys this version
  does not know are kept where they were.
- **A value stored under another version of its setting** is dropped
  (`settingsGate(cfg)` → `{ config, reset }`: `reset` names the settings an
  update reset, for the "reset by an update" line), and `versions` is
  written by `versionsFor(cfg)`: only settings above version 1, or no key.
  A value the editor sets is chosen under the installed version (its
  entry is set before the configuration is gated), so `intensity: 80`
  is written with `versions: { intensity: 2 }`. The sky's three strengths
  are written as the card reads them: whole percents, limited to their
  ranges.
  An entry for a setting this build does not know (a newer release's, after
  a downgrade) is kept as long as its key is still there (`shows.<part>`: a
  key of `shows`).
- **Stored numbers are written as the card reads them** (`wholeIn`,
  `bandsOf`): `play_minutes: "5"` becomes `5`, `150` becomes `99`, a value
  that is not a number goes (its default applies); a band is a whole
  degree within `BAND_RANGE` and goes when it equals its default or is not
  a number. Keys of `bands` that are not bands are kept as they are.
- **The old `seasons:` is moved** into `shows.holidays` and
  `shows.everyday` the first time the editor writes, dropping entries that
  change nothing; where both name a show, `shows` wins. Opening the editor
  and closing it without a change writes nothing.
- **Order is fixed:** keys the configuration already had keep their place;
  new keys are added in the order of the README's table. Inside `holidays`
  and `everyday` the ids are sorted. The same choices always give the same
  text.
- **Everything the editor has no control for is kept as it is:**
  `preview`, `seasonal_preview`, Home Assistant's own keys (`grid_options`,
  `layout_options`, `visibility`, `view_layout`), unknown keys, unknown
  show ids and calendars. The old `seasonal_run` and `seasonal_pause` are
  not read by the card any more and are dropped on the first write; an
  empty `bands` map is dropped.
- Slider values are written as the slider gives them, when they are in the
  slider's range (`fit`): the editor does not round them to the step, and
  the card limits what it reads. **Number fields** are the
  editor's own (`<input inputmode="numeric">`): digits only (a minus sign
  for the bands, the hyphen or the true minus sign U+2212), anything else
  dropped as it is typed or pasted, two
  digits at most; an empty field or a value out of range writes nothing,
  and the field shows the stored value again on leaving; a value is
  written as a number. The minutes take 1 to 99, the bands `BAND_RANGE`.

**The changes, in the core** (each returns the new configuration with its
shows part in canonical form; other keys as they were):

- `showsFollow(cfg, calendar, half, on)`: follow a group or stop following
  it (`half`: `"national"`, `"regional"`, or `null` for the whole country).
  Hand-made changes stay while they still differ from what the new groups
  say: an untick in a country no longer followed is dropped (following it
  again starts clean), and a hand tick is absorbed when its group is
  switched on (it goes off with the group).
- `showsSet(cfg, { id: true | false })`: tick or untick single shows (an
  everyday show by its switch); a switch back to what the groups say
  leaves no entry.
- `showsClear(cfg)`: "Clear my changes": every holiday as its groups say;
  everyday switches and unknown ids stay.
- `followedGroups(cfg)` → `{ romania: { national, regional } }`,
  `holidayKind(show)` → `"national"`, `"regional"` or `null`,
  `groupHas(groups, show)`, `newIn(show)` → the release for a "New in"
  tag or `null`.

**A value the editor cannot read** (`shows` that is not a map, a culture
that is not text, a switch that is neither `true` nor `false`) is left
alone, and that part of the editor shows one line: "This part was written
by hand in a form the editor does not know; edit it in YAML." The card's
`setConfig` refuses such a value with a clear error, as it does for
`entity`.

### The summary

Derived by one pure function (`summary(cfg)`): the followed groups, "n
added", "n off", "n holidays on" ("Romania · Serbia national · 1 added · 1
off · 23 holidays on"); with no group, "No country chosen" (and a hint
under it to add one); with Shows off, "0 holidays on".

### Show rhythm (#10)

Decided (5 December 2026, `docs/DECISIONS.md`, "Schedule"): the shows play
without a pause by default; a switch turns breaks on, and then two
whole-minute fields apply.

```yaml
breaks: true        # default false: shows play without a pause
play_minutes: 1     # with breaks: minutes of show, a whole number 1–99 (default 1)
break_minutes: 3    # with breaks: minutes of rest, a whole number 1–99 (default 3)
```

- **In the editor:** a switch "Take breaks" and, only while it is on, two
  whole-number fields "Play for (minutes)" and "Rest for (minutes)" (the
  editor's own controls, not `ha-form`, so nothing depends on `visible`,
  which is new in 2026.11).
- **Old keys:** `seasonal_run` and `seasonal_pause` are no longer read; a
  card that set them plays without pauses, which the release notes say.

## Controls and elements

| Part | Element | Notes |
| --- | --- | --- |
| Shell | `skyfolk-card-editor` (in the core) | What `getConfigElement()` returns. Holds `hass`, `lovelace` and the configuration until the editor file is here, then hands them over. |
| Today card's shell | `skyfolk-today-card-editor` (in the core) | The same shell, marked as the today card's: the editor edits the Skyfolk card's options and saves them there. |
| Countries, number fields, Reset all | plain markup in the editor | Native controls. |
| Editor | mounted into the shell's shadow root by the editor file | Sections, state, `config-changed`. |
| Plain options | `ha-form`, one per section | `hass`, `data`, `schema`, `computeLabel`, `computeHelper`; listens for `value-changed` (`detail.value` is the form's data). |
| Holidays, everyday shows | `sf-show-list` (in the editor file) | Native controls. One element, two uses (`dated` or not). |
| Coming up | plain markup | A list. |
| Collapsed parts | `<details>` / `<summary>` | Native; opens with the keyboard. |

### The `ha-form` schemas

```js
// Weather
[
  { name: "entity", selector: { entity: { domain: "weather" } } },
  { name: "feels_like", selector: { boolean: {} } },
]
// Shows: the master switch
[{ name: "seasonal", selector: { boolean: {} } }]
// Sky
[
  { name: "intensity", selector: { number: { min: 30, max: 150, step: 1, mode: "slider", unit_of_measurement: "%" } } },
  { name: "band_strength", selector: { number: { min: 50, max: 160, step: 1, mode: "slider", unit_of_measurement: "%" } } },
  { name: "phase_strength", selector: { number: { min: 30, max: 150, step: 1, mode: "slider", unit_of_measurement: "%" } } },
]
// Advanced
[{ name: "sun", selector: { entity: { domain: "sun" } } }]
```

- The form's `data` is the **effective** value (defaults filled in), so a
  slider shows 1 when the YAML says nothing; the canonical form removes the
  default again on the way out.
- `computeLabel` and `computeHelper` take the editor's own English text by
  field name (see "Language").
- `expandable` groups are not used: the collapsed parts hold a list next to
  a form, so the editor draws them itself.

### When `ha-form` is not there

`ha-form` is an internal component that Home Assistant loads on demand, and
a custom editor cannot count on it being defined. The editor:

1. uses `ha-form` when it is defined;
2. otherwise waits up to 2 seconds for it (`customElements.whenDefined`);
3. otherwise draws the same schema with **its own small form** (`sf-form`,
   in the editor file): a `<select>` of the matching entities from
   `hass.states` for an entity field, a checkbox for a boolean, a range or
   number input for a number, checkboxes for a multi-select. It takes the
   same `data` and `schema` and fires the same `value-changed`.

So the editor works on any Home Assistant, with or without `ha-form`, and
the fallback is shipped code that the browser tests run, not a test-only
stand-in. No undocumented trick is used to force Home Assistant to load its
components.

### The list element

`sf-show-list` takes `rows` (id, name, state, country tags, kind text,
second line, `on`, `now`, `fresh`), fires `sf-toggle` (`{ id, on }`),
`sf-follow` (the group line), `sf-filter` (the filters, kept in the editor's
memory only), `sf-clear`, `sf-preview` (`{ id, part }`) and `sf-copy`; its
`showCountry(c)` sets the Country filter. Details that matter:

- Every checkbox sits in a `<label>` with the show's name; the second line
  is its description (`aria-describedby`). The list is a `<ul>`; the count
  of matches is announced politely (`aria-live`) after a search.
- The search is a filter over data already in memory, on `input`, with no
  delay needed for hundreds of rows; with more than about 300 rows only the
  visible ones are drawn.
- Colours, fonts and radii come from theme variables
  (`--primary-text-color`, `--secondary-text-color`, `--divider-color`,
  `--primary-color`, `--ha-font-size-m` …) with plain fallbacks. No colour
  is written as a number.
- Nothing animates except the browser's own focus and hover; nothing is
  affected by reduced motion.

### Where the rows come from

Everything is in the core already or becomes a calendar fact
(`SHOW_FACTS`, written by the build from each show's own file):

| Shown | Source |
| --- | --- |
| name, id | `name`, `id` |
| next main day | the date rule (`date`) through the core's calendar; from the card's effective date when a Skyfolk card is on the page, else the clock's date |
| days before, days after, phases | `parts` |
| "while it snows …" | `weather`, turned into words by a small table in the editor (family, band, phase) |
| kind as text, region's name | `region` (`"nationwide"` is national; a region's name is regional) through `holidayKind` |
| country tag, the groups | the cultures (see "Core changes") |
| "New in" | `since` |
| "ON NOW", taking turns, Coming up | the core's resolver (`resolveDate` today; its list of the shows that take turns once that is built) |

Dates are written with `Intl.DateTimeFormat` in the language of
`hass.locale`, so the weekday and month follow the viewer's language even
though the editor's own text is English.

## Preview

**What happens:** every row has a preview button (▶). It opens a small
menu: "Lead-up", "The day", "Afterglow" (only the parts the show has; an
everyday show has no menu). Choosing one shows a line in the editor: "Moș
Nicolae, the day, plays on the dashboard when you close this dialog", with
"Cancel". When the dialog closes (saved or not), the show plays **one
window** on the real dashboard, then the normal schedule carries on.

**Why not inside the dialog:** a show plays on the dashboard's own cards,
and card-tied things hide while a Home Assistant dialog is open
(`docs/DECISIONS.md`, "Rules for every show"). A stage inside the editor
would need a second, miniature dashboard and a show engine that can play
on it; that is a large change to the core for a small gain. Home
Assistant's own preview of the card (next to the editor) keeps showing the
weather strip.

**How:** the existing developer path, without touching the page address.
The editor hands the core a pick in the grammar `seasonal_preview` and
`sf_preview` already use (`mos-nicolae:day`); the core keeps it in memory
only and, when the dialogs have closed, plays it exactly as
`playSeasonal(id)` does: whatever the date and the switches, so a holiday
can be previewed before it is ticked or saved. It is forgotten after it
played, after two minutes, or on Cancel. Changing the page address from
inside a dialog was rejected: Home Assistant closes dialogs on history
changes.

**Also offered:** "Copy preview link" in the same menu copies the
dashboard's address with `#sf_preview=<id>:<part>` for trying a show on a
tablet or phone. The link is the developer switch described in
`dev/DEVELOPER.md`; it changes nothing and stores nothing.

**Not played:**

- with reduced motion on this device: the buttons are disabled and the note
  at the bottom says why. The editor never forces motion (`force` stays a
  developer switch of the address);
- while "Shows" is off: disabled, with "Shows are switched off";
- in a hidden tab: as always.

The preview does not choose a weather: the show plays in the real weather,
which is the point of the card. Forcing weather stays a developer option.

## The today card's editor

`custom:skyfolk-today-card` has no options of its own worth a form, and the
Skyfolk card draws behind the view, so its box is easy to miss in edit
mode. So the today card's `getConfigElement()` returns the whole editor
(the shell `skyfolk-today-card-editor`), editing the Skyfolk card's options;
the today card stores nothing of its own.

**What Home Assistant does** (frontend 20261028 and 20261125, that is
2026.11 and 2026.12, read on 5 December 2026):

- `hui-dialog-edit-card.ts`: the edit dialog keeps the edited card's config
  and enables Save only when it differs from the config it opened with
  (`isDirtyState`, a deep compare); Save calls `saveCardConfig` and then
  closes. It hands the editor `lovelace` (the dashboard's configuration as
  it was when the dialog opened).
- `hui-element-editor.ts`: sets `hass`, then `lovelace` (when the editor
  has that property), then `setConfig`; a `config-changed` replaces the
  dialog's config.
- `hui-view.ts` `saveCardConfig`: puts the new config at the card's path in
  the dashboard's configuration as it is at that moment, then calls
  `lovelace.saveConfig`.
- `ha-panel-lovelace.ts` `saveConfig`: updates the page at once, then saves
  over the WebSocket, and puts the old configuration back if that fails;
  strategy and generated dashboards cannot be edited; a dashboard in YAML
  mode cannot be saved.

So the dialog can save only the card it edits. **How the options reach the
Skyfolk card** (`src/core/77-dashboard.js`):

1. The editor finds the Skyfolk card: the dashboard of the page (the
   outermost element above a Skyfolk card or today card with a `lovelace`
   that has `saveConfig`, and the `hui-view`'s index), else the `lovelace`
   the dialog hands over; on the view shown, the card drawing the sky, else
   the first one; else the first on another view (`dashTarget`; `viewCards`
   walks every map and list under a view that holds entries with a `type`,
   so sections, stacks, conditional cards and other cards' tabs and pop-ups
   are searched, at most 32 levels and 5,000 nodes per view, never into a
   Skyfolk or today card).
2. Each change (never the opening alone) hands the dialog the today
   card's config with a transient key: `save_to_skyfolk_card: { id, path, config }`. The key makes the
   dialog's config differ, so Save is enabled and writes it, with Home
   Assistant's own save. The id is a random token kept in memory
   (`DASH.ids`), never stored in the browser.
3. When the dialog has closed, the page that made the token moves
   `config` into the Skyfolk card's entry at `path` (keeping its `type`, so
   `custom:weather-background` stays), removes the key, and saves the
   dashboard once more (`dashMove`), on the configuration the page holds
   after the first save (looked up again for each key). It waits while
   `dashBusy`: Home Assistant's card dialog is open (`DIALOG.edit`, from
   `show-dialog` with `dialogTag: "hui-dialog-edit-card"` to that dialog's
   `dialog-closed`, which also covers a Save from the code editor, where
   our shell is not connected), a today editor is open, or the dashboard's
   config changed less than `DASH.STABLE` (1 s) ago. The shell's
   disconnect starts `dashMoveAll`; the today card also tries when it is
   handed a config with a key (after `DASH.WAIT`, then every half second),
   so the two saves never cross. A today card on the dashboard whose key
   the dashboard does not hold once all is quiet fails with "missing"
   instead of waiting for ever.
4. Cancel: nothing was saved; the token is forgotten with the page.
5. Undo: Home Assistant records one undo step per save, so a Save is two
   steps; after one undo the today card holds the key again, this page
   no longer holds its token, and the card says settings are waiting
   ("from a Save that did not finish or was undone halfway").

**The cases** (the line at the top of the editor):

| Case | Editor | Save |
| --- | --- | --- |
| one Skyfolk card on this view | "These are the settings of the Skyfolk card on this view …" | moves |
| several on this view | names how many; edits the one drawing, else the first | moves into that one |
| none on this view, one on another | names the view | moves there |
| none on the dashboard | says how to add one; no settings shown | nothing handed to the dialog; nothing created |
| strategy, or generated by Home Assistant | says why (take control first); no settings shown; the today card says it too | nothing |
| YAML mode | Home Assistant opens no card editor on a YAML dashboard, so the today card's line and dialog say how to set the Skyfolk card's YAML (`shows:` with `cultures: [...]`); kept as a safety net: the controls work and the YAML of the Skyfolk card follows them, to paste | nothing handed to the dialog |
| the second save fails | the today card says why, and that nothing is lost | the key stays in the today card; opening the editor again shows those settings with a note, and the first change hands them to the dialog, so the next Save moves them |
| a key from another device | the today card says settings are waiting | that page never writes; the editor there shows them and Save moves them |

## Loading the editor file

The editor is found the way show files and the self-test are: **next to the
card, same folder, same query string**, from the core's own module address
(`import.meta.url`), hash dropped. The install's cache tag is carried over,
so the core and the editor are always fetched fresh together, from
`/local/…`, a Marketplace folder or the test server alike. YAML-mode
dashboards need no extra resource entry.

1. The core defines a small shell element (`NAMES.editorTag`:
   `skyfolk-card-editor`; the dev build: `skyfolk-card-dev-editor`) and
   `static getConfigElement() { return document.createElement(NAMES.editorTag); }`.
   The alias `custom:weather-background` inherits it.
2. The shell keeps what Home Assistant gives it (`setConfig(config)`,
   `hass`, `lovelace`). When it is first connected it imports
   `skyfolk-editor.js` (`NAMES.editorFile`; the dev build:
   `skyfolk-dev-editor.js`) with `import()`, once per page.
3. The editor file is a module with the show files' contract:
   `export const version`, and a default function of one argument, the
   core's toolkit (the calendar, the facts, the cultures, the function that
   says which shows are on, the defaults table, the names, the preview
   hook). It returns `{ mount(shell), pure }`; `pure` holds the functions
   the unit tests call.
4. **Same version or nothing:** the shell refuses an editor file whose
   version is not the core's, as the loader does for show files, and says
   "The editor is from another version: reload the page."
5. **Failure is plain and harmless:** when the file cannot be fetched or
   throws, the shell shows "The editor could not be loaded
   (`skyfolk-editor.js` should sit next to the card). The card itself is
   not affected; use the code editor." Home Assistant's "Show code editor"
   button is always there. Opening the editor again tries again, with a
   slightly different address (a browser keeps a failed import), as the
   show loader does.
6. While the file loads (a moment, once) the shell shows nothing but keeps
   its height; no spinner.

**Not a new kind of request.** It is a static file from the card's own
folder, like a show's file, and it goes to the web server that serves the
card, not to Home Assistant's API. It differs from a show file in when it
is asked for: only when somebody opens the card's editor, never while a
dashboard is merely shown, and whether or not the device asks for reduced
motion (the editor is not a show). `docs/DECISIONS.md` names it next to the
show files and the self-test.

## Build changes

- **Source:** `src/editor/*.js`, concatenated in sorted order like the core
  (`10-text.js` the English text, `20-config.js` the pure functions,
  `30-form.js` the fallback form, `40-list.js` the list element,
  `50-editor.js` the editor and `mount`).
- **Output:** `dist/skyfolk-editor.js`; the dev build
  `dist-dev/skyfolk-dev-editor.js`; the test builds get theirs in
  `tests/.build/…`. `buildFiles()` returns it after the core and before the
  show files, so `--check`, the stale-file tests and the release workflow's
  "dist/*.js is exactly the build's files" step cover it without a change
  of their own. `--single` (the preview page) leaves it out.
- **The wrapper** is the show files': a header line saying what built it,
  `export const version`, and a default function whose first line unpacks
  the core names the editor uses from the toolkit. The build writes that
  list as a second generated line in the core (`editorKit`, next to `kit`).
- **Names:** `NAMES.editorTag`, `NAMES.editorFile` for both channels, so
  the release and the dev build never share an element or a file.
- **Size:** the core's budget does not move (200 KB, 65 KB gzipped). A
  warning for an editor file above 500 KB (60 KB, then 100 KB, until December 2026).
- **Install:** nothing new. The Marketplace takes every `.js` file of
  `dist/`; a manual install already copies every file of the release.
- **README:** "All options" says how to configure without YAML, and the
  options table has `shows` (done).

## Core changes

Small, and each with a reason to be in the core:

| Change | Why in the core |
| --- | --- |
| `seasonOn(show, config)`: is a show on (`shows`, the old `seasons`, the followed groups, defaults) | The card needs it at runtime; the editor uses the same one. (Built as `seasonOn`; there is no `showsOn` in the core.) |
| The groups and the writing of `shows` (`holidayKind`, `followedGroups`, `showsCanonical`, `withShows`, `showsFollow`, `showsSet`, `showsClear`) | The rules of "Choosing shows" live in one place; the editor's canonical form cannot drift from what the card reads. |
| The settings' versions (`SETTINGS`, `settingsGate`, `versionsFor`, `cardSettings`) and the whole-number check (`wholeIn`) | The card must ignore a value stored under another version and check numbers again; the editor drops the same values and writes the same map. |
| `since` and `newIn(show)` | A build fact of every show; "New in" needs nothing stored. |
| The cultures: id, name, member holidays | The card must know a culture's holidays to play them. **Proposal:** each show states its cultures in its own file (`cultures: ["romania"]`, a calendar fact like `region`), and the core keeps only the names (`{ romania: "Romania" }`). |
| `region` in the calendar facts | Already planned (`docs/BACKLOG.md`). |
| One defaults table (`CONFIG_DEFAULTS`) used by `setConfig` | The editor removes defaults from the same table. |
| `setConfig` checks the shape of `shows`; the shows part of the config joins the key that re-arms the scheduler | A wrong type gets an error instead of silence; a change of shows takes effect at once. |
| The shell element and `getConfigElement()` | Home Assistant asks the card class. |
| A one-shot preview pick, played when the dialogs have closed | The scheduler and the dialog watcher are in the core. |
| `agenda(fromDay, days, shows)`: what plays on each day, with turns | "Coming up" and the "what's on today" card (#29) both need it; it is the resolver in a loop. Built (`CALENDAR.agenda`): one entry per day, `{ day, shows: [{ id, part }], turns, hidden: [{ id, part }] }`. |
| `documentationURL` in the card-picker entry | A help link in the editor, to the README. |

## Tests

### Unit (`tests/unit/editor.test.mjs`, plain Node)

The editor file is loaded through the shell's own loader with the importer
replaced, as the show files are; the tests call its `pure` functions with
the real core.

- **Round trip.** For a table of configurations (empty; every option at a
  non-default value; `shows` in every combination of none, one and two
  cultures with changes on and off; the old `seasons:`; both together;
  unknown keys and ids; Home Assistant's own keys): reading it into the
  editor's state and writing it out gives the canonical form, and
  - the canonical form of a canonical form is itself;
  - the card behaves the same with both: the same shows on (`showsOn`) and
    the same effective options (`setConfig`);
  - it is minimal: removing any key or entry of it changes what the card
    does;
  - it is stable: the same choices give the same text, key for key, in the
    same order (compared as JSON text, not as objects).
- **Changes.** Tick off and on again returns the starting text. Ticking a
  holiday outside the calendars writes `true`; unticking one inside writes
  `false`. The four checkbox states and their clicks; the filters and the
  group line; "Clear my changes" and "Reset all". Changing calendars keeps
  and drops the right hand-made changes. Clearing the entity removes the
  key. The old `seasons:` moves on the first change and is untouched
  without one.
- **The summary,** the country blocks and "Add a country"; the number
  fields (digits, ranges, empty writes nothing); the settings an update
  reset; what this version does not know.
- **The today card's editor:** `dashTarget` for every case (none, several,
  another view, sections, stacks, strategy), `pendingMove`, `dashReadOnly`,
  the transient key and the YAML text (`tests/unit/config.test.mjs`,
  `tests/unit/today.test.mjs`).
- **Rows.** The next main day of every show for several dates (before, on
  and after the day; across New Year; both Easters); days before and after
  from the facts; the words for an everyday show's condition.
- **What the editor cannot read** is left byte for byte.
- **The card.** `getConfigElement()` returns the shell without importing
  anything; the shell imports once, from the right address (folder and
  query string kept, hash dropped, the dev build's name); another version
  is refused; a failed import shows the message and is tried again on the
  next opening; `showsOn` for every case of "How the card reads it";
  `setConfig` refuses a malformed `shows`.
- **The build.** The editor file is what `src/editor/` builds; it states the
  core's version; the core's text contains none of the editor's text and
  stays within its budget; `--single` has no editor.
- **Scans.** No storage, no `fetch`, no `callWS` / `callApi` / `callService`
  and no hard-coded colour in `src/editor/`; no clock hour (the existing
  scan covers `src/`).

### Browser (`tests/browser/editor.test.mjs`)

On a mock editor page (`tests/browser/mock/editor.html`): a `hass` object
(states with two weather entities and `sun.sun`, a locale, a country) and
the element made the way Home Assistant makes it: the card class's
`getConfigElement()`, then `hass`, then `setConfig(config)`, then into the
page. Two runs:

- **with a stand-in `ha-form`** defined by the test page: it records
  `schema` and `data` and lets the test fire `value-changed`. Checked: the
  schemas above, the effective data, and that a change arrives as one
  `config-changed` that bubbles, crosses shadow roots and carries the whole
  canonical configuration;
- **without `ha-form`:** the shipped fallback form draws and works.

In both: the search (with accents and regions), the Country, Kind and State
dropdowns, the group line, the four checkbox states, "Clear my changes",
the countries, the summary; the whole-number fields; every checkbox has a name and works from
the keyboard; the editor file is requested exactly once, only after the
shell was connected, and from the card's folder; no other request, no
storage; with reduced motion emulated the note shows and the preview
buttons are off; a preview pick plays one window on the mock dashboard
after the mock's dialog-closed event and never while it is open; removing
the editor leaves no element, style or listener on the page; the dev
build's editor uses its own names. The conformance suites already assert
that a dashboard requests nothing but show files, so they fail if a viewer
ever fetches the editor.

With `today=1` the mock page is a dashboard (`ha-panel-lovelace` with a
Lovelace object whose saves are recorded, a `hui-view` with the today card
and the Skyfolk cards) and the dialog's Save and Cancel: Save moves the
settings in a second save; Cancel saves nothing; several cards; another
view inside a section; YAML mode; no Skyfolk card, a strategy, a generated
dashboard; a failed second save, and the next Save moving what was kept.

### On a real Home Assistant (by hand, on the test channel)

The live self-test cannot open a dialog. A short checklist goes into
`tests/README.md`: the card in the picker; the editor opens from the
Marketplace install and from a manual one; the entity picker lists only
weather entities; whether `ha-form` or the fallback drew (the editor writes
one console line saying which); Save writes the YAML shown in the code
editor; a preview plays after closing; the code editor and the visual one
agree after switching back and forth.

## Language

The card has no translations (its condition labels are English), so the
editor is **English only** for now. Prepared so that translating later is a
table, not a rewrite:

- every string of the editor is in one table (`src/editor/10-text.js`),
  looked up by key with placeholders; no text in markup;
- labels of the form fields go through `computeLabel(schema, data)` (that
  is what `ha-form` passes; `localize` comes only with `getConfigForm()`),
  so translating later reads `hass.localize` there;
- dates follow `hass.locale` already;
- show names come from each show's facts and stay in their own language
  ("Moș Nicolae", "Sânziene"), as in the README.

## Build order

1. Core: `showsOn`, the cultures, `CONFIG_DEFAULTS`, the `shows` check in
   `setConfig`; README and tests. Useful by itself: `shows:` works in YAML.
2. Build: `src/editor/`, the editor file in all three builds, the shell and
   `getConfigElement()`, the loader tests.
3. The editor: the pure functions with their unit tests first, then the
   forms, then the list.
4. Preview from the editor.
5. "Coming up", after the taking-turns resolver.
6. Rhythm, with #10.
7. The decided editor (0.2.8): countries, the one list with its filters,
   the four states, the number fields, Reset all; the today card's editor
   saving into the Skyfolk card.

All seven are built.

## Open questions

Each with a recommendation. Only 2 and 4 must be answered before step 1 of
the build order.

1. **Is `ha-form` defined when a custom editor opens, on 2026.11 and
   2026.12?** The documentation does not say, and it could not be tried
   here. *Recommendation:* ship the fallback form as designed, so the answer
   only decides which of the two most users see; check on the test channel
   during step 3.
2. **What does a card without `shows.cultures` play once there is a second
   calendar?** *Recommendation:* the first calendar, for good: "no
   `cultures` key" means `[romania]`, so no existing dashboard changes, and
   a unit test keeps the holidays that are on by default equal to that
   calendar. New cards get their calendar from question 3.
3. **Which calendar does a new card start with?** *Recommendation:* while
   Romania is the only one, the stub stays `{}`. When a second ships,
   `getStubConfig(hass)` picks the calendar that matches
   `hass.config.country` and writes it (`shows: { cultures: [...] }`); with
   no match it writes `cultures: []` (the everyday shows still play), and
   the editor's label line invites the user to pick. *Built (December
   2026):* as recommended, except that a home in Romania and a home with no
   country set get `{}` (no `cultures` means Romania); the label line reads
   "custom · 0 of N holidays" for `cultures: []` (`docs/DECISIONS.md`,
   "Visual editor").
4. **Where does a show's culture come from?** *Recommendation:* from the
   show's own file (`cultures: [...]`), collected by the build like every
   calendar fact, so a show stays exactly three files and a holiday shared
   by several cultures exists once. The alternative is one hand-written
   list per culture in the core.
5. **Should "check all" mean "every holiday, also future ones"?**
   *Decided (5 December 2026):* there is no "Check all"; the group switches
   (a country, its national or its regional half) follow a group for good
   (`docs/DECISIONS.md`, "Choosing shows").
6. **Changing calendars: keep the hand-made changes or start clean?**
   *Recommendation:* keep them, with a way back one click away. Starting
   clean is simpler to explain but throws work away silently. *Decided (5
   December 2026):* kept, with "Clear my changes".
7. **The old `seasons:` key: move it into `shows` on the first write, or
   leave it?** *Recommendation:* move it; two places that switch the same
   show are harder to read than one. It keeps working for dashboards nobody
   edits.
8. **Rhythm (#10): the names `breaks`, `play_minutes`, `break_minutes` and
   the defaults 1 and 3.** *Decided (5 December 2026):* as proposed, with
   breaks off by default and whole minutes from 1 to 99.
9. **Preview after closing the dialog, or a stage inside the editor?**
   *Recommendation:* after closing, as designed; revisit a stage only if
   the show engine ever learns to play in a box for another reason.
10. **A one-line description per show in the list?** The season files'
    first-line summaries are written for developers and are too long.
    *Recommendation:* later, as a short `about` text in each show's file
    that the build puts into the editor file only, never the core.
    *Built (0.2.8):* `about` was a calendar fact in the core (the "what's on
    today" card showed it); the editor's list does not show it. Since every
    show has its about file (`src/about/<id>.json`, docs/DECISIONS.md, "About
    files"), its summary takes that place and `about` is gone from the core.
11. **`bands` in the editor?** Five temperature limits are a rare need.
    *Recommendation:* YAML only for now; the Advanced part lists it when
    set. *Agreed (5 December 2026):* the five bands move into Advanced as
    whole-number fields; the card reads them as whole degrees from −60 to
    60 (`docs/DECISIONS.md`, "Numbers are whole").
12. **Offer the card in the picker's suggestions for weather entities**
    (`getEntitySuggestion`, 2026.6)? *Recommendation:* yes, one suggestion
    for a `weather.*` entity (`{ type: "custom:skyfolk-card", entity }`); it
    is a few lines in the core and reads nothing new. It changes the
    decided card-picker entry (`docs/DECISIONS.md`, "Names, files and
    release"), so it needs a yes. *Decided (5 December 2026):* no; there is
    no weather pre-fill in the card picker.
13. **The "what's on today" card (#29) in the editor?** *Recommendation:*
    nothing now beyond sharing `agenda()`; that card gets its own design,
    and "Coming up" shows whether the function is right. *Built (0.2.8):*
    the today card's editor is this editor ("The today card's editor").
14. **The user-facing word: "Calendars" or "Cultures"?** *Built:* the
    section is "Calendars", and one is added with "Add a country", since
    each calendar today is a country's. *Recommendation:* "Calendars" in the editor (a region is not a culture, and
    `docs/DECISIONS.md` already says "Skyfolk calendar"); the YAML key
    stays `cultures` as decided.
