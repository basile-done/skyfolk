// Osterräderlauf: the window on the calendar (Holy Saturday the lead-up,
// Easter Sunday the day), the scene each part and phase plays (the river
// haul-out by steps, the quiet Sunday journey, the cart ride, the packing
// at the wheel and the run, wheel after wheel, the rolled count only
// counting burnt wheels by the nets), the stage moving only forward from
// what the date has seen, glows per weather, where figures may stand
// beside the stage wheel, and the art (man-high cross-spoked wheels:
// bare, wet, straw-packed, burning opaque with the dark cross readable).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "osterraederlauf-de";
const S = T.season(ID);
const I = S.internals;
const { ART, OR_PAL, ADULT, KIND, PEOPLE, people, WHEEL_WET, WHEEL_BARE, WHEEL_LIT, WHEEL_BURNT, CART, plan, stageFor, spotFor, glowOf, slopeY, hillGeom, hillOK, GLOW_MAX, LIT_C, CARRY } = I;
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
  test("Easter Sunday: the trestle in the small hours, the path wheel at dawn, the hazel rods in the morning, the cart ride in the afternoon, the packing and run at dusk and in the evening", () => {
    assert.deepEqual(
      [day("night", { rising: true }), day("dawn"), day("morning"), day("afternoon"), day("dusk"), day("night", { rising: false })]
        .map((p) => [p.scene, p.stage]),
      [["trestleWatch", "trestle"], ["pathRoll", "path"], ["meadowRods", "meadow"], ["cartRide", "street"], ["packRun", "hill"], ["packRun", "hill"]]);
  });
  test("every dusk and evening sequence begins with the bare wheel at the top and still rolls, however many have rolled; rolled only counts burnt wheels by the nets, two at most", () => {
    assert.deepEqual([0, 1, 2, 3, 7].map((n) => day("night", { rising: false }, { rolled: n }).landed), [0, 1, 2, 2, 2]);
    for (const n of [0, 1, 2, 3, 9]) {
      assert.equal(day("dusk", {}, { rolled: n }).top, "bare", `rolled ${n} still packs a bare wheel`);
      assert.equal(day("night", { rising: false }, { rolled: n }).top, "bare", `rolled ${n} still packs a bare wheel`);
      assert.equal(day("dusk", {}, { rolled: n }).scene, "packRun");
    }
    assert.equal(day("dusk").landed, 0, "a fresh dusk opens with empty nets");
  });
  test("the stage only moves forward from what the date has seen: a hauled wheel stays out, a dried wheel stays on its trestle, and Sunday never goes back to the river", () => {
    assert.equal(stageFor(lead("dawn"), {}), "riverHaul");
    assert.equal(stageFor(lead("dawn"), { hauled: true }), "riverHaul");
    assert.equal(stageFor(lead("dawn"), { out: true }), "bank");
    assert.equal(stageFor(lead("dusk"), { out: true }), "bank");
    assert.equal(stageFor(lead("dusk"), { dried: true }), "trestle");
    assert.equal(stageFor(lead("night", { rising: false }), { out: true }), "trestle");
    assert.equal(stageFor(lead("night", { rising: true }), { hauled: true }), "riverHaul");
    assert.equal(stageFor(day("dawn"), { dried: true }), "path");
    assert.equal(stageFor(day("night", { rising: true }), {}), "trestle");
  });
  test("the glow: largest in fog, smaller in rain and storm, smaller in heat", () => {
    assert.deepEqual([glowOf({ ...base, phase: "night", rising: false, family: "fog" }), glowOf({ ...base, phase: "night", rising: false, family: "rain" }), glowOf({ ...base, phase: "night", rising: false, family: "storm" }), glowOf({ ...base, phase: "night", rising: false, band: "hot" }), glowOf({ ...base, phase: "night", rising: false })], [GLOW_MAX, 48, 48, 67, 84]);
    assert.ok(GLOW_MAX <= 96);
  });
  test("every part plays something in every phase and weather, and the stage never goes back to the river on the day", () => {
    const scenes = ["watchSunk", "haul", "haulOut", "bank", "liftTrestle", "trestleWatch", "pathRoll", "meadowRods", "cartRide", "packRun"];
    for (const part of ["lead", "day"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false])
      for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cool", "hot"]) for (const st of [{}, { hauled: true, out: true, dried: true, rolled: 2 }, { rolled: 3 }]) {
        const p = plan({ ...base, part, phase, rising, family, band }, st);
        assert.ok(scenes.includes(p.scene), `${part} ${phase} ${family}`);
        if (part === "day") assert.ok(!p.stage.startsWith("river"), "no river stage on the day");
        if (p.scene === "packRun") assert.equal(p.top, "bare", "a whole roll begins packed from bare");
        assert.ok(p.glow > 0 && p.glow <= GLOW_MAX);
      }
  });
});

describe("osterraederlauf-de: where figures stand", () => {
  const L = { x0: 126, x1: 474, y: 300 };
  const boxAt = (x) => ({ x, y: 204, w: 248, h: 96 });
  test("beside a centred box both sides have room, clear of the box, facing it", () => {
    const b = boxAt(176);
    assert.deepEqual(spotFor(b, L, -1, 26), { x: 150, face: 1 });
    assert.deepEqual(spotFor(b, L, 1, 26), { x: 450, face: -1 });
  });
  test("with the box at the leg's left end the figure moves to the side with room instead of clamping onto the box; mirrored at the right end", () => {
    assert.deepEqual(spotFor(boxAt(126), L, -1, 26), { x: 400, face: -1 });
    assert.deepEqual(spotFor(boxAt(226), L, 1, 26), { x: 200, face: 1 });
  });
  test("no two figures stand within 36 px, and with both sides taken or out of room the figure is left out, never placed on the box", () => {
    const b = boxAt(176);
    assert.equal(spotFor(b, L, 1, 26, [450, 150]), null);
    assert.equal(spotFor(b, L, -1, 26, [150, 450]), null);
    assert.deepEqual(spotFor(b, L, 1, 26, [450]), { x: 150, face: 1 }, "the other side with room is used instead");
    assert.equal(spotFor(boxAt(126), { x0: 126, x1: 220, y: 300 }, -1, 26, []), null, "a narrow leg with the box over most of it leaves the figure out");
    for (const bx of [126, 176, 226]) for (const pref of [1, -1]) {
      const s = spotFor(boxAt(bx), L, pref, 26);
      if (s) assert.ok(s.x < bx || s.x > bx + 248, `clear of the box at ${bx}`);
    }
  });
  test("the hill fits only from a width that only grows: on every hill width the slope falls at least 50 px, the wheel travels at least 70 px and stops hard against the nets, and the burnt wheel appears where it stopped", () => {
    assert.deepEqual([238, 250, 300, 345, 390, 480, 716].map((cw) => hillOK(cw - 16)), [false, false, true, true, true, true, true], "238-250 px cards take the bottom edge, wider ones the hill, whatever grows next stays hill");
    for (const cw of [300, 345, 390, 480, 716]) {
      const W = cw - 16, b = { x: 100, y: 200, w: W, h: 104 }, g = hillGeom(W);
      const yStart = slopeY(b, b.x + g.start), yEnd = slopeY(b, b.x + g.end);
      assert.ok(yEnd - yStart >= 50, `card ${cw}: fall ${yEnd - yStart}`);
      assert.ok(yEnd <= b.y + b.h - 4, `card ${cw}: the stop is at the foot of the slope`);
      assert.ok(g.end - g.start >= 70, `card ${cw}: travel ${g.end - g.start}`);
      assert.equal(g.nets - g.end, 36, `card ${cw}: nets against the stop`);
      assert.equal(g.burnt[0], g.end, `card ${cw}: the burnt wheel appears where the burning one stopped`);
      assert.ok(g.burnt[0] + 20 <= W + 4, `card ${cw}: the burnt pile stays on the card`);
      assert.ok(g.flat >= g.start + 17, `card ${cw}: the flat top holds the wheel`);
    }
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
  test("the wheels are man-high cross-spoked oak: the rim's span is at least the adult's height in every state, the bare wheel's gaps are empty, the wet wheel drips", () => {
    const span = (f, x) => { const ys = f.map((r, y) => (r[x] !== "." ? y : -1)).filter((y) => y >= 0); return ys.length ? Math.max(...ys) - Math.min(...ys) + 1 : 0; };
    assert.ok(span(WHEEL_LIT[2], LIT_C[0]) >= ADULT[0].length, `packed rim ${span(WHEEL_LIT[2], LIT_C[0])} vs adult ${ADULT[0].length}`);
    assert.ok(span(WHEEL_LIT[4], LIT_C[0]) >= ADULT[0].length, "burning rim at man height");
    assert.ok(span(WHEEL_WET[0], 9) >= ADULT[0].length, "wet rim at man height");
    assert.ok(span(WHEEL_BURNT[0], 9) >= ADULT[0].length, "burnt rim at man height");
    assert.equal(WHEEL_BARE[0][5][5], ".", "an empty gap between the spokes");
    assert.equal(WHEEL_BARE[0][5][13], ".", "an empty gap between the spokes");
    assert.ok(count(WHEEL_WET[0], "v") >= 2, "drips under the wet rim");
    assert.equal(count(WHEEL_WET[0], "y"), 0, "no straw in the wet wheel yet");
    assert.equal(count(WHEEL_LIT[0], "E") + count(WHEEL_LIT[0], "e") + count(WHEEL_LIT[0], "R"), 0, "no flames on the bare wheel before lighting");
  });
  test("the packed wheel is straw bundled between the spokes with hazel over the same dark cross; the burning frames are opaque flames (orange, deep orange, yellow core, red tips) with the dark rim, spokes and hub readable, differing in flame shape and turn", () => {
    assert.ok(count(WHEEL_LIT[2], "y") > 25 && count(WHEEL_LIT[2], "l") > 15 && count(WHEEL_LIT[2], "q") >= 10, "straw bundles with hazel rods");
    assert.equal(WHEEL_LIT[2][LIT_C[1]][LIT_C[0]], "c", "the hub over the straw");
    assert.equal(WHEEL_LIT.length, 8);
    for (const f of WHEEL_LIT.slice(4)) {
      assert.ok(count(f, "E") > 50, "orange flame body");
      assert.ok(count(f, "e") > 10, "deep orange at the rim");
      assert.ok(count(f, "F") > 8, "yellow core");
      assert.ok(count(f, "R") >= 10, "red tips");
      assert.equal(f[LIT_C[1]][LIT_C[0]], "c", "the hub stays dark");
      assert.equal(f[LIT_C[1] - 8][LIT_C[0]], "c", "the rim stays dark over the top");
      assert.ok(count(f, "c") >= 20, "the cross and rim");
      assert.ok(painted(f) > 240, "flames are opaque and fill the wheel");
    }
    assert.notDeepEqual(WHEEL_LIT[4], WHEEL_LIT[5], "flames and cross turn");
    assert.notDeepEqual(WHEEL_LIT[4], WHEEL_LIT[6]);
    assert.notDeepEqual(WHEEL_LIT[5], WHEEL_LIT[7]);
    assert.ok(count(WHEEL_BURNT[0], "A") > 20 && count(WHEEL_BURNT[0], "E") >= 3, "ash with embers in the nets");
  });
  test("the cart: horse in front with shafts to the bed, the driver's skin and cap, one big oak wheel standing on the bed, bed wheels turning, legs stepping, no flame", () => {
    assert.equal(CART.length, 2);
    for (const f of CART) { assert.equal(f.length, 28); assert.equal(f[0].length, 56); }
    assert.notDeepEqual(CART[0].slice(16), CART[1].slice(16), "the legs step");
    assert.notDeepEqual(CART[0].slice(17, 28), CART[1].slice(17, 28), "the bed wheels turn");
    assert.equal(CART[0][13][48], "b", "the horse's body at the front (right, direction of travel)");
    assert.equal(CART[0][15][20], "q", "the bed behind the horse (left)");
    assert.equal(CART[0][8][11], "b", "the cargo wheel's hub, the stage wheel's own drawing");
    assert.equal(CART[0][2][11], "b", "the cargo wheel's oak rim, the same size and colour as the stage wheel's");
    assert.equal(CART[0][27][37], "k", "a hoof on the ground line");
    assert.equal(CART[1][27][34], "k", "the stepping hoof reaches the same ground line");
    assert.equal(CART[0][27][9], "a", "the bed wheel stands on that line too");
    assert.ok(count(CART[0], "s") >= 4 && count(CART[0], "k") >= 4, "the driver aboard");
    assert.ok(count(CART[0], "a") >= 12, "shafts and bed-wheel spokes");
    assert.ok(count(CART[0], "b") >= 25, "the big oak wheel on the bed, rim and spokes");
    assert.equal(count(CART[0], "E") + count(CART[0], "F") + count(CART[0], "e"), 0, "no flame on the cart");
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
