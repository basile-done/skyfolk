// The build (dev/build.mjs): deterministic, auto-discovers season files,
// keeps each season's names local, writes the season list into the header,
// and the committed dist/skyfolk.js is exactly what it produces.
//
// SF_SKIP_BUILT_CHECK=1 skips only the "built file is current" test: holiday
// branches do not commit a rebuilt dist/skyfolk.js (it would
// conflict on every merge); the reviewer rebuilds after merging
// (dev/SEASONS.md, "Merging").
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { build, buildFiles, writeFiles, staleFiles, seasonFiles, helperFiles, entryFiles, OUT, ROOT, FIXTURE_SEASONS } from "../../dev/build.mjs";
import { T } from "./env.mjs";

// The most times one build may read, and on average search, one show or
// helper file (at most 14 reads today, however many shows).
const MAX_TIMES = 25;
const SKIP_BUILT = process.env.SF_SKIP_BUILT_CHECK === "1";
// Load a built module in a fresh Node process (own globals) and list its seasons.
const seasonsOf = (file) => {
  const r = spawnSync(process.execPath, ["--input-type=module", "-e", `const { T } = await import(${JSON.stringify(pathToFileURL(path.join(ROOT, "tests/unit/env.mjs")).href)}); console.log(JSON.stringify(T.SEASONS.map((s) => s.id)));`], { env: { ...process.env, SF_MODULE: file }, encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout.trim().split("\n").pop());
};

describe("build", () => {
  test("dist/ holds what `npm run build` produces: the core and every show file (skip: SF_SKIP_BUILT_CHECK=1)", { skip: SKIP_BUILT && "SF_SKIP_BUILT_CHECK=1 (holiday branch: the reviewer rebuilds)" }, () => {
    assert.deepEqual(staleFiles(path.dirname(OUT), buildFiles()), [], "dist/ is stale or was edited by hand: edit src/ and run npm run build");
  });
  test("deterministic: the same sources give the same bytes", () => {
    assert.deepEqual(buildFiles(), buildFiles());
    assert.deepEqual(buildFiles({ extra: [FIXTURE_SEASONS] }), buildFiles({ extra: [FIXTURE_SEASONS] }));
  });
  // A build's time must not grow with shows x core names (it did until
  // December 2026: each show file read and searched again for every core
  // name, most of a build's 42 s with 138 shows, and this file ran out of its
  // time on GitHub). Counted: the reads of each show and helper file, and
  // the searches of a source's words (namesUsed), over all of them.
  test("a build reads and searches each show and helper file a few times, not once for every core name", () => {
    const files = [...seasonFiles(), ...helperFiles()].map((s) => s.file), reads = new Map(files.map((f) => [f, 0]));
    let searches = 0;
    // (counted by hand: a mock keeps every call's text, too much memory once the count is wrong)
    const read = fs.readFileSync, match = String.prototype.match;
    try {
      fs.readFileSync = (f, ...a) => { if (reads.has(f)) reads.set(f, reads.get(f) + 1); return read.call(fs, f, ...a); };
      String.prototype.match = function (re) { if (this.length > 1000 && re instanceof RegExp && re.global) searches++; return match.call(this, re); };
      buildFiles();
    } finally {
      fs.readFileSync = read;
      String.prototype.match = match;
    }
    assert.ok([...reads.values()].every((n) => n > 0) && searches >= files.length, "the build's reads and searches are seen here");
    assert.deepEqual([...reads].filter(([, n]) => n > MAX_TIMES).map(([f, n]) => `${path.basename(f)}: ${n}`), [], `read more than ${MAX_TIMES} times in one build`);
    assert.ok(searches <= MAX_TIMES * files.length, `${searches} searches of ${files.length} files in one build: search each file once for all the names, not once a name (dev/build.mjs, namesUsed)`);
  });
  test("one ES module: header first, one export at the end, no imports", () => {
    const s = build();
    assert.ok(s.startsWith("/*\n * Skyfolk"), "the header comment comes first");
    assert.doesNotMatch(s, /^\s*import\s/m);
    assert.deepEqual(s.match(/^export /gm), ["export "]);
    assert.match(s, /export const __test = Object\.freeze\(\{[\s\S]*\}\);\n$/);
  });
  test("seasons are discovered from seasons/*.js, sorted; _template.js and the fixtures are not shipped", () => {
    const ids = seasonFiles().map((s) => s.id);
    assert.ok(ids.includes("craciun-ro") && ids.includes("snowman"), ids.join());
    assert.deepEqual(ids, ids.slice().sort(), "sorted");
    const s = build();
    assert.doesNotMatch(s, /season _template|test-eggs|test-hello|test-midnight-fireworks|test-tree-sleigh/);
    assert.ok(fs.existsSync(path.join(ROOT, "src/seasons/_template.js")), "the template exists (not shipped)");
    assert.deepEqual(seasonFiles([FIXTURE_SEASONS]).map((s) => s.id), [...ids, "test-eggs", "test-hello", "test-midnight-fireworks", "test-tree-sleigh"], "extra folders come after seasons/");
  });
  test("the header lists every show of the build, and documents seasons: and the preview syntax", () => {
    const head = build({ extra: [FIXTURE_SEASONS] }).split("*/")[0];
    const list = head.slice(head.indexOf("Shows of this release"), head.indexOf(" * Things placed on cards"));
    assert.deepEqual(list.split("\n").slice(3).join(" ").replace(/[ *,]+/g, " ").trim().split(" "), seasonFiles([FIXTURE_SEASONS]).map((s) => s.id));
    assert.doesNotMatch(build().split("*/")[0], /test-hello/);
    assert.match(head, /seasons: +# optional; turn single seasons on or off by id/);
    assert.match(head, /craciun-ro:lead:1/);
    assert.match(head, /sf_season=<id>/);
    for (const line of list.split("\n")) assert.ok(line.length <= 79, `show list line too long: ${line}`);
  });
  test("each show file is a module of its own, its code a block: two shows may use the same top-level names", () => {
    const [core, editor, today, ...shows] = buildFiles();
    assert.equal(core.name, "skyfolk.js");
    assert.equal(editor.name, "skyfolk-editor.js", "the editor file comes after the core (editor.test.mjs)");
    assert.equal(today.name, "skyfolk-today.js", "then the today card's file (today.test.mjs)");
    assert.doesNotMatch(core.text, /^\{ \/\/ (the show's own code|a block)/m, "no show code in the core");
    assert.deepEqual(shows.filter((f) => f.id).map((f) => f.name), seasonFiles().map((s) => `skyfolk-show-${s.id}.js`));
    for (const f of shows.filter((x) => x.id)) {
      assert.doesNotMatch(f.text, /^\s*import\s/m, f.name);
      assert.deepEqual(f.text.match(/^export /gm), ["export ", "export ", "export ", "export "], f.name);
      assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";\\nexport const id = "${f.id}";\\nexport const helpers = \\[("[a-z-]+",?)*\\];\\n`, "m"));
      assert.match(f.text, /^export default function \(K\) \{\n"use strict";\nconst \{ [\w$, ]+ \} = K;\n\{ \/\/ the show's own code\n\/\/ [a-z0-9-]+: /m);
      assert.ok(f.text.endsWith("} // end of the show's own code\n}\n"), f.name);
    }
    const sprites = shows.filter((f) => /^const sprites = lazyArt\(ART\);$/m.test(f.text)).map((f) => f.id);
    assert.ok(sprites.includes("craciun-ro") && sprites.includes("snowman"), "craciun-ro and snowman both declare ART and sprites");
  });
  test("--single (for dev/preview.html only): one file with every season inside, each a block", () => {
    const [one, ...more] = buildFiles({ single: true });
    assert.equal(more.length, 0);
    assert.match(one.text, /\{ \/\/ a block: names declared in this season stay local to it\n\/\/ craciun-ro:/);
    assert.ok((one.text.match(/^const sprites = lazyArt\(ART\);$/gm) || []).length >= 2, "craciun-ro and snowman both declare ART and sprites");
  });
  test("adding a season = adding one file: a new folder of seasons is built and registered with no other edit", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-seasons-"));
    try {
      fs.writeFileSync(path.join(dir, "zz-extra.js"), '// zz-extra: a throwaway season for this test\ndefineSeason({ id: "zz-extra", since: "0.2.8", date: DATE.fixed(9, 9), play: async (run) => { await run.sleep(10); } });\n');
      const [file] = writeFiles(path.join(dir, "out"), buildFiles({ extra: [dir] }));
      assert.deepEqual(seasonsOf(file), [...seasonFiles().map((s) => s.id), "zz-extra", ...entryFiles().map((e) => e.id)], "the calendar entries (src/entries/) after every show");
      // every show names the release it first ships in (since)
      for (const since of [null, '"0.2"', '"0.2.8-beta.1"', "28"]) {
        fs.writeFileSync(path.join(dir, "zz-extra.js"), `// zz-extra: a throwaway season for this test\ndefineSeason({ id: "zz-extra", ${since ? `since: ${since}, ` : ""}date: DATE.fixed(9, 9), play: async (run) => { await run.sleep(10); } });\n`);
        assert.throws(() => buildFiles({ extra: [dir] }), /season zz-extra: since: the release the show first ships in/, String(since));
      }
      // what it is lives in its about file, not in the season (about)
      fs.writeFileSync(path.join(dir, "zz-extra.js"), '// zz-extra: a throwaway season for this test\ndefineSeason({ id: "zz-extra", since: "0.2.8", about: "A throwaway show for this test only.", date: DATE.fixed(9, 9), play: async (run) => { await run.sleep(10); } });\n');
      assert.throws(() => buildFiles({ extra: [dir] }), /season zz-extra: about: not a season field any more; the holiday's summary is in src\/about\/zz-extra\.json/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("the template, copied to seasons/<id>.js, builds and registers as it is", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-seasons-"));
    try {
      fs.copyFileSync(path.join(ROOT, "src/seasons/_template.js"), path.join(dir, "my-holiday.js"));
      const [file] = writeFiles(path.join(dir, "out"), buildFiles({ extra: [dir] }));
      // the core keeps its shows in one order whatever order the calendar files came in (addFacts)
      assert.deepEqual(seasonsOf(file), [...[...seasonFiles().map((s) => s.id), "my-holiday"].sort(), ...entryFiles().map((e) => e.id).sort()], "an extra folder's show among the shows by id, the calendar entries after every show");
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("a season file must start with '// <id>: <summary>' naming itself", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-seasons-"));
    try {
      fs.writeFileSync(path.join(dir, "oops.js"), "defineSeason({});\n");
      assert.throws(() => build({ extra: [dir] }), /the first line must be "\/\/ oops: <one-line summary>"/);
      fs.writeFileSync(path.join(dir, "oops.js"), "// other: wrong name\n");
      assert.throws(() => build({ extra: [dir] }), /names "other", the file is "oops"/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("dev/build-preview.py still builds the preview page", { skip: spawnSync("python3", ["--version"]).status !== 0 && "no python3" }, () => {
    const r = spawnSync("python3", [path.join(ROOT, "dev/build-preview.py")], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const html = fs.readFileSync(path.join(ROOT, "dev/preview.build.html"), "utf8");
    assert.match(html, /<script type="module">\n\/\*\n \* Skyfolk/);
  });
});
