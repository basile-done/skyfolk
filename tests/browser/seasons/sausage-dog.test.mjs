// The long sausage dog on the mock dashboard: the front half comes first, the
// back half much later, in one unbroken dog; the rare ending; the weather
// turning. Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("sausage-dog"), preview: FINE };
const F = { LOOK: 4, SIT: 4, WAG: 6 };

// The widest gap seen along the dog, halves and slices of the middle together.
const unbroken = (p) => p.evaluate(() => {
  window.__gap = 0;
  setInterval(() => {
    const parts = [...document.querySelectorAll('#skyfolk-show [data-skit] :is([data-sf-actor], [data-sf-slice])')].map((e) => e.getBoundingClientRect()).sort((a, b) => a.left - b.left);
    let end = parts.length ? parts[0].right : 0;
    for (const r of parts) { window.__gap = Math.max(window.__gap, r.left - end); end = Math.max(end, r.right); }
  }, 40);
});
const inside = (act, s) => s.x > act.l && s.x < act.r;

describe("sausage-dog", () => {
  h.test("the head is nearly across before the tail shows; it looks back; head off first, tail last", async (p) => {
    await unbroken(p);
    const act = await watchAct(p), head = act.actors["sausage-dog"], tail = act.actors["sausage-tail"], wide = act.r - act.l;
    const tailIn = tail.find((s) => inside(act, s)), headThen = head.filter((s) => s.t <= tailIn.t).pop(), d = Math.sign(head[head.length - 1].x - head[0].x);
    const gone = (s) => (s.x - (d > 0 ? act.l : act.r)) * d;
    assert.ok(gone(headThen) > wide * 0.7, `the head at ${gone(headThen)} of ${wide}`);
    const look = head.find((s) => s.f === F.LOOK);
    assert.ok(look && look.t <= tailIn.t, "it stops and looks back before the tail is there");
    assert.ok(tail.some((s) => s.f === F.WAG && s.t > look.t && inside(act, s)), "the tail wags once it is there");
    assert.ok(gone(head[head.length - 1]) > wide && gone(tail[tail.length - 1]) > wide, "both off the far end");
    assert.ok(head.find((s) => gone(s) > wide).t < tail.find((s) => gone(s) > wide).t, "the head leaves first");
    assert.ok(await p.evaluate(() => window.__gap) < 1, "no gap along the dog");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the tail end comes first, sits down, and the head arrives behind it", async (p) => {
    await unbroken(p);
    const act = await watchAct(p, { rare: true }), head = act.actors["sausage-dog"], tail = act.actors["sausage-tail"];
    const tailIn = tail.find((s) => inside(act, s)), headIn = head.find((s) => inside(act, s)), sat = tail.find((s) => s.f === F.SIT && inside(act, s) && s.t > tailIn.t + 1500);
    assert.ok(tailIn.t < headIn.t, "the tail first");
    assert.ok(sat && sat.t < headIn.t, "it sits and waits");
    assert.ok(await p.evaluate(() => window.__gap) < 1, "no gap along the dog");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it backs out the way it came", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } }), head = act.actors["sausage-dog"];
    assert.ok(act.left < 6000, `${act.left} ms`);
    const far = Math.max(...head.map((s) => Math.abs(s.x - head[0].x)));
    assert.ok(Math.abs(head[head.length - 1].x - head[0].x) < far / 2, "back towards where it came from");
  }, { mode: "window", cfg, timeout: 90000 });
});
