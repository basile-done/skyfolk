// Dia de Reis: the Janeiras on 4 and 5 January, the day on the 6th, no
// afterglow; the scene of every cell, the lead-up's stops, basket and lit
// panes, the day's cake, garlands and box, the jug only on the Night of
// Kings at dusk and in the evening, the plan in every weather, the gifts
// and the finder, and the sprite rules (no kings, no crown, no painted
// face, no cup or glass, no crib).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "reis-pt";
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
for (const [part, dayIndex] of [["lead", 0], ["lead", 1], ["day", 0]]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of [...CELLS, ["night", null]]) all.push(ctx(part, { dayIndex, phase, rising, band, ...wx(f) }));

describe("Dia de Reis on the calendar", () => {
  test("2027 to 2031: lead-up 4 and 5 Jan, the day 6 Jan; nothing on 3 or 7 Jan", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 3), null, `${y}`);
      assert.deepEqual(beat(y, 1, 4), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 1, 5), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the facts: fixed 6 Jan, two days before, none after, no part limited to phases; Portugal, nationwide, snow caps", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 6, 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Dia de Reis");
  });
  test("seasonal_preview picks both lead-up days and the day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
  });
});

describe("the story: a scene for every cell", () => {
  test("the lead-up: the way home, tuning up, the first door, the round; the day: the peek, the cloth off, asked in, the table, the last slice, put away", () => {
    for (const dayIndex of [0, 1]) assert.deepEqual(cells("lead", { dayIndex }).map((c) => I.plan(c).scene), ["home", "tune", "first", "round", "round", "round"]);
    assert.deepEqual(cells("day").map((c) => I.plan(c).scene), ["peek", "unveil", "reis", "table", "last", "over"]);
    assert.equal(I.plan(ctx("lead", { phase: "night", rising: null })).scene, "round", "an unknown rising is the evening");
    assert.equal(I.plan(ctx("day", { phase: "night", rising: null })).scene, "over");
  });
  test("three on the 4th, four on the 5th and on the day (the boy third, the girl last)", () => {
    for (const c of cells("lead")) assert.deepEqual(I.plan(c).cast, ["violeiro", "cantadeira", "miuda"]);
    for (const c of [...cells("lead", { dayIndex: 1 }), ...cells("day")]) assert.deepEqual(I.plan(c).cast, ["violeiro", "cantadeira", "tocador", "miuda"]);
  });
  test("the lead-up: stops, basket and lit panes per phase; one door more at dusk on the 5th", () => {
    const got = (dayIndex) => cells("lead", { dayIndex }).map((c) => { const p = I.plan(c); return [p.stops, p.basket, p.lit]; });
    const want = [[0, [2, 2], false], [0, [0, 0], false], [1, [0, 1], false], [2, [0, 1], false], [2, [1, 2], true], [2, [1, 2], true]];
    assert.deepEqual(got(0), want);
    want[4] = [3, [1, 2], true];
    assert.deepEqual(got(1), want);
  });
  test("the day: cake, garlands, box and lit panes per phase", () => {
    const got = cells("day").map((c) => { const p = I.plan(c); return [p.cake, p.garlands, p.box, p.lit]; });
    assert.deepEqual(got, [
      [[5, 5], ["all", "all"], null, false], [[5, 0], ["all", "all"], null, false], [[0, 2], ["all", "all"], null, false],
      [[2, 3], ["all", "butLast"], [0, 1], false], [[3, 4], ["first", "none"], [1, 2], true], [[4, 4], ["none", "none"], [2, 2], true],
    ]);
  });
  test("the jug only on the Night of Kings, at dusk and in the evening, in any weather", () => {
    for (const c of all) {
      const want = c.part === "lead" && c.dayIndex === 1 && (c.phase === "dusk" || (c.phase === "night" && c.rising !== true));
      assert.equal(I.plan(c).jug, want, `${c.part}:${c.dayIndex} ${c.family} ${c.band} ${c.phase} ${c.rising}`);
    }
  });
});

describe("weather and temperature", () => {
  test("no door stays shut in rain, storm, exceptional weather or frost, nor on the day; only in the round", () => {
    for (const c of all) {
      const p = I.plan(c), never = ["rain", "storm", "exceptional"].includes(c.family) || c.band === "freezing";
      assert.equal(p.stingy, !never && c.part === "lead" && p.scene === "round", `${c.part} ${c.family} ${c.band} ${c.phase}`);
    }
  });
  test("one stop and a hurry in storm and exceptional weather; the guitar in its bag in rain and storm; a short song when wet or freezing", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      if (wild) assert.equal(p.stops, c.part === "lead" ? 1 : 0);
      if (c.part !== "lead") assert.equal(p.stops, 0); // nothing reads it on the day
      assert.equal(p.hurry, wild);
      assert.equal(p.bag, c.family === "rain" || c.family === "storm");
      assert.equal(p.short, wild || c.family === "rain" || c.band === "freezing");
      assert.equal(p.ajar, c.band === "hot");
      assert.equal(p.lamp, c.family === "fog");
      if (c.family === "fog") assert.equal(p.lit, true);
    }
  });
  test("in the heat the cake waits under its cloth (but for the evening); a narrower line in rain, room for the grown-ups' props when dry", () => {
    assert.deepEqual(cells("day", { band: "hot" }).map((c) => I.plan(c).cover), [true, true, true, true, true, false]);
    assert.ok(cells("day").every((c) => !I.plan(c).cover));
    assert.deepEqual([I.plan(ctx("lead", wx("rain"))).gap, I.plan(ctx("lead")).gap], [20, 28]);
  });
});

describe("the gifts and the bean", () => {
  test("giftOf: chestnuts, walnuts or an apple seven times in eight, else chocolate or a coin; never the sausage or the jug", () => {
    const seen = Array(7).fill(0), N = 8000;
    for (let i = 0; i < N; i++) { const f = I.giftOf(() => (i + 0.5) / N); seen[f]++; }
    assert.equal(seen[0] + seen[1] + seen[2], 7000);
    assert.equal(seen[4] + seen[5], 1000);
    assert.deepEqual([seen[3], seen[6]], [0, 0]);
    for (const k of [0, 1, 2, 4, 5]) assert.ok(seen[k] > 0, `${k}`);
    assert.deepEqual([I.GIFT.sausage, I.GIFT.jug], [3, 6]);
  });
  test("finderOf: every member for some draw, never anyone else", () => {
    for (const cast of [I.CAST3, I.CAST4]) {
      const got = new Set();
      for (let i = 0; i < 100; i++) { const f = I.finderOf(() => i / 100, cast); assert.ok(cast.includes(f)); got.add(f); }
      assert.equal(got.size, cast.length);
      assert.ok(cast.includes(I.finderOf(() => 0.99999, cast)));
    }
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  const SINGERS = ["violeiro", "cantadeira", "miuda", "tocador"];
  test("sizes and frame counts", () => {
    const want = {
      violeiro: [14, 20, 13], cantadeira: [14, 20, 13], miuda: [12, 16, 13], tocador: [12, 16, 13],
      viola: [11, 7, 2], pandeireta: [6, 6, 3], bombo: [9, 9, 2], cesta: [8, 7, 4], oferta: [7, 7, 7], nota0: [5, 7, 1], nota1: [5, 7, 1], nota2: [5, 7, 1], achado0: [7, 8, 1], achado1: [7, 8, 1], achado2: [7, 8, 1],
      fatia: [5, 5, 2], grinalda: [10, 4, 1], luz: [4, 4, 1], portaAzul: [18, 20, 8], portaVerde: [18, 20, 8], portaCastanha: [18, 20, 8],
      mesa: [30, 14, 1], bolo: [14, 7, 6], caixa: [12, 9, 3],
    };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    for (const n of SINGERS) {
      assert.deepEqual(size(`${n}Snow`), [size(n)[0] + 2, size(n)[1] + 2, size(n)[2]], `${n}Snow`);
      assert.equal(A[`${n}Snow`].ring, false);
    }
    assert.equal(A.luz.ring, false);
  });
  test("the three doors: one frame list, three paints; the measures of Pão-por-Deus's doors", () => {
    assert.equal(A.portaAzul.frames, A.portaVerde.frames);
    assert.equal(A.portaAzul.frames, A.portaCastanha.frames);
    assert.equal(new Set(I.DOORS.map((n) => A[n].pal.D)).size, 3);
    const ppd = T.season("pao-por-deus-pt").internals.ART.portaAzul.frames;
    assert.deepEqual([ppd.length, ppd[0].length, ppd[0][0].length], [8, 20, 18]);
  });
  test("the lit pane's colours only in the pane; the candied orange only in the cake and the slice", () => {
    for (const [n, a] of Object.entries(A)) {
      const s = a.frames.flat().join("");
      if (n !== "luz") assert.doesNotMatch(s, /[jJ]/, n);
      if (n !== "bolo" && n !== "fatia") assert.doesNotMatch(s, /i/, n);
    }
    assert.match(A.bolo.frames[0].join(""), /i/);
  });
  test("no kings: no sprite named after a king, crown, star or camel; nothing yellow above any face", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /rei|king|mago|magi|coroa|crown|estrela|star|camel|incens|myrrh/i);
    for (const n of [...SINGERS, ...I.DOORS]) A[n].frames.forEach((f, i) => {
      if (I.DOORS.includes(n) && i < 2) return; // shut and ajar: nobody in the doorway
      const face = f.findIndex((r) => r.includes("s"));
      assert.ok(face >= 0, `${n} ${i}: a face`);
      for (let y = 0; y < face; y++) assert.doesNotMatch(f[y], /y/, `${n} ${i} row ${y}`);
    });
  });
  test("no painted faces: every singer's face is skin with a dark eye (and mouth), under hair or a cap", () => {
    const FACE = { violeiro: [6, 10, 2, 5], cantadeira: [6, 10, 2, 5], miuda: [4, 8, 2, 4], tocador: [4, 8, 2, 4] };
    for (const n of SINGERS) {
      const [x0, x1, y0, y1] = FACE[n];
      I.BODY[n].forEach((f, i) => {
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) assert.match(f[y][x], /[sk.]/, `${n} ${i} (${x}, ${y})`);
        assert.ok(f.slice(y0, y1 + 1).some((r) => /s+k/.test(r.slice(x0, x1 + 1))), `${n} ${i}: an eye`);
      });
      assert.equal(A[n].pal.s, A.violeiro.pal.s);
    }
    for (const f of I.PORTA.slice(2, 5)) assert.equal(f[7].slice(8, 11), "sss");
    for (const f of I.PORTA.slice(5)) assert.equal(f[7].slice(7, 10), "sss");
  });
  test("wine: no cup, glass or bottle; no jug on the table or in the cake; the jug only as the last gift", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /copo|cup|glass|garrafa|bottle|vinho|wine/i);
    for (const n of ["mesa", "bolo"]) assert.doesNotMatch(A[n].frames.flat().join(""), /[xX]/, n);
    assert.match(I.OFERTA[6].join(""), /x/);
    assert.match(I.CESTA[3].join(""), /x/);
    assert.doesNotMatch(I.CESTA.slice(0, 3).flat().join(""), /x/);
  });
  test("no crib, angel, cross or church", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /presepio|crib|manger|anjo|angel|cruz|cross|igreja|church/i);
  });
  test("the cake: a ring with gold crust and red, green and orange fruit, then fewer slices, the crumbs and the bean, the cloth", () => {
    const n = (f, c) => I.BOLO[f].join("").split(c).length - 1;
    const cake = (f) => I.BOLO[f].join("").replace(/[.n]/g, "").length;
    assert.ok(cake(0) > cake(1) && cake(1) > cake(2) && cake(2) > cake(3) && cake(3) > cake(4));
    for (const c of ["R", "f", "i", "M", "a"]) assert.ok(n(0, c) > 0, c);
    assert.ok(n(4, "p") > 0 && n(4, "m") === 0);
    assert.ok(n(5, "h") > 10);
  });
});
