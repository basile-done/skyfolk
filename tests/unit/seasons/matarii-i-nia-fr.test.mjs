// Matari'i i ni'a (20 November): the calendar, the scene of each time of day,
// what the weather does to the cluster and to the people, and the sprites
// (one added sky object; nothing that the research holds out).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "matarii-i-nia-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Matari'i i ni'a on the calendar", () => {
  test("2027 to 2031: 20 November alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 19), null, `${y}`);
      assert.deepEqual(beat(y, 11, 20), [ID, "day", 0]);
      assert.equal(beat(y, 11, 21), null, `${y}`);
    }
  });
  test("the facts: from the afternoon on, French Polynesia, regional, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 20]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk", "night"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Polynésie française"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.equal(S.name, "Matari'i i ni'a");
    assert.deepEqual(S.aka, ["Te Tau 'Auhune", "la fête de l'Abondance"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2027-03-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("small hours, dawn, morning, afternoon, dusk, evening", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["watch", "parade", "parade", "parade", "rising", "shore"]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "shore");
  });
  test("the cluster shows under a clear or partly cloudy sky only; the people stay at the shore in every weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of ["dusk", "night"]) {
      const P = I.plan(ctx({ family, condition, band, phase }));
      const clear = family === "clear" || family === "partly";
      assert.equal(P.cluster, clear, `${family} ${band} ${phase}`);
      assert.equal(!!P.cloud, !clear, `${family}: cloud stands where the stars would be`);
      assert.ok(I.WATCHERS[P.scene].length >= 2, `${family}: the watchers stay`);
    }
  });
  test("the cluster climbs: dusk, the evening, the small hours; its top stays inside the sky", () => {
    const lift = [["dusk", false], ["night", false], ["night", true]].map(([phase, rising]) => I.plan(ctx({ phase, rising })).lift);
    assert.ok(lift[0] < lift[1] && lift[1] < lift[2], `${lift}`);
    const half = S.art.stars.frames[0].length; // half its height on screen (scale 2)
    const top = I.HORIZON - lift[2] * 2 - half;
    assert.ok(top >= 0, `${top}`);
    assert.ok(I.HORIZON - lift[0] * 2 + half <= I.HORIZON, "low, but clear of the sea once up");
  });
  test("blossoms lie on the sand at night only, spread out, never a pile", () => {
    assert.equal(I.plan(ctx()).blossoms, false);
    assert.equal(I.plan(ctx({ phase: "night" })).blossoms, true);
    const xs = I.PETALS.map(([x]) => x).sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 7, `${xs}`);
  });
  test("one person sits alone in the small hours", () => {
    assert.equal(I.WATCHERS.watch.length, 1);
    assert.equal(I.WATCHERS.watch[0][2], 9);
  });
  test("rain is welcome: no umbrella, no hurry, no slip, in every weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const look = I.lookOf(ctx({ family, condition, band, phase: "afternoon" }));
      assert.notEqual(look.acc, "umbrella", `${family} ${band}`);
      assert.equal(look.hurry || look.slip, false, `${family} ${band}`);
    }
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).rings, true);
  });
  test("wind, fog, snow, cold and heat", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family] || family, ...extra }));
    assert.ok(at("storm").waves < at("clear").waves);
    assert.ok(at("partly", { condition: "windy" }).waves < at("clear").waves);
    assert.equal(at("fog").mist, true);
    assert.equal(at("snow").snow, true);
    assert.equal(at("clear", { band: "freezing" }).freezing, true);
    assert.equal(at("clear", { band: "hot" }).hot, true);
    assert.equal(at("rain", { band: "hot" }).hot, false);
  });
});

describe("the sprites", () => {
  const rows = (a) => a.frames[0];
  test("the cluster is small and tight: seven stars in 16 by 12, one picture (no twinkle)", () => {
    assert.equal(S.art.stars.frames.length, 1);
    assert.ok(rows(S.art.stars).length <= 12 && rows(S.art.stars)[0].length <= 16);
    assert.equal(rows(S.art.stars).join("").split("n").length - 1, 7);
  });
  test("no fire and no ember colours; no drum, carving or flag by name", () => {
    for (const k of Object.keys(S.art)) assert.ok(!/fire|ember|flame|drum|tiki|flag|coconut|grass/i.test(k), k);
    assert.ok(!/EMBER|emberFire|run\.glow/.test(String(S.play)));
  });
  test("the float is heaped with flowers: more bloom than leaf", () => {
    const px = rows(S.art.float).join("");
    const count = (set) => [...px].filter((c) => set.includes(c)).length;
    assert.ok(count("RPYFO") > count("GHh"), `${count("RPYFO")} / ${count("GHh")}`);
  });
  test("looking up leaves no gap between face and shirt", () => {
    const f = I.WATCHER[7], x = 5;
    const col = f.map((r) => r[x]).join("");
    assert.ok(!/s\.T/.test(col), col);
  });
  test("two dancers on a narrow card, three on a wide one", () => {
    assert.deepEqual([I.dancersFor(220), I.dancersFor(290), I.dancersFor(500)], [2, 3, 3]);
  });
});
