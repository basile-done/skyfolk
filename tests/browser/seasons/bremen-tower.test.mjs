// The tower of Bremen on the mock dashboard: two high and a sneeze, twice;
// the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "dusk", temperature: 18 };
const cfg = { ...only("bremen-tower"), preview: FINE };
const F = { donkey: { SNIFF: 5, CHOO: 6, TURN: 7, PROUD: 8 }, dog: { SNIFF: 6, CHOO: 7, LIE: 9 }, cat: { WIG: 5, LIE: 7 }, cock: { SIT: 5 } };

describe("bremen-tower", () => {
  h.test("they come in by size, get two high, the donkey sneezes, then the dog, and all walk on", async (p) => {
    const act = await watchAct(p), { donkey, dog, cat, cockerel } = act.actors;
    const d = Math.sign(donkey[donkey.length - 1].x - donkey[0].x);
    const mid = donkey.find((s) => s.f === F.donkey.CHOO).t;
    const now = (g) => g.find((s) => s.t >= mid - 1500).x * d;
    assert.ok(now(donkey) > now(cat) && now(cat) > now(cockerel), "one behind the other");
    const sneeze = dog.find((s) => s.f === F.dog.CHOO);
    assert.ok(sneeze && sneeze.t > mid, "the donkey first, then the dog");
    assert.ok(sneeze.b < act.y - 8, "the dog sneezes up on the donkey's back");
    assert.ok(donkey.some((s) => s.f === F.donkey.TURN && s.t > sneeze.t), "the donkey looks round at the dog");
    for (const [g, f, e] of [[donkey, F.donkey, d], [dog, F.dog, -d]]) { // the dog the other way, off the donkey
      const back = g.find((s) => s.f === f.SNIFF), out = g.find((s) => s.f === f.CHOO);
      assert.ok(out.t - back.t > 600 && (g.filter((s) => s.f === f.CHOO).pop().x - back.x) * e > 3, "the head back, a beat, then a jolt forward");
    }
    assert.ok(cat.some((s) => s.f === F.cat.WIG), "the cat wiggles");
    for (const [name, g] of [["cat", cat], ["cockerel", cockerel], ["donkey", donkey]]) assert.ok(g.every((s) => Math.abs(s.b - act.y) <= 3), `${name} never gets off the ground`);
    assert.ok([donkey, dog, cat, cockerel].every((g) => g.every((s) => s.up <= 36)), "never higher than two");
    for (const g of [donkey, cockerel]) assert.ok((g[g.length - 1].x - g[0].x) * d > act.r - act.l - 40, "in at one end, out at the other");
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("once in a while they give up: a tower lying down", async (p) => {
    const act = await watchAct(p, { rare: true }), { donkey, dog, cat, cockerel } = act.actors;
    const t = donkey.filter((s) => s.f === F.donkey.PROUD).pop().t - 500; // the last time: the chin goes up before a sneeze too
    const now = (g) => g.find((s) => s.t >= t);
    assert.equal(now(dog).f, F.dog.LIE);
    assert.equal(now(cat).f, F.cat.LIE);
    assert.equal(now(cockerel).f, F.cock.SIT);
    for (const g of [dog, cat, cockerel]) assert.ok(Math.abs(now(g).b - act.y) <= 3);
  }, { mode: "window", cfg, timeout: 120000 });

  h.test("the weather turns in the middle: they walk off, soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 7000 });
    assert.ok(act.left < 4000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 120000 });
});
