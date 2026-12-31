// The dust bunnies on the mock dashboard: hop in, one over another, plain
// fluff, ears up again; the vacuum of the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("dust-bunnies"), preview: GREY };
const F = { ALERT: 1, FLUFF: 4, EAR: 5, TURN: 6, PEEK: 7, ROLL: 8 };
const three = (act) => [1, 2, 3].map((i) => act.actors[`bunny${i}`]);
const first = (s, f) => s.find((x) => x.f === f);

describe("dust-bunnies", () => {
  h.test("in one after the other, one over another, a bang, all plain fluff and still, then ears and out", async (p) => {
    const act = await watchAct(p, { rare: false }), [a, b, c] = three(act);
    assert.ok(!act.actors.vacuum, "no vacuum");
    const seen = [a, b, c].map((s) => s.find((x) => x.x > act.l && x.x < act.r).t);
    assert.ok(seen[0] < seen[1] && seen[1] < seen[2], `one after the other: ${seen}`);
    assert.ok(c.some((s) => s.b < act.y - 20), "a high hop");
    const d = Math.sign(a[a.length - 1].x - a[0].x), when = (s) => s.find((x) => x.f === F.ALERT || x.f === F.FLUFF);
    const k = first(a, F.ALERT).t, rel = (s) => s.filter((x) => x.t < k).pop().x * d;
    assert.ok(rel(c) > rel(b) && rel(c) < rel(a), "the last one is now between the other two");
    assert.ok(act.marks >= 1, "the bang");
    assert.ok(when(a).f === F.ALERT, "the first hears it");
    const flat = [a, b, c].map((s) => first(s, F.FLUFF).t);
    assert.ok(Math.max(...flat) - Math.min(...flat) < 120, "all at once");
    assert.ok(first(b, F.EAR).t - flat[1] > 1800, "a long while");
    assert.ok(first(b, F.TURN), "the ear turns");
    for (const s of [a, b, c]) { const e = s[s.length - 1]; assert.ok((e.x - (d > 0 ? act.r : act.l)) * d > -20, "out at the far end"); }
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a vacuum drives through with a fourth bunny, and they look after it", async (p) => {
    const act = await watchAct(p, { rare: true }), v = act.actors.vacuum;
    assert.ok(v, "the vacuum");
    assert.ok(Math.abs(v[v.length - 1].x - v[0].x) > act.r - act.l - 10, "from one end to the other");
    for (const s of three(act)) assert.ok(first(s, F.PEEK), "looks");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they roll away", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "sunny" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(three(act).some((s) => first(s, F.ROLL)), "as fluff");
  }, { mode: "window", cfg, timeout: 90000 });
});
