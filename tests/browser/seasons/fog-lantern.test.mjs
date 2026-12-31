// The lost lamp on the mock dashboard: a walker and a sheep bump, apologise
// and leave together; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FOG = { date: "2026-07-01", condition: "fog", phase: "afternoon", temperature: 18 };
const cfg = { ...only("fog-lantern"), preview: FOG };
const M = { HAT: 3, BOW1: 4, BOW2: 5, OFFER: 6, FOLLOW: 7 };

describe("fog-lantern", () => {
  h.test("they come from both ends, bump, bow lower and lower, and the sheep leads the way out with the lantern", async (p) => {
    const act = await watchAct(p), { walker, sheep, lantern } = act.actors;
    assert.ok(act.marks >= 2, "two exclamation marks");
    const first = (list, f) => list.find((s) => s.f === f);
    const hat = first(walker, M.HAT), low = first(walker, M.BOW1), lower = first(walker, M.BOW2), offer = first(walker, M.OFFER), follow = first(walker, M.FOLLOW);
    assert.ok(hat && low && lower && offer && follow, "hat, bow, lower bow, offer, follow");
    assert.ok(hat.t < low.t && low.t < lower.t && lower.t < offer.t && offer.t < follow.t, "in that order");
    const saw = sheep.findIndex((s) => s.f !== 2 && s.f !== 3);
    assert.ok(saw > 0 && Math.abs(sheep[saw].x - walker[saw].x) < 30, "the sheep looks away until they touch");
    assert.ok(Math.abs(lower.x - sheep[walker.indexOf(lower)].x) > 50, "room between them for the lowest bow");
    let close = 0;
    const gap = walker.map((s, i) => [s.t, Math.abs(s.x - sheep[i].x)]).filter(([t]) => t > lower.t && t < offer.t);
    for (let i = 1; i < gap.length; i++) if (gap[i][1] < 40 && gap[i - 1][1] >= 40) close++;
    assert.equal(close, 2, "twice both set off at once and stop nose to nose");
    assert.ok((walker[0].x - sheep[0].x) * (walker[0].x < sheep[0].x ? -1 : 1) > act.r - act.l - 20, "from the two ends");
    const way = Math.sign(sheep[0].x - walker[0].x);
    const end = (list) => list[list.length - 1].x;
    for (const list of [walker, sheep, lantern]) assert.ok(way > 0 ? end(list) > act.r - 2 : end(list) < act.l + 2, "all out the walker's way");
    assert.ok((end(sheep) - end(walker)) * way > 0, "the sheep in front");
    assert.ok((end(lantern) - end(sheep)) * way > 0, "the lantern at its mouth");
    assert.ok([...walker, ...sheep].every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while another sheep comes through with a lantern of its own", async (p) => {
    const act = await watchAct(p, { rare: true }), { other, lantern2 } = act.actors;
    assert.ok(other && lantern2, "a second sheep and a second lantern");
    assert.ok(Math.abs(other[other.length - 1].x - other[0].x) > act.r - act.l - 20, "right across");
    assert.ok(other.every((s, i) => Math.abs(Math.abs(lantern2[i].x - s.x) - 17) < 5), "the lantern stays at its mouth");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while the other sheep passes: it fades where it is, lantern and all", async (p) => {
    const act = await watchAct(p, { rare: true, stop: { ...FOG, condition: "rainy" }, after: 14500 }), { other, lantern2 } = act.actors;
    assert.ok(other && act.left < 6000, `${act.left} ms`);
    assert.ok(Math.abs(other[other.length - 1].x - other[0].x) < act.r - act.l + 40, "it does not get right across");
    assert.ok(other.every((s, i) => Math.abs(Math.abs(lantern2[i].x - s.x) - 17) < 5), "the lantern stays at its mouth");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they part and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FOG, condition: "rainy" }, after: 3000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
