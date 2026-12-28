// The holiday pages of the wiki (tools/wiki.mjs): a set of holidays is a
// "calendar" there too, never a "country" (docs/DECISIONS.md, "Calendars, not
// countries").
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "tools", "wiki.mjs");
const run = (...args) => execFileSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });

test("the wiki's calendar pages and front page say calendar, not country", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "skyfolk-wiki-"));
  try {
    for (const [id, name] of [["testland", "Test Land"], ["otherland", "Otherland"]]) {
      const input = path.join(dir, `${id}.json`);
      fs.writeFileSync(input, JSON.stringify({ country: { id, iso: "XX", name }, sources: [], national: [], regional: [] }));
      run(input, dir);
    }
    run("--home", dir);
    const home = fs.readFileSync(path.join(dir, "Home.md"), "utf8");
    assert.match(home, /^\| Calendar \| Holidays and customs \| With a show \|$/m);
    assert.match(home, /^\| \[Otherland\]\(Otherland\) \| 0 \| 0 \|\n\| \[Test Land\]\(Test-Land\) \| 0 \| 0 \|$/m);
    for (const f of ["Home.md", "Test-Land.md", "Otherland.md"])
      assert.doesNotMatch(fs.readFileSync(path.join(dir, f), "utf8"), /countr/i, f);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
