// mothers-day-us on the mock dashboard: at dawn the child at the table draws
// the heart on the card stage by stage, the carnation in its glass beside it;
// in the morning the card is handed over first, then the single carnation,
// which the mother keeps, and in the next sequence the child pins it on her;
// in the afternoon the family sits with the carnation in the middle and the
// grown child comes with the bunch, which ends up on the table as they sit
// down, under a coat on the way when it rains; at dusk the mother and the
// child come to the card on the shelf; in the small hours nobody comes.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mothers-day-us";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { condition, phase, ...o } });

// Samples the stage from now on, each change once, until done(sample).
const film = (p, ms) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now();
  let last = "";
  while (performance.now() - t0 < ms) {
    const looks = (who) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${who}"] [data-look]`)].map((e) => e.dataset.look).sort().join("+");
    const t = document.querySelector('[data-md="table"]'), c = document.querySelector('[data-md="card"]'), w = document.querySelector('[data-md="window"]');
    const s = {
      actors: [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((e) => e.dataset.sfActor).sort().join("+"),
      child: looks("child"), mother: looks("mother"), grown: looks("grown"),
      table: t ? +t.dataset.frame : null, card: c ? +c.dataset.frame : null,
      vase: !!document.querySelector('[data-md="vase"]'), sky: w ? w.dataset.sky : null, tree: !!document.querySelector('[data-md="tree"]'),
    };
    const k = JSON.stringify(s);
    if (k !== last) { out.push(s); last = k; }
    await T.sleep(60);
  }
  return out;
}, ms);
const firstAt = (f, ok) => f.findIndex(ok);
const holds = (s, who, what) => s[who].split("+").includes(what);

describe("mothers-day-us", () => {
  h.test("dawn: the child at the table draws the heart stage by stage; the carnation waits in its glass", async (p) => {
    await until(p, () => document.querySelector('[data-md="childsit"]'), null, 15000);
    const f = await film(p, 12000);
    assert.ok(f.every((s) => s.vase), "the glass stands all along");
    const stages = f.map((s) => s.card).filter((v, i, a) => v !== a[i - 1]);
    assert.deepEqual(stages.slice(stages.indexOf(0), stages.indexOf(0) + 4), [0, 1, 2, 3], `${stages}`);
  }, { mode: "window", cfg: cfg("sunny", "dawn"), timeout: 60000 });

  h.test("morning: the card first, then the carnation, which she keeps; the next time the child pins it on her", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, 20000);
    const f = await film(p, 40000);
    const card = firstAt(f, (s) => holds(s, "child", "card"));
    const taken = firstAt(f, (s) => holds(s, "mother", "card"));
    const flower = firstAt(f, (s) => holds(s, "child", "flower"));
    const kept = firstAt(f, (s) => holds(s, "mother", "flower"));
    const pinned = firstAt(f, (s) => holds(s, "mother", "pin"));
    assert.ok(card >= 0 && card < taken && taken < flower && flower < kept, `card ${card}, taken ${taken}, flower ${flower}, kept ${kept}`);
    assert.ok(pinned > kept, `pinned on a later visit (${pinned})`);
    assert.ok(holds(f[firstAt(f, (s) => holds(s, "child", "pin"))] || { child: "" }, "child", "pin"), "the child brings the pin up");
    assert.ok(f.every((s) => s.table === null), "no table in the morning");
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 90000 });

  h.test("a mild sunny afternoon: the table in the garden, the grown child with the bunch, which is on the table once they sit", async (p) => {
    await until(p, () => document.querySelector('[data-md="table"]'), null, 15000);
    const f = await film(p, 16000);
    assert.equal(f[0].table, 0, "three at the table, a chair free");
    assert.ok(f.every((s) => s.vase && s.tree && s.sky === null), "the carnation in the middle, in the garden");
    const came = firstAt(f, (s) => holds(s, "grown", "bunch")), handed = firstAt(f, (s) => s.table === 1), sat = firstAt(f, (s) => s.table === 2);
    assert.ok(came >= 0 && came < handed && handed < sat, `came ${came}, handed ${handed}, sat ${sat}`);
    assert.ok(f.every((s) => !holds(s, "grown", "coat")), "no coat in the sun");
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 21 }), timeout: 60000 });

  h.test("a rainy afternoon: indoors, the rain in the window, and the bunch comes under a coat that is taken off to hand it over", async (p) => {
    await until(p, () => document.querySelector('[data-md="table"]'), null, 15000);
    const f = await film(p, 18000);
    assert.ok(f.every((s) => s.sky === "rain" && !s.tree), "rain at the window");
    const covered = f.findIndex((s) => holds(s, "grown", "coat") && holds(s, "grown", "bunch"));
    const open = f.findIndex((s) => holds(s, "grown", "bunch") && !holds(s, "grown", "coat") && s.table === 0);
    assert.ok(covered >= 0 && open > covered, `under the coat ${covered}, held out ${open}`);
    assert.ok(f.every((s) => !holds(s, "grown", "umbrella")), "no umbrella over the coat");
    assert.ok(f.some((s) => s.table === 2), "then they sit");
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  h.test("dusk: the card and the carnation on the shelf; the mother and the child come to look", async (p) => {
    await until(p, () => document.querySelector('[data-md="shelf"]'), null, 15000);
    const f = await film(p, 14000);
    assert.ok(f.every((s) => s.card === 3 && s.vase), "the finished card and the flower");
    assert.ok(f.some((s) => s.actors === "child+mother"), "both come");
  }, { mode: "window", cfg: cfg("partlycloudy", "dusk"), timeout: 60000 });

  h.test("the small hours: the card and the carnation alone, nobody for a whole sequence", async (p) => {
    await until(p, () => document.querySelector('[data-md="shelf"]'), null, 15000);
    const f = await film(p, 12000);
    assert.ok(f.every((s) => s.actors === "" && s.card === 3 && s.vase), JSON.stringify(f[0]));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 60000 });
});
