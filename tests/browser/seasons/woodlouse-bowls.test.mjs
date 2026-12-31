// Woodlouse bowls on the mock dashboard: the ball is aimed at the mushrooms
// and misses; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const GREY = { date: "2026-07-01", condition: "cloudy", phase: "dusk", temperature: 18 };
const cfg = { ...only("woodlouse-bowls"), preview: GREY };
const F = { PUSH: 4, DROOP: 5, BALL: 7 };
const isBall = (s) => s.f >= F.BALL;

describe("woodlouse-bowls", () => {
  h.test("one curls up, the other pushes it at the mushrooms, it stops short, and both roll away", async (p) => {
    const act = await watchAct(p), { ball: a, thrower: b, mushroom: m } = act.actors;
    const d = Math.sign(m[m.length - 1].x - (act.l + act.r) / 2);
    const push = b.find((s) => s.f === F.PUSH), droop = b.find((s) => s.f === F.DROOP);
    assert.ok(push && droop, "it pushes, and later lowers its feelers");
    assert.ok(a.some((s) => isBall(s) && s.t <= push.t), "a ball before the push");
    const nearest = Math.min(...m.map((s) => s.x * d)); // the near pin
    assert.ok(Math.max(...a.map((s) => s.x * d)) < nearest - 10, "it never reaches them");
    assert.ok(Math.max(...a.filter((s) => !isBall(s)).map((s) => s.x * d)) > nearest - 34, "but it pokes the nearest one");
    const rolled = Math.max(...a.filter((s) => s.t < droop.t).map((s) => s.x * d));
    assert.ok(rolled - push.x * d > 70, "but it rolls a good way");
    assert.ok(a.some((s) => !isBall(s) && s.t > push.t && s.t < droop.t), "it uncurls");
    assert.ok(isBall(a[a.length - 1]) && isBall(b[b.length - 1]), "both leave as balls");
    assert.ok([...a, ...b].every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while each mushroom hops and lets it roll under", async (p) => {
    const act = await watchAct(p, { rare: true }), { ball: a, mushroom: m } = act.actors;
    const d = Math.sign(m[m.length - 1].x - (act.l + act.r) / 2);
    const up = m.filter((s) => s.b < act.y - 10);
    assert.ok(up.length && up.every((s) => s.f > 0), "a hop, on their feet");
    assert.ok(up.at(-1).t - up[0].t < 1500, "nobody stays up there");
    assert.ok(Math.max(...a.map((s) => s.x * d)) > Math.max(...m.map((s) => s.x * d)) + 10, "past all of them");
    assert.ok(Math.abs(m[m.length - 1].b - act.y) < 40, "and back");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they curl up and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...GREY, condition: "rainy" }, after: 6000 });
    assert.ok(act.left < 7000, `${act.left} ms`);
    const a = act.actors.ball;
    assert.ok(isBall(a[a.length - 1]), "rolled away");
  }, { mode: "window", cfg, timeout: 90000 });
});
