// Festa da Coca (the dragon fight of Monção): its one day on the calendar
// (Western Easter + 60, Corpus Christi Thursday), the scene of every phase,
// the winner from the real sky (the Coca only in rain and storms), the plan
// in every weather, and the sprite rules (boots under the hem in every
// frame, a paper tongue that can go, a plain knight with no halo, the lance
// only, the garland the only change on the dressed ox).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "festa-da-coca-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const STATES = {
  clear: ["sunny", "clear-night"], partly: ["partlycloudy", "windy", "windy-variant"], cloudy: ["cloudy"], rain: ["rainy", "pouring", "snowy-rainy", "hail"],
  storm: ["lightning", "lightning-rainy"], snow: ["snowy"], fog: ["fog"], exceptional: ["exceptional"],
};
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const all = [];
for (const [family, conds] of Object.entries(STATES)) for (const condition of conds) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ family, condition, band, phase, rising }));

describe("Festa da Coca on the calendar", () => {
  test("2027 to 2031: the day only, Corpus Christi Thursday", () => {
    for (const [y, m, d] of [[2027, 5, 27], [2028, 6, 15], [2029, 5, 31], [2030, 6, 20], [2031, 6, 12]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y} before`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y} after`);
    }
  });
  test("every day 1950 to 2100 is a Thursday", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [{ start }] = S.date.occ(y);
      assert.equal(new Date(Date.UTC(1970, 0, 1 + start)).getUTCDay(), 4, `${y}`);
    }
  });
  test("the facts: Western Easter + 60, one day, no phases, Portugal, Alto Minho, snow caps, its name", () => {
    assert.deepEqual(S.date.how, ["westernEaster", 60, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Alto Minho"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Festa da Coca");
  });
  test("regional: on with Portugal followed, off with its national half alone, on there when ticked", () => {
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal"] } }), true);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal/national"] } }), false);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal/national"], holidays: { [ID]: true } } }), true);
  });
  test("seasonal_preview plays the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual(b && [b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for every phase: the roll-out in the small hours, the ox at dawn and in the morning, the fight from the afternoon", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["rollout", "dress", "procession", "fight", "fight", "fightHome", "fightHome"]);
  });
  test("the real sky decides: the Coca holds the field in every rain and storm state, the knight wins in all other weather", () => {
    for (const c of all) assert.equal(I.winnerOf(c), c.family === "rain" || c.family === "storm" ? "coca" : "knight", `${c.condition} ${c.band} ${c.phase}`);
  });
  test("the plan in every weather: lamps, grass, leaves, the crowd", () => {
    for (const c of all) {
      const p = I.plan(c), wet = c.family === "rain" || c.family === "storm";
      assert.equal(p.lamps, c.phase === "dusk" || c.phase === "night" || c.family === "fog", `lamps ${c.condition} ${c.phase}`);
      assert.equal(p.grass, c.family === "snow" ? 0 : wet ? 2 : 1);
      if (wet) assert.equal(p.leaves, 0); else assert.ok(p.leaves === 2 || p.leaves === 4);
      if (c.condition === "windy" || c.condition === "windy-variant") assert.equal(p.leaves, 4);
      assert.equal(p.crowd, wet ? "brollies" : "plain");
      assert.equal(p.sure, c.family === "fog");
      assert.equal(p.slow, c.band === "freezing" && c.family !== "snow");
      assert.ok(p.grapes >= 2 && p.grapes <= 4);
    }
  });
  test("one shy in the evening, in fog, in storms and exceptional weather; else one or two", () => {
    for (const c of all) {
      const one = c.phase === "night" && c.rising !== true || c.family === "fog" || c.family === "storm" || c.family === "exceptional";
      const [a, b] = [I.plan(c, () => 0.1).shies, I.plan(c, () => 0.9).shies];
      if (one) assert.deepEqual([a, b], [1, 1], `${c.condition} ${c.phase} ${c.rising}`);
      else assert.deepEqual([a, b], [1, 2], `${c.condition} ${c.phase}`);
    }
  });
});

describe("the fight's ring", () => {
  const leg = (l, r, side) => ({ c: { l, r, top: 300 }, x0: side > 0 ? l + 26 : r - 26, x1: side > 0 ? r - 26 : l + 26, y: 300 });
  test("at most FIGHT_W px round the card's middle, the way the leg goes, on any card", () => {
    for (const [l, r] of [[0, 300], [0, 384], [100, 800], [0, 1200], [40, 2000]]) for (const side of [1, -1]) {
      const L = leg(l, r, side), g = I.ring(L), m = (l + r) / 2;
      assert.ok(Math.abs(g.x1 - g.x0) <= I.FIGHT_W + 1e-9, `${l}-${r}: ${g.x0}..${g.x1}`);
      assert.ok(Math.abs(g.x1 - g.x0) >= Math.min(I.FIGHT_W, r - l - 52) - 1e-9);
      assert.ok(Math.abs((g.x0 + g.x1) / 2 - m) < 1e-9);
      assert.equal(Math.sign(g.x1 - g.x0), side);
      assert.equal(g.c, L.c);
    }
  });
  test("the grapes stay over the crowd's own width, however they drift (#224)", () => {
    for (let i = 0; i < 4; i++) for (const r of [0, 0.25, 0.5, 0.75, 1]) {
      const { x, dx } = I.grapePath(i, 14, 60, r);
      for (const at of [x, x + dx]) assert.ok(at - 7 >= 0 && at + 7 <= 60, `bunch ${i}, r ${r}: ${at}`);
    }
  });

  test("the crowd for the morning and the fight; the pole lamps for the fight only", () => {
    for (const c of all) {
      const s = I.sceneOf(c);
      assert.equal(I.crowdOn(c), s === "procession" || s === "fight" || s === "fightHome", `${c.phase} ${c.rising}`);
      assert.equal(I.poleLampsOn(c), I.lampsOn(c) && (s === "fight" || s === "fightHome"), `${c.phase} ${c.family}`);
    }
  });
});

describe("the art", () => {
  const A = I.ART, flat = (f) => f.join("");
  test("sizes and frame counts", () => {
    const want = { coca: [40, 20, 13], cocaBare: [40, 20, 13], knight: [30, 24, 15], ox: [34, 20, 10], oxDressed: [34, 20, 10], cart: [30, 16, 7], man: [12, 18, 8], cape: [8, 9, 5], tongue: [6, 3, 2], lamp: [4, 6, 1], grapes: [5, 6, 1], crowd: [28, 16, 5], grass: [8, 3, 2], pole: [5, 14, 1] };
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) assert.ok(f.length === h && f.every((r) => r.length === w), `${n}: every frame the same size`);
    }
  });
  test("the Coca: boots (not wheels) show under the hem in every frame; no flame colour, no wings; the bare sheet has no tongue", () => {
    const span = (f, x0, x1, y0, y1, re) => { let k = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (re.test(f[y][x])) k++; return k; };
    for (const [n, frames] of [["coca", I.COCA], ["cocaBare", I.COCA_BARE]]) frames.forEach((f, i) => {
      // the boots (leather, PAL a) between the painted paws, never the wheels' colour
      const boots = span(f, 11, 22, 18, 19, /a/);
      assert.ok(boots >= 4, `${n} ${i}: ${boots}`);
      assert.equal(span(f, 13, 22, 0, 19, /h/), 0, `${n} ${i}: a wheel's colour among the boots`);
      assert.equal(span(f, 0, 39, 0, 19, /a/), boots, `${n} ${i}: leather only on the boots`);
      // no flame colour: the only red is the paper tongue at the jaws, no orange, no yellow but the painted eye
      assert.equal(span(f, 0, 39, 0, 19, /[rdoly]/), 0, `${n} ${i}: a flame colour`);
      assert.equal(span(f, 0, 32, 0, 19, /T/), 0, `${n} ${i}: red away from the jaws`);
      assert.equal(span(f, 0, 29, 0, 19, /Y/), 0, `${n} ${i}: yellow away from the head`);
      // no wings: nothing over the back but the low plates, nothing above the ears
      assert.equal(span(f, 0, 28, 0, 1, /[^.]/), 0, `${n} ${i}: something above the back`);
    });
    for (const f of I.COCA_BARE) assert.ok(!flat(f).includes("T"));
    assert.ok(I.COCA.filter((f) => flat(f).includes("T")).length >= 10, "the tongue is out in most frames");
  });
  test("the ox's horns stand apart, an open U, never a ring", () => {
    for (const f of I.OX) {
      const row = f.find((r) => r.includes("i")), xs = [...row].map((c, x) => (c === "i" ? x : -1)).filter((x) => x >= 0);
      assert.equal(xs.length, 2, row);
      assert.ok(xs[1] - xs[0] >= 6, `tips ${xs}`);
    }
  });
  test("the dressed ox differs from the ox only by the garland's colours", () => {
    I.OX.forEach((f, i) => {
      let changed = 0;
      for (let y = 0; y < f.length; y++) for (let x = 0; x < f[y].length; x++) if (f[y][x] !== I.OX_DRESSED[i][y][x]) { changed++; assert.match(I.OX_DRESSED[i][y][x], /[pyner]/, `frame ${i} at ${x},${y}`); }
      assert.ok(changed >= 6, `frame ${i}: ${changed}`);
    });
  });
  test("the knight: no halo, no yellow anywhere, red only in the saddle-cloth row, the levelled lance reaches the last column", () => {
    I.KNIGHT.forEach((f, i) => {
      assert.ok(!/[yY]/.test(flat(f)), `frame ${i}: yellow`);
      const rows = f.map((r, y) => (r.includes("T") ? y : -1)).filter((y) => y >= 0);
      assert.equal(rows.length, 1, `frame ${i}: one red row`);
    });
    const lvl = I.KNIGHT[I.KN.level];
    assert.ok(lvl.some((r) => r[29] === "x"), "the tip in column 29");
  });
  test("no sprite named for what the show leaves out; snow and shades strips for the men, none for the knight", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /george|jorge|saint|santo|halo|sword|espada|flame|fire/i);
    for (const n of ["oxSnow", "cartSnow", "manSnow", "oxShades", "cartShades", "manShades", "knightSnow", "cocaSnow"]) assert.ok(A[n], n);
    assert.equal(A.knightShades, undefined);
  });
});
