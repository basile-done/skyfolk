# Settings

Everything here is optional, and nearly all of it can be set in the card's
editor without YAML. Dashboards kept in YAML files have no card editor: see
[Setup for YAML dashboards](YAML-dashboards.md).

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
| `shows` | the whole calendar of the home's country (Home Assistant's Settings → System → General) when Skyfolk has one, else none; every everyday show on | Which shows play. `cultures`: the groups followed, now and in later releases: a calendar (`romania`, `france`, `germany`, `netherlands`, `portugal`, `serbia`, `sweden`, `uk`, `usa`) for all its holidays, or one half of it, `romania/national` or `romania/regional`; for example `[romania]` or `[france, germany/national]`; `[]` for none. `holidays`: single holidays switched by hand, e.g. `{ halloween-us: false, paques-fr: true }` (off inside a followed group, on outside). `everyday`: changes to the everyday shows, e.g. `{ snowman: false }`. Without `cultures`, a card with `holidays` or `everyday` entries (or the old `seasons:`) follows `romania`, 0.3.0's default. The visual editor writes this, and writes `cultures` down on every change it makes: the calendars in force, on a card without them the home's calendar (or `[]` when Skyfolk has none or no country is set). Only a new card from the card picker and "Reset all" leave `cultures` out, so the card follows its home. |
| `seasons` | none | The older way to turn single shows on or off by id, e.g. `seasons: { snowman: false }`; still read. Where `shows` names the same show, `shows` wins; the editor moves these into `shows` when it saves. |
| `breaks` | `false` | `false`: the shows play without a pause. `true`: a show plays for `play_minutes`, then rests for `break_minutes`. |
| `play_minutes` | `1` | With breaks: minutes a show keeps playing in one go, a whole number from 1 to 99. |
| `break_minutes` | `3` | With breaks: minutes of rest between two runs, a whole number from 1 to 99. |
| `puddles` | `true` | `false`: no puddles on the cards after rain (and no history request). With `sky: false` they are off unless `puddles: true` is written. |
| `seasonal_preview` | none | For trying things out: play this show whatever the date (`christmas-us`, `christmas-us:lead`, `halloween-us:after:1`). |
| `preview` | none | For trying things out: force the inputs, e.g. `preview: { condition: snowy, phase: night, temperature: -4, date: 2026-12-24 }`. Keys: `condition`, `phase`, `elevation`, `rising`, `temperature`, `humidity`, `wind_speed`, `band`, `date`, `puddles` (0–4), `noon` (the hour after solar noon), `last_phase` (`dusk` or `afternoon`: a day without a night), `sky` (`false` or `true`, over the `sky` option). |
| `versions` | none | The version of each setting chosen under a version above 1, written by the visual editor. When an update changes what a setting means, a value chosen under its old version has no effect (the new default applies) until you save in the editor. The sky's three strengths are at version 2 since 0.2.8 (whole percents; they were decimals before): when you set one by hand, give its entry too, e.g. `versions: { intensity: 2, phase_strength: 2 }`; nothing else needs one by hand. |

`seasonal_run` and `seasonal_pause` (the old rhythm) are no longer read:
the shows play without a pause unless you set `breaks: true`.

While a preview is active the strip shows a small PREVIEW tag. The developer
options and the card's methods are described in
[dev/DEVELOPER.md](../../dev/DEVELOPER.md).
