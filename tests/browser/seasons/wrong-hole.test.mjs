// The wrong hole on the mock dashboard: a mole studies its map, sighs and
// tries again elsewhere; the rare meeting; the weather turning. Scrolling,
// dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "cloudy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("wrong-hole"), preview: GREY };
const F = { STUDY: 4, LEFT: 5, RIGHT: 6, SIGH: 7, SIGH2: 8, HELD: 9, TURNED: 10 };

// The mole's samples, split into its visits (each is a new element, well apart).
const visits = (s) => {
  const out = [];
  for (const q of s.filter((q) => q.up > 0)) {
    const v = out.find((v) => Math.abs(v[0].x - q.x) < 30);
    if (v) v.push(q); else out.push([q]);
  }
  return out;
};
const order = (v, frames) => { let k = 0; for (const q of v) if (q.f === frames[k]) k++; return k === frames.length; };

describe("wrong-hole", () => {
  h.test("it comes up, studies the map, looks about, sighs and goes down, then again well apart", async (p) => {
    const act = await watchAct(p), all = visits(act.actors.mole);
    assert.equal(all.length, 2, "two holes");
    const [a, b] = all;
    assert.ok(order(a, [F.HELD, F.STUDY, F.LEFT, F.RIGHT, F.STUDY, F.SIGH]), "first visit");
    assert.ok(order(b, [F.HELD, F.STUDY, F.TURNED, F.SIGH2]), "second visit");
    assert.ok(a[a.length - 1].t < b[0].t, "one after the other");
    assert.ok(Math.abs(a[0].x - b[0].x) > (act.r - act.l) * 0.4, "well apart");
    for (const v of all) assert.ok(v[0].up < 12 && v[v.length - 1].up < 12 && Math.max(...v.map((q) => q.up)) > 25, "up out of the edge and down again");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while two come up at once, look at each other and swap maps", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors.mole;
    const all = visits(s);
    assert.equal(all.length, 2);
    const [l, r] = all.sort((a, b) => a[0].x - b[0].x);
    assert.ok(Math.abs(l[0].t - r[0].t) < 300, "at once");
    assert.ok(r[0].x - l[0].x < 90, "near each other");
    assert.ok(l.some((q) => q.f === F.RIGHT) && r.some((q) => q.f === F.LEFT), "they look at each other");
    assert.ok(act.marks >= 4, `two heaps and two maps: ${act.marks}`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the mole goes down for good", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "rainy" } });
    assert.ok(act.left < 5000, `${act.left} ms`);
    assert.equal(visits(act.actors.mole).length, 1, "no second hole");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns at the second hole: the first heap stays down", async (p) => {
    await p.evaluate(() => {
      window.__heaps = 0;
      setInterval(() => {
        const box = document.querySelector("#skyfolk-show [data-skit]");
        if (!box) return;
        const edge = box.getBoundingClientRect().bottom - 1;
        const up = [...box.querySelectorAll("[data-heap]")].filter((e) => e.getBoundingClientRect().top < edge).length;
        window.__heaps = Math.max(window.__heaps, up);
      }, 30);
    });
    const act = await watchAct(p, { stop: { ...GREY, condition: "rainy" }, after: 12800 });
    const all = visits(act.actors.mole);
    assert.equal(all.length, 2, "the second mole was up");
    assert.ok(!all[1].some((q) => q.f === F.SIGH2), "it goes down before its sigh");
    assert.ok(act.left < 5000, `${act.left} ms`);
    assert.equal(await p.evaluate(() => window.__heaps), 1, "one heap at a time");
  }, { mode: "window", cfg, timeout: 90000 });
});
