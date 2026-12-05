// Splits the browser suite into shards for the CI workflow
// (.github/workflows/tests.yml), balanced by expected duration.
//
//   node tests/tools/shards.mjs              # print the plan (15 shards)
//   node tests/tools/shards.mjs --count 8    # the plan for another count
//   node tests/tools/shards.mjs --run 3/15   # run shard 3 of 15 (npm run test:shard -- 3/15)
//
// The work is every tests/browser/**/*.test.mjs file, except that the two
// conformance files, which loop over every season, are split by season: a
// shard that gets seasons runs both conformance files with SF_SEASON=<its
// seasons> (tests/browser/lib/conformance.mjs). Every other file goes to
// exactly one shard. Files and seasons are found on disk, so a new one is
// never left out; one missing from the timing table below gets a default
// estimate.
//
// Each shard runs its files two at a time (--test-concurrency=2), so its
// time is estimated as two lanes: files longest first, each on the lane that
// is free first. Units (a file, or one season of both conformance files) are
// placed longest first on the shard whose estimate stays the lowest, ties to
// the lower shard number: the plan depends only on the file list, the season
// list and the table.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { seasonFiles, FIXTURE_SEASONS } from "../../dev/build.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const BROWSER_DIR = path.join(ROOT, "tests", "browser");
export const CONFORMANCE = ["conformance-parts.test.mjs", "conformance-rules.test.mjs"];
export const DEFAULT_COUNT = 16;

// Seconds per file and per season, from a full local run (Node 24, system
// Chrome, --test-concurrency=2; November 2026). Rough is fine: they only
// balance the shards. Refresh them when a file changes a lot.
export const FILE_SECONDS = {
  "caps.test.mjs": 10, "demo.test.mjs": 12, "puddles.test.mjs": 90, "dev-build.test.mjs": 46, "editor.test.mjs": 30, "dialogs.test.mjs": 33, "fallback.test.mjs": 28, "keep-clear.test.mjs": 1200,
  "looks.test.mjs": 80, "render.test.mjs": 3, "santa.test.mjs": 71, "schedule.test.mjs": 240,
  "screens.test.mjs": 290, "scroll.test.mjs": 85, "selftest-real-ha.test.mjs": 96, "selftest.test.mjs": 125,
  "show-files.test.mjs": 80, "sleigh.test.mjs": 95, "sleigh-gifts.test.mjs": 73, "tree.test.mjs": 40, "fireworks.test.mjs": 106, "midnight.test.mjs": 59, "eggs.test.mjs": 82, "teardown.test.mjs": 32, "url-preview.test.mjs": 34,
  "phases.test.mjs": 500, "phases-sequences.test.mjs": 160,
  "seasons/anul-nou.test.mjs": 52, "seasons/armindeni.test.mjs": 110, "seasons/boboteaza.test.mjs": 96, "seasons/chandeleur-fr.test.mjs": 130, "seasons/fete-de-la-musique-fr.test.mjs": 120, "seasons/poisson-d-avril-fr.test.mjs": 110, "seasons/premier-mai-fr.test.mjs": 130, "seasons/quatorze-juillet-fr.test.mjs": 130, "seasons/bozic-rs.test.mjs": 105, "seasons/prvi-maj-rs.test.mjs": 165, "seasons/sretenje-rs.test.mjs": 120, "seasons/caloianul.test.mjs": 103,
  "seasons/christmas.test.mjs": 113, "seasons/christmas-us.test.mjs": 150, "seasons/noel-fr.test.mjs": 80, "seasons/cucii.test.mjs": 76, "seasons/weihnachten-de.test.mjs": 70, "seasons/silvester-de.test.mjs": 125, "seasons/new-year-us.test.mjs": 150, "seasons/jour-de-l-an-fr.test.mjs": 110, "seasons/oud-en-nieuw-nl.test.mjs": 110, "seasons/nova-godina-rs.test.mjs": 105, "seasons/ostern-de.test.mjs": 115, "seasons/pasen-nl.test.mjs": 240, "seasons/easter-us.test.mjs": 220, "seasons/paques-fr.test.mjs": 120, "seasons/vaskrs-rs.test.mjs": 200,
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
export const DEFAULT_FILE = 60, DEFAULT_SEASON = [390, 7];
const START = 2; // per file: browser launch and test build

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

// Two lanes, longest first, each job on the lane free first.
export function laneTime(jobs) {
  const lanes = [0, 0];
  for (const j of [...jobs].sort((a, b) => b - a)) lanes[lanes[0] <= lanes[1] ? 0 : 1] += j;
  return Math.max(...lanes);
}

// A shard's jobs: { file: seconds }, the conformance files summed over its seasons.
function jobsOf(s, seasonSec) {
  const jobs = Object.fromEntries(s.files.map((f) => [f, s.sec[f]]));
  if (s.seasons.length) CONFORMANCE.forEach((f, i) => { jobs[f] = START + s.seasons.reduce((t, id) => t + seasonSec(id)[i], 0); });
  return jobs;
}

// The plan: [{ shard, files, seasons, jobs, est }], shard counted from 1.
export function plan({ files = browserFiles(), seasons = seasonIds(), count = DEFAULT_COUNT, fileSec = FILE_SECONDS, seasonSec = SEASON_SECONDS } = {}) {
  if (!Number.isInteger(count) || count < 1) throw new Error(`shard count must be a positive integer, not ${count}`);
  const fsec = (f) => START + (fileSec[f] ?? DEFAULT_FILE);
  const ssec = (id) => seasonSec[id] ?? DEFAULT_SEASON;
  const hasConf = CONFORMANCE.filter((f) => files.includes(f));
  const units = [
    ...files.filter((f) => !CONFORMANCE.includes(f)).map((f) => ({ key: f, file: f, sec: fsec(f) })),
    ...(hasConf.length ? seasons.map((id) => ({ key: `season ${id}`, season: id, sec: ssec(id)[0] + ssec(id)[1] })) : []),
  ].sort((a, b) => b.sec - a.sec || (a.key < b.key ? -1 : 1));
  const shards = Array.from({ length: count }, (_, i) => ({ shard: i + 1, files: [], seasons: [], sec: {}, est: 0 }));
  const estOf = (s) => laneTime(Object.values(jobsOf(s, ssec)));
  for (const u of units) {
    let best = null, bestEst = Infinity;
    for (const s of shards) {
      const t = { ...s, files: u.file ? [...s.files, u.file] : s.files, seasons: u.season ? [...s.seasons, u.season] : s.seasons, sec: u.file ? { ...s.sec, [u.file]: u.sec } : s.sec };
      const e = estOf(t);
      if (e < bestEst) { best = s; bestEst = e; }
    }
    if (u.file) { best.files.push(u.file); best.sec[u.file] = u.sec; } else best.seasons.push(u.season);
    best.est = bestEst;
  }
  return shards.map((s) => {
    const seasonsInOrder = seasons.filter((id) => s.seasons.includes(id));
    const jobs = jobsOf({ ...s, seasons: seasonsInOrder }, ssec);
    // the files longest first, so the test runner's two lanes start with the long ones
    const order = Object.keys(jobs).filter((f) => s.files.includes(f) || hasConf.includes(f)).sort((a, b) => jobs[b] - jobs[a] || (a < b ? -1 : 1));
    return { shard: s.shard, files: order, seasons: seasonsInOrder, jobs, est: laneTime(order.map((f) => jobs[f])) };
  });
}

// "3/8" -> { index: 3, count: 8 }
export function parseShard(spec) {
  const m = /^(\d+)\/(\d+)$/.exec(String(spec || "").trim());
  if (!m || +m[1] < 1 || +m[1] > +m[2]) throw new Error(`expected a shard like 3/8, not "${spec}"`);
  return { index: +m[1], count: +m[2] };
}

const min = (s) => (s / 60).toFixed(1);
export function describePlan(p, count = p.length, totals = true) {
  const lines = [];
  for (const s of p) {
    lines.push(`shard ${s.shard}/${count}: ~${min(s.est)} min (${s.files.length} files)`);
    for (const f of s.files) lines.push(`  ${f.padEnd(38)} ${String(Math.round(s.jobs[f])).padStart(4)} s`);
    if (s.seasons.length) lines.push(`  SF_SEASON=${s.seasons.join(",")}`);
  }
  if (!totals) return lines.join("\n");
  const total = p.reduce((t, s) => t + Object.values(s.jobs).reduce((a, b) => a + b, 0), 0);
  lines.push(`total ${min(total)} min of tests; longest shard ~${min(Math.max(...p.map((s) => s.est)))} min (plus setup)`);
  return lines.join("\n");
}

function main(argv) {
  const at = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
  if (argv.includes("--run")) {
    const { index, count } = parseShard(at("--run"));
    const s = plan({ count })[index - 1];
    console.log(describePlan([s], count, false));
    if (!s.files.length) return 0;
    const env = { ...process.env };
    if (s.seasons.length) env.SF_SEASON = s.seasons.join(","); else delete env.SF_SEASON;
    const r = spawnSync(process.execPath, ["--test", "--test-concurrency=2", ...s.files.map((f) => `tests/browser/${f}`)], { cwd: ROOT, env, stdio: "inherit" });
    return r.status ?? 1;
  }
  console.log(describePlan(plan({ count: at("--count") ? +at("--count") : DEFAULT_COUNT })));
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
