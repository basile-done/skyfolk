// The dewy web on the mock dashboard: the drop, the hole, the hat, the darn
// and the way round, in that order; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DEWY = { date: "2026-07-01", condition: "sunny", phase: "dawn", temperature: 18 };
const cfg = { ...only("dew-web"), preview: DEWY };
const P = { HANG: 2, SEW: 5, SEW2: 6, CARRY: 7, NOD: 9 }, HAT = 2;

describe("dew-web", () => {
  h.test("a drop, a beetle through the web, a lifted hat, a darn, the way round, and home", async (p) => {
    const act = await watchAct(p), { spider: s, beetle: b, web: w } = act.actors;
    const t = (l, fn) => { const x = l.find(fn); assert.ok(x); return x.t; };
    const hang = t(s, (x) => x.f === P.HANG), hole = t(w, (x) => x.f === 5), hat = t(b, (x) => x.f === HAT), sew = t(s, (x) => x.f === P.SEW || x.f === P.SEW2);
    const patched = t(w, (x) => x.f === 8), carry = t(s, (x) => x.f === P.CARRY);
    assert.ok(hang < hole && hole < hat && hat < sew && sew < patched && patched < carry, "in that order");
    const round = b.filter((x) => x.t > patched);
    assert.ok(Math.min(...round.map((x) => x.b)) < act.y - 35, "over the top of the web");
    const mid = w[0].x;
    assert.ok(round.every((x) => x.b > act.y - 4 || Math.abs(x.x - mid) < 47), "on the stalks and the web, never beside them in the air");
    assert.ok(round.filter((x) => x.b < act.y - 20 && x.b > act.y - 34).every((x) => Math.abs(Math.abs(x.x - mid) - 30) < 4), "up and down along a stalk");
    assert.ok(t(s, (x) => x.f === P.NOD) > patched, "the spider nods");
    assert.ok(Math.min(...b.filter((x) => x.t < hat).map((x) => x.b)) > act.y - 8, "first it walks straight along the edge");
    assert.ok([...s, ...b].every((x) => x.b <= act.y + 4), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it forgets, and stops a step before the web", async (p) => {
    const act = await watchAct(p, { rare: true }), { beetle: b, web: w } = act.actors;
    const web = w[0], mid = (x) => (x.l != null ? (x.l + x.r) / 2 : x.x);
    const patched = w.find((x) => x.f === 8).t;
    const near = b.filter((x) => x.t > patched + 3500 && x.b > act.y - 6).map((x) => Math.abs(mid(x) - mid(web)));
    assert.ok(Math.min(...near) > 36, "it does not walk into it again");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while the spider goes home: it does not come back", async (p) => {
    const act = await watchAct(p, { stop: { ...DEWY, condition: "rainy" }, after: 23500 }), { spider: s, web: w } = act.actors;
    const from = s.findIndex((x) => x.f === P.CARRY), out = s.slice(from), mid = w[0].x;
    assert.ok(from > 0 && act.left !== null);
    for (let i = 1; i < out.length; i++) assert.ok(Math.abs(out[i].x - mid) >= Math.abs(out[i - 1].x - mid) - 1, "always outward");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DEWY, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
