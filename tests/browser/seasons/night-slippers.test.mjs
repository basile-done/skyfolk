// Slippers at 3 a.m. on the mock dashboard: in by themselves, a toe tapped, out,
// and back with a biscuit; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("night-slippers"), preview: NIGHT };
const TAP = 4;

describe("night-slippers", () => {
  h.test("they tiptoe in, tap a toe, leave, and come back with a biscuit on both", async (p) => {
    await p.evaluate(() => { // the crumbs seen while no slipper is on the card
      window.left = 0;
      setInterval(() => {
        const box = document.querySelector("#skyfolk-show [data-skit]"), b = box && box.getBoundingClientRect();
        if (!b || [...box.querySelectorAll("[data-sf-actor]")].some((a) => { const q = a.getBoundingClientRect(); return q.right > b.left + 2 && q.left < b.right - 2; })) return;
        window.left = Math.max(window.left, [...box.querySelectorAll("[data-crumb]")].filter((c) => { const q = c.getBoundingClientRect(); return q.left > b.left && q.right < b.right && Math.abs(q.bottom - b.bottom) < 5; }).length);
      }, 50);
    });
    const act = await watchAct(p), one = act.actors["slipper-right"], two = act.actors["slipper-left"], cake = act.actors.biscuit;
    const tapped = one.find((s) => s.f === TAP);
    assert.ok(tapped && tapped.x > act.l && tapped.x < act.r, "a toe taps on the way");
    const d = Math.sign(tapped.x - one[0].x);
    assert.ok(two.filter((s) => s.t <= tapped.t).every((s) => (tapped.x - s.x) * d > 0), "the other one follows");
    const out = one.filter((s) => (s.x - (d > 0 ? act.r : act.l)) * d > 0);
    assert.ok(out.length, "they leave at the far end");
    assert.ok(cake[cake.length - 1].t > out[0].t, "the biscuit comes after");
    const seen = cake.filter((s) => s.x > act.l && s.x < act.r);
    assert.ok((seen[seen.length - 1].x - seen[0].x) * d < 0, "the other way");
    for (const s of seen) {
      assert.ok(Math.abs(s.b - (act.y - 19)) < 12, `it rides on top: ${act.y - s.b} px`);
      const near = [one, two].map((a) => a.reduce((m, q) => (Math.abs(q.t - s.t) < Math.abs(m.t - s.t) ? q : m)));
      for (const q of near) assert.ok(Math.abs(q.x - s.x) < 34, "both under it");
    }
    assert.ok((two[two.length - 1].x - (d > 0 ? act.l : act.r)) * d < 0, "they leave where they came from");
    assert.ok(!act.actors.half, "nothing is broken");
    assert.equal(await p.evaluate(() => window.left), 3, "three crumbs lie there after they have gone");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while one walks off with the biscuit, comes back and shares", async (p) => {
    const act = await watchAct(p, { rare: true }), lead = act.actors["slipper-left"], last = act.actors["slipper-right"], halves = act.actors.half;
    assert.ok(halves, "the biscuit is shared");
    const shared = halves[0].t, cake = act.actors.biscuit;
    assert.ok(cake[cake.length - 1].t <= shared + 100, "whole until then");
    const waiting = last.filter((s) => s.f === TAP && s.t > cake[0].t && s.t < shared);
    assert.ok(waiting.length, "the other one taps its toe and waits");
    const x = waiting[0].x, apart = Math.max(...lead.filter((s) => s.t > cake[0].t && s.t < shared && s.x > act.l && s.x < act.r).map((s) => Math.abs(s.x - x)));
    assert.ok(apart > 70, `it walked on: ${apart} px`);
    assert.ok(lead.some((s) => s.t > shared - 100 && Math.abs(s.x - x) < 45), "and came back");
    for (const s of halves.filter((q) => q.t > shared + 2500 && q.x > act.l && q.x < act.r)) {
      const near = [lead, last].map((a) => a.reduce((m, q) => (Math.abs(q.t - s.t) < Math.abs(m.t - s.t) ? q : m)));
      assert.ok(near.some((q) => Math.abs(q.x - s.x) < 24), "each half goes with a slipper");
    }
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("day breaks in the middle: they hurry off", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "sunny", phase: "morning" } });
    assert.ok(act.left < 3500, `${act.left} ms`);
    const one = act.actors["slipper-right"], end = one[one.length - 1];
    assert.ok(end.x > act.r || end.x < act.l, "out past an end");
  }, { mode: "window", cfg, timeout: 90000 });

  for (const [when, after] of [["the first one comes back", 17600], ["the biscuit is shared", 20000]]) h.test(`day breaks as ${when}: both hurry off the same way, the biscuit with them`, async (p) => {
    const act = await watchAct(p, { rare: true, stop: { ...NIGHT, condition: "sunny", phase: "morning" }, after });
    assert.ok(act.left < 3500, `${act.left} ms`);
    const { "slipper-left": lead, "slipper-right": last, biscuit, half } = act.actors;
    const cut = act.ms - act.left, load = half || biscuit, out = Math.sign(lead[lead.length - 1].x - (act.l + act.r) / 2);
    assert.equal(!!half, after > 19000);
    for (const a of [lead, last]) assert.ok((a[a.length - 1].x - (out > 0 ? act.r : act.l)) * out > 0, "out at the same end");
    const near = (a, t) => a.reduce((m, q) => (Math.abs(q.t - t) < Math.abs(m.t - t) ? q : m));
    for (const s of lead.filter((q) => q.t > cut)) assert.ok((s.x - near(last, s.t).x) * out > 20, "never through each other");
    for (const s of load.filter((q) => q.t > cut + 900)) assert.ok([lead, last].some((a) => Math.abs(near(a, s.t).x - s.x) < 24), "carried");
  }, { mode: "window", cfg, timeout: 90000 });
});
