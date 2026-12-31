// The crow on the mock dashboard: it rides a jar lid, carries it back and
// rides again; the rare ending; the snow stopping. Scrolling, dialogs and
// teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const SNOW = { date: "2026-02-10", condition: "snowy", phase: "morning", temperature: -5 };
const cfg = { ...only("crow-lid"), preview: SNOW };
const F = { FAST: 8, LOOK: 10 };

// The crow and the lid at the same moments.
const pairs = (act) => act.actors.crow.map((c) => [c, act.actors.lid.find((l) => l.t === c.t)]).filter(([c, l]) => l && c.x > act.l && c.x < act.r);
// Runs of samples flat out, one for each ride.
const rides = (crow) => crow.filter((s, i) => s.f === F.FAST && (!i || crow[i - 1].f !== F.FAST)).length;

describe("crow-lid", () => {
  h.test("three rides, the lid always at its feet or its beak, and out with it", async (p) => {
    const act = await watchAct(p), crow = act.actors.crow;
    assert.equal(rides(crow), 3);
    const all = pairs(act), far = all.filter(([c, l]) => Math.hypot(c.x - l.x, c.b - l.b) > 40);
    assert.equal(far.length, 0, JSON.stringify(far.slice(0, 3)));
    const fast = all.filter(([c]) => c.f === F.FAST);
    assert.ok(fast.every(([c, l]) => Math.abs(c.x - l.x) < 8 && c.b < l.b), "on the lid while it slides");
    assert.ok(crow.every((s) => s.b <= act.y + 3), "never below the edge");
    const last = crow[crow.length - 1];
    assert.ok(last.x > act.r - 5 || last.x < act.l + 5, "gone past the end");
    assert.ok(act.ms < 30000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the lid goes alone: the crow looks, then runs behind", async (p) => {
    const act = await watchAct(p, { rare: true }), crow = act.actors.crow;
    assert.equal(rides(crow), 2);
    const look = crow.findIndex((s) => s.f === F.LOOK);
    assert.ok(look > 0, "it looks after it");
    const [c, l] = pairs(act).find(([c]) => c.t === crow[look + 8].t);
    assert.ok(Math.abs(c.x - l.x) > 40, "the lid is away");
    const lidAt = (t) => act.actors.lid.filter((l) => l.t <= t).at(-1).x, at = crow[look].t;
    assert.ok(Math.abs(lidAt(at) - lidAt(at - 1100)) > 20, "the lid sets off before the crow notices");
    const last = crow[crow.length - 1];
    assert.ok(Math.abs(last.x - crow[look].x) > 20, "then it runs behind");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the snow stops: it flies off with the lid", async (p) => {
    const act = await watchAct(p, { stop: { ...SNOW, condition: "sunny" } }), crow = act.actors.crow;
    assert.ok(act.left < 7000, `${act.left} ms`);
    assert.ok(Math.min(...crow.map((s) => s.b)) < act.y - 30, "up in the air");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the snow stops while the lid is off alone: the crow flies after it, without it", async (p) => {
    const watched = watchAct(p, { rare: true });
    await p.waitForFunction(() => {
      const [c, l] = ["crow", "lid"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)?.getBoundingClientRect());
      return c && l && Math.abs(c.left + c.right - l.left - l.right) > 120;
    }, null, { timeout: 80000, polling: 30 });
    await p.evaluate((o) => wb.setPreview(o), { ...SNOW, condition: "sunny" });
    const act = await watched, { crow, lid } = act.actors;
    const gone = crow.findIndex((c, i) => lid[i] && Math.abs(c.x - lid[i].x) > 60);
    assert.ok(gone > 0 && crow.slice(gone).every((c, i) => !lid[gone + i] || Math.abs(c.x - lid[gone + i].x) > 40), "the lid never comes back to it");
    assert.ok(Math.min(...crow.slice(gone).map((s) => s.b)) < act.y - 30, "up in the air");
  }, { mode: "window", cfg, timeout: 90000 });
});
