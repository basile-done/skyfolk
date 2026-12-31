// The pigeon bench on the mock dashboard: the pigeons take over the bench and
// the neighbour ends up feeding from them; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DRY = { date: "2026-07-01", condition: "cloudy", phase: "afternoon", temperature: 18 };
const cfg = { ...only("bench-pigeons"), preview: DRY };
const F = { SIT: 16, STOOP: 21, BALD: 8, PSIT: 5, PBAG: 7, CAP: 13, STICK: 14 };
const birds = (act) => [1, 2, 3].map((i) => act.actors["pigeon" + i]);

describe("bench-pigeons", () => {
  h.test("he sits, the pigeons move him to the end, one takes the bag, he eats their crumb and leaves", async (p) => {
    const act = await watchAct(p), n = act.actors.neighbour;
    const sat = n.filter((s) => s.f === F.SIT), stoop = n.find((s) => s.f === F.STOOP);
    assert.ok(sat.length && stoop, "he sits, and later stoops for the crumb");
    assert.ok(Math.abs(sat[sat.length - 1].x - sat[0].x) > 45, "he has moved over to the end");
    for (const b of birds(act)) assert.ok(b.some((s) => (s.f === F.PSIT || s.f === F.PBAG) && s.b < act.y - 6), "every pigeon gets onto the bench");
    const bag = act.actors.pigeon3.find((s) => s.f === F.PBAG);
    assert.ok(bag && bag.t < stoop.t, "the third pigeon has the bag before he eats");
    const off = act.actors.pigeon3.find((s) => s.f === F.PBAG && s.t > bag.t);
    assert.ok(Math.abs(stoop.x - sat[sat.length - 1].x) > 15 && off, "he stands beside the bench");
    const all = Object.values(act.actors).flat();
    assert.ok(all.every((s) => s.b - 28 >= act.y - 85), "nothing high up");
    assert.ok(!act.actors.pigeon2.some((s) => s.f === F.CAP), "he keeps his cap");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a pigeon keeps the cap, with a stick of its own", async (p) => {
    const act = await watchAct(p, { rare: true }), two = act.actors.pigeon2;
    const stick = two.find((s) => s.f === F.STICK);
    assert.ok(two.some((s) => s.f === F.CAP) && stick, "cap, then stick");
    assert.ok(act.actors.neighbour.some((s) => s.f >= F.BALD && s.f < F.BALD + 4 && s.t > stick.t), "he walks off bareheaded");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle: all of them are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DRY, condition: "rainy" }, after: 11000 });
    assert.ok(act.left < 7000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
