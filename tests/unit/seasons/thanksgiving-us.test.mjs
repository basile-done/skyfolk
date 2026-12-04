// Thanksgiving: the window on the calendar (lead-up Tuesday and Wednesday,
// the fourth Thursday of November, afterglow Friday), the scene each part and
// phase plays, the weather's touches and the sprite and content rules (no
// live turkey at the table, a plain roast, plain balloon shapes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("thanksgiving-us");
const I = S.internals;
const { ART, PEOPLE, TURKEY, CAR, PIES, TABLE, LEFTOVERS, BALLOON_ART, BALLOONS, STAR, PLANE, FINISH, ROAST, ROAST_CARVED, SCENERY, FOOD, TY, peopleFrames, plan, weatherOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// The fourth Thursday of November, worked out here independently.
const fourthThursday = (y) => { const first = new Date(Date.UTC(y, 10, 1)).getUTCDay(); return 1 + ((4 - first + 7) % 7) + 21; };

describe("Thanksgiving on the calendar", () => {
  test("the research's sample dates and 2026", () => {
    assert.deepEqual(beat(2026, 11, 26), ["thanksgiving-us", "day", 0]);
    assert.deepEqual(beat(2027, 11, 25), ["thanksgiving-us", "day", 0]);
    assert.deepEqual(beat(2028, 11, 23), ["thanksgiving-us", "day", 0]);
    assert.deepEqual(beat(2029, 11, 22), ["thanksgiving-us", "day", 0]);
  });
  test("lead-up Tuesday and Wednesday, the Thursday, afterglow Friday; nothing on Monday or Saturday, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      const d = fourthThursday(y);
      assert.ok(d >= 22 && d <= 28, `${y}: ${d}`);
      assert.equal(beat(y, 11, d - 3), null, `${y} Monday`);
      assert.deepEqual(beat(y, 11, d - 2), ["thanksgiving-us", "lead", 0], `${y} Tuesday`);
      assert.deepEqual(beat(y, 11, d - 1), ["thanksgiving-us", "lead", 1], `${y} Wednesday`);
      assert.deepEqual(beat(y, 11, d), ["thanksgiving-us", "day", 0], `${y} Thursday`);
      assert.deepEqual(beat(y, 11, d + 1), ["thanksgiving-us", "after", 0], `${y} Friday`);
      assert.equal(beat(y, 11, d + 2), null, `${y} Saturday`);
    }
  });
  test("countdown and afterglow counters", () => {
    const tue = T.resolveDate(T.DAY.num(2026, 11, 24), [S]), wed = T.resolveDate(T.DAY.num(2026, 11, 25), [S]), fri = T.resolveDate(T.DAY.num(2026, 11, 27), [S]);
    assert.deepEqual([tue.partDays, tue.daysToDay, wed.daysToDay], [2, 2, 1]);
    assert.deepEqual([fri.partDays, fri.daysFromDay], [1, 1]);
  });
  test("a United States show, nationwide, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only("thanksgiving-us")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2026-11-26"), ["thanksgiving-us", "day"]);
    assert.deepEqual(at("2026-11-24"), ["thanksgiving-us", "lead"]);
    assert.deepEqual(at("2026-11-27"), ["thanksgiving-us", "after"]);
    assert.equal(at("2026-11-26", { seasons: { ...only("thanksgiving-us").seasons, "thanksgiving-us": false } }), null);
  });
});

describe("Thanksgiving: the scene per part and phase", () => {
  const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
  const c = (part, phase, o = {}, n = 0) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o }, n);
  test("lead-up: Tuesday the journey home (bags on the car, a plane); Wednesday the pies, the car unloaded; in every phase", () => {
    for (const phase of PHASES) {
      assert.deepEqual(c("lead", phase, { daysToDay: 2 }), { scene: "journey", car: I.CAR_BAGS, plane: true });
      const w = c("lead", phase, { daysToDay: 1, dayIndex: 1 });
      assert.equal(w.scene, "pies");
      assert.equal(w.car, I.CAR_EMPTY);
      assert.deepEqual(w.pies, [I.PUMPKIN, I.PECAN, I.PUMPKIN]);
    }
  });
  test("the day: the trot at dawn and in the morning, the table in the afternoon, thanks at dusk, pie in the evening, the roasting pan in the small hours", () => {
    for (const phase of ["dawn", "morning"]) assert.equal(c("day", phase).scene, "trot");
    assert.equal(c("day", "afternoon").scene, "dinner");
    assert.equal(c("day", "dusk").scene, "thanks");
    assert.equal(c("day", "night").scene, "pie", "the evening");
    assert.equal(c("day", "night", { rising: false }).scene, "pie");
    assert.equal(c("day", "night", { rising: true }).scene, "early", "the small hours");
    assert.equal(c("day", "afternoon", {}, 0).table, I.DINNER);
    assert.equal(c("day", "afternoon", {}, 1).table, I.CARVED, "carved after the first sequence");
  });
  test("the balloon turns star, fish, turkey; the turkey runs every other sequence", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => c("day", "morning", {}, n).balloon), ["star", "fish", "turkey", "star"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => c("day", "morning", {}, n).turkey), [false, true, false, true]);
  });
  test("afterglow: leftovers and a slow walk; every other time the turkey far behind, the food put away; the sandwich raid in the small hours", () => {
    for (const phase of PHASES) assert.equal(c("after", phase).scene, "walk");
    assert.equal(c("after", "night", { rising: true }).scene, "raid");
    assert.equal(c("after", "afternoon").leftovers, I.FULL);
    assert.deepEqual(c("after", "afternoon", {}, 1), { scene: "stroll", turkey: true });
    assert.deepEqual(SCENERY.stroll, []);
  });
  test("the live turkey never shares a scene with food: not at the table, the pies, the roasting pan or the leftovers", () => {
    for (const part of ["lead", "day", "after"]) for (const phase of PHASES) for (const rising of [null, false, true]) for (const daysToDay of [1, 2]) for (const n of [0, 1, 2, 3]) {
      const p = c(part, phase, { rising, daysToDay }, n);
      if (["dinner", "thanks", "pie", "early", "pies", "raid"].includes(p.scene)) assert.ok(!p.turkey, `${part} ${phase} ${p.scene}`);
      if (p.turkey) {
        assert.ok(["trot", "stroll"].includes(p.scene), p.scene);
        assert.ok(!SCENERY[p.scene].some((id) => FOOD.includes(id)) && p.leftovers == null && !p.table && !p.pies, `${p.scene}: no food in sight`);
      }
    }
  });
  test("every part and phase has a scene with its scenery listed", () => {
    for (const part of ["lead", "day", "after"]) for (const phase of PHASES) for (const rising of [null, false, true]) for (const daysToDay of [1, 2]) {
      const p = c(part, phase, { rising, daysToDay });
      assert.ok(Array.isArray(SCENERY[p.scene]), `${part} ${phase} ${rising}: ${p.scene}`);
    }
  });
});

describe("Thanksgiving: the weather", () => {
  const c = (part, family, band, o = {}, n = 0) => plan({ part, phase: "morning", family, band, condition: o.condition || family, rising: null, dayIndex: 0, daysToDay: o.daysToDay || 0, daysFromDay: 0, ...o }, n);
  test("pies under a cloth in rain, storm and snow; steam only when not warm, thicker in the cold", () => {
    for (const family of ["rain", "storm", "snow"]) assert.deepEqual(c("lead", family, "cool", { daysToDay: 1 }).pies, [I.COVERED, I.COVERED, I.COVERED]);
    assert.equal(c("lead", "rain", "cool", { daysToDay: 1 }).steam, false);
    assert.equal(c("lead", "clear", "hot", { daysToDay: 1 }).steam, false);
    assert.equal(c("lead", "clear", "warm", { daysToDay: 1 }).steam, false);
    assert.equal(c("lead", "clear", "cool", { daysToDay: 1 }).steam, true);
    assert.equal(c("lead", "clear", "freezing", { daysToDay: 1 }).thick, true);
  });
  test("snow on the car's roof", () => {
    assert.equal(c("lead", "snow", "freezing", { daysToDay: 2 }).car, I.CAR_BAGS_SNOW);
    assert.equal(c("lead", "snow", "freezing", { daysToDay: 1 }).car, I.CAR_EMPTY_SNOW);
  });
  test("the balloon takes the shared wind (windOf): grounded in a storm; lower and rocking more in wind; limp and low in rain", () => {
    assert.equal(c("day", "storm", "mild").balloon, null);
    assert.equal(c("day", "storm", "mild", { condition: "windy" }).balloon, null, "a storm wins over the wind");
    const windy = c("day", "partly", "cool", { condition: "windy" }), calm = c("day", "clear", "cool", { condition: "sunny" }), wet = c("day", "rain", "cool");
    assert.ok(windy.low && windy.rock > calm.rock);
    assert.ok(wet.low && wet.rock < calm.rock);
    assert.ok(!calm.low);
  });
  test("no catch in rain or storm", () => {
    const at = (family) => plan({ part: "day", phase: "afternoon", family, band: "cool", condition: family }, 0).game;
    assert.equal(at("clear"), "catch");
    assert.equal(at("snow"), "catch");
    assert.equal(at("rain"), "walk");
    assert.equal(at("storm"), "walk");
  });
  test("candles at dusk, at night and in fog", () => {
    assert.equal(weatherOf({ family: "fog", phase: "afternoon" }).lit, true);
    assert.equal(weatherOf({ family: "clear", phase: "afternoon" }).lit, false);
    assert.equal(plan({ part: "day", phase: "dusk", family: "clear" }).candles, true);
    assert.equal(plan({ part: "day", phase: "night", family: "clear" }).candles, true);
  });
});

describe("Thanksgiving: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  test("every sprite: frames of one size, only palette colours", () => {
    for (const [name, a] of Object.entries(ART)) {
      assert.ok(same(a.frames), `${name}: frames of one size`);
      const pal = a.pal || {};
      for (const ch of new Set(a.frames.flat().join(""))) assert.ok(ch === "." || ch in pal, `${name}: colour ${ch}`);
    }
  });
  test("adults 12 × 17 (the turkey hat's runner 12 × 20) and kids 10 × 14, 8 frames (walk, jump, slip, stand, arms up); the turkey 14 × 13 in 8 (walk, jump, slip, stand)", () => {
    for (const who of Object.keys(PEOPLE)) {
      const f = peopleFrames(who);
      assert.equal(f.length, 8, who);
      assert.deepEqual(size(f), who.startsWith("kid") ? [10, 14] : who === "runnerHat" ? [12, 20] : [12, 17], who);
      assert.ok(!/[A-Z]/.test(f.flat().join("")), `${who}: every template letter tinted`);
    }
    assert.equal(TURKEY.length, 8);
    assert.deepEqual(size(TURKEY), [14, 13]);
  });
  test("runners wear a white bib; one runner a turkey hat", () => {
    for (const who of ["runner", "runnerHat", "kidRunner"]) assert.ok(peopleFrames(who).every((f) => f.join("").includes("n")), who);
    const hat = peopleFrames("runnerHat")[0];
    assert.ok(hat.slice(0, 3).join("").includes("3") && hat.slice(0, 3).join("").includes("y") && hat.slice(3, 5).join("").includes("r"), "the hat: the fan standing up, a beak, the snood");
    assert.ok(hat.slice(0, 3).every((r) => !/[s]/.test(r)), "the hat stands above the face");
  });
  test("decorations: the car with and without bags and snow, three pies, the table's eight frames, leftovers", () => {
    assert.deepEqual(size(CAR), [34, 16], "a family car beside 34 px adults");
    assert.equal(CAR.length, 4);
    assert.ok(CAR[I.CAR_BAGS].slice(0, 2).join("").replace(/\./g, "") && !CAR[I.CAR_EMPTY].slice(0, 2).join("").replace(/\./g, ""));
    assert.ok(CAR[I.CAR_BAGS_SNOW].join("").includes("n") && CAR[I.CAR_EMPTY_SNOW].join("").includes("n"));
    assert.deepEqual(size(PIES), [11, 4]);
    assert.ok(PIES[I.PUMPKIN].join("").includes("c") && PIES[I.PECAN].join("").includes("q") && PIES[I.COVERED].join("").includes("r"));
    assert.equal(TABLE.length, 11);
    assert.deepEqual(size(TABLE), [44, 21]);
    assert.equal(LEFTOVERS.length, 2);
    assert.ok(LEFTOVERS[I.FULL].join("").includes("e") && !LEFTOVERS[I.GONE].join("").includes("e"), "the sandwich goes");
    assert.ok(/^[a.nk]+$/.test(FINISH.join("")), "the banner has no text: posts and checks only");
    assert.deepEqual([FINISH[0].length, FINISH.length], [30, 20], "taller than a runner");
    assert.ok(!/t/.test(LEFTOVERS.flat().join("")), "no roast in the sandwich");
  });
  test("the table: a plain roast that is carved, the pie later; nobody but the family, no live turkey", () => {
    assert.ok(/^[tg.]+$/.test(ROAST.join("")), "the roast: plain brown on a platter");
    assert.ok(/^[tgl.]+$/.test(ROAST_CARVED.join("")));
    assert.ok(TABLE[I.DINNER].join("").includes("t") && TABLE[I.CARVED].join("").includes("t"));
    assert.ok(!TABLE[I.PIE].join("").includes("t") && TABLE[I.PIE].join("").includes("c"), "pie time: the roast is gone");
    for (const f of TABLE) assert.ok(!/[123z]/.test(f.join("")), "no turkey feathers or turkey brown at the table");
    for (let k = 0; k < 4; k++) {
      assert.notDeepEqual(TABLE[I.THANKS + k], TABLE[I.CARVED], `person ${k} raises their hands`);
      assert.ok(TABLE[I.THANKS + k].slice(0, TY).join("").includes("s") && !TABLE[I.CARVED].slice(0, TY).join("").replace(/\./g, ""), `person ${k}: hands above the head`);
    }
    for (const k of [I.DINNER, I.CARVED, I.PIE]) assert.ok(TABLE[k].every((row) => !/sr|rs/.test(row)), "no red mouth (it reads as a nose)");
  });
  test("an empty chair for whoever is away: the parent and the kid at the catch, the kid walking to the table, Grandma bringing the pie", () => {
    const has = (f, ch) => f.join("").split(ch).length - 1;
    assert.equal(has(TABLE[I.CATCH_AWAY], "f"), 0, "the parent's sweater gone");
    assert.equal(has(TABLE[I.CATCH_AWAY], "y"), 2, "the kid's fair hair gone (only the candle flames)");
    assert.equal(has(TABLE[I.KID_AWAY], "y"), 2);
    assert.ok(has(TABLE[I.KID_AWAY], "f") > 0);
    assert.equal(has(TABLE[I.GRAN_AWAY], "i"), 0, "Grandma's grey hair gone");
    for (const k of [I.CATCH_AWAY, I.KID_AWAY, I.GRAN_AWAY]) assert.ok(TABLE[k].join("").includes("b"), "a chair in the empty place");
  });
  test("parade balloons are plain shapes only, with tethers; the plane carries no livery", () => {
    assert.deepEqual(BALLOONS, ["star", "fish", "turkey"]);
    for (const k of BALLOONS) {
      const f = BALLOON_ART[k];
      assert.ok(f[0].length >= 36 && f[0].length <= 44 && f.length <= 48, `${k}: about twice a runner's width`);
      const lines = [...f[f.length - 1]].map((ch, x) => (ch === "a" ? x : -1)).filter((x) => x >= 0);
      assert.equal(lines.length, 3, `${k}: three tethers`);
      assert.ok(lines.every((x, i) => !i || x - lines[i - 1] >= 4), `${k}: tethers well apart`);
      assert.ok(f[f.length - 1].includes("a"), `${k}: tethers hang below`);
      assert.ok(!f.join("").includes("s"), `${k}: no face of a character (no skin)`);
    }
    assert.ok(STAR.every((r) => /^[yj.]+$/.test(r)), "the star: two yellows only, no face");
    assert.ok(/^[nurg.]+$/.test(PLANE.join("")), "white with a blue stripe and its lights");
  });
  test("no Pilgrim or Native imagery: no black hats with buckles, no feathered headdress on any person", () => {
    for (const who of Object.keys(PEOPLE)) {
      const top = peopleFrames(who)[0].slice(0, 2).join("");
      if (who !== "runnerHat") assert.ok(!/[123]/.test(top), `${who}: no feathers`);
    }
  });
});
