// Lazarice of Sirinićka Župa: the day on the calendar (one main day, Orthodox
// Easter − 8, nothing before or after), its facts, the scene each phase
// plays, what the weather changes, and the sprite and content rules (red at
// the waist of a white costume, plain eggs, no blue, the basket filling).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "lazarice-rs";
const S = T.season(ID);
const I = S.internals;
const { plan, sceneOf, SCENES, CAST, SPOTS, GATE_SIDE, PORCH, SPOT, yardCards, BASKETS, ART, LZ_PAL, FR, YW, YH, girlFrame, yardFrame, basketFrame, bowlFrame, dressFrame } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const COND = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (phase, o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase, rising: phase === "night" ? false : ["dawn", "morning"].includes(phase), part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, ...o });
const CELLS = [["ready", "night", true], ["dress", "dawn", true], ["round", "morning", true], ["onward", "afternoon", false], ["home", "dusk", false], ["rest", "night", false], ["rest", "night", null]];
const used = (frames) => new Set(frames.flat().join(""));

describe("lazarice-rs on the calendar", () => {
  test("one main day, Lazarus Saturday, 2027–2031 as the research gives them; nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 4, 24], [2028, 4, 8], [2029, 3, 31], [2030, 4, 20], [2031, 4, 5]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.DAY.date(T.DAY.num(y, m, d)).getUTCDay(), 6, `${y}: a Saturday`);
      for (const off of [-1, 1]) {
        const t = T.DAY.date(T.DAY.num(y, m, d) + off);
        assert.equal(beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()), null, `${y} ${off}`);
      }
    }
  });
  test("its facts: the rule, one day, a regional holiday in the Serbian calendar, its other names", () => {
    assert.equal(S.name, "Lazarice");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Sirinićka Župa"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(T.factsOf(S).date, ["orthodoxEaster", -8, 1]);
    assert.deepEqual(S.aka, ["Лазарице", "Lazareva subota"]);
  });
});

describe("lazarice-rs: the scene of each phase", () => {
  test("small hours, dawn, morning, afternoon, dusk, evening: in every weather and band", () => {
    for (const [want, phase, rising] of CELLS) for (const family of FAMILIES) for (const band of BANDS) {
      const c = ctx(phase, { rising, family, condition: COND[family], band });
      assert.equal(sceneOf(c), want, `${phase} ${rising} ${family} ${band}`);
      assert.equal(plan(c).scene, want);
    }
    assert.deepEqual([...new Set(CELLS.map(([s]) => s))], SCENES);
  });
  test("the girls sing to a host by day; no girl is outdoors in the dark", () => {
    assert.deepEqual(CAST.round, ["a", "s1", "s2", "b", "host"]);
    assert.deepEqual(CAST.onward, CAST.round);
    assert.deepEqual(CAST.ready, ["mother"]);
    assert.deepEqual(CAST.dress.slice(0, 2), ["mother", "daughter"]);
    assert.deepEqual(CAST.rest, ["mother"]);
    assert.ok(CAST.home.includes("mother"), "someone waits at dusk");
    assert.equal(plan(ctx("night", { rising: true })).basket, null);
  });
  test("the basket fills on the round and is emptied into the bowl at dusk; the eggs wait there in the evening", () => {
    assert.deepEqual(plan(ctx("morning")).basket, BASKETS.round);
    assert.ok(BASKETS.onward[0] >= BASKETS.round[1], "the afternoon starts fuller");
    assert.deepEqual(plan(ctx("dusk")).basket, BASKETS.home);
    assert.equal(BASKETS.home[0], BASKETS.onward[1], "dusk brings what the afternoon gathered");
    assert.equal(plan(ctx("dusk")).bowl, 0);
    assert.equal(plan(ctx("night")).bowl, 2);
    assert.equal(plan(ctx("morning")).bowl, null);
  });
  test("the weather: under the porch and no passing in rain and storm; a short song; wind, blossom, snow, breath, the lamp", () => {
    for (const family of FAMILIES) {
      const p = plan(ctx("morning", { family, condition: COND[family] }));
      assert.equal(p.wet, family === "rain" || family === "storm", family);
      assert.equal(p.pass, !["rain", "storm", "exceptional"].includes(family), family);
      assert.equal(p.spots, p.wet ? "porch" : p.pass ? "pass" : "open", family);
      assert.equal(p.song < 3000, ["rain", "storm", "exceptional"].includes(family), family);
      assert.equal(plan(ctx("dusk", { family, condition: COND[family] })).spots, "home", family);
      assert.equal(p.blossom, family === "clear" || family === "partly", family);
      assert.equal(p.snow, family === "snow", family);
      assert.equal(p.lit, family === "fog" || family === "storm", family);
    }
    assert.ok(plan(ctx("morning", { family: "storm", condition: "lightning-rainy" })).speed > plan(ctx("morning")).speed);
    assert.ok(plan(ctx("morning", { band: "hot" })).speed < plan(ctx("morning")).speed);
    assert.equal(plan(ctx("morning", { condition: "windy", family: "partly" })).wind, true);
    assert.equal(plan(ctx("morning")).wind, false);
    assert.equal(plan(ctx("morning", { band: "freezing" })).breath, true);
    for (const phase of ["night", "dusk"]) assert.equal(plan(ctx(phase)).lit, true, phase);
    assert.equal(plan(ctx("afternoon", { band: "mild" })).pass, false, "the passing is the morning's small beat");
  });
  test("the places are inside the yard, no two in a scene closer than 9; the porch ones under its roof", () => {
    const sets = { ...SPOTS, across: { ...SPOTS.pass, ...GATE_SIDE } };
    for (const [name, set] of Object.entries(sets)) {
      const xs = Object.values(set).sort((a, b) => a - b);
      for (const x of xs) assert.ok(x >= I.GATE_X && x < YW - 8, `${name} ${x}`);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 9, `${name}: ${xs}`);
    }
    for (const who of ["a", "s1", "s2", "b"]) assert.ok(SPOTS.porch[who] - 6 >= PORCH[0] && SPOTS.porch[who] + 6 <= PORCH[1], who);
  });
  test("the small girls pass between the older two: on one side of both, then on the other", () => {
    const { a, b, s1, s2 } = SPOTS.pass;
    assert.ok(a < b && Math.min(s1, s2) > b && Math.max(GATE_SIDE.s1, GATE_SIDE.s2) < a);
    assert.equal(plan(ctx("afternoon")).pass, false, "the morning's only");
  });
  test("the yard's cards: never one too low or too narrow for it; the least covered first; a much worse second is left out", () => {
    const card = (o) => ({ el: {}, l: 0, left: 0, width: 200, r: 200, top: 300, height: 56, room: 200, free: 200, ink: [], ...o });
    const ink = (h) => [{ l: 0, r: 200, t: 300 - h, b: 300, k: 1 }];
    const low = card({ room: SPOT.up - 3 }), narrow = card({ width: I.MIN_W - 1 }), clear = card(), some = card({ ink: ink(20) }), more = card({ ink: ink(22) }), full = card({ ink: ink(70) });
    globalThis.innerHeight = 800;
    try {
      assert.deepEqual(yardCards([low, narrow]), []);
      assert.deepEqual(yardCards([low, some, clear]), [clear]);
      assert.deepEqual(yardCards([full, more, some]), [some, more]);
      assert.deepEqual(yardCards([full, some]), [some]);
    } finally { delete globalThis.innerHeight; }
  });
});

describe("lazarice-rs: sprites and content", () => {
  test("sizes and frame counts", () => {
    for (const k of ["big", "bigWind", "bare", "sashed", "sashedWind"]) for (const f of ART[k].frames) assert.deepEqual([f.length, f[0].length], [20, 12], k);
    for (const k of ["small", "smallWind"]) for (const f of ART[k].frames) assert.deepEqual([f.length, f[0].length], [15, 10], k);
    for (const k of ["big", "small", "host", "mother"]) assert.equal(ART[k].frames.length, 9, k);
    for (const f of ART.host.frames) assert.deepEqual([f.length, f[0].length], [23, 13]);
    assert.equal(ART.yard.frames.length, 8);
    for (const f of ART.yard.frames) assert.deepEqual([f.length, f[0].length], [YH, YW]);
    assert.equal(ART.basket.frames.length, 8);
  });
  test("every character of every sprite has a colour", () => {
    for (const [k, a] of Object.entries(ART)) for (const ch of used(a.frames)) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
  test("the costume: white with red at the waist and a headscarf, on every frame", () => {
    for (const size of ["big", "small"]) for (let f = 0; f < 9; f++) {
      const g = girlFrame(size, f), waist = size === "big" ? 12 : 9;
      assert.ok(g[waist].includes("RRRR"), `${size} ${f}: the red`);
      assert.ok(g[waist - 1].includes("w") && g[waist + 3].includes("w"), `${size} ${f}: white above and below`);
      assert.ok(g[0].includes("C"), `${size} ${f}: the headscarf`);
    }
    const bare = girlFrame("big", FR.stand, { scarf: false, sash: false }), sashed = girlFrame("big", FR.stand, { scarf: false });
    assert.ok(!bare[12].includes("R") && sashed[12].includes("R"), "the red is tied on at dawn");
    assert.ok(!bare[0].includes("C"));
  });
  test("singing opens the mouth; the wind streams the red behind", () => {
    const n = (g, c) => g.join("").split(c).length - 1;
    assert.ok(n(girlFrame("big", FR.sing), "D") > n(girlFrame("big", FR.stand), "D"));
    assert.ok(girlFrame("big", FR.stand, { wind: true })[12].startsWith("R"));
    assert.ok(!girlFrame("big", FR.stand)[12].startsWith("R"));
    for (const f of ART.sashedWind.frames) assert.ok(f[12].startsWith("R"), "the daughter's too, as soon as it is tied on");
  });
  test("the eggs are plain: white and their shade only, in the hand and in the bowl", () => {
    assert.deepEqual([...used(ART.eggs.frames)].sort(), [".", "J", "j"]);
    const eggs = [0, 1, 2, 3].map((n) => bowlFrame(n).join("").split("j").length - 1);
    assert.equal(eggs[0], 0);
    for (let n = 1; n < 4; n++) assert.ok(eggs[n] > eggs[n - 1], `the bowl fills: ${eggs}`);
  });
  test("no blue in any sprite", () => {
    const blue = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      if (!d) return false;
      const h = ((mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360;
      return d / (1 - Math.abs(mx + mn - 1)) > 0.3 && h > 190 && h < 255;
    };
    for (const [k, a] of Object.entries(ART)) for (const ch of used(a.frames)) if (ch !== ".") assert.ok(!blue(a.pal[ch]), `${k}: ${ch} ${a.pal[ch]}`);
    assert.ok(!blue(LZ_PAL.z), "the window");
  });
  test("the basket fills step by step, the dress gets its red, the gate and the door open", () => {
    const filled = (n) => basketFrame(n).join("").replace(/[.iI]/g, "").length;
    for (let n = 1; n < 7; n++) assert.ok(filled(n) > filled(n - 1), `${n}`);
    assert.ok(!basketFrame(7).join("").includes("j") && basketFrame(7).join("").includes("y"), "at dusk the eggs are out, the sweets stay hers");
    const red = (g) => g.join("").split("R").length - 1;
    assert.ok(red(dressFrame(1)) > red(dressFrame(0)) + 10);
    assert.notDeepEqual(yardFrame(0, 0, 0), yardFrame(1, 0, 0));
    assert.notDeepEqual(yardFrame(0, 0, 0), yardFrame(0, 2, 0));
    assert.notDeepEqual(yardFrame(0, 0, 0), yardFrame(0, 0, 4));
  });
});
