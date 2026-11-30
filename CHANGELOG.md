# Changelog

## Unreleased

**Manual installs: copy every `.js` file of the release, now including
`skyfolk-editor.js`.** Without it the card works as before, and its editor
says that it could not be loaded.

- A visual editor (#9): add the card from the card picker and set it up
  without YAML. The weather entity, the shows (a switch for all of them, the
  calendars, a searchable list of every holiday with its next date and its
  lead-up and afterglow days, the everyday shows), the show rhythm, the
  sky's sliders and the sun entity. A holiday's ▶ button plays it on the
  dashboard once the dialog is closed. The editor is a file of its own,
  loaded only when somebody opens the card's editor: dashboards do not
  download it. It makes no request to Home Assistant and stores nothing.
- New option `shows:` (`cultures`, `holidays`, `everyday`), which the editor
  writes: the calendars whose holidays play, and only the changes to them.
  A card without it plays what it played before (the Romanian calendar).
  `seasons:` keeps working; the editor moves it into `shows:` when it saves.
  A malformed `shows:` now gives a clear error instead of being ignored.
- The card picker entry links the documentation.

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
