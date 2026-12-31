// The vacuum rodeo on the mock dashboard: the ride, the two bumps, the spin,
// the slipper pushed out; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 16 };
const cfg = { ...only("vacuum-rodeo"), preview: GREY };

describe("vacuum-rodeo", () => {
  h.test("it rides in, bumps the slipper twice, spins and pushes it out at the far end", async (p) => {
    const act = await watchAct(p), a = act.actors.rider, s = act.actors.slipper;
    const d = Math.sign(a[a.length - 1].x - a[0].x), lies = s[0].x;
    const spin = a.findIndex((q) => q.f >= 2), before = a.slice(0, spin);
    assert.ok(spin > 0, "it spins");
    assert.ok(new Set(a.filter((q) => q.f >= 2).map((q) => Math.floor(q.f / 2))).size === 2, "front and back views");
    let far = -Infinity, backs = 0, away = false;
    for (const q of before) {
      const u = q.x * d;
      if (u > far) { far = u; away = false; }
      else if (!away && far - u > 8) { away = true; backs++; }
    }
    assert.equal(backs, 1, "it backs off once between two bumps");
    const slip = (t) => (s.filter((q) => q.t <= t).pop().x - lies) * d; // how far the slipper has gone
    const back = before.findIndex((q, i) => i && (before[i - 1].x - q.x) * d > 0.5);
    assert.ok(Math.abs(slip(before[back].t) - 4) < 1.5, `the first bump moves the slipper: ${slip(before[back].t)}`);
    assert.ok(Math.abs(slip(a[spin].t) - 8) < 1.5, `and so does the second: ${slip(a[spin].t)}`);
    assert.ok(Math.abs((lies - before[before.length - 1].x) * d - 34) < 4, "it spins right behind the slipper");
    assert.ok(a.every((q) => (lies - q.x) * d + slip(q.t) >= 34), "never inside it");
    const gone = (q) => (d > 0 ? q.x > act.r : q.x < act.l);
    assert.ok(gone(a[a.length - 1]) && gone(s[s.length - 1]), "both out at the far end");
    assert.ok(!act.actors.vacuum && !act.actors.kitten, "no second part");
    assert.ok(act.ms > 10000 && act.ms < 25000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the vacuum comes back alone, and the kitten after it on foot", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors.rider, v = act.actors.vacuum, k = act.actors.kitten;
    const d = Math.sign(a[a.length - 1].x - a[0].x);
    assert.ok(v && k, "both come back");
    for (const g of [v, k]) assert.ok((g[g.length - 1].x - g[0].x) * d < -100, "the other way");
    const enters = (g) => g.find((q) => q.x > act.l && q.x < act.r).t;
    assert.ok(enters(k) - enters(v) > 1000, "a moment later");
    assert.ok(new Set(k.map((q) => q.f)).size > 1, "on its paws");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns as the vacuum comes back alone: it drives on and out", async (p) => {
    const turn = p.evaluate(async (w) => {
      const q = () => document.querySelector('#skyfolk-show [data-sf-actor="vacuum"]');
      for (let i = 0; i < 1600 && !q(); i++) await T.sleep(50);
      wb.setPreview(w);
    }, { ...GREY, condition: "sunny" });
    const act = await watchAct(p, { rare: true }), v = act.actors.vacuum, last = v[v.length - 1];
    await turn;
    assert.ok((last.x - v[0].x > 0 ? last.x > act.r : last.x < act.l), `out at the end it faces: ${last.x}, ${act.l} to ${act.r}`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it drives off the way it faces", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" } });
    const a = act.actors.rider, last = a[a.length - 1];
    assert.ok(act.left < 6500, `${act.left} ms`);
    assert.ok(last.x > act.r - 20 || last.x < act.l + 20, "off at an end");
  }, { mode: "window", cfg, timeout: 90000 });
});
