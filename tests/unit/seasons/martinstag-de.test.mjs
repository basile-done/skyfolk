// Martinstag (the lantern walk): the two days on the calendar (the eve 10
// November, the day 11 November), the scene of each sequence by part, phase
// and weather, the special days of the phases rule, and the sprite rules
// (the led horse at dawn bare-backed with no red; St Martin's cloak, the
// sword that only lies low along it and the cut; the man by the fire; a
// flame of steady area; lanterns whose light alone changes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("martinstag-de");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, extra = {}) => ({ part, dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const wx = (family, extra = {}) => ({ family, condition: FAMILIES[family], ...extra });

describe("Martinstag on the calendar: the eve 10 November, the day 11 November", () => {
  test("2027 to 2031: the eve and the day every year; nothing on 9 or 12 November", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 9), null, `${y}`);
      assert.deepEqual(beat(y, 11, 10), ["martinstag-de", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 11), ["martinstag-de", "day", 0], `${y}`);
      assert.equal(beat(y, 11, 12), null, `${y}`);
    }
  });
  test("the facts: one lead-up day, no afterglow, the German and Dutch calendars, nationwide, snow caps; no part limited to phases", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["germany", "netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Martinstag");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the eve and the day", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick("martinstag-de:lead"), ["martinstag-de", "lead"]);
    assert.deepEqual(pick("martinstag-de:day"), ["martinstag-de", "day"]);
  });
});

describe("the story: a scene for every phase", () => {
  test("the eve: lanterns made by day, the goose-led walk to a door at dusk and in the evening, the ready lantern in the small hours", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.plan(ctx("lead", { phase, rising: phase !== "afternoon" })).scene, "making", phase);
    assert.equal(I.plan(ctx("lead", { phase: "dusk" })).scene, "doors");
    assert.equal(I.plan(ctx("lead", { phase: "night", rising: false })).scene, "doors");
    assert.equal(I.plan(ctx("lead", { phase: "night", rising: null })).scene, "doors", "an unknown rising counts as the evening");
    assert.equal(I.plan(ctx("lead", { phase: "night", rising: true })).scene, "quiet");
    const d = I.plan(ctx("lead", { phase: "dusk" }));
    assert.equal(d.gooseLeads, true, "the goose leads on the eve");
    assert.equal(I.plan(ctx("day", { phase: "dusk" }), 2).gooseLeads, false);
  });
  test("the eve's work card: stage 0 at dawn, 0 or 1 in the morning, 1 in the afternoon (both children add one), when the finished lantern is carried off", () => {
    assert.equal(I.plan(ctx("lead", { phase: "dawn" })).stage, 0);
    assert.deepEqual([0, 1].map((s) => I.plan(ctx("lead", { phase: "morning" }), s).stage), [0, 1]);
    const a = I.plan(ctx("lead", { phase: "afternoon" }));
    assert.deepEqual([a.stage + 2, a.third], [3, true], "the two children finish it for the third");
    assert.equal(I.plan(ctx("lead", { phase: "morning" })).third, false);
  });
  test("the day: the oven in the small hours, the horse groomed at dawn, the chase in the morning, the small walk in the afternoon", () => {
    assert.equal(I.plan(ctx("day", { phase: "night", rising: true })).scene, "oven");
    assert.equal(I.plan(ctx("day", { phase: "dawn", rising: true })).scene, "groom");
    assert.equal(I.plan(ctx("day", { phase: "morning", rising: true })).scene, "chase");
    for (const seq of [0, 1, 2, 3]) {
      const p = I.plan(ctx("day", { phase: "afternoon" }), seq);
      assert.deepEqual([p.scene, p.kids, p.fire], ["walk", 2, true], `afternoon ${seq}`);
    }
  });
  test("dusk and the evening on the day: the walk on the first and odd sequences, doors on the even ones; null rising is the evening", () => {
    for (const [phase, rising] of [["dusk", false], ["night", false], ["night", null]]) {
      const scenes = [0, 1, 2, 3, 4, 5].map((s) => I.plan(ctx("day", { phase, rising }), s).scene);
      assert.deepEqual(scenes, ["walk", "walk", "doors", "walk", "doors", "walk"], `${phase} ${rising}`);
    }
  });
  test("the walk: 3 children, 4 on a screen at least 1000 px wide, 2 in the afternoon and in exceptional weather", () => {
    assert.equal(I.plan(ctx("day"), 0, 800).kids, 3);
    assert.equal(I.plan(ctx("day"), 0, 1280).kids, 4);
    assert.equal(I.plan(ctx("day", { phase: "afternoon" }), 0, 1280).kids, 2);
    assert.equal(I.plan(ctx("day", wx("exceptional")), 0, 1280).kids, 2);
  });
  test("the walk's line fits the route before the fire: the goose ahead, St Martin, then fewer children on a short one, none when not even one fits", () => {
    const w = { goose: 34, martin: 50, kid: 28 };
    // goose to St Martin 38 px, St Martin to the first child 35, child to child 24
    assert.equal(I.kidsFor(1000, 4, w), 4);
    assert.equal(I.kidsFor(38 + 35 + 72, 4, w), 4);
    assert.equal(I.kidsFor(38 + 35 + 71, 4, w), 3);
    assert.equal(I.kidsFor(38 + 35 + 24, 4, w), 2);
    assert.equal(I.kidsFor(38 + 35, 3, w), 1);
    assert.equal(I.kidsFor(38 + 34, 3, w), 0, "not even one: none, never a child off the line");
    assert.equal(I.kidsFor(20, 3, w), 0);
    assert.equal(I.lineLen(2, w), 38 + 35 + 24);
    assert.equal(I.LINE_MIN, 2, "a line that stops at the fire or a door has at least two children");
  });
  test("the line's stop counts only the route before it that runs the same way at the same height, on the children's side of the fire or door", () => {
    // the line of four is 38 + 35 + 3 × 24 = 145 px; one child needs 73, two 97
    const Sp = { goose: { w: 34 }, martin: { w: 50 }, kid0: { w: 28 }, door: { w: 40 } }, P = { kids: 4, back: 0 };
    const leg = (x0, x1, c = null) => ({ c, x0, x1, y: 0 });
    assert.deepEqual(I.lineStop(Sp, P, [leg(0, 600)], 0, 500, 550, true), { x: 500, n: 4 }, "one long leg");
    // the leg before runs the other way (a turn on the card above): not counted
    assert.equal(I.lineStop(Sp, P, [leg(0, 600), leg(500, 100)], 1, 300, 250, true).n, 4);
    assert.equal(I.lineStop(Sp, P, [leg(0, 600), leg(500, 100)], 1, 420, 380, true).n, 1);
    // the leg before runs the same way: counted while wholly short of the fire
    assert.equal(I.lineStop(Sp, P, [leg(0, 100), leg(150, 600)], 1, 200, 300, true).n, 4);
    assert.equal(I.lineStop(Sp, P, [leg(0, 500), leg(100, 300)], 1, 180, 280, true).n, 1, "the leg before reaches past the fire");
    assert.equal(I.lineStop(Sp, P, [{ ...leg(0, 100), y: -64 }, leg(150, 600)], 1, 200, 300, true).n, 0, "the leg before is on a card above: not counted");
    // a dry run leaves the legs as they were
    const c = { l: 0, r: 400, left: 0, width: 400 }, ls = [leg(0, 100), leg(374, 300, c)];
    I.lineStop(Sp, P, ls, 1, 320, 280, true);
    assert.deepEqual([ls[1].x0, ls[1].x1], [374, 300]);
    // the door at three quarters of its card, the goose short of it
    assert.deepEqual(I.doorStop(Sp, P, [leg(600, 500), leg(26, 374, c)], 1, null, true), { x: 255, n: 4 });
    // no fire, no door: the end of the leg whose stretch holds the most children
    assert.deepEqual(I.wayStop(Sp, P, [leg(0, 100), leg(600, 200)]), { leg: 1, x: 229, n: 4 });
    assert.equal(I.wayStop(Sp, P, [leg(0, 90), leg(300, 200)]).n, 0, "too short for even one child: none walks");
  });
  test("the special days of the phases rule: every phase has a scene; the day has the horse with lanterns and a fire (or a door) and the goose", () => {
    const WALKERS = { walk: ["horse", "lanterns", "goose"], doors: ["lanterns", "goose"], groom: ["horse", "goose"], chase: ["goose"], oven: ["goose"], making: ["goose"], quiet: ["goose"] };
    const days = {
      a: [["night", false], ["night", true]],
      b: [["morning", true], ["afternoon", false]],
      c: [["night", true], ["dawn", true], ["dusk", false], ["night", false]],
      d: [["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false]],
    };
    for (const [name, phases] of Object.entries(days)) {
      for (const part of ["lead", "day"]) {
        const plans = phases.flatMap(([phase, rising]) => [0, 1, 2].map((s) => I.plan(ctx(part, { phase, rising }), s)));
        for (const p of plans) assert.ok(WALKERS[p.scene], `${name} ${part}: ${p.scene}`);
        if (part !== "day") continue;
        const walk = plans.find((p) => p.scene === "walk");
        // (a) the evening's walk, (b) the afternoon's, (c) and (d) dusk's
        assert.ok(walk, `${name}: the walk plays`);
        assert.ok(walk.end === "fire" || walk.end === "door", `${name}: it ends at the fire or a door`);
        assert.ok(plans.some((p) => WALKERS[p.scene].includes("goose")), `${name}: the goose`);
      }
    }
  });
});

describe("the cloak shared from close by", () => {
  const L = { c: { el: {} }, x0: 100, x1: 400, y: 200 };
  const rider = (x, y = 200, d = 1) => ({ x, y, d, w: 72 });
  const hand = (a, x) => x + a.d * (I.CLOAK_FROM[0] - a.w / 2);
  test("St Martin rides up on the man's card until his hand is over the man's shoulders, then lays the half (never thrown)", () => {
    const a = rider(150), to = { x: 330, y: 170 }, x = I.cloakSpot(L, a, to);
    assert.ok(x > a.x, `he rides up (${x})`);
    assert.ok(Math.abs(hand(a, x) - to.x) <= I.CLOAK_SHORT + 1, "his hand just short of the man's middle");
    const b = rider(330, 200, -1), tb = { x: 150, y: 170 }, xb = I.cloakSpot(L, b, tb);
    assert.ok(xb < b.x && Math.abs(hand(b, xb) - tb.x) <= I.CLOAK_SHORT + 1, "the other way too");
  });
  test("on another card than the man's, or where the man's leg ends before he is close, the beat is left out", () => {
    assert.equal(I.cloakSpot(L, rider(60), { x: 330 }), null, "off the man's leg (the previous card)");
    assert.equal(I.cloakSpot(L, rider(150, 240), { x: 330 }), null, "on a card lower down");
    assert.equal(I.cloakSpot(null, rider(150), { x: 330 }), null, "no leg on the man's card");
    assert.equal(I.cloakSpot({ ...L, x1: 200 }, rider(150), { x: 330 }), null, "the leg ends too far from the man");
  });
});

describe("weather and temperature", () => {
  test("lanterns hang from the umbrellas in rain and storm, else they are carried on their sticks", () => {
    for (const f of Object.keys(FAMILIES)) assert.equal(I.plan(ctx("day", wx(f))).lanterns, f === "rain" || f === "storm" ? "hang" : "stick", f);
  });
  test("no bonfire in a storm or exceptional weather: the walk ends at a door", () => {
    for (const f of Object.keys(FAMILIES)) {
      const p = I.plan(ctx("day", wx(f)));
      const wild = f === "storm" || f === "exceptional";
      assert.deepEqual([p.fire, p.end], wild ? [false, "door"] : [true, "fire"], f);
    }
  });
  test("lantern glow: none by morning light, 34 in the afternoon, 70 at dusk, 80 at night; 30 % larger in fog, and lit in every phase there", () => {
    const g = (phase, f = "clear") => I.plan(ctx("day", { phase, ...wx(f) })).glow;
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((p) => g(p)), [0, 0, 34, 70, 80]);
    assert.deepEqual(["dawn", "morning", "afternoon", "dusk", "night"].map((p) => g(p, "fog")), [44, 44, 44, 91, 104]);
    assert.equal(I.plan(ctx("day", { phase: "morning" })).lit, false);
    assert.equal(I.plan(ctx("day", { phase: "morning", ...wx("fog") })).lit, true);
  });
  test("the one slip on ice goes to the goose (freezing without snow); the goose splashes only in rain, keeps close in a storm", () => {
    for (const band of BANDS) for (const f of Object.keys(FAMILIES)) {
      const p = I.plan(ctx("day", { band, ...wx(f) }));
      assert.equal(p.slip, band === "freezing" && f !== "snow" ? "goose" : null, `${band} ${f}`);
      assert.equal(p.goose === "splash", f === "rain", `${band} ${f}`);
    }
    assert.equal(I.plan(ctx("day", wx("storm"))).goose, "close");
    assert.equal(I.plan(ctx("day", wx("exceptional"))).goose, "walk");
  });
  test("the fire: small in rain and heat; the children stand further back when warm and hot; the tray steams in the cold", () => {
    assert.equal(I.plan(ctx("day", wx("rain"))).fireScale, 0.8);
    assert.deepEqual([I.plan(ctx("day", { band: "hot" })).fireScale, I.plan(ctx("day", { band: "hot" })).fireGlow], [0.7, 70]);
    assert.equal(I.plan(ctx("day")).fireScale, 1);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", { band })).back), [0, 0, 0, 0, 10, 16]);
    assert.deepEqual(BANDS.map((band) => I.plan(ctx("day", { band, phase: "dawn" })).steam), [true, true, false, false, false, false]);
  });
  test("the bonfire stays on its card for the walk and the day's doors, and leaves in a storm or with another scene", () => {
    for (const f of Object.keys(FAMILIES)) {
      const wild = f === "storm" || f === "exceptional";
      assert.equal(I.plan(ctx("day", wx(f)), 0).burns, !wild, `walk ${f}`);
      assert.equal(I.plan(ctx("day", wx(f)), 2).burns, !wild, `doors ${f}`);
    }
    assert.equal(I.plan(ctx("lead", { phase: "dusk" })).burns, false, "no fire on the eve");
    for (const phase of ["dawn", "morning"]) assert.equal(I.plan(ctx("day", { phase, rising: true })).burns, false, phase);
    // what each scene keeps of the decorations already drawn: nothing of another scene's
    assert.deepEqual(I.KEEPS.oven, ["oven"]);
    assert.deepEqual(I.KEEPS.groom, ["tray"]);
    for (const s of ["walk", "doors"]) assert.deepEqual(I.KEEPS[s], ["fire", "basket", "traveller"], `${s}: the man stays by the fire`);
    assert.ok(!I.KEEPS.making.includes("oven") && !I.KEEPS.doors.includes("tray") && !I.KEEPS.walk.includes("making"));
  });
  test("the lanterns' swing follows the shared wind: limp in rain, a breeze, windy, a storm", () => {
    assert.equal(I.plan(ctx("day", wx("rain"))).swing, 0);
    assert.equal(I.plan(ctx("day")).swing, 1);
    assert.equal(I.plan(ctx("day", { family: "partly", condition: "windy" })).swing, 2);
    assert.equal(I.plan(ctx("day", wx("storm"))).swing, 3);
  });
  test("plan never throws and always names a scene, in every family, band, phase and rising", () => {
    for (const part of ["lead", "day"]) for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [true, false, null]) {
      const p = I.plan(ctx(part, { band, phase, rising, ...wx(f) }), 3);
      assert.ok(["making", "quiet", "doors", "walk", "groom", "chase", "oven"].includes(p.scene));
    }
  });
});

describe("the sprites", () => {
  const RED = new Set(["r", "d"]);
  test("the led horse at dawn: no red pixel at all; nothing above its back between the croup and the withers (not yet saddled)", () => {
    const { row, from, to } = I.BACK;
    I.HORSE.forEach((f, i) => {
      assert.ok(![...f.join("")].some((c) => RED.has(c)), `frame ${i}: no red`);
      for (let y = 0; y < row; y++) for (let x = from; x <= to; x++) assert.equal(f[y][x], ".", `frame ${i}: (${x}, ${y}) above the back`);
      for (let x = from; x <= to; x++) assert.notEqual(f[row][x], ".", `frame ${i}: the back is drawn at (${x}, ${row})`);
    });
    assert.equal(I.HORSE.length, 10);
    assert.deepEqual([I.HORSE[0][0].length, I.HORSE[0].length], [34, 21]);
  });
  test("St Martin: 12 frames of 24 × 27 on both sheets; the long red cloak over the croup, the half one to the waist", () => {
    const { MARTIN: F, MARTIN_HALF: H, MT, CUT_ROW } = I;
    for (const s of [F, H]) { assert.equal(s.length, 12); for (const f of s) assert.deepEqual([f[0].length, f.length], [24, 27]); }
    const cloak = (f, y) => [...f[y + MT].slice(0, 9)].filter((c) => c === "r" || c === "d").length;
    for (const i of [0, 1, 2, 3, 6, 7, 8]) assert.ok(cloak(F[i], 10) >= 5, `frame ${i}: the cloak reaches over the croup`);
    for (let i = 0; i < 12; i++) {
      assert.ok(cloak(H[i], 2) >= 3, `half ${i}: the cloak on his shoulders`);
      for (let y = CUT_ROW + 1; y <= 12; y++) assert.equal(cloak(H[i], y), 0, `half ${i}: nothing of it below the cut, a walking bob allowed (row ${y})`);
    }
    assert.ok(F.every((f) => f.slice(0, 2).some((r) => r.includes("rrrrr")) && f.some((r) => r.includes("I"))), "the crested helmet");
    // no one leading: nothing to the right of the horse's nose
    for (const f of [...F, ...H]) for (const r of f) assert.ok(r.length === 24);
  });
  test("the sword: only in the three cutting frames, low (below his shoulders) and pointing back along the cloak, never ahead of him; put away after", () => {
    const { MARTIN: F, MARTIN_HALF: H, MT } = I;
    const blade = (f) => f.flatMap((r, y) => [...r].map((c, x) => (c === "g" ? [x, y] : null)).filter(Boolean));
    F.forEach((f, i) => {
      const b = blade(f);
      if (i < 8 || i > 10) { assert.equal(b.length, 0, `frame ${i}: no blade`); return; }
      assert.ok(b.length >= 3, `frame ${i}: the blade`);
      for (const [x, y] of b) { assert.ok(y >= MT + 4, `frame ${i}: (${x}, ${y}) low`); assert.ok(x <= 8, `frame ${i}: (${x}, ${y}) behind him, over the cloak`); }
    });
    H.forEach((f, i) => assert.equal(blade(f).length, 0, `half ${i}: no blade`));
  });
  test("the cut: across the cloak in two steps; then the half held out in his hand, and his hand empty as it goes", () => {
    const { MARTIN: F, MARTIN_HALF: H, MT, CUT_ROW, MARTIN_FR: R } = I;
    const gap = (f) => [...f[CUT_ROW + MT].slice(3, 9)].filter((c) => c === ".").length;
    assert.deepEqual([R.draw, R.cut, R.through].map((i) => gap(F[i])), [0, 3, 6]);
    const held = (f) => f.slice(MT + 5, MT + 10).reduce((n, r) => n + [...r.slice(14, 18)].filter((c) => c === "r").length, 0);
    assert.ok(held(F[R.give]) >= 12, "the cut half in his hand");
    assert.equal(held(H[R.give]), 0, "his hand empty as it goes");
  });
  test("the man by the fire: plain clothes and a staff; he looks up, then wears the half cloak (red only then)", () => {
    const T3 = I.TRAVELLER, red = (f) => [...f.join("")].filter((c) => c === "r" || c === "d").length;
    assert.equal(T3.length, 3);
    for (const f of T3) assert.deepEqual([f[0].length, f.length], [14, 13]);
    assert.deepEqual(T3.map(red), [0, 0, red(T3[2])]);
    assert.ok(red(T3[2]) >= 20, "the half cloak round his shoulders");
    assert.ok(T3.every((f) => f.filter((r) => r[1] === "b").length >= 9), "his staff");
  });
  test("the bonfire: the three flame frames have the same lit area (within one pixel); the laid logs none", () => {
    const lit = (f) => (f.join("").match(I.LIT) || []).length;
    const n = [1, 2, 3].map((i) => lit(I.BONFIRE[i]));
    assert.ok(Math.max(...n) - Math.min(...n) <= 1, `${n}`);
    assert.equal(lit(I.BONFIRE[0]), 0);
    assert.ok(lit(I.BONFIRE[4]) > 0 && lit(I.BONFIRE[4]) < 8, "a few embers");
  });
  test("lanterns: a lit frame and its unlit one differ only in the light, on the stick and hanging", () => {
    for (const L of [I.LANTERN, I.LANTERN_HANG]) {
      assert.equal(L.length, 8);
      for (let i = 0; i < 4; i++) {
        let diff = 0;
        L[i].forEach((r, y) => [...r].forEach((c, x) => { if (c !== L[i + 4][y][x]) { diff++; assert.equal(c, "F", `design ${i} at (${x}, ${y})`); } }));
        assert.ok(diff > 0, `design ${i}: the light goes`);
      }
    }
  });
  test("the overlay strips have as many frames as their bodies, on the outlined grid", () => {
    for (const [strip, body] of [["martinSnow", "martin"], ["martinHalfSnow", "martinHalf"], ["martinLit", "martin"], ["martinHalfLit", "martinHalf"], ["martinWet", "martin"], ["martinHalfWet", "martinHalf"], ["horseSnow", "horse"], ["horseShades", "horse"], ["kidSnow", "kid0"], ["kidShades", "kid0"], ["gooseSnow", "goose"], ["wmSnow", "weckmann"], ["wmShades", "weckmann"], ["lanternSnow", "lantern"]]) {
      const s = I.ART[strip].frames, b = I.ART[body].frames;
      assert.equal(s.length, b.length, strip);
      assert.deepEqual([s[0].length, s[0][0].length], [b[0].length + 2, b[0][0].length + 2], strip);
      assert.equal(I.ART[strip].ring, false, strip);
    }
  });
  test("dark glasses sit on the eyes: the man's (not the horse's), the children's and the bread man's", () => {
    const has = (frames) => frames.every((f) => f.some((r) => r.includes("k")));
    assert.ok(has(I.ART.horseShades.frames) && has(I.ART.kidShades.frames) && has(I.ART.wmShades.frames));
    I.ART.horseShades.frames.forEach((f, i) => { const y = f.findIndex((r) => r.includes("k")); assert.ok(f[y].indexOf("k") >= 25, `frame ${i}: on the man`); });
  });
  test("the three children share their frames, in three palettes; the goose, the bread man and the lantern have their frames", () => {
    assert.equal(I.KID.length, 10);
    assert.ok(I.ART.kid0.frames === I.ART.kid1.frames && I.ART.kid1.frames === I.ART.kid2.frames);
    assert.notEqual(I.ART.kid0.pal.P, I.ART.kid1.pal.P);
    assert.equal(I.GOOSE.length, 10);
    assert.equal(I.WECKMANN.length, 9);
    assert.deepEqual([I.BUN.length, I.TRAY.length, I.OVEN.length, I.BONFIRE.length, I.DOOR.length, I.MAKING.length], [3, 2, 2, 5, 3, 4]);
  });
});
