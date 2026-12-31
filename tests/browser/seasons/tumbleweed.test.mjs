// The tumbleweed lift on the mock dashboard: two roll past, the third stops
// and takes the beetle along; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WINDY = { date: "2026-07-01", condition: "windy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("tumbleweed"), preview: WINDY };
const F = { OUT: 4, SAG: 6, INSIDE: 8 };
const seen = (act, list) => list.filter((s) => s.x > act.l && s.x < act.r);

describe("tumbleweed", () => {
  h.test("two roll past, the third stops, takes the beetle in and rolls on out the same way", async (p) => {
    const act = await watchAct(p), { beetle: b, weed1, weed2, weed3, feet } = act.actors;
    const way = Math.sign(weed1[weed1.length - 1].x - weed1[0].x);
    for (const w of [weed1, weed2, weed3]) {
      assert.equal(Math.sign(w[w.length - 1].x - w[0].x), way, "all the same way");
      assert.ok(seen(act, w).length > 5, "seen rolling");
    }
    const moved = (w) => w.find((s) => Math.abs(s.x - w[0].x) > 5).t, gone = (w) => w.find((s) => way * (s.x - (way > 0 ? act.r : act.l)) > 0).t;
    assert.ok(gone(weed1) < moved(weed2) && gone(weed2) < moved(weed3), "one after another");
    const sag = b.find((s) => s.f === F.SAG), inside = b.find((s) => s.f >= F.INSIDE);
    assert.ok(sag && sag.t > gone(weed2) && sag.t < inside.t, "the arm sinks after the second");
    assert.ok(b.some((s) => s.f === F.OUT && s.t > sag.t && s.t < inside.t), "and goes out again");
    const w = weed3.find((s) => s.t >= inside.t);
    assert.ok(Math.abs(w.x - inside.x) < 8, `the beetle is inside: ${w.x - inside.x} px`);
    const last = b[b.length - 1];
    assert.ok(new Set(b.filter((s) => s.f >= F.INSIDE).map((s) => s.f)).size === 4, "it goes round inside");
    assert.ok(way * (last.x - inside.x) > 50 && Math.abs(last.x - weed3[weed3.length - 1].x) < 8, "they roll out together");
    assert.ok(!seen(act, feet).length, "no feet");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the tumbleweed gets up on little feet and walks off", async (p) => {
    const act = await watchAct(p, { rare: true }), { weed3, feet, beetle } = act.actors;
    const on = seen(act, feet);
    assert.ok(on.length > 10, "feet are seen");
    const low = weed3[weed3.length - 1];
    assert.ok(low.b < act.y - 7, "it stands up");
    assert.ok(Math.abs(low.x - beetle[beetle.length - 1].x) < 8 && (low.x > act.r || low.x < act.l), "gone with the beetle");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while one rolls: it comes to rest and fades", async (p) => {
    const act = await watchAct(p, { stop: { ...WINDY, condition: "rainy" }, after: 3400 });
    assert.ok(act.left < 4000, `${act.left} ms`);
    assert.ok(!act.actors.beetle.some((s) => s.f >= F.INSIDE), "no lift");
    const rest = [act.actors.weed1, act.actors.weed2].find((w) => w[w.length - 1].x > act.l && w[w.length - 1].x < act.r);
    assert.ok(rest, "the one that was rolling stays where the eye has it");
    const n = rest.length, step = (i) => Math.abs(rest[i].x - rest[i - 1].x);
    assert.ok(step(n - 1) < 2, "and has come to rest");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while it walks on its feet: it stands still, the beetle inside, and fades", async (p) => {
    const act = await watchAct(p, { rare: true, stop: { ...WINDY, condition: "rainy" }, after: 17700 });
    assert.ok(act.left < 2500, `${act.left} ms`);
    const { weed3, feet, beetle } = act.actors, n = feet.length, end = feet[n - 1];
    assert.ok(end.x > act.l && end.x < act.r && end.up > 5, "on its feet, on the card");
    assert.ok(Math.abs(end.x - seen(act, feet)[0].x) > 20 && Math.abs(end.x - feet[n - 8].x) < 2, "it stands still");
    for (const a of [weed3, beetle]) assert.ok(Math.abs(a[a.length - 1].x - end.x) < 4, "all in one place");
  }, { mode: "window", cfg, timeout: 90000 });
});
