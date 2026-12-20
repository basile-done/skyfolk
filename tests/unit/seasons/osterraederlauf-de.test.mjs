// Osterräderlauf: the window on the calendar (Holy Saturday the lead-up,
// Easter Sunday the day), the scene each part and phase plays (the river
// haul-out by steps, the quiet Sunday journey, the cart ride, the packing
// and the run with its counted wheels in the nets), the weather's changes
// (two tries, glows, the wind against the roll), where figures may stand
// beside the stage box, and the art (the man-high cross-spoked wheels:
// bare, wet, straw-packed, burning in four turns with the dark cross
// readable, and burnt in the nets).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "osterraederlauf-de";
const S = T.season(ID);
const I = S.internals;
const { ART, OR_PAL, ADULT, KIND, PEOPLE, people, WHEEL_WET, WHEEL_BARE, WHEEL_PACKED, WHEEL_BURN, WHEEL_BURNT, CART, plan, spotFor, glowOf, slopeY, GLOW_MAX, CARRY } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, wet: 0 };
const lead = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 1, partDays: 1, ...o }, st);
const day = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 1, ...o }, st);
const TABLE = { 2027: [[3, 27], [3, 28]], 2028: [[4, 15], [4, 16]], 2029: [[3, 31], [4, 1]], 2030: [[4, 20], [4, 21]], 2031: [[4, 12], [4, 13]] };

describe("osterraederlauf-de on the calendar", () => {
  test("2027-2031: Holy Saturday the lead-up (1 to go), Easter Sunday the day; nothing on Good Friday or Easter Monday", () => {
    for (const [y, [sat, sun]] of Object.entries(TABLE)) {
      assert.deepEqual(beat(+y, ...sat), [ID, "lead", 1], `${y} Saturday`);
      assert.deepEqual(beat(+y, ...sun), [ID, "day", 0], `${y} Sunday`);
      const fri = new Date(Date.UTC(+y, sat[0] - 1, sat[1] - 1));
      assert.equal(beat(fri.getUTCFullYear(), fri.getUTCMonth() + 1, fri.getUTCDate()), null, `${y} Good Friday`);
      const mon = new Date(Date.UTC(+y, sun[0] - 1, sun[1] + 1));
      assert.equal(beat(mon.getUTCFullYear(), mon.getUTCMonth() + 1, mon.getUTCDate()), null, `${y} Easter Monday`);
    }
  });
  test("a regional German show in North Rhine-Westphalia, named Osterräderlauf with aka Osterrad, since 0.3.3; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["North Rhine-Westphalia"]);
    assert.equal(S.name, "Osterräderlauf");
    assert.deepEqual(S.aka, ["Osterrad"]);
    assert.equal(S.since, "0.3.3");
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-27"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-28"), [ID, "day"]);
    assert.equal(at("2027-03-29"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("osterraederlauf-de: the scene per part and phase", () => {
  test("Holy Saturday: the sunk wheel in the small hours, the haul at dawn and morning, the wet wheel on the bank in the afternoon, the lift to the trestle at dusk, the trestle watch in the evening", () => {
    assert.deepEqual(
      [lead("night", { rising: true }), lead("dawn"), lead("morning"), lead("afternoon"), lead("dusk"), lead("night", { rising: false })]
        .map((p) => [p.scene, p.stage]),
      [["watchSunk", "riverSunk"], ["haul", "riverHaul"], ["haulOut", "riverHaul"], ["bank", "bank"], ["liftTrestle", "bank"], ["trestleWatch", "trestle"]]);
    assert.equal(lead("night", { rising: true }).cell, 0);
    assert.equal(lead("night", { rising: false }).cell, 5);
  });
  test("Easter Sunday: the trestle in the small hours, the path wheel at dawn, the hazel rods in the morning, the cart ride in the afternoon, the packing and run at dusk and in the evening; no child in the small hours", () => {
    assert.deepEqual(
      [day("night", { rising: true }), day("dawn"), day("morning"), day("afternoon"), day("dusk"), day("night", { rising: false })]
        .map((p) => [p.scene, p.stage]),
      [["trestleWatch", "trestle"], ["pathRoll", "path"], ["meadowRods", "meadow"], ["cartRide", "street"], ["packRun", "hill"], ["packRun", "hill"]]);
    for (const p of [lead("night", { rising: true }), day("night", { rising: true })]) assert.equal(p.kid, false, "no child in the small hours");
    assert.equal(day("morning").kid, true);
  });
  test("the run counts its wheels: one, two, three in the nets and never a fourth; the packed wheel stands at the top while one may still roll", () => {
    assert.deepEqual([0, 1, 2, 3, 7].map((n) => day("night", { rising: false }, { rolled: n }).landed), [0, 1, 2, 3, 3]);
    assert.deepEqual([0, 1, 2, 3].map((n) => day("dusk", {}, { rolled: n }).rollIt), [true, true, true, false]);
    assert.deepEqual([0, 3].map((n) => day("night", { rising: false }, { rolled: n }).top), ["packed", "none"]);
    assert.equal(day("dusk").landed, 0, "a fresh dusk opens with the packed wheel and empty nets");
  });
  test("the weather changes: two tries in rain, storm, snow and wet wood, one otherwise; the glow largest in fog, halved in rain, smaller in heat; the wind leans against the roll", () => {
    assert.deepEqual([day("dusk", { family: "rain" }).tries, day("dusk", { family: "storm" }).tries, day("dusk", { family: "snow" }).tries, day("dusk", { wet: 2 }).tries, day("dusk").tries], [2, 2, 2, 2, 1]);
    assert.deepEqual([glowOf({ ...base, phase: "night", rising: false, family: "fog" }), glowOf({ ...base, phase: "night", rising: false, family: "rain" }), glowOf({ ...base, phase: "night", rising: false, band: "hot" }), glowOf({ ...base, phase: "night", rising: false })], [GLOW_MAX, 48, 67, 84]);
    assert.ok(GLOW_MAX <= 96);
    assert.deepEqual([day("dusk", { condition: "windy" }).lean, day("dusk", { family: "storm" }).lean, day("dusk", { family: "rain" }).lean, day("dusk").lean], [-14, -20, 0, -4]);
    assert.equal(day("dusk", { band: "freezing" }).slipRisk, true);
    assert.equal(day("dusk", { band: "freezing", family: "snow" }).slipRisk, false);
  });
  test("every part plays something in every phase and weather, and the stage never goes back to the river on the day", () => {
    const scenes = ["watchSunk", "haul", "haulOut", "bank", "liftTrestle", "trestleWatch", "pathRoll", "meadowRods", "cartRide", "packRun"];
    for (const part of ["lead", "day"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false])
      for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cool", "hot"]) for (const st of [{}, { hauled: true, out: true, dried: true, packed: true, rolled: 2 }, { rolled: 3 }]) {
        const p = plan({ ...base, part, phase, rising, family, band }, st);
        assert.ok(scenes.includes(p.scene), `${part} ${phase} ${family}`);
        if (part === "day") assert.ok(!p.stage.startsWith("river"), "no river stage on the day");
        assert.ok(p.glow > 0 && p.glow <= GLOW_MAX);
      }
  });
});

describe("osterraederlauf-de: where figures stand", () => {
  const L = { x0: 126, x1: 474, y: 300 };
  const boxAt = (x) => ({ x, y: 204, w: 248, h: 96 });
  test("beside a centred box both sides have room, clear of the box, facing it", () => {
    const b = boxAt(176);
    assert.deepEqual(spotFor(b, L, -1, 26), { x: 150, face: 1, side: -1 });
    assert.deepEqual(spotFor(b, L, 1, 26), { x: 450, face: -1, side: 1 });
  });
  test("with the box at the leg's left end the uphill figure moves to the side with room instead of clamping onto the box; mirrored at the right end", () => {
    assert.deepEqual(spotFor(boxAt(126), L, -1, 26), { x: 400, face: -1, side: 1 });
    assert.deepEqual(spotFor(boxAt(226), L, 1, 26), { x: 200, face: 1, side: -1 });
  });
  test("no two figures stand within 36 px, and with both sides taken or out of room the figure is left out, never placed on the box", () => {
    const b = boxAt(176);
    assert.equal(spotFor(b, L, 1, 26, [450, 150]), null);
    assert.equal(spotFor(b, L, -1, 26, [150, 450]), null);
    assert.deepEqual(spotFor(b, L, 1, 26, [450]), { x: 150, face: 1, side: -1 }, "the other side with room is used instead");
    assert.equal(spotFor(boxAt(126), { x0: 126, x1: 220, y: 300 }, -1, 26, []), null, "a narrow leg with the box over most of it leaves the figure out");
    for (const bx of [126, 176, 226]) for (const pref of [1, -1]) {
      const s = spotFor(boxAt(bx), L, pref, 26);
      if (s) assert.ok(s.x < bx || s.x > bx + 248, `clear of the box at ${bx}`);
    }
  });
  test("the slope falls from where the wheel starts to the card top at the nets", () => {
    const b = boxAt(176);
    const ys = [176, 300, 424].map((x) => slopeY(b, x));
    assert.ok(ys[0] < ys[1] && ys[1] < ys[2], ys.join());
    assert.ok(Math.abs(ys[2] - (b.y + b.h - 4)) <= 6, ys[2]);
  });
});

describe("osterraederlauf-de: the art", () => {
  const painted = (f) => f.join("").replace(/\./g, "").length;
  const count = (f, ch) => f.join("").split(ch).length - 1;
  test("every sprite uses the show's palette and has frames of one size", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, k);
        for (const r of f) assert.equal(r.length, f0[0].length, k);
        for (const ch of new Set(f.join(""))) assert.ok(ch === "." || OR_PAL[ch], `${k}: ${ch}`);
      }
    }
  });
  test("the wheels are man-high cross-spoked oak: the rim's span at the hub column is at most the adult's height, the bare wheel's gaps are empty, the wet wheel drips", () => {
    const span = (f, x) => { const ys = f.map((r, y) => (r[x] !== "." ? y : -1)).filter((y) => y >= 0); return ys.length ? Math.max(...ys) - Math.min(...ys) + 1 : 0; };
    assert.ok(span(WHEEL_BURN[0], 16) <= ADULT[0].length, `burning rim ${span(WHEEL_BURN[0], 16)} vs adult ${ADULT[0].length}`);
    assert.ok(span(WHEEL_PACKED[0], 8) <= ADULT[0].length);
    assert.equal(WHEEL_BARE[0][5][5], ".", "an empty gap between the spokes");
    assert.equal(WHEEL_BARE[0][5][11], ".", "an empty gap between the spokes");
    assert.ok(count(WHEEL_WET[0], "v") >= 2, "drips under the wet rim");
    assert.equal(count(WHEEL_WET[0], "y"), 0, "no straw in the wet wheel yet");
  });
  test("the packed wheel is straw-filled with hazel arcs over the same dark cross; the burning wheel's four turns keep the dark rim, spokes and hub readable inside flames of E and F only", () => {
    assert.ok(count(WHEEL_PACKED[0], "y") > 25 && count(WHEEL_PACKED[0], "l") > 15 && count(WHEEL_PACKED[0], "q") >= 6, "straw fill with hazel arcs");
    assert.equal(WHEEL_PACKED[0][8][8], "c", "the hub over the straw");
    assert.equal(WHEEL_BURN.length, 4);
    for (const f of WHEEL_BURN) {
      assert.ok(count(f, "E") > 40 && count(f, "F") > 10, "flames");
      assert.equal(f[10][16], "c", "the hub stays dark");
      assert.equal(f[3][16], "c", "the rim stays dark over the top");
      assert.ok(count(f, "c") >= 20, "the cross and rim");
      assert.ok((count(f, "E") + count(f, "F")) / painted(f) <= 0.6, "the flames do not swallow the wheel");
    }
    assert.notDeepEqual(WHEEL_BURN[0], WHEEL_BURN[1], "the cross turns");
    assert.notDeepEqual(WHEEL_BURN[0], WHEEL_BURN[2]);
    assert.ok(count(WHEEL_BURNT[0], "A") > 20 && count(WHEEL_BURNT[0], "E") >= 3, "ash with embers in the nets");
  });
  test("the cart: two frames of one size with the horse's legs stepping, the driver's skin and cap, the bed wheels' spokes and the bare wheels upright on the bed", () => {
    assert.equal(CART.length, 2);
    for (const f of CART) { assert.equal(f.length, 24); assert.equal(f[0].length, 46); }
    assert.notDeepEqual(CART[0].slice(16), CART[1].slice(16), "the legs step");
    assert.ok(count(CART[0], "s") >= 4 && count(CART[0], "k") >= 4, "the driver aboard");
    assert.ok(count(CART[0], "a") >= 12, "wheel spokes on the bed");
    assert.doesNotMatch(CART[0].join(""), /[EF]/, "no flame on the cart");
  });
  test("every person's face is skin and an eye in every tint, before and after the fire scenes; the laden walk keeps its arms", () => {
    for (const who of Object.keys(PEOPLE)) for (const f of people(who)) {
      const face = [2, 3, 4].map((y) => f[y]).slice(0, 3).join("");
      assert.ok(face.includes("s") && face.includes("k"), who);
      assert.doesNotMatch(face, /[EF]/, who);
    }
    for (const [grid, top] of [[ADULT, 12], [KIND, 10]]) assert.deepEqual(grid[CARRY + 1].slice(0, top), grid[CARRY].slice(0, top), "the laden arms held in mid-stride");
    assert.ok(ADULT[CARRY + 1].slice(12).join("") !== ADULT[CARRY].slice(12).join(""), "the laden legs stride");
    assert.equal(ADULT.length, 11); assert.equal(KIND.length, 11);
  });
});
