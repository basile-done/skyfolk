// São João (Porto's midsummer night): its three days on the calendar (the
// hill village finished on 22 June, the night of the 23rd, first light on
// the 24th), the scene of every part and phase, the hill's stages, the pots
// and the fire per cell, the balloons only on the real wind in a dry sky,
// the plan in every weather, the sky lights' paths, and the sprite rules (a
// small clay saint with no halo and nothing near him, a low fire, no red
// beside green, a paper flag with no letters, no fireworks).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "sao-joao-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family, condition = FAMILIES[family]) => ({ family, condition });
// The six cells: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const PARTS = [["lead", 0], ["day", 0], ["day", 1]];
const cells = (part, i, extra = {}) => CELLS.map(([phase, rising]) => ctx(part, i, { phase, rising, ...extra }));
const all = [];
for (const [part, i] of PARTS) for (const f of Object.keys(FAMILIES)) for (const cond of f === "partly" ? ["partlycloudy", "windy", "windy-variant"] : [FAMILIES[f]])
  for (const band of BANDS) for (const [phase, rising] of CELLS) all.push(ctx(part, i, { phase, rising, band, ...wx(f, cond) }));

describe("São João on the calendar", () => {
  test("2027 to 2031: the lead-up 22 Jun, the days 23 and 24 Jun; nothing on 21 or 25 Jun", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 21), null, `${y}`);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1], `${y}`);
      assert.equal(beat(y, 6, 25), null, `${y}`);
    }
  });
  test("the facts: fixed 23-24 Jun, one lead-up day, no afterglow, Portugal, Norte and Porto, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 6, 23, 6, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Norte", "Porto"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "São João");
  });
  test("seasonal_preview picks the lead-up and each main day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
    assert.deepEqual(pick(`${ID}:day:1`), [ID, "day", 1]);
  });
});

describe("the story: a scene for every part and phase", () => {
  test("the 18 cells", () => {
    assert.deepEqual(cells("lead", 0).map(I.sceneOf), ["lamp", "moss", "casas", "figuras", "agua", "vespera"]);
    assert.deepEqual(cells("day", 0).map(I.sceneOf), ["lamp", "ervas", "feira", "toques", "manjerico", "noite"]);
    assert.deepEqual(cells("day", 1).map(I.sceneOf), ["madrugada", "nascer", "manha", "visita", "casa", "depois"]);
    assert.equal(I.sceneOf(ctx("day", 0, { phase: "night", rising: null })), "noite", "an unknown rising is the evening");
  });
  test("the hill's stage: built up through the lead-up, finished on both main days", () => {
    assert.deepEqual(cells("lead", 0).map(I.stage0At), [0, 0, 0, 1, 2, 3]);
    assert.deepEqual(cells("lead", 0).map(I.stageAt), [0, 0, 1, 2, 3, 3]);
    for (const i of [0, 1]) assert.deepEqual(cells("day", i).map(I.stageAt), [3, 3, 3, 3, 3, 3]);
  });
  test("the basil pots: two from the lead-up's dusk (flagged by the evening), three on the main days, one carried home", () => {
    const n = (i, part) => cells(part, i).map((c) => { const p = I.potsAt(c); return `${p.n}${p.f}`; });
    assert.deepEqual(n(0, "lead"), ["00", "00", "00", "00", "20", "21"]);
    assert.deepEqual(n(0, "day"), ["31", "31", "21", "31", "31", "31"]);
    assert.deepEqual(n(1, "day"), ["31", "31", "31", "31", "31", "21"]);
  });
  test("the fire: none in the lead-up; laid from dawn on the 23rd, embers at night; dying, then ash, then gone on the 24th", () => {
    assert.deepEqual(cells("lead", 0).map(I.fireAt), [null, null, null, null, null, null]);
    assert.deepEqual(cells("day", 0).map(I.fireAt), [null, 0, 0, 0, 0, 4]);
    assert.deepEqual(cells("day", 1).map(I.fireAt), [5, 5, 6, null, null, null]);
    for (const f of ["rain", "storm", "exceptional"]) {
      assert.deepEqual(cells("day", 0, wx(f)).map(I.fireAt), [null, 0, 0, 0, 0, 0], f);
      assert.deepEqual(cells("day", 1, wx(f)).map(I.fireAt), [0, 0, 0, null, null, null], f);
    }
    assert.deepEqual(cells("day", 0, wx("snow")).map(I.fireAt), [null, 0, 0, 0, 0, 4], "snow: lit all the same");
  });
});

describe("the balloons: the real wind in a dry sky", () => {
  test("far lights only on the night (dusk and evening of the 23rd, the small hours of the 24th), in a breeze or wind, in a dry sky", () => {
    for (const c of all) for (const narrow of [false, true]) {
      const { far, launch } = I.balloonsOf(c, narrow), w = ["windy", "windy-variant"].includes(c.condition) ? 2 : 1;
      const dry = ["clear", "partly", "cloudy", "fog"].includes(c.family), i = CELLS.findIndex(([p, r]) => p === c.phase && r === c.rising);
      let want = c.part !== "day" || !dry ? 0 : c.dayIndex === 0 && i === 4 ? 2 : c.dayIndex === 0 && i === 5 ? (narrow ? 3 : 4) : c.dayIndex === 1 && i === 0 ? 2 : 0;
      if (w === 2) want = Math.ceil(want / 2);
      if (c.family === "fog") want = Math.min(want, 3);
      assert.equal(far, want, `${c.part}:${c.dayIndex} ${c.condition} ${c.phase} ${c.rising} narrow ${narrow}`);
      assert.equal(launch, far > 0 && w === 1 && c.band !== "hot", `${c.condition} ${c.band}`);
    }
  });
  test("none in rain, storm, snow or exceptional weather; none in the lead-up or by day", () => {
    for (const c of all) {
      const { far } = I.balloonsOf(c);
      if (["rain", "storm", "snow", "exceptional"].includes(c.family) || c.part === "lead" || ["dawn", "morning", "afternoon"].includes(c.phase)) assert.equal(far, 0, `${c.part} ${c.family} ${c.phase}`);
    }
    assert.equal(I.balloonsOf(ctx("day", 0, { phase: "night", rising: false })).far, 4);
    assert.equal(I.balloonsOf(ctx("day", 0, { phase: "night", rising: false, ...wx("partly", "windy") })).far, 2);
  });
  test("lightPath: rises to its top and never above it; in the wind it leaves over the far edge; the same for the same arguments", () => {
    for (const [wind, drift, u0] of [[1, 0.2, 0.5], [1, 0.3, 0.12], [2, 0.9, 0.2], [2, 0.9, 0.8]]) for (const dir of [1, -1]) {
      const p = I.lightPath(u0, 80, wind, dir, 30, drift);
      let last = Infinity;
      for (let k = 0; k <= 50; k++) {
        const { yv } = p(k / 50);
        assert.ok(yv >= 30 - 1e-9 && yv <= last + 1e-9, `${wind} ${dir} ${k}: ${yv}`);
        last = yv;
      }
      assert.deepEqual(p(0), { u: u0, yv: 80 });
      assert.deepEqual(p(0.37), I.lightPath(u0, 80, wind, dir, 30, drift)(0.37));
    }
    assert.ok(I.lightPath(0.2, 80, 2, 1, 40, 0.9)(1).u > 1);
    assert.ok(I.lightPath(0.8, 80, 2, -1, 40, 0.9)(1).u < 0);
  });
});

describe("weather and temperature", () => {
  test("storm and exceptional: no jump; never a lit frame where nothing is lit (rain, storm, exceptional, the lead-up)", () => {
    for (const c of all) {
      const p = I.plan(c);
      if (c.family === "storm" || c.family === "exceptional") assert.equal(p.jump, false, `${c.family}`);
      if (I.isFlame(p.fireF)) assert.equal(p.jump, false);
      if (["rain", "storm", "exceptional"].includes(c.family) || c.part === "lead") assert.ok(p.fireF == null || !I.LIT.test(I.FIRE[p.fireF].join("")), `${c.part} ${c.family} ${p.fireF}`);
    }
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("rain") })).jump, true, "the child hops the unlit heap in rain");
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("rain") })).feed, false);
  });
  test("the hammer lands on the umbrella exactly in rain and storm", () => {
    for (const c of all) assert.equal(I.plan(c).tapOn, c.family === "rain" || c.family === "storm" ? "umbrella" : "head", c.family);
  });
  test("the room a scene's card needs: a raised leek (24 px above the frame), 10 px more on an umbrella", () => {
    for (const c of all) assert.equal(I.plan(c).room, I.plan(c).tapOn === "umbrella" ? 82 : 72, c.family);
    // the frame stands 46 px above the card top; the leek raised reaches 24 px above it
    assert.ok(46 + I.REACH.leek + 10 < 82 && 46 + I.REACH.leek < 72);
    assert.ok(Object.values(I.REACH).every((r) => r <= I.REACH.leek));
  });
  test("the water of the night: dew in a dry sky, rain, snow, nothing in exceptional weather", () => {
    const want = { clear: "dew", partly: "dew", cloudy: "dew", fog: "dew", rain: "rain", storm: "rain", snow: "snow", exceptional: null };
    for (const f of Object.keys(FAMILIES)) assert.equal(I.plan(ctx("day", 1, { phase: "dawn", rising: true, ...wx(f) })).water, want[f], f);
  });
  test("the sunrise glow only at dawn on the 24th, in a clear or partly cloudy sky", () => {
    for (const c of all) assert.equal(I.plan(c).sunrise, c.part === "day" && c.dayIndex === 1 && c.phase === "dawn" && (c.family === "clear" || c.family === "partly"), `${c.part}:${c.dayIndex} ${c.family} ${c.phase}`);
  });
  test("heat: a smaller fire, everyone further back, no launch; warm: a little further back", () => {
    const hot = I.plan(ctx("day", 0, { phase: "night", band: "hot" }));
    assert.deepEqual([hot.scale, hot.back, hot.glow, hot.launch], [0.7, 14, 40, false]);
    assert.ok(hot.far > 0, "the far lights stay");
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", 0, { band })).back), [0, 0, 0, 0, 8, 14]);
  });
  test("the fire's glow: 30 by day and for the dying embers, 44 at dusk and night; less in snow, more in fog", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "morning", rising: true })).glow, 30);
    assert.equal(I.plan(ctx("day", 0, { phase: "night" })).glow, 44);
    assert.equal(I.plan(ctx("day", 1, { phase: "night", rising: true })).glow, 30);
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("snow") })).glow, 35);
    assert.equal(I.plan(ctx("day", 0, { phase: "night", ...wx("fog") })).glow, 57);
  });
});

describe("the art", () => {
  const A = I.ART, rows = (n, i = 0) => A[n].frames[i], at = (f, x, y) => (f[y] || "")[x] || ".";
  test("sizes and frame counts", () => {
    const want = { revA: [14, 22, 16], revB: [14, 22, 16], kidA: [12, 17, 16], kidB: [12, 17, 16], hammer: [7, 8, 5], leek: [5, 14, 2], squeak: [5, 4, 1],
      balloon: [9, 12, 5], light: [3, 4, 2], pot: [9, 14, 3], bundle: [8, 4, 1], clay: [4, 4, 2], hill: [40, 26, 1], houses: [40, 26, 1], folk: [40, 26, 1], water: [40, 26, 3], lamp: [3, 5, 1], fire: [16, 10, 7] };
    for (const [n, [w, h, k]] of Object.entries(want)) assert.deepEqual([rows(n)[0].length, rows(n).length, A[n].frames.length], [w, h, k], n);
    assert.equal(A.hill.frames.length, 1, "one frame: the figure cannot change");
  });
  test("every hand point is on the figure's grid", () => {
    for (const [H, w, h] of [[I.HAND_A, 14, 22], [I.HAND_K, 12, 17]]) {
      assert.equal(H.length, 16);
      for (const [x, y] of H) assert.ok(x >= 0 && x < w && y >= 0 && y < h);
    }
  });
  test("the fire: rows 0-3 empty in every frame; no lit pixel in the laid heap or the ash; flames are frames 1-3", () => {
    I.FIRE.forEach((f, i) => { for (let y = 0; y < 4; y++) assert.match(f[y], /^\.+$/, `frame ${i} row ${y}`); });
    for (const i of [0, 6]) assert.equal(I.LIT.test(I.FIRE[i].join("")), false, `frame ${i}`);
    for (const i of [1, 2, 3, 4, 5]) assert.equal(I.LIT.test(I.FIRE[i].join("")), true, `frame ${i}`);
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(I.isFlame), [false, true, true, true, false, false, false]);
  });
  test("the hill: row 0 empty; the saint at x 19-21, rows 1-6, of hair, face, cloak and tunic only; the lamb beside him; no halo", () => {
    const h = I.HILL;
    assert.match(h[0], /^\.+$/);
    for (let y = 1; y <= 6; y++) for (let x = 19; x <= 21; x++) assert.match(at(h, x, y), /[.asrb]/, `${x},${y}`);
    assert.ok([1, 2, 3, 4, 5, 6].every((y) => /[asrb]/.test(h[y].slice(19, 22))), "a figure on every row");
    assert.ok(/r/.test(h.slice(3, 6).map((r) => r.slice(19, 22)).join("")), "a red cloak");
    assert.equal(h[5].slice(15, 18), "nnk", "the lamb");
    // no light colour within 2 px of the head (x 20, rows 1-2), the lamb aside
    for (let y = 0; y <= 4; y++) for (let x = 17; x <= 23; x++) if (!(y >= 5 && x <= 17)) assert.doesNotMatch(at(h, x, y), /[yFfn]/, `${x},${y}`);
    assert.doesNotMatch(h.join(""), /[yFf]/, "nothing yellow on the hill at all");
  });
  test("houses, figures and water: nothing on the saint's terrace (rows 0-11, x 13-27)", () => {
    for (const [n, frames] of [["houses", A.houses.frames], ["folk", A.folk.frames], ["water", A.water.frames]]) frames.forEach((f, i) => {
      for (let y = 0; y <= 11; y++) assert.match(f[y].slice(13, 28), /^\.+$/, `${n} ${i} row ${y}`);
    });
  });
  test("the far lights are orange or yellow (a 6 × 8 px blue one reads as a dark pin)", () => {
    assert.deepEqual(A.light.frames.map((f) => f[0][0]), ["O", "y"]);
  });
  test("no red next to green in a balloon, a light or a shirt", () => {
    for (const n of ["balloon", "light"]) A[n].frames.forEach((f, i) => assert.ok(!(/[rd]/.test(f.join("")) && /[eBMmqG]/.test(f.join(""))), `${n} ${i}`));
    for (const n of ["revA", "revB", "kidA", "kidB"]) {
      const P = A[n].pal.P;
      assert.ok(![T.PAL.r, T.PAL.d, T.PAL.e].includes(P), n);
    }
  });
  test("the paper flag is a folded slip of at most 3 × 2 px with no letter marks", () => {
    for (const i of [1, 2]) {
      const f = rows("pot", i), pts = [];
      f.forEach((r, y) => [...r].forEach((c, x) => { if (c === "f" || c === "H") pts.push([x, y]); }));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      assert.ok(Math.max(...xs) - Math.min(...xs) <= 2 && Math.max(...ys) - Math.min(...ys) <= 1, `pot ${i}`);
      assert.doesNotMatch(f.join(""), /k/);
    }
    assert.doesNotMatch(rows("pot", 0).join(""), /[fH]/, "frame 0: no flag yet");
  });
  test("the squeak is two arcs, no note", () => {
    assert.deepEqual(rows("squeak"), [".kkk.", "k.n.k", ".kkk.", "k.n.k"]);
  });
  test("names: no fireworks, rockets, halo, wine, sardines, drink, fireflies, notes or flags", () => {
    const bad = /firework|rocket|fogo-de-artificio|halo|wine|vinho|sardin|drink|firefly|note|flag-pt/i;
    for (const n of [...Object.keys(A), ...Object.keys(I.F), ...Object.keys(I.FIRE_STATES)]) assert.doesNotMatch(n, bad, n);
  });
});
