// The stargazer on the mock dashboard: the telescope, the owl on its end, the
// eye; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const CLEAR = { date: "2026-11-10", condition: "clear-night", phase: "night", temperature: 2 };
const cfg = { ...only("stargazer"), preview: CLEAR };
const K = { LOOK: 3, START: 5, ALONG: 6, WAVE: 7, SIT: 9 };
const O = { PERCH: 0, AWAY: 1, WAVE: 2, PEEK: 7 };

describe("stargazer", () => {
  h.test("the owl sits on the end, the child sees the eye, they wave, the owl rides out", async (p) => {
    const act = await watchAct(p), { child, owl, scope, eye } = act.actors;
    const first = (l, f) => l.find((s) => s.f === f);
    const sat = first(owl, O.PERCH), start = first(child, K.START), along = first(child, K.ALONG), wave = first(child, K.WAVE), back = first(owl, O.WAVE);
    assert.ok(sat && start && along && wave && back, "it sits, the child starts back, looks along, waves; the owl waves");
    assert.ok(sat.t < start.t && start.t < along.t && along.t < wave.t && wave.t < back.t, "in that order");
    const stars = first(eye, 2);
    assert.ok(stars && stars.t < sat.t, "stars first, before the owl");
    assert.ok(eye.some((s) => s.f === 1), "the eye blinks");
    assert.ok(owl.some((s) => s.f === O.AWAY && Math.abs(s.t - along.t) < 700), "the owl looks away while the child looks");
    assert.ok(sat.b < act.y - 20, "up on the raised end");
    const last = [child, scope, owl].map((l) => l[l.length - 1]);
    for (const s of last) assert.ok(s.x > act.r - 12 || s.x < act.l + 12, "all gone at the end");
    assert.ok(owl[owl.length - 1].b < act.y - 20, "riding");
    assert.ok(child.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the owl takes a turn and the child gets the far end", async (p) => {
    const act = await watchAct(p, { rare: true }), { child, owl } = act.actors;
    const peek = owl.find((s) => s.f === O.PEEK), seat = child.find((s) => s.f === K.SIT);
    assert.ok(peek && seat, "the owl looks, the child sits");
    assert.ok(seat.b < act.y - 15, "up there");
    assert.ok(peek.b > act.y - 3, "the owl on the card");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they shoulder it and go", async (p) => {
    const act = await watchAct(p, { stop: { ...CLEAR, condition: "cloudy" }, after: 7000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    const s = act.actors.scope[act.actors.scope.length - 1];
    assert.ok(s.x > act.r - 12 || s.x < act.l + 12, "out at an end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns on the way home: they walk on and do not come back", async (p) => {
    const act = await watchAct(p, { stop: { ...CLEAR, condition: "cloudy" }, after: 20500 }), { child, owl } = act.actors;
    assert.ok(owl.some((s) => s.f === O.WAVE), "they had waved");
    const from = child.filter((s) => s.f === K.WAVE).pop(), walk = child.filter((s) => s.t > from.t), e = Math.sign(walk[walk.length - 1].x - from.x);
    for (let i = 1; i < walk.length; i++) assert.ok((walk[i].x - walk[i - 1].x) * e > -2, `back at ${walk[i].t} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
