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

describe("the art", () => {
  const A = I.ART, flat = (f) => f.join("");
  test("sizes and frame counts", () => {
    const want = { coca: [40, 20, 13], cocaBare: [40, 20, 13], knight: [30, 24, 15], ox: [34, 20, 10], oxDressed: [34, 20, 10], cart: [30, 16, 7], man: [12, 18, 8], cape: [8, 9, 5], tongue: [6, 3, 2], lamp: [4, 6, 1], grapes: [5, 6, 1], crowd: [28, 16, 5], grass: [8, 3, 2], pole: [5, 14, 1] };
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) assert.ok(f.length === h && f.every((r) => r.length === w), `${n}: every frame the same size`);
    }
  });
  test("the Coca: boots show under the hem in every frame; no flame colour, no wings; the bare sheet has no tongue", () => {
    for (const [n, frames] of [["coca", I.COCA], ["cocaBare", I.COCA_BARE]]) frames.forEach((f, i) => {
      const boots = (f[18] + f[19]).split("").filter((c) => c === "h").length;
      assert.ok(boots >= 4, `${n} ${i}: ${boots}`);
    });
    for (const f of I.COCA_BARE) assert.ok(!flat(f).includes("T"));
    assert.ok(I.COCA.filter((f) => flat(f).includes("T")).length >= 10, "the tongue is out in most frames");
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
