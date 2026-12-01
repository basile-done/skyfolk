// The shipped files (dev/build.mjs): the core skyfolk.js and one
// skyfolk-show-<id>.js per show, written together; the size budget of the
// core; the dev build's show files; --check over every file.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { T } from "./env.mjs";
import { coreNames, namesUsed, buildFiles, writeFiles, staleFiles, seasonFiles, isShowFile, SHOW_PREFIX, OUT, ROOT, DEV_OUT } from "../../dev/build.mjs";

const KB = 1024;
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "sf-files-"));

describe("size budget", () => {
  const [core, , ...shows] = buildFiles();
  const raw = Buffer.byteLength(core.text), gz = zlib.gzipSync(core.text).length;
  test(`the core is at most 900 KB raw and 300 KB gzipped (now ${(raw / KB).toFixed(1)} KB, ${(gz / KB).toFixed(1)} KB)`, () => {
    assert.ok(raw <= 900 * KB, `core ${raw} bytes`);
    assert.ok(gz <= 300 * KB, `core gzipped ${gz} bytes`);
  });
  test("a show file above 70 KB is reported (a warning, not a failure)", (t) => {
    const big = shows.filter((f) => Buffer.byteLength(f.text) > 70 * KB);
    for (const f of big) t.diagnostic(`warning: ${f.name} is ${(Buffer.byteLength(f.text) / KB).toFixed(1)} KB (budget: 70 KB)`);
    assert.ok(shows.length > 0);
  });
});

describe("the files of a build", () => {
  test("names: the core, the editor, then skyfolk-show-<id>.js per show; the dev build's own names and version", () => {
    const rel = buildFiles(), dev = buildFiles({ dev: true, stamp: "+abc" });
    assert.deepEqual([rel[1].name, dev[1].name], ["skyfolk-editor.js", "skyfolk-dev-editor.js"]);
    rel.splice(1, 1);
    dev.splice(1, 1);
    assert.equal(rel[0].name, path.basename(OUT));
    assert.equal(dev[0].name, path.basename(DEV_OUT));
    assert.deepEqual(rel.slice(1).map((f) => f.name), seasonFiles().map((s) => `${SHOW_PREFIX.release}${s.id}.js`));
    assert.deepEqual(dev.slice(1).map((f) => f.name), seasonFiles().map((s) => `${SHOW_PREFIX.dev}${s.id}.js`));
    assert.equal(SHOW_PREFIX.release, T.names.showFile, "the build and the core agree on the name");
    for (const f of rel.slice(1)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";$`, "m"));
    for (const f of dev.slice(1)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
    assert.ok([...rel.slice(1), ...dev.slice(1)].every((f) => isShowFile(f.name)) && !isShowFile("skyfolk.js") && !isShowFile("skyfolk-selftest.js"));
  });
  test("writing a build removes the show files an earlier build had and this one does not", () => {
    const dir = tmp();
    try {
      fs.writeFileSync(path.join(dir, "skyfolk-show-gone.js"), "old");
      fs.writeFileSync(path.join(dir, "skyfolk-selftest.js"), "kept");
      fs.writeFileSync(path.join(dir, "other.js"), "kept");
      const files = buildFiles();
      writeFiles(dir, files);
      assert.deepEqual(fs.readdirSync(dir).sort(), [...files.map((f) => f.name), "other.js", "skyfolk-selftest.js"].sort());
      assert.deepEqual(staleFiles(dir, files), []);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("the check names a changed, a missing and a left-over show file", () => {
    const dir = tmp();
    try {
      const files = buildFiles();
      writeFiles(dir, files);
      fs.appendFileSync(path.join(dir, "skyfolk-show-christmas.js"), "\n");
      fs.rmSync(path.join(dir, "skyfolk-show-snowman.js"));
      fs.writeFileSync(path.join(dir, "skyfolk-show-gone.js"), "old");
      assert.deepEqual(staleFiles(dir, files).sort(), ["skyfolk-show-christmas.js", "skyfolk-show-gone.js (not built any more)", "skyfolk-show-snowman.js"]);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("npm run build:check checks every file of dist/", () => {
    const r = spawnSync(process.execPath, [path.join(ROOT, "dev/build.mjs"), "--check"], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /dist\/ is current/);
  });
  test("the toolkit handed to show files lists exactly the core names the shows use", () => {
    const core = coreNames(), want = [...new Set(seasonFiles().flatMap((s) => namesUsed(fs.readFileSync(s.file, "utf8"), core)))].sort();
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
  test("the test builds are folders like an install: core, show files and the self-test", () => {
    const here = fs.readdirSync(path.dirname(fileURLToPath(T.url)));
    for (const s of seasonFiles()) assert.ok(here.includes(`skyfolk-show-${s.id}.js`), s.id);
    assert.ok(here.includes("skyfolk-selftest.js"));
    assert.ok(here.includes("skyfolk-editor.js"));
  });
});
