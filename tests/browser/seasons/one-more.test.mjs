// Room for one more on the mock dashboard: the guests come under the leaf one
// by one until the frog sits in the rain; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const WET = { date: "2026-07-01", condition: "rainy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("one-more"), preview: WET };
const F = { UP: 2, SPLAT: 4 };
// an actor's samples once it has stopped coming: the one at t, and whether it is under the leaf's outline
const at = (list, t) => list.filter((s) => s.t <= t).pop();

describe("one-more", () => {
  h.test("frog, snail, ladybird, toad: the frog ends up outside the leaf, is dripped on, and gets its place back when the guests go", async (p) => {
    const act = await watchAct(p), { leaf, frog, snail, beetle, toad } = act.actors;
    assert.ok(!act.actors.sprig || act.actors.sprig.every((s) => s.x < act.l || s.x > act.r), "no second leaf");
    const came = (g) => g.find((s) => s.x > act.l + 20 && s.x < act.r - 20).t;
    assert.ok(came(frog) < came(snail) && came(snail) < came(beetle) && came(beetle) < came(toad), "one after the other");
    const up = frog.find((s) => s.f === F.UP), splat = frog.find((s) => s.f === F.SPLAT);
    assert.ok(up && splat && up.t < splat.t, "it looks up at the leaf, and then the drop lands");
    const t = splat.t, mid = at(leaf, t).x, d = Math.sign(at(frog, t).x - mid), off = (g) => (at(g, t).x - mid) * d;
    for (const [n, g, half] of [["snail", snail, 15], ["beetle", beetle, 12], ["toad", toad, 20]]) assert.ok(Math.abs(off(g)) + half <= 52, `${n} under the leaf, clear of the drops off its rim: ${off(g)}`);
    assert.ok(off(frog) >= 74, `the frog outside: ${off(frog)}`);
    assert.ok(off(beetle) < off(toad) && off(toad) < off(snail), "the toad in the middle of them");
    for (const g of [snail, beetle, toad]) assert.ok((g[g.length - 1].x - mid) * d < -80, "the guests go back the way they came");
    const end = frog[frog.length - 1];
    assert.ok(Math.abs(end.x - mid) < 24, "the frog under the leaf again");
    assert.ok([frog, snail, beetle, toad].every((g) => g.every((s) => s.b <= act.y + 3 || s.t < 1500 || s.t > end.t - 1000)), "feet never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the snail holds a leaf of its own over the frog, and takes it along", async (p) => {
    const act = await watchAct(p, { rare: true }), { sprig, frog, snail } = act.actors;
    const shown = sprig.filter((s) => s.x > act.l && s.x < act.r);
    assert.ok(shown.length, "a second leaf");
    const t = shown[20].t;
    assert.ok(Math.abs(at(sprig, t).x - at(frog, t).x) < 12, "over the frog");
    const last = sprig[sprig.length - 1], gap = at(sprig, t).x - at(snail, t).x, end = snail[snail.length - 1];
    assert.ok(Math.abs(last.x - end.x - gap) < 8, "still in the snail's hold at the end");
    assert.ok((frog[frog.length - 1].x - end.x) * (at(frog, t).x - at(snail, t).x) >= 0 && Math.abs(frog[frog.length - 1].x - act.actors.leaf[0].x) > 80, "off together");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle: they walk off and the leaf sinks, soon", async (p) => {
    const act = await watchAct(p, { stop: { ...WET, condition: "sunny" }, after: 9000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    const { frog, snail } = act.actors, d = Math.sign(frog[frog.length - 1].x - act.actors.leaf[0].x);
    for (const g of [frog, snail]) assert.ok((g[g.length - 1].x - act.actors.leaf[0].x) * d > 80, "gone the same way");
  }, { mode: "window", cfg, timeout: 90000 });
});
