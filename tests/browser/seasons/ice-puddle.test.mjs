// The frozen puddle on the mock dashboard: the sparrow slides sitting, the
// child standing and on past the ice; the penguin; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const COLD = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: -5 };
const cfg = { ...only("ice-puddle"), preview: COLD };
const S = { SPLAY: 2, SIT: 3, HUFF: 4, GLIDE: 8 }, K = { SLIDE: 7, OH: 8 };

describe("ice-puddle", () => {
  h.test("the sparrow sits and slides, the child slides standing and cannot stop, the sparrow has a go", async (p) => {
    const act = await watchAct(p), s = act.actors.sparrow, k = act.actors.child;
    const splay = s.find((e) => e.f === S.SPLAY), sit = s.filter((e) => e.f === S.SIT), huff = s.find((e) => e.f === S.HUFF), glide = s.filter((e) => e.f === S.GLIDE);
    assert.ok(splay && sit.length && huff && glide.length, "feet out, sitting, offended, gliding");
    assert.ok(splay.t < sit[0].t && sit[0].t < huff.t && huff.t < k[0].t + 20000, "in that order");
    const slid = sit[sit.length - 1].x - sit[0].x;
    assert.ok(Math.abs(slid) > 100, `it slides sitting: ${slid} px`);
    const stand = k.find((e) => e.f === K.SLIDE), oh = k.find((e) => e.f === K.OH), end = k[k.length - 1];
    assert.ok(stand && oh && stand.t < oh.t && oh.t > huff.t, "standing, then surprised");
    assert.ok(end.f === K.OH && (end.x > act.r - 12 || end.x < act.l + 12), "on and out at the far end");
    assert.ok(glide[0].t > oh.t, "the sparrow goes after the child");
    assert.ok((glide[glide.length - 1].x - glide[0].x) * slid < 0, "back over the ice");
    const rest = s.filter((e) => e.t > glide[glide.length - 1].t && e.f === 0);
    assert.ok(rest.length && Math.abs(rest[0].x - glide[glide.length - 1].x) < 12, "and it stops there and stands");
    assert.ok(!act.actors.penguin, "no penguin");
    assert.ok([...s, ...k].every((e) => e.b <= act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a penguin slides through from end to end", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.penguin, k = act.actors.child;
    assert.ok(g, "a penguin");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 20, "from end to end");
    assert.ok(g.some((e) => e.f === 2), "it nods");
    const seen = g.filter((e) => e.x > act.l && e.x < act.r); // it stays in the page, out of sight, to the end of the act
    assert.ok(seen[seen.length - 1].t < k.find((e) => e.f === K.SLIDE).t, "before the child has its go");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...COLD, temperature: 18 } });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});
