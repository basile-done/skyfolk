# Skyfolk: the visual editor (design)

The design of the card's visual editor (#9): what Home Assistant shows when
someone edits the Skyfolk card without touching YAML (the "what's on
today" card's editor only points to it, see "The today card's editor"). **Built** (`src/editor/`, `src/card/30-editor.js`,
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
  (the states, the locale, the country) and the dashboard's configuration,
  read only. It saves nothing itself: it reports its own card's config to
  Home Assistant's dialog (`config-changed`), and Home Assistant saves it
  when the user presses Save; it never saves the dashboard and never
  writes another card's entry. Besides that, it fetches only the
  card's own files: the editor file, and the about file of a holiday whose
  row the user opens (that holiday only, once per page; never while the
  dashboard just shows; docs/DECISIONS.md, "About files").
- **The card stores nothing, and neither does the editor.** No browser
  storage, no memory between two openings. The only thing that persists is
  the card's configuration in the dashboard, which Home Assistant saves when
  the user presses Save.
- **The editor writes the smallest YAML that says what the user chose.** A
  value equal to its default is left out; a holiday whose switch equals what
  its followed groups say is left out. A card straight from the picker
  keeps its starting config as it is: `type`, a weather entity and,
  outside Romania, `shows.cultures` (`getStubConfig`, below).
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
| Starting config | Static `getStubConfig(hass, entities, entitiesFallback)` returns the config without `type`. Skyfolk returns `entity` with the first `weather.*` entity by id that is available and gives a temperature (a number), else the first by id, when there is one (`stubWeather`), and `shows: { cultures: [...] }` for the calendar of `hass.config.country` (open question 3), else `{}` (`stubConfig`). |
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

Laid out again on 6 December 2026 (approved by
the maintainer): **choose on the left, see on the right.** Home Assistant's
edit dialog shows the editor in one column and our own card in the other
(from 1000 px wide; under 1000 px the card's preview sits under the
editor), and each column scrolls by itself. So the editor holds every
control in one column, the most used first, with **no scroll box of its
own**; the answer to a click appears where the click was; and the card in
the dialog's preview draws, under itself, what the choices give ("With
these settings", below). Top to bottom:

```
┌─ editor column ──────────────────────┐ ┌─ preview column ──────────────────┐
│ Shows                     [on ●   ]  │ │ ☁ Rainy                 9 °C      │
│ Romania · 27 holidays on             │ │ ┌ With these settings ──────────┐ │
│                                      │ │ │ shown only while you edit     │ │
│ Calendars                            │ │ │ Ignat, the lead-up, plays …   │ │
│ Romania  [National 18][Regional 9] ✕ │ │ │ [Cancel preview]              │ │
│ ( Add a calendar ▾ )  (dashed pill)  │ │ │ Coming up, the next 30 days   │ │
│                                      │ │ │ Moș Nicolae  ▒▒█▒▒            │ │
│ Holidays                             │ │ │ Ignat              ▒▒█□□      │ │
│ [ Search holidays, calendars, … ]    │ │ │ Christmas            ▒▒▒▒█▒▒▒ │ │
│ [Followed calendars▾][Any kind▾][On▾]│ │ │ Everyday shows (…) can play   │ │
│ The next 8 of 26  [By next date ▾]   │ │ │ on the 9 days left free, …    │ │
│ [✓] Moș Nicolae          ON NOW  [▶] │ │ │ ■ the day ▒ lead-up/afterglow │ │
│     Romania · National    6 Dec      │ │ └───────────────────────────────┘ │
│     Plays the day on the dashboard   │ └───────────────────────────────────┘
│     when you close this dialog.      │
│     [Cancel preview]                 │
│ [✓] Ignat                20 Dec  [▶] │
│     Romania · National               │
│   ┃ Ignat, on 20 December, is …      │
│   ┃ Lead-up: Fri 18 – Sat 19 Dec …   │
│   ┃ The day: Sun 20 Dec 2026         │
│   ┃ Preview [Lead-up][The day][After]│
│   ┃ [Copy preview link]              │
│  …                                   │
│ [            Show all 26           ] │
│                                      │
│ Everyday shows                       │
│ [●] Snowman                      [▶] │
│     while it snows, on days without… │
│ ▸ Rhythm    Plays without a pause    │
│ ▸ Weather   Backyard (weather.back…) │
│ ▸ Sky       Default strengths        │
│ ▸ Advanced  sun.sun · default bands  │
│ ⓘ Reduced motion is asked for: …     │
└──────────────────────────────────────┘
```

### The fold-away sections

Rhythm, Weather, Sky and Advanced come after the everyday shows, in that
order, as native `<details>` of one look, each header led by a chevron
(`summary::before`, pointing right, down while open; the header is a flex
row, which hides the browser's own marker). Each closed header (`summary`)
holds its title and what is set: "Plays without a pause" or "Plays 2 min,
rests 3 min"; "Backyard (weather.backyard) · feels-like colours on", or "First
weather entity, now …" when none is set; "Default strengths" or the
strengths that differ ("Animation 80%"); "sun.sun · default temperature
bands" or "own temperature bands" (`rhythmValue`, `weatherValue`,
`skyValue`, `advancedValue`). A section with a warning shows the warning
in its header instead ("⚠ No weather entity found", "⚠ sun.sun
unavailable", "⚠ \"Feels like\" estimated") and **opens by itself**, once
for each warning (`Editor.fold`): the user can close it again, and a new
warning opens it again. The controls inside are as before.

### Weather

- **Weather entity** (`entity`): an entity picker limited to the `weather`
  domain. Empty is a valid choice and the default; the helper line names the
  entity the card follows then ("the first weather entity, now
  `weather.home`"), or says that there is none.
- **Feels like** (`feels_like`): a switch, on by default.
- **The warning** (`.warn`, hidden while all is well and before `hass`
  arrives; it writes nothing) says "No weather entity found" and that the
  card plays a clear sky with "No weather entity" when no `weather.*`
  exists and none is set; when a set `entity` does not exist it says so by
  name (the card shows "Weather unavailable" and a neutral sky; pick
  another or remove the option), even when another `weather.*` exists.
- **What the weather entity does not give** (`weatherNotes`, decided 6
  December 2026), read as the card reads it (`card/20-card.js` `_scene`,
  `SF.feelsLike`; `null` or empty text is no value, never 0, in both): no
  `temperature` that is a number: "the sky's colours
  stay on the "cool" band and the weather strip shows no temperature"; with
  "feels like" on, no `humidity` or no `wind_speed`: "feels like" uses an
  estimate for what is missing, "50% humidity" and "a calm wind". Nothing
  for an entity that is missing or unavailable (the warning above, or the
  card's own "Weather unavailable").

### Shows

- **The master switch** (`seasonal`), at the right of the heading: off greys
  everything down to the everyday shows; the sky stays. Off is written as
  `seasonal: false`; on is the default and is not written.
- **The summary line** under the heading is derived, never stored: the
  followed groups ("Romania", "Serbia national"), then "n added" and "n
  off" (the hand ticks and unticks), then "n holidays on". Calendars this
  version does not know are left out of it.
- **Calendars** (`shows.cultures`; the heading says "Calendars", "Countries"
  until 0.3.1; the YAML key and the code names stay `cultures` and
  `country`): one compact row per followed calendar: its name,
  two toggle buttons "National n" and "Regional n" (`aria-pressed`:
  followed; named "National 18, Romania", `halfLabel.*`), and a remove button ("Remove
  Romania"). Adding a calendar follows both halves; switching both off, or
  the remove button, removes the calendar (its unticks go with it,
  "Choosing shows"). The focus stays on the button pressed, or moves to
  "Add a calendar" when the calendar went. "Add a calendar" is a native
  dropdown of the calendars not followed yet (typing a name finds it),
  drawn as a dashed pill under the rows, in the core's `CALENDAR_ORDER`
  (the Netherlands, Germany, the United States, Romania, France,
  Portugal, Serbia, the United Kingdom, Sweden; the list's Calendar filter too; the README's calendar
  table and show lists follow it, `facts.test.mjs`). "Show in list" is
  gone.
- **Holidays** (`shows.holidays`): one list of every holiday of every
  calendar. It opens on the Calendar choice **"Followed calendars"**
  (decided 6 December 2026): the holidays of the followed groups, those
  ticked by hand and those "switched off by you" (every row whose state is
  not `off`), so a calendar the user does not follow does not fill the
  list. "All calendars" lists every holiday; each calendar can be chosen
  alone.
  - **Search** filters by name, id, calendar, region and **the holiday's
    other names in its own country's language** (`aka` in each show file,
    written into the editor file by the build as `SHOW_AKA`: "revelion"
    finds Anul Nou, "pasti" Paște, "fasching" Karneval) and a Romanian
    holiday's id from before 0.3.0 (`SHOW_ALIASES`: "christmas" finds
    Crăciun, beside the US's Christmas) as the user
    types, ignoring case and accents, reading a hyphen as a space and
    dropping the ʻokina and apostrophes ("sanziene" finds Sânziene,
    "maramures" finds the holidays of Maramureș, "sao martinho" finds
    sao-martinho-pt, "hawaii" finds Lei Day in Hawaiʻi); 64 characters at most;
    never stored.
  - **Calendar, Kind, State:** three native dropdowns on one line that name
    themselves by their first choice, "Followed calendars", "Any kind", "On
    and off", with no label beside them (`aria-label`: Calendar, Kind,
    State). They only filter; nothing about them is stored. The search and
    the dropdowns stick to the top of the editor column (`position:
    sticky`) while the list scrolls by. A row ticked or unticked by hand
    stays in view until the filters change (under "On" an untick would
    otherwise make it vanish before a mis-click could be undone), or until
    any other change: the editor calls the list's `forget()` for every
    change that is not a row's own tick (a calendar followed or removed,
    the group's switch, Clear my changes, Reset all, an entry removed, a
    form field), so a row kept for the settings before does not linger.
    The row of the preview picked is always among those shown (after the
    first 8, or outside the filters), so its line and "Cancel preview"
    stay in reach. A row, its opened part or its line scrolled into sight
    stops below the sticky block (`scroll-margin-top`, its height). An
    opened row that was wholly in sight when its about file's summary
    arrives is scrolled into sight again (the summary makes it taller); one
    the user has scrolled away from is left where it is.
  - **The count line:** "The next 8 of 16 holidays" ("The first 8 …" by
    name), or "16 holidays" when all show; with the picked row shown
    beside them (after the first 8, or outside the filters) ", and the
    preview you picked" is added ("16 holidays, and the preview you
    picked"), and "Only the preview you picked" when it is the only row
    (#78); "Clear my 2 changes" only when
    there are any; the sort, "By next date" (default) or "By name".
  - **The short list:** when more than 10 rows match (`OVER`), the first 8
    show (`CAP`; by next date, the next 8 holidays) and a full-width button
    "Show all 16" opens the rest; it then reads "Show fewer"
    (`aria-expanded`). The choice lasts while the editor is open, across
    filter changes, and is never stored.
  - **No row left:** one line instead of an empty box: "No holiday
    matches."; under Followed "No holiday you follow matches. Choose All
    calendars to look in every calendar.", or, with nothing followed and
    nothing ticked, "No holiday followed yet. Add a calendar above, or
    choose All calendars." When only the picked row is shown, the line is
    a small note under it, about the other holidays: "No other holiday
    matches." or "No other holiday you follow matches. Choose All
    calendars to look in every calendar."
  - **The group line:** when the filters name exactly one group (a calendar
    and a kind), a switch over the list follows or stops following it
    ("Follow every national holiday of Serbia (6), also those added
    later"). A kind alone, or a calendar alone, names no group.
  - **Four checkbox states:** a grey tick (on because a followed group
    contains it; a click unticks it by hand, and "switched off by you"
    appears); an empty box with "switched off by you" (a click gives it
    back to its group); a coloured tick (on by hand, outside the followed
    groups, "added by you"; a click turns it off); an empty box (off; a
    click ticks it by hand).
  - **"Clear my changes"** asks inline ("Clear 2 changes made by hand?",
    Clear or Keep) and then drops every hand tick and untick.
  - **A row, closed,** is a grid of four cells: the checkbox; the show's
    name with a grey second line (its calendars, the kind as plain text,
    "Regional · Muntenia, Dobrogea", and "switched off by you" or "added by
    you"), which describes the checkbox; the next main day(s), short ("6
    Dec", "24 Dec – 26 Dec"), with "ON NOW" (the core's resolver plays it
    today for this card) and "New in <release>" (while that release is
    installed) over it; and ▶, fixed at the right. A long name wraps; ▶
    never does.
  - **A row, opened by ▶** (`aria-expanded`, one at a time): what the
    holiday is (the `summary` of its about file, `skyfolk-about-<id>.js`,
    fetched through the core's `ABOUT.load(id)` when the row opens, for
    that holiday only, once per page, still user-triggered, never while
    the dashboard just shows; nothing in its place while it loads or when
    it cannot be loaded, and the next opening tries again); its full dates, one
    line per part ("Lead-up: Fri 4 – Sat 5 Dec 2026 (2 days)", "The day:
    Sun 6 Dec 2026", "Afterglow: …"; a part limited to some phases says
    "dusk, night only"); the "take turns" note (a row whose next main day
    falls on another ticked show's main day: "shares its day with …: they
    take turns"; a row that is not on: "would share its day with …", never
    that it takes turns); then "Preview" with Lead-up, The day and
    Afterglow (only the parts it has; a part that cannot play at this time
    of day says why, disabled), and "Copy preview link". Nothing floats
    over the list, so nothing is clipped; the opened row is scrolled into
    sight; Escape closes it and stays in the row. ▶ again closes it.
  - No "Check all", no region chips (decided 5 December 2026).
- **Everyday shows** (`shows.everyday`): a second, short list of the shows
  without a date (the snowman; later rain and fireflies), with the same
  row: a switch, the name, the weather it needs as the second line, in
  words made from its weather condition ("while it snows, on days without
  a holiday"), and ▶, which picks it at once (it has no parts).
- **Rhythm** (fold-away): see "Show rhythm" below.

### "With these settings" (the panel under the card in the preview)

The card in the dialog's preview draws two things: the card itself,
exactly as it will look on the dashboard, and under it a read-only panel,
"With these settings" (marked "shown only while you edit"):

- the picked preview, when there is one ("Moș Nicolae, the day, plays on
  the dashboard when you close this dialog."), with "Cancel preview";
- **"Coming up, the next 30 days"** as a strip: one line per holiday that is
  on and touches the period, in the order of its first day, one cell per
  day (solid: its day; pale: lead-up or afterglow; striped: it takes turns
  that day; outlined: behind another show that day), a date over every
  seventh day, and a key. Each line is also said in words for a screen
  reader ("Moș Nicolae: Fri 4 – Sat 5 Dec lead-up · Sun 6 Dec the day · Mon
  7 – Tue 8 Dec afterglow"); the cells themselves are hidden from it. Drawn
  from the core's `agenda` (`strip`), the same resolver the card plays by;
  read-only, never stored, recomputed when the settings, the pick, the day
  or the language change;
- one line on the everyday shows and the days left free ("Everyday shows
  (Fireflies and Snowman) can play on the 9 days left free, when their
  weather comes."), or "Shows are switched off. The sky stays.".

Only the Skyfolk card's editor has this panel (the today card's editor is a
pointer, "The today card's editor"). **Where it is drawn:** a Skyfolk card
draws it under itself only when all three hold, and fails closed otherwise: a
Skyfolk editor is open on the page; the card sits inside the edit dialog
(an ancestor, through the shadow roots, named `hui-dialog-edit-card`,
`DIALOG.EDIT_TAG`); and it has no dashboard above it (`lovelaceOf`). `preview` alone
would not do: Home Assistant sets it on every card in edit mode. So a card
on a dashboard (in edit mode too), a card in the card picker
(`hui-dialog-create-card`) and a card on a page without an editor draw
nothing. **How:** the core's `editorPanel(host)`
(`card/30-editor.js`) gives the panel a place, a `div.sf-with` after the
card's own box in its shadow root, and hands it to the open editor's
`panel(slot)`, which draws into the slot's own shadow root from the
editor's live configuration and pick, in memory. The card calls it on each
`hass` (cheap when no editor is open), the editor after each render
(`editorPanels()`), and the shell when the editor closes, which removes
the slot, and when it comes back (the dialog's Visibility tab and back
detach the editor and attach it again), which draws it again.
`Editor.panel` runs in a try/catch: an editor that throws there leaves
the card as it is, with one console warning per page. Taps do nothing but Cancel; nothing is stored and nothing is
requested. Under 1000 px the panel sits under the editor, with the card.

### Sky (fold-away)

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

**A view with its own background** (decided by the maintainer on 10
December 2026, docs/DECISIONS.md "The sky"): Home Assistant draws a view's
`background` in `hui-view-background`, over the sky, and the card never
overrides it; while it covers the sky the card pauses the sky (0.3.1).
With the sky on and the view's background covering it (exactly when the
card would pause: the core's rule, `core/78-view-background.js`), one
line under the switch says so ("This view has its own background image,
which covers the sky."), in the editor's neutral info style: a state the
user chose, not an error. The closed header says "Covered by the view's
background image" in its plain look, no ⚠ (`Editor.fold`'s note), and the
section opens by itself once, as for a warning. Read only, never written,
and decided as the card decides: from the page's `hui-view-background`
whenever there is one (the view shown now: `bgCovers`, its inline
`--view-background` covers, read as the CSS background shorthand by
`bgTextCovers`, and its `--view-background-opacity` is unset or at least
100%), and only when the page has none (the dialog's preview without a
dashboard behind it) from the dashboard's configuration of the card's view
(`viewHasBackground`: the map Home Assistant's view settings write,
`{ image: { media_content_id }, opacity, size, repeat, … }`, an image
given as text too, sized `cover` (the default) or repeated (`repeat`),
with an opacity that is empty, 0 or 100; or a CSS value read by
`bgTextCovers`). Covering means filling the whole view, opaque: Fit view
(`contain`) or Original (`auto`) with No repeat, an opacity from 1 to 99,
a `var(...)`, a colour or gradient stop below full alpha, `none`,
`transparent` and `currentcolor` do not cover. It is looked for under the `hui-root` above a Skyfolk
or today card on the dashboard, else under `home-assistant-main` (never in
the edit dialog), through the shadow roots, at most 5000 elements
(`viewBgRoot`). The editor looks when the configuration or the dashboard
arrives (`setConfig`, `lovelace`, `start`), keeps the answer and draws from
it. With `sky: false` the line is not shown: the switch's own text already
says the dashboard keeps its background.

**What can I do?** (0.3.1): a button after the line opens a panel, a
disclosure: the button carries `aria-expanded` and `aria-controls`; the
panel holds a button, so it has no `role="tooltip"` and nothing points
`aria-describedby` at it. Hover (a mouse) opens it and leaving closes it
unless the pointer or the focus is inside it; a mouse click pins it and a
second one closes it; a tap opens or closes it; by the keyboard the focus
alone opens nothing, Enter or Space on the button opens it at the first
press and closes it at the next. Escape closes it and puts the focus back
on the button; it calls `preventDefault()` (a native `<dialog>` would
close) and `stopPropagation()` (Home Assistant's dialog would close), as
the list's Escape does. The focus leaving it closes it. It offers the two
ways out (`vbTip.*` in the text table):

1. Keep the image and turn the sky off: "Turn off the sky", the only
   thing in it that changes anything, and only when clicked: it writes
   `sky: false` through the normal `config-changed` (as the switch does),
   moves the focus to the Sky header and says "The sky is off. Press Save
   to keep it." Nothing is unticked or greyed out by itself.
2. Remove the view's background image, five steps in Home Assistant's own
   words (its English frontend: `menu.configure_ui`, `edit_view.edit`,
   `edit_view.tab_background`, `edit_view.background.image`,
   `picture-upload.clear_picture`, the button under the Background image
   picker once a picture is set, `ha-media-item-picker.ts`,
   `edit_view.background.opacity`): close this dialog (and select Edit
   dashboard if the dashboard left edit mode); next to the view's name
   select Edit view (the pencil); open the Background tab; under
   Background image select Clear picture, or lower Background opacity to let the sky show through (not
   to 0: Home Assistant then shows the picture in full); select Save, then
   Done.

### Advanced (fold-away)

- **Sun entity** (`sun`): an entity picker limited to the `sun` domain;
  `sun.sun` is the default and is not written. Its warning has three
  texts: the Sun integration is missing (the default `sun.sun` is absent;
  how to add it), the configured sun entity is not found (check the `sun`
  option), or it is unavailable or unknown (the card works out the time of
  day from the home's location meanwhile). When Home Assistant has no
  usable location either (`missing().clock`, `SF.homePlace`), each has a
  `…Clock` text instead (`noSunClock`, `sunOffClock`, `noSunIdClock`, with
  their `NoSky` forms): the sky follows a fixed day of 07:00 to 19:00, and
  the location is set under Settings, System, General. Without a usable
  location the card follows that fixed day even when the sun entity is
  there (`missing().clock` true with `sun` null), so the same warning
  shows then with its own text (`noPlaceClock`, `noPlaceClockNoSky`; the
  closed header: `warn.noPlace`, "No location set").
- **Bands:** five whole-number fields, cold, cool, mild, warm and hot
  (`bands`), each empty until set; a value is written only when it differs
  from the default (`BANDS_DEFAULT`), within `BAND_RANGE`. Bounds out of
  order (one not above the one before it) get a short note under the
  fields; nothing is refused, the card copes (that band is never used).
- A line listing the options that are present in the YAML but have no
  control ("Also set in YAML: `puddles`, `preview`"), so nobody wonders where they
  went. They are kept untouched.
- **"Reset all"** at its end (see below).

### Reset, updates and what this version does not know

- **"Reset all"** (at the end of Advanced) asks inline ("Every setting of
  the card goes back to its default. Nothing is stored until you press
  Save.") and then writes what a new card from the picker gets (decided 6
  December 2026): `type`, Home Assistant's own layout keys (`grid_options`,
  `layout_options`, `view_layout`, `visibility`) and a weather entity
  (`stubConfig(hass)`, as the card picker's stub: no `entity` without a
  weather entity), and nothing about the shows: the card then follows its
  home's calendar (`defaultCultures`, 0.3.1). The focus goes back to
  "Reset all".
- **Reset by an update:** a setting whose stored version is not the
  installed one is named ("Reset by an update: Take breaks. The value
  stored before has no effect now; it is dropped when you change any
  setting and save.") and dropped from the editor's text at once; the
  dialog gets that text with the first change (opening hands it nothing,
  so Cancel asks nothing), and Save drops it.
- **Not in this version:** a calendar, holiday or everyday show the build
  does not know is listed ("calendar atlantis", "holiday zz-future") with a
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
  holidays: { paste-ro: false, paques-fr: true }   # single holidays, off or on by hand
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
   empty list means none); else, when `shows.holidays`, `shows.everyday` or
   `seasons:` has entries (a card set up under 0.3.0), `[romania]`; else the calendar of
   the home's country (`hass.config.country`; none when it is not set or
   not a two-letter code), or none (`culturesOf`, 0.3.1). An entry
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
  calendar (both halves as `<calendar>`), calendars in the core's order.
  The editor writes it on every change it hands Home Assistant
  (`commit` passes the change through `pinned`, which calls
  `showsCanonical` with `pin`): the calendars in force, a stored list as
  it is, a 0.3.0 card's Romania, and on a bare card its current effective
  calendars (the home's, or `[]` when Skyfolk has none or no country is
  set). Only "Reset all" (`commit(…, bare)`) and the card picker's stub
  leave it out, so the card follows its home's calendar. (`canonical`
  alone, without `pin`, writes it only when the card has a calendar
  choice or hand entries.) `holidays` holds `false`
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

Derived by one pure function (`summary(cfg)`): the followed groups (in
`CALENDAR_ORDER`, as the calendar rows; the stored list keeps its own
order), "n
added", "n off", "n holidays on" ("Romania · Serbia national · 1 added · 1
off · 23 holidays on"); with no group, "No calendar chosen" (and a hint
under it to add one), or, in a home whose country Skyfolk has no calendar
for (`uncoveredHome`), "No calendar for Congo - Kinshasa yet" (the country
named in the editor's language, `countryName`; "No calendar for this home
yet" when the browser cannot name it or no country is set, or it is not a
two-letter code) with the hint "Skyfolk has no calendar for … yet.
You can follow other calendars: add one below to play its holidays; the
everyday shows play meanwhile." (`noneText(locale)`); with Shows off, "0
holidays on".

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
| Today card's pointer | `skyfolk-today-card-editor` (in the core) | Not the editor: a few lines of text saying where the Skyfolk card is ("The today card's editor"). No controls, no `config-changed`; the editor file is never loaded for it. |
| Calendars, number fields, Reset all | plain markup in the editor | Native controls; the calendars' halves are toggle buttons (`aria-pressed`). |
| Editor | mounted into the shell's shadow root by the editor file | Sections, state, `config-changed`. |
| Plain options | `ha-form`, one per section | `hass`, `data`, `schema`, `computeLabel`, `computeHelper`; listens for `value-changed` (`detail.value` is the form's data). |
| Holidays, everyday shows | `sf-show-list` (in the editor file) | Native controls. One element, two uses (`dated` or not). |
| "With these settings" | plain markup in a `div.sf-with` the card gives it (`editorPanel`), drawn by the editor (`Editor.panel`) | Read-only; a strip of cells, each line said in words. |
| Fold-away sections | `<details>` / `<summary>` | Native; opens with the keyboard; the summary holds the section's value or warning. |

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

`sf-show-list` takes `rows` (id, name, state, countries, kind, the second
line `sub`, the short date `short`, `on`, `now`, `fresh`; opened: `dates`,
`turnsText`, `parts`, `off`; what the holiday is, the list reads itself
from the core's `ABOUT` when a row opens), `picked` (`{ id, text }`: the
preview picked, drawn in its row with "Cancel preview" and a filled ▶) and
`copied` (`{ id, text, link }`: the copy of a link, on the opened row's
copy button; `link` only when copying failed, in a read-only field on a
line of the row), fires `sf-toggle` (`{ id, on }`), `sf-follow` (the group
line), `sf-filter` (the filters, kept in the editor's memory only),
`sf-clear`, `sf-preview` (`{ id, part }`), `sf-copy` and `sf-cancel`.
Details that matter:

- Every checkbox has a `<label>` with the show's name (`for`); the second
  line is its description (`aria-describedby`). The list is a `<ul>`; the
  count of matches is announced politely (`aria-live`) after a search.
- The search is a filter over data already in memory, on `input`, with no
  delay needed for hundreds of rows; with more than about 300 rows only the
  visible ones are drawn.
- **No scroll box:** the list runs in the dialog's own scroll; it is short
  by default (8 rows of more than 10, "Show all n"). The search and the
  dropdowns are a `position: sticky` block at the top of the editor column
  (if an ancestor in Home Assistant stops it, it simply scrolls away).
- Colours, fonts and radii come from theme variables
  (`--primary-text-color`, `--secondary-text-color`, `--divider-color`,
  `--primary-color`, `--ha-font-size-m` …) with plain fallbacks. No colour
  is written as a number.
- Nothing animates except the browser's own focus and hover; nothing is
  affected by reduced motion.
- ▶ (`aria-expanded`, `aria-controls`) opens the row in place; the opened
  part is scrolled into view (`scrollIntoView`, nearest), below the search
  and the dropdowns that stick to the top, and so is a row's checkbox or
  button the keyboard moves to. Escape closes it,
  gives the focus back to ▶ and stops there (Home Assistant's dialog would
  close on it). A part's button closes the row, puts the focus on ▶ and
  fires `sf-preview`.

### Where the rows come from

Everything is in the core already or becomes a calendar fact (written by
the build from each show's own file into its calendars' files, the everyday
shows' into the core's `SHOW_FACTS`; the editor loads every calendar file
when it opens, dev/DEVELOPER.md, "Calendar files"):

| Shown | Source |
| --- | --- |
| name, id | `name`, `id` |
| next main day | the date rule (`date`) through the core's calendar; from the card's effective date when a Skyfolk card is on the page, else the clock's date |
| what it is (opened row) | the `summary` of its about file (`src/about/<id>.json`), loaded by the core's `ABOUT` when the row opens; not a calendar fact |
| other names for the search | `aka` in the show file, written into the editor file by the build (`SHOW_AKA`), not a calendar fact of the core |
| days before, days after, phases | `parts` |
| "while it snows …" | `weather`, turned into words by a small table in the editor (family, band, phase) |
| kind as text, region's name | `region` (`"nationwide"` is national; a region's name is regional) through `holidayKind` |
| country tag, the groups | the cultures (see "Core changes") |
| "New in" | `since` |
| "ON NOW", taking turns, Coming up (the panel) | the core's resolver (`resolveDate` today; its list of the shows that take turns once that is built) |

Dates are written with `Intl.DateTimeFormat` in the language of
`hass.locale`, so the weekday and month follow the viewer's language even
though the editor's own text is English.

## Preview

**What happens:** every row has a preview button (▶). It opens the row in
place, with "Preview": "Lead-up", "The day", "Afterglow" (only the parts
the show has; an everyday show has none, and its ▶ picks it at once).
Choosing one **closes the row, which then says on a line of its own**
"Plays the day on the dashboard when you close this dialog", with "Cancel
preview", and the row's ▶ is filled. The panel in the dialog's preview
repeats it with the show's name ("Moș Nicolae, the day, plays …"), with
its own Cancel. One pick at a time: picking another row moves the line
there. A screen reader hears the sentence with the name once, from a
single polite `role="status"` line out of sight (the rows themselves are
not live regions). When the dialog closes (saved or not), the show plays
**one window** on the real dashboard, then the normal schedule carries on.
(In 0.2.8 the line sat under the everyday shows, far below the row and
often outside the dialog's visible area, so a pick looked like it did
nothing.)

**Inside the dialog, where it has two columns (#90, 0.3.0):** when the
panel "With these settings" is drawn beside the editor (measured: the
panel's box beside the editor's, not under it; no Home Assistant
breakpoint is read), ▶ plays the pick right there instead, in **the
preview frame** (`src/editor/45-frame.js`, `PreviewFrame`):

- An `iframe` made from text (`srcdoc`, `framePage`) in the panel, under
  its pick line and above "Coming up": a top bar, a place for the strip
  and five plain cards (`data-sf-perch`) in two columns (one under
  440 px), with the theme's card colour, radius, font and text colours
  copied in as values. As wide as the panel (500 px at most), 400 to
  560 px high as the window allows. `aria-hidden`, `tabindex=-1`, `inert`,
  `pointer-events: none`.
- Its `<html>` carries the frame's mark (`NAMES.frame`). The editor loads
  the core into it with a `<script type="module">` whose `src` is the
  core's own address (`CORE_URL`, `card/30-editor.js`); no inline script.
  On a marked page (`framedPage`) the core starts no window by itself,
  preloads no show file, adds no picker entry and no console line. The
  editor makes one Skyfolk card there with its unsaved settings (as they
are at the click) and a
  cut-down hass (`frameHass`: the weather entity's and the sun's states,
  the home's location and time zone, dark mode, the language; a `config`
  only when the dashboard's hass has one, so that the frame's card follows
  the same sun; no `callWS`, no connection), and calls `framePlay(pick)`: one window with
  motion forced, as on the dashboard. New weather and sun states are
  handed on as they come.
- The row says "Playing in the preview." with "Stop", the panel "Moș
  Nicolae, the day, is playing in the preview." with "Stop", and the one
  announcement says the same. "Stop" says "Preview stopped.".
- The frame goes when its window ends, on Stop, when the editor or the
  panel leaves the page (looked at every 0.5 s), or when the tab is hidden.
  A pick played there is spent: nothing waits for the dialog to close.
- When the frame has not come up within 4 seconds (`FRAME.WAIT`: the core
  file refused or slow, the card refusing the settings), or its window
  could not play (`framePlay` answered false: the show's file not loaded
  into it, a part not playable at this time), it goes and the pick waits
  for the dialog to close as below; the row's line changes to say so. The
  same where the dialog has one column, or where no panel is drawn. Theme
  values that would fetch something (`url(…)`) are not copied in.
- Inside the frame the sky and the stage are full-screen layers, as they
  are built to be: the frame is the screen, so no show and no part of the
  core's drawing code knows about it. The frame's sizes are tested with
  the fixture shows (`tests/browser/dialog-preview.test.mjs`).

**How:** the existing developer path, without touching the page address.
The editor hands the core a pick in the grammar `seasonal_preview` and
`sf_preview` already use (`mos-nicolae-ro:day`); the core keeps it in memory
only and, when the dialogs have closed, plays it exactly as
`playSeasonal(id)` does: whatever the date and the switches, so a holiday
can be previewed before it is ticked or saved. It is forgotten after it
played, on Cancel, or two minutes **after the last dialog and editor
closed**: while one is open the pick waits without expiring (a user who
picks and goes on configuring still gets it). Home Assistant's card dialog
counts until it has closed (`DIALOG.open` stays true while it is open, also
when a dialog it opened on top has closed and its code editor has taken our
editor out of the page, #58): its own `dialog-closed` ends it, or a Back
after which its element is seen closed or disconnected (core/50-decor.js, DIALOG).
`editorPreview(pick, onEnd)`
calls `onEnd` once when the pick ends (played, expired, cancelled or
replaced), and the editor clears its line then (an editor no longer on
the page clears only its lists' line, without a full draw). Each call
counts a generation (`EDITOR_PICK.gen`): a try of an earlier call that
resolves late, even of the same pick picked again, is ignored, so it
never leaves a timer running; `editorPicked(onEnd)` lets
an editor opened again before the pick played show it in its row. Changing the page address from
inside a dialog was rejected: Home Assistant closes dialogs on history
changes.

**Also offered:** "Copy preview link" in the opened row copies the
dashboard's address with `#sf_preview=<id>:<part>` (edit mode `?edit=1`
dropped, the rest of the query kept) for trying a show on a tablet or
phone. The link is the developer switch described in `dev/DEVELOPER.md`;
it changes nothing and stores nothing. Home Assistant is often served over
plain http, where `navigator.clipboard` is missing (not a secure
context). The copy therefore happens synchronously in the click handler:
`navigator.clipboard.writeText` when it exists; otherwise a hidden
`<textarea>` in the editor's shadow root holds the link, is selected
(`select()` and `setSelectionRange`) and copied with
`document.execCommand("copy")`, then removed, and focus returns to the
copy button. The same fallback runs when `writeText` rejects; some
browsers refuse it at that point, since the click is no longer current,
and then the link field below appears.
"Preview link copied." replaces the copy button's text for four seconds
and is announced; if both
ways fail, the row shows the link in a read-only field, focused and
selected, "Copying did not work here. Copy the link from this field:". The
copy's line and a pick's line are separate, so copying never hides a pick
or its Cancel.

**Not played:**

- with reduced motion on this device: the buttons are disabled and the note
  at the bottom says why. The editor never forces motion (`force` stays a
  developer switch of the address);
- while "Shows" is off: disabled, with "Shows are switched off";
- in a hidden tab: as always.

The preview does not choose a weather: the show plays in the real weather,
which is the point of the card. Forcing weather stays a developer option.

## The today card's editor

`custom:skyfolk-today-card` has no options of its own. Since 0.3.1 its
`getConfigElement()` returns a pointer, not the editor (docs/DECISIONS.md,
"Its editor is a pointer" and "Why it writes nothing"): the element
`skyfolk-today-card-editor` (`SkyfolkTodayPointer`, `card/40-today.js`)
draws a few lines of text in Home Assistant's dialog saying where
Skyfolk's settings are. It has no controls and never fires
`config-changed`, so the dialog's Save stays off and Cancel asks nothing;
nothing is saved. Its words and code are in the today file
(`TODAY_TEXT`'s `pointer.*`, `pointerPlace` and `pointerText` in
`src/today/10-today.js`), which the dialog's preview card loads anyway;
`skyfolk-editor.js` is never fetched for it.

Until 0.3.0 this was the whole editor, and a Save moved its settings into
the Skyfolk card's entry with a second save of the dashboard. That write
path is deleted whole (no dashboard save is left in `src/` or `dist/`, and
`tests/unit/today.test.mjs` keeps it out). A block a failed or half-undone
Save left in a today card's configuration is ignored.

**Where the Skyfolk card is** (`src/core/77-dashboard.js`, read only): the
dashboard of the page (`pageLovelace`: the outermost element above a
today or Skyfolk card whose `lovelace` has a `config` map and a `mode`,
and the `hui-view`'s index), else the configuration the dialog hands the
editor (`lovelace`); `dashReadOnly` for a YAML, generated or strategy
dashboard; then `dashTarget`: on the view shown, else the first view that
has one (`viewCards` walks every map and list under a view that holds
entries with a `type`, so sections, stacks, conditional cards and other
cards' tabs and pop-ups are searched, at most 32 levels and 5,000 nodes per
view, never into a Skyfolk or today card).

**The cases** (every one opens with "This card has no settings of its
own."):

| Case | The pointer says |
| --- | --- |
| a Skyfolk card on this view | the settings are in the Skyfolk card on this view, the card with the weather strip: close this dialog, then select Edit on that card |
| several on this view | the same, and "This view has {n} Skyfolk cards; each has its own settings." |
| none on this view, one on another | the card on the view "{view}": close this dialog, go to that view, select Edit on that card; Skyfolk plays only on views that have one (several there: how many) |
| none on the dashboard | there is no Skyfolk card on this dashboard yet: Add card, search for Skyfolk; its editor holds every setting |
| strategy, or generated by Home Assistant | take control of this dashboard first (Edit dashboard, then Take control), then edit the Skyfolk card |
| YAML mode | the settings go in the Skyfolk card's entry (`type: custom:skyfolk-card`); the README lists every option. Home Assistant opens no card editor on a YAML dashboard, so this is a safety net |
| the dashboard cannot be read | the settings are in the Skyfolk card, the card with the weather strip: close this dialog, then select Edit on that card |

The today card's own line and dialog give no instruction about editing
(docs/DECISIONS.md, "It gives no instruction about editing").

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
   `skyfolk-dev-editor.js`) with `import()`, once per page, together with
   every calendar file (`CALENDARS.all()`, dev/DEVELOPER.md, "Calendar
   files": the editor lists every holiday of every calendar), and mounts
   the editor once both are done. A calendar file that cannot be loaded
   only leaves its holidays out of the lists.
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
- **The summary,** the calendar blocks and "Add a calendar"; the number
  fields (digits, ranges, empty writes nothing); the settings an update
  reset; what this version does not know.
- **The today card's editor, a pointer:** `dashTarget` for every case
  (none, several, another view, sections, stacks, strategy) and
  `dashReadOnly` (`tests/unit/config.test.mjs`); the pointer's text for
  every case, its element (no controls, no `config-changed`, the editor
  file never loaded), `lovelaceOf` by `config` and `mode`, a leftover block
  ignored, and the source rule: no file in `src/` or `dist/` names a
  dashboard save or the old key (`tests/unit/today.test.mjs`).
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

In both: the search (with accents and regions), the Calendar (opening on
Followed), Kind and State dropdowns, the group line, the four checkbox states, "Clear my changes",
the calendars, the summary; the whole-number fields; every checkbox has a name and works from
the keyboard; the editor file is requested exactly once, only after the
shell was connected, and from the card's folder; no other request (an
about file only for a row the user opens, see the dialog-sized cases), no
storage; with reduced motion emulated the note shows and the preview
buttons are off; a preview pick plays one window on the mock dashboard
after the mock's dialog-closed event and never while it is open; removing
the editor leaves no element, style or listener on the page; the dev
build's editor uses its own names. The conformance suites already assert
that a dashboard requests nothing but show files, so they fail if a viewer
ever fetches the editor.

With `dialog=1` the mock page puts the editor in a scrolling box of
560 × 620 px standing in for Home Assistant's dialog, with `inView(el)`
(wholly inside every box that scrolls around it) and a record of the Escape
keys that reach the box. Checked there: a pick's line in the clicked row,
the row closed, in sight; the copy's status on the opened row's button;
the copy without a clipboard (the fallback inside the click; a selected
field when that fails too), with one, and when it refuses; a pick and a
copy together; a pick kept while the editor is open and forgotten after
its time once closed, with no stale line in an editor opened afterwards;
the Followed list, All calendars, a row changed by hand kept in view, the
line for nothing followed and for no match; no scroll box, the short list
with "Show all" and "Show fewer", the sticky filters, a row opened at the
dialog's edge brought into sight; the opened row (its about file's summary,
fetched then and once per page, none in its place when that file fails and
fetched again at the next opening; dates, parts, the link; one at a time); ▶ on the name's line at 415 px and 390 px; Escape
closing the row and not reaching the dialog.

With `dialog=1&preview=1` the mock page draws the dialog's two halves as
Home Assistant does (two columns from 1000 px, each scrolling by itself;
one column below) and puts the edited card, outside any dashboard, in the
preview half, handed every `config-changed`. Checked there: the panel
"With these settings" under the Skyfolk card (the strip from the core's
`agenda`, its cells and words, the everyday line), following an unsaved
change and the pick, its Cancel; gone when the editor closes; none while no
editor is open (the card picker) and none under a card with a dashboard
above it; never under the today card (in its editor's preview or on the
dashboard); the fold-away sections' headers, a warning
opening its section (the weather entity's missing temperature, humidity
and wind), and the search by local names.

With `today=1` the mock page is a dashboard (`ha-panel-lovelace` with a
Lovelace object whose saves are recorded, a `hui-view` with the today card
and the Skyfolk cards) and the dialog's Save and Cancel. The today card's
editor shows the pointer in every case (one Skyfolk card, several, another
view inside a section, YAML mode, no Skyfolk card, a strategy, a generated
dashboard): no controls, nothing handed to the dialog, nothing saved, the
editor file never fetched. The Skyfolk card's own editor saves its
settings and reads them back, one save each.

### On a real Home Assistant (by hand, on the test channel)

The live self-test cannot open a dialog. A short checklist goes into
`tests/README.md`: the card in the picker; the editor opens from the
Marketplace install and from a manual one; the entity picker lists only
weather entities; whether `ha-form` or the fallback drew (the editor writes
one console line saying which); Save writes the YAML shown in the code
editor; a preview plays after closing; the code editor and the visual one
agree after switching back and forth; ▶ in the two-column dialog plays in
the preview frame (and the network panel shows the core's second load
answered from the cache).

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
   saving into the Skyfolk card (removed in 0.3.1: it is a pointer now).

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
   "Visual editor"). *Changed in 0.3.1 (questions 2 and 3, the
   maintainer's decision):* a card without `shows.cultures` follows the
   calendar of `hass.config.country` (`defaultCultures` in the core; none
   when no country is set or for a country without a calendar), except a
   card with `shows.holidays`, `shows.everyday` or `seasons:` entries,
   which keeps 0.3.0's Romania (`culturesOf`); the stub and "Reset all"
   write nothing about the shows, and every other change the editor makes,
   to the shows or to any other setting, writes `cultures` down: the
   calendars in force, on a bare card its home's calendar or `[]`
   (`showsCanonical` with `pin`; `docs/DECISIONS.md`, "Choosing shows").
4. **Where does a show's culture come from?** *Recommendation:* from the
   show's own file (`cultures: [...]`), collected by the build like every
   calendar fact, so a show stays exactly its five files and a holiday shared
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
    files"), its summary takes that place and `about` is gone from the core;
    the editor's opened row shows that summary, fetched when the row opens.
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
    no weather pre-fill in the card picker. *Later (6 December 2026):* a
    card the user picks starts with a weather entity written down
    (`getStubConfig`: the first available one by id that gives a
    temperature, else the first by id). *Reversed (22 December 2026):*
    yes, for a `weather.*` entity (`docs/DECISIONS.md`, "The Skyfolk
    dashboard").
13. **The "what's on today" card (#29) in the editor?** *Recommendation:*
    nothing now beyond sharing `agenda()`; that card gets its own design,
    and "Coming up" shows whether the function is right. *Built (0.2.8):*
    the today card's editor is this editor ("The today card's editor").
    *Changed (0.3.1, after the catalog review):* the today card's editor is
    a pointer to the Skyfolk card's and saves nothing.
14. **The user-facing word: "Calendars" or "Cultures"?** *Recommendation
    (then):* "Calendars" in the editor (a region is not a culture, and
    `docs/DECISIONS.md` already says "Skyfolk calendar"). *Built (6
    December 2026):* neither: the heading is "Countries", one compact row
    per country, added with "Add a country", since each calendar today is
    a country's ("Shows", above). The YAML key stays `cultures` as
    decided. *Changed (11 December 2026, 0.3.1):* "Calendars", with "Add a
    calendar", in every text the user reads; the keys and code names stay.
