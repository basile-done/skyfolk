// my-holiday: <one line for the header comment: the dates and what plays in each part>
//
// TEMPLATE, NOT SHIPPED (the build skips files starting with "_"). Copy it to
// seasons/<id>.js, rename every "my-holiday" to your id (= the file name:
// lowercase letters, digits, hyphens) and replace the first line: the build
// puts its summary into the header comment of dist/skyfolk.js.
// Full guide: dev/SEASONS.md. Your branch adds exactly five files:
//   src/seasons/<id>.js         this file
//   tests/unit/seasons/<id>.test.mjs               the story's pure logic
//   tests/browser/seasons/<id>.test.mjs            the story on the mock dashboard
//   src/about/<id>.json                            its text for the "what's on today" card
//   tools/links/<id>.txt                           its review links (format: tools/README.md)
// The generic conformance suite runs against your season automatically.
//
// This file is wrapped in a block by the build, so the names you declare here
// (const ART, function walk, …) are yours alone; another season may use the
// same names. Everything shared is already in scope: the toolkit (cardPass,
// flyby, dropOnCards, puff, LOOKS), pixel art (PAL, fr, paint, lazyArt,
// UMBRELLA, tint for one cast in other clothes), the calendar (DATE, DAY),
// DECOR / CAPS, defineSeason, and the helper families (dev/SEASONS.md, "The
// toolkit"): before writing a small helper, look there first (a decoration
// still standing, set to another frame: propLive, propSet; what the date has
// seen: diaryOf, diaryMark; a follower's pose: trailPose; a visit to a card:
// routeToCard, routeStepIn, routeStepOut). Do not change shared files: if you need a
// new shared helper, write it here first and say so in your report; the
// reviewer promotes it.
//
// Rules (dev/SEASONS.md has the reasons):
//   - The host stays idle: no Home Assistant calls, no fetch, no storage,
//     no timers or listeners outside `run` (they would outlive the window).
//   - Original pixel art only, embedded below as rows of palette characters.
//     Always a character, and nothing controversial or insulting. Religious
//     and traditional figures and pageant roles that are part of how the day
//     is celebrated are in scope, drawn respectfully; the rite is not acted
//     out. A stand-in only where a figure would offend, mock or be contested,
//     never mistakable for it. No copyrighted characters, no flag but the
//     show's own country's (one exception: docs/DECISIONS.md), no real people.
//   - Tell a different beat in lead / day / after; keep the spirit of the
//     holiday rather than a one-day doodle.
//   - Animate transform and opacity only. Card-tied things go through
//     cardPass / dropOnCards / run.decorate (they follow the scrolling rule
//     for you); things fixed to the screen use paths in vw/vh (flyby).

// ---- art: one string per pixel row, one character per pixel ("." = clear).
// Colours: the shared PAL (r red, d dark red, w off-white, s skin, k dark,
// y yellow, b brown, l light brown, a dark brown, u blue, v light blue,
// g pale blue, n white, e green; "o" is the outline paint() adds). Extra
// colours: a palette of your own on top of PAL.
const MY_PAL = { ...PAL, p: "#c77dff" };
// A 10 × 12 character: 4 walk frames (0–3), a jump frame (4) and a slip
// frame (5), as cardPass expects by default (see `frames` there to change).
const BODY = ["...pppp...", "..pppppp..", "..psspss..", "..ssssss..", "...ssss...", "..pppppp..", ".pppppppp.", ".s.pppp.s.", "...pppp...", "...p..p..."];
const STEP = ["..p....p..", ".kk....kk."];
const MY_CHARACTER = [
  [...BODY, ...STEP], [...BODY, "...p..p...", "...kk.kk.."], [...BODY, ...STEP], [...BODY, "...p..p...", "...kk.kk.."],
  [...fr(BODY, { 7: "s..pppp..s" }), "..p....p..", "..k....k.."], // jump: arms up
  [...fr(BODY, { 7: "ss.pppp.ss" }), ".p......p.", "kk......kk"], // slip: arms out
];
// Every sprite of the season: { frames, scale = 2, ring = true (outline), pal = PAL }.
const ART = { hero: { frames: MY_CHARACTER, pal: MY_PAL } };
const sprites = lazyArt(ART); // painted once, the first time the season plays

// ---- the story: one sequence per call; the scheduler repeats it for the
// window (a minute, or play_minutes with breaks). ctx: the weather (family, band, phase,
// temperature, feelsLike, dark, condition, date) and the beat (part:
// "lead" | "day" | "after", dayIndex, partDays, daysToDay, daysFromDay).
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx); // umbrella in rain, glow at night, slip on ice…
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1; // alternate the side, so the loop does not look like a replay
  if (ctx.part === "lead") {
    // the lead-up: e.g. preparations, a countdown (ctx.daysToDay days to go)
    if (await run.settle(1500)) await cardPass(run, { sprite: S.hero, name: "hero", side, look, dress: (el) => LOOKS.dress(run, el, look, { glow: 90 }) });
  } else if (ctx.part === "day") {
    // the day itself: the main beat
    if (await run.settle(1500)) await cardPass(run, { sprite: S.hero, name: "hero", side, look });
  } else {
    // the afterglow: something quieter (ctx.daysFromDay days after), here a slow stroll
    if (await run.settle(1500)) await cardPass(run, { sprite: S.hero, name: "hero", side, look, speed: 45 });
  }
  // Every part must show something (the conformance suite checks it).
  // Always end a sequence promptly when run.sleep / run.move resolve false.
}

defineSeason({
  id: "my-holiday",
  name: "My holiday",
  since: "0.2.8", // the release this show first ships in (dev/SEASONS.md, "since")
  // version: 2, // the show's own version, raised by the commit hook when the show changes; no line is version 1 (dev/SEASONS.md, "version")
  // aka: ["Other name"], // other names it is known by in its own country's language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"], // the calendars that preselect it (keys of CULTURES in core/80-seasons.js)
  date: DATE.fixed(6, 15), // or DATE.fixed(12, 31, 1, 1), DATE.orthodoxEaster(-7), DATE.nthWeekday(5, 0, 2), …
  region: "nationwide", // where it is kept: "nationwide", or the regions by name, broadest first: ["Muntenia", "Dobrogea"]
  parts: { lead: { days: 2 }, after: { days: 2 } }, // defaults; { day: { phases: ["dusk", "night"] } } limits a part to those phases
  // defaultOn: true,      // only for a holiday that names no culture: on unless the card says shows: { holidays: { my-holiday: false } }
  // snowCaps: false,      // caps on the cards while it snows (default: true, whatever the date; off only if your own scene covers the card tops)
  play,
  art: ART,
  // What the live self-test (?sf_selftest=1&sf_season=my-holiday) and the
  // conformance suite look for; keep the selectors in step with `name`s above.
  selftest: {
    part: "day",
    // weather: { condition: "snowy" },   // forced for the test run, if the story needs it
    // caps: true,                         // expect snow caps (needs snowy weather and snowCaps)
    actor: { name: "the hero", select: '[data-sf-actor="hero"]' },
    // flyby: { name: "the balloon", select: '[data-sf-actor="balloon"]' },
    // decor: { name: "garlands", id: "garlands", min: 1 },
  },
  internals: { ART, MY_CHARACTER }, // for your unit tests: __test.season("my-holiday").internals
});
