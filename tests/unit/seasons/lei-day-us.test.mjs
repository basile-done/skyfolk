// Lei Day (Hawaiʻi, 1 May and the morning after): the calendar (the day and
// one afterglow day), one scene for each time of day in each part, the four
// shapes of a day, the answer to the weather (wind, rain, heat, snow, rime),
// and the sprite rules (the lei worn, held, given; the eight island colours;
// the plain tomb).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "lei-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, wet: 0, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
const sameSize = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));

describe("Lei Day on the calendar", () => {
  test("2027 to 2031: 1 May, then 2 May as its afterglow; no lead-up", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null, `${y}`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0]);
      assert.deepEqual(beat(y, 5, 2), [ID, "after", 0]);
      assert.equal(beat(y, 5, 3), null, `${y}`);
    }
  });
  test("the facts: fixed 1 May, every phase, the United States, Hawaiʻi (a regional holiday), no other name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 5, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.equal(S.parts.after.phases, undefined);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Hawaiʻi"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Lei Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.since, "0.3.0");
  });
  test("seasonal_preview picks the day and the afterglow", () => {
    for (const part of ["day", "after"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2026-10-01" } }));
      assert.deepEqual([b.id, b.part, b.dayIndex], [ID, part, 0]);
    }
  });
});

describe("the story", () => {
  test("one scene for each time of day in each part; an unknown rising at night is the evening", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["string", "string", "court", "contest", "hula", "evening"]);
    assert.deepEqual(cells({ part: "after" }).map(I.sceneOf), ["tomb", "tomb", "tomb", "worn", "door", "door"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), I.SCENE_OF.day);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "evening");
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...new Set([...I.SCENE_OF.day, ...I.SCENE_OF.after])].sort(), "every scene played is written, and every scene written is played");
    assert.deepEqual(Object.keys(I.NEED).sort(), Object.keys(I.SCENES).sort());
  });
  test("the four day shapes each tell the day: a lei made or given, and on 2 May the lei laid or kept", () => {
    const run = (part, list) => list.map(([phase, rising]) => I.plan(ctx({ part, phase, rising })).scene);
    const giving = ["string", "contest", "evening"];
    const shapes = [
      [["night", true], ["night", false]],
      [["morning", true], ["afternoon", false]],
      [["night", true], ["dawn", true], ["dusk", false], ["night", false]],
      [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]],
    ];
    assert.deepEqual(shapes.map((s) => run("day", s)), [
      ["string", "evening"], ["court", "contest"], ["string", "string", "hula", "evening"], ["string", "court", "contest", "hula"],
    ]);
    for (const s of shapes) assert.ok(run("day", s).some((k) => giving.includes(k)), JSON.stringify(s));
    assert.deepEqual(shapes.map((s) => run("after", s)), [
      ["tomb", "door"], ["tomb", "worn"], ["tomb", "tomb", "door", "door"], ["tomb", "tomb", "worn", "door"],
    ]);
  });
  test("the weather: the lei sway and shed petals in the wind, hang wet in the rain, carry snow or rime; water in the heat", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.equal(at("partly", { condition: "windy" }).petals, true);
    assert.equal(at("storm").petals, true);
    assert.equal(at("clear").petals, false);
    assert.deepEqual([at("rain").wind, at("clear").wind, at("partly", { condition: "windy" }).wind, at("storm").wind], [0, 1, 2, 3]);
    assert.equal(I.hangFrame(at("rain")), 1, "wet lei");
    assert.equal(I.hangFrame(at("snow")), 2, "snow on the lei");
    assert.equal(I.hangFrame(at("clear")), 0);
    assert.equal(I.railFrame(at("snow")), 1);
    assert.equal(I.railFrame(at("clear", { band: "freezing" })), 2, "rime when it freezes dry");
    assert.equal(I.tombFrame(at("cloudy", { band: "freezing" })), 2);
    assert.equal(I.tombFrame(at("rain", { band: "freezing" })), 0, "no rime in the rain");
    assert.equal(at("rain").stone, "tombWet");
    assert.equal(at("clear", { band: "hot" }).hot, true, "the flowers kept fresh in the heat");
    assert.equal(at("rain", { band: "hot" }).hot, false);
    assert.deepEqual([at("storm").stages, at("clear").stages, at("exceptional").mourners, at("clear").mourners], [2, 4, 2, 3]);
  });
  test("the lamps: lit from dusk, at night and in fog", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).lamp), [true, false, false, false, true, true]);
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).lamp, true);
    assert.deepEqual([I.doorFrame({ snow: true, lamp: true }), I.doorFrame({ snow: false, lamp: false })], [3, 0]);
  });
  test("the stage: at most 300 px in the middle of any card, so a wide card plays no longer", () => {
    for (const w of [180, 300, 438, 800, 1600, 3800]) {
      const st = I.stageOf(w);
      assert.equal(st.w, Math.min(w, I.STAGE), `${w}`);
      assert.ok(Math.abs(st.o - (w - st.w - st.o)) <= 1, `${w}: centred`);
      for (const f of [0, 0.38, 0.6, 1]) for (const d of [1, -1]) {
        const x = I.along(w, f, d);
        assert.ok(x >= st.o && x <= st.o + st.w, `${w} ${f} ${d}`);
      }
    }
  });
  test("the tomb's sequence lasts at most about 25 s on a wide card, and the bearers never hurry or slip", () => {
    // as the scene plays it: the settle and the rest after, then each bearer
    // in turn: dropped in, the walk to the stone, the holds, a step back, the
    // walk back, the jump off
    const tombMs = (cardW, n) => {
      const st = I.stageOf(cardW - 2 * I.PAD).w, tomb = I.TOMB[0][0].length * 2, walkIn = 0.6 * st - (tomb / 2 + 6);
      const walk = (px) => (px / I.TOMB_SPEED) * 1000;
      const one = 1000 + walk(walkIn) + I.TOMB_HOLD.reduce((a, b) => a + b, 0) + walk(14) + walk(walkIn - 14) + 1400;
      return 1500 + (n - 1) * I.TOMB_GAP + one + 1200;
    };
    for (const w of [470, 900, 1600, 3800]) {
      const ms = tombMs(w, I.plan(ctx({ part: "after", phase: "morning", rising: true })).mourners);
      assert.ok(ms <= 25000, `${w} px: ${Math.round(ms)} ms`);
    }
    assert.ok(I.CALM.has("tomb"));
    assert.deepEqual([...I.KEPT].sort(), ["door", "tomb"], "the tomb and the door stay on their card");
  });
  test("the tomb holds at most eight lei: a new one takes the oldest's place", () => {
    const st = {};
    const slots = Array.from({ length: 12 }, () => I.layAt(st));
    assert.deepEqual(slots, [0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3]);
    assert.equal(I.TOMB_SLOTS.length, 8);
  });
  test("every weather, band and time of day has a plan for a written scene", () => {
    for (const part of ["day", "after"]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${part} ${f} ${band} ${c.phase}`);
    }
  });
});

describe("the pictures", () => {
  const leiIn = (rows) => /[LM]/.test(chars(rows));
  test("every sheet: one size, a walk, a jump, a slip and a stand, then its own frames", () => {
    for (const [k, n] of Object.entries({ MAKER: 17, PAL_SHIRT: 12, PAL_DRESS: 12, COURT_DRESS: 8, COURT_SHIRT: 8, MOURN_DRESS: 11, MOURN_SHIRT: 11, UKE: 9, STEEL: 9, DANCER: 11 })) {
      assert.equal(I[k].length, n, k);
      assert.ok(sameSize(I[k]), `${k}: one size`);
      assert.deepEqual([I[k][0].length, I[k][0][0].length], [20, 24], k);
    }
  });
  test("the lei: worn on the lei sheets, held out when given, none on the bare ones", () => {
    for (const k of ["PAL_SHIRT_LEI", "PAL_DRESS_LEI", "COURT_DRESS", "COURT_SHIRT", "UKE", "STEEL", "DANCER"]) assert.ok(I[k].slice(0, 7).every(leiIn), `${k} wears a lei`);
    for (const k of ["PAL_SHIRT", "PAL_DRESS"]) {
      assert.ok(I[k].slice(0, 10).every((f) => !leiIn(f)), `${k}: none until it is given one`);
      assert.ok(leiIn(I[k][I.G.offer]), `${k}: one held out to give`);
    }
    assert.ok(!leiIn(I.PAL_SHIRT_LEI[I.G.given]), "given away: the hands are empty");
    assert.ok(I.MAKER.slice(0, 7).every((f) => !leiIn(f)), "the maker wears none");
    assert.deepEqual([1, 2, 3, 4].map((n) => (chars(I.MAKER[I.F.needle + n - 1]).match(/L/g) || []).length), [2, 4, 6, 8], "the strand grows on the needle");
    assert.ok(leiIn(I.MAKER[I.F.offer]));
    assert.ok(leiIn(I.MOURN_DRESS[I.M.carry]) && leiIn(I.MOURN_DRESS[I.M.lay]) && !leiIn(I.MOURN_DRESS[I.M.bow]), "carried, laid, then the hands empty");
  });
  test("the court: eight colours, one per island, each with its lei on", () => {
    assert.equal(I.ISLES.length, 8);
    assert.equal(new Set(I.ISLES.map((c) => c[0])).size, 8);
    for (let i = 0; i < 8; i++) {
      const p = I.ART[`court${i}`].pal;
      assert.deepEqual([p.L, p.M, p.T], [I.ISLES[i][0], I.ISLES[i][1], I.ISLES[i][2]], `court${i}`);
    }
    assert.deepEqual(Object.keys(I.LEI_OF), ["red", "pink", "yellow", "green", "orange", "silver", "purple", "white"]);
  });
  test("the dancer: a long skirt to the feet, a lei on the hair; the hula slow and gentle (four frames)", () => {
    for (const f of I.DANCER) for (let y = 12; y <= 18; y++) assert.match(f[y], /K/, `skirt on row ${y}`);
    assert.ok(I.DANCER.every((f) => /L/.test(f[0])), "a lei on the hair");
    assert.equal(new Set(I.DANCER.slice(7, 11).map(chars)).size, 4);
  });
  test("the heat: dark glasses over the eye on every sheet's every frame (bowed too), and water flicked over the basket in two frames, the flowers left beaded", () => {
    for (const k of ["MAKER", "PAL_SHIRT", "PAL_DRESS", "COURT_DRESS", "COURT_SHIRT", "MOURN_DRESS", "MOURN_SHIRT", "UKE", "STEEL", "DANCER"]) {
      I.shadesOf(I[k]).forEach((g, i) => {
        const f = I[k][i], y = f.findIndex((r) => r.includes("k")), x = f[y].indexOf("k");
        assert.equal((chars(g).match(/k/g) || []).length, 7, `${k} ${i}: a lens and an arm`);
        assert.equal(g[y + 1][x + 1], "i", `${k} ${i}: the glint on the eye`);
        assert.equal(g[y + 2][x + 1], "k", `${k} ${i}: the lens under it`);
      });
      const shape = { MAKER: "maker", PAL_SHIRT: "shirt", PAL_DRESS: "dress", COURT_DRESS: "dress", COURT_SHIRT: "shirt", MOURN_DRESS: "mournDress", MOURN_SHIRT: "mournShirt", UKE: "uke", STEEL: "steel", DANCER: "dancer" }[k];
      // a strip is shared by the sheets of one shape (the same head): it covers each of them, frame for frame
      const strip = I.ART[`${shape}Shades`].frames;
      assert.ok(strip.length >= I[k].length, k);
      assert.deepEqual(strip.slice(0, I[k].length), I.shadesOf(I[k]), `${k}: the glasses on its own eyes`);
    }
    const drops = (f) => (chars(f).match(/[gG]/g) || []).length;
    assert.ok(drops(I.MAKER[I.F.sprinkle]) >= 5 && drops(I.MAKER[I.F.sprinkle + 1]) >= 5, "the water thrown, then falling");
    assert.notEqual(chars(I.MAKER[I.F.sprinkle]), chars(I.MAKER[I.F.sprinkle + 1]));
    assert.ok(!leiIn(I.MAKER[I.F.bow]) && /q/.test(chars(I.MAKER[I.F.bow])), "the bow after them");
    assert.equal(I.BASKET.length, 2);
    assert.ok(sameSize(I.BASKET));
    assert.doesNotMatch(chars(I.BASKET[0]), /G/); assert.ok((chars(I.BASKET[1]).match(/G/g) || []).length >= 4, "the flowers beaded with the water");
  });
  test("the tomb and the door: the same spot on their card whichever way a sequence walks", () => {
    for (const w of [180, 300, 438, 800]) for (const f of [I.TOMB_AT, I.DOOR_AT]) {
      const st = I.stageOf(w);
      assert.equal(I.along(w, f, 1), st.o + Math.round(st.w * f), `${w} ${f}`);
    }
    for (const k of ["tomb", "door"]) assert.match(String(I.SCENES[k]), new RegExp(`along\\(box\\.w, ${k.toUpperCase()}_AT, 1\\)[\\s\\S]*X\\.at\\(${k.toUpperCase()}_AT, 1\\)`), `${k}: drawn and walked to at one spot`);
  });
  test("the tomb: plain stone, nothing on it but snow, rime and the lei laid there", () => {
    for (const f of I.TOMB) assert.match(chars(f), /^[QZhWn.]+$/);
    assert.ok(I.TOMB_SLOTS.length >= 6);
    assert.ok(I.MOURNERS.every(([k]) => I.ART[k]));
  });
  test("the rail and the hanging lei: dry, wet, snow; the rail with snow and rime", () => {
    assert.equal(I.HANG.length, 3);
    assert.ok(sameSize(I.HANG));
    assert.match(chars(I.HANG[1]), /g/); assert.doesNotMatch(chars(I.HANG[0]), /[gn]/); assert.match(I.HANG[2][0], /n/);
    assert.doesNotMatch(chars(I.RAIL[0]), /n/); assert.match(chars(I.RAIL[1]), /n/); assert.match(chars(I.RAIL[2]), /n/);
    assert.equal(I.RAIL_LEI.length, 6);
    assert.equal(new Set(I.RAIL_LEI).size, 6);
  });
});
