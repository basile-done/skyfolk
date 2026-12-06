// A Festa (Christmas in Madeira): its seven days on the calendar (cocoa on
// the church steps before dawn on 22-24 December, the night market of the
// 23rd, the stepped nativity at home, the visits with a covered dish from the
// 26th to the 28th), the scene for every date, phase and sequence, what
// stands when, the plan in every weather, and the sprite rules (the Child
// small, still and the same in every frame; a church that is not the
// Madeiro's; steady lights; nothing drunk, no fireworks, no broom).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "a-festa-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const wx = (family) => ({ family, condition: FAMILIES[family] });
// the six cells of a date: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const DAYS = {
  lead0: ["lead", { dayIndex: 0, daysToDay: 2 }], lead1: ["lead", { dayIndex: 1, daysToDay: 1 }],
  day0: ["day", { dayIndex: 0 }], day1: ["day", { dayIndex: 1 }], day2: ["day", { dayIndex: 2 }],
  after0: ["after", { dayIndex: 0, daysFromDay: 1 }], after1: ["after", { dayIndex: 1, daysFromDay: 2 }],
};
const cells = (key, extra = {}) => CELLS.map(([phase, rising]) => ctx(DAYS[key][0], { ...DAYS[key][1], phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("A Festa on the calendar", () => {
  test("2027 to 2031: lead-up 22-23 Dec, the days 24-26 Dec, afterglow 27-28 Dec; nothing on 21 or 29 Dec", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 21), null, `${y}`);
      assert.deepEqual(beat(y, 12, 22), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 1]);
      for (const [d, i] of [[24, 0], [25, 1], [26, 2]]) assert.deepEqual(beat(y, 12, d), [ID, "day", i]);
      assert.deepEqual(beat(y, 12, 27), [ID, "after", 0]);
      assert.deepEqual(beat(y, 12, 28), [ID, "after", 1]);
      assert.equal(beat(y, 12, 29), null, `${y}`);
    }
  });
  test("the facts: fixed 24-26 Dec, two days before and two after, Portugal, Madeira, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 12, 24, 12, 26]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 2]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Madeira"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "A Festa");
  });
  test("seasonal_preview picks each part", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-06-01" } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(pick(`${ID}:lead:1`), [ID, "lead", 1]);
    assert.deepEqual(pick(`${ID}:day:2`), [ID, "day", 2]);
    assert.deepEqual(pick(`${ID}:after:1`), [ID, "after", 1]);
  });
});

describe("the story", () => {
  const WANT = {
    lead0: [["caminho", "cacau"], "cacau", ["regresso", "cuidar"], "montar", "montar", "serao"],
    lead1: [["caminho", "cacau"], "cacau", ["regresso", "montar"], "mercado", "mercado", "mercado"],
    day0: [["mercado", "cacau"], "cacau", ["regresso", "enfeitar"], ["enfeitar", "cuidar"], "acender", "serao"],
    day1: ["vigia", "espreitar", "festa", "festa", "acender", "serao"],
    day2: ["vigia", "sair", "visita", "visita", "visita", ["visita", "serao"]],
    after0: ["vigia", "sair", "visita", "visita", "acender", "serao"],
    after1: ["vigia", "cuidar", "visita", "visita", "visita", ["visita", "serao"]],
  };
  test("the scene for every date, phase and both sequence parities", () => {
    for (const [k, w] of Object.entries(WANT)) for (const seq of [0, 1, 2, 3]) {
      assert.deepEqual(cells(k).map((c) => I.sceneOf(c, seq)), w.map((v) => (Array.isArray(v) ? v[seq % 2] : v)), `${k} ${seq}`);
    }
    assert.equal(I.sceneOf(ctx("day", { phase: "night", rising: null })), "serao", "an unknown rising is the evening");
  });
  test("the cocoa only before dawn on the lead-up and the 24th; the market only on the 23rd and the 24th's small hours; visits only from the 26th; no broom anywhere", () => {
    for (const k of Object.keys(DAYS)) for (const seq of [0, 1]) cells(k).forEach((c, i) => {
      const s = I.sceneOf(c, seq);
      if (s === "cacau" || s === "caminho") assert.ok(["lead0", "lead1", "day0"].includes(k) && i <= 1, `${k} ${i}`);
      if (s === "mercado") assert.ok((k === "lead1" && i >= 3) || (k === "day0" && i === 0), `${k} ${i}`);
      if (s === "visita") assert.ok(["day2", "after0", "after1"].includes(k), k);
    });
    const names = Object.values(I.TABLE).flat(2).join(" ");
    assert.doesNotMatch(names, /varrer|vassoura|armario|broom/);
    assert.deepEqual(I.plan(cells("after1")[3]).dish, true, "the afterglow closes with the covered dish");
  });
  test("what stands: the nativity always; the church to the 24th; the stall from the 22nd's afternoon to the 24th's morning; the neighbours' nativity from the 26th", () => {
    for (const k of Object.keys(DAYS)) cells(k).forEach((c, i) => {
      const s = I.standing(c), n = Object.keys(DAYS).indexOf(k) * 6 + i;
      assert.ok(s.includes("lapinha"));
      assert.equal(s.includes("adro"), n < 18, `adro ${k} ${i}`);
      assert.equal(s.includes("barraca"), n >= 3 && n <= 14, `barraca ${k} ${i}`);
      assert.equal(s.includes("luzes"), s.includes("barraca"));
      assert.equal(s.includes("lapinha2"), n >= 24, `lapinha2 ${k} ${i}`);
    });
  });
  test("the frame tables: the nativity dressed from the 24th's morning, lit at dusk, night and in fog; the stall; the lights; the door; the plate", () => {
    for (const k of Object.keys(DAYS)) for (const f of Object.keys(FAMILIES)) cells(k, wx(f)).forEach((c, i) => {
      const n = Object.keys(DAYS).indexOf(k) * 6 + i, lit = c.phase === "dusk" || c.phase === "night" || f === "fog";
      assert.equal(I.lapinhaAt(c), (n >= 14 ? 2 : 0) + (lit ? 1 : 0), `${k} ${i} ${f}`);
      assert.equal(I.lightsOn(c), lit);
      assert.equal(I.doorLit(c), c.phase === "night" || c.phase === "dawn" || f === "fog" ? 1 : 0);
    });
    const stall = { lead0: [null, null, null, 0, 1, 1], lead1: [1, 1, 1, 2, 2, 2], day0: [3, 4, 4, null, null, null] };
    for (const [k, w] of Object.entries(stall)) assert.deepEqual(cells(k).map((c) => I.stallAt(c)), w, k);
    assert.equal(I.stallAt(cells("lead0")[3], { crate: true }), 1, "after the first crate");
    assert.equal(I.stallAt(cells("lead1")[2], { carry: true }), 2, "after the flowers come");
    assert.deepEqual(Object.keys(DAYS).map((k) => I.plateAt(cells(k)[2])), [0, 0, 0, 0, 0, 1, 2]);
  });
  test("the steps: places never inside the doorway, closer in the wet and the frost", () => {
    assert.deepEqual(I.stepSpots(5), [-18, 18, -34, 34, -50]);
    assert.deepEqual(I.stepSpots(6, true), [-18, 18, -34, 34]);
    assert.deepEqual(I.stepSpots(4, false, 4), [-18, 18, -30, 30]);
    for (const n of [1, 3, 5, 6]) for (const x of I.stepSpots(n)) assert.ok(Math.abs(x) >= 14);
  });
  test("every scene in the table is played, and every scene played is in the table", () => {
    const names = new Set(Object.values(I.TABLE).flat(2));
    assert.deepEqual([...names].filter((n) => typeof I.SCENES[n] !== "function"), []);
    assert.deepEqual(Object.keys(I.SCENES).filter((n) => !names.has(n)), []);
  });
  test("nobody nearer than 16 px to a side of a nativity (46 px from its centre); the market asks a wide card first", () => {
    assert.ok(I.MIN.casa >= 44 && I.MIN.casa2 >= 44 && I.STAND >= 46);
    assert.deepEqual(I.WIDE.feira, [280, 150]);
  });
  test("the market in the wet: one shopper", () => {
    for (const f of ["rain", "storm"]) assert.equal(I.plan(cells("lead1", wx(f))[5]).shoppers, 1, f);
    assert.equal(I.plan(cells("lead1")[5]).shoppers, 2);
  });
  test("the cast on the steps grows to the ninth dawn: three, four, five; one fewer in the wet", () => {
    assert.deepEqual(["lead0", "lead1", "day0"].map((k) => I.plan(cells(k)[1]).n), [3, 4, 5]);
    assert.deepEqual(["lead0", "lead1", "day0"].map((k) => I.plan(cells(k, wx("rain"))[1]).n), [2, 3, 4]);
  });
});

describe("weather and temperature", () => {
  const all = [];
  for (const k of Object.keys(DAYS)) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const c of cells(k, { band, ...wx(f) })) all.push([k, c]);
  test("plan never throws and always names a scene", () => {
    for (const [k, c] of all) for (const seq of [0, 1, 7]) { const p = I.plan(c, seq); assert.ok(p.scene, `${k} ${c.phase}`); }
  });
  test("rain and storm: the guitar stays slung and is never strummed; the tune is 3 s in a storm and exceptional weather, else 5 to 8 s", () => {
    for (const [, c] of all) for (const seq of [0, 1, 2, 3]) {
      const p = I.plan(c, seq), wet = c.family === "rain" || c.family === "storm", wild = c.family === "storm" || c.family === "exceptional";
      assert.equal(p.slung, wet); assert.equal(p.strum, !wet);
      assert.equal(p.tune, wild ? 3000 : 5000 + seq * 1000);
      assert.equal(p.dance, !wild);
    }
  });
  test("steam: none in the heat, twice as often in the cold, only at first when warm; the frost lifts the mugs together and stands closer", () => {
    for (const [, c] of all) {
      const p = I.plan(c);
      assert.equal(p.steam, { hot: 0, freezing: 900, cold: 900 }[c.band] ?? 1600);
      assert.equal(p.steamFor < 1e9, c.band === "warm");
      assert.equal(p.together, c.band === "freezing");
      assert.equal(p.close, c.band === "freezing" ? 4 : 0);
    }
  });
  test("the sky look: a palm out in rain, storm, snow and exceptional weather, else a nod", () => {
    for (const f of Object.keys(FAMILIES)) assert.equal(I.skyLook(ctx("day", wx(f))), ["rain", "storm", "snow", "exceptional"].includes(f) ? "palm" : "nod");
  });
});

describe("the art", () => {
  const A = I.ART;
  test("every sheet: frames of one size, palettes for every pixel", () => {
    for (const [n, d] of Object.entries(A)) {
      const w = d.frames[0][0].length, h = d.frames[0].length;
      for (const f of d.frames) { assert.equal(f.length, h, n); for (const r of f) assert.equal(r.length, w, n); }
      for (const f of d.frames) for (const ch of new Set(chars(f))) if (ch !== ".") assert.ok(d.pal[ch], `${n}: ${ch}`);
    }
    const want = { homemA: [14, 22, 14], mulherA: [14, 21, 15], crianca: [12, 17, 14], lapinha: [29, 30, 4], igreja: [40, 36, 2], barraca: [34, 26, 5], luzes: [32, 22, 2] };
    for (const [n, [w, h, k]] of Object.entries(want)) assert.deepEqual([A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length], [w, h, k], n);
    for (const n of ["homemA", "homemB", "homemC"]) assert.equal(A[n].frames, I.HOMEM.frames);
    for (const n of ["mulherA", "mulherB"]) assert.equal(A[n].frames, I.MULHER.frames);
  });
  test("the Child: the same 15 pixels and the two clear rows above him in all four frames; the only skin in the sprite; nothing bright touches him; the lamps far below", () => {
    const { x, y, w, h } = I.CHILD, block = (f) => f.slice(y - 2, y + h).map((r) => r.slice(x, x + w));
    const b0 = block(I.LAPINHA[0]);
    assert.deepEqual(b0.slice(0, 2), ["...", "..."]);
    assert.ok(!chars(b0.slice(2)).includes("."), "a solid 3 x 5 figure");
    for (const f of I.LAPINHA) {
      assert.deepEqual(block(f), b0);
      for (let yy = 0; yy < f.length; yy++) for (let xx = 0; xx < f[0].length; xx++) {
        const inside = xx >= x && xx < x + w && yy >= y && yy < y + h;
        if (f[yy][xx] === "s") assert.ok(inside, `skin at ${xx},${yy}`);
        const near = xx >= x - 1 && xx <= x + w && yy >= y - 1 && yy <= y + h;
        if (near && !inside) assert.doesNotMatch(f[yy][xx], /[yFfn]/, `${xx},${yy}`);
      }
    }
    for (const [wx0, wy] of I.WICKS) assert.ok(Math.abs(wx0 - (x + 1)) >= 6 && wy - (y + h) >= 5);
  });
  test("the nativity's frames differ only in the wicks, the blooms and the tangerines", () => {
    const [f0, f1, f2, f3] = I.LAPINHA;
    const diff = (a, b) => { const o = []; a.forEach((r, yy) => [...r].forEach((c, xx) => { if (c !== b[yy][xx]) o.push(b[yy][xx]); })); return o; };
    assert.ok(diff(f0, f1).every((c) => /[Ff]/.test(c)));
    assert.ok(diff(f0, f2).every((c) => /[riynOQ]/.test(c)));
    assert.deepEqual(diff(f2, f3).sort(), diff(f0, f1).sort());
  });
  test("the church: two frames that differ only inside the doorway; no skin; a small plain stone cross; not the Madeiro's grey bell front", () => {
    const [c0, c1] = I.IGREJA;
    c0.forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch !== c1[yy][xx]) assert.ok(xx >= 12 && xx <= 17 && yy >= 20 && yy <= 29, `${xx},${yy}`); }));
    for (const f of I.IGREJA) assert.ok(!f.join("").includes("s"));
    const top = c0.slice(0, 5).map((r) => r.slice(10, 21)).join("").replace(/\./g, "");
    assert.match(top, /^Z+$/); assert.ok(top.length <= 12);
    assert.ok(chars(c0).split("W").length > 300, "whitewashed");
    const md = T.season("madeiro-pt").internals.IGREJA;
    assert.notDeepEqual([md[0].length, md[0][0].length], [c0.length, c0[0].length]);
  });
  test("lights: the lit colours only in the bulbs' lit frame, the lit doorway and the nativity's wicks", () => {
    for (const [n, d] of Object.entries(A)) d.frames.forEach((f, i) => {
      const ok = (n === "luzes" && i === 1) || (n === "igreja" && i === 1) || (n === "lapinha" && i % 2 === 1);
      assert.equal(/[Ff]/.test(chars(f)), ok, `${n} ${i}`);
    });
    const [l0, l1] = I.LUZES;
    l0.forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch !== l1[yy][xx]) assert.match(l1[yy][xx], /[Ff]/); }));
  });
  test("names: nothing drunk, nothing of the mass, no fireworks, no broom", () => {
    const bad = /fogo|firework|rocket|foguete|vinho|wine|licor|poncha|glass|copo|padre|priest|missa|mass|sino|bell|altar|vassoura|broom|armario/i;
    for (const n of Object.keys(A)) assert.ok(!bad.test(n), n);
    for (const t of Object.values(I.POSE)) for (const n of Object.keys(t)) assert.ok(!bad.test(n), n);
  });
});

// The walk home (and setting out): never across a nativity. Its card is left
// out of the route, but a nativity on a card right under another stands
// across that card's top (a run in the browser caught the three walking
// along it, over the Child).
describe("the walk home keeps clear of the nativities", () => {
  const lap = { x: 135, y: 344, w: 62, h: 64 }, leg = (x0, x1, y) => ({ c: {}, x0, x1, y });
  test("along the card above, over the nativity: crossing; well above it or beside it: clear", () => {
    assert.equal(I.crossesLap([leg(28, 126, 254), leg(147, 241, 358)], lap), true, "the run caught in the browser");
    assert.equal(I.crossesLap([leg(28, 126, 254), leg(300, 500, 254)], lap), false, "on to a card beside, at the same height");
    assert.equal(I.crossesLap([leg(28, 126, 254), leg(300, 500, 358)], lap), true, "the hop down to it passes its columns");
    assert.equal(I.crossesLap([leg(28, 300, 150)], lap), false, "well above it");
    assert.equal(I.crossesLap([leg(28, 300, 600)], lap), false, "on a card far below it");
  });
  test("a hop over it, the drop-in through it, the hop off at the end over it", () => {
    assert.equal(I.crossesLap([leg(20, 100, 400), leg(240, 400, 400)], lap), true, "a hop across it");
    assert.equal(I.crossesLap([leg(20, 60, 400), leg(300, 400, 400)], { ...lap, y: 100 }), false, "a hop well under a box high up");
    assert.equal(I.crossesLap([leg(150, 400, 700)], lap), true, "dropped in through its column");
    assert.equal(I.crossesLap([leg(20, 100, 400)], lap), true, "the hop off the end, 54 px on, over it");
    assert.equal(I.crossesLap([leg(100, 20, 400)], lap), false, "the hop off the other way");
    assert.equal(I.crossesLap(null, lap), false);
    assert.equal(I.crossesLap([leg(20, 100, 400)], null), false, "no nativity");
  });
});
