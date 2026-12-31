#!/usr/bin/env node
// Assemble the shipped files from src/ (no dependencies, no transpiling:
// plain concatenation in a fixed order): the core dist/skyfolk.js, the
// visual editor dist/skyfolk-editor.js, the "what's on today" card
// dist/skyfolk-today.js, one dist/skyfolk-show-<id>.js per
// show, one dist/skyfolk-helpers-<family>.js per helper family and one
// dist/skyfolk-about-<id>.js per show that has an about file and one
// dist/skyfolk-calendar-<calendar>.js per calendar (docs/DECISIONS.md, "Show
// files", "Helper files", "About files" and "Visual editor").
//
//   npm run build                         # -> dist/skyfolk.js + dist/skyfolk-editor.js + dist/skyfolk-today.js
//                                         #    + dist/skyfolk-show-<id>.js + dist/skyfolk-helpers-<family>.js
//                                         #    + dist/skyfolk-about-<id>.js + dist/skyfolk-calendar-<calendar>.js
//                                         #    (stale show, helper, about and calendar files removed)
//                                         #    + dev/BUILDER.md, the builder digest (dev/builder-digest.mjs)
//   node dev/build.mjs --check            # exit 1 if a file of dist/ is stale, missing or left over
//   npm run build:dev                     # -> dist-dev/skyfolk-dev.js, skyfolk-dev-editor.js, skyfolk-dev-today.js, skyfolk-dev-show-<id>.js,
//                                         #    skyfolk-dev-helpers-<family>.js, skyfolk-dev-about-<id>.js, skyfolk-dev-calendar-<calendar>.js,
//                                         #    skyfolk-dev-selftest.js
//                                         #    (the dev build: git-ignored, never released)
//   node dev/build.mjs --out x/skyfolk.js --extra tests/fixtures/seasons   # a test build with extra seasons
//                                         #    (--entries tests/fixtures/entries: with extra entries)
//   node dev/build.mjs --single [--out f] # one file with every show inside, no editor (dev/build-preview.py only)
//
// The core, in this order (deterministic, by sorted file name in each folder):
//   header.js                 the header comment ({{SEASONS}} becomes the list of show ids)
//   core/*.js                 sky, art, calendar, cards, decorations, show, toolkit, registry, loader, scheduler
//   card/*.js                 self-test loader, the card element, the __test export
// Three lines of the core are generated: the calendar facts of the shows
// that belong to no calendar, the everyday shows (SHOW_FACTS,
// core/80-seasons.js), taken by running each season file's defineSeason in
// a Node sandbox (seasonFacts), with the calendars that have no holiday yet
// (EMPTY_CALENDARS), the toolkit handed to show
// and helper files (kit, core/85-loader.js) and the one handed to the editor
// file (editorKit, card/30-editor.js), and the one handed to the "what's on
// today" card's file (todayKit, card/40-today.js).
// Helper files: helpers/*.js, one per family of shared helpers that only
// some shows use. Each becomes a module like a show file (its version, its
// family, a default function of the toolkit whose code is a block and which
// returns the family's top-level names). A show file names the families
// whose names its source uses (export const helpers); the core loads those
// files before it runs the show and hands their names to it with its own.
// A helper name is never a core name nor another family's, and a family
// uses only core names.
// The editor file: editor/*.js, sorted, as the body of one function of the
// toolkit, like a show file (a module stating its version; the core names it
// uses unpacked from the toolkit; its own code a block that defines EDITOR_API,
// { mount, pure }, which the function returns). The today file: today/*.js,
// the same way (its code defines TODAY_API). Season files: seasons/*.js (files
// starting with "_" are skipped), then [--extra dirs]/*.js (test-only).
// Each becomes a show file: a module stating its version and id, whose
// default function unpacks the core names it uses from the toolkit and runs
// the season's code as a block, so its top-level names stay local to it: two
// seasons may both declare `const SPRITE`. A season registers itself with
// defineSeason({...}) (core/80-seasons.js).
//
// The dev build is the same text with two lines of core/01-names.js
// rewritten: CHANNEL picks the dev table of page names (card type
// skyfolk-card-dev, its own ids, globals, self-test and show file names) and
// BUILD_STAMP carries the commit for the console banner ("Skyfolk dev
// 0.1.2+abc1234", "-dirty" when the tree has changes, "+unknown" without
// git); its show files state that version too. Its self-test is a copy of
// dist/skyfolk-selftest.js under the dev name: the self-test takes every
// page name from the card (__test.names).
// The first line of a season file must be "// <id>: <one-line summary>"; it
// stays the first line of the season's code in its show file.
// About files: about/<id>.json, a show's "About today" text for the today
// card's dialog (pure data, checked here: aboutProblems). Each becomes a
// module like a show file (its version, its id, the data as the default
// export), skyfolk-about-<id>.js; the core loads it only when the today
// card's dialog opens on a day the show is due, or when the visual editor
// opens that holiday's row (its summary). Every show of src/seasons/
// has one (the build fails otherwise), so the core never asks for a file
// that does not exist; a test-only season (--extra) has none.
// Entries: entries/<id>.json, a show listed again under its own id, name,
// date and parts (docs/DECISIONS.md, "Entries"; entryFacts below): no show
// file, its facts after the shows', its own about file (the build fails
// without it; a test-only entry, --entries, needs none).
// Calendar files: the facts of every holiday, one module per key of CULTURES
// with a holiday (skyfolk-calendar-<calendar>.js: its version, its calendar, the facts as
// the default export; splitFacts), a holiday in two calendars in both. The
// core loads them when it needs them (CALENDARS, core/85-loader.js).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import vm from "node:vm";
import zlib from "node:zlib";
import { builderDigest, OUT_REL as BUILDER_REL } from "./builder-digest.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SRC = path.join(ROOT, "src");
export const OUT = path.join(ROOT, "dist", "skyfolk.js");
export const SELFTEST = path.join(ROOT, "dist", "skyfolk-selftest.js");
export const FIXTURE_SEASONS = path.join(ROOT, "tests", "fixtures", "seasons");
export const ENTRIES_SRC = path.join(SRC, "entries");
export const FIXTURE_ENTRIES = path.join(ROOT, "tests", "fixtures", "entries");
export const DEV_DIR = path.join(ROOT, "dist-dev");
export const DEV_OUT = path.join(DEV_DIR, "skyfolk-dev.js");
export const DEV_SELFTEST = path.join(DEV_DIR, "skyfolk-dev-selftest.js");
export const EDITOR_SRC = path.join(SRC, "editor");
export const HELPERS_SRC = path.join(SRC, "helpers");
export const TODAY_SRC = path.join(SRC, "today");
export const ABOUT_SRC = path.join(SRC, "about");
export const SHOW_WARN_KB = 100; // a warning for a show file above this (the unit tests report it)
export const EDITOR_WARN_KB = 500; // a warning above this, not a failure; loaded only when the editor is opened (docs/DECISIONS.md, "Size budget")
export const TODAY_WARN_KB = 36; // the same for the today file (20 until the about files, 32 until #173: docs/DECISIONS.md, "Size budget")
// 36 since the pointer scroll and close buttons for televisions (#173) added the size.
export const HELPER_WARN_KB = 40; // the same for each helper file
export const ABOUT_WARN_KB = 10; // the same for each about file (docs/DECISIONS.md, "Size budget")
// The calendar files (docs/DECISIONS.md, "Show files" and "Size budget"): a
// warning in the build above this, and a failing unit test (tests/unit/facts.test.mjs).
export const CALENDAR_LIMIT_KB = 16;
// The calendar facts the core keeps itself (the everyday shows'): the same, far smaller.
export const CORE_FACTS_LIMIT_KB = 24;
// The editor file's name in each build (NAMES.editorFile in core/01-names.js).
export const EDITOR_FILE = { release: "skyfolk-editor.js", dev: "skyfolk-dev-editor.js" };
// The today file's name in each build (NAMES.todayFile).
export const TODAY_FILE = { release: "skyfolk-today.js", dev: "skyfolk-dev-today.js" };
// The builder digest: the rules a show build must follow, generated from the
// passages of the guides marked <!-- builder: <topic> --> (dev/builder-digest.mjs).
// Only the plain `npm run build` writes it; it is not part of dist/.
export const BUILDER = path.join(ROOT, ...BUILDER_REL.split("/"));

const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n").replace(/\s+$/, "") + "\n";
// Sorted by name without ".js", so that an id sorts before its longer forms ("noel" before "noel-fr").
const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".js") && !f.startsWith("_")).map((f) => f.slice(0, -3)).sort().map((f) => `${f}.js`) : []).map((f) => path.join(dir, f));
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

// The helper files of a build: [{ file, family, summary }] (helpers/*.js,
// sorted; the first line "// <family>: <summary>", as a season's).
export function helperFiles() {
  return list(HELPERS_SRC).map((file) => {
    const first = read(file).split("\n", 1)[0];
    const m = /^\/\/ ([a-z][a-z0-9-]*): (.+)$/.exec(first);
    const family = path.basename(file, ".js");
    if (!m) throw new Error(`${file}: the first line must be "// ${family}: <one-line summary>"`);
    if (m[1] !== family) throw new Error(`${file}: the first line names "${m[1]}", the file is "${family}"`);
    return { file, family, summary: m[2] };
  });
}

// ---- about files (docs/DECISIONS.md, "About files"; dev/SEASONS.md, "The about file")
// The about files of a build: [{ file, id, data }] (about/<id>.json, sorted
// by id). A file that is not JSON fails here; aboutProblems checks the rest.
export function aboutFiles(dir = ABOUT_SRC) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort().map((id) => {
    const file = path.join(dir, `${id}.json`);
    let data;
    try { data = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { throw new Error(`${file}: not valid JSON (${e.message})`); }
    return { file, id, data };
  });
}
// What an about file may hold (dev/SEASONS.md, "The about file").
export const ABOUT_RULES = Object.freeze({
  summary: [120, 600], scene: [80, 500], weather: 200, title: 200, source: 200, url: 500,
  phases: ["small", "dawn", "morning", "afternoon", "dusk", "night"],
  weatherKeys: ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional", "freezing", "cold", "cool", "mild", "warm", "hot"],
  match: ["part", "day", "toDay", "fromDay", "year", "which"],
});
// Plain text: trimmed, one line, no markup.
const plain = (t) => typeof t === "string" && t === t.trim() && !!t && !/[\n\r\t<>]/.test(t);
// The problems of one about file's data (id: its file name; ids: the show
// and entry ids of the build) → [] when it is right. Checked: the keys, the lengths,
// plain text, every scene named in days exists and every scene is used, the
// match fields, the weather keys. (Whether days covers every day and phase
// of the show, and agrees with the show's code, is the unit tests' part:
// tests/unit/about.test.mjs.)
export function aboutProblems(data, id, ids) {
  const out = [], R = ABOUT_RULES, bad = (m) => out.push(m);
  if (!data || typeof data !== "object" || Array.isArray(data)) return ["the file holds one JSON object"];
  for (const k of Object.keys(data)) if (!["id", "summary", "days", "scenes", "weather", "sources"].includes(k)) bad(`unknown key ${k}`);
  if (data.id !== id) bad(`id is ${JSON.stringify(data.id)}, the file is ${id}`);
  if (ids && !ids.includes(id)) bad(`${id} is not a show of this build (src/seasons/${id}.js) nor an entry (src/entries/${id}.json)`);
  const len = (t, [lo, hi], what) => { if (!plain(t) || t.length < lo || t.length > hi) bad(`${what}: plain text of ${lo} to ${hi} characters, one line, no markup`); };
  len(data.summary, R.summary, "summary");
  const scenes = data.scenes && typeof data.scenes === "object" && !Array.isArray(data.scenes) ? data.scenes : null;
  if (!scenes || !Object.keys(scenes).length) bad("scenes: an object of scene names and their texts");
  for (const [k, t] of Object.entries(scenes || {})) {
    if (!/^[a-z][a-zA-Z0-9-]*$/.test(k)) bad(`scenes: the name ${JSON.stringify(k)} (a text scene: a letter, then letters, digits or hyphens; mapped to the code's scenes in tests/unit/about.test.mjs)`);
    len(t, R.scene, `scenes.${k}`);
  }
  const weather = (w, at) => {
    if (w === undefined) return;
    if (!w || typeof w !== "object" || Array.isArray(w)) return bad(`${at}: an object`);
    for (const [k, t] of Object.entries(w)) {
      if (!R.weatherKeys.includes(k)) bad(`${at}: unknown key ${k} (a weather family or a feel band)`);
      len(t, [1, R.weather], `${at}.${k}`);
    }
  };
  const used = new Set(), range = (v) => (Number.isInteger(v) && v >= 0) || (Array.isArray(v) && v.length === 2 && v.every((x) => Number.isInteger(x) && x >= 0) && v[0] <= v[1]);
  if (!Array.isArray(data.days) || !data.days.length) bad("days: a list of { match, title, phases, noon, weather }");
  (Array.isArray(data.days) ? data.days : []).forEach((d, i) => {
    const at = `days[${i}]`;
    if (!d || typeof d !== "object") return bad(`${at}: an object`);
    for (const k of Object.keys(d)) if (!["match", "title", "phases", "noon", "weather"].includes(k)) bad(`${at}: unknown key ${k}`);
    const m = d.match;
    if (!m || typeof m !== "object" || Array.isArray(m)) bad(`${at}.match: an object ({} matches every day)`);
    else for (const [k, v] of Object.entries(m)) {
      if (!R.match.includes(k)) bad(`${at}.match: unknown key ${k}`);
      else if (k === "part" ? !["lead", "day", "after"].includes(v) : k === "year" ? !["even", "odd"].includes(v) : !range(v)) bad(`${at}.match.${k}: ${JSON.stringify(v)}`);
    }
    if (m && typeof m === "object" && ((m.day !== undefined && m.part !== "day") || (m.toDay !== undefined && m.part !== "lead") || (m.fromDay !== undefined && m.part !== "after"))) bad(`${at}.match: day goes with part "day", toDay with "lead", fromDay with "after"`);
    if (d.title !== undefined) len(d.title, [1, R.title], `${at}.title`);
    weather(d.weather, `${at}.weather`);
    const ph = d.phases;
    if (!ph || typeof ph !== "object" || Array.isArray(ph)) return bad(`${at}.phases: an object`);
    for (const [k, v] of Object.entries(ph)) {
      if (k !== "all" && !R.phases.includes(k)) bad(`${at}.phases: unknown phase ${k}`);
      if (v === null) continue;
      const list = Array.isArray(v) ? v : [v];
      if (!list.length || list.some((x) => typeof x !== "string")) { bad(`${at}.phases.${k}: a scene name, a list of them, or null`); continue; }
      for (const x of list) { used.add(x); if (scenes && !Object.prototype.hasOwnProperty.call(scenes, x)) bad(`${at}.phases.${k}: no scene ${x}`); }
    }
    // noon: the scene of the hour after solar noon (ctx.noon), one of this entry's
    if (d.noon !== undefined && (typeof d.noon !== "string" || !Object.values(ph).some((v) => [].concat(v).includes(d.noon)))) bad(`${at}.noon: a scene name that this entry's phases play`);
  });
  for (const k of Object.keys(scenes || {})) if (!used.has(k)) bad(`scenes.${k}: not used in days`);
  weather(data.weather, "weather");
  if (data.sources !== undefined) {
    if (!Array.isArray(data.sources) || !data.sources.length) bad("sources: a list of { publisher, title, url }");
    else data.sources.forEach((x, i) => {
      const at = `sources[${i}]`;
      if (!x || typeof x !== "object" || Array.isArray(x)) return bad(`${at}: an object`);
      for (const k of Object.keys(x)) if (!["publisher", "title", "url"].includes(k)) bad(`${at}: unknown key ${k}`);
      len(x.publisher, [1, R.source], `${at}.publisher`);
      if (x.title !== undefined) len(x.title, [1, R.source], `${at}.title`);
      if (x.url !== undefined && (typeof x.url !== "string" || !/^https:\/\/[^\s"<>]+$/.test(x.url) || x.url.length > R.url)) bad(`${at}.url: an https:// address of at most ${R.url} characters`);
    });
  }
  return out;
}

// ---- names and calendar facts
// The top-level names the core declares (core/*.js and card/*.js; a name
// declared with `let` is left out: it can change after a show file has read
// it). A show uses the ones that appear in its source.
export const coreNames = () => declared([...list(path.join(SRC, "core")), ...list(path.join(SRC, "card"))]);
// The top-level const, function and class names of these files (sorted).
const declared = (files) => declaredIn(files.map(read).join("\n"));
// ... of this source.
function declaredIn(text) {
  const names = new Set();
  for (const line of text.split("\n")) {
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
// Each helper family's names: { family: [names] }, checked (see the top of
// this file): a top-level let, a name of the core or of another family, or
// another family's name used fails the build.
export function helperNames(core = coreNames()) {
  const out = {}, seen = new Map();
  for (const h of helperFiles()) {
    const src = read(h.file), names = declared([h.file]);
    const lets = [...src.matchAll(/^let\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1]);
    if (lets.length) throw new Error(`${h.file}: a helper file declares no top-level let (${lets.join(", ")}): its names are handed out once`);
    for (const n of names) {
      if (core.includes(n)) throw new Error(`${h.file}: ${n} is a core name`);
      if (seen.has(n)) throw new Error(`${h.file}: ${n} is also in helpers/${seen.get(n)}.js`);
      seen.set(n, h.family);
    }
    out[h.family] = names;
  }
  for (const h of helperFiles()) {
    const other = Object.entries(out).filter(([f]) => f !== h.family).flatMap(([, n]) => n);
    const used = namesUsed(read(h.file), other);
    if (used.length) throw new Error(`${h.file}: uses ${used.join(", ")} of another helper family (a family uses only core names)`);
  }
  return out;
}
// The helper families a show's source uses (sorted): a name in a line that
// is only a comment does not count, nor one the show declares itself at its
// top level (its own, which shadows the helper's): a family costs a request.
export const familiesUsed = (src, helpers = helperNames()) => {
  const code = src.replace(/^[ \t]*\/\/.*$/gm, ""), own = [...declaredIn(src), ...[...src.matchAll(/^let\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1])];
  const used = new Set(namesUsed(code, Object.values(helpers).flat().filter((n) => !own.includes(n)))); // one search for all the families
  return Object.keys(helpers).filter((f) => helpers[f].some((n) => used.has(n)));
};
// The core names a show's source uses (a word in a comment counts too: an
// unused name costs nothing).
export const namesUsed = (src, core = coreNames()) => { const words = new Set(src.match(/[A-Za-z_$][\w$]*/g)); return core.filter((n) => words.has(n)); };
// A show's source as the body of a function of the core's toolkit K: the
// names it uses are unpacked from K, and its own code is a block, so its
// top-level names stay local and may shadow a core name.
export const showBody = (src, names) => `"use strict";\nconst { ${names.join(", ")} } = K;\n{ // the show's own code\n${src}} // end of the show's own code\n`;
// A helper family's source as the body of a function of the toolkit K: its
// code a block that returns its names.
export const helperBody = (src, names, own) => `"use strict";\nconst { ${names.join(", ")} } = K;\n{ // the helpers' own code\n${src}return { ${own.join(", ")} };\n} // end of the helpers' own code\n`;
// The editor's sources, joined (editor/*.js, sorted, each under a marker line).
export const editorSource = (dir = EDITOR_SRC) => list(dir).map((f) => `// ==== ${rel(f)} ====\n${read(f)}`).join("\n");
// The editor's code as the body of a function of the toolkit K.
export const editorBody = (src, names) => `"use strict";\nconst { ${names.join(", ")} } = K;\n{ // the editor's own code\n${src}return EDITOR_API;\n} // end of the editor's own code\n`;
// The today card's sources (today/*.js) and its code as a function of K.
export const todaySource = () => editorSource(TODAY_SRC);
export const todayBody = (src, names) => `"use strict";\nconst { ${names.join(", ")} } = K;\n{ // the today card's own code\n${src}return TODAY_API;\n} // end of the today card's own code\n`;

// The calendar facts of each season (factsOf in core/80-seasons.js), taken
// from its own defineSeason({...}): the season file runs in Node, in a
// sandbox that has the pure parts of the core (names, pixel art, calendar,
// registry); every other core name is a stand-in that does nothing, and
// defineSeason records the spec instead of registering it. A season file
// whose top level needs the page fails the build here.
const PURE = ["core/00-version.js", "core/01-names.js", "core/20-art.js", "core/30-calendar.js", "core/80-seasons.js"];
const PURE_NAMES = ["VERSION", "NAMES", "PAL", "fr", "blank", "stamp", "dots", "mirror", "padTo", "pen", "snowTop", "UMBRELLA", "paint", "lazyArt", "SHARED_ART", "sharedArt", "DAY", "DATE", "CALENDAR", "orthodoxEaster", "westernEaster", "rule", "makeSeason", "factsOf", "PARTS", "SHOW_ALIASES", "CULTURES"];
// A season's region (docs/DECISIONS.md, "A region for every holiday"),
// checked here so the core need not: "nationwide" alone, or 1 to 6 names of
// 1 to 40 characters, none twice; none for an everyday show. → the list
export function regionOf(spec) {
  const bad = (why) => new Error(`season ${spec.id}: region: ${why}`);
  if (spec.region === undefined) return undefined;
  const list = [].concat(spec.region);
  if (spec.weather) throw bad("an everyday show has none (it plays wherever the weather holds)");
  if (!list.length || list.length > 6) throw bad('"nationwide", or 1 to 6 region names');
  for (const r of list) if (typeof r !== "string" || r !== r.trim() || !r || r.length > 40) throw bad(`a name of 1 to 40 characters without spaces around it, not ${JSON.stringify(r)}`);
  if (new Set(list).size !== list.length) throw bad("a name given twice");
  if (list.includes("nationwide") && list.length > 1) throw bad('"nationwide" stands alone');
  return list;
}
// A season's `since` (dev/SEASONS.md, "since"), asked for here so that
// every show file names the release it first shipped in: "0.2.6" (the
// release, without a pre-release part). → the release
export function sinceOf(spec) {
  if (typeof spec.since !== "string" || !/^\d+\.\d+\.\d+$/.test(spec.since)) throw new Error(`season ${spec.id}: since: the release the show first ships in, e.g. since: "0.2.8" (dev/SEASONS.md)`);
  return spec.since;
}
// A season has no `about` (it was the short text of the "what's on today"
// card; the show's about file holds its summary now: dev/SEASONS.md, "The
// about file").
export function noAbout(spec) {
  if (spec.about !== undefined) throw new Error(`season ${spec.id}: about: not a season field any more; the holiday's summary is in src/about/${spec.id}.json (dev/SEASONS.md, "The about file")`);
}
// A season's `aka` (dev/SEASONS.md, "aka"): the other names the holiday is
// known by in its own country's language, which the editor's search finds
// ("Revelion" for Anul Nou in Romania). Optional: 1 to 6 names of 2 to 40
// characters, plain text, none twice and none the show's own name; none for
// an everyday show. → the list, or undefined
export function akaOf(spec) {
  const bad = (why) => new Error(`season ${spec.id}: aka: ${why} (dev/SEASONS.md, "aka")`);
  if (spec.aka === undefined) return undefined;
  const list = [].concat(spec.aka);
  if (spec.weather) throw bad("an everyday show has none");
  if (!list.length || list.length > 6) throw bad("1 to 6 names");
  for (const a of list) if (typeof a !== "string" || a !== a.trim() || a.length < 2 || a.length > 40 || /[\n<>]/.test(a)) throw bad(`a name of 2 to 40 characters, plain text, not ${JSON.stringify(a)}`);
  if (new Set(list).size !== list.length || list.includes(spec.name)) throw bad("a name given twice, or the show's own name");
  return list;
}
// The pure parts of the core in a Node sandbox → { ctx, real (their names) }.
function sandbox() {
  const ctx = vm.createContext({ console });
  return { ctx, real: vm.runInContext(`${PURE.map((f) => read(path.join(SRC, f))).join("\n")}\n({ ${PURE_NAMES.join(", ")} })`, ctx, { filename: "core (facts sandbox)" }) };
}
// The pens draw nothing here: no fact depends on a picture, and some shows
// paint large ones pixel by pixel as their file runs (three quarters of the
// build's time before this).
const NO_PAINT = { px() {}, hl() {}, pen: () => [() => {}, () => {}, () => {}] };
// The facts of each source once a process (one run builds up to three builds).
const FACTS_SEEN = new Map(); // file → { src, id, json, names }
export function seasonFacts(seasons) {
  const { ctx, real } = sandbox();
  const nothing = new Proxy(function () {}, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function* () {} : nothing),
    apply: () => nothing, construct: () => nothing,
  });
  const core = coreNames(), words = [...core, ...Object.values(helperNames(core)).flat()], aka = {};
  const facts = seasons.map((s) => {
    const got = [], src = read(s.file), had = FACTS_SEEN.get(s.file);
    if (had && had.src === src && had.id === s.id) {
      if (had.names) aka[s.id] = had.names;
      return JSON.parse(had.json);
    }
    const K = new Proxy({}, { get: (t, k) => (k === "defineSeason" ? (spec) => got.push(spec) : k in NO_PAINT ? NO_PAINT[k] : Object.prototype.hasOwnProperty.call(real, k) ? real[k] : nothing) });
    vm.runInContext(`(function (K) {\n${showBody(src, namesUsed(src, words))}})`, ctx, { filename: path.relative(ROOT, s.file) })(K);
    if (got.length !== 1) throw new Error(`${s.file}: calls defineSeason ${got.length} times (once is right)`);
    regionOf(got[0]);
    sinceOf(got[0]);
    noAbout(got[0]);
    const names = akaOf(got[0]);
    if (names) aka[got[0].id] = names;
    const season = real.makeSeason(got[0]);
    if (season.id !== s.id) throw new Error(`${s.file}: defineSeason names "${season.id}", the file is "${s.id}"`);
    const json = JSON.stringify(real.factsOf(season));
    FACTS_SEEN.set(s.file, { src, id: s.id, json, names });
    return JSON.parse(json); // plain objects of this realm
  });
  // the other names of each show (akaOf), for the editor's search: not a
  // calendar fact of the core (the editor file gets them, SHOW_AKA)
  return Object.defineProperty(facts, "aka", { value: aka });
}

// ---- entries (docs/DECISIONS.md, "Entries"; dev/SEASONS.md, "An entry")
// A show listed again in a calendar under its own name, date and parts: a
// holiday of its own that plays the show's code. One file per entry,
// entries/<id>.json (and, for the tests, more folders):
//   { "id", "show", "name", "aka"?, "cultures", "region", "date": [rule, ...args],
//     "parts"?, "since", "variant"? }
// → [{ file, id, data }], sorted by id. A file that is not JSON fails here.
export const ENTRY_KEYS = Object.freeze(["id", "show", "name", "aka", "cultures", "region", "date", "parts", "since", "variant"]);
export function entryFiles(dirs = [ENTRIES_SRC]) {
  const out = [];
  for (const dir of dirs) if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const file = path.join(dir, f);
    let data;
    try { data = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { throw new Error(`${file}: not valid JSON (${e.message})`); }
    out.push({ file, id: f.slice(0, -5), data });
  }
  return out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
// The calendar facts of each entry, checked like a show's (regionOf,
// akaOf, sinceOf, its date through DATE and factsOf, its cultures), and
// that its id is free (no show's, no old id of SHOW_ALIASES, no other
// entry's), that its show is a dated show of this build (not an everyday
// show, not an entry), and a variant is a short word. Its parts are its
// own, or its show's when it gives none; its snow caps are its show's (the
// caps belong to the show's scene). facts: the shows' (seasonFacts).
// → the facts (with `show`, and `variant` when it has one), with .aka: the
// entries' other names, for the editor's search.
export function entryFacts(entries, facts) {
  const { real } = sandbox(), aka = {}, seen = new Set();
  const out = entries.map(({ file, id, data: e }) => {
    const bad = (why) => new Error(`${path.relative(ROOT, file)}: ${why} (dev/SEASONS.md, "An entry")`);
    if (!e || typeof e !== "object" || Array.isArray(e)) throw bad("one JSON object");
    for (const k of Object.keys(e)) if (!ENTRY_KEYS.includes(k)) throw bad(`unknown key ${k}`);
    if (e.id !== id) throw bad(`id is ${JSON.stringify(e.id)}, the file is ${id}`);
    if (!/^[a-z][a-z0-9-]*$/.test(id)) throw bad("the id: lower-case letters, digits and hyphens, from a letter (its own name plus its country's code)");
    if (facts.some((f) => f.id === id)) throw bad(`the id ${id} is a show's`);
    if (Object.hasOwn(real.SHOW_ALIASES, id)) throw bad(`the id ${id} is an old id of ${real.SHOW_ALIASES[id]} (SHOW_ALIASES)`);
    if (seen.has(id)) throw bad(`two entries named ${id}`);
    seen.add(id);
    const show = facts.find((f) => f.id === e.show);
    if (!show) throw bad(`show: ${JSON.stringify(e.show)} is not a show of this build`);
    if (!show.date) throw bad(`show: ${e.show} is an everyday show; an entry plays a holiday's show`);
    if (typeof e.name !== "string" || e.name !== e.name.trim() || !e.name || e.name.length > 60 || /[\n<>]/.test(e.name)) throw bad("name: plain text of 1 to 60 characters");
    if (e.variant !== undefined && !(typeof e.variant === "string" && /^[a-z][a-z0-9-]{0,39}$/.test(e.variant))) throw bad("variant: a short word the show reads, lower-case letters, digits and hyphens");
    if (!Array.isArray(e.cultures) || !e.cultures.length) throw bad('cultures: the calendars it belongs to, e.g. ["serbia"]');
    for (const c of e.cultures) if (!Object.hasOwn(real.CULTURES, c)) throw bad(`cultures: unknown calendar ${JSON.stringify(c)} (${Object.keys(real.CULTURES).join(", ")}: CULTURES in core/80-seasons.js)`);
    if (e.region === undefined) throw bad('region: "nationwide", or the regions where it is kept');
    const spec = { ...e, id };
    regionOf(spec);
    sinceOf(spec);
    const names = akaOf(spec);
    if (names) aka[id] = names;
    const how = e.date;
    if (!Array.isArray(how) || typeof how[0] !== "string" || how[0] === "custom" || !Object.hasOwn(real.DATE, how[0]) || typeof real.DATE[how[0]] !== "function") throw bad(`date: [rule, ...arguments], a rule of DATE as data (${Object.keys(real.DATE).filter((k) => k !== "custom").join(", ")})`);
    let season, date;
    try {
      date = real.DATE[how[0]](...how.slice(1));
    } catch (x) {
      throw bad(`date: ${x.message}`);
    }
    // the rule gives whole days in a few years (["fixed", 7] gives none)
    for (const y of [2024, 2025, 2026, 2027, 2028]) {
      let occ;
      try { occ = date.occ(y); } catch (x) { throw bad(`date: ${JSON.stringify(how)} fails in ${y} (${x.message})`); }
      if (!Array.isArray(occ) || occ.some((o) => !o || !Number.isInteger(o.start) || !Number.isInteger(o.end) || o.end < o.start)) throw bad(`date: ${JSON.stringify(how)} gives no whole days in ${y}: check its arguments against DATE.${how[0]}`);
    }
    try {
      season = real.makeSeason({ id, name: e.name, date, cultures: e.cultures, region: e.region, since: e.since, parts: e.parts === undefined ? show.parts : e.parts, show: e.show, ...(e.variant !== undefined ? { variant: e.variant } : {}), snowCaps: show.snowCaps });
      return JSON.parse(JSON.stringify(real.factsOf(season)));
    } catch (x) {
      throw bad(x.message.replace(/^[^:]*: /, ""));
    }
  });
  return Object.defineProperty(out, "aka", { value: aka });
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

// The core's version (core/00-version.js): every show file states it.
export const version = () => /^const VERSION = "([^"]+)";$/m.exec(read(path.join(SRC, "core", "00-version.js")))[1];
// The show files' name prefix of each build (NAMES.showFile in core/01-names.js).
export const SHOW_PREFIX = { release: "skyfolk-show-", dev: "skyfolk-dev-show-" };
// A show file of the release, or of the dev build: are these names one?
// (prefix: only show files of that build)
export const isShowFile = (name, prefix = "") => /^skyfolk(-dev)?-show-[a-z][a-z0-9-]*\.js$/.test(name) && name.startsWith(prefix);
// The helper files' name prefix of each build (NAMES.helperFile in core/01-names.js).
export const HELPER_PREFIX = { release: "skyfolk-helpers-", dev: "skyfolk-dev-helpers-" };
// A helper file of the release, or of the dev build (prefix: of that build)?
export const isHelperFile = (name, prefix = "") => /^skyfolk(-dev)?-helpers-[a-z][a-z0-9-]*\.js$/.test(name) && name.startsWith(prefix);
// The about files' name prefix of each build (NAMES.aboutFile in core/01-names.js).
export const ABOUT_PREFIX = { release: "skyfolk-about-", dev: "skyfolk-dev-about-" };
// An about file of the release, or of the dev build (prefix: of that build)?
export const isAboutFile = (name, prefix = "") => /^skyfolk(-dev)?-about-[a-z][a-z0-9-]*\.js$/.test(name) && name.startsWith(prefix);
// The calendar files' name prefix of each build (NAMES.calendarFile in core/01-names.js).
export const CALENDAR_PREFIX = { release: "skyfolk-calendar-", dev: "skyfolk-dev-calendar-" };
// A calendar file of the release, or of the dev build (prefix: of that build)?
export const isCalendarFile = (name, prefix = "") => /^skyfolk(-dev)?-calendar-[a-z][a-z0-9-]*\.js$/.test(name) && name.startsWith(prefix);
// The show, helper, about and calendar files of the same build as these files
// (a release build leaves a dev build's files alone, and the reverse).
const builtBy = (ch) => (n) => !!ch && (isShowFile(n, SHOW_PREFIX[ch]) || isHelperFile(n, HELPER_PREFIX[ch]) || isAboutFile(n, ABOUT_PREFIX[ch]) || isCalendarFile(n, CALENDAR_PREFIX[ch]));
const mine = (files) => builtBy(files[0] && files[0].channel);

// The calendar facts of a build split between the core and the calendar
// files (docs/DECISIONS.md, "Show files") → { core, calendars, empty }: core, the
// facts of the shows that name no calendar (the everyday shows; test-only
// holidays without one), in file order; calendars, one list per calendar
// (every key of CULTURES, in CULTURES' order) of the holidays that name it,
// in file order; empty, the calendars no holiday names: they get no file,
// and the core leaves them out (EMPTY_CALENDARS). A holiday in two calendars is in
// both files: a card loads only the files of the calendars it follows, and
// the holiday must be there for either; the core adds it once (addFacts).
// An entry's show is added to the entry's file when it is in no file of the
// entry's calendars, so that the entry's code can be found (its show's file).
export function splitFacts(facts, cultures) {
  const core = facts.filter((f) => !f.cultures), calendars = {}, empty = [];
  for (const c of Object.keys(cultures)) {
    const own = facts.filter((f) => (f.cultures || []).includes(c));
    if (!own.length) { empty.push(c); continue; }
    for (const e of own.filter((f) => f.show)) {
      const show = facts.find((f) => f.id === e.show);
      if (show && show.cultures && !own.includes(show)) own.push(show);
    }
    calendars[c] = own;
  }
  return { core, calendars, empty };
}

// The files of a build, as text: [{ name, text, channel?, id?, editor?,
// today?, family?, about?, calendar? }], the core first (its channel: "release" or "dev"), then the
// editor file (editor: true), the today file (today: true), then one show file per season (sorted, with
// its id), then one helper file per family (sorted, with its family), then one about file per
// show (sorted, about: the show's id), then one calendar file per calendar with a holiday (in CULTURES'
// order, calendar: its key). extra: more season folders (tests); dev:
// the dev build (stamp: its "+commit", default from git); single: one file
// with every season inside, and every calendar fact (no show or calendar
// files; for dev/preview.html only);
// aboutDir: the about files' folder (default src/about/; tests); entries:
// more entry folders (tests), after src/entries/; keepFact: which calendar
// facts to build from (tests only: a build with a calendar no holiday names).
export function buildFiles({ extra = [], dev = false, stamp, single = false, aboutDir = ABOUT_SRC, entries: entryDirs = [], keepFact = () => true } = {}) {
  if (dev && stamp == null) stamp = gitStamp();
  const seasons = seasonFiles(extra);
  const ids = new Set();
  for (const s of seasons) {
    if (ids.has(s.id)) throw new Error(`two season files named ${s.id}`);
    ids.add(s.id);
  }
  // the entries (checked with the shows' facts, below)
  const entries = entryFiles([ENTRIES_SRC, ...entryDirs]);
  // the about files, each checked (a file whose id is not a show or an entry of this build fails)
  const abouts = aboutFiles(aboutDir);
  for (const a of abouts) {
    const bad = aboutProblems(a.data, a.id, [...ids, ...entries.map((e) => e.id)]);
    if (bad.length) throw new Error(`${path.relative(ROOT, a.file)}: ${bad.join("; ")} (dev/SEASONS.md, "The about file")`);
  }
  // every show of src/seasons/ has its about file (test-only seasons need none)
  const without = [...seasons.filter((s) => path.dirname(s.file) === path.join(SRC, "seasons")), ...entries.filter((e) => path.dirname(e.file) === ENTRIES_SRC)].filter((s) => !abouts.some((a) => a.id === s.id)).map((s) => s.id);
  if (without.length) throw new Error(`no about file for ${without.join(", ")}: each show has its src/about/<id>.json (dev/SEASONS.md, "The about file")`);
  // the ids, wrapped at 79 columns (a show file starts with its summary)
  const lines = [];
  seasons.forEach((s, i) => {
    const word = `${s.id}${i < seasons.length - 1 ? "," : ""}`;
    if (lines.length && lines[lines.length - 1].length + word.length + 1 <= 79) lines[lines.length - 1] += ` ${word}`;
    else lines.push(` *   ${word}`);
  });
  const header = read(path.join(SRC, "header.js")).replace(" * {{SEASONS}}\n", lines.map((l) => `${l}\n`).join(""));
  if (header.includes("{{SEASONS}}")) throw new Error("header.js: the {{SEASONS}} line must be ' * {{SEASONS}}' on its own");
  // Two generated lines of the core: the calendar facts of every show
  // (core/80-seasons.js) and the toolkit handed to show files, the core
  // names they use (core/85-loader.js).
  // (the shows' facts, then the entries', after them)
  const shown = seasonFacts(seasons), listed = entryFacts(entries, shown), core = coreNames(), helpers = helperNames(core), hfiles = helperFiles();
  const facts = Object.defineProperty([...shown, ...listed].filter(keepFact), "aka", { value: { ...shown.aka, ...listed.aka } });
  const split = splitFacts(facts, sandbox().real.CULTURES);
  const words = [...core, ...Object.values(helpers).flat()];
  // (each file read once, not once a name: that was most of a build's time, and it grew with every show)
  const kitUsed = new Set([...seasons, ...hfiles].flatMap((s) => namesUsed(read(s.file), core))), kitNames = core.filter((n) => kitUsed.has(n));
  // and one of the editor file: the shows' other names (editor/20-config.js)
  const edRaw = editorSource(), akaLine = "const SHOW_AKA = {};\n";
  if (edRaw.split(akaLine).length !== 2) throw new Error(`build: expected exactly one "${akaLine.trim()}" in src/editor/`);
  const edSrc = edRaw.replace(akaLine, () => `const SHOW_AKA = ${JSON.stringify(facts.aka)};\n`), edNames = namesUsed(edSrc, core), tdSrc = todaySource(), tdNames = namesUsed(tdSrc, core);
  const fill = {
    // (the one-file build: every show's facts, no calendar files)
    "core/80-seasons.js": ["const SHOW_FACTS = [];\nconst CALENDARS_INLINE = false;\nconst EMPTY_CALENDARS = [];\n", `const SHOW_FACTS = [\n${(single ? facts : split.core).map((f) => `  ${JSON.stringify(f)},\n`).join("")}];\nconst CALENDARS_INLINE = ${single};\nconst EMPTY_CALENDARS = ${JSON.stringify(split.empty)};\n`],
    "core/85-loader.js": ["const kit = () => ({});\n", `const kit = () => ({ ${kitNames.join(", ")} });\n`],
    "card/30-editor.js": ["const editorKit = () => ({});\n", `const editorKit = () => ({ ${edNames.join(", ")} });\n`],
    "card/40-today.js": ["const todayKit = () => ({});\n", `const todayKit = () => ({ ${tdNames.join(", ")} });\n`],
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
  const src = (s) => path.relative(ROOT, s.file).split(path.sep).join("/");
  const block = (s) => `// ==== season ${s.id} (${src(s)}) ====\n{ // a block: names declared in this season stay local to it\n${read(s.file)}} // end of season ${s.id}\n`;
  let text = [
    header,
    ...list(path.join(SRC, "core")).map(part),
    ...(single ? hfiles.map((h) => `// ==== ${rel(h.file)} ====\n${read(h.file)}`) : []),
    ...(single ? ["// ---------------------------------------------------------------- seasons (one block per file)\n", ...seasons.map(block)] : []),
    ...list(path.join(SRC, "card")).map(part),
  ].join("\n");
  if (dev) text = devText(text, stamp);
  // (facts: the calendar facts it carries itself, for the size check)
  const main = { name: dev ? path.basename(DEV_OUT) : path.basename(OUT), text, channel: dev ? "dev" : "release", facts: single ? [...facts] : split.core };
  if (single) return [main];
  // A show file: a module of its own (core/85-loader.js has the contract).
  const v = version() + (dev ? stamp : ""), prefix = SHOW_PREFIX[dev ? "dev" : "release"], hprefix = HELPER_PREFIX[dev ? "dev" : "release"];
  const show = (s) => ({
    id: s.id, prefix, name: `${prefix}${s.id}.js`,
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, show file "${s.id}": built from ${src(s)} by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").\n`
      + `export const version = ${JSON.stringify(v)};\nexport const id = ${JSON.stringify(s.id)};\nexport const helpers = ${JSON.stringify(familiesUsed(read(s.file), helpers))};\n`
      + `export default function (K) {\n${showBody(read(s.file), namesUsed(read(s.file), [...core, ...familiesUsed(read(s.file), helpers).flatMap((f) => helpers[f])].sort()))}}\n`,
  });
  const helper = (h) => ({
    family: h.family, prefix: hprefix, name: `${hprefix}${h.family}.js`,
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, helper file "${h.family}": built from ${src(h)} by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").\n`
      + `export const version = ${JSON.stringify(v)};\nexport const family = ${JSON.stringify(h.family)};\n`
      + `export default function (K) {\n${helperBody(read(h.file), namesUsed(read(h.file), core), helpers[h.family])}}\n`,
  });
  const editor = {
    editor: true, name: EDITOR_FILE[dev ? "dev" : "release"],
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, the visual editor: built from src/editor/ by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder when somebody opens the card's editor, never for a dashboard (dev/EDITOR.md).\n`
      + `export const version = ${JSON.stringify(v)};\nexport default function (K) {\n${editorBody(edSrc, edNames)}}\n`,
  };
  const today = {
    today: true, name: TODAY_FILE[dev ? "dev" : "release"],
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, the "what's on today" card: built from src/today/ by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder when the card is first placed on a dashboard (docs/DECISIONS.md).\n`
      + `export const version = ${JSON.stringify(v)};\nexport default function (K) {\n${todayBody(tdSrc, tdNames)}}\n`,
  };
  const aprefix = ABOUT_PREFIX[dev ? "dev" : "release"];
  const about = (a) => ({
    about: a.id, prefix: aprefix, name: `${aprefix}${a.id}.js`,
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, about file "${a.id}": built from src/about/${a.id}.json by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder only when the "what's on today" card's dialog opens on a day the show is due, or the visual editor opens its row (docs/DECISIONS.md, "About files").\n`
      + `export const version = ${JSON.stringify(v)};\nexport const id = ${JSON.stringify(a.id)};\nexport default ${JSON.stringify(a.data)};\n`,
  });
  const cprefix = CALENDAR_PREFIX[dev ? "dev" : "release"];
  const calendar = ([c, list]) => ({
    calendar: c, prefix: cprefix, name: `${cprefix}${c}.js`,
    text: `// Skyfolk ${dev ? "dev " : ""}${v}, calendar file "${c}": the calendar facts of its holidays, built from src/seasons/ and src/entries/ by dev/build.mjs; do not edit.\n`
      + `// ${main.name} loads it from its own folder when a card follows this calendar, or names a show it does not know yet, and when the visual editor opens (docs/DECISIONS.md, "Show files").\n`
      + `export const version = ${JSON.stringify(v)};\nexport const calendar = ${JSON.stringify(c)};\nexport default [\n${list.map((f) => `  ${JSON.stringify(f)},\n`).join("")}];\n`,
  });
  return [main, editor, today, ...seasons.map(show), ...hfiles.map(helper), ...abouts.map(about), ...Object.entries(split.calendars).map(calendar)];
}

// The core of a build as a string (the options of buildFiles).
export const build = (o) => buildFiles(o)[0].text;

// Write atomically (tests build in parallel processes).
export function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

// Write unless the file already holds exactly this text.
const keep = (file, text) => { if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) write(file, text); };

// Write a build's files into dir, and remove the show files of an earlier
// build that this one no longer has. → the paths written.
export function writeFiles(dir, files) {
  for (const f of files) keep(path.join(dir, f.name), f.text);
  const want = new Set(files.map((f) => f.name)), ours = mine(files);
  if (fs.existsSync(dir)) for (const n of fs.readdirSync(dir)) if (ours(n) && !want.has(n)) fs.rmSync(path.join(dir, n), { force: true });
  return files.map((f) => path.join(dir, f.name));
}
// What differs between dir and a build's files: [] when dir holds exactly them
// (plus files that are not built, such as the self-test).
export function staleFiles(dir, files) {
  const bad = files.filter((f) => !fs.existsSync(path.join(dir, f.name)) || fs.readFileSync(path.join(dir, f.name), "utf8") !== f.text).map((f) => f.name);
  const want = new Set(files.map((f) => f.name)), ours = mine(files);
  if (fs.existsSync(dir)) for (const n of fs.readdirSync(dir)) if (ours(n) && !want.has(n)) bad.push(`${n} (not built any more)`);
  return bad;
}

// The dev build and its self-test into dir (default dist-dev/), stamped
// with stamp (default: from git) → { main, editor, today, selftest, shows, helpers, abouts, calendars, stamp }.
export function writeDev(dir = DEV_DIR, stamp = gitStamp()) {
  const files = buildFiles({ dev: true, stamp }), paths = writeFiles(dir, files), of = (ok) => paths.filter((p, i) => ok(files[i]));
  const out = { main: paths[0], editor: paths[1], today: paths[2], selftest: path.join(dir, path.basename(DEV_SELFTEST)), shows: of((f) => f.id), helpers: of((f) => f.family), abouts: of((f) => f.about), calendars: of((f) => f.calendar), stamp };
  keep(out.selftest, read(SELFTEST));
  return out;
}

// The builds the tests use (git-ignored, under tests/.build/), each a folder
// like an install: the core, its show and helper files and a copy of the
// self-test (the card loads them all from its own folder):
//   tests/.build/skyfolk.js            the shipped set of seasons
//   tests/.build/fixtures/skyfolk.js   + tests/fixtures/seasons/* and tests/fixtures/entries/*
//   tests/.build/dev/skyfolk-dev.js    the dev build (+ skyfolk-dev-selftest.js),
//                                      stamped TEST_STAMP, not the commit: the
//                                      test builds do not depend on git
export const TEST_BUILD = path.join(ROOT, "tests", ".build");
export const TEST_STAMP = "+test";
// A test build into dir → its files as written ({ name, text }, the core
// first, the self-test's copy last).
const putFiles = (dir, opts) => {
  const files = buildFiles(opts), selftest = { name: "skyfolk-selftest.js", text: read(SELFTEST) };
  writeFiles(dir, files);
  keep(path.join(dir, selftest.name), selftest.text);
  return [...files, selftest];
};
const putTestBuild = (dir, opts) => path.join(dir, putFiles(dir, opts)[0].name);

// The main test build is written again only when what it reads changed
// (tools/shoot.mjs, tools/readme-shots.mjs: about half a minute a run).
// Its stamp, <dir>/.inputs.json, holds the hash of its inputs and of each
// file written. It is trusted only while the inputs hash the same, each of
// those files is on disk unchanged and no other show, helper or about file
// of the release is there, so files left by any other writer of the folder
// are built again, never reused.
export const INPUTS_FILE = ".inputs.json";
const sha = (data) => crypto.createHash("sha256").update(data).digest("hex");
// What the main test build depends on: every file of src/, the self-test
// it copies, package.json, and this file with the local modules it imports
// (absolute paths).
// A local module named by an import or export line (multi-line too), a bare
// import or an import() call.
export const LOCAL_IMPORT = /^\s*(?:import|export)\b[^;]*?\bfrom\s*["'](\.{1,2}\/[^"']+)["']|^\s*import\s*["'](\.{1,2}\/[^"']+)["']|\bimport\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/gm;
export function mainTestInputs() {
  const files = [], walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) walk(path.join(d, e.name)); else files.push(path.join(d, e.name));
  };
  walk(SRC);
  const code = [], add = (f) => {
    if (code.includes(f)) return;
    code.push(f);
    for (const m of fs.readFileSync(f, "utf8").matchAll(LOCAL_IMPORT)) add(path.resolve(path.dirname(f), m[1] || m[2] || m[3]));
  };
  add(fileURLToPath(import.meta.url));
  return [...files, SELFTEST, path.join(ROOT, "package.json"), ...code];
}
// Each input's size and time of change: an edit made and undone while the
// build ran hashes the same, but leaves another time.
const touched = (files) => files.map((f) => { const st = fs.statSync(f); return `${f}\0${st.size}\0${st.mtimeMs}`; }).sort().join("\n");
// One hash of files: each one's path from the repository and content.
export function inputHash(files) {
  const h = crypto.createHash("sha256");
  for (const f of [...files].sort()) h.update(`${path.relative(ROOT, f).split(path.sep).join("/")}\0${sha(fs.readFileSync(f))}\n`);
  return h.digest("hex");
}
// Does dir hold the main test build of these inputs, as its stamp says?
// Any read error (a file gone between the walk and the hash, a stamp entry
// that is a folder) means not fresh.
export function mainTestBuildFresh({ dir = TEST_BUILD, inputs = mainTestInputs } = {}) {
  try {
    const s = JSON.parse(fs.readFileSync(path.join(dir, INPUTS_FILE), "utf8"));
    if (!s || typeof s.files !== "object" || !s.files || !Object.hasOwn(s.files, path.basename(OUT)) || s.inputs !== inputHash(inputs())) return false;
    for (const [n, h] of Object.entries(s.files)) if (!fs.existsSync(path.join(dir, n)) || sha(fs.readFileSync(path.join(dir, n))) !== h) return false;
    const ours = builtBy("release");
    return fs.readdirSync(dir).every((n) => !ours(n) || Object.hasOwn(s.files, n));
  } catch { return false; }
}
// Only tests/.build/skyfolk.js and its files: all that the review tools
// load, a third of the time of writeTestBuilds(). The stamp is removed
// first and written after the files, only when the inputs hashed the same
// and kept their sizes and times of change from before the build to after
// (an edit during the build, even one undone, leaves none). dir, inputs
// and put (dir → the files written): the tests. → the core's path.
export function writeMainTestBuild({ dir = TEST_BUILD, inputs = mainTestInputs, put = (d) => putFiles(d, {}) } = {}) {
  const stamp = path.join(dir, INPUTS_FILE);
  fs.rmSync(stamp, { force: true });
  const list = inputs(), was = touched(list), before = inputHash(list), files = put(dir), now = inputs();
  if (touched(now) === was && inputHash(now) === before) write(stamp, `${JSON.stringify({ inputs: before, files: Object.fromEntries(files.map((f) => [f.name, sha(f.text)])) }, null, 1)}\n`);
  return path.join(dir, files[0].name);
}
// The main test build, written only when it is not fresh → { main, built }.
// The check and the use are not one step: a writer in another process can
// still change the files a run is about to load (never so that a stamp lies).
export function ensureMainTestBuild(o = {}) {
  if (mainTestBuildFresh(o)) return { main: path.join(o.dir || TEST_BUILD, path.basename(OUT)), built: false };
  return { main: writeMainTestBuild(o), built: true };
}
export function writeTestBuilds() {
  const put = putTestBuild;
  return {
    main: writeMainTestBuild(),
    fixtures: put(path.join(TEST_BUILD, "fixtures"), { extra: [FIXTURE_SEASONS], entries: [FIXTURE_ENTRIES] }),
    dev: writeDev(path.join(TEST_BUILD, "dev"), TEST_STAMP).main,
  };
}

// Where writeTestBuilds() writes the three builds (a unit test checks the
// two agree).
export const testBuildPaths = () => ({
  main: path.join(TEST_BUILD, "skyfolk.js"),
  fixtures: path.join(TEST_BUILD, "fixtures", "skyfolk.js"),
  dev: path.join(TEST_BUILD, "dev", "skyfolk-dev.js"),
});
// For test files: the test builds, written at most once per process, and
// not at all under SF_PREBUILT=1, when the run wrote them once before any
// test file started (npm run test:unit, a unit or browser shard, the local
// full run). Every unit file used to build all of them on import, some
// twice: 106 files x a full build of every show was most of the unit
// suite's time on a four-core runner (6 December 2026).
let testBuilt = null;
export function testBuilds() {
  if (process.env.SF_PREBUILT === "1") return testBuildPaths();
  return (testBuilt ??= writeTestBuilds());
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const extra = args.flatMap((a, i) => (args[i - 1] === "--extra" ? [path.resolve(a)] : []));
  const entries = args.flatMap((a, i) => (args[i - 1] === "--entries" ? [path.resolve(a)] : []));
  const kb = (t) => `${(Buffer.byteLength(t) / 1024).toFixed(1)} KB`;
  if (args.includes("--check")) {
    const bad = staleFiles(path.dirname(OUT), buildFiles({ extra, entries }));
    console.log(bad.length ? `dist/ is stale (${bad.join(", ")}): run npm run build` : "dist/ is current");
    process.exit(bad.length ? 1 : 0);
  } else if (args.includes("--dev")) {
    const o = writeDev();
    console.log(`wrote ${path.relative(ROOT, o.main)}, ${path.relative(ROOT, o.editor)}, ${path.relative(ROOT, o.today)}, ${o.shows.length} show files, ${o.helpers.length} helper files, ${o.abouts.length} about files, ${o.calendars.length} calendar files and ${path.relative(ROOT, o.selftest)} (dev build${o.stamp})`);
  } else if (args.includes("--test")) {
    const o = writeTestBuilds();
    console.log(`wrote ${path.relative(ROOT, o.main)} and ${path.relative(ROOT, o.fixtures)}, with their show and helper files`);
  } else if (args.includes("--single")) {
    const [f] = buildFiles({ extra, entries, single: true }), out = opt("--out");
    if (!out) process.stdout.write(f.text);
    else { write(path.resolve(out), f.text); console.log(`wrote ${out} (${kb(f.text)}, every season inside; not a release file)`); }
  } else {
    const out = path.resolve(opt("--out") || OUT), files = buildFiles({ extra, entries });
    // the digest first, so a bad marker stops the build before it writes anything
    const digest = !opt("--out") && !extra.length && !entries.length ? builderDigest(ROOT) : null;
    files[0].name = path.basename(out);
    writeFiles(path.dirname(out), files);
    const shows = files.filter((f) => f.id), hs = files.filter((f) => f.family), abs = files.filter((f) => f.about), cals = files.filter((f) => f.calendar), ed = files.find((f) => f.editor), td = files.find((f) => f.today), gz = (t) => `${(zlib.gzipSync(t).length / 1024).toFixed(1)} KB`;
    console.log(`wrote ${path.relative(process.cwd(), out)} (${kb(files[0].text)}, ${gz(files[0].text)} gzipped), ${ed.name} (${kb(ed.text)}, ${gz(ed.text)} gzipped), ${td.name} (${kb(td.text)}, ${gz(td.text)} gzipped), ${shows.length} show files next to it: ${shows.map((f) => `${f.id} ${kb(f.text)}`).join(", ")}; ${hs.length} helper files: ${hs.map((f) => `${f.family} ${kb(f.text)}`).join(", ")}; ${abs.length} about files: ${abs.map((f) => `${f.about} ${kb(f.text)}`).join(", ") || "none"}; and ${cals.length} calendar files: ${cals.map((f) => `${f.calendar} ${kb(f.text)}`).join(", ")}`);
    if (Buffer.byteLength(ed.text) > EDITOR_WARN_KB * 1024) console.warn(`warning: ${ed.name} is ${kb(ed.text)} (budget: ${EDITOR_WARN_KB} KB)`);
    if (Buffer.byteLength(td.text) > TODAY_WARN_KB * 1024) console.warn(`warning: ${td.name} is ${kb(td.text)} (budget: ${TODAY_WARN_KB} KB)`);
    for (const f of hs) if (Buffer.byteLength(f.text) > HELPER_WARN_KB * 1024) console.warn(`warning: ${f.name} is ${kb(f.text)} (budget: ${HELPER_WARN_KB} KB)`);
    for (const f of abs) if (Buffer.byteLength(f.text) > ABOUT_WARN_KB * 1024) console.warn(`warning: ${f.name} is ${kb(f.text)} (budget: ${ABOUT_WARN_KB} KB)`);
    const own = Buffer.byteLength(JSON.stringify(files[0].facts));
    if (own > CORE_FACTS_LIMIT_KB * 1024) console.warn(`warning: the calendar facts in ${files[0].name} are ${(own / 1024).toFixed(1)} KB (limit: ${CORE_FACTS_LIMIT_KB} KB; the unit tests fail above it)`);
    for (const f of cals) if (Buffer.byteLength(f.text) > CALENDAR_LIMIT_KB * 1024) console.warn(`warning: ${f.name} is ${kb(f.text)} (limit: ${CALENDAR_LIMIT_KB} KB; the unit tests fail above it)`);
    if (digest !== null) {
      keep(BUILDER, digest);
      console.log(`wrote ${BUILDER_REL} (${kb(digest)}, from the passages marked builder in the guides)`);
    }
  }
}
