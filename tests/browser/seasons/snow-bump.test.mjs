// The bump in the snow on the mock dashboard: it travels, stops, the hare
// looks out and goes down, then only its ears; the rare meeting; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const SNOW = { date: "2026-01-20", condition: "snowy", phase: "afternoon", temperature: -3 };
const cfg = { ...only("snow-bump"), preview: SNOW };
const SIDE = 1, DROOP = 2;
// how often the hare came out of the snow
const peeps = (s) => s.filter((a, i) => a.up > 0 && !(i && s[i - 1].up > 0)).length;

describe("snow-bump", () => {
  h.test("the bump travels in, a hare looks out and ducks, further on only its ears come up and droop, and the bump goes out at the far end", async (p) => {
    const act = await watchAct(p), { bump, hare } = act.actors;
    assert.equal(peeps(hare), 2);
    assert.ok(hare.some((s) => s.f === SIDE && s.up > 20), "it looks about");
    assert.ok(hare.some((s) => s.up > 10 && s.up < 24), "the ears first");
    const second = hare.slice(hare.findLastIndex((s, i) => s.up > 0 && !(i && hare[i - 1].up > 0)));
    assert.ok(second.every((s) => s.up < 28), "no head the second time");
    const turn = second.findIndex((s) => s.f === SIDE), droop = second.findIndex((s) => s.f === DROOP);
    assert.ok(turn > 0 && droop > turn, `the ears turn, then droop: ${turn}, ${droop}`);
    assert.ok(act.marks >= 1, "the question");
    for (const s of hare.filter((s) => s.up > 0)) assert.ok(Math.abs(bump.find((b) => b.t === s.t).x - s.x) < 3, "it comes up out of the bump");
    assert.ok(Math.abs(bump[bump.length - 1].x - bump[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(hare[hare.length - 1].up === 0, "down at the end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while two bumps meet head on and two hares come up nose to nose", async (p) => {
    const act = await watchAct(p, { rare: true });
    const all = (n) => { const set = {}; for (const s of act.actors[n]) (set[s.t] ||= []).push(s); return Object.values(set); };
    const both = all("hare").filter((l) => l.length === 2 && l.every((s) => s.up > 24));
    assert.ok(both.length > 5, "both up together");
    const gap = Math.abs(both[0][0].x - both[0][1].x);
    assert.ok(gap > 24 && gap < 36, `nose to nose: ${gap} px`);
    const [a, b] = all("bump")[0], [c, d] = all("bump").pop();
    assert.ok((a.x - b.x) * (c.x - d.x) < 0, "each ends up on the other side");
    const low = act.actors.bump.map((s) => s.b);
    assert.ok(Math.max(...low) - Math.min(...low) < 1, "they stay in the snow, also while they pass");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it digs itself in and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...SNOW, condition: "sunny" }, after: 4000 });
    assert.ok(act.left < 8000, `${act.left} ms`);
    const last = act.actors.bump.at(-1);
    assert.ok(last.up < 4, `sunk: ${last.up} px`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while it travels: it stops within half a second and sinks", async (p) => {
    const act = await watchAct(p, { stop: { ...SNOW, condition: "sunny" }, after: 300 }), { bump } = act.actors;
    const turned = act.ms - act.left, on = bump.filter((s) => s.t > turned), end = bump.at(-1);
    assert.ok(Math.abs(end.x - on[0].x) < 32, `it went on for ${Math.abs(end.x - on[0].x)} px`);
    assert.ok(end.up < 4, `sunk: ${end.up} px`);
    assert.ok(!act.actors.hare.some((s) => s.up > 0), "no hare");
  }, { mode: "window", cfg, timeout: 90000 });
});
