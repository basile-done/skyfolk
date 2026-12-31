// The last duckling on the mock dashboard: the row, the one that goes the
// wrong way and runs back; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DAY = { date: "2026-07-01", condition: "cloudy", phase: "morning", temperature: 18 };
const cfg = { ...only("last-duckling"), preview: DAY };
const BACK = 5, ALERT = 6, RUN = 7;
const KIDS = ["duckling1", "duckling2", "duckling3", "duckling4"];

describe("last-duckling", () => {
  h.test("the last one goes the wrong way, notices, runs, and they leave in a row", async (p) => {
    const act = await watchAct(p), last = act.actors.duckling4, d = Math.sign(act.actors.duck.at(-1).x - act.actors.duck[0].x);
    const seen = last.findIndex((s) => s.f === ALERT);
    assert.ok(seen > 0, "it notices");
    assert.ok(last.slice(0, seen).some((s, i) => i && (s.x - last[i - 1].x) * d < -0.5), "it walked the other way first");
    assert.ok(last.slice(seen).some((s) => s.f === RUN || s.f === RUN + 1), "then runs");
    assert.ok(act.actors.duck.some((s) => s.f === BACK), "mother looks back for it");
    assert.ok(act.marks >= 1, "the mark");
    const end = KIDS.map((k) => act.actors[k].at(-1));
    for (let i = 1; i < 4; i++) assert.ok(Math.abs((end[i - 1].x - end[i].x) * d - 24) < 4, `even row ${i}`);
    assert.ok(d > 0 ? end[3].x > act.r - 8 : end[3].x < act.l + 8, "out at the far end");
    assert.ok(act.ms > 10000 && act.ms < 27000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while mother follows it, and all go out the way they came", async (p) => {
    const act = await watchAct(p, { rare: true }), duck = act.actors.duck;
    const far = duck.reduce((m, s) => (Math.abs(s.x - duck[0].x) > Math.abs(m.x - duck[0].x) ? s : m));
    assert.ok(Math.abs(duck.at(-1).x - duck[0].x) < 30, "she ends where she came in");
    assert.ok(Math.abs(far.x - duck[0].x) > 120, "after coming well in");
    assert.ok(!act.actors.duckling4.some((s) => s.f === ALERT), "nobody is startled");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while the last one is away: it closes up, they hurry on in a row and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DAY, condition: "windy" }, after: 9000 }), behind = act.actors.duckling3.map((s, i) => Math.abs(s.x - act.actors.duckling4[i].x));
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(Math.max(...behind) > 50, "it was away");
    assert.ok(Math.abs(behind.at(-1) - 24) < 4, `in the row again: ${behind.at(-1)} px`);
  }, { mode: "window", cfg, timeout: 90000 });
});
