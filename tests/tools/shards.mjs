// Splits the browser suite into shards for the CI workflow
// (.github/workflows/tests.yml) and the local full run
// (tests/tools/full-run.mjs), balanced by expected duration.
//
//   node tests/tools/shards.mjs                       # print the CI plan (40 shards), and both plans' longest shard and total
//   node tests/tools/shards.mjs --count 32            # the plan for another count
//   node tests/tools/shards.mjs --add-shows tables    # as if the shows the tables name but this branch has not came (a dry run)
//   node tests/tools/shards.mjs --extra-shows 16:250  # as if 16 made-up shows came, each 250 s (a dry run)
//   node tests/tools/shards.mjs --run 3/40            # run shard 3 of 40 (npm run test:shard -- 3/40)
//   node tests/tools/shards.mjs --run 3/40 --quiet    # the same, printing the totals and each failure only (or SF_QUIET=1)
//
// The work is every tests/browser/**/*.test.mjs file, except that the files
// that loop over every show are split by show (SPLIT below: the two
// conformance files, keep-clear-shows.test.mjs and phases.test.mjs): a
// shard that gets shows runs those files with SF_SEASON=<its shows>
// (tests/browser/lib/split.mjs), and the tests of phases not about one show
// run in one shard (SF_SHARED). Every other file goes to exactly one shard.
// Files and shows are found on disk, so a new one is never left out; one
// missing from the timing tables below gets a default estimate. An entry
// for a file or show this branch does not have is ignored (the tables are
// measured where more shows exist; they apply once those are merged). The
// tables come from a full run: node tests/tools/timings.mjs <its folder>
// prints them refreshed.
//
// Each shard runs its files two at a time (--test-concurrency, laneCount:
// 2, or 1 for a shard of one file, so no lane waits idle), so its
// time is estimated as two lanes: files longest first, each on the lane that
// is free first, each file START seconds more than its tests (its browser,
// its page), and SHARD_START seconds once for the shard (December 2026: this
// model's error on a measured run was a median of +3%, at most +12%). Units
// (a file, one show of every split file, or the shared tests of a split
// file) are placed longest first on the shard whose estimate stays the
// lowest, ties to an empty shard, then to the lower shard number: the plan depends only on the file
// list, the show lists and the tables.
//
// The counts (chosen by the maintainer, 24 December 2026): CI_COUNT (40) is
// the workflow's matrix; GitHub Actions starts 20 jobs at once on the Free
// plan, so the 40 run in two rounds, each job about half as long as with 20
// and as quickly rerun. LOCAL_COUNT is the local full run's (full-run.mjs),
// 40 at a time (LOCAL_JOBS): localCount() counts the units, so every shard
// holds one file or one show, none is empty, a failure is rerun alone in
// minutes, and no number needs raising when shows come. The plan works for
// any count: new files and shows are placed by it, nothing is planned by hand.
// The limit is the shard's timeout, SHARD_MINUTES (55, timeout-minutes in
// the workflow): tests/unit/shards.test.mjs fails when the CI plan's longest
// estimate, raised by MARGIN (the model's worst error), passes it, with the
// shows here and with the ones the tables name (--add-shows tables), and
// reports when that estimate passes WARN_MINUTES (25), so growth shows
// early. shardsFor() is the fewest shards that stay within the limit.
//
// --run builds the test builds (tests/.build/) first, unless SF_PREBUILT=1
// says they are built already: the local full run builds them once before
// any shard starts and sets it, so no shard and no test file builds again
// (lib/browser.mjs).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { seasonFiles, FIXTURE_SEASONS, writeTestBuilds } from "../../dev/build.mjs";
import { CI } from "./ci-config.mjs";
import { quietArgs, wantsQuiet } from "./quiet.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BROWSER_DIR = path.join(ROOT, "tests", "browser");
export const CONFORMANCE = ["conformance-parts.test.mjs", "conformance-rules.test.mjs"];
// CI_COUNT and SHARD_MINUTES are set in tests/ci-config.json (browser.shards,
// browser.shardMinutes), like the unit job's
export const CI_COUNT = CI.browser.shards;
// a shard's timeout (the workflow's timeout-minutes), the model's worst
// error, and the CI plan's longest estimate past which the unit test reports
export const SHARD_MINUTES = CI.browser.shardMinutes, MARGIN = 1.12, WARN_MINUTES = 25;
// seconds a file adds to its tests' own time, and a shard to its files'
export const START = 30, SHARD_START = 60;

// Seconds per file: its tests' own time, from a full local run (Node 24,
// --test-concurrency=2; 5 December 2026, 76 shows, the 16 Portuguese ones
// included: their entries apply once they are merged). Rough is fine: they
// only balance the shards. tv.test.mjs: the whole file alone, 12 December
// 2026, its shows two at a time (352 s with its 6× CPU throttling: 322 s
// here plus START), until a full run measures it. Not here: whats-on.test.mjs and
// open-page.test.mjs (measured at 2 s, which cannot be their real time: the
// default DEFAULT_FILE applies), and the files split by show (SPLIT).
// demo.test.mjs and demo-screens.test.mjs: timed alone (7 December 2026),
// after the demo's screen sizes, dark theme and headings were added.
export const FILE_SECONDS = {
  "caps.test.mjs": 23, "demo.test.mjs": 135, "demo-screens.test.mjs": 155, "dev-build.test.mjs": 49, "dialogs.test.mjs": 29,
  "cross-fade.test.mjs": 9, "dialog-preview.test.mjs": 165, "editor.test.mjs": 46, "eggs.test.mjs": 104, "embers.test.mjs": 15, "fallback.test.mjs": 30,
  "fireworks.test.mjs": 85, "keep-clear.test.mjs": 88, "looks.test.mjs": 76, "midnight.test.mjs": 33,
  "no-sky.test.mjs": 5, // timed alone (8 December 2026)
  "phases-sequences.test.mjs": 159, "puddles.test.mjs": 123, "render.test.mjs": 6, "santa.test.mjs": 77,
  "schedule.test.mjs": 237, "screens.test.mjs": 287, "scroll.test.mjs": 115, "seasons/a-festa-pt.test.mjs": 349,
  "seasons/sinterklaas-nl.test.mjs": 250, "seasons/ijsheiligen-nl.test.mjs": 250, "seasons/bevrijdingsdag-nl.test.mjs": 199, "seasons/carnaval-nl.test.mjs": 250, "seasons/vierdaagse-nl.test.mjs": 213, "seasons/paasvuren-nl.test.mjs": 226, "seasons/een-april-brielle-nl.test.mjs": 209, "seasons/luilak-nl.test.mjs": 295, "seasons/bloemencorso-zundert-nl.test.mjs": 210, "seasons/bloemencorso-bollenstreek-nl.test.mjs": 250,
  "seasons/anul-nou-ro.test.mjs": 77, "seasons/armindeni-ro.test.mjs": 175, "seasons/boboteaza-ro.test.mjs": 97,
  "seasons/bozic-rs.test.mjs": 171, "seasons/caloianul-ro.test.mjs": 194, "seasons/caretos-pt.test.mjs": 254,
  "seasons/chandeleur-fr.test.mjs": 197, "seasons/christmas-us.test.mjs": 44, "seasons/craciun-ro.test.mjs": 119,
  "seasons/cucii-ro.test.mjs": 151, "seasons/dauwtrappen-nl.test.mjs": 150, "seasons/dia-da-espiga-pt.test.mjs": 281,
  "seasons/dierendag-nl.test.mjs": 91, "seasons/dragobete-ro.test.mjs": 73, "seasons/driekoningen-nl.test.mjs": 105, "seasons/easter-us.test.mjs": 154,
  "seasons/festa-da-coca-pt.test.mjs": 346, "seasons/fete-de-la-musique-fr.test.mjs": 84,
  "seasons/fireflies.test.mjs": 262, "seasons/florii-ro.test.mjs": 119, "seasons/fogaceiras-pt.test.mjs": 210,
  "seasons/groundhog-day-us.test.mjs": 110, "seasons/halloween-us.test.mjs": 30, "seasons/ignat-ro.test.mjs": 77,
  "seasons/independence-day-us.test.mjs": 78, "seasons/jour-de-l-an-fr.test.mjs": 84,
  "seasons/junii-brasovului-ro.test.mjs": 232, "seasons/karneval-de.test.mjs": 346, "seasons/kerst-nl.test.mjs": 34,
  "seasons/koningsdag-nl.test.mjs": 97, "seasons/lazarelul-ro.test.mjs": 115, "seasons/leidens-ontzet-nl.test.mjs": 180, "seasons/madeiro-pt.test.mjs": 249, "seasons/midwinterhoorn-nl.test.mjs": 235,
  "seasons/maias-pt.test.mjs": 194, "seasons/maios-pt.test.mjs": 314, "seasons/martinstag-de.test.mjs": 171,
  "seasons/martisor-ro.test.mjs": 152, "seasons/maslenita-ro.test.mjs": 146, "seasons/mos-nicolae-ro.test.mjs": 37,
  "seasons/natal-pt.test.mjs": 150, "seasons/new-year-us.test.mjs": 128, "seasons/nicolinas-pt.test.mjs": 182, "seasons/noel-fr.test.mjs": 53,
  "seasons/nova-godina-rs.test.mjs": 84, "seasons/opt-martie-ro.test.mjs": 99, "seasons/ostern-de.test.mjs": 140,
  "seasons/oud-en-nieuw-nl.test.mjs": 65, "seasons/pao-por-deus-pt.test.mjs": 253,
  "seasons/paparuda-ro.test.mjs": 180, "seasons/paques-fr.test.mjs": 154, "seasons/pascoa-pt.test.mjs": 200, "seasons/pasen-nl.test.mjs": 212, "seasons/passagem-de-ano-pt.test.mjs": 150,
  "seasons/paste-ro.test.mjs": 97, "seasons/poisson-d-avril-fr.test.mjs": 236, "seasons/premier-mai-fr.test.mjs": 131,
  "seasons/prvi-maj-rs.test.mjs": 167, "seasons/quatorze-juillet-fr.test.mjs": 157,
  "seasons/reis-pt.test.mjs": 508, "seasons/rusalii-ro.test.mjs": 75, "seasons/sambra-oilor-ro.test.mjs": 189,
  "seasons/santo-amaro-pt.test.mjs": 200, "seasons/santo-antonio-pt.test.mjs": 233, "seasons/sanziene-ro.test.mjs": 94, "seasons/sao-joao-pt.test.mjs": 654,
  "seasons/sao-martinho-pt.test.mjs": 282, "seasons/senhora-da-agonia-pt.test.mjs": 303,
  "seasons/sf-andrei-ro.test.mjs": 98, "seasons/sf-ilie-ro.test.mjs": 137, "seasons/sf-maria-ro.test.mjs": 103,
  "seasons/siebenschlaefer-de.test.mjs": 274, "seasons/silvester-de.test.mjs": 92, "seasons/snowman.test.mjs": 52,
  "seasons/sretenje-rs.test.mjs": 203, "seasons/tanjaua-ro.test.mjs": 140, "seasons/thanksgiving-us.test.mjs": 172,
  "seasons/unu-iunie-ro.test.mjs": 77, "seasons/vaskrs-rs.test.mjs": 173,
  "seasons/vinte-e-cinco-de-abril-pt.test.mjs": 172, "seasons/weihnachten-de.test.mjs": 47,
  "seasons/ziua-nationala-ro.test.mjs": 69, "selftest-real-ha.test.mjs": 101, "selftest.test.mjs": 126,
  "show-files.test.mjs": 88, "sleigh-gifts.test.mjs": 78, "sleigh.test.mjs": 82, "teardown.test.mjs": 70,
  "tree.test.mjs": 22, "tv.test.mjs": 322, "url-preview.test.mjs": 39,
  "seasons/nikoljdan-rs.test.mjs": 200, "seasons/djurdjevdan-rs.test.mjs": 200, "seasons/vrbica-rs.test.mjs": 200,
  "seasons/sveti-sava-rs.test.mjs": 150, "seasons/espirito-santo-pt.test.mjs": 200,
  "seasons/hanukkah-us.test.mjs": 200, "seasons/lunar-new-year-us.test.mjs": 200, "seasons/ramazanski-bajram-novi-pazar-rs.test.mjs": 200,
  "seasons/three-kings-day-us.test.mjs": 200, "seasons/farolitos-us.test.mjs": 130,
  "seasons/lei-day-us.test.mjs": 200,
  "seasons/vogelhochzeit-de.test.mjs": 50, "seasons/fastnacht-de.test.mjs": 220,
  "seasons/biikebrennen-de.test.mjs": 200, "seasons/funkenfeuer-de.test.mjs": 200, "seasons/osterbrunnen-de.test.mjs": 200, "seasons/osterraederlauf-de.test.mjs": 200, "seasons/erster-mai-de.test.mjs": 200, "seasons/vatertag-de.test.mjs": 200,
  "seasons/fronleichnam-de.test.mjs": 200, "seasons/friedensfest-de.test.mjs": 200,
  "seasons/mariae-himmelfahrt-de.test.mjs": 200, "seasons/erntedank-de.test.mjs": 200, "seasons/leonhardifahrt-de.test.mjs": 200, "seasons/rummelpottlaufen-de.test.mjs": 200, "seasons/sternsinger-de.test.mjs": 200, "seasons/nikolaus-de.test.mjs": 200,
  "seasons/sommertagszug-de.test.mjs": 200, "seasons/geissbock-de.test.mjs": 200, "seasons/brunnenfest-de.test.mjs": 200, "seasons/schwoermontag-de.test.mjs": 200, "seasons/lambertusfest-de.test.mjs": 200, "seasons/festzug-muenchen-de.test.mjs": 200,
  "seasons/kirchweih-de.test.mjs": 200, "seasons/martensmann-de.test.mjs": 200, "seasons/martinisingen-de.test.mjs": 200, "seasons/wolfauslassen-de.test.mjs": 200, "seasons/advent-de.test.mjs": 200,
  // The US shows of 0.3.4: four measured alone (tests/tools/timings.mjs, 24 December 2026), estimates for
  // the rest until a full run measures them.
  "seasons/arbor-day-us.test.mjs": 200, "seasons/mothers-day-us.test.mjs": 200, "seasons/patriots-day-us.test.mjs": 200, "seasons/st-urhos-day-us.test.mjs": 200, "seasons/paczki-day-us.test.mjs": 190, "seasons/pork-and-sauerkraut-us.test.mjs": 200,
  "seasons/boys-day-us.test.mjs": 50, "seasons/st-lucia-day-us.test.mjs": 200, "seasons/diwali-us.test.mjs": 125, "seasons/eid-al-fitr-us.test.mjs": 200, "seasons/epiphany-us.test.mjs": 200, "seasons/juneteenth-us.test.mjs": 200,
  "seasons/kwanzaa-us.test.mjs": 200, "seasons/memorial-day-us.test.mjs": 595, "seasons/mid-autumn-us.test.mjs": 200, "seasons/mummers-us.test.mjs": 200, "seasons/pioneer-day-us.test.mjs": 200, "seasons/slaviq-us.test.mjs": 200,
  // The UK shows of 0.3.4: seven timed alone (25 December 2026, the file's time less START), estimates for
  // the rest until a full run measures them.
  "seasons/braemar-gathering-gb.test.mjs": 200, "seasons/calennig-gb.test.mjs": 189, "seasons/christmas-gb.test.mjs": 92, "seasons/easter-gb.test.mjs": 360,
  "seasons/halloween-gb.test.mjs": 200, "seasons/hogmanay-gb.test.mjs": 200, "seasons/horn-dance-gb.test.mjs": 101, "seasons/may-day-gb.test.mjs": 115,
  "seasons/notting-hill-carnival-gb.test.mjs": 200, "seasons/obby-oss-gb.test.mjs": 200, "seasons/pancake-day-gb.test.mjs": 315, "seasons/stir-up-sunday-gb.test.mjs": 200,
  "seasons/up-helly-aa-gb.test.mjs": 618, "seasons/wassail-gb.test.mjs": 200,
  // The French shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "seasons/braderie-de-lille-fr.test.mjs": 200, "seasons/carnaval-de-dunkerque-fr.test.mjs": 200, "seasons/epiphanie-fr.test.mjs": 200, "seasons/fet-kaf-fr.test.mjs": 200,
  "seasons/fete-des-lumieres-fr.test.mjs": 200, "seasons/flamme-du-canigou-fr.test.mjs": 200, "seasons/gayant-fr.test.mjs": 200, "seasons/matarii-i-nia-fr.test.mjs": 200,
  "seasons/mi-careme-fr.test.mjs": 200, "seasons/noel-provencal-fr.test.mjs": 200, "seasons/olentzero-fr.test.mjs": 200, "seasons/omelette-de-bessieres-fr.test.mjs": 200,
  "seasons/saint-jean-fr.test.mjs": 200, "seasons/saint-martin-fr.test.mjs": 200, "seasons/saint-medard-fr.test.mjs": 200, "seasons/saint-nicolas-fr.test.mjs": 200,
  "seasons/sainte-catherine-fr.test.mjs": 200, "seasons/schieweschlawe-fr.test.mjs": 200, "seasons/touloulou-fr.test.mjs": 200, "seasons/toussaint-fr.test.mjs": 200,
  "seasons/vaval-fr.test.mjs": 200, "seasons/vingt-deux-me-fr.test.mjs": 200,
  // The Serbian shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "seasons/bele-poklade-rs.test.mjs": 200, "seasons/bogojavljenje-rs.test.mjs": 200, "seasons/dan-primirja-rs.test.mjs": 200, "seasons/duzijanca-rs.test.mjs": 200,
  "seasons/ivanjdan-rs.test.mjs": 200, "seasons/korindjanje-rs.test.mjs": 200, "seasons/lazarice-rs.test.mjs": 200, "seasons/lilanje-rs.test.mjs": 200,
  "seasons/materice-rs.test.mjs": 200, "seasons/mladenci-rs.test.mjs": 200, "seasons/osmi-mart-rs.test.mjs": 200, "seasons/procka-rs.test.mjs": 200,
  "seasons/srpska-nova-godina-rs.test.mjs": 200, "seasons/sveti-trifun-rs.test.mjs": 200, "seasons/tucanijada-rs.test.mjs": 200, "seasons/vodeni-ponedeljak-rs.test.mjs": 200,
  // The Dutch, German and Portuguese shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "seasons/dia-di-rincon-nl.test.mjs": 200, "seasons/groningens-ontzet-nl.test.mjs": 200, "seasons/keti-koti-nl.test.mjs": 200, "seasons/meierblis-nl.test.mjs": 200,
  "seasons/ouwe-sunderklaas-nl.test.mjs": 200, "seasons/pinksterbruidjes-nl.test.mjs": 200, "seasons/sint-piter-nl.test.mjs": 200, "seasons/strao-nl.test.mjs": 200,
  "seasons/vloggeln-nl.test.mjs": 200, "seasons/barbaratag-de.test.mjs": 200, "seasons/georgiritt-de.test.mjs": 200, "seasons/johannistag-de.test.mjs": 200,
  "seasons/palmsonntag-de.test.mjs": 200, "seasons/pfingsten-de.test.mjs": 200, "seasons/pfingstritt-de.test.mjs": 200, "seasons/festa-dos-rapazes-pt.test.mjs": 200,
  "seasons/sao-pedro-pt.test.mjs": 200, "seasons/unu-mai-ro.test.mjs": 520,
};
// [conformance-parts, conformance-rules, keep-clear-shows] seconds for one
// show (a test season: the first two only, keep-clear-shows checks the
// shipped shows), from the same run. Every part plays in every condition
// family and temperature band (8 runs a part, lib/matrix.mjs).
export const SEASON_SECONDS = {
  "a-festa-pt": [435, 17, 25], "anul-nou-ro": [365, 13, 21], "armindeni-ro": [450, 13, 20], "boboteaza-ro": [370, 16, 18],
  "bozic-rs": [356, 14, 34], "caloianul-ro": [547, 13, 24], "caretos-pt": [130, 17, 21], "chandeleur-fr": [210, 6, 26],
  "craciun-ro": [527, 13, 20], "christmas-us": [249, 6, 12], "cucii-ro": [405, 18, 21], "dauwtrappen-nl": [151, 7, 21],
  "dia-da-espiga-pt": [115, 8, 19], "dierendag-nl": [198, 10, 26], "dragobete-ro": [441, 13, 21], "driekoningen-nl": [205, 12, 25],
  "easter-us": [199, 6, 11], "festa-da-coca-pt": [178, 10, 27], "fete-de-la-musique-fr": [167, 19, 22],
  fireflies: [54, 9, 14], "florii-ro": [449, 13, 26], "fogaceiras-pt": [167, 10, 25], "groundhog-day-us": [183, 6, 16],
  "halloween-us": [374, 10, 14], "ignat-ro": [494, 16, 21], "independence-day-us": [262, 12, 23],
  "jour-de-l-an-fr": [241, 7, 14], "junii-brasovului-ro": [346, 12, 27], "karneval-de": [327, 12, 27],
  "kerst-nl": [441, 10, 16], "koningsdag-nl": [252, 6, 21], "lazarelul-ro": [448, 17, 26], "leidens-ontzet-nl": [370, 12, 25], "madeiro-pt": [438, 10, 18], "midwinterhoorn-nl": [270, 12, 25],
  "maias-pt": [236, 8, 21], "maios-pt": [352, 6, 20], "martinstag-de": [355, 18, 37], "martisor-ro": [381, 13, 24],
  "maslenita-ro": [703, 12, 44], "mos-nicolae-ro": [428, 13, 20], "natal-pt": [300, 10, 22], "new-year-us": [179, 10, 17],
  "nicolinas-pt": [176, 33, 28], "noel-fr": [432, 6, 16], "nova-godina-rs": [171, 6, 20],
  "opt-martie-ro": [482, 6, 25], "ostern-de": [196, 7, 11], "oud-en-nieuw-nl": [250, 11, 18],
  "pao-por-deus-pt": [314, 11, 29], "paparuda-ro": [411, 6, 18], "paques-fr": [220, 7, 11], "pascoa-pt": [300, 10, 22], "pasen-nl": [192, 6, 11], "passagem-de-ano-pt": [300, 10, 22],
  "paste-ro": [434, 13, 22], "poisson-d-avril-fr": [162, 11, 22], "premier-mai-fr": [156, 6, 19],
  "prvi-maj-rs": [310, 14, 22], "quatorze-juillet-fr": [292, 17, 22], "reis-pt": [399, 10, 26],
  "rusalii-ro": [454, 12, 24], "sambra-oilor-ro": [578, 12, 36], "santo-amaro-pt": [300, 10, 22], "santo-antonio-pt": [277, 10, 24], "sanziene-ro": [396, 6, 22],
  "sao-joao-pt": [277, 30, 27], "sao-martinho-pt": [429, 10, 27], "senhora-da-agonia-pt": [334, 10, 18],
  "sf-andrei-ro": [456, 12, 21], "sf-ilie-ro": [550, 13, 32], "sf-maria-ro": [423, 13, 24],
  "siebenschlaefer-de": [150, 13, 21], "silvester-de": [166, 10, 14], snowman: [100, 13, 21],
  "sretenje-rs": [152, 6, 13], "tanjaua-ro": [562, 13, 29], "test-eggs": [319, 6], "test-hello": [177, 12],
  "test-midnight-fireworks": [315, 7], "test-tree-sleigh": [440, 13], "thanksgiving-us": [451, 20, 20],
  "unu-iunie-ro": [298, 7, 13], "vaskrs-rs": [208, 10, 14], "vinte-e-cinco-de-abril-pt": [148, 6, 18],
  "weihnachten-de": [278, 6, 17], "ziua-nationala-ro": [416, 12, 24],
  "nikoljdan-rs": [372, 59, 70], "djurdjevdan-rs": [350, 15, 30], "vrbica-rs": [300, 15, 30],
  "sveti-sava-rs": [300, 12, 25], "espirito-santo-pt": [350, 15, 30],
  "hanukkah-us": [400, 15, 30], "lunar-new-year-us": [400, 15, 30], "ramazanski-bajram-novi-pazar-rs": [400, 15, 30],
  "three-kings-day-us": [392, 14, 22], "farolitos-us": [172, 14, 22],
  "lei-day-us": [345, 18, 22],
  // The Dutch shows of 0.3.1: estimates until a full run measures them.
  "sinterklaas-nl": [400, 15, 30], "ijsheiligen-nl": [400, 15, 30], "bevrijdingsdag-nl": [400, 15, 30], "carnaval-nl": [400, 15, 30], "vierdaagse-nl": [400, 15, 30],
  "paasvuren-nl": [400, 15, 30], "een-april-brielle-nl": [400, 15, 30], "luilak-nl": [400, 15, 30], "bloemencorso-zundert-nl": [400, 15, 30], "bloemencorso-bollenstreek-nl": [400, 15, 30],
  // The US shows of 0.3.2, not measured yet: the default, until a full run refreshes them.
  "valentines-day-us": [400, 15, 30], "st-patricks-day-us": [400, 15, 30], "mardi-gras-us": [400, 15, 30],
  "dyngus-day-us": [400, 15, 30], "fastnacht-day-us": [400, 15, 30], "april-fools-day-us": [400, 15, 30],
  "sukkot-us": [400, 15, 30], "maine-maple-sunday-us": [400, 15, 30], "purim-us": [400, 15, 30],
  "passover-us": [400, 15, 30], "noche-de-san-juan-us": [400, 15, 30], "st-josephs-day-us": [400, 15, 30],
  "st-nicholas-day-us": [400, 15, 30], "pascha-us": [400, 15, 30], "rosh-hashanah-us": [400, 15, 30],
  "guadalupe-us": [400, 15, 30], "bonfires-on-the-levee-us": [400, 15, 30], "labor-day-carnival-us": [400, 15, 30],
  // The US shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "arbor-day-us": [400, 15, 30], "mothers-day-us": [400, 15, 30], "patriots-day-us": [400, 15, 30],
  "st-urhos-day-us": [400, 15, 30], "paczki-day-us": [400, 15, 30], "pork-and-sauerkraut-us": [400, 15, 30],
  "boys-day-us": [400, 15, 30], "st-lucia-day-us": [400, 15, 30], "diwali-us": [400, 15, 30],
  "eid-al-fitr-us": [400, 15, 30], "epiphany-us": [400, 15, 30], "juneteenth-us": [400, 15, 30],
  "kwanzaa-us": [400, 15, 30], "memorial-day-us": [400, 15, 30], "mid-autumn-us": [400, 15, 30],
  "mummers-us": [400, 15, 30], "pioneer-day-us": [400, 15, 30], "slaviq-us": [400, 15, 30],
  // The UK shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "braemar-gathering-gb": [400, 15, 30], "calennig-gb": [400, 15, 30], "christmas-gb": [400, 15, 30], "easter-gb": [400, 15, 30],
  "halloween-gb": [400, 15, 30], "hogmanay-gb": [400, 15, 30], "horn-dance-gb": [400, 15, 30], "may-day-gb": [400, 15, 30],
  "notting-hill-carnival-gb": [400, 15, 30], "obby-oss-gb": [400, 15, 30], "pancake-day-gb": [400, 15, 30], "stir-up-sunday-gb": [400, 15, 30],
  "up-helly-aa-gb": [400, 15, 30], "wassail-gb": [400, 15, 30],
  // The French shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "braderie-de-lille-fr": [400, 15, 30], "carnaval-de-dunkerque-fr": [400, 15, 30], "epiphanie-fr": [400, 15, 30], "fet-kaf-fr": [400, 15, 30],
  "fete-des-lumieres-fr": [400, 15, 30], "flamme-du-canigou-fr": [400, 15, 30], "gayant-fr": [400, 15, 30], "matarii-i-nia-fr": [400, 15, 30],
  "mi-careme-fr": [400, 15, 30], "noel-provencal-fr": [400, 15, 30], "olentzero-fr": [400, 15, 30], "omelette-de-bessieres-fr": [400, 15, 30],
  "saint-jean-fr": [400, 15, 30], "saint-martin-fr": [400, 15, 30], "saint-medard-fr": [400, 15, 30], "saint-nicolas-fr": [400, 15, 30],
  "sainte-catherine-fr": [400, 15, 30], "schieweschlawe-fr": [400, 15, 30], "touloulou-fr": [400, 15, 30], "toussaint-fr": [400, 15, 30],
  "vaval-fr": [400, 15, 30], "vingt-deux-me-fr": [400, 15, 30],
  // The Serbian shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "bele-poklade-rs": [400, 15, 30], "bogojavljenje-rs": [400, 15, 30], "dan-primirja-rs": [400, 15, 30], "duzijanca-rs": [400, 15, 30],
  "ivanjdan-rs": [400, 15, 30], "korindjanje-rs": [400, 15, 30], "lazarice-rs": [400, 15, 30], "lilanje-rs": [400, 15, 30],
  "materice-rs": [400, 15, 30], "mladenci-rs": [400, 15, 30], "osmi-mart-rs": [400, 15, 30], "procka-rs": [400, 15, 30],
  "srpska-nova-godina-rs": [400, 15, 30], "sveti-trifun-rs": [400, 15, 30], "tucanijada-rs": [400, 15, 30], "vodeni-ponedeljak-rs": [400, 15, 30],
  // The Dutch, German and Portuguese shows of 0.3.4, not measured yet: the default, until a full run refreshes them.
  "dia-di-rincon-nl": [400, 15, 30], "groningens-ontzet-nl": [400, 15, 30], "keti-koti-nl": [400, 15, 30], "meierblis-nl": [400, 15, 30],
  "ouwe-sunderklaas-nl": [400, 15, 30], "pinksterbruidjes-nl": [400, 15, 30], "sint-piter-nl": [400, 15, 30], "strao-nl": [400, 15, 30],
  "vloggeln-nl": [400, 15, 30], "barbaratag-de": [400, 15, 30], "georgiritt-de": [400, 15, 30], "johannistag-de": [400, 15, 30],
  "palmsonntag-de": [400, 15, 30], "pfingsten-de": [400, 15, 30], "pfingstritt-de": [400, 15, 30], "festa-dos-rapazes-pt": [400, 15, 30],
  "sao-pedro-pt": [400, 15, 30],
  // The German shows of 0.3.3.
  "vogelhochzeit-de": [150, 13, 12], "fastnacht-de": [365, 13, 17],
  "biikebrennen-de": [300, 15, 20], "funkenfeuer-de": [300, 15, 20], "osterbrunnen-de": [300, 15, 20], "osterraederlauf-de": [300, 15, 20], "erster-mai-de": [300, 15, 20], "vatertag-de": [300, 15, 20],
  "fronleichnam-de": [300, 15, 20], "friedensfest-de": [300, 15, 20],
  "mariae-himmelfahrt-de": [300, 15, 20], "erntedank-de": [300, 15, 20], "leonhardifahrt-de": [300, 15, 20], "rummelpottlaufen-de": [300, 15, 20], "sternsinger-de": [300, 15, 20], "nikolaus-de": [300, 15, 20],
  "sommertagszug-de": [300, 15, 20], "geissbock-de": [300, 15, 20], "brunnenfest-de": [300, 15, 20], "schwoermontag-de": [300, 15, 20], "lambertusfest-de": [300, 15, 20], "festzug-muenchen-de": [300, 15, 20],
  "unu-mai-ro": [300, 15, 20], "kirchweih-de": [300, 15, 20], "martensmann-de": [300, 15, 20], "martinisingen-de": [300, 15, 20], "wolfauslassen-de": [300, 15, 20], "advent-de": [300, 15, 20],
};
// phases.test.mjs, split by show: its per-show test (every date of the
// holiday at every step of every simulated day) and its tests not about one
// show (SHARED_SECONDS, run in one shard). The run of 5 December 2026
// measured the file only whole: 907 s for 76 shows. Until a run measures
// it by show (node tests/tools/timings.mjs), an estimate: about 70 s for the
// shared tests and the rest spread evenly, ~11 s a show.
export const SHOW_SECONDS = {
  "phases.test.mjs": {},
};
export const SHARED_SECONDS = { "phases.test.mjs": 70 };
export const DEFAULT_FILE = 60, DEFAULT_SEASON = [400, 15, 30], DEFAULT_SHOW = { "phases.test.mjs": 11 };

// decor-reach.test.mjs (#81), split by show: its main part at 1280 and at
// 390 px side by side, up to 45 s; measured locally for the six shows of
// the tall decorations (0.3.0) at 40 to 55 s with two files at once.
const DECOR_REACH_SECONDS = 55;
// keep-clear-shows.test.mjs's second case for a show: one row of cards
// under the strip, its self-test part played to the end and every frame
// sampled (#123), on top of SEASON_SECONDS' third entry (measured before
// it was added); measured locally at 25 to 40 s a show.
export const ONE_ROW_SECONDS = 35;
// The files split by show: which shows each checks ("fixtures": every season
// of the fixtures build, test seasons included; "shipped": the shows of the
// card), and its seconds for one show. A shard that gets shows runs every
// split file that checks one of them with SF_SEASON=<its shows>
// (tests/browser/lib/split.mjs); phases' other tests run in one shard, the
// one SF_SHARED names them in.
const seasonSec = (i) => (t, id) => (t.seasonSec[id] ?? DEFAULT_SEASON)[i] ?? DEFAULT_SEASON[i];
export const SPLIT = {
  "conformance-parts.test.mjs": { shows: "fixtures", sec: seasonSec(0) },
  "conformance-rules.test.mjs": { shows: "fixtures", sec: seasonSec(1) },
  "keep-clear-shows.test.mjs": { shows: "shipped", sec: (t, id) => seasonSec(2)(t, id) + ONE_ROW_SECONDS },
  "phases.test.mjs": { shows: "shipped", sec: (t, id) => t.showSec["phases.test.mjs"]?.[id] ?? DEFAULT_SHOW["phases.test.mjs"] },
  "decor-reach.test.mjs": { shows: "shipped", sec: (t, id) => t.showSec["decor-reach.test.mjs"]?.[id] ?? DECOR_REACH_SECONDS },
};
// SF_SHARED's name of a split file
export const sharedName = (f) => f.replace(/\.test\.mjs$/, "");

// Every browser test file, relative to tests/browser, with "/" separators, sorted.
export function browserFiles(dir = BROWSER_DIR) {
  const out = [];
  const walk = (d, rel) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) { if (e.name !== "lib" && e.name !== "mock") walk(path.join(d, e.name), rel + e.name + "/"); }
      else if (e.name.endsWith(".test.mjs")) out.push(rel + e.name);
    }
  };
  walk(dir, "");
  return out.sort();
}

// Every season the conformance files check (the fixtures build), in build order.
export const seasonIds = () => seasonFiles([FIXTURE_SEASONS]).map((s) => s.id);
// The card's own shows (keep-clear-shows and phases check these), in build order.
export const showIds = () => seasonFiles().map((s) => s.id);

// Two lanes, longest first, each job on the lane free first.
export function laneTime(jobs) {
  const lanes = [0, 0];
  for (const j of [...jobs].sort((a, b) => b - a)) lanes[lanes[0] <= lanes[1] ? 0 : 1] += j;
  return Math.max(...lanes);
}
// A shard's estimate: its jobs on two lanes, and its own start.
// The shard's test concurrency: two lanes, never more than its files.
export const laneCount = (s) => Math.max(1, Math.min(2, s.files.length));
export const shardTime = (jobs) => (jobs.length ? SHARD_START + laneTime(jobs) : 0);

// The plan: [{ shard, files, seasons, shared, jobs, est }], shard counted
// from 1. seasons: the shard's shows (SF_SEASON), in build order; shared:
// the split files whose other tests run there (SF_SHARED); jobs: seconds per
// file (START included); est: seconds on two lanes plus SHARD_START. A unit is a file, one show of every split
// file that checks it, or the shared tests of a split file. Units are placed
// longest first on the shard whose estimate stays the lowest, ties to an
// empty shard, then to the lower shard number; the shared tests last, on a shard that checks shows
// of that file (else SF_SEASON would be empty, which means every show).
export function plan({ files = browserFiles(), seasons = seasonIds(), shows = showIds(), count = CI_COUNT, fileSec = FILE_SECONDS, seasonSec = SEASON_SECONDS, showSec = SHOW_SECONDS, sharedSec = SHARED_SECONDS } = {}) {
  if (!Number.isInteger(count) || count < 1) throw new Error(`shard count must be a positive integer, not ${count}`);
  const tables = { seasonSec, showSec };
  const fsec = (f) => START + (fileSec[f] ?? DEFAULT_FILE);
  const split = Object.keys(SPLIT).filter((f) => files.includes(f));
  const listOf = (f) => (SPLIT[f].shows === "fixtures" ? seasons : shows);
  const checks = (f, id) => listOf(f).includes(id);
  const allShows = [...seasons, ...shows.filter((id) => !seasons.includes(id))];
  const showSecOf = (id) => split.filter((f) => checks(f, id)).reduce((t, f) => t + SPLIT[f].sec(tables, id), 0);
  // a shard's jobs: { file: seconds }, a split file summed over its shows
  const jobsOf = (s) => {
    const jobs = Object.fromEntries(s.files.map((f) => [f, fsec(f)]));
    for (const f of split) {
      const mine = s.seasons.filter((id) => checks(f, id)), shared = s.shared.includes(f);
      if (mine.length || shared) jobs[f] = START + mine.reduce((t, id) => t + SPLIT[f].sec(tables, id), 0) + (shared ? sharedSec[f] ?? 0 : 0);
    }
    return jobs;
  };
  const byLength = (a, b) => b.sec - a.sec || (a.key < b.key ? -1 : 1);
  const units = [
    ...files.filter((f) => !split.includes(f)).map((f) => ({ key: f, file: f, sec: fsec(f) })),
    ...(split.length ? allShows.filter((id) => showSecOf(id) > 0 || split.some((f) => checks(f, id))).map((id) => ({ key: `show ${id}`, season: id, sec: showSecOf(id) })) : []),
  ].sort(byLength);
  const sharedUnits = split.filter((f) => sharedSec[f] && listOf(f).length).map((f) => ({ key: `shared ${f}`, shared: f, sec: sharedSec[f] })).sort(byLength);
  const shards = Array.from({ length: count }, (_, i) => ({ shard: i + 1, files: [], seasons: [], shared: [], est: 0 }));
  const add = (s, u) => ({ ...s, files: u.file ? [...s.files, u.file] : s.files, seasons: u.season ? [...s.seasons, u.season] : s.seasons, shared: u.shared ? [...s.shared, u.shared] : s.shared });
  for (const u of [...units, ...sharedUnits]) {
    let best = null, bestEst = Infinity;
    for (const s of shards) {
      if (u.shared && !s.seasons.some((id) => checks(u.shared, id))) continue;
      const e = shardTime(Object.values(jobsOf(add(s, u))));
      if (e < bestEst || (e === bestEst && best.est && !s.est)) { best = s; bestEst = e; }
    }
    Object.assign(best, add(best, u), { est: bestEst });
  }
  return shards.map((s) => {
    const t = { ...s, seasons: allShows.filter((id) => s.seasons.includes(id)), shared: split.filter((f) => s.shared.includes(f)) };
    const jobs = jobsOf(t);
    // the files longest first, so the test runner's two lanes start with the long ones
    const order = Object.keys(jobs).sort((a, b) => jobs[b] - jobs[a] || (a < b ? -1 : 1));
    return { shard: s.shard, files: order, seasons: t.seasons, shared: t.shared, jobs, est: shardTime(order.map((f) => jobs[f])) };
  });
}

// The plan's units that can have a shard of their own: every file not split
// by show, and every show a split file checks (a split file's shared tests
// need a shard with one of its shows, so they are no unit here).
export function localCount({ files = browserFiles(), seasons = seasonIds(), shows = showIds() } = {}) {
  const split = Object.keys(SPLIT).filter((f) => files.includes(f));
  const checked = new Set(split.flatMap((f) => (SPLIT[f].shows === "fixtures" ? seasons : shows)));
  return files.length - split.length + checked.size;
}
// The local full run's count (full-run.mjs), for the files and shows here.
export const LOCAL_COUNT = localCount();

// "3/8" -> { index: 3, count: 8 }
export function parseShard(spec) {
  const m = /^(\d+)\/(\d+)$/.exec(String(spec || "").trim());
  if (!m || +m[1] < 1 || +m[1] > +m[2]) throw new Error(`expected a shard like 3/8, not "${spec}"`);
  return { index: +m[1], count: +m[2] };
}

// The fewest shards (up to `max`) whose longest estimate, raised by MARGIN,
// stays within `minutes` (the shard's timeout); null when none does.
export function shardsFor(opts = {}, { minutes = SHARD_MINUTES, margin = MARGIN, max = 64 } = {}) {
  for (let n = 1; n <= max; n++) if (Math.max(...plan({ ...opts, count: n }).map((s) => s.est)) * margin <= minutes * 60) return n;
  return null;
}

// The plan's inputs with `n` made-up shows added (extra-1 ... extra-n), each
// `sec` seconds in conformance-parts and in its own seasons/ file, the
// defaults elsewhere: to see what the count needs before the shows exist.
export function withExtraShows(n, sec, { files = browserFiles(), seasons = seasonIds(), shows = showIds(), fileSec = FILE_SECONDS, seasonSec = SEASON_SECONDS } = {}) {
  const ids = Array.from({ length: n }, (_, i) => `extra-${i + 1}`), file = (id) => `seasons/${id}.test.mjs`;
  return {
    files: [...files, ...ids.map(file)].sort(), seasons: [...seasons, ...ids], shows: [...shows, ...ids],
    fileSec: { ...fileSec, ...Object.fromEntries(ids.map((id) => [file(id), sec])) },
    seasonSec: { ...seasonSec, ...Object.fromEntries(ids.map((id) => [id, [sec, DEFAULT_SEASON[1], DEFAULT_SEASON[2]]])) },
  };
}

// The shows the timing tables name that this branch does not have (shows
// measured on a branch not merged yet), each with its seasons/<id>.test.mjs.
export const tableOnlyShows = ({ seasons = seasonIds(), seasonSec = SEASON_SECONDS } = {}) => Object.keys(seasonSec).filter((id) => !seasons.includes(id)).sort();
// The plan's inputs with these shows added as shipped shows, each with its
// own seasons/ file, timed by the tables: the plan once they are merged.
export function withShows(ids, { files = browserFiles(), seasons = seasonIds(), shows = showIds() } = {}) {
  const add = ids.filter((id) => !seasons.includes(id)), file = (id) => `seasons/${id}.test.mjs`;
  return { files: [...files, ...add.map(file).filter((f) => !files.includes(f))].sort(), seasons: [...seasons, ...add], shows: [...shows, ...add] };
}

const min = (s) => (s / 60).toFixed(1);
// The environment a shard's files run with: SF_SEASON and SF_SHARED.
export function shardEnv(s, env = process.env) {
  const out = { ...env };
  if (s.seasons.length) out.SF_SEASON = s.seasons.join(","); else delete out.SF_SEASON;
  if (s.shared.length) out.SF_SHARED = s.shared.map(sharedName).join(","); else delete out.SF_SHARED;
  return out;
}

export function describePlan(p, count = p.length, totals = true) {
  const lines = [];
  for (const s of p) {
    lines.push(`shard ${s.shard}/${count}: ~${min(s.est)} min (${s.files.length} files)`);
    for (const f of s.files) lines.push(`  ${f.padEnd(38)} ${String(Math.round(s.jobs[f])).padStart(4)} s`);
    if (s.seasons.length) lines.push(`  SF_SEASON=${s.seasons.join(",")}`);
    if (s.shared.length) lines.push(`  SF_SHARED=${s.shared.map(sharedName).join(",")}`);
  }
  if (!totals) return lines.join("\n");
  lines.push(totalsLine(p));
  return lines.join("\n");
}
export const totalsLine = (p) => {
  const total = p.reduce((t, s) => t + Object.values(s.jobs).reduce((a, b) => a + b, 0), 0);
  return `total ${min(total + SHARD_START * p.filter((s) => s.files.length).length)} min with each shard's start; longest shard ~${min(Math.max(...p.map((s) => s.est)))} min (plus setup)`;
};

function main(argv) {
  const at = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  if (argv.includes("--run")) {
    const { index, count } = parseShard(at("--run"));
    const s = plan({ count })[index - 1];
    console.log(describePlan([s], count, false));
    if (!s.files.length) return 0;
    if (process.env.SF_PREBUILT === "1") console.log("test builds: built before (SF_PREBUILT=1)");
    else { writeTestBuilds(); console.log("test builds: written to tests/.build/"); }
    // the files do not build again (lib/browser.mjs)
    // --quiet or SF_QUIET=1: the totals and each failure only (quiet.mjs)
    const r = spawnSync(process.execPath, ["--test", `--test-concurrency=${laneCount(s)}`, ...(wantsQuiet(argv) ? quietArgs() : []), ...s.files.map((f) => `tests/browser/${f}`)], { cwd: ROOT, env: { ...shardEnv(s), SF_PREBUILT: "1" }, stdio: "inherit" });
    return r.status ?? 1;
  }
  let opts = {};
  if (at("--add-shows")) {
    const ids = at("--add-shows") === "tables" ? tableOnlyShows() : at("--add-shows").split(",").map((x) => x.trim()).filter(Boolean);
    opts = withShows(ids);
    console.log(`with ${ids.length} more shows (${ids.join(", ")}), timed by the tables`);
  }
  if (at("--extra-shows")) {
    const m = /^(\d+):(\d+)$/.exec(at("--extra-shows"));
    if (!m) throw new Error(`--extra-shows takes <count>:<seconds>, like 16:250`);
    opts = withExtraShows(+m[1], +m[2]);
  }
  const count = at("--count") ? +at("--count") : CI_COUNT, local = localCount(opts);
  console.log(describePlan(plan({ ...opts, count }), count, false));
  for (const [name, n] of [["CI (the workflow)", CI_COUNT], ["local (full-run.mjs)", local], ...(count === CI_COUNT || count === local ? [] : [["--count", count]])]) {
    const p = plan({ ...opts, count: n }), longest = Math.max(...p.map((s) => s.est));
    console.log(`${name}, ${n} shards: ${totalsLine(p)}; x${MARGIN} = ~${min(longest * MARGIN)} min, the limit ${SHARD_MINUTES}`);
  }
  const need = shardsFor(opts);
  console.log(`fewest shards within ${SHARD_MINUTES} min with a ${Math.round((MARGIN - 1) * 100)}% margin: ${need ?? "none up to 64"}; CI_COUNT ${CI_COUNT}, the local count ${local}`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
