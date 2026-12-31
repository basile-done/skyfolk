// The pebble thieves on the mock dashboard: the right one steals first, then
// the left one, the heaps even again; the third penguin; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-01-10", condition: "sunny", phase: "afternoon", temperature: -5 };
const cfg = { ...only("pebble-thieves"), preview: FINE };
const F = { CARRY: 9, CARRY2: 10, HELD: 11, PICK: 12 };
const PEER = 8;
const carries = (s) => s.f >= F.CARRY && s.f <= F.PICK;
// the sizes of the two heaps, each time they change
const counting = (p) => p.evaluate(() => {
  window.heaps = [];
  window.heapTimer = setInterval(() => {
    const n = ["left", "right"].map((k) => document.querySelectorAll(`#skyfolk-show [data-pebble="${k}"]`).length).join();
    if (n !== "0,0" && window.heaps.at(-1) !== n) window.heaps.push(n);
  }, 20);
});
// once both heaps are even again: is a penguin on the card, and does a pebble lie lower than it did?
const lying = (p) => p.evaluate(() => {
  window.sunk = [];
  const tops = new Map(), timer = setInterval(() => {
    const box = document.querySelector("#skyfolk-show [data-skit]"), b = box && box.getBoundingClientRect();
    if (!b) return;
    if (window.heaps.length < 5) return;
    const on = [...box.querySelectorAll("[data-sf-actor]")].some((a) => { const q = a.getBoundingClientRect(); return q.right > b.left + 4 && q.left < b.right - 4; });
    for (const s of box.querySelectorAll("[data-pebble]")) {
      const y = s.getBoundingClientRect().top;
      if (y > (tops.has(s) ? tops.get(s) : tops.set(s, y).get(s)) + 1) { window.sunk.push(on); clearInterval(timer); return; }
    }
  }, 20);
});
const counted = (p) => p.evaluate(() => (clearInterval(window.heapTimer), window.heaps));

describe("pebble-thieves", () => {
  h.test("the right one takes a pebble home, then the left one does; both heaps as before", async (p) => {
    await counting(p);
    await lying(p);
    const act = await watchAct(p), { left, right, third } = act.actors;
    assert.deepEqual(await counted(p), ["4,4", "3,4", "3,5", "3,4", "4,4"]);
    const r = right.find(carries), l = left.find(carries);
    assert.ok(r && l && r.t < l.t, "the right one first");
    assert.ok(right.filter(carries).at(-1).x > r.x + 30, "carried back to the right");
    assert.ok(left.filter(carries).at(-1).x < l.x - 30, "carried back to the left");
    assert.ok(!third, "no third one");
    assert.ok(left.some((s) => s.f === PEER && right.some((q) => q.t === s.t && q.f === PEER && q.x - s.x < 45)), "beak to beak");
    assert.deepEqual(await p.evaluate(() => window.sunk), [false], "the heaps lie there until both are gone");
    for (const g of [left, right]) assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a third one walks through and takes both heaps", async (p) => {
    const act = await watchAct(p, { rare: true }), { third } = act.actors;
    assert.ok(third, "a third one");
    const a = third[0].x, b = third.at(-1).x;
    assert.ok(Math.abs(b - a) > act.r - act.l - 10, "right through");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they shuffle off soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
