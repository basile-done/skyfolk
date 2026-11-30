/*
 * Skyfolk – a Home Assistant dashboard card that paints a light, CSS-only
 * animated sky behind the whole dashboard, matching the current weather, the
 * temperature (how it feels) and the time of day, and plays small pixel-art
 * shows on the dashboard cards around holidays. No video, no images, no
 * backend work: the host only serves this file and its show files; the
 * animation runs in the browser (transform / opacity only, so it is
 * GPU-composited and cheap on phones). MIT licence.
 *
 * BUILT FILE: assembled by `npm run build` from src/
 * (dev/SEASONS.md). Do not edit it by hand; edit the sources and rebuild.
 *
 * The card itself is a one-line weather strip (condition · temperature ·
 * feels-like); tapping it opens the weather entity's more-info dialog.
 *
 * Resource: type JavaScript module. Install every .js file of the release
 *           in one folder (the show files and the self-test are loaded
 *           from next to this file). The Marketplace does that and adds
 *           its own cache tag; for a manual install use
 *           /local/skyfolk/skyfolk.js?v=N and bump N after every update
 *           (browsers cache the files).
 * Card:
 *   type: custom:skyfolk-card
 *   entity: weather.home              # optional; default: the first weather.* entity (alphabetical)
 *   sun: sun.sun                      # optional, default sun.sun (time of day)
 *   intensity: 1                      # optional 0.3–1.5, speed/strength of the animation
 *   feels_like: true                  # optional; false = colour by the raw temperature
 *   band_strength: 1                  # optional 0.5–1.6, how far the temperature pushes the colours
 *   phase_strength: 1                 # optional 0.3–1.5, strength of the dawn/dusk tint
 *   bands:                            # optional upper bounds in °C (defaults shown)
 *     freezing: 0
 *     cold: 8
 *     cool: 16
 *     mild: 24
 *     warm: 30                        # above = hot
 *   seasonal: true                    # optional; false = no seasonal shows at all (master switch)
 *   seasons:                          # optional; turn single seasons on or off by id
 *     christmas: true                 #   (every season below is on by default)
 *     snowman: false
 *   seasonal_run: 1                   # optional 0.25–10, minutes a show keeps looping
 *   seasonal_pause: 3                 # optional 0.5–240, minutes of rest between those
 *
 * Sky = base(condition family) → temperature band mix → time-of-day mix.
 * Families: clear, partly, cloudy, rain, storm, snow, fog, exceptional.
 * Bands: freezing, cold, cool, mild, warm, hot (0.5 °C hysteresis).
 * Phases from sun.sun elevation/rising: night, dawn, morning, afternoon, dusk.
 *
 * The background is shown while this card is on screen and removed when the
 * user navigates away from the view, so other panels keep the normal theme.
 *
 * Seasonal shows: around some dates a short pixel-art show plays ABOVE the
 * cards (fixed overlays that taps pass through). A holiday is a small story
 * over several days in three parts: the lead-up (usually the 2 days before),
 * the day itself and the afterglow (usually the 2 days after); on any date
 * the actual day of a holiday wins over another's lead-up, and a lead-up over
 * another's afterglow. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show loops for `seasonal_run` minutes, then rests for `seasonal_pause`
 * minutes, and so on while the card stays on screen. One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Shows of this release, each in its own file next to this one
 * (skyfolk-show-<id>.js, loaded only when it is due; what each one plays is
 * on its first line):
 * {{SEASONS}}
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (see dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: christmas       # play this season whatever the date; also
 *                                     #   christmas:lead / :day / :after and a day
 *                                     #   index, e.g. christmas:lead:1
 *   preview:                          # force inputs; unset keys follow the entities
 *     condition: snowy                # any weather state (sunny, clear-night, rainy, …)
 *     phase: dusk                     # night | dawn | morning | afternoon | dusk
 *     elevation: 3                    # or raw sun elevation (°) + rising: true/false
 *     temperature: -4                 # in the weather entity's units, like humidity
 *     humidity: 80                    #   and wind_speed (they drive feels-like)
 *     wind_speed: 20
 *     band: freezing                  # or force the temperature band directly
 *     date: 2026-12-24                # date used for seasons (YYYY-MM-DD)
 * While a preview is active the strip shows a small "preview" tag.
 * Preview from the page address (tablets, phones: no console needed):
 *   ?sf_preview=paste:day:1,snowy,night,-5   (or #sf_preview=…; HA may rewrite
 *   the query) comma-separated, any order: one season spec (as
 *   seasonal_preview), a condition, a phase, a band, a number (temperature in
 *   the entity's unit), a date YYYY-MM-DD, `force` (play even with reduced
 *   motion, this page only); `sf_preview=off` alone clears. Also as separate
 *   parameters: sf_season, sf_weather, sf_phase, sf_band, sf_temp, sf_date,
 *   sf_motion=force. Wins over setPreview() and the YAML, key by key, on every
 *   card of the page; remembered for the page's lifetime (view changes drop
 *   the query), never stored: a reload without it is back to normal. The tag
 *   then shows the spec ("PREVIEW paste:day:1 · snowy · night · -5°").
 *   Ignored while sf_selftest is in the address. Unknown tokens: console.warn.
 * Methods on the card element:
 *   setPreview({...}) / clearPreview()  same keys as `preview:`, wins over the YAML
 *                                       while set; null or {} clears
 *   playSeasonal(id?)                   start a show's active window now (ends a
 *                                       pause): that season (same syntax as
 *                                       seasonal_preview), else the
 *                                       seasonal_preview one, else the one active
 *                                       on the effective date; Promise → true once
 *                                       the window has played, false if none
 *   runSelfTest()                       live check of this dashboard (also with
 *                                       ?sf_selftest=1 in the URL, &sf_season=<id>
 *                                       for one season); needs
 *                                       skyfolk-selftest.js next to
 *                                       this file (see tests/README.md)
 */
