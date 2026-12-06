// Caretos de Podence: the three carnival days on the calendar (Western
// Easter −49 to −47, no lead-up, no afterglow), the scene of every cell, the
// plan in every weather, Tuesday's word on the sky, and the sprite rules (a
// tin mask with no horns, plain faces, nothing of a burning or of a devil).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "caretos-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (dayIndex, extra = {}) => ({ part: "day", dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a day: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (d, extra = {}) => CELLS.map(([phase, rising]) => ctx(d, { phase, rising, ...extra }));
const all = [];
for (const d of [0, 1, 2]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(d, { phase, rising, band, ...wx(f) }));
const at = (c) => `${c.dayIndex} ${c.family} ${c.band} ${c.phase} ${c.rising}`;

describe("Caretos de Podence on the calendar", () => {
  const DATES = { 2027: [2, 7], 2028: [2, 27], 2029: [2, 11], 2030: [3, 3], 2031: [2, 23] };
  test("2027 to 2031: Sunday, Monday and Tuesday of Carnival; nothing on the Saturday before or on Ash Wednesday", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      const b = (k) => { const r = T.resolveDate(n + k, [S]); return r && [r.id, r.part, r.dayIndex]; };
      assert.equal(b(-1), null, `${y} Saturday`);
      for (let k = 0; k < 3; k++) assert.deepEqual(b(k), [ID, "day", k], `${y} +${k}`);
      assert.equal(b(3), null, `${y} Wednesday`);
    }
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 2]);
  });
  test("the facts: Western Easter −49 for three days, no lead-up or afterglow, no phases; Portugal, Trás-os-Montes, snow caps", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -49, 3]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Trás-os-Montes"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Caretos de Podence");
  });
  test("the first day is a Sunday every year 1950–2100", () => {
    for (let y = 1950; y <= 2100; y++) {
      const o = S.date.occ(y)[0];
      assert.equal(new Date(Date.UTC(...T.DAY.ymd(o.start).map((v, i) => (i === 1 ? v - 1 : v)))).getUTCDay(), 0, `${y}`);
      assert.equal(o.end - o.start, 2, `${y}`);
    }
  });
  test("regional: on with Portugal followed, off with its national half alone, on there when ticked", () => {
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal"] } }), true);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal/national"] } }), false);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["portugal/national"], holidays: { [ID]: true } } }), true);
  });
  test("seasonal_preview picks each day", () => {
    for (const k of [0, 1, 2]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:day:${k}`, preview: { date: "2026-12-01" } }));
      assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", k]);
    }
  });
});

describe("the story: a scene for every cell", () => {
  test("Sunday, Monday, Tuesday: the eighteen cells", () => {
    assert.deepEqual(cells(0).map((c) => I.plan(c).scene), ["home", "maskOn", "run", "visit", "lamps", "glow"]);
    assert.deepEqual(cells(1).map((c) => I.plan(c).scene), ["scrollHome", "outDoor", "visitIn", "leapIn", "gathering", "scroll"]);
    assert.deepEqual(cells(2).map((c) => I.plan(c).scene), ["pegQuiet", "knockOut", "run2", "lastRound", "unmask", "peg"]);
    assert.equal(I.plan(ctx(1, { phase: "night", rising: null })).scene, "scroll", "an unknown rising is the evening");
  });
  test("the visits: a greeting, let in, the band staying in on Monday afternoon", () => {
    const v = (d, i) => I.plan(cells(d)[i]).visit;
    assert.deepEqual([v(0, 2), v(0, 3), v(0, 4), v(0, 5), v(1, 2), v(1, 3), v(2, 2), v(2, 3)], ["greet", "in", "greet", "peek", "in", "stay", "greet", "in"]);
    assert.deepEqual([I.plan(cells(2)[2]).leaps, I.plan(cells(0)[2]).leaps, I.plan(cells(0)[4]).leaps], [2, 1, 0]);
  });
  test("the band: two, three on wide screens in the afternoons; the last round three with two children from 600 px", () => {
    assert.deepEqual([I.plan(cells(0)[3], 1280).band, I.plan(cells(0)[3], 800).band, I.plan(cells(0)[2], 1280).band], [3, 2, 2]);
    assert.deepEqual([I.plan(cells(2)[3], 700).band, I.plan(cells(2)[3], 700).kids, I.plan(cells(2)[3], 500).band], [3, 2, 2]);
  });
  test("children: none in the small hours, on Sunday evening or in a storm; one at the scroll; the peg's child is its own", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (c.family === "storm" || (c.phase === "night" && c.rising === true)) assert.equal(p.kids, 0, at(c));
      assert.equal(p.pegKid, p.scene === "peg" && c.family !== "storm" && c.family !== "exceptional", at(c));
    }
    assert.equal(I.plan(cells(0)[5]).kids, 0);
    assert.equal(I.plan(cells(1)[5]).kids, 1);
  });
});

describe("weather and temperature", () => {
  test("no leap stops in storm and exceptional weather; the storm's visit is shelter; no reading in either", () => {
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      if (wild) { assert.equal(p.leaps, 0, at(c)); assert.equal(p.noRead, true, at(c)); }
      else assert.equal(p.noRead, false, at(c));
      if (c.family === "storm") { assert.ok(p.visit === "shelter" || p.visit === null, at(c)); assert.equal(p.band, 2); }
      else if (c.family !== "exceptional" || (c.phase !== "night" && p.scene !== "unmask")) assert.notEqual(p.visit, "shelter", at(c));
    }
  });
  test("exceptional weather: Monday's gathering reads nothing; Tuesday's masks come off inside the door", () => {
    const ex = (d, i) => I.plan({ ...cells(d)[i], ...wx("exceptional") });
    assert.equal(ex(1, 4).noRead, true);
    assert.equal(ex(2, 4).visit, "shelter");
    assert.equal(ex(0, 2).visit, "pass");
  });
  test("wet in rain and storm, half the bell marks in rain; the shake only in snow; the slip only freezing without snow", () => {
    for (const c of all) {
      const p = I.plan(c);
      assert.equal(p.wet, c.family === "rain" || c.family === "storm", at(c));
      assert.equal(p.marks, c.family === "rain" ? 0.5 : 1);
      assert.equal(p.shake, c.family === "snow");
      assert.equal(p.slip, c.band === "freezing" && c.family !== "snow");
      assert.equal(p.lamp, c.phase === "dusk" || c.phase === "night" || c.family === "fog");
    }
  });
  test("the wipe: at every stop when hot, at the last when warm, never otherwise; a walk in the heat", () => {
    for (const c of all) assert.equal(I.plan(c).wipe, c.band === "hot" ? "every" : c.band === "warm" ? "last" : null, at(c));
    assert.equal(I.plan(ctx(0, { band: "hot" })).speed, 75);
    assert.equal(I.plan(ctx(0)).speed, 110);
    assert.equal(I.plan(cells(2)[4]).speed, 60);
  });
  test("the scroll is read to its second length in rain, to the card top otherwise", () => {
    assert.equal(I.plan(ctx(1, { phase: "night", rising: false, ...wx("rain") })).lengths, 2);
    assert.equal(I.plan(ctx(1, { phase: "night", rising: false })).lengths, 3);
  });
  test("the door stands open in fog and in dry heat", () => {
    for (const c of all) assert.equal(I.plan(c).open, c.family === "fog" || (c.band === "hot" && !["rain", "storm", "snow"].includes(c.family)), at(c));
  });
  test("Tuesday's sky: only at Tuesday's dusk; winter in snow or frost, the fan in fair mild weather and warmer", () => {
    for (const c of all) {
      const w = I.skyWord(c);
      if (c.dayIndex !== 2 || c.phase !== "dusk") { assert.equal(w, null, at(c)); continue; }
      const want = c.family === "snow" || c.band === "freezing" ? "winter" : ["clear", "partly"].includes(c.family) && ["mild", "warm", "hot"].includes(c.band) ? "fan" : null;
      assert.equal(w, want, at(c));
    }
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  const SHEETS = Object.keys(A).filter((n) => /^careto\d?(Bare)?(Wet)?$/.test(n));
  const KID_SHEETS = Object.keys(A).filter((n) => /^facanito\d?(Wet)?$/.test(n));
  test("sizes and frame counts", () => {
    const want = { careto: [16, 22, 12], facanito: [11, 14, 11], rapaz: [12, 20, 11], clang: [5, 5, 2], tuft: [3, 2, 3], bundle: [9, 6, 1], mascara: [6, 6, 1], casa: [26, 24, 6], varanda: [26, 30, 2], grade: [26, 8, 1], rolo: [6, 22, 4], cabide: [14, 24, 3] };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    for (const n of ["caretoSnow", "facanitoSnow", "rapazSnow", "facanitoShades", "rapazShades"]) {
      const b = n.replace(/Snow|Shades/, "");
      assert.deepEqual(size(n), [size(b)[0] + 2, size(b)[1] + 2, size(b)[2]], n);
      assert.equal(A[n].ring, false);
    }
    for (const [n, a] of Object.entries(A)) for (const f of a.frames) { assert.equal(f.length, a.frames[0].length, n); for (const r of f) assert.equal(r.length, a.frames[0][0].length, n); }
  });
  test("the three suits share one frame list and turn the three colours round; wet wool is darker", () => {
    assert.equal(SHEETS.length, 12);
    for (const n of ["careto2", "careto3"]) assert.equal(A[n].frames, A.careto.frames);
    assert.equal(new Set(["careto", "careto2", "careto3"].map((n) => A[n].pal.R)).size, 3);
    assert.deepEqual(new Set(["careto", "careto2", "careto3"].map((n) => A[n].pal.R)), new Set([A.careto.pal.R, A.careto.pal.O, A.careto.pal.V]));
    assert.notEqual(A.caretoWet.pal.R, A.careto.pal.R);
    assert.equal(A.caretoWet.pal.s, A.careto.pal.s, "the people do not change");
    assert.equal(A.facanito2.frames, A.facanito.frames);
  });
  test("no horns: in every Careto and child frame the top three rows are each one unbroken run", () => {
    for (const n of [...SHEETS, ...KID_SHEETS]) A[n].frames.forEach((f, i) => {
      const top = f.findIndex((r) => /[^.]/.test(r));
      for (let y = top; y < top + 3; y++) assert.match(f[y], /^\.*[^.]+\.*$/, `${n} ${i} row ${y}: ${f[y]}`);
    });
  });
  test("the tin: only in the mask's rows 2–7 of a masked Careto, at the hip of a bare one, on the child's forehead, the lone mask and the peg", () => {
    const tin = (r) => /[Tt]/.test(r);
    I.CARETO.forEach((f, i) => f.forEach((r, y) => { if (tin(r)) assert.ok((y >= 2 && y <= 7) || (i >= 10 && y >= 11 && y <= 14), `careto ${i} row ${y}`); }));
    I.CARETO_BARE.forEach((f, i) => f.forEach((r, y) => { if (tin(r)) assert.ok(y >= 11 && y <= 14, `bare ${i} row ${y}`); }));
    I.FACANITO.forEach((f, i) => f.forEach((r, y) => { if (tin(r)) assert.ok(y === 1 || y === 2, `facanito ${i} row ${y}`); }));
    for (const [n, a] of Object.entries(A)) if (!/^(careto|facanito)/.test(n) && !["mascara", "cabide"].includes(n)) for (const f of a.frames) assert.ok(!f.some(tin), n);
    I.CARETO.slice(0, 10).forEach((f, i) => { assert.match(f[5], /TTt\.?$|TTt$/, `careto ${i}: the nose`); assert.equal(f[4][12], "k", `careto ${i}: the eye`); });
  });
  test("plain faces: skin and dark eyes only (the Careto unmasked, the children, the lad); no red mask", () => {
    const face = (f, x0, x1, y0, y1, ok, what) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) assert.ok(ok.includes(f[y][x]), `${what} (${x},${y}) ${f[y][x]}`); };
    I.CARETO_BARE.forEach((f, i) => { if (i !== 11) face(f, 10, 13, 3, 7, "sk", `bare ${i}`); });
    face(I.CARETO[10], 10, 13, 3, 7, "sk", "careto 10");
    I.FACANITO.forEach((f, i) => { if (i !== 4 && i !== 10) face(f, 5, 8, 3, 6, "sk", `facanito ${i}`); });
    I.RAPAZ.forEach((f, i) => face(f, 5, 7, 2, 4, "sk", `rapaz ${i}`));
    for (const f of I.CARETO.slice(0, 10)) for (let y = 2; y <= 7; y++) assert.match(f[y].slice(9, 14), /^[Ttk]+$/);
  });
  test("three cowbells on the belt of a Careto, one on a child, each with a glint and a dark rim", () => {
    const n = (f, c) => f.join("").split(c).length - 1;
    for (const f of I.CARETO.slice(0, 10)) { assert.equal(n(f, "n"), 3); assert.equal(n(f, "G"), 9); }
    for (const f of I.FACANITO) { assert.equal(n(f, "n"), 1); assert.equal(n(f, "G"), 3); }
    for (const f of [...I.CARETO, ...I.FACANITO]) f.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === "G" && (r[x - 1] === "G" || r[x + 1] === "G")) { const side = r[x - 1] === "G" ? r[x + 1] : r[x - 1]; assert.ok(side === "k" || side === "n" || side === "G", `rim ${y} ${x}`); } });
  });
  test("the scroll holds only paper and grey dashes", () => {
    for (const f of I.ROLO) for (const r of f) assert.match(r, /^[.pc]+$/);
  });
  test("the hung suit has nobody in it; the full peg carries the mask and the bells", () => {
    assert.ok(!I.CABIDE[1].join("").includes("s"));
    assert.match(I.CABIDE[2].join(""), /T/);
    assert.match(I.CABIDE[2].join(""), /G/);
  });
  test("nothing of a devil, of death or of a burning among the names", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /diabo|devil|morte|death|horn|corno|skull|fogo|fire|flame|ember|queima|entrudo|effigy|flag/i);
  });
  test("every palette holds only the declared colours: the shared ones, the show's own and the wet wool", () => {
    const ok = new Set([...Object.values(I.CT_PAL), ...Object.values(I.WOOL_WET)]);
    for (const [n, a] of Object.entries(A)) for (const v of Object.values(a.pal)) assert.ok(ok.has(v), `${n} ${v}`);
  });
});
