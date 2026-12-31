// The snail race on the mock dashboard: the start, the race with its two
// leads, the leaf that sails by; the nap; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "dawn", temperature: 18 };
const cfg = { ...only("snails"), preview: WET };
const F = { STERN: 3, AFTER: 4, NAP: 7, BACK: 8 };
// how far the blue one is ahead of the red one, at time t
const leads = (act) => {
  const red = act.actors["red-snail"], blue = act.actors["blue-snail"], d = Math.sign(red[red.length - 1].x - red[0].x);
  return red.map((r) => { const b = blue.find((s) => s.t === r.t); return b && { t: r.t, f: r.f, x: r.x, lead: (b.x - r.x) * d }; }).filter(Boolean);
};

describe("snails", () => {
  h.test("a stern look, a leaf dropped, a race led by each in turn, a leaf faster than both, out at the far end", async (p) => {
    const act = await watchAct(p), red = act.actors["red-snail"], blue = act.actors["blue-snail"], leaf = act.actors.leaf, drop = act.actors["go-leaf"];
    assert.ok(red.some((s) => s.f === F.STERN) && blue.some((s) => s.f === F.BACK), "they look at each other");
    assert.ok(drop && drop[0].t > red.find((s) => s.f === F.STERN).t, "then the leaf is raised and dropped");
    const race = leads(act).filter((s) => s.t > drop[0].t);
    assert.ok(race.some((s) => s.lead < -26) && race.some((s) => s.lead > 26), "one ahead, then the other");
    const small = act.actors["starter-snail"];
    assert.ok(small.at(-1).f === 3 && small.at(-1).b > act.y + 10, "the starter draws into its shell and sinks");
    const after = red.filter((s) => s.f === F.AFTER);
    assert.ok(after.length, "they look after the leaf");
    const passed = leaf.find((s) => { const o = red.find((q) => q.t === s.t); return o && Math.abs(s.x - o.x) < 12; });
    assert.ok(passed && [1, 2].includes(red.find((s) => s.t === passed.t).f) && after[0].t > passed.t, "it overtakes them while they race, and only then they stop");
    const pace = (a) => { const m = a.filter((v, i) => i && Math.abs(v.x - a[i - 1].x) > 0.5); return Math.abs(m.at(-1).x - m[0].x) / (m.at(-1).t - m[0].t); }; // while it moves
    assert.ok(pace(leaf) > 4 * pace(red), "the leaf is far faster");
    for (const s of [red[red.length - 1], blue[blue.length - 1]]) assert.ok((s.x - red[0].x) * (red[0].x > (act.l + act.r) / 2 ? -1 : 1) > act.r - act.l - 40, "out at the far end");
    assert.ok(!act.actors.cushion?.some((s) => s.f === F.NAP) && !red.some((s) => s.f === F.NAP), "no nap");
    assert.ok([...red, ...blue].every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the red one takes a nap, and is still ahead when it wakes", async (p) => {
    const act = await watchAct(p, { rare: true });
    const all = leads(act), nap = all.filter((s) => s.f === F.NAP);
    assert.ok(nap.length > 20, "a good long nap");
    assert.ok(Math.max(...nap.map((s) => s.x)) - Math.min(...nap.map((s) => s.x)) < 2, "it lies still");
    assert.ok(nap.every((s) => s.lead < -30), "the other one does not catch up");
    assert.ok(act.marks > 0, "a z");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they draw in, stay as shells and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" }, after: 3000 });
    assert.equal(act.actors["red-snail"].at(-1).f, 6, "a shell");
    assert.equal(act.actors["blue-snail"].at(-1).f, 6, "a shell");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
