// The fox on the mock dashboard: it steps over a sleeping mouse, brushes it,
// tucks it in and goes; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const NIGHT = { date: "2026-07-01", condition: "clear-night", phase: "night", temperature: 18 };
const cfg = { ...only("night-fox"), preview: NIGHT };
const F = { UPF: 5, UPF2: 6, UPH: 7, UPH2: 8, FROZEN: 9, BRUSH: 10, BOW: 11, BACK: 12, DOWN: 13, SNEEZE: 14 };
const M = { ASLEEP: 0, ROLL: 1, BARE: 2, HALF: 3, BLESS: 4 };
const changes = (list) => list.map((s) => s.f || 0).filter((v, i, l) => v !== l[i - 1]);

describe("night-fox", () => {
  h.test("over the mouse paw by paw, the tail, the freeze, the leaf, and away past it", async (p) => {
    const act = await watchAct(p), fox = act.actors.fox, mouse = act.actors.mouse;
    assert.deepEqual(changes(fox).filter((f) => f >= F.UPF), [F.UPF, F.DOWN, F.UPF2, F.DOWN, F.UPH, F.DOWN, F.UPH2, F.DOWN, F.BRUSH, F.FROZEN, F.BOW]);
    assert.deepEqual(changes(mouse), [M.ASLEEP, M.ROLL, M.BARE, M.HALF, M.ASLEEP]);
    const at = mouse[0].x, way = Math.sign(fox[fox.length - 1].x - fox[0].x);
    assert.ok(mouse.every((s) => Math.abs(s.x - at) < 2), "the mouse stays where it sleeps");
    const before = fox.find((s) => s.f === F.UPF), brush = fox.find((s) => s.f === F.BRUSH);
    assert.ok((before.x - at) * way < -20, "it stops short of the mouse");
    assert.ok((brush.x - at) * way > 20, "over it when the tail brushes it");
    assert.ok(fox.every((s) => Math.abs(s.b - act.y) < 4), "it steps, it does not hop");
    assert.ok(Math.abs(fox[fox.length - 1].x - fox[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(!fox.some((s) => s.f === F.SNEEZE), "no sneeze");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it has to sneeze, and the sleeping mouse blesses it", async (p) => {
    const act = await watchAct(p, { rare: true }), fox = act.actors.fox, mouse = act.actors.mouse;
    const back = fox.find((s) => s.f === F.BACK), sneeze = fox.filter((s) => s.f === F.SNEEZE), bless = mouse.find((s) => s.f === M.BLESS);
    assert.ok(back && sneeze.length && bless, "head back, a sneeze, a paw raised");
    assert.ok(back.t < sneeze[0].t, "the head goes back first");
    assert.ok(Math.min(...sneeze.map((s) => s.b)) < act.y - 10, "it jumps");
    assert.ok(bless.t > sneeze[sneeze.length - 1].t, "the blessing comes after");
    assert.equal(mouse[mouse.length - 1].f || 0, M.ASLEEP);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...NIGHT, condition: "rainy" } });
    assert.ok(act.left < 4000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
