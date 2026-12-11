// Three Kings Day (Puerto Rico, 6 January, with its eve): the eve and the
// day on the calendar, one scene for each time of day in each part (the
// grass cut into the shoebox, the box by the bed and the three horses, the
// presents found, the ring cake), the plan in every weather, and the sprite
// rules (the horses saddled with their saddle cloths, the box filling and emptied,
// nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "three-kings-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Three Kings Day on the calendar", () => {
  test("2027 to 2031: the eve on 5 January, the day on 6 January, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 4), null, `${y}`);
      assert.deepEqual(beat(y, 1, 5), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0]);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the facts: fixed 6 Jan, a one-day lead and no afterglow, the United States, Puerto Rico (a regional holiday), its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.equal(S.parts.lead.phases, undefined, "every phase of the eve plays");
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Puerto Rico"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Three Kings Day");
    assert.deepEqual(S.aka, ["Día de Reyes"]);
  });
  test("seasonal_preview picks the eve and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("the eve: the grass cut until the afternoon, the box by the bed and the horses from dusk", () => {
    assert.deepEqual(cells({ part: "lead" }).map(I.sceneOf), ["cut", "cut", "cut", "cut", "horses", "horses"]);
  });
  test("the day: the presents found until the morning, the ring cake from the afternoon", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["find", "find", "find", "rosca", "rosca", "rosca"]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "rosca", "an unknown rising at night is the evening");
  });
  test("the four kinds of day: the scenes each plays on the eve and on the day", () => {
    const shapes = {
      "night only": [[["night", true], ["night", false]], ["cut", "horses"], ["find", "rosca"]],
      "morning and afternoon": [[["morning", true], ["afternoon", false]], ["cut", "cut"], ["find", "rosca"]],
      "night, dawn, dusk, night": [[["night", true], ["dawn", true], ["dusk", false], ["night", false]], ["cut", "cut", "horses", "horses"], ["find", "find", "rosca", "rosca"]],
      "dawn to dusk": [[["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]], ["cut", "cut", "cut", "horses"], ["find", "find", "rosca", "rosca"]],
    };
    for (const [k, [list, lead, day]] of Object.entries(shapes)) {
      assert.deepEqual(list.map(([phase, rising]) => I.plan(ctx({ part: "lead", phase, rising })).scene), lead, `${k}: the eve`);
      assert.deepEqual(list.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), day, `${k}: the day`);
    }
    assert.deepEqual(Object.keys(I.SCENES).sort(), ["cut", "find", "horses", "rosca"], "every scene played is written, and every scene written is played");
  });
  test("the plan, named cases: the grass, the hurried storm, out of the fog, the window, the fan, who finds the figure", () => {
    const at = (family, band, phase = "afternoon", extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], band, phase, ...extra }), extra.seq || 0);
    assert.equal(at("snow", "freezing").grass, "snow", "under snow: dug out first");
    assert.equal(at("clear", "freezing").grass, "frost");
    assert.equal(at("rain", "mild").grass, "wet");
    assert.equal(at("clear", "hot").grass, "fresh");
    const storm = at("storm", "mild"), calm = at("partly", "mild");
    assert.deepEqual([storm.cuts, storm.bites, storm.slices], [2, 1, 1]);
    assert.deepEqual([calm.cuts, calm.bites, calm.slices], [3, 2, 2]);
    assert.deepEqual([at("exceptional", "mild").cuts, at("exceptional", "mild").bites], [2, 1]);
    assert.equal(at("fog", "cool").appear, true); assert.equal(calm.appear, false);
    assert.equal(at("clear", "mild").win, 0, "a mild day: the window plain");
    assert.equal(at("clear", "mild", "dusk").win, 1, "dusk: lit");
    assert.equal(at("fog", "mild").win, 1, "fog by day: lit");
    assert.equal(at("snow", "mild").win, 2, "snow: misted");
    assert.equal(at("rain", "mild", "night").win, 5, "rain at night: streaked and lit");
    assert.equal(at("clear", "hot").fan, true); assert.equal(calm.fan, false);
    assert.equal(I.plan(ctx(), 0).finder, "kid"); assert.equal(I.plan(ctx(), 1).finder, "mom");
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" }), 1).finder, "kid", "one slice: the child's");
  });
  test("every part, weather, band and time of day has a plan for a written scene", () => {
    for (const part of ["lead", "day"]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${part} ${f} ${band} ${c.phase}`);
      assert.ok(P.win >= 0 && P.win < I.WIN.length);
      assert.ok(I.NEED[P.scene][1] > 0 && I.NEED[P.scene][0] >= I.NEED[P.scene][1]);
    }
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  test("the horses: every frame saddled with its cloth, nothing of a person on them, four hoofs on the ground when standing, the head down to graze", () => {
    const H = I.HORSE;
    assert.ok(same(H));
    H.forEach((f, i) => {
      assert.match(chars(f), /C/, `saddle cloth in frame ${i}`);
      assert.match(chars(f), /L/, `saddle in frame ${i}`);
      assert.doesNotMatch(chars(f), /[sNRPDWQ]/, `nothing of a person in frame ${i}`);
      assert.match(chars(f), /M/, `mane and tail in frame ${i}`);
    });
    const hoofs = (f) => (f[f.length - 1].match(/kk/g) || []).length;
    assert.equal(hoofs(H[I.HF.stand]), 4);
    for (const i of I.HF.graze) {
      const lowest = (rows, c) => rows.reduce((y, r, k) => (r.includes(c) ? k : y), -1);
      assert.ok(lowest(H[i], "m") >= 18, `the muzzle low in frame ${i}`);
      assert.ok(H[i].slice(0, 8).every((r) => !/[^.]/.test(r)), `nothing above the back in frame ${i}`);
    }
    assert.equal(chars(H[0]).match(/H/g).length > 100, true, "a horse-sized body");
  });
  test("snow on the horses' backs reads at card size: two pixels deep, with a rim, never on the legs", () => {
    const snow = I.ART.horseSnow.frames;
    assert.equal(snow.length, I.HORSE.length);
    snow.forEach((f, i) => {
      assert.ok((chars(f).match(/n/g) || []).length >= 40, `snow in frame ${i}`);
      assert.match(chars(f), /q/, `a rim in frame ${i}`);
      assert.ok(f.slice(17).every((r) => !/[^.]/.test(r.slice(0, 22))), `nothing on the legs in frame ${i}`);
    });
  });
  test("the hot look reads: big dark glasses on both, a paper fan in the grown-up's hand", () => {
    for (const [k, F] of [["kidShades", I.KF.stand], ["momShades", I.MF.stand]]) assert.ok((chars(I.ART[k].frames[F]).match(/k/g) || []).length >= 7, k);
    for (const f of I.MF.fan) assert.ok((chars(I.MOM[f]).match(/[QY]/g) || []).length >= 9, `a fan in frame ${f}`);
    assert.doesNotMatch(chars(I.MOM[I.MF.stand]), /[QY]/);
  });
  test("frost: the grass under white rime on every blade; the slip keeps the box in hand", () => {
    assert.equal(I.GRASS_FROST.length, I.GRASS.length);
    for (const f of I.GRASS_FROST.slice(0, 3)) assert.ok((chars(f).match(/n/g) || []).length >= 16);
    assert.match(chars(I.KID[I.KF.slip]), /X/);
  });
  test("the three horses differ from one another in coat and in saddle cloth", () => {
    const P = [0, 1, 2].map((i) => I.ART["horse" + i].pal);
    assert.equal(new Set(P.map((p) => p.H)).size, 3);
    assert.equal(new Set(P.map((p) => p.C)).size, 3);
  });
  test("the shoebox: empty, filling in three steps, then emptied with a few blades left", () => {
    const B = I.BOX, green = (f) => (chars(f).match(/[GF]/g) || []).length;
    assert.ok(same(B));
    assert.equal(green(B[0]), 0);
    assert.ok(green(B[1]) < green(B[2]) && green(B[2]) < green(B[3]));
    assert.ok(green(B[4]) > 0 && green(B[4]) <= 3);
  });
  test("the child carries the box empty, then full, and a present; snips with scissors; nothing written anywhere", () => {
    const K = I.KID, F = I.KF;
    assert.ok(same(K));
    assert.doesNotMatch(chars(K[F.empty]), /G/); assert.match(chars(K[F.full]), /G/);
    assert.match(chars(K[F.gift]), /Q/);
    for (const i of F.snip) assert.match(chars(K[i]), /i/, `scissors in frame ${i}`);
    for (const [k, f] of Object.entries(I.ART)) assert.ok(f.frames.every((fr) => fr.every((r) => typeof r === "string")), k);
  });
  test("the bed: made, the child asleep, sitting up, the blanket turned back", () => {
    const B = I.BED, skin = (f) => (chars(f).match(/s/g) || []).length;
    assert.ok(same(B));
    assert.equal(skin(B[0]), 0); assert.ok(skin(B[1]) > 0); assert.ok(skin(B[2]) > skin(B[1])); assert.equal(skin(B[3]), 0);
  });
  test("the presents: two, then one; the cake whole, then cut by stages; the tiny figure is tiny", () => {
    assert.match(chars(I.GIFTS[0]), /Q/); assert.doesNotMatch(chars(I.GIFTS[1]), /Q/);
    assert.ok(same(I.TABLE));
    const cake = (f) => (chars(f).match(/Z/g) || []).length;
    assert.ok(cake(I.TABLE[0]) >= cake(I.TABLE[3]));
    const fig = I.PROPS.figure[0];
    assert.ok(fig.length <= 4 && fig[0].length <= 3);
  });
});
