// Madeiro de Natal (the Christmas log fire of the Beiras): its five days on
// the calendar (the hauls on 22 and 23 December, the pile and the lighting
// on the 24th, the ring on the 25th, embers and ash on the 26th), the scene
// and the pile's frame for every part and phase, the plan in every weather,
// the charred piece's rhythm in a storm, the ring's places, and the sprite
// rules (a low fire inside the pile, a shut church with a small plain cross,
// a jug nobody drinks from).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "madeiro-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, daysToDay: part === "lead" ? 2 : 0, family: "clear", condition: "sunny", band: "cold", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// The six cells of a date: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const DAYS = { lead0: ["lead", { dayIndex: 0, daysToDay: 2 }], lead1: ["lead", { dayIndex: 1, daysToDay: 1 }], day0: ["day", { dayIndex: 0 }], day1: ["day", { dayIndex: 1 }], after: ["after", { dayIndex: 0, daysFromDay: 1 }] };
const cells = (key, extra = {}) => CELLS.map(([phase, rising]) => ctx(DAYS[key][0], { ...DAYS[key][1], phase, rising, ...extra }));

describe("Madeiro de Natal on the calendar", () => {
  test("2027 to 2031: lead-up 22 and 23 Dec, the days 24 and 25 Dec, afterglow 26 Dec; nothing on 21 or 27 Dec", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 21), null, `${y}`);
      assert.deepEqual(beat(y, 12, 22), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 1], `${y}`);
      assert.deepEqual(beat(y, 12, 26), [ID, "after", 0], `${y}`);
      assert.equal(beat(y, 12, 27), null, `${y}`);
    }
  });
  test("the facts: fixed 24-25 Dec, two days before and one after, Portugal, Beira Interior, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 12, 24, 12, 25]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Beira Interior"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Madeiro de Natal");
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-06-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead`), [ID, "lead", 0]);
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day`), [ID, "day", 0]);
    assert.deepEqual(pick(`${ID}:day:1`), [ID, "day", 1]);
    assert.deepEqual(pick(`${ID}:after`), [ID, "after", 0]);
  });
});

describe("the story: a scene and a pile for every date and phase", () => {
  test("the 30 scenes", () => {
    const want = {
      lead0: ["cedo", "sair", "puxar", "puxar", "puxar", "serao"],
      lead1: ["cedo", "sair", "puxar", "puxar", "puxar", "serao"],
      day0: ["guardar", "empilhar", "empilhar", "empilhar", "esperar", "acender"],
      day1: ["vigilia", "aurora", "visita", "alimentar", "roda", "roda"],
      after: ["ultimos", "brasas", "brasas", "cinzas", "cinza", "cinza"],
    };
    for (const [k, w] of Object.entries(want)) assert.deepEqual(cells(k).map(I.sceneOf), w, k);
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null })), "acender", "an unknown rising is the evening");
  });
  test("the pile's frame now (pileAt) and the most a beat raises it to (pileMax)", () => {
    const at = { lead0: [null, null, null, 0, 0, 0], lead1: [0, 0, 0, 1, 1, 1], day0: [1, 1, 2, 2, 3, 3], day1: [7, 7, 7, 7, 7, 8], after: [8, 8, 9, 9, 10, 10] };
    const max = { lead0: [null, null, 0, 0, 0, 0], lead1: [0, 0, 1, 1, 1, 1], day0: [1, 2, 2, 3, 3, 3], day1: [7, 7, 7, 7, 7, 8], after: [8, 8, 9, 10, 10, 10] };
    for (const k of Object.keys(DAYS)) {
      assert.deepEqual(cells(k).map(I.pileAt), at[k], `pileAt ${k}`);
      assert.deepEqual(cells(k).map(I.pileMax), max[k], `pileMax ${k}`);
    }
  });
  test("the pile never goes back, within a date or from one date to the next; a beat never lowers it", () => {
    let last = -1;
    for (const k of Object.keys(DAYS)) for (const c of cells(k)) {
      const f = I.pileAt(c), m = I.pileMax(c);
      if (f == null) { assert.ok(last < 0, k); continue; }
      assert.ok(I.rank(f) >= last, `${k} ${c.phase}: ${f} after ${last}`);
      assert.ok(m >= f, `${k} ${c.phase}`);
      last = I.rank(f);
    }
  });
  test("pileAt is lit only on the 25th and in the first half of the 26th (the 24th is lit by its evening scene)", () => {
    for (const k of Object.keys(DAYS)) cells(k).forEach((c, i) => {
      const f = I.pileAt(c), lit = f != null && I.LIT.test(I.PILHA[f].join(""));
      assert.equal(lit, k === "day1" || (k === "after" && i <= 3), `${k} ${i}`);
    });
  });
  test("the jug stands from dusk on the 24th and all the 25th, never before or after", () => {
    for (const k of Object.keys(DAYS)) cells(k).forEach((c, i) => assert.equal(I.jugAt(c), k === "day1" || (k === "day0" && i >= 4), `${k} ${i}`));
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const k of Object.keys(DAYS)) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const c of cells(k, { band, ...wx(f) })) all.push([k, c]);
  test("storm and exceptional: no flames, no stool, no cheer, nothing scattered, the short scene; everywhere else the full story", () => {
    for (const [k, c] of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      assert.deepEqual([p.flames, p.cheer, p.scatter, p.short], [!wild, !wild, !wild, wild], `${k} ${c.family}`);
      if (wild) assert.equal(p.sit, false);
      assert.equal(p.stopN, wild ? 0 : c.band === "warm" || c.band === "hot" ? 2 : 1, `${k} ${c.family} ${c.band}`);
    }
  });
  test("two tries at the lighting only in rain and snow; the stool stays home in rain, storm and exceptional weather", () => {
    for (const [, c] of all) {
      const p = I.plan(c);
      assert.equal(p.tries, c.family === "rain" || c.family === "snow" ? 2 : 1, c.family);
      assert.equal(p.sit, !["rain", "storm", "exceptional"].includes(c.family), c.family);
      if (!p.sit) assert.equal(p.wrap, false);
    }
  });
  test("the fire's scale (0.85 warm, 0.7 hot) and how far back people stand by band (0 in snow)", () => {
    const back = { freezing: 0, cold: 0, cool: 4, mild: 8, warm: 14, hot: 20 }, scale = { warm: 0.85, hot: 0.7 };
    for (const [, c] of all) {
      const p = I.plan(c);
      assert.equal(p.scale, scale[c.band] || 1, c.band);
      assert.equal(p.back, c.family === "snow" ? 0 : back[c.band], `${c.family} ${c.band}`);
      assert.equal(p.palms, c.band !== "warm" && c.band !== "hot");
    }
  });
  test("the charred piece only in a storm on the 25th and the 26th", () => {
    for (const [k, c] of all) assert.equal(I.brandDue(c, {}), c.family === "storm" && (k === "day1" || k === "after"), `${k} ${c.family}`);
  });
  test("brandDue's rhythm: first in the window, then every third sequence, two at most; never on the lead-up or the 24th", () => {
    const c = ctx("day", { dayIndex: 1, ...wx("storm") });
    assert.deepEqual([null, 0, 1, 2, 3].map((n) => I.brandDue(c, { sinceBrand: n })), [true, false, false, false, true]);
    assert.equal(I.brandDue(c, { sinceBrand: 5, nBrands: 2 }), false);
    for (const k of ["lead0", "lead1", "day0"]) for (const x of cells(k, wx("storm"))) assert.equal(I.brandDue(x, {}), false, k);
  });
  test("the glow: 80 by day, 120 at dusk and night; less in rain, more in fog (130 at most); 80 in the heat", () => {
    assert.deepEqual(["morning", "dusk", "night"].map((phase) => I.glowOf(ctx("day", { phase }))), [80, 120, 120]);
    assert.equal(I.glowOf(ctx("day", { phase: "night", ...wx("rain") })), 96);
    assert.equal(I.glowOf(ctx("day", { phase: "night", ...wx("fog") })), 130);
    assert.equal(I.glowOf(ctx("day", { phase: "morning", ...wx("fog") })), 96);
    assert.equal(I.glowOf(ctx("day", { phase: "night", band: "hot" })), 80);
  });
  test("the sky look: a palm out in rain, storm, snow and exceptional weather; palms back to the fire in the cold; else a nod", () => {
    for (const f of Object.keys(FAMILIES)) for (const band of BANDS) {
      const want = ["rain", "storm", "snow", "exceptional"].includes(f) ? "palm" : band === "freezing" || band === "cold" ? "warm" : "nod";
      assert.equal(I.skyLook(ctx("day", { band, ...wx(f) })), want, `${f} ${band}`);
    }
  });
});

describe("the ring", () => {
  test("ringFor: 2, 3, 4, 5 people by the card's width; one more in a frost, six at most", () => {
    assert.deepEqual([200, 259, 260, 339, 340, 459, 460, 900].map((w) => I.ringFor(w, "cold")), [2, 2, 3, 3, 4, 4, 5, 5]);
    assert.deepEqual([200, 340, 900].map((w) => I.ringFor(w, "freezing")), [3, 5, 6]);
  });
  test("ringAt: every place at least 46 px (plus back) from the pile's centre and on the leg; both sides, or only the windward one", () => {
    for (const back of [0, 4, 14, 20]) for (const [lo, hi] of [[0, 600], [150, 600], [0, 340], [260, 340]]) for (const n of [1, 2, 3, 6]) {
      const xs = I.ringAt(300, lo, hi, n, back, 1);
      assert.ok(xs.length <= n);
      for (const x of xs) { assert.ok(Math.abs(x - 300) >= 46 + back); assert.ok(x >= lo && x <= hi); }
      for (const x of I.ringAt(300, lo, hi, n, back, 1, true)) assert.ok(x < 300, "windy: all on the left of the smoke");
    }
    assert.deepEqual(I.ringAt(300, 0, 600, 4, 0, -1), [254, 346, 226, 374]);
  });
  test("ringAt: neighbours on one side stand at least 28 px apart (a figure is 24 to 28 px wide)", () => {
    for (const back of [0, 4, 14, 20]) for (const windy of [false, true]) for (const side of [-1, 1]) {
      const xs = I.ringAt(300, 0, 900, 6, back, 1, windy);
      const one = xs.filter((x) => Math.sign(x - 300) === side).sort((a, b) => a - b);
      for (let i = 1; i < one.length; i++) assert.ok(one[i] - one[i - 1] >= 28, `${back} ${windy} ${one}`);
    }
  });
});

describe("the art", () => {
  const A = I.ART, chars = (rows) => rows.join("");
  test("sizes and frame counts", () => {
    const want = {
      mocoA: [14, 22, 13], mocoB: [14, 22, 13], puxaA: [14, 22, 13], puxaB: [14, 22, 13], velho: [14, 21, 12], mulher: [14, 21, 12], crianca: [12, 17, 12],
      empurra: [14, 22, 13], carro: [34, 14, 7], carroRaiz: [34, 14, 7], carroVazio: [34, 14, 7], pilha: [34, 24, 11], igreja: [30, 30, 3],
      toro: [10, 4, 2], jarro: [6, 8, 1], vasilha: [9, 8, 4], ticao: [8, 4, 2], manta: [8, 5, 1], dlim: [5, 5, 1],
    };
    for (const [n, [w, h, k]] of Object.entries(want)) {
      assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
      for (const f of A[n].frames) for (const r of f) assert.equal(r.length, w, n);
    }
  });
  test("the pile: no lit pixel in the wood, the laid pile or the ash; none in rows 0-7 of any frame; nothing burns above the pile's outline", () => {
    const LITX = /[EFX]/;
    I.PILHA.forEach((f, i) => {
      if ([0, 1, 2, 3, 10].includes(i)) assert.ok(!LITX.test(chars(f)), `frame ${i}`);
      for (let y = 0; y < 8; y++) assert.ok(!LITX.test(f[y]), `frame ${i} row ${y}`);
      for (let y = 0; y < f.length; y++) for (let x = 0; x < f[y].length; x++) if (LITX.test(f[y][x])) {
        let above = false;
        for (let yy = 0; yy < y && !above; yy++) for (const xx of [x - 1, x, x + 1]) if (f[yy][xx] && f[yy][xx] !== "." && !LITX.test(f[yy][xx])) above = true;
        assert.ok(above, `frame ${i}: (${x}, ${y}) burns above the pile`);
      }
    });
    assert.deepEqual(I.PILHA.map((f) => I.LIT.test(chars(f))), [false, false, false, false, true, true, true, true, true, true, false]);
    assert.deepEqual(I.PILE_STATES, { build0: 0, build1: 1, build2: 2, laid: 3, flames: [4, 3], embers: 7, bed: 8, dying: 9, ash: 10 });
  });
  test("the church: shut and unlit in every frame; nothing above the bell arch but a small plain cross", () => {
    const [f0, ...rest] = I.IGREJA;
    for (const f of I.IGREJA) {
      assert.ok(!/[EFXynw]/.test(chars(f)), "no lit window, no warm light");
      for (let y = 17; y <= 25; y++) assert.equal(f[y].slice(12, 18), f0[y].slice(12, 18), `the door, row ${y}`);
      const top = f.slice(0, 5).join("").replace(/\./g, "");
      assert.match(top, /^M+$/, "the cross is stone");
      assert.ok(top.length <= 14, "small");
      for (let y = 0; y < 5; y++) for (let x = 0; x < 30; x++) if (f[y][x] !== ".") assert.ok(x >= 12 && x <= 17, `(${x}, ${y})`);
    }
    assert.ok(rest.every((f) => chars(f) !== chars(f0)), "the bell swings");
  });
  test("the ember colours only in the pile, the pan of embers and the warm charred piece; no red and no dark red anywhere", () => {
    for (const [n, d] of Object.entries(A)) d.frames.forEach((f, i) => {
      const ok = n === "pilha" || (n === "vasilha" && i === 1) || (n === "ticao" && i === 0);
      if (!ok) assert.ok(!/[EFX]/.test(chars(f)), `${n} ${i}`);
      assert.ok(!/[rd]/.test(chars(f)), `${n} ${i}`);
    });
  });
  test("names: nothing drunk, nothing of the mass, no tree, gifts, stars or fireworks", () => {
    const bad = /drink|beber|copo|cup|glass|priest|padre|missa|cross|cruz|tree|arvore|gift|prenda|santa|star|firework|rocket|spark|flag|uniform/i;
    for (const n of Object.keys(A)) assert.ok(!bad.test(n), n);
    for (const [k, t] of Object.entries(I.POSE)) for (const n of Object.keys(t)) assert.ok(!bad.test(n), `${k}.${n}`);
    for (const n of Object.keys(I.PILE_STATES)) assert.ok(!bad.test(n), n);
    assert.equal(A.jarro.frames.length, 1);
  });
  test("the cast: eyes found for the shades (none on the bend frames and the sleeping child); the loaded carts carry wood in every frame, the empty one nothing", () => {
    assert.ok(I.MOCO.every((f, i) => i === 7 || I.eyesOf(f)));
    assert.equal(I.eyesOf(I.KID[10]), null);
    for (const sheet of [A.carro.frames, A.carroRaiz.frames]) sheet.forEach((f, i) => assert.ok(/f/.test(chars(f)), `loaded frame ${i}`));
    A.carroVazio.frames.forEach((f, i) => assert.ok(!/[Cf]/.test(chars(f)), `empty frame ${i}`));
  });
  test("the old man on his stool stays seated for the palms and the sky look (frames 8 to 10)", () => {
    for (const k of ["palm", "sky", "bend"]) assert.ok(I.pz({ kind: "velho", st: 8 }, k) >= 8, k);
    assert.deepEqual(["palm", "sky"].map((k) => I.pz({ kind: "velho", st: 6 }, k)), [7, 11]);
  });
});
