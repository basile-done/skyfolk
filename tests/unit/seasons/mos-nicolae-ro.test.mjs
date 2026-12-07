// Moș Nicolae: the window on the calendar (lead-up 4–5 Dec, the day 6 Dec,
// afterglow 7–8 Dec), the beat each part plays, his looks by weather and the
// sprite rules (boots readable, him unlike Santa, no bishop's things).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("mos-nicolae-ro");
const { ART, MN_BODY, BOOT_FRAMES, BOOT_SNOW, TWIG_ART, SITTING, nicolae, child, nicolaeLook, plan, PLAIN, POLISHED, FULL, TWIG } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Moș Nicolae on the calendar", () => {
  test("lead-up 4–5 Dec, the day 6 Dec, afterglow 7–8 Dec, every year", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 12, 3), null, `${y}-12-03`);
      assert.deepEqual(beat(y, 12, 4), ["mos-nicolae-ro", "lead", 0]);
      assert.deepEqual(beat(y, 12, 5), ["mos-nicolae-ro", "lead", 1]);
      assert.deepEqual(beat(y, 12, 6), ["mos-nicolae-ro", "day", 0]);
      assert.deepEqual(beat(y, 12, 7), ["mos-nicolae-ro", "after", 0]);
      assert.deepEqual(beat(y, 12, 8), ["mos-nicolae-ro", "after", 1]);
      assert.equal(beat(y, 12, 9), null, `${y}-12-09`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2026, 12, 5), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [2, 1]);
    const a = T.resolveDate(T.DAY.num(2026, 12, 8), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { mos-nicolae-ro: false } turns it off", () => {
    const at = (date, cfg = only("mos-nicolae-ro")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2026-12-06"), ["mos-nicolae-ro", "day"]);
    assert.equal(at("2026-12-06", { seasons: { ...only("mos-nicolae-ro").seasons, "mos-nicolae-ro": false } }), null);
  });
  test("snow caps in snow (a December season)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Moș Nicolae: the beat per part", () => {
  const c = (part, phase, o = {}) => plan({ part, phase, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o });
  test("lead-up: 2 polished pairs on 4 Dec, 4 on 5 Dec; on the eve from dusk the child tiptoes", () => {
    assert.deepEqual(c("lead", "afternoon", { daysToDay: 2 }), { scene: "polish", boots: 2, frame: PLAIN });
    assert.deepEqual(c("lead", "night", { daysToDay: 2 }), { scene: "polish", boots: 2, frame: PLAIN }, "not on the 4th");
    assert.deepEqual(c("lead", "morning", { daysToDay: 1 }), { scene: "polish", boots: 4, frame: PLAIN });
    for (const phase of ["dusk", "night"]) assert.deepEqual(c("lead", phase, { daysToDay: 1 }), { scene: "tiptoe", boots: 4, frame: POLISHED });
  });
  test("the day: he fills them at night and dawn; by day they are full and he leaves far away", () => {
    for (const phase of ["night", "dawn"]) assert.equal(c("day", phase).scene, "fill");
    for (const phase of ["morning", "afternoon", "dusk"]) assert.deepEqual(c("day", phase), { scene: "joy", boots: 5, frame: FULL, far: true });
    assert.equal(c("day", "night").frame, POLISHED, "empty boots wait for him");
  });
  test("afterglow: plain boots, wrappers and the orange on the 7th; only the twig on the 8th", () => {
    assert.deepEqual(c("after", "afternoon", { daysFromDay: 1 }), { scene: "orange", boots: 2, frame: POLISHED, litter: true });
    assert.deepEqual(c("after", "night", { daysFromDay: 2 }), { scene: "twig", boots: 0, frame: PLAIN, twig: true });
  });
});

describe("Moș Nicolae: looks by weather", () => {
  const look = (family, band, phase) => nicolaeLook(T.looks({ family, band, phase }), band);
  test("staff by day, a lantern on it at night or in fog, an umbrella (no staff) in rain", () => {
    assert.equal(look("clear", "cold", "afternoon").hold, "staff");
    assert.equal(look("clear", "cold", "night").hold, "lantern");
    assert.equal(look("fog", "cool", "morning").hold, "lantern");
    assert.equal(look("rain", "cool", "night").hold, "none");
    assert.equal(look("storm", "mild", "afternoon").hold, "none");
  });
  test("snow on his hat in snow; the coat over his arm in the heat", () => {
    assert.equal(look("snow", "freezing", "night").coat, "snow");
    assert.equal(look("clear", "hot", "afternoon").coat, "hot");
    assert.equal(look("rain", "hot", "afternoon").coat, "hot");
    assert.equal(look("clear", "cool", "afternoon").coat, "coat");
    for (const family of ["clear", "rain", "snow", "fog", "storm"]) for (const band of ["freezing", "cool", "hot"]) for (const phase of ["night", "afternoon"])
      assert.ok(ART[look(family, band, phase).key], `${family} ${band} ${phase}: a sprite exists`);
  });
});

describe("Moș Nicolae: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const ink = (f) => f.join("").replace(/\./g, "").length;
  test("him: 6 frames (walk, jump, slip) of 18 × 22 in every look; the scale-1 far figure walks in 4", () => {
    for (const hold of ["staff", "lantern", "none"]) for (const coat of ["coat", "snow", "hot"]) {
      const fs = nicolae(hold, coat);
      assert.equal(fs.length, 6);
      assert.deepEqual(size(fs), [18, 22]);
    }
    assert.equal(ART.far.scale, 1);
    assert.equal(ART.far.frames.length, 4);
  });
  test("unlike Santa and not a bishop: burgundy coat and fur hat, no red-and-white, no mitre, crozier or cross", () => {
    const all = nicolae("staff", "coat").join("");
    assert.ok(!/[rdw]/.test(all), "no Santa red, dark red or white trim");
    assert.ok(all.includes("m") && all.includes("f") && all.includes("h"), "burgundy coat, fur căciulă");
    assert.ok(MN_BODY.slice(0, 4).every((r) => /^[.fh]+$/.test(r)), "the hat is only fur: no mitre");
    const staff = nicolae("staff", "coat")[0].map((r) => r[14]);
    assert.ok(staff.slice(2).every((ch) => ch === "t" || ch === "s"), "a straight walking staff (gripped at row 11), no crook");
    assert.ok(!nicolae("none", "coat")[0].some((r) => r.includes("t")), "no staff under the umbrella");
    assert.ok(nicolae("lantern", "coat")[0].join("").includes("y"), "the lantern");
  });
  test("the child: 6 frames of 12 × 16; sitting with the orange: 3 frames of 13 × 15", () => {
    for (const snow of [false, true]) { const fs = child(snow); assert.equal(fs.length, 6); assert.deepEqual(size(fs), [12, 16]); }
    assert.equal(SITTING.length, 3);
    assert.deepEqual(size(SITTING), [13, 15]);
    assert.ok(SITTING.every((f) => f.join("").includes("c")), "the orange in every frame");
  });
  test("boots: plain → polished → full → full with the twig; dark boots, bright filling", () => {
    assert.deepEqual(size(BOOT_FRAMES), [13, 13]);
    assert.equal(BOOT_FRAMES.length, 4);
    assert.ok(ink(BOOT_FRAMES[PLAIN]) <= ink(BOOT_FRAMES[POLISHED]) && ink(BOOT_FRAMES[POLISHED]) < ink(BOOT_FRAMES[FULL]) && ink(BOOT_FRAMES[FULL]) < ink(BOOT_FRAMES[TWIG]));
    assert.ok(!BOOT_FRAMES[PLAIN].slice(0, 5).join("").replace(/\./g, ""), "nothing in the plain pair");
    assert.ok(BOOT_FRAMES[FULL].slice(5).join("").includes("n") && BOOT_FRAMES[TWIG].slice(5).join("").includes("n") && BOOT_FRAMES[POLISHED].slice(5).join("").includes("n") && !BOOT_FRAMES[PLAIN].slice(5).join("").includes("n"), "once polished the glint stays in every frame");
    assert.ok(BOOT_FRAMES[FULL].join("").includes("c"), "an orange");
    assert.ok(!BOOT_FRAMES[FULL].join("").includes("b") && BOOT_FRAMES[TWIG].join("").includes("b"), "the twig only in the twig frame");
    assert.ok(BOOT_FRAMES[TWIG].join("").includes("c"), "the twig comes alongside the sweets");
    assert.ok(BOOT_FRAMES.every((f) => f.slice(5).join("").includes("x")), "dark leather");
    assert.ok(BOOT_SNOW.every((f) => f[5].includes("n")), "snow on the cuffs in snow");
  });
  test("the twig left over has its little red bow", () => {
    assert.deepEqual(size([TWIG_ART]), [7, 14]);
    assert.ok(TWIG_ART.join("").includes("r"));
  });
});
