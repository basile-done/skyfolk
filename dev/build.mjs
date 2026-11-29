#!/usr/bin/env node
// Assemble dist/skyfolk.js from src/ (no dependencies, no transpiling:
// plain concatenation in a fixed order).
//
//   npm run build                         # -> dist/skyfolk.js (the shipped file)
//   node dev/build.mjs --check            # exit 1 if dist/skyfolk.js is stale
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
// The first line of a season file must be "// <id>: <one-line summary>"; the
// summary goes into the header comment.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SRC = path.join(ROOT, "src");
export const OUT = path.join(ROOT, "dist", "skyfolk.js");
export const SELFTEST = path.join(ROOT, "dist", "skyfolk-selftest.js");
export const FIXTURE_SEASONS = path.join(ROOT, "tests", "fixtures", "seasons");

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

// The assembled module as a string. extra: more season folders (tests).
export function build({ extra = [] } = {}) {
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
  const part = (f) => `// ==== ${rel(f)} ====\n${read(f)}`;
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

// The builds the tests use (git-ignored, under tests/.build/), each with a
// copy of the self-test next to it (the card loads it from its own folder):
//   tests/.build/skyfolk.js            the shipped set of seasons
//   tests/.build/fixtures/skyfolk.js   + tests/fixtures/seasons/*
export const TEST_BUILD = path.join(ROOT, "tests", ".build");
export function writeTestBuilds() {
  const out = { main: path.join(TEST_BUILD, "skyfolk.js"), fixtures: path.join(TEST_BUILD, "fixtures", "skyfolk.js") };
  const self = read(SELFTEST);
  const put = (file, text) => {
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) write(file, text);
    const st = path.join(path.dirname(file), "skyfolk-selftest.js");
    if (!fs.existsSync(st) || fs.readFileSync(st, "utf8") !== self) write(st, self);
  };
  put(out.main, build());
  put(out.fixtures, build({ extra: [FIXTURE_SEASONS] }));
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
  } else if (args.includes("--test")) {
    const o = writeTestBuilds();
    console.log(`wrote ${path.relative(ROOT, o.main)} and ${path.relative(ROOT, o.fixtures)}`);
  } else {
    const out = path.resolve(opt("--out") || OUT);
    write(out, text);
    console.log(`wrote ${path.relative(process.cwd(), out)} (${Buffer.byteLength(text)} bytes, ${seasonFiles(extra).map((s) => s.id).join(", ")})`);
  }
}
