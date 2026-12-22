// Le 8 décembre (Lyon): the lead-up of one day and the evening of the 8th
// (dusk and night only), the scene for each time of day, the answer to every
// weather (the glasses behind the panes in rain and storm, the first candle
// after the sky clears, once; the shielded flame, the brushed ledge, the
// discs in fog), and the sprite rules (the glasses and their flames, the
// windows, the hands, the raised heads).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fete-des-lumieres-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "dusk", rising: false, wet: 0, ...extra });
const chars = (rows) => rows.join("");

describe("Le 8 décembre on the calendar", () => {
  test("2027 to 2031: the lead-up on 7 December, the day on the 8th, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 6), null, `${y}`);
      assert.deepEqual(beat(y, 12, 7), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 8), [ID, "day", 0]);
      assert.equal(beat(y, 12, 9), null, `${y}`);
    }
  });
  test("the facts: fixed 8 Dec, the 8th at dusk and night only, France, Auvergne-Rhône-Alpes, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 8]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.equal(S.parts.lead.phases, undefined);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Auvergne-Rhône-Alpes"]);
    assert.equal(S.name, "Le 8 décembre");
    assert.deepEqual(S.aka, ["Fête des Lumières", "Les Illuminations", "lumignons"]);
  });
});

describe("the story", () => {
  test("the lead-up is ready at every time; the 8th waits in the small hours, lights at dusk, glows at night", () => {
    assert.deepEqual(PHASES.map(([phase, rising]) => I.sceneOf(ctx({ part: "lead", phase, rising }))), Array(6).fill("ready"));
    assert.deepEqual(PHASES.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["waiting", "none", "none", "none", "lighting", "evening"]);
  });
  test("rain and storm: behind the panes, unlit at dusk, lit indoors at night, nobody strolling", () => {
    for (const f of ["rain", "storm", "exceptional"]) {
      const at = (extra) => I.plan(ctx({ family: f, condition: FAMILIES[f], ...extra }));
      assert.deepEqual([at({}).inside, at({}).lit, at({}).street], [true, false, null], f);
      assert.deepEqual([at({ phase: "night" }).inside, at({ phase: "night" }).lit, at({ phase: "night" }).street], [true, true, null], f);
      assert.equal(at({ phase: "night", rising: true }).lit, false, f);
      assert.equal(at({ part: "lead" }).street, "carrier", `${f}: the bag still comes home on the 7th`);
    }
  });
  test("the sky has cleared (dry, the cards still wet): only under a sky that can have cleared, once, on the 8th", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const phase of ["dusk", "night"]) {
      assert.equal(I.plan(ctx({ wet: 3, family, condition, phase })).clearing, ["clear", "partly", "cloudy"].includes(family), `${family}, ${phase}`);
      assert.equal(I.plan(ctx({ wet: 3, family, condition, phase }), { cleared: true }).clearing, false, `${family}: seen already`);
      assert.equal(I.plan(ctx({ wet: 0, family, condition, phase })).clearing, false, `${family}: dry cards`);
    }
    assert.equal(I.plan(ctx({ wet: 3, part: "lead" })).clearing, false);
    assert.equal(I.plan(ctx({ wet: 3, phase: "night", rising: true })).clearing, false, "nothing is lit in the small hours");
  });
  test("a change of the sky: candles burn on where they may, go out only at a wet dusk", () => {
    const u = { inside: false, open: true, res: 1, hands: 2, sill: true, glass: [2, 1, 0] };
    const to = (extra) => I.afterChange(u, I.plan(ctx(extra)));
    assert.deepEqual(to({ family: "rain" }), { inside: true, open: false, res: null, hands: null, sill: false, glass: [1, 1, 0] });
    assert.deepEqual([to({ family: "rain", phase: "night" }).inside, to({ family: "rain", phase: "night" }).glass], [true, [2, 1, 0]], "lit indoors at night");
    assert.deepEqual([to({ family: "snow" }).inside, to({ family: "snow" }).glass, to({ family: "snow" }).sill], [false, [2, 1, 0], true]);
    assert.equal(I.afterChange({ ...u, inside: true }, I.plan(ctx({ wet: 3 }))).inside, true, "behind the panes until the clearing brings them out");
  });
  test("what stands on the ledges when the street appears", () => {
    const of = (extra, n) => I.unitAt(I.plan(ctx(extra)), 0, 0, 0, n);
    assert.deepEqual(of({}, 0).glass, [0, 0, 0], "the resident's ledge is filled on view");
    assert.deepEqual(of({}, 1).glass, [1, 1, 1]);
    assert.deepEqual(of({ phase: "night" }, 1).glass, [2, 2, 2]);
    assert.deepEqual([of({ wet: 3 }, 0).inside, of({ wet: 3 }, 0).glass], [true, [1, 1, 1]], "cleared at dusk: unlit behind the panes");
    assert.deepEqual([of({ wet: 3, phase: "night" }, 0).inside, of({ wet: 3, phase: "night" }, 0).glass], [true, [2, 2, 2]], "cleared at night: they burned indoors");
    assert.equal(of({ family: "snow" }, 0).sill, true);
    assert.deepEqual(of({ phase: "night", rising: true }, 0).glass, [1, 1, 1], "the small hours: every ledge is full");
  });
  test("what the date has seen: the windows lit stay lit, the rest still to light, the glasses set out stand there, the bag is home", () => {
    const of = (extra, n, seen) => { const c = ctx(extra), P = I.plan(c, seen), u = I.unitAt(P, 0, 0, 0, n, seen); return [u.glass[0], u.sill]; };
    assert.deepEqual([0, 1, 2, 3].map((n) => of({}, n, { lit: 2 })[0]), [2, 2, 1, 1], "dusk, two windows lit so far");
    assert.deepEqual([0, 1].map((n) => of({ phase: "night" }, n, { lit: 1 })[0]), [2, 2], "night, already lit");
    assert.deepEqual([0, 1].map((n) => of({ family: "rain", phase: "night" }, n, { lit: 2 })[0]), [2, 2], "indoors too");
    assert.deepEqual([0, 1].map((n) => of({ family: "rain" }, n, { lit: 2 })[0]), [0, 1], "rain at dusk: nothing burns");
    assert.deepEqual(of({ family: "rain" }, 0, { set: true })[0], 1);
    assert.deepEqual(of({ part: "lead", family: "snow" }, 0, { set: true }), [1, false], "no snow on a ledge already filled");
    assert.equal(I.plan(ctx({ part: "lead" }), { home: true }).street, "passer", "the bag comes home once");
    assert.equal(I.plan(ctx({ part: "lead", family: "rain", condition: "rainy" }), { home: true }).street, null);
  });
  test("wind, snow and fog", () => {
    assert.equal(I.plan(ctx({ condition: "windy", family: "partly" })).wind, true);
    assert.equal(I.plan(ctx({ condition: "windy", family: "partly", part: "lead" })).wind, false, "no flame to shield on the lead-up");
    assert.equal(I.plan(ctx()).wind, false);
    assert.equal(I.plan(ctx({ family: "snow", condition: "snowy" })).snow, true);
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).fog, true);
  });
  test("who is in the street: the neighbour with the bag, the late passer, the family at night", () => {
    assert.equal(I.plan(ctx({ part: "lead" })).street, "carrier");
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).street, "passer");
    assert.equal(I.plan(ctx()).street, null);
    assert.equal(I.plan(ctx({ phase: "night" })).street, "family");
  });
  test("every weather, band and phase has a plan", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of PHASES) for (const part of ["lead", "day"]) {
      const P = I.plan(ctx({ family, condition, band, phase, rising, part }));
      assert.ok(["ready", "waiting", "lighting", "evening", "none"].includes(P.scene));
    }
  });
  test("as many house fronts as fit the card with its margins, one to five", () => {
    assert.deepEqual([81, 90, 149, 150, 188, 217, 218, 384, 900].map(I.unitsFor), [1, 1, 1, 2, 2, 2, 3, 5, 5]);
    for (let w = 82; w < 900; w++) assert.ok(I.streetW(I.unitsFor(w)) + 12 <= w, `${w}`);
  });
});

describe("the pictures", () => {
  // how far apart two palette colours are (0 to 441)
  const apart = (a, b) => Math.hypot(...[1, 3, 5].map((i) => parseInt(I.LY_PAL[a].slice(i, i + 2), 16) - parseInt(I.LY_PAL[b].slice(i, i + 2), 16)));
  test("the glass: five colours, each empty, with its candle, and lit; only the lit ones have a flame", () => {
    assert.equal(I.GLASSES.length, 15);
    I.GLASSES.forEach((g, i) => {
      assert.equal(g.length, 8);
      assert.ok(g.every((r) => r.length === 7));
      assert.equal(/[fI]/.test(chars(g)), i % 3 === 2, `glass ${i}`);
      assert.equal(/K/.test(chars(g)), i % 3 !== 0, `glass ${i}: the candle`);
    });
  });
  test("the flame: one drop, a point widening to its foot over the candle, far from the colour of every lit glass", () => {
    for (let c = 0; c < 5; c++) {
      const g = I.GLASSES[I.glassFrame(c, 2)], rows = g.map((r) => (r.match(/[fIi]+/g) || []));
      const widths = rows.filter((m) => m.length).map((m) => { assert.equal(m.length, 1, "one flame"); return m[0].length; });
      assert.equal(widths[0], 1, "it ends in a point");
      assert.ok(widths.every((w, i) => !i || w >= widths[i - 1]), widths.join());
      assert.match(g[rows.findLastIndex((m) => m.length) + 1], /KKK/, "it stands on the candle");
      const glow = g[0][1];
      for (const ch of "fI") assert.ok(apart(ch, glow) > 130, `colour ${c}: ${ch} on ${glow}, ${Math.round(apart(ch, glow))}`);
    }
  });
  test("the window: a glass in each light, no bar across a glass or the face", () => {
    for (const x of I.SLOT_X) assert.ok(x > 0 && x + 6 < 28 && I.BARS.every((b) => b < x || b > x + 6), `glass at ${x}`);
    for (const f of [I.R_FRAME.stand, I.R_FRAME.over]) assert.ok(I.RESIDENT[f].slice(0, 7).every((r) => I.BARS.every((b) => r[b] === ".")), `face ${f}`);
  });
  test("a face over the glasses: eyes and mouth above their rims, on the ledge and behind the pane", () => {
    const { over, left, right, overAside, stand, aside } = I.R_FRAME;
    for (const f of [over, left, right, overAside]) {
      const rows = I.RESIDENT[f].map((r) => (r.match(/[kp]/g) || []).join(""));
      assert.deepEqual(rows.map((r, y) => (r ? [y, r] : null)).filter(Boolean), [[2, "kk"], [3, "p"]], `picture ${f}`); // a rim, with its outline, starts at row 4 behind the pane
      assert.ok(I.RESIDENT[f].slice(5).every((r) => !/[^.]/.test(r)), `picture ${f}: nothing over a flame`);
    }
    assert.notDeepEqual(I.RESIDENT[left], I.RESIDENT[right]);
    // the plain figure only where no glass stands before it
    assert.deepEqual([[0, 0, 0], [2, 0, 0], [1, 1, 0], [1, 1, 1]].map((g) => [0, 1, 2].map((j) => I.bustFor(g, j))),
      [[stand, aside, stand], [stand, aside, stand], [over, aside, over], [over, overAside, over]]);
  });
  test("no picture but a lit glass holds a flame: every other one changes at a stroke", () => {
    for (const [name, frames] of Object.entries({ hands: I.HANDS, resident: I.RESIDENT, houses: I.HOUSES, pane: I.PANE, door: I.DOOR })) for (const [k, f] of frames.entries()) assert.doesNotMatch(chars(f), /[fIi]/, `${name} ${k}`);
  });
  test("the hands: never over the face", () => {
    const { hold, put, taper, shield } = I.H_FRAME;
    const check = (f, j) => {
      for (const g of [0, 1]) {
        const bust = I.RESIDENT[I.bustFor([g, g, g], j)];
        I.HANDS[f].slice(0, 7).forEach((r, y) => [...r].forEach((ch, x) => assert.ok(ch === "." || !/[skp]/.test(bust[y][x]), `picture ${f} at ${x}, ${y}`)));
      }
    };
    for (const j of [0, 1, 2]) for (const k of [hold, put, taper]) check(k + j, j);
    check(shield, 1);
  });
  test("the house fronts: three walls, dark, warm and open, with and without snow", () => {
    assert.equal(I.HOUSES.length, 18);
    assert.ok(I.HOUSES.every((h) => h.length === 29 && h.every((r) => r.length === 33)));
    for (const t of [0, 1, 2]) for (const face of [0, 1, 2]) {
      assert.doesNotMatch(chars(I.HOUSES[I.houseFrame(t, face, false)]), /n/);
      assert.match(chars(I.HOUSES[I.houseFrame(t, face, true)]), /n/);
    }
  });
  test("the people in the street: one size per figure, nobody with a flame", () => {
    for (const [name, [frames]] of Object.entries(I.WALKERS)) {
      assert.equal(frames.length, 10, name);
      assert.ok(frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length)), name);
      assert.ok(frames.every((f) => !/[fI]/.test(chars(f))), name);
    }
  });
  test("a raised head is another head: the eye higher, the nose at the top, on every figure who looks up", () => {
    const eye = (f) => f.findIndex((r) => r.slice(0, 9).includes("k"));
    for (const [name, [frames]] of Object.entries(I.WALKERS)) {
      const stand = frames[I.W_FRAME.stand], up = frames[I.W_FRAME.up];
      assert.ok(eye(up) < eye(stand), name);
      assert.match(up[0], /s/, `${name}: the face is turned up`);
      assert.ok(stand.length <= 15, `${name}: no taller than the street up to the foot of a glass`);
    }
    const kid = I.WALKERS.child[0][I.W_FRAME.point];
    assert.match(kid[1], /s\.*$/, "the child points up");
  });
});
