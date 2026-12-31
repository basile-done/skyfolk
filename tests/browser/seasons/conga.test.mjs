// The caterpillar conga on the mock dashboard: the leader climbs back to the
// end of its own line, then the next one does; the butterfly; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 18 };
const cfg = { ...only("conga"), preview: FINE };
const NAMES = [1, 2, 3, 4, 5, 6].map((i) => `caterpillar-${i}`);

describe("conga", () => {
  h.test("six walk in; the first climbs back over the others, then the second; all leave the way they came", async (p) => {
    const act = await watchAct(p), all = NAMES.map((n) => act.actors[n]);
    assert.ok(all.every(Boolean), "six of them");
    const onTop = all.map((s) => s.filter((q) => q.b < act.y - 8));
    assert.ok(onTop[0].length && onTop[1].length, "the first two climb over");
    assert.ok(onTop.slice(2).every((s) => !s.length), "and no other");
    assert.ok(onTop[0][onTop[0].length - 1].t < onTop[1][0].t, "one after the other");
    assert.ok(Math.abs(onTop[0][0].x - onTop[0][onTop[0].length - 1].x) > 150, "right back to the tail");
    for (const s of all) {
      const first = s[0].x, last = s[s.length - 1].x;
      assert.ok(first < act.l || first > act.r, "walks in");
      assert.ok(Math.abs(last - first) < act.r - act.l && (last < act.l + 20 || last > act.r - 20), "out the way it came");
      assert.ok(s.every((q) => q.b <= act.y + 3 && q.b > act.y - 45), "on the edge or on the backs");
    }
    assert.ok(all.every((s) => s.some((q) => q.f === 10)), "all hop on the beat");
    assert.ok(!act.actors.butterfly, "no butterfly");
    assert.ok(act.ms < 32000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the one in front turns into a butterfly and flies on over the end", async (p) => {
    const act = await watchAct(p, { rare: true }), fly = act.actors.butterfly, grub = act.actors["caterpillar-3"], d = Math.sign(grub.at(-1).x - grub[0].x);
    assert.ok(fly && grub.some((q) => q.f === 9), "it curls up first");
    assert.ok(Math.abs(fly[0].x - grub.at(-1).x) < 6, "out of the same place");
    assert.ok(d > 0 ? fly.at(-1).x > act.r - 8 : fly.at(-1).x < act.l + 8, "on over the end");
    assert.ok(Math.min(...fly.map((q) => q.b)) > act.y - 60, "not too high");
    for (const n of NAMES.filter((n) => n !== "caterpillar-3")) { const x = act.actors[n].at(-1).x; assert.ok(d > 0 ? x < act.l + 20 : x > act.r - 20, `${n} has gone back`); }
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle: they curl up and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 5000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
    assert.ok(NAMES.every((n) => act.actors[n].some((q) => q.f === 9)), "each one curls up");
  }, { mode: "window", cfg, timeout: 90000 });
});
