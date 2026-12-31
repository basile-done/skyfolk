// Ants moving house on the mock dashboard: the line crosses in order with the
// sleeper on the sofa; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 24 };
const cfg = { ...only("ants-moving"), preview: FINE };
const LINE = ["crumb1", "crumb2", "biscuit", "lamp", "sofa"];
const inside = (act, s) => s.x > act.l && s.x < act.r;

describe("ants-moving", () => {
  h.test("one line, evenly spaced, the sleeper on the sofa, in and out in the same order", async (p) => {
    const act = await watchAct(p), a = act.actors;
    const d = Math.sign(a.sofa.at(-1).x - a.sofa[0].x);
    for (const f of [(n) => a[n].find((s) => inside(act, s)).t, (n) => a[n].filter((s) => inside(act, s)).at(-1).t]) {
      const t = LINE.map(f);
      assert.deepEqual(t, [...t].sort((x, y) => x - y), "crumbs, biscuit, lamp, sofa");
    }
    const gap = (i, k) => d * (a[LINE[k]][i].x - a[LINE[k + 1]][i].x);
    const mid = Math.floor(a.sofa.length / 2);
    for (let k = 0; k < 4; k++) assert.ok(Math.abs(gap(mid, k) - gap(4, k)) < 4, `the gap after ${LINE[k]} holds`);
    assert.ok(new Set(a.crumb1.map((s) => s.f)).size >= 3, "legs walk");
    for (const s of a.sleeper.filter((s) => inside(act, s))) assert.ok(s.f === 0, "it stays on the sofa");
    assert.ok(Math.abs(a.sleeper[mid].x - a.sofa[mid].x) < 32 && a.sleeper[mid].b < act.y - 10, "it rides up there");
    assert.ok(Object.values(a).flat().every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the sleeper slides off, and they come back for it", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors;
    const alone = a.sleeper.findIndex((s, i) => s.f === 1 && LINE.every((n) => !inside(act, a[n][i])));
    assert.ok(alone > 0, "it lies there and the line is out");
    assert.ok(a.sleeper[alone].b > act.y - 4, "on the card");
    const late = a.late.filter((s) => inside(act, s));
    assert.ok(late.length && late[0].t < a.sleeper[alone].t && late.some((s) => s.b < act.y - 10), "a late ant finds it and hops over");
    const again = a.sleeper.findIndex((s, i) => i > alone && s.f === 0 && s.b < act.y - 10 && inside(act, a.sofa[i]));
    assert.ok(again > 0, "loaded up again");
    const d = Math.sign(a.sofa[10].x - a.sofa[0].x);
    for (const n of [...LINE, "sleeper"]) assert.ok(d > 0 ? a[n].at(-1).x > act.r - 8 : a[n].at(-1).x < act.l + 8, `${n} leaves at the far end`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the line speeds up and is gone", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 4500, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
