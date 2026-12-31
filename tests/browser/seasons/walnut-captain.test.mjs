// The walnut captain on the mock dashboard: it sails in, goes overboard,
// stands up ankle-deep and walks off with its shell; the snail of the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("walnut-captain"), preview: WET };
const F = { LOOK: 1, LIFT: 4, DOWN: 5, FRONT: 6, JUMP: 7, CARRY: 8, CARRY2: 9, HELP: 10 };
const way = (act) => Math.sign(act.actors.walnut.at(-1).x - act.actors.walnut[0].x);

describe("walnut-captain", () => {
  h.test("it sails in, goes overboard and splashes, stands up ankle-deep, looks at you and carries the shell out", async (p) => {
    const act = await watchAct(p), g = act.actors.beetle, boat = act.actors.walnut, water = act.actors.water, d = way(act);
    const order = [F.LOOK, F.JUMP, F.HELP, F.DOWN, F.LIFT, F.FRONT].map((f) => g.findIndex((s) => s.f === f));
    assert.ok(order.every((n, i) => n >= 0 && (!i || n > order[i - 1])), `in this order: ${order}`);
    const help = order[2], i = order[3];
    assert.ok(g[help].b - act.y > 4, "deep in it while it splashes");
    assert.ok((g[i].x - boat[i].x) * d > 25, "beside the boat");
    assert.ok(Math.abs(g[i].b - act.y) <= 3, "then on the edge");
    assert.ok(Math.abs(g[i].x - water[i].x) < 60, "in the water");
    assert.ok((g.at(-1).x - (act.l + act.r) / 2) * d > 100, "out at the other end");
    assert.ok(Math.abs(g.at(-1).x - boat.at(-1).x) < 6 && g.at(-1).b - boat.at(-1).b > 12, "the shell over its head");
    assert.ok(Math.abs(water.at(-1).x - water[i].x) < 3, "and the sea stays behind");
    assert.ok(!act.actors.snail, "no snail");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a snail strolls past while it splashes", async (p) => {
    const act = await watchAct(p, { rare: true }), { snail, beetle } = act.actors, d = way(act);
    const near = snail.find((s) => { const b = beetle.find((q) => q.t >= s.t); return b && [F.HELP, F.CARRY].includes(b.f) && Math.abs(s.x - b.x) < 12; });
    assert.ok(near, "past the splashing beetle");
    assert.ok((snail[0].x - near.x) * d < 0 && (snail.at(-1).x - near.x) * d > 60, "from behind and on");
    assert.ok(snail.every((s) => Math.abs(s.b - act.y) <= 3), "through the water, on the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the beetle carries its shell off over its head", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" } }), g = act.actors.beetle, boat = act.actors.walnut;
    const i = g.findLastIndex((s) => s.f === F.CARRY || s.f === F.CARRY2);
    assert.ok(i >= 0, "it carries");
    assert.ok(Math.abs(g[i].x - boat[i].x) < 6, "the shell over it");
    assert.ok(g[i].b - boat[i].b > 12, "over its head");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
