/*
 * Skyfolk – a Home Assistant dashboard card that paints a light, animated
 * sky behind the whole dashboard, matching the current weather, the
 * temperature (how it feels) and the time of day, and plays small pixel-art
 * shows on the dashboard cards around holidays. No video, no picture files,
 * no backend work: the host only serves this file and its show files; the sky
 * is painted once in the browser and then only moved (transform / opacity
 * only, so it is GPU-composited and cheap on phones). MIT licence.
 *
 * BUILT FILE: assembled by `npm run build` from src/
 * (dev/SEASONS.md). Do not edit it by hand; edit the sources and rebuild.
 *
 * The card itself is a one-line weather strip (condition · temperature ·
 * feels-like); tapping it opens the weather entity's more-info dialog.
 *
 * Resource: type JavaScript module. Install every .js file of the release
 *           in one folder (the calendar files, the show files, the visual
 *           editor and the self-test are loaded from next to this file). The Marketplace does that and adds
 *           its own cache tag; for a manual install use
 *           /local/skyfolk/skyfolk.js?v=N and bump N after every update
 *           (browsers cache the files).
 * Card:
 *   type: custom:skyfolk-card
 *   entity: weather.home              # optional; default: the first weather.* entity (alphabetical)
 *   sun: sun.sun                      # optional, default sun.sun (time of day)
 *   intensity: 100                    # optional, percent 30–150, speed/strength of the animation
 *   feels_like: true                  # optional; false = colour by the raw temperature
 *   band_strength: 100                # optional, percent 50–160, how far the temperature pushes the colours
 *   phase_strength: 100               # optional, percent 30–150, strength of the dawn/dusk tint
 *   bands:                            # optional upper bounds in °C (defaults shown)
 *     freezing: 0
 *     cold: 8
 *     cool: 16
 *     mild: 24
 *     warm: 30                        # above = hot
 *   seasonal: true                    # optional; false = no seasonal shows at all (master switch)
 *   shows:                            # optional; which shows play (the visual editor writes it)
 *     cultures: [romania]             #   groups followed: romania, romania/national, romania/regional (default: the home country's calendar, or none)
 *     holidays: { rusalii-ro: false } #   single holidays off or on by hand
 *     everyday: { snowman: false }    #   changes to the everyday shows (on by default)
 *   seasons:                          # optional; turn single seasons on or off by id
 *     craciun-ro: true                #   (the older form; shows: wins where both name one)
 *     snowman: false
 *   breaks: false                     # optional; true = rest between windows (default: continuous play)
 *   play_minutes: 1                   # optional 1–99 (whole), with breaks: minutes a show keeps looping
 *   break_minutes: 3                  # optional 1–99 (whole), with breaks: minutes of rest between those
 *   versions: { intensity: 2 }        # written by the editor for a setting above version 1; by hand with the sky's three strengths
 *
 * Sky = base(condition family) → temperature band mix → time-of-day mix.
 * Families: clear, partly, cloudy, rain, storm, snow, fog, exceptional.
 * Bands: freezing, cold, cool, mild, warm, hot (0.5 °C hysteresis).
 * Phases from sun.sun elevation/rising (or the sun computed from the home's location): night, dawn, morning, afternoon, dusk.
 *
 * The background is shown while this card is on screen and removed when the
 * user navigates away from the view, so other panels keep the normal theme.
 *
 * Seasonal shows: around some dates a short pixel-art show plays ABOVE the
 * cards (fixed overlays that taps pass through). A holiday is a small story
 * over several days in three parts: the lead-up (usually the 2 days before),
 * the day itself and the afterglow (usually the 2 days after); on any date
 * the actual day of a holiday wins over another's lead-up, and a lead-up over
 * another's afterglow. A date starts at solar midnight (the sun's lowest
 * point, from the sun entity's next_midnight, or the computed sun's), not at the clock's midnight,
 * so a night belongs to the day it began in. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show plays, in windows of a minute one after another; with `breaks: true`
 * it loops for `play_minutes`, then rests for `break_minutes`, and so on
 * while the card stays on screen; while nothing plays, a show that becomes
 * due (a new date, snow for the snowman) or a new part, day or time of day of
 * the show due brings the next look forward (with breaks, at most once a
 * minute after a show). One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Shows of this release, each in its own file next to this one
 * (skyfolk-show-<id>.js, loaded only when it is due; what each one plays is
 * on the first line of its code, "// <id>: …"):
 * {{SEASONS}}
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: craciun-ro      # play this season whatever the date; also
 *                                     #   :lead / :day / :after and a day index,
 *                                     #   e.g. craciun-ro:lead:1
 *   preview: { condition, phase, temperature, band, date, … }   # force inputs
 * From the page address: ?sf_preview=paste-ro:day:1,snowy,night,-5 or sf_season,
 *   sf_weather, sf_phase, sf_band, sf_temp, sf_date (sf_preview=off clears).
 * Card methods: setPreview({...}) / clearPreview(), playSeasonal(id?),
 *   runSelfTest() (also ?sf_selftest=1, &sf_season=<id> for one season;
 *   needs skyfolk-selftest.js next to this file).
 * Show ids: a holiday's is its name plus its country's code (craciun-ro,
 *   koningsdag-nl). The Romanian holidays' ids before 0.3.0 (christmas,
 *   paste, rusalii, …) still work everywhere an id is given, as their new ones.
 */
