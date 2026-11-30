#!/usr/bin/env node
// Assemble dist/skyfolk.js from src/ (no dependencies, no transpiling:
// plain concatenation in a fixed order).
//
//   npm run build                         # -> dist/skyfolk.js (the shipped file)
//   node dev/build.mjs --check            # exit 1 if dist/skyfolk.js is stale
//   npm run build:dev                     # -> dist-dev/skyfolk-dev.js + dist-dev/skyfolk-dev-selftest.js
//                                         #    (the dev build: git-ignored, never released)
//   node dev/build.mjs --out x.js --extra tests/fixtures/seasons   # a test build with extra seasons
//
// Order (deterministic, by sorted file name in each folder):
//   header.js                 the header comment ({{SEASONS}} becomes the list of seasons)
//   core/*.js                 sky, art, calendar, cards, decorations, show, toolkit, registry, scheduler
//   seasons/*.js              one block per season (files starting with "_" are skipped)
//   [--extra dirs]/*.js       test-only seasons, same rules
//   card/*.js                 self-test loader, the card element, the __test export
// Every season file is wrapped in a block ({ ... }), so its top-level names
// stay local to it: two seasons may both declare `const SPRITE`. A season
// registers itself with defineSeason({...}) (core/80-seasons.js).
//
// The dev build is the same text with two lines of core/01-names.js
// rewritten: CHANNEL picks the dev table of page names (card type
// skyfolk-card-dev, its own ids, globals and self-test file) and BUILD_STAMP
// carries the commit for the console banner ("Skyfolk dev 0.1.0+abc1234",
// "-dirty" when the tree has changes, "+unknown" without git). Its self-test
// is a copy of dist/skyfolk-selftest.js under the dev name: the self-test
// takes every page name from the card (__test.names).
// The first line of a season file must be "// <id>: <one-line summary>"; the
// summary goes into the header comment.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import vm from "node:vm";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SRC = path.join(ROOT, "src");
export const OUT = path.join(ROOT, "dist", "skyfolk.js");
export const SELFTEST = path.join(ROOT, "dist", "skyfolk-selftest.js");
export const FIXTURE_SEASONS = path.join(ROOT, "tests", "fixtures", "seasons");
export const DEV_DIR = path.join(ROOT, "dist-dev");
export const DEV_OUT = path.join(DEV_DIR, "skyfolk-dev.js");
export const DEV_SELFTEST = path.join(DEV_DIR, "skyfolk-dev-selftest.js");

const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n").replace(/\s+$/, "") + "\n";
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".js") && !f.startsWith("_")).sort() : []).map((f) => path.join(dir, f));
const rel = (f) => path.relative(SRC, f).split(path.sep).join("/");

// The season files of a build: [{ file, id, summary }].
export function seasonFiles(extra = []) {
  return [path.join(SRC, "seasons"), ...extra].flatMap(list).map((file) => {
    const first = read(file).split("\n", 1)[0];
    const m = /^\/\/ ([a-z][a-z0-9-]*): (.+)$/.exec(first);
    const id = path.basename(file, ".js");
    if (!m) throw new Error(`${file}: the first line must be "// ${id}: <one-line summary>"`);
    if (m[1] !== id) throw new Error(`${file}: the first line names "${m[1]}", the file is "${id}"`);
    return { file, id, summary: m[2] };
  });
}

// ---- names and calendar facts
// The top-level names the core declares (core/*.js and card/*.js; a name
// declared with `let` is left out: it can change after a show file has read
// it). A show uses the ones that appear in its source.
export function coreNames() {
  const names = new Set();
  for (const f of [...list(path.join(SRC, "core")), ...list(path.join(SRC, "card"))]) for (const line of read(f).split("\n")) {
    let m;
    if ((m = /^(?:export\s+)?(?:async\s+)?function\*?\s+([A-Za-z_$][\w$]*)/.exec(line)) || (m = /^(?:export\s+)?class\s+([A-Za-z_$][\w$]*)/.exec(line))) names.add(m[1]);
    else if ((m = /^(?:export\s+)?const\s+(.*)/.exec(line))) {
      // the declarators at bracket depth 0: "const A = 1, B = f(x, y);"
      let depth = 0, cur = "";
      const parts = [];
      for (const ch of m[1]) {
        if ("([{".includes(ch)) depth++;
        else if (")]}".includes(ch)) depth--;
        if (ch === "," && depth === 0) { parts.push(cur); cur = ""; } else cur += ch;
      }
      parts.push(cur);
      for (const p of parts) { const n = /^\s*([A-Za-z_$][\w$]*)\s*(=|;|$)/.exec(p); if (n) names.add(n[1]); }
    }
  }
  names.delete("__test");
  return [...names].sort();
}
// The core names a show's source uses (a word in a comment counts too: an
// unused name costs nothing).
export const namesUsed = (src, core = coreNames()) => { const words = new Set(src.match(/[A-Za-z_$][\w$]*/g)); return core.filter((n) => words.has(n)); };
// A show's source as the body of a function of the core's toolkit K: the
// names it uses are unpacked from K, and its own code is a block, so its
// top-level names stay local and may shadow a core name.
export const showBody = (src, names) => `"use strict";\nconst { ${names.join(", ")} } = K;\n{ // the show's own code\n${src}} // end of the show's own code\n`;

// The calendar facts of each season (factsOf in core/80-seasons.js), taken
// from its own defineSeason({...}): the season file runs in Node, in a
// sandbox that has the pure parts of the core (names, pixel art, calendar,
// registry); every other core name is a stand-in that does nothing, and
// defineSeason records the spec instead of registering it. A season file
// whose top level needs the page fails the build here.
const PURE = ["core/00-version.js", "core/01-names.js", "core/20-art.js", "core/30-calendar.js", "core/80-seasons.js"];
const PURE_NAMES = ["VERSION", "NAMES", "PAL", "fr", "UMBRELLA", "paint", "lazyArt", "SHARED_ART", "sharedArt", "DAY", "DATE", "CALENDAR", "orthodoxEaster", "westernEaster", "rule", "makeSeason", "factsOf", "PARTS"];
export function seasonFacts(seasons) {
  const ctx = vm.createContext({ console });
  const real = vm.runInContext(`${PURE.map((f) => read(path.join(SRC, f))).join("\n")}\n({ ${PURE_NAMES.join(", ")} })`, ctx, { filename: "core (facts sandbox)" });
  const nothing = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} : nothing),
    apply: () => nothing, construct: () => nothing,
  });
  const core = coreNames();
  return seasons.map((s) => {
    const got = [], src = read(s.file);
    const K = new Proxy({}, { get: (t, k) => (k === "defineSeason" ? (spec) => got.push(spec) : Object.prototype.hasOwnProperty.call(real, k) ? real[k] : nothing) });
    vm.runInContext(`(function (K) {\n${showBody(src, namesUsed(src, core))}})`, ctx, { filename: path.relative(ROOT, s.file) })(K);
    if (got.length !== 1) throw new Error(`${s.file}: calls defineSeason ${got.length} times (once is right)`);
    const season = real.makeSeason(got[0]);
    if (season.id !== s.id) throw new Error(`${s.file}: defineSeason names "${season.id}", the file is "${s.id}"`);
    return JSON.parse(JSON.stringify(real.factsOf(season))); // plain objects of this realm
  });
}

// "+<short commit>" of the working tree, "-dirty" appended when it has
// changes; "+unknown" without git.
export function gitStamp() {
  const git = (...a) => spawnSync("git", a, { cwd: ROOT, encoding: "utf8" });
  const head = git("rev-parse", "--short", "HEAD");
  if (head.error || head.status !== 0 || !head.stdout.trim()) return "+unknown";
  const st = git("status", "--porcelain");
  return `+${head.stdout.trim()}${st.status === 0 && st.stdout.trim() ? "-dirty" : ""}`;
}

// The release text turned into the dev build (see the top of this file).
export function devText(text, stamp = gitStamp()) {
  const swap = (s, from, to) => {
    if (s.split(from).length !== 2) throw new Error(`build: expected exactly one "${from}" in core/01-names.js`);
    return s.replace(from, () => to);
  };
  let s = swap(text, 'const CHANNEL = "release";\n', 'const CHANNEL = "dev";\n');
  s = swap(s, 'const BUILD_STAMP = "";\n', `const BUILD_STAMP = ${JSON.stringify(stamp)};\n`);
  return `// Skyfolk dev build${stamp}: card type custom:skyfolk-card-dev, for a test dashboard only.\n// Not a release: never committed, never published (dev/DEVELOPER.md, "Dev build").\n${s}`;
}

// The assembled module as a string. extra: more season folders (tests);
// dev: the dev build (stamp: its "+commit", default from git).
export function build({ extra = [], dev = false, stamp } = {}) {
  if (dev) return devText(build({ extra }), stamp);
  const seasons = seasonFiles(extra);
  const ids = new Set();
  for (const s of seasons) {
    if (ids.has(s.id)) throw new Error(`two season files named ${s.id}`);
    ids.add(s.id);
  }
  const w = Math.max(...seasons.map((s) => s.id.length), 8);
  // the summaries, wrapped at 79 columns under their id
  const wrap = (id, text) => {
    const lead = ` *   ${id.padEnd(w)}  `, pad = " *" + " ".repeat(lead.length - 2), out = [];
    let line = lead;
    for (const word of text.split(/\s+/)) {
      if (line.length + word.length > 79 && line.trim() !== "*") { out.push(line.trimEnd()); line = pad; }
      line += word + " ";
    }
    out.push(line.trimEnd());
    return out.join("\n") + "\n";
  };
  const header = read(path.join(SRC, "header.js")).replace(" * {{SEASONS}}\n", seasons.map((s) => wrap(s.id, s.summary)).join(""));
  if (header.includes("{{SEASONS}}")) throw new Error("header.js: the {{SEASONS}} line must be ' * {{SEASONS}}' on its own");
  // Two generated lines of the core: the calendar facts of every show
  // (core/80-seasons.js) and the toolkit handed to show files, the core
  // names they use (core/85-loader.js).
  const facts = seasonFacts(seasons), core = coreNames();
  const kitNames = core.filter((n) => seasons.some((s) => namesUsed(read(s.file), [n]).length));
  const fill = {
    "core/80-seasons.js": ["const SHOW_FACTS = [];\n", `const SHOW_FACTS = [\n${facts.map((f) => `  ${JSON.stringify(f)},\n`).join("")}];\n`],
    "core/85-loader.js": ["const kit = () => ({});\n", `const kit = () => ({ ${kitNames.join(", ")} });\n`],
  };
  const part = (f) => {
    let text = read(f);
    const g = fill[rel(f)];
    if (g) {
      if (text.split(g[0]).length !== 2) throw new Error(`build: expected exactly one "${g[0].trim()}" in ${rel(f)}`);
      text = text.replace(g[0], () => g[1]);
    }
    return `// ==== ${rel(f)} ====\n${text}`;
  };
  const block = (s) => {
    const src = path.relative(ROOT, s.file).split(path.sep).join("/");
    return `// ==== season ${s.id} (${src}) ====\n{ // a block: names declared in this season stay local to it\n${read(s.file)}} // end of season ${s.id}\n`;
  };
  return [
    header,
    ...list(path.join(SRC, "core")).map(part),
    "// ---------------------------------------------------------------- seasons (one block per file)\n",
    ...seasons.map(block),
    ...list(path.join(SRC, "card")).map(part),
  ].join("\n");
}

// Write atomically (tests build in parallel processes).
export function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

// Write unless the file already holds exactly this text.
const keep = (file, text) => { if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) write(file, text); };

// The dev build and its self-test into dir (default dist-dev/), stamped
// with stamp (default: from git) → { main, selftest, stamp }.
export function writeDev(dir = DEV_DIR, stamp = gitStamp()) {
  const out = { main: path.join(dir, path.basename(DEV_OUT)), selftest: path.join(dir, path.basename(DEV_SELFTEST)), stamp };
  keep(out.main, build({ dev: true, stamp }));
  keep(out.selftest, read(SELFTEST));
  return out;
}

// The builds the tests use (git-ignored, under tests/.build/), each with a
// copy of the self-test next to it (the card loads it from its own folder):
//   tests/.build/skyfolk.js            the shipped set of seasons
//   tests/.build/fixtures/skyfolk.js   + tests/fixtures/seasons/*
//   tests/.build/dev/skyfolk-dev.js    the dev build (+ skyfolk-dev-selftest.js),
//                                      stamped TEST_STAMP, not the commit: the
//                                      test builds do not depend on git
export const TEST_BUILD = path.join(ROOT, "tests", ".build");
export const TEST_STAMP = "+test";
export function writeTestBuilds() {
  const out = { main: path.join(TEST_BUILD, "skyfolk.js"), fixtures: path.join(TEST_BUILD, "fixtures", "skyfolk.js") };
  const self = read(SELFTEST);
  const put = (file, text) => {
    keep(file, text);
    keep(path.join(path.dirname(file), "skyfolk-selftest.js"), self);
  };
  put(out.main, build());
  put(out.fixtures, build({ extra: [FIXTURE_SEASONS] }));
  out.dev = writeDev(path.join(TEST_BUILD, "dev"), TEST_STAMP).main;
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const extra = args.flatMap((a, i) => (args[i - 1] === "--extra" ? [path.resolve(a)] : []));
  const text = build({ extra });
  if (args.includes("--check")) {
    const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, "utf8") === text;
    console.log(ok ? "dist/skyfolk.js is current" : "dist/skyfolk.js is stale: run npm run build");
    process.exit(ok ? 0 : 1);
  } else if (args.includes("--dev")) {
    const o = writeDev();
    console.log(`wrote ${path.relative(ROOT, o.main)} and ${path.relative(ROOT, o.selftest)} (dev build${o.stamp})`);
  } else if (args.includes("--test")) {
    const o = writeTestBuilds();
    console.log(`wrote ${path.relative(ROOT, o.main)} and ${path.relative(ROOT, o.fixtures)}`);
  } else {
    const out = path.resolve(opt("--out") || OUT);
    write(out, text);
    console.log(`wrote ${path.relative(process.cwd(), out)} (${Buffer.byteLength(text)} bytes, ${seasonFiles(extra).map((s) => s.id).join(", ")})`);
  }
}
