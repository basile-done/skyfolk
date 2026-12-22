// The unit tests, whole or in shards.
//
//   node tests/tools/unit-shards.mjs --all       every file (npm run test:unit)
//   node tests/tools/unit-shards.mjs --run 3/20  shard 3 of 20 (npm run
//                                                test:unit-shard -- 3/20, as the
//                                                workflow's "unit" job runs it)
//   node tests/tools/unit-shards.mjs             prints the plan at the
//                                                workflow's count
//   … --all --quiet (npm run test:unit:quiet)    the totals and each failure
//                                                in full, no line per passing
//                                                test (also SF_QUIET=1;
//                                                tests/tools/quiet-reporter.mjs)
//
// Either way the test builds are written once, before any file starts, and
// the files run with SF_PREBUILT=1, so none builds again (dev/build.mjs,
// testBuilds()). The shard count and limits are in tests/ci-config.json.
//
// The split: the files, longest first, each placed on the shard whose total
// stays the lowest (ties to the lower shard number), timed by UNIT_SECONDS:
// each file in a process of its own on a four-core machine, three at a time,
// with the builds written before (22 December 2026); a file the table does
// not name counts DEFAULT_UNIT_SECONDS. Only the file list and the table
// decide the plan, so a new file is placed with no change here; refresh the
// table when a file grows a lot (GitHub's runner may take longer, and each
// shard adds about a minute of setup there).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { writeTestBuilds } from "../../dev/build.mjs";
import { CI } from "./ci-config.mjs";
import { quietArgs, wantsQuiet } from "./quiet.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const UNIT_DIR = path.join(ROOT, "tests", "unit");
export const UNIT_COUNT = CI.unit.shards;
export const DEFAULT_UNIT_SECONDS = 1;
export const UNIT_SECONDS = {
  "pre-push.test.mjs": 168,
  "build.test.mjs": 35,
  "heading-text.test.mjs": 28,
  "show-files.test.mjs": 18,
  "editor.test.mjs": 18,
  "shards.test.mjs": 15,
  "dev-build.test.mjs": 12,
  "puddles.test.mjs": 11,
  "conformance.test.mjs": 9,
  "facts.test.mjs": 9,
  "about.test.mjs": 8,
  "frame.test.mjs": 8,
  "quiet-reporter.test.mjs": 5,
  "date-rules.test.mjs": 5,
  "clock.test.mjs": 5,
};

// Every unit test file, as a path from the repository root with "/".
export function unitFiles(dir = UNIT_DIR) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".test.mjs")) out.push(path.relative(ROOT, p).split(path.sep).join("/"));
    }
  };
  walk(dir);
  return out;
}

const unitKey = (f) => f.replace(/^tests\/unit\//, "");
export const unitSeconds = (f, table = UNIT_SECONDS) => table[unitKey(f)] ?? DEFAULT_UNIT_SECONDS;

export function planUnit({ files = unitFiles(), count = UNIT_COUNT, table = UNIT_SECONDS } = {}) {
  const shards = Array.from({ length: count }, (_, i) => ({ shard: i + 1, files: [], est: 0 }));
  const order = [...files].sort((a, b) => unitSeconds(b, table) - unitSeconds(a, table) || a.localeCompare(b));
  for (const f of order) {
    const s = shards.reduce((best, x) => (x.est < best.est ? x : best));
    s.files.push(f);
    s.est += unitSeconds(f, table);
  }
  for (const s of shards) s.files.sort();
  return shards;
}

export function parseUnitShard(spec) {
  const m = /^(\d+)\/(\d+)$/.exec(String(spec || "").trim());
  if (!m || +m[1] < 1 || +m[1] > +m[2]) throw new Error(`expected a shard like 3/20, not "${spec}"`);
  return { index: +m[1], count: +m[2] };
}

function runFiles(files, quiet = false) {
  writeTestBuilds();
  console.log("test builds: written to tests/.build/ (the files run with SF_PREBUILT=1)");
  const r = spawnSync(process.execPath, ["--test", ...(quiet ? quietArgs() : []), ...files], { cwd: ROOT, env: { ...process.env, SF_PREBUILT: "1" }, stdio: "inherit" });
  return r.status ?? 1;
}

export function main(argv) {
  const at = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
  const quiet = wantsQuiet(argv);
  if (argv.includes("--all")) return runFiles(unitFiles(), quiet);
  if (at("--run")) {
    const { index, count } = parseUnitShard(at("--run"));
    const s = planUnit({ count })[index - 1];
    console.log(`unit shard ${index}/${count}: ${s.files.length} files, ~${Math.round(s.est)} s measured locally`);
    if (!s.files.length) return 0;
    return runFiles(s.files, quiet);
  }
  const p = planUnit();
  for (const s of p) console.log(`${String(s.shard).padStart(2)}  ~${String(Math.round(s.est)).padStart(4)} s  ${s.files.map(unitKey).join(", ")}`);
  console.log(`${p.length} shards (tests/ci-config.json, unit.shards), the longest ~${Math.round(Math.max(...p.map((s) => s.est)))} s locally, the limit ${CI.unit.shardMinutes} min a shard on GitHub`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
