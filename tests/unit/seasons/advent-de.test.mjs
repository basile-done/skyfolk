// Advent in Germany: the four Sundays before Christmas; which sequence plays
// in which part of the day; the candles never outnumber the Sundays; the
// light sequence once for each record; the day's door; the weather; sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "advent-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.which]; };
const ctx = (o = {}) => ({ part: "day", which: 3, date: new Date(2027, 11, 5, 12), family: "clear", condition: "sunny", band: "cold", temperature: 4, phase: "morning", rising: true, ...o });
// every state of a script, from its plan
const states = (p, script, from) => { const st = from || I.fresh(p); return script.map(([ms, patch]) => { I.apply(st, patch); return { ms, patch, S: JSON.parse(JSON.stringify(st)) }; }); };

describe("Advent on the calendar", () => {
  test("the four Sundays of 2027 to 2031, which counting down, nothing around them", () => {
    for (const [y, m, d] of [[2027, 11, 28], [2028, 12, 3], [2029, 12, 2], [2030, 12, 1], [2031, 11, 30]]) {
      for (let k = 0; k < 4; k++) {
        const date = new Date(y, m - 1, d + 7 * k, 12);
        assert.deepEqual(beat(y, date.getMonth() + 1, date.getDate()), [ID, "day", 4 - k]);
        const sat = new Date(y, m - 1, d + 7 * k - 1, 12);
        assert.equal(beat(sat.getFullYear(), sat.getMonth() + 1, sat.getDate()), null);
      }
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.aka, ["Adventszeit", "Adventssonntag"]);
  });
});

describe("which sequence plays", () => {
  const P = (o, st, mode) => I.plan(ctx(o), st, mode);
  test("light first from dawn on; then door in the morning, watch later; quiet in the small hours", () => {
    for (const [phase, rising] of [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]]) assert.equal(P({ phase, rising }).scene, "light");
    assert.equal(P({ phase: "night", rising: true }).scene, "quiet");
    assert.equal(P({}, { lit: true }).scene, "door");
    assert.equal(P({ phase: "dawn" }, { lit: true }).scene, "door");
    assert.equal(P({}, { lit: true, door: true }).scene, "watch");
    for (const phase of ["afternoon", "dusk", "night"]) assert.equal(P({ phase, rising: false }, { lit: true }).scene, "watch");
    assert.equal(P({}, { lit: true }, "mid").scene, "watch");
    assert.equal(P({}, { lit: true }, "narrow").scene, "watch");
  });
  test("the day's door: shut in the morning until seen, open from the afternoon; none in November", () => {
    assert.equal(P({}).open, 4);
    assert.equal(P({}, { door: true }).open, 5);
    assert.equal(P({ phase: "dusk", rising: false }).open, 5);
    assert.equal(P({ date: new Date(2027, 10, 28) }).open, 0);
  });
  test("weather", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({ temperature: 15, band: "mild" }).ajar, true);
    assert.equal(w({ temperature: 14 }).ajar, false);
    for (const family of ["rain", "storm", "snow", "fog"]) assert.equal(w({ family, temperature: 20 }).ajar, false);
    assert.deepEqual([w({ family: "snow", band: "freezing" }).snow, w({ family: "snow", band: "freezing" }).frost], [true, true]);
  });
});

describe("the candles", () => {
  test("in every step of every script, never more flames than Sundays passed; the small hours none", () => {
    for (const mode of ["wide", "mid", "narrow"]) for (const which of [4, 3, 2, 1]) {
      const p = I.plan(ctx({ which }), {}, mode), n = 5 - which;
      assert.equal(p.n, n);
      const all = states(p, I.lightSteps(p));
      for (const { S: st } of all) assert.ok(I.flames(st) <= n, `${mode} ${n}: ${I.flames(st)}`);
      assert.equal(all.at(-1).S.lit, n);
      assert.equal(all[0].S.lit, n - 1);
      assert.equal(all.filter((s) => s.patch.mark === "lit").length, 1);
      // the wick burns in the very step the match's flame goes
      assert.ok(all.find((s) => s.patch.mark === "lit").S.grow >= 2);
      // the flame grows at the wick while the match is drawn back, and the match goes into the pocket
      assert.ok(all.some((s) => s.S.adult.match && s.S.adult.match.flame === 2 && s.S.grow === 3));
      assert.equal(all.at(-1).S.adult.match, null);
      if (mode !== "narrow") assert.ok(all.some((s) => s.S.kid.fingers === n));
      for (const { S: st } of states({ ...p, scene: "quiet" }, I.quietSteps())) assert.equal(I.flames(st), 0);
    }
  });
  test("an older candle is shorter, the first farthest from the grown-up", () => {
    assert.deepEqual(I.HEIGHTS, [10, 8, 6, 4]);
    assert.ok(I.HEIGHTS.at(-1) - 2 >= 2, "red wax shows between the fir and the lowest flame");
    for (const m of ["wide", "mid", "narrow"]) { const c = I.PLACES[m].candles; assert.ok(c.every((x, i) => !i || x > c[i - 1])); assert.ok(c[3] < I.PLACES[m].seat); }
  });
  test("the match stays to the right of the earlier flames", () => {
    const p = I.plan(ctx({ which: 1 }));
    for (const { S: st } of states(p, I.lightSteps(p))) if (st.adult.match && st.adult.match.flame === 1) assert.ok(st.adult.match.tip[0] >= I.wickOf("wide", 4, 4).x);
  });
});

describe("the door", () => {
  test("December: the day's door opens once, a chocolate is taken and eaten; November: a shrug, nothing opens", () => {
    const p = I.plan(ctx(), { lit: true });
    const all = states(p, I.doorSteps(p, I.fresh(p)), I.fresh(p));
    assert.equal(all.at(-1).S.open, 5);
    assert.ok(all.some((s) => s.S.choc) && !all.at(-1).S.choc);
    const nov = I.plan(ctx({ date: new Date(2027, 10, 28) }), { lit: true });
    const none = states(nov, I.doorSteps(nov, I.fresh(nov)), I.fresh(nov));
    assert.ok(none.every((s) => s.S.open === 0 && !s.S.choc));
    assert.ok(none.some((s) => s.S.kid.shrug === 2 && s.S.kid.x > I.PLACES.wide.stand && !s.S.kid.hand), "a step back, then the shrug");
  });
  test("the book and the drawing are taken up from the table, not faded in", () => {
    const p = I.plan(ctx(), { lit: true, door: true });
    const all = states(p, I.watchSteps(p, I.fresh(p)));
    assert.deepEqual([...new Set(all.map((s) => s.S.adult.book))], [0, 0.2, 0.5, 1]);
    assert.equal(all.at(-1).S.paper, 1);
  });
});

test("sprites: every frame of a figure the same size", () => {
  for (const [name, d] of Object.entries(I.AV_ART)) for (const f of d.frames) assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [d.frames[0].length, d.frames[0][0].length], name);
});
