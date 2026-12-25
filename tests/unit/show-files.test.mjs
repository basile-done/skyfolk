// The shipped files (dev/build.mjs): the core skyfolk.js, one
// skyfolk-show-<id>.js per show and one skyfolk-helpers-<family>.js per
// helper family, written together; the size budget of the core; the dev
// build's show and helper files; which helper files a show names; --check
// over every file.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { T, fake } from "./env.mjs";
import { aboutFiles, coreNames, namesUsed, buildFiles, writeFiles, staleFiles, seasonFiles, helperFiles, helperNames, familiesUsed, isShowFile, isHelperFile, SHOW_PREFIX, HELPER_PREFIX, HELPER_WARN_KB, SHOW_WARN_KB, OUT, ROOT, DEV_OUT, HELPERS_SRC, FIXTURE_SEASONS } from "../../dev/build.mjs";

const KB = 1024;
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "sf-files-"));

describe("size budget", () => {
  const [core, , ...rest] = buildFiles(), shows = rest.filter((f) => f.id);
  const raw = Buffer.byteLength(core.text), gz = zlib.gzipSync(core.text).length;
  test(`the core is at most 900 KB (now ${(raw / KB).toFixed(1)} KB, ${(gz / KB).toFixed(1)} KB gzipped, not limited)`, () => {
    assert.ok(raw <= 900 * KB, `core ${raw} bytes`);
  });
  test(`a show file above ${SHOW_WARN_KB} KB is reported (a warning, not a failure)`, (t) => {
    const big = shows.filter((f) => Buffer.byteLength(f.text) > SHOW_WARN_KB * KB);
    for (const f of big) t.diagnostic(`warning: ${f.name} is ${(Buffer.byteLength(f.text) / KB).toFixed(1)} KB (budget: ${SHOW_WARN_KB} KB)`);
    assert.ok(shows.length > 0);
  });
  test(`a helper file above ${HELPER_WARN_KB} KB is reported (a warning, not a failure)`, (t) => {
    const hs = rest.filter((f) => f.family), big = hs.filter((f) => Buffer.byteLength(f.text) > HELPER_WARN_KB * KB);
    for (const f of big) t.diagnostic(`warning: ${f.name} is ${(Buffer.byteLength(f.text) / KB).toFixed(1)} KB (budget: ${HELPER_WARN_KB} KB)`);
    assert.equal(hs.length, helperFiles().length);
  });
  test("the build prints the helper files' warning", () => {
    const src = fs.readFileSync(path.join(ROOT, "dev", "build.mjs"), "utf8");
    assert.match(src, /for \(const f of hs\) if \(Buffer\.byteLength\(f\.text\) > HELPER_WARN_KB \* 1024\) console\.warn\(`warning: /);
  });
});

describe("the files of a build", () => {
  test("names: the core, the editor, the today card, then skyfolk-show-<id>.js per show, then skyfolk-helpers-<family>.js per family; the dev build's own names and version", () => {
    // (the about files come after the helper files: about.test.mjs; the calendar files last: facts.test.mjs)
    const rel = buildFiles().filter((f) => !f.about && !f.calendar), dev = buildFiles({ dev: true, stamp: "+abc" }).filter((f) => !f.about && !f.calendar);
    assert.deepEqual([rel[1].name, dev[1].name], ["skyfolk-editor.js", "skyfolk-dev-editor.js"]);
    assert.deepEqual([rel[2].name, dev[2].name, rel[2].today, dev[2].today], ["skyfolk-today.js", "skyfolk-dev-today.js", true, true]);
    const fams = helperFiles().map((h) => h.family);
    assert.ok(fams.length > 0);
    assert.deepEqual(rel.filter((f) => f.family).map((f) => f.name), fams.map((f) => `${HELPER_PREFIX.release}${f}.js`), "after the show files");
    assert.deepEqual(dev.filter((f) => f.family).map((f) => f.name), fams.map((f) => `${HELPER_PREFIX.dev}${f}.js`));
    assert.equal(HELPER_PREFIX.release, T.names.helperFile, "the build and the core agree on the name");
    for (const f of rel.filter((x) => x.family)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";\\nexport const family = "${f.family}";\\n`, "m"));
    for (const f of dev.filter((x) => x.family)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
    assert.ok([...rel, ...dev].filter((f) => f.family).every((f) => isHelperFile(f.name) && !isShowFile(f.name)) && !isHelperFile("skyfolk.js") && !isHelperFile("skyfolk-show-wind.js"));
    assert.deepEqual(rel.slice(-fams.length).map((f) => f.family), fams);
    rel.splice(1, 2);
    dev.splice(1, 2);
    rel.splice(-fams.length);
    dev.splice(-fams.length);
    assert.equal(rel[0].name, path.basename(OUT));
    assert.equal(dev[0].name, path.basename(DEV_OUT));
    assert.deepEqual(rel.slice(1).map((f) => f.name), seasonFiles().map((s) => `${SHOW_PREFIX.release}${s.id}.js`));
    assert.deepEqual(dev.slice(1).map((f) => f.name), seasonFiles().map((s) => `${SHOW_PREFIX.dev}${s.id}.js`));
    assert.equal(SHOW_PREFIX.release, T.names.showFile, "the build and the core agree on the name");
    for (const f of rel.slice(1)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";$`, "m"));
    for (const f of dev.slice(1)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
    assert.ok([...rel.slice(1), ...dev.slice(1)].every((f) => isShowFile(f.name)) && !isShowFile("skyfolk.js") && !isShowFile("skyfolk-selftest.js"));
  });
  test("writing a build removes the show and helper files an earlier build had and this one does not (not the other build's)", () => {
    const dir = tmp();
    try {
      fs.writeFileSync(path.join(dir, "skyfolk-show-gone.js"), "old");
      fs.writeFileSync(path.join(dir, "skyfolk-helpers-gone.js"), "old");
      fs.writeFileSync(path.join(dir, "skyfolk-dev-helpers-gone.js"), "the dev build's");
      fs.writeFileSync(path.join(dir, "skyfolk-selftest.js"), "kept");
      fs.writeFileSync(path.join(dir, "other.js"), "kept");
      const files = buildFiles();
      writeFiles(dir, files);
      assert.deepEqual(fs.readdirSync(dir).sort(), [...files.map((f) => f.name), "other.js", "skyfolk-dev-helpers-gone.js", "skyfolk-selftest.js"].sort());
      assert.deepEqual(staleFiles(dir, files), []);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("the check names a changed, a missing and a left-over show or helper file", () => {
    const dir = tmp();
    try {
      const files = buildFiles();
      writeFiles(dir, files);
      fs.appendFileSync(path.join(dir, "skyfolk-show-craciun-ro.js"), "\n");
      fs.rmSync(path.join(dir, "skyfolk-show-snowman.js"));
      fs.writeFileSync(path.join(dir, "skyfolk-show-gone.js"), "old");
      fs.rmSync(path.join(dir, "skyfolk-helpers-wind.js"));
      fs.writeFileSync(path.join(dir, "skyfolk-helpers-gone.js"), "old");
      assert.deepEqual(staleFiles(dir, files).sort(), ["skyfolk-helpers-gone.js (not built any more)", "skyfolk-helpers-wind.js", "skyfolk-show-craciun-ro.js", "skyfolk-show-gone.js (not built any more)", "skyfolk-show-snowman.js"]);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("npm run build:check checks every file of dist/ (skip: SF_SKIP_BUILT_CHECK=1)", { skip: process.env.SF_SKIP_BUILT_CHECK === "1" && "SF_SKIP_BUILT_CHECK=1 (holiday branch: the reviewer rebuilds)" }, () => {
    const r = spawnSync(process.execPath, [path.join(ROOT, "dev/build.mjs"), "--check"], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /dist\/ is current/);
  });
  test("the toolkit handed to show and helper files lists exactly the core names they use", () => {
    const core = coreNames(), want = [...new Set([...seasonFiles(), ...helperFiles()].flatMap((s) => namesUsed(fs.readFileSync(s.file, "utf8"), core)))].sort();
    assert.deepEqual(Object.keys(T.kit()).sort(), want);
    assert.ok(want.includes("defineSeason") && want.includes("cardPass") && want.includes("PAL"));
  });
  test("every core name a show uses is a top-level const, function or class (never a let, which can change after a show read it)", () => {
    const src = ["core", "card"].flatMap((d) => fs.readdirSync(path.join(ROOT, "src", d)).map((f) => fs.readFileSync(path.join(ROOT, "src", d, f), "utf8"))).join("\n");
    const lets = [...src.matchAll(/^let\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1]);
    assert.ok(lets.length > 0);
    const core = coreNames();
    for (const s of seasonFiles()) {
      const words = new Set(fs.readFileSync(s.file, "utf8").match(/[A-Za-z_$][\w$]*/g));
      for (const l of lets) assert.ok(!words.has(l), `${s.id} uses the core's let ${l}`);
      for (const n of namesUsed(fs.readFileSync(s.file, "utf8"), core)) assert.ok(n in T.kit(), `${s.id}: ${n}`);
    }
    // a core declaration the name scan cannot see (destructuring, a declarator on its own line) would be missing from the toolkit
    assert.doesNotMatch(src, /^(const|let|var)\s*[[{]/m, "no destructuring at the core's top level");
    assert.doesNotMatch(src, /^(const|let|var)\s*$/m, "no declaration split over lines at the core's top level");
  });
  test("the test builds are folders like an install: core, show, helper and about files and the self-test", () => {
    const here = fs.readdirSync(path.dirname(fileURLToPath(T.url)));
    for (const s of seasonFiles()) assert.ok(here.includes(`skyfolk-show-${s.id}.js`), s.id);
    for (const h of helperFiles()) assert.ok(here.includes(`skyfolk-helpers-${h.family}.js`), h.family);
    for (const a of aboutFiles()) assert.ok(here.includes(`skyfolk-about-${a.id}.js`), a.id);
    assert.ok(here.includes("skyfolk-selftest.js"));
    assert.ok(here.includes("skyfolk-editor.js"));
    assert.ok(here.includes("skyfolk-today.js"));
  });
});

describe("helper files", () => {
  const helpers = helperNames(), files = buildFiles(), shows = files.filter((f) => f.id);
  const strip = (src) => src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  test("each show file names the helper families its code uses, and gets their names with the core's", () => {
    for (const s of seasonFiles()) {
      const src = fs.readFileSync(s.file, "utf8"), f = shows.find((x) => x.id === s.id), fams = familiesUsed(src, helpers);
      assert.equal(/^export const helpers = (.*);$/m.exec(f.text)[1], JSON.stringify(fams), s.id);
      const kit = /^const \{ ([\w$, ]+) \} = K;$/m.exec(f.text)[1].split(", ");
      for (const fam of fams) for (const n of namesUsed(strip(src), helpers[fam])) assert.ok(kit.includes(n), `${s.id}: ${n} (${fam})`);
      for (const fam of Object.keys(helpers).filter((x) => !fams.includes(x))) assert.deepEqual(namesUsed(strip(src), helpers[fam]).filter((n) => kit.includes(n)), [], `${s.id} does not name ${fam}`);
    }
  });
  test("a name only in a comment line, or the show's own top-level name, does not bring a family", () => {
    assert.deepEqual(familiesUsed("// a gentle sway from the pin\nconst x = 1;\n", helpers), []);
    assert.deepEqual(familiesUsed("function bodyOf(a) { return a; }\nbodyOf(1);\n", helpers), []);
    assert.deepEqual(familiesUsed("const a = sway(el, windOf(ctx));\n", helpers), ["wind"]);
  });
  test("every family is named by at least one show (a shipped one, or a test-only one that proves it before a show depends on it); its names are its own (not the core's, not another family's) and it uses only core names", () => {
    const core = coreNames(), all = Object.values(helpers).flat(), withFixtures = buildFiles({ extra: [FIXTURE_SEASONS] }).filter((f) => f.id);
    assert.equal(new Set(all).size, all.length);
    for (const [fam, names] of Object.entries(helpers)) {
      assert.ok(names.length > 0, fam);
      assert.deepEqual(names.filter((n) => core.includes(n)), [], fam);
      assert.ok(withFixtures.some((f) => JSON.parse(/^export const helpers = (.*);$/m.exec(f.text)[1]).includes(fam)), `${fam} ships for no show`);
    }
  });
  test("the core uses no helper: what the core itself needs stays in the core", () => {
    const all = Object.values(helpers).flat();
    for (const dir of ["core", "card", "editor", "today"]) for (const f of fs.readdirSync(path.join(ROOT, "src", dir))) {
      const code = strip(fs.readFileSync(path.join(ROOT, "src", dir, f), "utf8"));
      const used = all.filter((n) => new RegExp(`(?<![.\\w$])${n.replace("$", "\\$")}\\b(?!\\s*:)`).test(code));
      assert.deepEqual(used, [], `${dir}/${f}`);
    }
  });
  test("source rules: a helper file keeps the host idle (no network, storage, Home Assistant calls, imports, own timers or listeners)", () => {
    for (const h of helperFiles()) {
      const code = strip(fs.readFileSync(h.file, "utf8"));
      for (const [re, why] of [
        [/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource/, "network"], [/localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b/, "storage"],
        [/callService|callWS|callApi|\.connection\b|hass\b/, "Home Assistant calls"], [/\bimport\s*\(|^\s*import\s/m, "imports"],
        [/\bsetTimeout\s*\(|\bsetInterval\s*\(|requestAnimationFrame/, "own timers"], [/addEventListener/, "own listeners"],
        [/\beval\s*\(|new Function/, "eval"], [/https?:\/\//, "URLs"],
      ]) assert.doesNotMatch(code, re, `${h.family}: ${why}`);
    }
    assert.equal(path.relative(ROOT, HELPERS_SRC), path.join("src", "helpers"));
  });
  test("the test toolkit has each family's names once its file is loaded (the families of the shipped shows here; the others in their own suites, on the fixtures build)", () => {
    const named = new Set(shows.flatMap((f) => JSON.parse(/^export const helpers = (.*);$/m.exec(f.text)[1])));
    for (const fam of Object.keys(helpers).filter((f) => named.has(f))) {
      const got = T.LOADER.helpers.get(fam);
      assert.ok(got, `${fam} loaded (env.mjs loads every show)`);
      assert.deepEqual(Object.keys(got).sort(), [...helpers[fam]].sort());
      for (const n of helpers[fam]) assert.equal(T.TOOLKIT[n], got[n], n);
    }
  });
});

describe("card choice (#81, #119)", () => {
  // A show that picks one card by its own sort (by width, top, left or its
  // edges) puts the cards with a blank spot above them first:
  // blankFirst(cards, spot), as pickCard and keepChoice do, with the sort
  // inside blankFirst's first argument. Not a decoration's card: the
  // stream's row (a strip along the card tops, which needs no spot), and
  // cards characters walk, who stand on a card's edge over the card above
  // (DECISIONS, #7): the edge the pilgrims climb, the card Oud en Nieuw's
  // and Silvester's families toast on at midnight.
  const NOT_A_SPOT = {
    "caloianul-ro": ["rows.sort("], "sf-maria-ro": ["return ok.sort((a, b) => a.top - b.top || side * (a.left - b.left))[0]"],
    "oud-en-nieuw-nl": ["k.room >= S.parent.h + 8 && k.r - k.l >= 200).sort((m, n) => n.r - n.l - (m.r - m.l))[0]"],
    "silvester-de": ["k.room >= S.host.h && k.r - k.l >= 200).sort((m, n) => n.r - n.l - (m.r - m.l))[0]"],
  };
  const GEOMETRY = /\b(?:width|top|left)\b|\.[lr]\b/;
  // the index just past the bracket that closes the one at i
  const close = (t, i) => { for (let d = 0, k = i; k < t.length; k++) { if ("([{".includes(t[k])) d++; else if (")]}".includes(t[k]) && --d === 0) return k + 1; } return t.length; };
  // [from, to) of the first argument of every blankFirst( call
  const firstArgs = (t) => [...t.matchAll(/\bblankFirst\(/g)].map((m) => {
    const from = m.index + m[0].length;
    for (let d = 0, k = from; k < t.length; k++) { if ("([{".includes(t[k])) d++; else if (")]}".includes(t[k])) { if (d-- === 0) return [from, k]; } else if (t[k] === "," && d === 0) return [from, k]; }
    return [from, t.length];
  });
  // The sorts of a file's code that pick one card by where it is, and are
  // not inside blankFirst's first argument: a comparator written out or
  // named (its definition read), followed by [0], by .find(…) || x[0], or
  // kept in a name that is then read as name.find(…) || name[0].
  const ownPicks = (text) => {
    const t = text.replace(/^\s*\/\/.*$/gm, ""), wraps = firstArgs(t), out = [];
    for (const m of t.matchAll(/\.sort\(/g)) {
      const open = m.index + 5, end = close(t, open), arg = t.slice(open + 1, end - 1).trim();
      const named = /^[A-Za-z_$][\w$]*$/.test(arg) && new RegExp(`(?:(?:const|let|var)\\s+|[,;]\\s*)${arg}\\s*=([^;\\n]*)|function\\s+${arg}\\s*\\(([^\\n]*)`).exec(t);
      if (!GEOMETRY.test(named ? named[1] || named[2] : arg)) continue;
      const rest = t.slice(end), line = t.slice(t.lastIndexOf("\n", m.index) + 1, t.indexOf("\n", end) < 0 ? t.length : t.indexOf("\n", end));
      let picks = /^\s*\[0\]/.test(rest);
      if (!picks && /^\s*\.find\(/.test(rest)) picks = /^\s*\|\|\s*[\w$.]+\[0\]/.test(rest.slice(close(rest, rest.indexOf("("))));
      if (!picks) {
        const before = t.slice(t.lastIndexOf("\n", m.index) + 1, m.index), held = [...before.matchAll(/([A-Za-z_$][\w$]*)\s*=(?![=>])/g)].pop();
        if (held) picks = new RegExp(`\\b${held[1]}\\.find\\(.*\\|\\|\\s*${held[1]}\\[0\\]`).test(t.slice(end));
      }
      if (picks && !wraps.some(([a, b]) => m.index >= a && m.index < b)) out.push(line.trim());
    }
    return out;
  };
  test("the check finds a sort that picks a card outside blankFirst, in each form it is written", () => {
    const found = (code) => ownPicks(code).length;
    assert.equal(found("const c = cards.sort((a, b) => b.width - a.width)[0];"), 1, "written out, then [0]");
    assert.equal(found("const wider = (a, b) => b.width - a.width;\nconst c = cards.sort(wider)[0];"), 1, "a named comparator");
    assert.equal(found("function lower(a, b) { return b.top - a.top; }\nconst c = cards.sort(lower)[0];"), 1, "a comparator function");
    assert.equal(found("const by = ok.slice().sort((m, n) => n.r - n.l - (m.r - m.l));\nreturn by.find((k) => k.free) || by[0];"), 1, "kept, then .find(…) || by[0]");
    assert.equal(found("const c = ok.sort((a, b) => a.left - b.left).find((k) => k.free) || ok[0];"), 1, ".find(…) || x[0] on the sort");
    assert.equal(found("const c = cards.sort((a, b) => b.width - a.width).slice(0, 2)[0]; blankFirst(cards, spot);"), 0, "not a pick of the sort's first: none");
    assert.equal(found("const c = blankFirst(cards.sort((a, b) => b.width - a.width), spot)[0];"), 0, "wrapped");
    assert.equal(found("const wider = (a, b) => b.width - a.width;\nconst c = blankFirst(cards.sort(wider), spot)[0];"), 0, "named, wrapped");
    assert.equal(found("const w = blankFirst(cards.sort((a, b) => b.width - a.width), spot), c = w.find((k) => k.ok) || w[0];"), 0, "wrapped, then .find(…) || w[0]");
    assert.equal(found("const c = cards.sort((a, b) => b.width - a.width)[0]; const d = blankFirst(cards, spot)[0];"), 1, "blankFirst elsewhere on the line does not count");
    assert.equal(found("const c = blankFirst(cards, { at: cards.sort((a, b) => b.width - a.width)[0] });"), 1, "inside blankFirst's spot, not its first argument");
  });
  test("a show's own sort that picks one card goes through blankFirst", () => {
    for (const s of seasonFiles()) {
      const left = ownPicks(fs.readFileSync(s.file, "utf8")).filter((l) => !(NOT_A_SPOT[s.id] || []).some((k) => l.includes(k)));
      assert.deepEqual(left, [], `${s.id}: a card chosen by its own sort without blankFirst`);
    }
  });
  test("the shows that sorted cards themselves (#119) all reach the empty-spot rule, a sort of cards inside blankFirst", () => {
    const shows = ["ostern-de", "tanjaua-ro", "pasen-nl", "bozic-rs", "lazarelul-ro", "vaskrs-rs", "cucii-ro", "prvi-maj-rs", "sambra-oilor-ro", "florii-ro", "unu-iunie-ro", "paste-ro", "nikoljdan-rs",
      "passagem-de-ano-pt", "caloianul-ro", "martisor-ro", "senhora-da-agonia-pt", "quatorze-juillet-fr", "easter-us", "sf-maria-ro", "karneval-de", "boboteaza-ro", "new-year-us"];
    const files = new Map(seasonFiles().map((s) => [s.id, s.file]));
    for (const id of shows) {
      const t = fs.readFileSync(files.get(id), "utf8").replace(/^\s*\/\/.*$/gm, "");
      assert.ok(firstArgs(t).some(([a, b]) => /\.sort\(/.test(t.slice(a, b))), `${id}: blankFirst wraps its sort`);
    }
    // Anul Nou takes the blank cards first and only then sorts them left to right.
    assert.match(fs.readFileSync(files.get("anul-nou-ro"), "utf8"), /blankFirst\([^;]*\)\.slice\(0, 2 \* n\)\.sort\(/);
  });
});

describe("a spot named by a function (#119, #121)", () => {
  // blankFirst calls a spot given as a function only once a card is
  // measured (ink, free or room set): a show's pure layout may name its
  // painted sprites' sizes there. On a test's unmeasured cards it is never
  // called, so a name it reads that no longer exists (Ostern's GLOW_PAD)
  // throws only on a real dashboard. Each show's code that passes one runs
  // here on measured cards: every card blank, then every card but one
  // blocked above (free 0). It must not throw, and some blocked layout must
  // differ from the blank one (the spot was worked out and used).
  const realCreate = fake.doc.createElement;
  before(() => {
    fake.doc.createElement = (t) => (t === "canvas"
      ? { width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }), toDataURL: () => "data:image/png;base64,x" }
      : realCreate(t));
  });
  after(() => { fake.doc.createElement = realCreate; });
  const I = (id) => T.season(id).internals;
  // Two rows of cards under the strip, room above each; open: the one card
  // left blank above it (-1: all of them).
  const cards = (open) => ["a", "b", "c", "d", "e"].map((el, k) => {
    const top = k > 2 ? 440 : 300, left = (k % 3) * 420, width = 410 - k * 10;
    return { el, top, left, width, height: 120, right: left + width, bottom: top + 120, room: 280, free: open < 0 || k === open ? 999 : 0 };
  });
  const ENTRIES = {
    "ostern-de": [(c) => I("ostern-de").layout(c)],
    "pasen-nl": [(c) => I("pasen-nl").layout(c)],
    "vaskrs-rs": [(c) => I("vaskrs-rs").layout(c)],
    "easter-us": [(c) => I("easter-us").layout(c)],
    "easter-gb": [(c) => I("easter-gb").layout(c)],
    "unu-iunie-ro": [(c) => I("unu-iunie-ro").cast(c)],
    "passagem-de-ano-pt": [(c) => I("passagem-de-ano-pt").spots(c, c)],
    "anul-nou-ro": [(c) => I("anul-nou-ro").fountainCards(c, 2), (c) => I("anul-nou-ro").padCards(c, 2)],
    "bozic-rs": [(c) => { const st = {}; I("bozic-rs").chooseRoles(c, st, null); return st; }],
    "nikoljdan-rs": [(c) => { const was = T.DECOR.forDecor; T.DECOR.forDecor = () => c; try { return I("nikoljdan-rs").places({ nk: {}, owner: null }); } finally { T.DECOR.forDecor = was; } }],
  };
  // a card in a result as its element
  const key = (v) => JSON.stringify(v, (k, x) => (x && typeof x === "object" && "el" in x && "width" in x ? x.el : x));
  test("every show that names a spot by a function is run here", () => {
    const lazy = /\bblankFirst\((?:[^;]|;(?!\s*$))*?,\s*\(\)\s*=>/m;
    const found = seasonFiles().filter((s) => lazy.test(fs.readFileSync(s.file, "utf8"))).map((s) => s.id).sort();
    assert.deepEqual(found, Object.keys(ENTRIES).sort());
  });
  for (const [id, fns] of Object.entries(ENTRIES)) {
    test(`${id}: its function spots resolve on measured cards and steer the choice`, () => {
      fns.forEach((f, n) => {
        const blank = key(f(cards(-1)));
        const moved = [0, 1, 2, 3, 4].some((k) => key(f(cards(k))) !== blank);
        assert.ok(moved, `${id} #${n}: a blocked spot changed nothing`);
      });
    });
  }
});
