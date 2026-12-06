// Pão-por-Deus: the eve (31 October) and the day (1 November, dawn to the
// end of the afternoon only), no afterglow; the scene of every cell, the
// eve's table, oven and rack per phase, the plan in every weather, the
// gifts, and the sprite rules (embers only in the oven, no costume, no hat,
// nothing of the night or of the dead).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "pao-por-deus-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a part: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (part, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, { phase, rising, ...extra }));
const all = [];
for (const part of ["lead", "day"]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, { phase, rising, band, ...wx(f) }));

describe("Pão-por-Deus on the calendar", () => {
  test("2027 to 2031: the eve 31 Oct, the day 1 Nov; nothing on 30 Oct or 2 Nov", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 10, 30), null, `${y}`);
      assert.deepEqual(beat(y, 10, 31), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 1), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 2), null, `${y}`);
    }
  });
  test("the facts: fixed 1 Nov, one day before, none after; the day at dawn, morning and afternoon only; Portugal, nationwide, snow caps", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning", "afternoon"]);
    assert.equal(S.parts.lead.phases, undefined);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Pão-por-Deus");
  });
  test("seasonal_preview picks the eve and the day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    for (const p of ["lead", "day"]) assert.deepEqual(pick(`${ID}:${p}`), [ID, p]);
  });
});

describe("the story: a scene for every cell", () => {
  test("the eve: dough, leaves, shaping, baking, the bags hung, all ready; the day: setting out, the round, the way home", () => {
    assert.deepEqual(cells("lead").map((c) => I.plan(c).scene), ["dough", "leaves", "shape", "bake", "hang", "ready"]);
    assert.deepEqual(cells("day").slice(1, 4).map((c) => I.plan(c).scene), ["setout", "round", "home"]);
    assert.equal(I.plan(ctx("lead", { phase: "night", rising: null })).scene, "ready", "an unknown rising is the evening");
  });
  test("the day at dusk and at night: no scene, and the plan does not throw", () => {
    for (const c of [cells("day")[0], cells("day")[4], cells("day")[5]]) assert.equal(I.plan(c).scene, "none");
  });
  test("the eve's things per phase: oven, tray (start → end), the bags on the rack", () => {
    const got = cells("lead").map((c) => { const p = I.plan(c); return [p.oven, p.tray, p.hung]; });
    assert.deepEqual(got, [
      [0, [null, null], [0, 0]], [0, [null, 0], [0, 0]], [1, [0, 2], [0, 0]],
      [2, [2, 4], [0, 0]], [1, [3, 5], [0, 3]], [1, [5, 5], [3, 3]],
    ]);
    assert.deepEqual(cells("lead").map((c) => I.plan(c).bowl), [[0, 1], [1, 1], [1, 2], [2, 2], [2, 2], [2, 2]]);
  });
  test("the oven's glow only on its lit frames: 36 low, 50 hot, smaller on the last evening", () => {
    assert.deepEqual(cells("lead").map((c) => I.plan(c).glow), [0, 0, 36, 50, 36, 28]);
    for (const c of cells("lead")) assert.equal(I.plan(c).glow > 0, I.ART.forno.frames[I.plan(c).oven].join("").search(/[EF]/) >= 0);
  });
  test("the bags fill through the day: empty at dawn, half after the morning, full in the afternoon", () => {
    assert.deepEqual(cells("day").slice(1, 4).map((c) => I.plan(c).bags), [[0, 0], [0, 1], [1, 2]]);
  });
});

describe("weather and temperature", () => {
  test("no door stays shut in rain, storm, exceptional weather or frost; only ever in the morning round", () => {
    for (const c of all) {
      const p = I.plan(c), never = ["rain", "storm", "exceptional"].includes(c.family) || c.band === "freezing";
      if (never || p.scene !== "round") assert.equal(p.stingy, false, `${c.part} ${c.family} ${c.band} ${c.phase}`);
      else assert.equal(p.stingy, true);
    }
  });
  test("one door, no chant picture and a hurry in storm and exceptional weather", () => {
    for (const c of all) {
      const wild = c.family === "storm" || c.family === "exceptional", p = I.plan(c);
      if (wild) assert.deepEqual([p.stops, p.hurry, p.picture], [1, true, false]);
      else assert.deepEqual([p.hurry, p.picture], [false, true]);
    }
    assert.equal(I.plan(ctx("day")).stops, 3);
  });
  test("the cloth over the tray in rain, storm, snow and exceptional weather; doors ajar only when hot; steam only freezing and cold; no dead fields", () => {
    for (const c of all) {
      const p = I.plan(c);
      assert.equal(p.cover, ["rain", "storm", "snow", "exceptional"].includes(c.family));
      assert.equal(p.ajar, c.band === "hot");
      assert.equal(p.steam, c.band === "freezing" || c.band === "cold");
      assert.equal("lamp" in p, false);
    }
  });
  test("the chant is shorter in rain; three wisps from the tray when cold, none in rain or storm; the brow wiped when warm or hot", () => {
    assert.deepEqual([I.plan(ctx("day", wx("rain"))).chant, I.plan(ctx("day")).chant], [800, 1300]);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("lead", { band })).wisps), [2, 3, 2, 2, 2, 2]);
    assert.equal(I.plan(ctx("lead", wx("rain"))).wisps, 0);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("lead", { band })).brow), [0, 0, 0, 0, 1, 2]);
  });
});

describe("the gifts", () => {
  test("giftOf: frames 0-5 five times in six, the cake the commonest; never outside 0-7", () => {
    const seen = Array(8).fill(0), N = 6000;
    for (let i = 0; i < N; i++) { const f = I.giftOf(() => (i + 0.5) / N); assert.ok(Number.isInteger(f) && f >= 0 && f <= 7, `${f}`); seen[f]++; }
    assert.equal(seen.slice(0, 6).reduce((a, b) => a + b, 0), 5000);
    assert.ok(seen[0] > seen[1] && seen[0] > seen[6], `${seen}`);
    for (const r of [0, 0.5, 0.8333, 0.9, 0.95, 0.9999]) assert.ok(I.giftOf(() => r) <= 7);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    const want = {
      menina: [12, 16, 12], menino: [12, 16, 12], pequeno: [12, 16, 12], avo: [14, 20, 13], saco: [6, 8, 9], dadiva: [6, 6, 8],
      rimaPao: [7, 8, 1], rimaBroa: [7, 8, 1], rimaAlho: [7, 8, 1], rimaEspantalho: [7, 8, 1], tabuleiro: [14, 5, 6], pa: [12, 3, 1], vapor: [3, 5, 1],
      portaAzul: [18, 20, 8], portaVerde: [18, 20, 8], portaCastanha: [18, 20, 8], forno: [20, 16, 3], mesa: [26, 12, 3], sacos: [16, 12, 1],
    };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    for (const n of ["menina", "menino", "pequeno", "avo"]) {
      assert.deepEqual(size(`${n}Snow`), [size(n)[0] + 2, size(n)[1] + 2, size(n)[2]], `${n}Snow`);
      assert.equal(A[`${n}Snow`].ring, false);
    }
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) for (const r of f) assert.equal(r.length, a.frames[0][0].length, n);
  });
  test("the three doors: one frame list, three paints", () => {
    assert.equal(A.portaAzul.frames, A.portaVerde.frames);
    assert.equal(A.portaAzul.frames, A.portaCastanha.frames);
    assert.deepEqual(new Set(I.DOORS.map((n) => A[n].pal.D)).size, 3);
  });
  test("the open doorway mirrored (5-7 as 2-4): her arm and the tray swap sides, the house around them stays", () => {
    const F = I.PORTA, flip = (r) => r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15);
    for (const f of [2, 3, 4]) {
      assert.notDeepEqual(F[f + 3], F[f], `${f}`);
      F[f].forEach((r, y) => assert.equal(F[f + 3][y], y < 2 ? r : flip(r), `${f} row ${y}`));
      F[f].forEach((r, y) => assert.equal(F[f + 3][y].slice(15), r.slice(15), `${f}: the shade and the wall keep their side`));
    }
    // frame 3: the hand (skin s) beyond the door frame on the right, and on the left when mirrored
    assert.ok(F[3].some((r) => r[14] === "s") && F[6].some((r) => r[3] === "s"));
  });
  test("the ember colours (E, F) are in the oven only, on its low and hot frames", () => {
    for (const [n, a] of Object.entries(A)) {
      const hits = a.frames.map((f) => /[EF]/.test(f.join("")));
      if (n === "forno") assert.deepEqual(hits, [false, true, true]);
      else assert.ok(!hits.some(Boolean), n);
    }
  });
  test("nothing of the night, of the dead or of another feast among the sprites", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /abobora|pumpkin|lantern|ghost|bat|witch|skull|caveira|osso|bone|grave|candle|vela|sino|bell/i);
  });
  test("the children: their faces are skin (no mask), nothing above the hair (no hat), no ember colours", () => {
    for (const n of ["menina", "menino", "pequeno"]) A[n].frames.forEach((f, i) => {
      const top = f.findIndex((r) => /[^.]/.test(r)), hair = f[top].replace(/\./g, "");
      assert.ok(/^[akl]+$/.test(hair), `${n} ${i}: the top row is hair (${f[top]})`);
      assert.ok(f.some((r) => /sss+ks/.test(r)), `${n} ${i}: a face with an eye`);
      assert.doesNotMatch(f.join(""), /[EF]/);
    });
  });
  test("every gift is a round cake, a loaf, a fruit, a nut, a sweet or a coin", () => {
    const D = I.DADIVA, has = (f, re) => re.test(D[f].join(""));
    assert.equal(D.length, 8);
    for (const f of D) assert.deepEqual([f[0].length, f.length], [6, 6]);
    assert.ok(has(0, /M/) && has(0, /m/) && has(0, /f/), "the bolinho: a baked cake, a highlight, on a fig leaf");
    assert.ok(has(1, /m/) && has(1, /M/) && !has(1, /f/), "the broa: a gold loaf, scored, no leaf");
    assert.ok(has(2, /R/) && has(2, /p/), "the pomegranate and its highlight");
    assert.ok(has(3, /l/) && has(3, /a/), "the walnut and its seam");
    assert.ok(has(4, /b/) && has(4, /l/), "the chestnut and its pale base");
    assert.ok(has(5, /a/) && has(5, /b/), "the fig");
    assert.ok(has(6, /n/) && has(6, /v/), "the wrapped sweet");
    assert.ok(has(7, /y/) && has(7, /w/), "the coin and its glint");
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) assert.notDeepEqual(D[i], D[j], `${i} ${j}`);
    for (const f of D) assert.doesNotMatch(f.join(""), /[EFr]/, "no ember, no red other than the fruit");
  });
  test("the show's source never names the American custom", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/pao-por-deus-pt.js", import.meta.url), "utf8");
    assert.doesNotMatch(src, /trick.or.treat/i);
    assert.doesNotMatch(src, /halloween/i);
  });
});
