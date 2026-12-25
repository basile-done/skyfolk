// The review tools that need no browser: where they may write, the prompt
// (tools/review-prompt.mjs, tools/review-rules.md) and the crop of the dense
// pictures (tools/dense.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { area } from "../../tools/dense.mjs";
import { linksFile, linksOf, reviewDir, ROOT, showOf } from "../../tools/review-lib.mjs";
import { promptFor, thinScenario } from "../../tools/review-prompt.mjs";

test("reviews are written outside the repository, or in show-review/", () => {
  for (const bad of ["", "dist", "docs/x", "show-review-2"]) assert.throws(() => reviewDir(path.join(ROOT, bad)), /inside the repository/, bad);
  assert.equal(reviewDir(path.join(ROOT, "show-review", "x")), path.join(ROOT, "show-review", "x"));
  assert.equal(reviewDir(path.join(os.tmpdir(), "x")), path.join(os.tmpdir(), "x"));
  assert.match(fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8"), /^show-review\/$/m);
});

test("every show and entry has a version, and with a links file a prompt that is filled in", () => {
  const names = (dir, ext) => fs.readdirSync(path.join(ROOT, "src", dir)).filter((f) => /^[a-z]/.test(f) && f.endsWith(ext)).map((f) => f.slice(0, -ext.length));
  for (const id of [...names("seasons", ".js"), ...names("entries", ".json")]) {
    const s = showOf(id);
    assert.ok(s.version >= 1 && /^[0-9a-f]{12}$/.test(s.hash), id);
    if (!fs.existsSync(linksFile(id))) continue;
    const [k] = linksOf(linksFile(id));
    const text = promptFor({ label: k.label, spec: k.spec, seconds: 30, perSecond: 4, pictures: 100 }, thinScenario(id), "/work/stills");
    assert.ok(text.includes(k.spec) && text.includes("t29.75.png") && !/\{\{|undefined/.test(text), id);
  }
});

test("the crop: around what the show moved and the decorations it touches", () => {
  const view = { width: 390, height: 844 };
  assert.deepEqual(area({ show: [], decor: [] }, view), { x: 0, y: 0, width: 390, height: 844 });
  assert.deepEqual(area({ show: [[100, 300, 130, 350], [200, 310, 220, 350]], decor: [[225, 280, 260, 350], [10, 700, 40, 750]] }, view), { x: 80, y: 260, width: 200, height: 110 });
  assert.deepEqual(area({ show: [], decor: [[10, 700, 40, 750]] }, view), { x: 0, y: 680, width: 60, height: 90 });
});
