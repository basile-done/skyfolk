// Romaria da Senhora d'Agonia: its dates (18 and 19 August lead-up, the
// 20th), the scene of every phase on each day, the plan in every weather
// (the carpet's look, no work in a storm, the wind's repair, the boats
// moored in a storm, the crossing only on the afternoon of the 20th), the
// LITTER switch both ways (the constant and its run-time copy), and the
// sprite rules (the litter's still top, no face on it, painted faces on the
// giants and big-head, gold only on the woman in parish dress, no green
// pennant beside a red one, a scuffed tile that reads), and the carpet's
// progress kept across a resize.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "senhora-da-agonia-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const STATES = {
  clear: ["sunny", "clear-night"], partly: ["partlycloudy", "windy", "windy-variant"], cloudy: ["cloudy"], rain: ["rainy", "pouring"],
  storm: ["lightning", "lightning-rainy"], snow: ["snowy"], fog: ["fog"], exceptional: ["exceptional"],
};
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]];
const DAYS = [{ part: "lead", dayIndex: 0 }, { part: "lead", dayIndex: 1 }, { part: "day", dayIndex: 0 }];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const all = [];
for (const day of DAYS) for (const [family, conds] of Object.entries(STATES)) for (const condition of conds) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx({ ...day, family, condition, band, phase, rising }));
const isWild = (c) => c.family === "storm" || c.family === "exceptional";

describe("on the calendar", () => {
  test("2027 to 2031: 18 and 19 August lead-up, 20 August the day, nothing on the 17th or the 21st", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 17), null);
      assert.deepEqual(beat(y, 8, 18), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 8, 19), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 8, 20), [ID, "day", 0]);
      assert.equal(beat(y, 8, 21), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 8, 20]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Viana do Castelo"]);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.equal(S.name, "Romaria da Senhora d'Agonia");
  });
  test("seasonal_preview plays the lead-up and the day", () => {
    for (const p of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${p}`, preview: { date: "2026-12-01" } }));
      assert.deepEqual(b && [b.id, b.part], [ID, p]);
    }
  });
});

describe("the story", () => {
  test("a scene for every phase of every day", () => {
    const want = [
      ["rest", "raise", "parade", "parade", "parade", "nightdrum", "nightdrum"],
      ["rest", "sacks", "sacks", "stencil", "lay", "lay", "lay"],
      ["finish", "tidy", "watch", I.LITTER ? "cross" : "boats", "home", "quiet", "quiet"],
    ];
    DAYS.forEach((day, d) => assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ ...day, phase, rising })).scene), want[d]));
  });
  test("the plan in every weather", () => {
    for (const c of all) {
      const p = I.plan(c), k = `${c.part}${c.dayIndex} ${c.condition} ${c.band} ${c.phase} ${c.rising}`;
      assert.equal(p.look, { storm: "ghost", rain: "wet", snow: "snow" }[c.family] || "dry", k);
      if (p.carpet && c.family === "storm") assert.equal(p.to, p.from, k);
      assert.ok(p.to >= p.from && p.to <= 1, k);
      assert.equal(p.repair, p.carpet && (c.condition === "windy" || c.condition === "windy-variant") && p.look === "dry", k);
      const dayAft = c.part === "day" && (c.phase === "afternoon" || c.phase === "dusk");
      if (dayAft) assert.equal(p.sail, isWild(c) ? "moored" : c.phase === "afternoon" ? "out" : "home", k);
      if (c.part !== "day") assert.equal(p.sail, null, k);
      assert.equal(p.cross, I.LITTER && c.part === "day" && c.phase === "afternoon" && !isWild(c), k);
      assert.equal(p.lamps, c.phase === "night" || c.phase === "dusk" || c.family === "fog", k);
      assert.equal(p.carpet, c.part === "day" || (c.dayIndex === 1 && ["afternoon", "dusk", "night"].includes(c.phase) && !(c.phase === "night" && c.rising === true)), k);
    }
  });
  test("the carpet grows through the eve and is whole on the day", () => {
    const at = (day, phase, rising) => { const p = I.plan(ctx({ ...day, phase, rising })); return [p.from, p.to]; };
    assert.deepEqual(at(DAYS[1], "afternoon", false), [0, 0.3]);
    assert.deepEqual(at(DAYS[1], "dusk", false), [0.3, 0.6]);
    assert.deepEqual(at(DAYS[1], "night", false), [0.6, 0.85]);
    assert.deepEqual(at(DAYS[2], "night", true), [0.85, 1]);
    for (const ph of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual(at(DAYS[2], ph, ph === "dawn" || ph === "morning"), [1, 1]);
  });
});

describe("the LITTER switch", () => {
  test("it ships on, and is a boolean", () => {
    assert.equal(typeof I.LITTER, "boolean");
    assert.equal(I.LITTER, true);
  });
  test("off: no litter sprite, no crossing, no scuffed carpet, the boats instead", () => {
    const A = I.makeArt(false);
    assert.ok(!Object.keys(A).some((k) => /litter/i.test(k)));
    for (const c of all) {
      const p = I.plan(c, false);
      assert.equal(p.cross, false);
      assert.notEqual(p.scene, "cross");
      assert.equal(p.scuffed, false);
    }
    assert.equal(I.plan(ctx({ phase: "afternoon" }), false).scene, "boats");
  });
  test("the run-time copy SW.litter is what play's plan reads", () => {
    assert.equal(I.SW.litter, I.LITTER);
    I.SW.litter = false;
    try {
      for (const c of all) assert.notEqual(I.plan(c).scene, "cross");
    } finally { I.SW.litter = I.LITTER; }
    assert.equal(I.plan(ctx({ phase: "afternoon" })).scene, "cross");
  });
  test("on: the crossing on the afternoon of the 20th only, never in a storm or exceptional weather; the carpet scuffed afterwards", () => {
    for (const c of all) {
      const p = I.plan(c, true);
      assert.equal(p.scene === "cross", c.part === "day" && c.phase === "afternoon" && !isWild(c));
      assert.equal(p.scuffed, c.part === "day" && (c.phase === "dusk" || (c.phase === "night" && c.rising !== true)));
    }
  });
  test("the litter's sprite: four frames, the top half still, a small pale figure, no face", () => {
    const fr = I.makeArt(true).litter.frames;
    assert.equal(fr.length, 4);
    assert.deepEqual([fr[0][0].length, fr[0].length], [30, 26]);
    for (const f of fr) for (let y = 0; y <= 13; y++) assert.equal(f[y], fr[0][y], `row ${y}`);
    for (let y = 0; y <= 6; y++) for (let x = 13; x <= 17; x++) assert.match(fr[0][y][x], /[.ngvpmye]/, `${x},${y}`);
    for (const f of fr) for (const r of f) assert.ok(!/s/.test(r.slice(9, 21)));
    const fig = fr[0].slice(0, 2).join("");
    assert.equal(fig.replace(/\./g, ""), "", "nothing above the figure");
  });
  test("the litter takes no weather looks", () => {
    const look = { acc: "umbrella", hurry: true, glow: true, slip: true, trail: true, sweat: true, breath: true };
    assert.deepEqual(I.looksFor("litter", look), {});
    assert.equal(I.looksFor("maker", look), look);
  });
});

describe("the art", () => {
  const A = I.ART;
  test("sizes and frame counts", () => {
    const size = (k) => [A[k].frames[0][0].length, A[k].frames[0].length, A[k].frames.length];
    assert.deepEqual(size("maker"), [13, 19, 14]);
    assert.deepEqual(size("fisher"), [13, 19, 14]);
    assert.deepEqual(size("mordoma"), [13, 19, 14]);
    assert.deepEqual(size("drummer"), [16, 19, 10]);
    assert.deepEqual(size("cabecudo"), [12, 16, 10]);
    assert.deepEqual(size("giant"), [15, 28, 10]);
    assert.deepEqual(size("giantShe"), [15, 28, 10]);
    assert.deepEqual(size("carpet"), [16, 9, 11]);
    assert.deepEqual(size("boat"), [22, 17, 6]);
    for (const [k, v] of Object.entries(A)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      for (const r of f) assert.equal(r.length, v.frames[0][0].length, k);
    }
  });
  test("snow and shades strips sit on their bodies' outlined grids", () => {
    for (const k of ["maker", "fisher", "mordoma", "drummer", "cabecudo", "giant", "giantShe"]) {
      const b = A[k].frames, s = A[`${k}Snow`].frames;
      assert.equal(s.length, b.length);
      assert.deepEqual([s[0][0].length, s[0].length], [b[0][0].length + 2, b[0].length + 2], k);
    }
    for (const k of ["maker", "fisher", "drummer"]) assert.equal(A[`${k}Shades`].frames.length, A[k].frames.length);
  });
  test("no green pennant beside a red one on any boat", () => {
    for (const f of I.BOATS) for (let y = 0; y < 11; y++) for (let x = 0; x < f[y].length; x++) {
      if (f[y][x] !== "e") continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) assert.notEqual((f[y + dy] || "")[x + dx], "r", `${x},${y}`);
    }
  });
  test("painted faces: the giants' and big-head's faces are cream and cheek with at most three dark pixels a row", () => {
    const check = (frames, rows, x0, x1, list) => list.forEach((i) => rows.forEach((y) => {
      const r = frames[i][y].slice(x0, x1 + 1);
      assert.match(r, /^[cjk]+$/, `${i} ${y} ${r}`);
      assert.ok((r.match(/k/g) || []).length <= 3);
    }));
    check(I.GIANT, [3, 4, 5, 6, 7, 8], 3, 11, [0, 1, 2, 3, 4, 7]);
    check(I.GIANT_SHE, [3, 4, 5, 6, 7, 8], 3, 11, [0, 1, 2, 3, 4, 7]);
    check(I.CAB, [3, 4, 5, 6, 7], 1, 10, [0, 2, 6]);
  });
  test("gold only on the woman in parish dress", () => {
    for (const [k, v] of Object.entries(A)) {
      if (!/maker|fisher|mordoma|drummer|cabecudo|giant|bearer/.test(k) || /Snow|Shades/.test(k)) continue;
      const gold = v.frames.some((f) => f.some((r) => /G/.test(r)));
      assert.equal(gold, k === "mordoma", k);
    }
  });
  test("the carpet: border rows navy, motifs in order, scuffed and blown frames differ only inside their masks", () => {
    const C = I.CARPET;
    for (let k = 1; k <= 4; k++) { assert.equal(C[k][0], "Q".repeat(16)); assert.equal(C[k][8], "Q".repeat(16)); }
    for (let k = 5; k <= 7; k++) for (const y of [0, 8]) assert.ok((C[k][y].match(/Q/g) || []).length >= 14, `${k} border`);
    for (let k = 8; k <= 10; k++) assert.equal(C[k][0].slice(0, 11), "Q".repeat(11));
    assert.deepEqual(I.MOTIF, [2, 4, 3, 4]);
    for (let k = 2; k <= 4; k++) for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) {
      const inScuff = I.SCUFF.some(([a, b]) => a === x && b === y);
      if (!inScuff) assert.equal(C[k + 3][y][x], C[k][y][x], `scuff ${k} ${x},${y}`);
      if (x < 11) assert.equal(C[k + 6][y][x], C[k][y][x], `blown ${k} ${x},${y}`);
    }
  });
  test("a scuffed tile reads: two pale smears through the field that break each check row, and grains on the border", () => {
    const C = I.CARPET, pale = { 2: "g", 3: "h", 4: "E" };
    for (let k = 2; k <= 4; k++) {
      const S = C[k + 3];
      let changed = 0;
      for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) if (S[y][x] !== C[k][y][x]) changed++;
      assert.ok(changed >= 18, `${k}: ${changed} pixels changed`);
      for (const y of [1, 7]) assert.ok(S[y].includes(pale[k]), `${k}: check row ${y} broken`);
      for (let y = 2; y <= 6; y++) assert.ok((S[y].match(new RegExp(pale[k], "g")) || []).length >= 2, `${k}: smear in row ${y}`);
      assert.ok([0, 8].every((y) => S[y].includes(pale[k])), `${k}: grains on the border`);
    }
  });
  test("after a resize the carpet keeps the same share laid", () => {
    const T0 = { total: 10, laid: 10, outline: 6 };
    I.rescale(T0, 20);
    assert.deepEqual([T0.total, T0.laid, T0.outline], [20, 20, 12]);
    I.rescale(T0, 5);
    assert.deepEqual([T0.total, T0.laid, T0.outline], [5, 5, 3]);
    I.rescale(T0, 0);
    assert.equal(T0.total, 5);
  });
  test("tile frames follow the laying: outline (or nothing), white base, motif; scuffed after the crossing", () => {
    const T0 = { laid: 4, outline: 4, over: new Map(), scuff: new Set([0]), all: false };
    assert.deepEqual([0, 1, 2, 3, 4].map((g) => I.frameOf(T0, g)), [I.MOTIF[0] + 3, I.MOTIF[1], 0, 0, -1]);
    T0.laid = 5;
    assert.equal(I.frameOf(T0, 2), 1);
    T0.all = true;
    assert.equal(I.frameOf(T0, 1), I.MOTIF[1] + 3);
  });
});
