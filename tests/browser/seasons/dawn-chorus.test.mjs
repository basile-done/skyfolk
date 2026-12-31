// The dawn chorus on the mock dashboard: the late wren and its singers, the
// cat's pillow, the rare ending, the weather turning. Scrolling, dialogs and
// teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DAWN = { date: "2026-07-01", condition: "sunny", phase: "dawn", temperature: 18 };
const cfg = { ...only("dawn-chorus"), preview: DAWN };
const B = { SING: 1, BOW: 2, UP: 3 }, C = { SLEEP: 0, TWITCH: 1, EYE: 2, UNDER: 4, LIFT: 5, SIT: 6, SING: 7, WALK: 8 };
const BIRDS = ["bird0", "bird1", "bird2"];
const first = (list, f) => (list.find((s) => s.f === f) || { t: Infinity }).t;

describe("dawn-chorus", () => {
  h.test("birds line up, the wren is late, the cat hides under its pillow, all leave", async (p) => {
    const act = await watchAct(p), { wren, cat, pillow } = act.actors, birds = BIRDS.map((n) => act.actors[n]);
    const came = (l) => l.find((s) => s.x > act.l && s.x < act.r).t;
    assert.ok(birds.every((b) => came(b) < came(wren)), "the conductor comes last");
    const sang = birds.map((b) => first(b, B.SING));
    assert.ok(sang[2] < sang[1] && sang[1] < sang[0], `one, two, three: ${sang}`);
    const singing = birds[2].find((s) => s.f === B.SING), dir = Math.sign(cat[0].x - wren[wren.length - 1].x) || 1;
    const x = (l) => (l.find((s) => s.t >= singing.t).x - (act.l + act.r) / 2);
    const row = [x(wren), x(birds[2]), x(birds[1]), x(birds[0]), x(cat)];
    const d = Math.sign(row[4] - row[0]) || dir;
    assert.ok(row.every((v, i) => !i || (v - row[i - 1]) * d > 0), `wren, three birds, cat: ${row}`);
    assert.ok(first(cat, C.TWITCH) > sang[0] && first(cat, C.EYE) > first(cat, C.TWITCH) && first(cat, C.UNDER) > first(cat, C.EYE), "twitch, one eye, pillow on top");
    const under = cat.find((s) => s.f === C.UNDER), on = pillow.filter((s) => s.t >= under.t + 300).shift();
    assert.ok(on.b < act.y - 4, "the pillow is on its head");
    assert.ok(birds.every((b) => b.some((s) => s.f === B.BOW)), "all bow");
    assert.ok(first(cat, C.LIFT) > first(birds[0], B.BOW), "then it listens");
    assert.ok(!cat.some((s) => s.f === C.SIT), "it stays lying");
    assert.ok(birds.every((b) => b.some((s) => s.f === B.UP)), "the birds fly off");
    const gone = cat[cat.length - 1], load = pillow[pillow.length - 1];
    assert.ok(cat.some((s) => s.f >= C.WALK) && Math.abs(gone.x - load.x) < 24 && load.b < gone.b - 6, "the cat walks off with the pillow on its back");
    assert.ok(act.marks >= 8, `notes: ${act.marks}`);
    for (const list of Object.values(act.actors)) assert.ok(list.every((s) => s.b <= act.y + 3 && s.b > act.y - 62), "on the card or a little above it");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the cat sings too and gets a place in the row", async (p) => {
    const act = await watchAct(p, { rare: true }), { cat } = act.actors, bird = act.actors.bird0;
    assert.ok(first(cat, C.SIT) < first(cat, C.SING), "it sits up and sings");
    const sat = cat.find((s) => s.f === C.SIT), joined = cat.filter((s) => s.f === C.SING).pop();
    assert.ok(Math.abs(joined.x - sat.x) > 20, "it moves into the row");
    assert.ok(Math.abs(joined.x - bird.find((s) => s.t >= joined.t).x) < 44, "next to the last bird");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns as they arrive: all are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DAWN, condition: "rainy" } });
    assert.ok(act.left < 4500, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle of the song: the birds fly, the cat takes its pillow", async (p) => {
    const act = await watchAct(p, { stop: { ...DAWN, condition: "rainy" }, after: 11000 });
    assert.ok(act.left < 4500, `${act.left} ms`);
    assert.ok(act.actors.cat.some((s) => s.f >= C.WALK), "the cat walks off");
  }, { mode: "window", cfg, timeout: 90000 });
});
