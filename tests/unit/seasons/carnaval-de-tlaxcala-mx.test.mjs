// Carnaval de Tlaxcala: Carnival Sunday to Shrove Tuesday, which scenes play when, the child's beat, the weather's
// choices, the stage on a card, the sprite rules (a pale carved mask that is no skull, an umbrella in a hand in every
// dance pose, no feathers and no whip, no shared umbrella) and a scene without a wide card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "carnaval-de-tlaxcala-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 15, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const FIRST = [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]];

describe("Carnaval de Tlaxcala on the calendar", () => {
  test("2027 to 2031: Carnival Sunday to Shrove Tuesday, no lead-up and no afterglow", () => {
    for (const [y, m, d] of FIRST) {
      const first = T.DAY.num(y, m, d);
      const at = (n) => { const b = T.resolveDate(first + n, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual([-1, 0, 1, 2, 3].map(at), [null, ["day", 0], ["day", 1], ["day", 2], null], `${y}`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days, S.region], [0, 0, ["Tlaxcala"]]);
  });
});

describe("the story", () => {
  test("the scenes of each day and part of the day (section 6)", () => {
    const table = [0, 1, 2].map((dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })).join(",")));
    assert.deepEqual(table, [
      ["hats-on-table", "dressing", "entry", "quadrille,lancers", "quadrille", "home-walk"],
      ["hats-on-table", "dressing", "to-square", "quadrille,lancers,rest", "lancers", "home-walk"],
      ["hats-on-table", "dressing", "little-one", "quadrille,lancers,rest", "last-bow", "hats-on-table"],
    ]);
  });
  test("the child crosses a beat late until little-one, on the beat from Shrove Tuesday on", () => {
    assert.deepEqual([0, 1, 2].map((dayIndex) => I.smallLate(ctx({ dayIndex }))), [true, true, false]);
  });
  test("the weather", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(Object.values(w({})).some(Boolean), false);
    assert.equal(w({ family: "rain", condition: "rainy" }).rain, true);
    assert.deepEqual([w({ family: "storm", condition: "lightning-rainy" }).storm, w({ family: "storm", condition: "lightning-rainy" }).wind], [true, false]);
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(w({ family: "snow", condition: "snowy" }).snow, true);
    assert.deepEqual([5, 6, 27, 28].map((temperature) => [w({ temperature }).cold, w({ temperature }).hot]), [[true, false], [false, false], [false, false], [false, true]]);
  });
  test("the stage: eight from 300 px with the child, six from 200, four from 160, none below", () => {
    assert.equal(I.stageOn(159), null);
    for (const [w, n] of [[160, 4], [199, 4], [200, 6], [299, 6], [300, 8], [370, 8], [600, 8]]) {
      const at = I.stageOn(w);
      assert.equal(at.n, n, `${w}`);
      assert.equal(at.child, n === 8);
      assert.deepEqual([at.A.length, at.B.length], [n / 2, n / 2]);
      const xs = [...at.A, ...at.B];
      assert.ok(xs.every((x, i) => (!i || x - xs[i - 1] >= 17) && x > 0 && x < w), `${w}: ${xs}`);
      assert.ok(at.B[0] - at.A[at.A.length - 1] >= (w < 200 ? 56 : 60), `${w}: the two lines four strides apart at the back`);
    }
    assert.deepEqual(I.stageOn(370).band.map((b) => b[0]), ["trumpet", "clarinet", "drum"]);
    assert.equal(I.stageOn(370).watch.length, 4);
  });
  test("two straight lines with equal gaps, every foot on the paving, clear of the band and the watchers", () => {
    for (const way of [false, true]) for (let w = 160; w <= 620; w += 5) {
      const at = I.stageOn(w, { way }), half = at.n / 2, tell = `${w} ${way}`;
      for (const [xs, ups, dir] of [[at.A, at.upA, 1], [at.B, at.upB, -1]]) for (let j = 1; j < half; j++) {
        assert.equal(xs[j] - xs[j - 1], at.s, tell);
        assert.equal(ups[j] - ups[j - 1], dir * I.RISE, tell);
      }
      assert.ok(at.s >= 17, `${tell}: ${at.s}`);
      assert.ok(Math.max(...at.upA, ...at.upB) <= I.DEEP && at.watch.every((p) => p.up <= I.DEEP), tell);
      assert.ok(at.A[0] - 12 >= at.left && at.B[half - 1] + 12 <= at.right, `${tell}: the troupe stands clear`);
      if (way) assert.ok(at.watch.every((p) => p.up === 1), `${tell}: the back of the card is the way in and out`);
    }
    assert.ok(I.PAVE * 2 - 5 >= I.DEEP, "the paving is as deep as the furthest feet");
  });
  test("in a storm the pairs stand in one row, and no two heads meet in the bow", () => {
    const half = Math.max(...I.catrinGrid("caneBow").g.flatMap((r) => r.map((c, x) => (c && c !== "." && c !== " " ? x - 18 : 0)))) + 2; // art px from the middle, the outline too
    for (let w = 160; w <= 620; w += 5) {
      const at = I.stageOn(w, { storm: true });
      assert.equal(at.pairs.length, at.n);
      at.pairs.forEach((x, i) => { if (i) assert.ok(x - at.pairs[i - 1] >= (i % 2 ? 4 * half : 24), `${w}: ${at.pairs}`); });
      assert.ok(at.pairs[0] >= at.left + 12 && at.pairs[at.n - 1] <= at.right - 12, `${w}`);
    }
  });
  test("the way home: umbrellas open in rain and snow, furled otherwise", () => {
    assert.deepEqual([{}, { rain: true }, { snow: true }, { storm: true }].map(I.homeGait), ["homeA", "homeOpenA", "homeOpenA", "homeA"]);
    for (const p of ["homeOpenA", "homeOpenB"]) assert.ok(I.catrinGrid(p).um.length > 25 && I.SPEC[p].arm === "carryMask");
  });
  test("in a storm every dance pose has its furled twin", () => {
    for (const [open, shut] of Object.entries(I.FURLED)) {
      assert.ok(I.catrinGrid(open).um.length > 0, open);
      assert.equal(I.catrinGrid(shut).um.length, 0, shut);
    }
  });
  test("one wind for all: umbrellas lean left into it and capes stream right, whichever way a dancer faces", () => {
    const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
    for (const d of [1, -1]) {
      const back = I.frameOf({ windy: true }, "stand", d) >= I.CT_POSES.length, screen = (x) => d * (x - 18);
      const { g, um } = I.catrinGrid("stand", { wind: 2, back }), still = I.catrinGrid("stand", {});
      // the side it leans to dips, on the screen always the left one
      const side = (n) => mean(um.filter((c) => n * screen(c[0]) > n * mean(um.map((q) => screen(q[0]))) + 4).map((c) => c[1]));
      assert.ok(side(-1) > side(1) + 1, `umbrella ${d}`);
      const cape = (m) => m.slice(22, 27).flatMap((r) => r.map((c, x) => (c === "C" || c === "h" ? screen(x) : null)).filter((x) => x != null));
      assert.ok(Math.max(...cape(g)) >= 6, `cape ${d}`);
      assert.ok(still.um.length > 0);
    }
    assert.equal(I.frameOf({ windy: false }, "stand", 1), I.PO.stand);
  });
});

describe("the sprites", () => {
  const frame = (name, o) => I.catrinGrid(name, o);
  const count = (g, chars) => g.flat().filter((c) => chars.includes(c)).length;
  test("the mask is pale pink wood with an edge, carved eyes, nose and mouth: no bone white, no teeth", () => {
    assert.match(I.CT_PAL.m, /^#e.b.a.$/i);
    const front = frame("front").g, side = frame("stand").g;
    for (const g of [front, side]) {
      assert.ok(count(g, "m") >= 10 && count(g, "M") >= 5);
      assert.equal(count(g, "E"), 2, "two eyes");
      assert.ok(count(g, "x") >= 1 && count(g, "n") >= 1);
    }
  });
  test("every dance pose has an open umbrella held in a hand; the child's hat is the taller one", () => {
    for (const p of ["walk0", "stand", "bob", "bow", "linkA", "front", "flare", "archA", "inside", "lift"]) {
      for (const o of [{}, { low: true }, { wind: 2 }, { wind: 2, back: true }, { small: true }]) {
        const { g, um } = frame(p, o);
        assert.ok(um.length > 25, `${p} ${JSON.stringify(o)}`);
        assert.ok(count(g, "q") >= 2, `${p}: a hand`);
      }
    }
    for (const p of ["cane", "caneA", "homeA", "rest", "bareA", "fanA"]) assert.equal(frame(p).um.length, 0, p);
    const top = (g) => g.findIndex((r) => r.includes("K"));
    assert.ok(top(frame("rest", { small: true }).g) > top(frame("rest").g), "the child is smaller");
  });
  test("a bow tips the umbrella forward, away from the face", () => {
    const mean = (p, i) => { const { um } = frame(p); return um.reduce((s, c) => s + c[i], 0) / um.length; };
    assert.ok(mean("bow", 0) > mean("stand", 0) + 4 && mean("bow", 1) > mean("stand", 1) + 2);
  });
  test("black hat, cape and coat; eight rosettes of eight colours; frames of one size", () => {
    assert.equal(new Set(I.CT_ROS).size, 8);
    for (let i = 0; i < 8; i++) assert.equal(I.ART[`rose${i}`].frames.length, I.CT_POSES.length);
    for (const [n, a] of Object.entries(I.ART)) for (const f of a.frames) assert.equal(`${f.length}x${f[0].length}`, `${a.frames[0].length}x${a.frames[0][0].length}`, n);
    assert.deepEqual(Object.keys(I.ART).filter((n) => /feather|whip|horse|bull|skull/i.test(n)), []);
  });
  test("a mask pushed up or carried looks at nobody; the faces under it have no white teeth", () => {
    for (const p of ["rest", "offer", "fanA", "jugSide", "jugMid", "homeA", "homeOpenA"]) {
      const { g } = frame(p);
      assert.ok(count(g, "m") >= 3, `${p}: pale wood`);
      assert.equal(count(g, "E"), 0, `${p}: no eyes in the mask`);
      if (!p.startsWith("jug")) assert.equal(count(g, "W"), 0, `${p}: no white`);
      assert.equal(count(g, "e"), 2, `${p}: his own two eyes`);
    }
    assert.ok(I.catrinGrid("homeA").g.slice(28).every((r) => !r.some((c) => "mMn".includes(c) && c !== "")), "carried at the hip, not at the shoes");
  });
  test("the child bows at a grown-up's angle with the umbrella off the ground", () => {
    for (const p of ["bow", "slipBow"]) assert.ok(Math.max(...frame(p, { small: true }).um.map((c) => c[1])) <= 25, p);
  });
  test("an umbrella turned inside out is a bowl, wider at its top", () => {
    for (const back of [false, true]) {
      const { um } = frame("inside", { wind: 2, back }), ys = um.map((c) => c[1]), wide = (y) => um.filter((c) => c[1] === y).length;
      assert.ok(wide(Math.min(...ys) + 2) >= wide(Math.max(...ys)) + 6);
    }
  });
  test("in the wind plain people stand upright and only hair, brims and hems move", () => {
    for (const o of Object.values(I.FOLK)) for (const gust of [-1, 1]) {
      const still = I.plainFrame(o, 6), windy = I.plainFrame(o, 6, gust);
      assert.deepEqual(windy.at(-2), still.at(-2), "the feet");
      assert.notDeepEqual(windy, still);
    }
  });
});
