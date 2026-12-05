// Splits the browser suite into shards for the CI workflow
// (.github/workflows/tests.yml) and the local full run
// (tests/tools/full-run.mjs), balanced by expected duration.
//
//   node tests/tools/shards.mjs                       # print the plan (32 shards)
//   node tests/tools/shards.mjs --count 8             # the plan for another count
//   node tests/tools/shards.mjs --extra-shows 16:250  # as if 16 more shows came, each 250 s (a dry run)
//   node tests/tools/shards.mjs --run 3/32            # run shard 3 of 32 (npm run test:shard -- 3/32)
//
// The work is every tests/browser/**/*.test.mjs file, except that the files
// that loop over every show are split by show (SPLIT below: the two
// conformance files, keep-clear.test.mjs and phases.test.mjs): a shard that
// gets shows runs those files with SF_SEASON=<its shows>
// (tests/browser/lib/split.mjs), and the tests of keep-clear and phases not
// about one show run in one shard (SF_SHARED). Every other file goes to
// exactly one shard. Files and shows are found on disk, so a new one is
// never left out; one missing from the timing tables below gets a default
// estimate. The tables come from a full run: node tests/tools/timings.mjs
// <its folder> prints them refreshed.
//
// Each shard runs its files two at a time (--test-concurrency=2), so its
// time is estimated as two lanes: files longest first, each on the lane that
// is free first. Units (a file, one show of every split file, or the shared
// tests of a split file) are placed longest first on the shard whose
// estimate stays the lowest, ties to the lower shard number: the plan
// depends only on the file list, the show lists and the tables.
//
// The count: a shard should end within TARGET_MINUTES, its estimate raised
// by MARGIN (shards of a loaded run took up to ~10% over their estimate,
// December 2026). shardsFor() is the fewest shards that do; DEFAULT_COUNT
// is the workflow's matrix and the local run's count, and
// tests/unit/shards.test.mjs fails when it is fewer.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { seasonFiles, FIXTURE_SEASONS } from "../../dev/build.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BROWSER_DIR = path.join(ROOT, "tests", "browser");
export const CONFORMANCE = ["conformance-parts.test.mjs", "conformance-rules.test.mjs"];
export const DEFAULT_COUNT = 32, TARGET_MINUTES = 20, MARGIN = 1.15;

// Seconds per file and per season, from a full local run (Node 24, system
// Chrome, --test-concurrency=2; November 2026). Rough is fine: they only
// balance the shards. Refresh them when a file changes a lot.
export const FILE_SECONDS = {
  "caps.test.mjs": 10, "demo.test.mjs": 12, "puddles.test.mjs": 90, "dev-build.test.mjs": 46, "editor.test.mjs": 30, "dialogs.test.mjs": 33, "fallback.test.mjs": 28,
  "looks.test.mjs": 80, "render.test.mjs": 3, "santa.test.mjs": 71, "schedule.test.mjs": 240,
  "screens.test.mjs": 290, "scroll.test.mjs": 85, "selftest-real-ha.test.mjs": 96, "selftest.test.mjs": 125,
  "show-files.test.mjs": 80, "sleigh.test.mjs": 95, "sleigh-gifts.test.mjs": 73, "tree.test.mjs": 40, "fireworks.test.mjs": 106, "midnight.test.mjs": 59, "eggs.test.mjs": 82, "teardown.test.mjs": 32, "url-preview.test.mjs": 34,
  "phases-sequences.test.mjs": 160,
  "seasons/anul-nou.test.mjs": 52, "seasons/armindeni.test.mjs": 110, "seasons/boboteaza.test.mjs": 96, "seasons/chandeleur-fr.test.mjs": 130, "seasons/fete-de-la-musique-fr.test.mjs": 120, "seasons/poisson-d-avril-fr.test.mjs": 110, "seasons/premier-mai-fr.test.mjs": 130, "seasons/quatorze-juillet-fr.test.mjs": 130, "seasons/bozic-rs.test.mjs": 105, "seasons/prvi-maj-rs.test.mjs": 165, "seasons/sretenje-rs.test.mjs": 120, "seasons/caloianul.test.mjs": 103,
  "seasons/christmas.test.mjs": 113, "seasons/christmas-us.test.mjs": 150, "seasons/noel-fr.test.mjs": 80, "seasons/cucii.test.mjs": 76, "seasons/weihnachten-de.test.mjs": 70, "seasons/silvester-de.test.mjs": 125, "seasons/new-year-us.test.mjs": 150, "seasons/jour-de-l-an-fr.test.mjs": 110, "seasons/oud-en-nieuw-nl.test.mjs": 110, "seasons/nova-godina-rs.test.mjs": 105, "seasons/ostern-de.test.mjs": 115, "seasons/pasen-nl.test.mjs": 240, "seasons/easter-us.test.mjs": 220, "seasons/paques-fr.test.mjs": 180, "seasons/vaskrs-rs.test.mjs": 200,
  "seasons/dauwtrappen-nl.test.mjs": 165, "seasons/dierendag-nl.test.mjs": 110, "seasons/dragobete.test.mjs": 70, "seasons/fireflies.test.mjs": 110, "seasons/florii.test.mjs": 70, "seasons/ignat.test.mjs": 76,
  "seasons/junii-brasovului.test.mjs": 105, "seasons/karneval-de.test.mjs": 120, "seasons/kerst-nl.test.mjs": 60, "seasons/koningsdag-nl.test.mjs": 115, "seasons/martinstag-de.test.mjs": 120, "seasons/siebenschlaefer-de.test.mjs": 110, "seasons/lazarelul.test.mjs": 92,
  "seasons/martisor.test.mjs": 103, "seasons/maslenita.test.mjs": 143, "seasons/mos-nicolae.test.mjs": 29, "seasons/opt-martie.test.mjs": 96,
  "seasons/paparuda.test.mjs": 105, "seasons/paste.test.mjs": 58, "seasons/sambra-oilor.test.mjs": 162, "seasons/rusalii.test.mjs": 75, "seasons/sanziene.test.mjs": 58,
  "seasons/sf-andrei.test.mjs": 94, "seasons/sf-ilie.test.mjs": 121, "seasons/sf-maria.test.mjs": 82,
  "seasons/snowman.test.mjs": 49, "seasons/tanjaua.test.mjs": 97, "seasons/unu-iunie.test.mjs": 79, "seasons/ziua-nationala.test.mjs": 62,
  "seasons/thanksgiving-us.test.mjs": 160, "seasons/halloween-us.test.mjs": 125, "seasons/independence-day-us.test.mjs": 150, "seasons/groundhog-day-us.test.mjs": 140,
};
// [conformance-parts, conformance-rules] seconds for one season. Since every
// part plays in every condition family and temperature band (8 runs a part,
// lib/matrix.mjs) conformance-parts takes about four times what it did: the
// parts of christmas, ignat, rusalii, sanziene, sf-ilie, sf-maria, snowman,
// unu-iunie, ziua-nationala and test-hello measured (November 2026, one file at a time),
// the others scaled by that factor. The nine regional shows' parts measured
// in December 2026 (both files at once).
export const SEASON_SECONDS = {
  "anul-nou": [375, 7], "chandeleur-fr": [480, 12], "fete-de-la-musique-fr": [480, 12], "poisson-d-avril-fr": [480, 12], "premier-mai-fr": [480, 12], "quatorze-juillet-fr": [480, 12], "dauwtrappen-nl": [300, 12], "dierendag-nl": [420, 12], "koningsdag-nl": [450, 12], "bozic-rs": [450, 12], "prvi-maj-rs": [450, 12], "sretenje-rs": [400, 12], armindeni: [420, 12], boboteaza: [275, 11], caloianul: [545, 12], christmas: [495, 9],
  cucii: [400, 18], dragobete: [415, 7], fireflies: [60, 7], florii: [425, 7], ignat: [465, 9], "junii-brasovului": [330, 12],
  lazarelul: [315, 16], martisor: [290, 7], maslenita: [725, 12], "mos-nicolae": [360, 7], "opt-martie": [450, 7],
  paparuda: [395, 6], paste: [360, 7], rusalii: [460, 6], "sambra-oilor": [475, 12], sanziene: [360, 7],
  "sf-andrei": [490, 6], "sf-ilie": [505, 6], "sf-maria": [440, 6], snowman: [105, 7], tanjaua: [555, 12],
  "karneval-de": [480, 12], "martinstag-de": [450, 12], "siebenschlaefer-de": [380, 10],
  "test-hello": [170, 6], "test-tree-sleigh": [435, 30], "christmas-us": [450, 12], "noel-fr": [480, 12], "unu-iunie": [270, 7], "ziua-nationala": [385, 6], "weihnachten-de": [360, 12], "silvester-de": [225, 35], "new-year-us": [220, 40], "test-midnight-fireworks": [340, 34], "test-eggs": [300, 33], "kerst-nl": [465, 32], "jour-de-l-an-fr": [300, 40], "oud-en-nieuw-nl": [400, 30], "nova-godina-rs": [195, 32], "ostern-de": [225, 32], "pasen-nl": [225, 35], "easter-us": [230, 33], "paques-fr": [240, 32], "vaskrs-rs": [250, 39],
  "thanksgiving-us": [450, 12], "halloween-us": [450, 12], "independence-day-us": [400, 12], "groundhog-day-us": [400, 12],
};
// Seconds for one show in the other files split by show, the per-show test
// of each (keep-clear: its main part played with the strip lower down;
// phases: every date of the holiday at every step of every simulated day),
// and the tests of each not about one show (SHARED_SECONDS, run in one
// shard). Until a full run measures them (node tests/tools/timings.mjs):
// keep-clear took ~23 min for 60 shows and ~30 min for 76 in one file,
// phases ~8 min for 60 (December 2026).
export const SHOW_SECONDS = {
  "keep-clear.test.mjs": {},
  "phases.test.mjs": {},
};
export const SHARED_SECONDS = { "keep-clear.test.mjs": 150, "phases.test.mjs": 120 };
export const DEFAULT_FILE = 60, DEFAULT_SEASON = [390, 7], DEFAULT_SHOW = { "keep-clear.test.mjs": 24, "phases.test.mjs": 7 };
const START = 2; // per file: browser launch and test build

// The files split by show: which shows each checks ("fixtures": every season
// of the fixtures build, test seasons included; "shipped": the shows of the
// card), and its seconds for one show. A shard that gets shows runs every
// split file that checks one of them with SF_SEASON=<its shows>
// (tests/browser/lib/split.mjs); keep-clear's and phases' other tests run in
// one shard, the one SF_SHARED names them in.
export const SPLIT = {
  "conformance-parts.test.mjs": { shows: "fixtures", sec: (t, id) => (t.seasonSec[id] ?? DEFAULT_SEASON)[0] },
  "conformance-rules.test.mjs": { shows: "fixtures", sec: (t, id) => (t.seasonSec[id] ?? DEFAULT_SEASON)[1] },
  "keep-clear.test.mjs": { shows: "shipped", sec: (t, id) => t.showSec["keep-clear.test.mjs"]?.[id] ?? DEFAULT_SHOW["keep-clear.test.mjs"] },
  "phases.test.mjs": { shows: "shipped", sec: (t, id) => t.showSec["phases.test.mjs"]?.[id] ?? DEFAULT_SHOW["phases.test.mjs"] },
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
// The card's own shows (keep-clear and phases check these), in build order.
export const showIds = () => seasonFiles().map((s) => s.id);

// Two lanes, longest first, each job on the lane free first.
export function laneTime(jobs) {
  const lanes = [0, 0];
  for (const j of [...jobs].sort((a, b) => b - a)) lanes[lanes[0] <= lanes[1] ? 0 : 1] += j;
  return Math.max(...lanes);
}

// The plan: [{ shard, files, seasons, shared, jobs, est }], shard counted
// from 1. seasons: the shard's shows (SF_SEASON), in build order; shared:
// the split files whose other tests run there (SF_SHARED); jobs: seconds per
// file; est: seconds on two lanes. A unit is a file, one show of every split
// file that checks it, or the shared tests of a split file. Units are placed
// longest first on the shard whose estimate stays the lowest, ties to the
// lower shard number; the shared tests last, on a shard that checks shows
// of that file (else SF_SEASON would be empty, which means every show).
export function plan({ files = browserFiles(), seasons = seasonIds(), shows = showIds(), count = DEFAULT_COUNT, fileSec = FILE_SECONDS, seasonSec = SEASON_SECONDS, showSec = SHOW_SECONDS, sharedSec = SHARED_SECONDS } = {}) {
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
      const e = laneTime(Object.values(jobsOf(add(s, u))));
      if (e < bestEst) { best = s; bestEst = e; }
    }
    Object.assign(best, add(best, u), { est: bestEst });
  }
  return shards.map((s) => {
    const t = { ...s, seasons: allShows.filter((id) => s.seasons.includes(id)), shared: split.filter((f) => s.shared.includes(f)) };
    const jobs = jobsOf(t);
    // the files longest first, so the test runner's two lanes start with the long ones
    const order = Object.keys(jobs).sort((a, b) => jobs[b] - jobs[a] || (a < b ? -1 : 1));
    return { shard: s.shard, files: order, seasons: t.seasons, shared: t.shared, jobs, est: laneTime(order.map((f) => jobs[f])) };
  });
}

// "3/8" -> { index: 3, count: 8 }
export function parseShard(spec) {
  const m = /^(\d+)\/(\d+)$/.exec(String(spec || "").trim());
  if (!m || +m[1] < 1 || +m[1] > +m[2]) throw new Error(`expected a shard like 3/8, not "${spec}"`);
  return { index: +m[1], count: +m[2] };
}

// The fewest shards (up to `max`) whose longest estimate, raised by MARGIN,
// stays within TARGET_MINUTES; null when none does.
export function shardsFor(opts = {}, { minutes = TARGET_MINUTES, margin = MARGIN, max = 64 } = {}) {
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
    seasonSec: { ...seasonSec, ...Object.fromEntries(ids.map((id) => [id, [sec, DEFAULT_SEASON[1]]])) },
  };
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
  return `total ${min(total)} min of tests; longest shard ~${min(Math.max(...p.map((s) => s.est)))} min (plus setup)`;
};

function main(argv) {
  const at = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  if (argv.includes("--run")) {
    const { index, count } = parseShard(at("--run"));
    const s = plan({ count })[index - 1];
    console.log(describePlan([s], count, false));
    if (!s.files.length) return 0;
    const r = spawnSync(process.execPath, ["--test", "--test-concurrency=2", ...s.files.map((f) => `tests/browser/${f}`)], { cwd: ROOT, env: shardEnv(s), stdio: "inherit" });
    return r.status ?? 1;
  }
  let opts = {};
  if (at("--extra-shows")) {
    const m = /^(\d+):(\d+)$/.exec(at("--extra-shows"));
    if (!m) throw new Error(`--extra-shows takes <count>:<seconds>, like 16:250`);
    opts = withExtraShows(+m[1], +m[2]);
  }
  const count = at("--count") ? +at("--count") : DEFAULT_COUNT;
  console.log(describePlan(plan({ ...opts, count })));
  const need = shardsFor(opts);
  console.log(`fewest shards within ${TARGET_MINUTES} min with a ${Math.round((MARGIN - 1) * 100)}% margin: ${need ?? "none up to 64"}; DEFAULT_COUNT is ${DEFAULT_COUNT}`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
