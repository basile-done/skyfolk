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
    assert.match(home, /^\| Calendar \| Holidays \| With a show \|$/m);
    assert.match(home, /^\| \[Otherland\]\(Otherland\) \| 0 \| 0 \|\n\| \[Test Land\]\(Test-Land\) \| 0 \| 0 \|$/m);
    for (const f of ["Home.md", "Test-Land.md", "Otherland.md"])
      assert.doesNotMatch(fs.readFileSync(path.join(dir, f), "utf8"), /countr/i, f);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test("a holiday decided against as a show gets no page, and its old page goes", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "skyfolk-wiki-"));
  try {
    // A copy of the script with its own wording file, next to the real shows.
    const tools = path.join(dir, "tools");
    fs.mkdirSync(path.join(tools, "wiki"), { recursive: true });
    fs.copyFileSync(SCRIPT, path.join(tools, "wiki.mjs"));
    fs.writeFileSync(path.join(tools, "wiki", "corrections.json"), "{}");
    for (const d of ["seasons", "entries", "about"]) fs.mkdirSync(path.join(dir, "src", d), { recursive: true });
    const wording = (no_show) => fs.writeFileSync(path.join(tools, "wiki", "testland.json"), JSON.stringify({ no_show }));
    const holiday = (id, name) => ({
      id, names: { public: name, english: name, also: [] }, region_label: [], public_holiday: false, actions: [],
      about: { summary: `${name} is kept.`, sources: [], day_names: [], customs: [], weather_lore: [] },
      date: { public_text: "1 May", rule: {}, sources: [], sample_dates: Object.fromEntries(["2027", "2028", "2029", "2030", "2031"].map((y) => [y, { date: `${y}-05-01` }])) },
    });
    const input = path.join(dir, "testland.json");
    fs.writeFileSync(input, JSON.stringify({ country: { id: "testland", iso: "XX", name: "Test Land" }, sources: [], national: [holiday("kept-xx", "Kept Day"), holiday("dropped-xx", "Dropped Day")], regional: [] }));
    const out = path.join(dir, "out");
    const make = () => execFileSync(process.execPath, [path.join(tools, "wiki.mjs"), input, out], { encoding: "utf8", stdio: "pipe" });
    wording([]);
    make();
    assert.ok(fs.existsSync(path.join(out, "Test-Land-Dropped-Day.md")));
    wording(["dropped-xx"]);
    make();
    assert.ok(!fs.existsSync(path.join(out, "Test-Land-Dropped-Day.md")), "the old page is deleted");
    assert.match(fs.readFileSync(path.join(out, "Test-Land-Kept-Day.md"), "utf8"), /Not yet/);
    const calendar = fs.readFileSync(path.join(out, "Test-Land.md"), "utf8");
    assert.match(calendar, /This calendar has 1 holidays/);
    assert.doesNotMatch(calendar, /Dropped/);
    wording(["unknown-xx"]);
    assert.throws(make, /no_show names unknown-xx/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
