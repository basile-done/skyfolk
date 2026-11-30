# Backlog

Open work for the card and its 18 shows. Decisions and rules are in `DECISIONS.md`.

This file is the ordered plan. Things users can see (bugs, show requests) also have a GitHub issue; such an entry carries the issue's number, for example `(#12)`, and the issue is closed in the commit that finishes the entry (`Fixes #12`).

## GitHub setup

- **When a collaborator is added:** change the "Gate main" ruleset to require 1 approval, and give the owner (repository admin) a bypass allowed only through pull requests. Collaborators then need the owner's review; the owner still merges their own work once "Skyfolk tests" passes. Today: 0 approvals and no bypass (`DECISIONS.md`, "Tests").

## Next

- **README animations:** short animations of a few shows for the README.
- **Name check:** trademark registers and domains for "Skyfolk" were not checked.
- **Live self-test on the Marketplace install:** 0.1.0 installs from the Marketplace by link; run the live self-test from the install folder (the self-test URL is unit-tested, not yet seen on a real install) and confirm the validation workflow passes on GitHub.
- **Show rhythm:** the loop runs continuously by default; a toggle turns pauses on, and then two timers (time on, time off) apply. Open: the option's name, the timers' defaults, how the editor shows them. (#10)
- **Visual editor** for the card (today YAML only). (#9) Show selection as decided in `DECISIONS.md`, "Choosing shows": a searchable checkbox list of all holidays with "check all", a second list of everyday shows, and a culture field that preselects its holidays. The stored shape (`shows:` with `cultures`, `holidays`, `everyday`) is decided too.
## Technical debt

- **Every holiday in every weather.** Remove the calendar bias from snow caps (the registry turns them on by default only in December to February; two summer seasons leave them off). Give every season a deliberate look in the full weather matrix (all condition families, all temperature bands, day and night). Make the conformance suite run every part of every season under each family and band. (#1)
- **A fallback for a time of day that never comes** (polar day, polar night). Parts that depend on a phase: Sânziene's night scenes, Anul Nou's rockets, Sf. Andrei's wolves and ghosts, Moș Nicolae filling the boots, Christmas on 24 Dec from dusk, Sf. Maria's quiet beat, Paște's egg hunt. Decide per holiday what plays when the phase is missing all day; add a test with a day of only night and a day of only daylight. (#2)
- **Phases from the sun's position** everywhere; check that nothing reads the clock.
- **Toolkit consolidation.** The same helpers exist several times inside season files (following an actor, frame drawing, snow stamps, breath puffs, card picking, four variants of a multi-actor card pass). Known faults in the copies: a wait that a scroll does not interrupt in two seasons; nested images in decoration boxes that may render soft; decorations that can outlive a date change.
- **Keep-clear zone, remaining gaps:** particles and glows are not counted by the check; a rotating rig must declare its reach and only the kite does; if the weather card sits lower on a dashboard, cards above it get no shows; on a one-row layout decorations do not show. (#3)
- **Followers that copy a leader's trail pop in under the strip.** Mărțișor's sheep (and Anul Nou's kids, built the same way) follow the points the leader passed, at full opacity from the first one. Under the keep-clear zone the leader's first points are its drop-in, which starts faded out right under the weather strip, so each follower appears there at once instead of fading in (measured: the sheep show at opacity 1 at y 140, just under the strip, at 1280×800). Fade each follower in with the leader's opacity at that point, or start its trail where the leader has landed. (#13)
- **Browser tests sensitive to machine load** (a dialog test, one conformance cleanup and the snow-caps suite have each failed once in a group run); they pass alone. The Sf. Maria afterglow test was not load: the sailor's route began on the top-most cards, which on the mock carried no bunting, so the first takedown came only in a later pass (about 18 s, or 40 s and more, past the test's 30 s wait). The sailor now starts on a card with bunting, and the first pass takes it down.
- **Sf. Andrei's header comment is wrong:** it says 2 Dec usually plays the afterglow. With 1 Decembrie switched on, neither 1 nor 2 Dec plays Sf. Andrei (see `DECISIONS.md`, "Calendar").

## Review backlog, in fix order

1. **Readable headline moments.** Anul Nou's fireworks (faint, rare); 1 Decembrie's fly-past and bursts (tiny, one colour seen); Boboteaza's river and dive (about 14 px tall); Ignat's victory lap (about 3.6 s after a 20–28 s chase); 8 Martie's wind petals and closed tulip (too like the open one); Dragobete's eggs (about 6 px) and snowdrops; Mărțișor's snowdrops (read as green tufts); 1 Iunie's hopscotch digits; the Capra's head (reads as a horse); Sânziene's night fairies and fireflies on white cards; Florii's swallows, bee and violet; Sf. Maria's lighthouse beam. (#4)
2. **Weather variants that deliver, or new labels.** Not seen in review stills: Sf. Maria "full sails" and "towed" (no rope); Rusalii "mopped brows", "bells first" and the duck; Boboteaza "thicker ice", "relieved swimmers", the mug, "icicles melt"; Anul Nou wind on confetti and the rain fizzle; 8 Martie snow hats and the hidden bouquet; Paște fog bump and wind ears; Sf. Ilie fog, snow and the fair-weather chariot (and the chariot has no rider); Mărțișor "eight coats" on 1 Mar and the wind cue; Dragobete's twig; the slip on ice at Christmas; Sf. Andrei's wolf tracks, breath puffs, wave and sowing; Moș Nicolae's lead-up. Check each in the code first. Pairs of days that look the same: 2 and 3 Jan, 10 and 11 Mar, 4 and 5 Jan, the Christmas tree on 22–24 Dec. (#5)
3. **Placement glitches.** Dragobete's nest floating under a card in rain; 1 Iunie's stuck kite with a detached tail; Rusalii's troupe over card faces at phone width and a ghost figure in fog; Paște's hare overhanging a card corner; Boboteaza's swimmers in mid-air at night and lantern glows on a fog morning; items straddling card gaps (8 Martie's drawing, Anul Nou's clock, Mărțișor's nest); bunting across stacked inner cards at phone width. (#6)
4. **Characters on second-row cards overlap the bottom of the first-row cards** (a consequence of the keep-clear zone). Judge on a real dashboard. (#7)
5. **Taste, small.** Ignat's dream bubble: the dark silhouette reads slightly ominous; soften.
6. **Moș Nicolae, 4 Dec:** after the polishing action the boots should look shiny and stay shiny. (#8)
7. **Christmas tree on 25 Dec.** The finished tree stays on Christmas Day, with unopened gifts beside it; the wrappings of 26–28 Dec lie where the gifts stood. Today `plan()` gives the day no decorations and `keeper()` removes the lead-up's when the day starts. The shared Santa and snow-caps suites and the self-test must accept decorations on the day. The tree's lights keep their rule: a soft glow at dusk, at night and in fog.
8. **Paște's night hunt by lantern.** At night on Easter Monday and Tuesday the hare hunts by lantern: slowly, one or two eggs a window, led by the eggs' glow; then he puts the lantern down and sleeps by his basket, as today, until the window ends. The hen and the lamb stay asleep. The lantern is the shared soft glow and never flickers. No lantern on Saturday or Sunday night (nothing that could be read as the night service's light). This also settles Paște's line in "A fallback for a time of day that never comes" (#2): a day of only night still has a hunt.

## Features

- **Lying snow should count.** Weather integrations can expose a snow accumulation value while snow lies on the ground; use it so snow caps (and the snowman) hold when nothing is falling. Open: where the value lives across integrations, an optional setting, what each show does with "snow on the ground, nothing falling". (#11)
- **Rain show** (#15): an everyday show for rainy days without a holiday, like the snowman. It needs only the current condition the card already reads.
- **Puddles after rain** (#17): puddles on the card tops after rain that dry up over time, the way snow caps stay after snowing and snowmen melt. They must stay after the rain stops, so they need a different weather input, like lying snow (#11): which value says "it rained recently", how long puddles last, whether temperature or sun dry them faster.
- **Fireflies** (#16): an everyday show for clear, warm nights, read from conditions rather than the calendar (clear sky, night by the sun's elevation, a warm temperature band); a soft, slow glow that never flashes.
- **Calendars for other cultures and regions,** and community packs. (#12)
- **Calendar files per culture,** once the calendar facts in the core
  pass 30 KB; a holiday picked outside the chosen cultures (with #9).
- **Install size at scale:** every install downloads every show file;
  revisit before about 300 shows (packs as separate repositories).
- **Optional:** minify the shipped files.
- **Optional, undecided:** moon phase in the sky; zodiac sign of the date.
- **Birthdays and family occasions:** other projects have them; not decided here.

## Tests

- **More screen widths:** 4K and 6K widths for big monitors; 720 and 1080 for small table-top screens. Today: 1280 px and 390 px. Open: exact viewports, portrait, pixel ratio, what to assert (paths across many card columns, flyby speed, sprite readability, the keep-clear zone, sky performance over that area).
- **Safari and iPhone, and a kiosk tablet,** are covered only by the live self-test.
- **Privacy check, remaining gaps** (`tools/privacy-check.sh`): a GIF frame larger than its header; new or changed `docs/images/*.png` pass at any size and skip the raw scan; compressed PNG text chunks (zTXt, compressed iTXt) are not read (block such files instead); UTF-32 and fake UTF-16 pass unread; a `diff` attribute hides binaries from the numstat test (detect NUL from the blob); a binary without NUL early counts as text; an approved path also skips its text scan; the e-mail exemption for `@media`-like tokens is too wide; tree-only UTF-16 without NUL; `kind()` fails open if `git cat-file` fails; a file-to-symlink change blocks falsely; very long single lines are slow. Tests: tell a crash (exit 2) from a block; add GIF, zTXt, truncated-image and count-check cases; the hook test file takes about 2.5 min on Windows.
