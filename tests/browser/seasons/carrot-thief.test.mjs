// The carrot thief on the mock dashboard: it looks back, hides behind the
// carrot and hurries off; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const SNOW = { date: "2026-02-01", condition: "snowy", phase: "afternoon", temperature: -5 };
const cfg = { ...only("carrot-thief"), preview: SNOW };
const F = { LOOK: 5, HIDE: 6, SEEN: 7, PEEK: 8, SLINK: 9 };

describe("carrot-thief", () => {
  h.test("it looks back, goes on, hides behind the carrot, hurries and leaves at the far end", async (p) => {
    const act = await watchAct(p), m = act.actors.mouse;
    const look = m.filter((s) => s.f === F.LOOK), hide = m.filter((s) => s.f === F.HIDE);
    assert.ok(look.length && hide.length, "both stops");
    assert.ok(look[look.length - 1].t < hide[0].t, "over the shoulder first, then hiding");
    const order = m.map((s) => s.f).filter((v, i, l) => v >= F.HIDE && v !== l[i - 1]);
    assert.deepEqual(order, [F.SEEN, F.HIDE, F.PEEK, F.HIDE], "seen, it ducks behind the carrot, peeks out and ducks again");
    for (const stop of [look, hide]) assert.ok(Math.abs(stop[stop.length - 1].x - stop[0].x) < 2, "it stops dead");
    assert.ok(Math.abs(hide[0].x - look[0].x) > 15, "a few steps between");
    assert.ok(!m.some((s) => s.f >= F.SLINK), "it keeps the carrot");
    const first = m[0].x, last = m[m.length - 1].x;
    assert.ok(Math.abs(last - first) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(act.ms > 9000 && act.ms < 26000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a stick arm takes the carrot, and the mouse slinks back", async (p) => {
    const act = await watchAct(p, { rare: true }), m = act.actors.mouse, arm = act.actors.snowarm, loose = act.actors.carrot;
    assert.ok(arm && loose, "the arm comes");
    assert.ok(m.some((s) => s.f >= F.SLINK), "empty-pawed");
    const wag = arm.filter((s) => s.f >= 2);
    assert.ok(new Set(wag.map((s) => s.f)).size === 2 && Math.abs(wag[wag.length - 1].x - wag[0].x) < 2, "a twig finger wags, the arm still");
    const first = m[0].x, last = m[m.length - 1].x, far = first < (act.l + act.r) / 2 ? 1 : -1;
    assert.ok(Math.abs(last - first) < 30, "off the way it came");
    const gone = loose[loose.length - 1].x;
    assert.ok(far > 0 ? gone > act.r : gone < act.l, "the carrot goes off at the far end");
    assert.ok(loose.every((s) => s.f === 0), "and is seen going");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it runs off with the carrot", async (p) => {
    const act = await watchAct(p, { stop: { ...SNOW, condition: "rainy" } }), m = act.actors.mouse;
    assert.ok(act.left < 7000, `${act.left} ms`);
    assert.ok(!m.some((s) => s.f >= F.SLINK), "carrot and all");
    const last = m[m.length - 1].x;
    assert.ok(last > act.r - 20 || last < act.l + 20, "off an end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns during the tug: it runs back with the carrot, away from the stick arm", async (p) => {
    const [act] = await Promise.all([watchAct(p, { rare: true }), p.evaluate(async (o) => {
      while (!document.querySelector('[data-sf-actor="snowarm"]')) await T.sleep(20);
      await T.sleep(3900);
      wb.setPreview(o);
    }, { ...SNOW, condition: "rainy" })]);
    const m = act.actors.mouse, arm = act.actors.snowarm, first = m[0].x, far = first < (act.l + act.r) / 2 ? 1 : -1;
    assert.ok(!m.some((s) => s.f >= F.SLINK), "carrot and all");
    assert.ok(Math.abs(m[m.length - 1].x - first) < 30, "off the way it came");
    assert.ok((arm[arm.length - 1].x - (far > 0 ? act.r : act.l)) * far > 20, "the arm draws back");
  }, { mode: "window", cfg, timeout: 90000 });
});
