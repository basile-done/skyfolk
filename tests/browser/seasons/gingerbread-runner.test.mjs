// The gingerbread man on the mock dashboard: he runs, turns round to look,
// sinks and runs on; the pancake; the weather turning. Scrolling, dialogs
// and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: -5 };
const cfg = { ...only("gingerbread-runner"), preview: FINE };
const F = { LOOK: 13, SLUMP: 16, HOPE: 8 };

describe("gingerbread-runner", () => {
  h.test("he runs in, looks back for who is not there, sinks, and runs on out at the far end", async (p) => {
    const act = await watchAct(p), g = act.actors.gingerbread;
    const look = g.findIndex((s) => s.f === F.LOOK), sunk = g.findIndex((s) => s.f === F.SLUMP), hope = g.findIndex((s) => s.f >= F.HOPE && s.f < F.HOPE + 4 && s.b > 0);
    assert.ok(look > 0 && sunk > look && hope > sunk, `looks ${look}, sinks ${sunk}, hopes ${hope}`);
    assert.ok(!act.actors.pancake, "no pancake");
    const first = g[0].x, last = g[g.length - 1].x, way = Math.sign(last - first);
    assert.ok(Math.abs(last - first) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok((g[sunk].x - first) * way > (act.r - act.l) / 2, "he stops past the middle");
    assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a pancake rolls past him, and he runs after it", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.gingerbread, c = act.actors.pancake;
    const way = Math.sign(g[g.length - 1].x - g[0].x), sunk = g.find((s) => s.f === F.SLUMP);
    const passed = c.find((s) => (s.x - sunk.x) * way > 0);
    assert.ok(passed && passed.t > sunk.t, "it passes him after he has sunk");
    assert.ok((c[c.length - 1].x - g[0].x) * way > act.r - act.l - 30, "and is gone at the far end");
    const last = g[g.length - 1];
    assert.ok((last.x - sunk.x) * way > 0, "he follows");
    assert.ok(!g.some((s) => s.f >= F.HOPE && s.f < F.HOPE + 4), "no looking back");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: he runs on and is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } }), g = act.actors.gingerbread;
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 30, "out at the far end");
  }, { mode: "window", cfg, timeout: 90000 });
});
