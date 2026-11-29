# Changelog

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
