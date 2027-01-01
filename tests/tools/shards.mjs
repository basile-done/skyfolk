// Splits the browser suite into shards for the CI workflow
// (.github/workflows/tests.yml) and the local full run
// (tests/tools/full-run.mjs), balanced by expected duration.
//
//   node tests/tools/shards.mjs                       # print the CI plan (60 shards), and both plans' longest shard and total
//   node tests/tools/shards.mjs --count 32            # the plan for another count
//   node tests/tools/shards.mjs --add-shows tables    # as if the shows the tables name but this branch has not came (a dry run)
//   node tests/tools/shards.mjs --extra-shows 16:250  # as if 16 made-up shows came, each 250 s (a dry run)
//   node tests/tools/shards.mjs --run 3/60            # run shard 3 of 60 (npm run test:shard -- 3/60)
//   node tests/tools/shards.mjs --run 3/60 --quiet    # the same, printing the totals and each failure only (or SF_QUIET=1)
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
// The counts (chosen by the maintainer, 24 and 31 December 2026): CI_COUNT (60) is
// the workflow's matrix; GitHub Actions starts 20 jobs at once on the Free
// plan, so the 60 run in three rounds, each job about a third as long as with
// 20 and as quickly rerun. LOCAL_COUNT is the local full run's (full-run.mjs),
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
// Every show's own file, and the first entry of SEASON_SECONDS: read from
// the logs of a whole run on GitHub Actions (30 December 2026), after the
// redrawn shows' tests had grown to several times their estimates and one
// shard passed its limit.
export const FILE_SECONDS = {
  "caps.test.mjs": 23, "demo.test.mjs": 135, "demo-screens.test.mjs": 155, "dev-build.test.mjs": 49, "dialogs.test.mjs": 29,
  "cross-fade.test.mjs": 9, "dialog-preview.test.mjs": 165, "editor.test.mjs": 46, "eggs.test.mjs": 104, "embers.test.mjs": 15, "fallback.test.mjs": 30,
  "fireworks.test.mjs": 85, "keep-clear.test.mjs": 88, "looks.test.mjs": 76, "midnight.test.mjs": 33,
  "no-sky.test.mjs": 5, // timed alone (8 December 2026)
  "phases-sequences.test.mjs": 159, "puddles.test.mjs": 123, "render.test.mjs": 6, "santa.test.mjs": 77,
  "schedule.test.mjs": 237, "screens.test.mjs": 287, "scroll.test.mjs": 115, "seasons/a-festa-pt.test.mjs": 377,
  "seasons/sinterklaas-nl.test.mjs": 85, "seasons/ijsheiligen-nl.test.mjs": 132, "seasons/bevrijdingsdag-nl.test.mjs": 135, "seasons/carnaval-nl.test.mjs": 80, "seasons/vierdaagse-nl.test.mjs": 171, "seasons/paasvuren-nl.test.mjs": 134, "seasons/een-april-brielle-nl.test.mjs": 137, "seasons/luilak-nl.test.mjs": 326, "seasons/bloemencorso-zundert-nl.test.mjs": 93, "seasons/bloemencorso-bollenstreek-nl.test.mjs": 118,
  "seasons/anul-nou-ro.test.mjs": 244, "seasons/armindeni-ro.test.mjs": 257, "seasons/boboteaza-ro.test.mjs": 196,
  "seasons/bozic-rs.test.mjs": 210, "seasons/caloianul-ro.test.mjs": 369, "seasons/caretos-pt.test.mjs": 308,
  "seasons/chandeleur-fr.test.mjs": 282, "seasons/christmas-us.test.mjs": 71, "seasons/craciun-ro.test.mjs": 144,
  "seasons/cucii-ro.test.mjs": 184, "seasons/dauwtrappen-nl.test.mjs": 203, "seasons/dia-da-espiga-pt.test.mjs": 308,
  "seasons/dierendag-nl.test.mjs": 143, "seasons/dragobete-ro.test.mjs": 334, "seasons/driekoningen-nl.test.mjs": 82, "seasons/easter-us.test.mjs": 200,
  "seasons/festa-da-coca-pt.test.mjs": 373, "seasons/fete-de-la-musique-fr.test.mjs": 114,
  "seasons/fireflies.test.mjs": 317, "seasons/florii-ro.test.mjs": 151, "seasons/fogaceiras-pt.test.mjs": 251,
  "seasons/groundhog-day-us.test.mjs": 145, "seasons/halloween-us.test.mjs": 57, "seasons/ignat-ro.test.mjs": 105,
  "seasons/independence-day-us.test.mjs": 115, "seasons/jour-de-l-an-fr.test.mjs": 139,
  "seasons/junii-brasovului-ro.test.mjs": 494, "seasons/karneval-de.test.mjs": 398, "seasons/kerst-nl.test.mjs": 77,
  "seasons/koningsdag-nl.test.mjs": 151, "seasons/lazarelul-ro.test.mjs": 179, "seasons/leidens-ontzet-nl.test.mjs": 211, "seasons/madeiro-pt.test.mjs": 328, "seasons/midwinterhoorn-nl.test.mjs": 225,
  "seasons/maias-pt.test.mjs": 514, "seasons/maios-pt.test.mjs": 626, "seasons/martinstag-de.test.mjs": 219,
  "seasons/martisor-ro.test.mjs": 209, "seasons/maslenita-ro.test.mjs": 295, "seasons/mos-nicolae-ro.test.mjs": 70,
  "seasons/natal-pt.test.mjs": 110, "seasons/new-year-us.test.mjs": 162, "seasons/nicolinas-pt.test.mjs": 235, "seasons/noel-fr.test.mjs": 79,
  "seasons/nova-godina-rs.test.mjs": 112, "seasons/opt-martie-ro.test.mjs": 135, "seasons/ostern-de.test.mjs": 161,
  "seasons/oud-en-nieuw-nl.test.mjs": 85, "seasons/pao-por-deus-pt.test.mjs": 300,
  "seasons/paparuda-ro.test.mjs": 242, "seasons/paques-fr.test.mjs": 186, "seasons/pascoa-pt.test.mjs": 153, "seasons/pasen-nl.test.mjs": 263, "seasons/passagem-de-ano-pt.test.mjs": 97,
  "seasons/paste-ro.test.mjs": 153, "seasons/poisson-d-avril-fr.test.mjs": 272, "seasons/premier-mai-fr.test.mjs": 193,
  "seasons/prvi-maj-rs.test.mjs": 198, "seasons/quatorze-juillet-fr.test.mjs": 220,
  "seasons/reis-pt.test.mjs": 514, "seasons/rusalii-ro.test.mjs": 311, "seasons/sambra-oilor-ro.test.mjs": 395,
  "seasons/santo-amaro-pt.test.mjs": 179, "seasons/santo-antonio-pt.test.mjs": 272, "seasons/sanziene-ro.test.mjs": 136, "seasons/sao-joao-pt.test.mjs": 697,
  "seasons/sao-martinho-pt.test.mjs": 319, "seasons/senhora-da-agonia-pt.test.mjs": 374,
  "seasons/sf-andrei-ro.test.mjs": 194, "seasons/sf-ilie-ro.test.mjs": 162, "seasons/sf-maria-ro.test.mjs": 242,
  "seasons/siebenschlaefer-de.test.mjs": 307, "seasons/silvester-de.test.mjs": 117, "seasons/snowman.test.mjs": 63,
  "seasons/sretenje-rs.test.mjs": 257, "seasons/tanjaua-ro.test.mjs": 196, "seasons/thanksgiving-us.test.mjs": 211,
  "seasons/unu-iunie-ro.test.mjs": 123, "seasons/vaskrs-rs.test.mjs": 251,
  "seasons/vinte-e-cinco-de-abril-pt.test.mjs": 234, "seasons/weihnachten-de.test.mjs": 67,
  "seasons/ziua-nationala-ro.test.mjs": 109, "selftest-real-ha.test.mjs": 101, "selftest.test.mjs": 126,
  "show-files.test.mjs": 88, "sleigh-gifts.test.mjs": 78, "sleigh.test.mjs": 82, "teardown.test.mjs": 70,
  "tree.test.mjs": 22, "tv.test.mjs": 322, "url-preview.test.mjs": 39,
  "seasons/nikoljdan-rs.test.mjs": 247, "seasons/djurdjevdan-rs.test.mjs": 185, "seasons/vrbica-rs.test.mjs": 220,
  "seasons/sveti-sava-rs.test.mjs": 179, "seasons/espirito-santo-pt.test.mjs": 275,
  "seasons/hanukkah-us.test.mjs": 91, "seasons/lunar-new-year-us.test.mjs": 79, "seasons/ramazanski-bajram-novi-pazar-rs.test.mjs": 164,
  "seasons/three-kings-day-us.test.mjs": 236, "seasons/farolitos-us.test.mjs": 160,
  "seasons/lei-day-us.test.mjs": 240,
  "seasons/vogelhochzeit-de.test.mjs": 99, "seasons/fastnacht-de.test.mjs": 302,
  "seasons/biikebrennen-de.test.mjs": 305, "seasons/funkenfeuer-de.test.mjs": 166, "seasons/osterbrunnen-de.test.mjs": 97, "seasons/osterraederlauf-de.test.mjs": 129, "seasons/erster-mai-de.test.mjs": 162, "seasons/vatertag-de.test.mjs": 183,
  "seasons/fronleichnam-de.test.mjs": 222, "seasons/friedensfest-de.test.mjs": 228,
  "seasons/mariae-himmelfahrt-de.test.mjs": 173, "seasons/erntedank-de.test.mjs": 86, "seasons/leonhardifahrt-de.test.mjs": 84, "seasons/rummelpottlaufen-de.test.mjs": 227, "seasons/sternsinger-de.test.mjs": 162, "seasons/nikolaus-de.test.mjs": 232,
  "seasons/sommertagszug-de.test.mjs": 180, "seasons/geissbock-de.test.mjs": 213, "seasons/brunnenfest-de.test.mjs": 340, "seasons/schwoermontag-de.test.mjs": 223, "seasons/lambertusfest-de.test.mjs": 225, "seasons/festzug-muenchen-de.test.mjs": 425,
  "seasons/kirchweih-de.test.mjs": 382, "seasons/martensmann-de.test.mjs": 329, "seasons/martinisingen-de.test.mjs": 184, "seasons/wolfauslassen-de.test.mjs": 208, "seasons/advent-de.test.mjs": 113,
  // The US shows of 0.3.4.
  "seasons/arbor-day-us.test.mjs": 381, "seasons/mothers-day-us.test.mjs": 439, "seasons/patriots-day-us.test.mjs": 252, "seasons/st-urhos-day-us.test.mjs": 357, "seasons/paczki-day-us.test.mjs": 338, "seasons/pork-and-sauerkraut-us.test.mjs": 358,
  "seasons/boys-day-us.test.mjs": 112, "seasons/st-lucia-day-us.test.mjs": 125, "seasons/diwali-us.test.mjs": 175, "seasons/eid-al-fitr-us.test.mjs": 251, "seasons/epiphany-us.test.mjs": 238, "seasons/juneteenth-us.test.mjs": 423,
  "seasons/kwanzaa-us.test.mjs": 194, "seasons/memorial-day-us.test.mjs": 659, "seasons/mid-autumn-us.test.mjs": 117, "seasons/mummers-us.test.mjs": 105, "seasons/pioneer-day-us.test.mjs": 201, "seasons/slaviq-us.test.mjs": 148,
  // The UK shows of 0.3.4.
  "seasons/braemar-gathering-gb.test.mjs": 337, "seasons/calennig-gb.test.mjs": 249, "seasons/christmas-gb.test.mjs": 150, "seasons/easter-gb.test.mjs": 514,
  "seasons/edinburgh-fringe-gb.test.mjs": 480, // estimated from a local run
  "seasons/halloween-gb.test.mjs": 141, "seasons/hogmanay-gb.test.mjs": 127, "seasons/horn-dance-gb.test.mjs": 156, "seasons/may-day-gb.test.mjs": 171,
  "seasons/notting-hill-carnival-gb.test.mjs": 92, "seasons/obby-oss-gb.test.mjs": 113, "seasons/pancake-day-gb.test.mjs": 498, "seasons/stir-up-sunday-gb.test.mjs": 249,
  "seasons/up-helly-aa-gb.test.mjs": 692, "seasons/wassail-gb.test.mjs": 250,
  // The French shows of 0.3.4.
  "seasons/braderie-de-lille-fr.test.mjs": 236, "seasons/carnaval-de-dunkerque-fr.test.mjs": 484, "seasons/epiphanie-fr.test.mjs": 295, "seasons/fet-kaf-fr.test.mjs": 294,
  "seasons/fete-des-lumieres-fr.test.mjs": 319, "seasons/flamme-du-canigou-fr.test.mjs": 477, "seasons/gayant-fr.test.mjs": 592, "seasons/matarii-i-nia-fr.test.mjs": 542,
  "seasons/mi-careme-fr.test.mjs": 243, "seasons/noel-provencal-fr.test.mjs": 555, "seasons/olentzero-fr.test.mjs": 239, "seasons/omelette-de-bessieres-fr.test.mjs": 169,
  "seasons/saint-jean-fr.test.mjs": 1208, "seasons/saint-martin-fr.test.mjs": 422, "seasons/saint-medard-fr.test.mjs": 670, "seasons/saint-nicolas-fr.test.mjs": 401,
  "seasons/sainte-catherine-fr.test.mjs": 610, "seasons/schieweschlawe-fr.test.mjs": 473, "seasons/touloulou-fr.test.mjs": 677, "seasons/toussaint-fr.test.mjs": 449,
  "seasons/vaval-fr.test.mjs": 349, "seasons/vingt-deux-me-fr.test.mjs": 381,
  // The Serbian shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "seasons/bele-poklade-rs.test.mjs": 419, "seasons/bogojavljenje-rs.test.mjs": 446, "seasons/dan-primirja-rs.test.mjs": 344, "seasons/duzijanca-rs.test.mjs": 453,
  "seasons/ivanjdan-rs.test.mjs": 238, "seasons/korindjanje-rs.test.mjs": 377, "seasons/lazarice-rs.test.mjs": 424, "seasons/lilanje-rs.test.mjs": 491,
  "seasons/materice-rs.test.mjs": 863, "seasons/mladenci-rs.test.mjs": 401, "seasons/osmi-mart-rs.test.mjs": 419, "seasons/procka-rs.test.mjs": 388,
  "seasons/srpska-nova-godina-rs.test.mjs": 314, "seasons/sveti-trifun-rs.test.mjs": 672, "seasons/tucanijada-rs.test.mjs": 96, "seasons/vodeni-ponedeljak-rs.test.mjs": 504,
  // The Dutch, German and Portuguese shows of 0.3.4.
  "seasons/dia-di-rincon-nl.test.mjs": 299, "seasons/groningens-ontzet-nl.test.mjs": 240, "seasons/keti-koti-nl.test.mjs": 266, "seasons/meierblis-nl.test.mjs": 243,
  "seasons/ouwe-sunderklaas-nl.test.mjs": 628, "seasons/pinksterbruidjes-nl.test.mjs": 267, "seasons/sint-piter-nl.test.mjs": 270, "seasons/strao-nl.test.mjs": 209,
  "seasons/vloggeln-nl.test.mjs": 215, "seasons/barbaratag-de.test.mjs": 197, "seasons/georgiritt-de.test.mjs": 168, "seasons/johannistag-de.test.mjs": 322,
  "seasons/palmsonntag-de.test.mjs": 284, "seasons/pfingsten-de.test.mjs": 556, "seasons/pfingstritt-de.test.mjs": 223, "seasons/festa-dos-rapazes-pt.test.mjs": 441,
  "seasons/sao-pedro-pt.test.mjs": 531, "seasons/unu-mai-ro.test.mjs": 568,
  // The rest, first measured then too.
  "seasons/april-fools-day-us.test.mjs": 140, "seasons/bonfires-on-the-levee-us.test.mjs": 112, "seasons/dyngus-day-us.test.mjs": 339, "seasons/fastnacht-day-us.test.mjs": 113,
  "seasons/guadalupe-us.test.mjs": 56, "seasons/labor-day-carnival-us.test.mjs": 81, "seasons/maine-maple-sunday-us.test.mjs": 103, "seasons/mardi-gras-us.test.mjs": 116,
  "seasons/noche-de-san-juan-us.test.mjs": 167, "seasons/pascha-us.test.mjs": 181, "seasons/passover-us.test.mjs": 94, "seasons/purim-us.test.mjs": 90,
  "seasons/rosh-hashanah-us.test.mjs": 97, "seasons/st-josephs-day-us.test.mjs": 101, "seasons/st-nicholas-day-us.test.mjs": 90, "seasons/st-patricks-day-us.test.mjs": 91,
  "seasons/sukkot-us.test.mjs": 135, "seasons/valentines-day-us.test.mjs": 68,
  // The everyday shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "seasons/alarm-clock-hunt.test.mjs": 108, "seasons/ants-moving.test.mjs": 85, "seasons/bats-dusk.test.mjs": 99, "seasons/bee-garden.test.mjs": 97, "seasons/bench-pigeons.test.mjs": 108, "seasons/big-ball.test.mjs": 92,
  "seasons/big-breath.test.mjs": 92, "seasons/bird-feeder.test.mjs": 87, "seasons/biscuit-bath.test.mjs": 86, "seasons/boot-cat.test.mjs": 73, "seasons/breakfast.test.mjs": 78,
  "seasons/bremen-tower.test.mjs": 111, "seasons/burrow-rabbit.test.mjs": 107, "seasons/carrot-thief.test.mjs": 123, "seasons/conga.test.mjs": 108, "seasons/crow-lid.test.mjs": 124,
  "seasons/crow-pitcher.test.mjs": 95, "seasons/dawn-chorus.test.mjs": 122, "seasons/dew-web.test.mjs": 128, "seasons/dressed-hedgehog.test.mjs": 86, "seasons/dust-bunnies.test.mjs": 80,
  "seasons/fallen-star.test.mjs": 85, "seasons/fog-eyes.test.mjs": 88, "seasons/fog-lantern.test.mjs": 130, "seasons/gap-troll.test.mjs": 116, "seasons/gingerbread-runner.test.mjs": 70,
  "seasons/granny-wolf.test.mjs": 103, "seasons/grasshopper.test.mjs": 72, "seasons/hail-tortoise.test.mjs": 100, "seasons/hamster-ball.test.mjs": 121, "seasons/hares-nap.test.mjs": 101,
  "seasons/hoarfrost.test.mjs": 102, "seasons/hut-cold-feet.test.mjs": 117, "seasons/ice-puddle.test.mjs": 119, "seasons/last-duckling.test.mjs": 91, "seasons/late-cockerel.test.mjs": 77,
  "seasons/lazy-beanstalk.test.mjs": 94, "seasons/leaf-pile.test.mjs": 98, "seasons/learner-carpet.test.mjs": 86, "seasons/lighthouse-snail.test.mjs": 84, "seasons/lizard-sunbath.test.mjs": 100,
  "seasons/low-grapes.test.mjs": 81, "seasons/midnight-coach.test.mjs": 91, "seasons/moon-rabbit.test.mjs": 87, "seasons/moth-lamp.test.mjs": 109, "seasons/night-fox.test.mjs": 91,
  "seasons/night-slippers.test.mjs": 151, "seasons/odd-sock.test.mjs": 97, "seasons/one-more.test.mjs": 102, "seasons/one-size-up.test.mjs": 127, "seasons/paddling-pool.test.mjs": 124,
  "seasons/palm-heatwave.test.mjs": 109, "seasons/pebble-thieves.test.mjs": 103, "seasons/periscope.test.mjs": 72, "seasons/private-cloud.test.mjs": 102, "seasons/puddle-boots.test.mjs": 88,
  "seasons/runaway-hat.test.mjs": 103, "seasons/sausage-dog.test.mjs": 78, "seasons/sheep-jump.test.mjs": 89, "seasons/skateboard-tortoise.test.mjs": 141, "seasons/small-turnip.test.mjs": 92,
  "seasons/snails.test.mjs": 107, "seasons/snow-bump.test.mjs": 108, "seasons/stargazer.test.mjs": 135, "seasons/still-a-frog.test.mjs": 96, "seasons/storm-dog.test.mjs": 106,
  "seasons/tail-kettle.test.mjs": 89, "seasons/the-fin.test.mjs": 92, "seasons/toad-crossing.test.mjs": 97, "seasons/too-hot-too-cold.test.mjs": 110, "seasons/tumbleweed.test.mjs": 118,
  "seasons/vacuum-rodeo.test.mjs": 133, "seasons/walking-teacup.test.mjs": 75, "seasons/walnut-captain.test.mjs": 100, "seasons/washing-line.test.mjs": 110, "seasons/woodlouse-bowls.test.mjs": 99,
  "seasons/worm-and-blackbird.test.mjs": 96, "seasons/wrong-hole.test.mjs": 101,
  // The Romanian shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "seasons/aproszentek-ro.test.mjs": 361, "seasons/boul-instrutat-ro.test.mjs": 404, "seasons/buna-vestire-ro.test.mjs": 368, "seasons/craciunul-batran-ro.test.mjs": 313,
  "seasons/ezer-szekely-leany-napja-ro.test.mjs": 210, "seasons/focul-lui-sumedru-ro.test.mjs": 221, "seasons/husvet-ro.test.mjs": 303, "seasons/iordanitul-ro.test.mjs": 279,
  "seasons/ispas-ro.test.mjs": 349, "seasons/jocul-ursilor-ro.test.mjs": 345, "seasons/kronenfest-ro.test.mjs": 460, "seasons/lasata-secului-ro.test.mjs": 485,
  "seasons/maiblasen-ro.test.mjs": 715, "seasons/melanca-ro.test.mjs": 341, "seasons/mosoaiele-ro.test.mjs": 342, "seasons/mucenici-ro.test.mjs": 475,
  "seasons/nawrez-ro.test.mjs": 301, "seasons/pesah-ro.test.mjs": 185, "seasons/pitarai-ro.test.mjs": 343, "seasons/plugarul-ro.test.mjs": 232,
  "seasons/probejenia-ro.test.mjs": 550, "seasons/purim-ro.test.mjs": 260, "seasons/ramazan-bayram-ro.test.mjs": 372, "seasons/sangeorz-ro.test.mjs": 441,
  "seasons/santoader-ro.test.mjs": 591, "seasons/targul-de-fete-ro.test.mjs": 366, "seasons/targul-de-la-negreni-ro.test.mjs": 429, "seasons/trifonul-viilor-ro.test.mjs": 292,
  "seasons/udatoriul-ro.test.mjs": 366, "seasons/udatul-ionilor-ro.test.mjs": 437, "seasons/udatul-ro.test.mjs": 261, "seasons/urzelnlauf-ro.test.mjs": 255,
  "seasons/ziua-ursului-ro.test.mjs": 452,
  // The Swedish shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "seasons/advent-se.test.mjs": 338, "seasons/alla-helgons-dag-se.test.mjs": 519, "seasons/cortegen-se.test.mjs": 379, "seasons/fettisdagen-se.test.mjs": 473,
  "seasons/forsta-april-se.test.mjs": 177, "seasons/fruntimmersveckan-se.test.mjs": 690, "seasons/gavlebocken-se.test.mjs": 529, "seasons/jokkmokks-marknad-se.test.mjs": 453,
  "seasons/jul-se.test.mjs": 757, "seasons/kanelbullens-dag-se.test.mjs": 402, "seasons/knutmasso-se.test.mjs": 809, "seasons/kraftskiva-se.test.mjs": 435,
  "seasons/kristi-himmelsfardsdag-se.test.mjs": 161, "seasons/lucia-se.test.mjs": 257, "seasons/martensafton-se.test.mjs": 430, "seasons/medeltidsveckan-se.test.mjs": 552,
  "seasons/midsommar-se.test.mjs": 681, "seasons/nyar-se.test.mjs": 334, "seasons/pask-se.test.mjs": 501, "seasons/samernas-nationaldag-se.test.mjs": 381,
  "seasons/sista-april-se.test.mjs": 496, "seasons/surstromming-se.test.mjs": 565, "seasons/tjugondag-knut-se.test.mjs": 779, "seasons/vaffeldagen-se.test.mjs": 667,
  "seasons/valborg-se.test.mjs": 619,
};
// [conformance-parts, conformance-rules, keep-clear-shows] seconds for one
// show (a test season: the first two only, keep-clear-shows checks the
// shipped shows), from the same run. Every part plays in every condition
// family and temperature band (8 runs a part, lib/matrix.mjs).
export const SEASON_SECONDS = {
  "a-festa-pt": [455, 17, 25], "anul-nou-ro": [460, 13, 21], "armindeni-ro": [444, 13, 20], "boboteaza-ro": [385, 16, 18],
  "bozic-rs": [355, 14, 34], "caloianul-ro": [598, 13, 24], "caretos-pt": [140, 17, 21], "chandeleur-fr": [224, 6, 26],
  "craciun-ro": [282, 13, 20], "christmas-us": [309, 6, 12], "cucii-ro": [421, 18, 21], "dauwtrappen-nl": [165, 7, 21],
  "dia-da-espiga-pt": [117, 8, 19], "dierendag-nl": [206, 10, 26], "dragobete-ro": [465, 13, 21], "driekoningen-nl": [180, 12, 25],
  "easter-us": [206, 6, 11], "festa-da-coca-pt": [180, 10, 27], "fete-de-la-musique-fr": [176, 19, 22],
  fireflies: [62, 9, 14], "florii-ro": [485, 13, 26], "fogaceiras-pt": [176, 10, 25], "groundhog-day-us": [193, 6, 16],
  "halloween-us": [382, 10, 14], "ignat-ro": [551, 16, 21], "independence-day-us": [262, 12, 23],
  "jour-de-l-an-fr": [252, 7, 14], "junii-brasovului-ro": [385, 12, 27], "karneval-de": [339, 12, 27],
  "kerst-nl": [282, 10, 16], "koningsdag-nl": [264, 6, 21], "lazarelul-ro": [459, 17, 26], "leidens-ontzet-nl": [348, 12, 25], "madeiro-pt": [456, 10, 18], "midwinterhoorn-nl": [241, 12, 25],
  "maias-pt": [266, 8, 21], "maios-pt": [395, 6, 20], "martinstag-de": [355, 18, 37], "martisor-ro": [395, 13, 24],
  "maslenita-ro": [722, 12, 44], "mos-nicolae-ro": [465, 13, 20], "natal-pt": [725, 10, 22], "new-year-us": [191, 10, 17],
  "nicolinas-pt": [184, 33, 28], "noel-fr": [465, 6, 16], "nova-godina-rs": [182, 6, 20],
  "opt-martie-ro": [490, 6, 25], "ostern-de": [205, 7, 11], "oud-en-nieuw-nl": [265, 11, 18],
  "pao-por-deus-pt": [313, 11, 29], "paparuda-ro": [428, 6, 18], "paques-fr": [227, 7, 11], "pascoa-pt": [402, 10, 22], "pasen-nl": [200, 6, 11], "passagem-de-ano-pt": [175, 10, 22],
  "paste-ro": [450, 13, 22], "poisson-d-avril-fr": [167, 11, 22], "premier-mai-fr": [164, 6, 19],
  "prvi-maj-rs": [323, 14, 22], "quatorze-juillet-fr": [286, 17, 22], "reis-pt": [389, 10, 26],
  "rusalii-ro": [415, 12, 24], "sambra-oilor-ro": [596, 12, 36], "santo-amaro-pt": [184, 10, 22], "santo-antonio-pt": [289, 10, 24], "sanziene-ro": [408, 6, 22],
  "sao-joao-pt": [295, 30, 27], "sao-martinho-pt": [433, 10, 27], "senhora-da-agonia-pt": [347, 10, 18],
  "sf-andrei-ro": [494, 12, 21], "sf-ilie-ro": [579, 13, 32], "sf-maria-ro": [437, 13, 24],
  "siebenschlaefer-de": [157, 13, 21], "silvester-de": [163, 10, 14], snowman: [111, 13, 21],
  "sretenje-rs": [159, 6, 13], "tanjaua-ro": [561, 13, 29], "test-eggs": [329, 6], "test-hello": [199, 12],
  "test-midnight-fireworks": [330, 7], "test-tree-sleigh": [454, 13], "thanksgiving-us": [469, 20, 20],
  "unu-iunie-ro": [317, 7, 13], "vaskrs-rs": [221, 10, 14], "vinte-e-cinco-de-abril-pt": [157, 6, 18],
  "weihnachten-de": [295, 6, 17], "ziua-nationala-ro": [437, 12, 24],
  "nikoljdan-rs": [335, 59, 70], "djurdjevdan-rs": [324, 15, 30], "vrbica-rs": [187, 15, 30],
  "sveti-sava-rs": [219, 12, 25], "espirito-santo-pt": [336, 15, 30],
  "hanukkah-us": [304, 15, 30], "lunar-new-year-us": [486, 15, 30], "ramazanski-bajram-novi-pazar-rs": [330, 15, 30],
  "three-kings-day-us": [398, 14, 22], "farolitos-us": [184, 14, 22],
  "lei-day-us": [354, 18, 22],
  // The Dutch shows of 0.3.1.
  "sinterklaas-nl": [503, 15, 30], "ijsheiligen-nl": [281, 15, 30], "bevrijdingsdag-nl": [147, 15, 30], "carnaval-nl": [427, 15, 30], "vierdaagse-nl": [146, 15, 30],
  "paasvuren-nl": [290, 15, 30], "een-april-brielle-nl": [312, 15, 30], "luilak-nl": [138, 15, 30], "bloemencorso-zundert-nl": [491, 15, 30], "bloemencorso-bollenstreek-nl": [422, 15, 30],
  // The US shows of 0.3.2.
  "valentines-day-us": [279, 15, 30], "st-patricks-day-us": [168, 15, 30], "mardi-gras-us": [329, 15, 30],
  "dyngus-day-us": [156, 15, 30], "fastnacht-day-us": [338, 15, 30], "april-fools-day-us": [213, 15, 30],
  "sukkot-us": [284, 15, 30], "maine-maple-sunday-us": [171, 15, 30], "purim-us": [350, 15, 30],
  "passover-us": [346, 15, 30], "noche-de-san-juan-us": [135, 15, 30], "st-josephs-day-us": [210, 15, 30],
  "st-nicholas-day-us": [287, 15, 30], "pascha-us": [388, 15, 30], "rosh-hashanah-us": [325, 15, 30],
  "guadalupe-us": [283, 15, 30], "bonfires-on-the-levee-us": [311, 15, 30], "labor-day-carnival-us": [187, 15, 30],
  // The US shows of 0.3.4.
  "arbor-day-us": [181, 15, 30], "mothers-day-us": [185, 15, 30], "patriots-day-us": [275, 15, 30],
  "st-urhos-day-us": [139, 15, 30], "paczki-day-us": [145, 15, 30], "pork-and-sauerkraut-us": [153, 15, 30],
  "boys-day-us": [207, 15, 30], "st-lucia-day-us": [242, 15, 30], "diwali-us": [147, 15, 30],
  "eid-al-fitr-us": [227, 15, 30], "epiphany-us": [140, 15, 30], "juneteenth-us": [153, 15, 30],
  "kwanzaa-us": [163, 15, 30], "memorial-day-us": [170, 15, 30], "mid-autumn-us": [167, 15, 30],
  "mummers-us": [179, 15, 30], "pioneer-day-us": [172, 15, 30], "slaviq-us": [250, 15, 30],
  // Estimated from a local run, until a full run measures it.
  "edinburgh-fringe-gb": [300, 15, 30],
  // The UK shows of 0.3.4.
  "braemar-gathering-gb": [177, 15, 30], "calennig-gb": [181, 15, 30], "christmas-gb": [162, 15, 30], "easter-gb": [350, 15, 30],
  "halloween-gb": [145, 15, 30], "hogmanay-gb": [191, 15, 30], "horn-dance-gb": [147, 15, 30], "may-day-gb": [218, 15, 30],
  "notting-hill-carnival-gb": [123, 15, 30], "obby-oss-gb": [189, 15, 30], "pancake-day-gb": [172, 15, 30], "stir-up-sunday-gb": [189, 15, 30],
  "up-helly-aa-gb": [168, 15, 30], "wassail-gb": [200, 15, 30],
  // The French shows of 0.3.4.
  "braderie-de-lille-fr": [432, 15, 30], "carnaval-de-dunkerque-fr": [439, 15, 30], "epiphanie-fr": [274, 15, 30], "fet-kaf-fr": [287, 15, 30],
  "fete-des-lumieres-fr": [428, 15, 30], "flamme-du-canigou-fr": [414, 15, 30], "gayant-fr": [593, 15, 30], "matarii-i-nia-fr": [281, 15, 30],
  "mi-careme-fr": [199, 15, 30], "noel-provencal-fr": [851, 15, 30], "olentzero-fr": [517, 15, 30], "omelette-de-bessieres-fr": [216, 15, 30],
  "saint-jean-fr": [468, 15, 30], "saint-martin-fr": [457, 15, 30], "saint-medard-fr": [465, 15, 30], "saint-nicolas-fr": [575, 15, 30],
  "sainte-catherine-fr": [537, 15, 30], "schieweschlawe-fr": [272, 15, 30], "touloulou-fr": [342, 15, 30], "toussaint-fr": [287, 15, 30],
  "vaval-fr": [230, 15, 30], "vingt-deux-me-fr": [245, 15, 30],
  // The Serbian shows of 0.3.4.
  "bele-poklade-rs": [147, 15, 30], "bogojavljenje-rs": [329, 15, 30], "dan-primirja-rs": [404, 15, 30], "duzijanca-rs": [375, 15, 30],
  "ivanjdan-rs": [475, 15, 30], "korindjanje-rs": [156, 15, 30], "lazarice-rs": [185, 15, 30], "lilanje-rs": [497, 15, 30],
  "materice-rs": [173, 15, 30], "mladenci-rs": [162, 15, 30], "osmi-mart-rs": [215, 15, 30], "procka-rs": [167, 15, 30],
  "srpska-nova-godina-rs": [306, 15, 30], "sveti-trifun-rs": [172, 15, 30], "tucanijada-rs": [296, 15, 30], "vodeni-ponedeljak-rs": [162, 15, 30],
  // The Dutch, German and Portuguese shows of 0.3.4.
  "dia-di-rincon-nl": [242, 15, 30], "groningens-ontzet-nl": [199, 15, 30], "keti-koti-nl": [335, 15, 30], "meierblis-nl": [349, 15, 30],
  "ouwe-sunderklaas-nl": [426, 15, 30], "pinksterbruidjes-nl": [302, 15, 30], "sint-piter-nl": [373, 15, 30], "strao-nl": [207, 15, 30],
  "vloggeln-nl": [184, 15, 30], "barbaratag-de": [142, 15, 30], "georgiritt-de": [239, 15, 30], "johannistag-de": [151, 15, 30],
  "palmsonntag-de": [167, 15, 30], "pfingsten-de": [306, 15, 30], "pfingstritt-de": [244, 15, 30], "festa-dos-rapazes-pt": [217, 15, 30],
  "sao-pedro-pt": [206, 15, 30],
  // The German shows of 0.3.3.
  "vogelhochzeit-de": [164, 13, 12], "fastnacht-de": [373, 13, 17],
  "biikebrennen-de": [444, 15, 20], "funkenfeuer-de": [255, 15, 20], "osterbrunnen-de": [353, 15, 20], "osterraederlauf-de": [311, 15, 20], "erster-mai-de": [625, 15, 20], "vatertag-de": [164, 15, 20],
  "fronleichnam-de": [285, 15, 20], "friedensfest-de": [114, 15, 20],
  "mariae-himmelfahrt-de": [336, 15, 20], "erntedank-de": [293, 15, 20], "leonhardifahrt-de": [154, 15, 20], "rummelpottlaufen-de": [213, 15, 20], "sternsinger-de": [452, 15, 20], "nikolaus-de": [347, 15, 20],
  "sommertagszug-de": [204, 15, 20], "geissbock-de": [214, 15, 20], "brunnenfest-de": [461, 15, 20], "schwoermontag-de": [201, 15, 20], "lambertusfest-de": [225, 15, 20], "festzug-muenchen-de": [170, 15, 20],
  "unu-mai-ro": [162, 15, 20], "kirchweih-de": [344, 15, 20], "martensmann-de": [195, 15, 20], "martinisingen-de": [254, 15, 20], "wolfauslassen-de": [276, 15, 20], "advent-de": [154, 15, 20],
  // The everyday shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "alarm-clock-hunt": [329, 30, 43], "ants-moving": [91, 30, 20], "bats-dusk": [160, 28, 31], "bee-garden": [116, 32, 33], "bench-pigeons": [150, 23, 32], "big-ball": [102, 25, 29], "big-breath": [190, 25, 29],
  "bird-feeder": [147, 24, 32], "biscuit-bath": [138, 32, 26], "boot-cat": [153, 27, 32], breakfast: [217, 26, 28], "bremen-tower": [213, 26, 34], "burrow-rabbit": [219, 25, 35],
  "carrot-thief": [172, 31, 30], conga: [105, 53, 31], "crow-lid": [215, 32, 39], "crow-pitcher": [113, 27, 36], "dawn-chorus": [131, 25, 30], "dew-web": [138, 26, 33],
  "dressed-hedgehog": [104, 26, 26], "dust-bunnies": [147, 31, 25], "fallen-star": [189, 24, 33], "fog-eyes": [173, 29, 29], "fog-lantern": [188, 33, 32], "gap-troll": [168, 27, 32],
  "gingerbread-runner": [111, 25, 23], "granny-wolf": [206, 29, 32], grasshopper: [106, 25, 29], "hail-tortoise": [160, 28, 31], "hamster-ball": [163, 25, 25], "hares-nap": [156, 28, 31],
  hoarfrost: [141, 30, 29], "hut-cold-feet": [170, 33, 33], "ice-puddle": [195, 57, 32], "last-duckling": [130, 22, 26], "late-cockerel": [172, 24, 29], "lazy-beanstalk": [147, 24, 29],
  "leaf-pile": [103, 23, 32], "learner-carpet": [102, 28, 24], "lighthouse-snail": [117, 25, 25], "lizard-sunbath": [109, 26, 34], "low-grapes": [113, 50, 26], "midnight-coach": [185, 24, 30],
  "moon-rabbit": [185, 25, 28], "moth-lamp": [146, 30, 35], "night-fox": [200, 26, 32], "night-slippers": [224, 24, 27], "odd-sock": [208, 25, 33], "one-more": [169, 29, 37],
  "one-size-up": [101, 25, 30], "paddling-pool": [108, 25, 32], "palm-heatwave": [119, 26, 35], "pebble-thieves": [193, 26, 41], periscope: [128, 30, 28], "private-cloud": [146, 31, 30],
  "puddle-boots": [178, 29, 37], "runaway-hat": [211, 28, 33], "sausage-dog": [144, 24, 27], "sheep-jump": [181, 29, 29], "skateboard-tortoise": [85, 27, 26], "small-turnip": [132, 25, 34],
  snails: [176, 32, 38], "snow-bump": [199, 31, 38], stargazer: [134, 25, 31], "still-a-frog": [153, 24, 32], "storm-dog": [224, 29, 36], "tail-kettle": [155, 26, 28],
  "the-fin": [129, 26, 26], "toad-crossing": [133, 26, 35], "too-hot-too-cold": [195, 30, 33], tumbleweed: [148, 27, 27], "vacuum-rodeo": [192, 29, 30], "walking-teacup": [178, 28, 31],
  "walnut-captain": [168, 29, 30], "washing-line": [181, 27, 38], "woodlouse-bowls": [135, 31, 32], "worm-and-blackbird": [149, 28, 34], "wrong-hole": [108, 24, 30],
  // The Romanian shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "aproszentek-ro": [255, 32, 103], "boul-instrutat-ro": [200, 31, 63], "buna-vestire-ro": [223, 18, 74], "craciunul-batran-ro": [576, 27, 92],
  "ezer-szekely-leany-napja-ro": [246, 35, 85], "focul-lui-sumedru-ro": [216, 18, 74], "husvet-ro": [162, 25, 52], "iordanitul-ro": [214, 20, 36],
  "ispas-ro": [258, 24, 68], "jocul-ursilor-ro": [191, 28, 78], "kronenfest-ro": [220, 24, 78], "lasata-secului-ro": [233, 27, 67],
  "maiblasen-ro": [273, 20, 87], "melanca-ro": [214, 19, 47], "mosoaiele-ro": [255, 26, 101], "mucenici-ro": [216, 27, 68],
  "nawrez-ro": [243, 25, 79], "pesah-ro": [389, 19, 55], "pitarai-ro": [225, 28, 90], "plugarul-ro": [213, 28, 71],
  "probejenia-ro": [265, 26, 88], "purim-ro": [420, 25, 76], "ramazan-bayram-ro": [251, 31, 98], "sangeorz-ro": [252, 25, 86],
  "santoader-ro": [357, 28, 61], "targul-de-fete-ro": [323, 23, 70], "targul-de-la-negreni-ro": [465, 19, 54], "trifonul-viilor-ro": [232, 16, 88],
  "udatoriul-ro": [227, 24, 72], "udatul-ionilor-ro": [213, 20, 80], "udatul-ro": [228, 21, 81], "urzelnlauf-ro": [201, 25, 87],
  "ziua-ursului-ro": [231, 31, 83],
  // The Swedish shows of 0.3.7, measured on a busy machine: upper bounds, until a full run measures them.
  "advent-se": [337, 15, 94], "alla-helgons-dag-se": [293, 28, 108], "cortegen-se": [339, 20, 97], "fettisdagen-se": [337, 15, 67],
  "forsta-april-se": [299, 13, 98], "fruntimmersveckan-se": [259, 18, 76], "gavlebocken-se": [314, 17, 79], "jokkmokks-marknad-se": [317, 16, 82],
  "jul-se": [463, 16, 92], "kanelbullens-dag-se": [313, 15, 85], "knutmasso-se": [299, 20, 72], "kraftskiva-se": [301, 15, 75],
  "kristi-himmelsfardsdag-se": [295, 23, 84], "lucia-se": [363, 17, 89], "martensafton-se": [263, 16, 70], "medeltidsveckan-se": [337, 23, 99],
  "midsommar-se": [345, 19, 91], "nyar-se": [203, 18, 52], "pask-se": [483, 19, 59], "samernas-nationaldag-se": [256, 25, 77],
  "sista-april-se": [303, 20, 81], "surstromming-se": [292, 19, 100], "tjugondag-knut-se": [366, 15, 80], "vaffeldagen-se": [365, 15, 88],
  "valborg-se": [247, 17, 69],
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
