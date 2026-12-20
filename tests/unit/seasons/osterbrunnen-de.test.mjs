// Osterbrunnen: the window on the calendar (Good Friday to the Sunday after
// Easter), the beat each part, day and phase plays cold (the well always
// dressed, the keeper always there, the visit chosen by the day's number),
// the stand points beside the well's real box on its whole card at the left
// end, the middle and the right end in both directions, the weather looks,
// and the crown, eggs, water and figures' sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card, only } from "../env.mjs";

const S = T.season("osterbrunnen-de");
const {
  ART, OB_PAL, PEOPLE, ADULT, CHILD, CROWN, BASIN, ARCH_BANDS, EGG_COLS, LANTERN,
  LOOK_DRY, LOOK_WET, LOOK_SNOW, WELL_PX_W, FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_SIT, FRAME_POINT,
  weatherOf, cellOf, visitOf, plan, sideSlots, layout, layoutFar,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const count = (f, ch) => f.join("").split(ch).length - 1;
const has = (f, ch) => f.join("").includes(ch);
// Easter Sundays (Western), from the published table.
const EASTER = { 2026: [4, 5], 2027: [3, 28], 2028: [4, 16], 2029: [4, 1], 2030: [4, 21], 2031: [4, 13] };

describe("Osterbrunnen on the calendar", () => {
  test("Easter Sunday = Western Easter: 28 Mar 2027, 16 Apr 2028, 1 Apr 2029, 21 Apr 2030, 13 Apr 2031, always a Sunday", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), ["osterbrunnen-de", "day", 0], `${y}-${m}-${d}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.equal(n, T.CALENDAR.westernEaster(+y), `${y}: Western Easter`);
    }
  });
  test("the window is Good Friday to the Sunday after Easter (lead 2, after 7), nothing either side", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.equal(at(-3), null, `${y}: Thursday before`);
      assert.deepEqual(at(-2), ["lead", 0], `${y}: Good Friday`);
      assert.deepEqual(at(-1), ["lead", 1], `${y}: Holy Saturday`);
      assert.deepEqual(at(1), ["after", 0], `${y}: Easter Monday`);
      assert.deepEqual(at(7), ["after", 6], `${y}: the Sunday after`);
      assert.equal(at(8), null, `${y}: the Monday after`);
    }
  });
  test("countdown and afterglow counters", () => {
    const gf = T.resolveDate(T.DAY.num(2027, 3, 26), [S]);
    assert.deepEqual([gf.part, gf.partDays, gf.daysToDay], ["lead", 2, 2]);
    const sat = T.resolveDate(T.DAY.num(2027, 3, 27), [S]);
    assert.deepEqual([sat.part, sat.daysToDay], ["lead", 1]);
    const last = T.resolveDate(T.DAY.num(2027, 4, 4), [S]);
    assert.deepEqual([last.part, last.partDays, last.daysFromDay], ["after", 7, 7]);
  });
  test("through the card with the others switched off; switched off it does not play", () => {
    const at = (date, cfg = only("osterbrunnen-de")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-28"), ["osterbrunnen-de", "day"]);
    assert.deepEqual(at("2027-03-26"), ["osterbrunnen-de", "lead"]);
    assert.deepEqual(at("2027-04-04"), ["osterbrunnen-de", "after"]);
    assert.equal(at("2027-03-28", { seasons: { ...only("osterbrunnen-de").seasons, "osterbrunnen-de": false } }), null);
  });
  test("beside the Easter shows on main it is never starved: it alone plays from the Tuesday after Easter", () => {
    const both = [S, T.season("ostern-de")];
    const n = T.DAY.num(2027, 3, 28);
    for (let k = 2; k <= 7; k++) assert.deepEqual(T.resolveDate(n + k, both)?.id, "osterbrunnen-de", `day +${k}`);
    assert.ok(["osterbrunnen-de", "ostern-de"].includes(T.resolveDate(n + 1, both)?.id), "Easter Monday: one of the two");
    assert.equal(S.snowCaps, true);
  });
});

describe("Osterbrunnen: the beat per part, day and phase (cold)", () => {
  const c = (part, o = {}) => plan({ part, phase: "afternoon", family: "clear", band: "mild", condition: "sunny", dayIndex: 0, daysToDay: part === "lead" ? 2 - (o.dayIndex || 0) : 0, daysFromDay: part === "after" ? (o.dayIndex || 0) + 1 : 0, ...o });
  test("Good Friday is quiet in every cell: the keeper alone, no visitors, the well dressed", () => {
    for (const [phase, rising] of [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]]) {
      const p = c("lead", { dayIndex: 0, phase, rising });
      assert.equal(p.visit, "none", `${phase} rising=${rising}`);
      assert.ok(["quiet", "lantern"].includes(p.scene), `${phase}: ${p.scene}`);
      assert.equal(p.child, false);
    }
    assert.equal(c("lead", { dayIndex: 0, phase: "afternoon" }).scene, "quiet");
    assert.equal(c("lead", { dayIndex: 0, phase: "night", rising: false }).scene, "lantern", "at night he comes by with the lantern");
  });
  test("Holy Saturday: the keeper tidies; by day one visitor watches, at dawn and dusk he tidies alone", () => {
    assert.deepEqual([c("lead", { dayIndex: 1, phase: "dawn" }).scene, c("lead", { dayIndex: 1, phase: "dawn" }).visit], ["tidy", "none"]);
    assert.deepEqual([c("lead", { dayIndex: 1, phase: "morning" }).scene, c("lead", { dayIndex: 1, phase: "morning" }).visit], ["tidyvisit", "single"]);
    assert.equal(c("lead", { dayIndex: 1, phase: "afternoon" }).scene, "tidyvisit");
    assert.deepEqual([c("lead", { dayIndex: 1, phase: "dusk" }).scene, c("lead", { dayIndex: 1, phase: "dusk" }).visit], ["tidy", "none"]);
    assert.equal(c("lead", { dayIndex: 1, phase: "night", rising: true }).scene, "lantern");
  });
  test("Easter Sunday is the family: grown-ups at dawn and dusk, the child by day, never in the small hours", () => {
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) {
      const p = c("day", { phase });
      assert.deepEqual([p.scene, p.visit], ["family", "family"], phase);
    }
    assert.equal(c("day", { phase: "morning" }).child, true);
    assert.equal(c("day", { phase: "afternoon" }).child, true);
    assert.equal(c("day", { phase: "dawn" }).child, false);
    assert.equal(c("day", { phase: "dusk" }).child, false);
    assert.deepEqual([c("day", { phase: "night", rising: true }).scene, c("day", { phase: "night", rising: true }).child], ["lantern", false]);
    assert.equal(c("day", { phase: "night", rising: false }).scene, "lantern");
  });
  test("the day's number chooses the visit in the afterglow: couple, family, lone visitor, neighbours, and round again", () => {
    const kinds = [1, 2, 3, 4, 5, 6, 7].map((d) => visitOf({ part: "after", dayIndex: d - 1, daysFromDay: d }));
    assert.deepEqual(kinds, ["couple", "family", "solo", "neighbours", "couple", "family", "solo"]);
    assert.equal(visitOf({ part: "day", dayIndex: 0, daysFromDay: 0 }), "family");
    assert.equal(c("after", { dayIndex: 0, phase: "morning" }).scene, "couple");
    assert.equal(c("after", { dayIndex: 1, phase: "morning" }).child, true, "family day: the child by day");
    assert.equal(c("after", { dayIndex: 2, phase: "morning" }).scene, "solo");
    assert.equal(c("after", { dayIndex: 3, phase: "morning" }).scene, "neighbours");
    assert.equal(c("after", { dayIndex: 3, phase: "dawn" }).child, false);
  });
  test("the six cells of the day", () => {
    assert.equal(cellOf({ phase: "night", rising: true }), 0);
    assert.equal(cellOf({ phase: "dawn", rising: true }), 1);
    assert.equal(cellOf({ phase: "morning", rising: true }), 2);
    assert.equal(cellOf({ phase: "afternoon", rising: false }), 3);
    assert.equal(cellOf({ phase: "dusk", rising: false }), 4);
    assert.equal(cellOf({ phase: "night", rising: false }), 5);
    for (const part of ["lead", "day", "after"]) for (const phase of ["dawn", "morning", "afternoon", "dusk", "night"])
      assert.ok(typeof c(part, { phase, rising: phase === "night" }).scene === "string", `${part} ${phase}`);
  });
});

describe("Osterbrunnen: weather and temperature looks", () => {
  const w = (family, condition = "x", band = "mild") => weatherOf({ family, condition, band });
  test("rain and storm wet the well, snow lays its white look, otherwise dry; the wind levels follow", () => {
    assert.equal(w("rain", "rainy").look, LOOK_WET);
    assert.equal(w("storm", "lightning-rainy").look, LOOK_WET);
    assert.equal(w("snow", "snowy").look, LOOK_SNOW);
    assert.equal(w("clear", "sunny").look, LOOK_DRY);
    assert.equal(w("fog", "fog").look, LOOK_DRY);
    assert.equal(w("storm", "lightning-rainy").wind, 3);
    assert.equal(w("rain", "rainy").wind, 0);
    assert.equal(w("partly", "windy").wind, 2);
    assert.equal(w("clear", "sunny").wind, 1);
  });
  test("the visit plays in every family and band; only the looks change", () => {
    for (const [family, condition] of [["clear", "sunny"], ["rain", "rainy"], ["storm", "lightning-rainy"], ["snow", "snowy"], ["fog", "fog"], ["cloudy", "cloudy"]])
      for (const band of ["freezing", "cold", "mild", "hot"]) {
        const p = plan({ part: "day", phase: "afternoon", family, condition, band, dayIndex: 0 });
        assert.deepEqual([p.scene, p.visit], ["family", "family"], `${family} ${band}`);
      }
  });
});

// The stand points: the well's real box (108 px wide) on its whole card leg.
const LEG = { x0: 0, x1: 400, y: 0 };
const boxes = { left: { x: 2, w: 108 }, middle: { x: 146, w: 108 }, right: { x: 290, w: 108 } };
const placed = (lay) => [lay.keeper, ...lay.visitors].filter(Boolean);
function assertClear(box, leg, lay, label) {
  const ps = placed(lay);
  for (const p of ps) {
    const h = { keeper: 17, visitorA: 17, visitorB: 17, child: 14 }[p.kind];
    assert.ok(p.x - h >= leg.x0 && p.x + h <= leg.x1, `${label}: ${p.kind} at ${p.x} on the leg`);
    assert.ok(p.x + h <= box.x - 4 || p.x - h >= box.x + box.w + 4, `${label}: ${p.kind} clear of the well's reserve`);
  }
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++)
    assert.ok(Math.abs(ps[i].x - ps[j].x) >= 34, `${label}: ${ps[i].kind} and ${ps[j].kind} apart`);
}
const visitPlan = (visit, child = false) => ({ scene: visit, visit, child, keeper: "visit" });

describe("Osterbrunnen: where everybody stands", () => {
  test("with the well at the left end, the middle or the right end, in both directions, nobody stands on the well or on another figure", () => {
    for (const [at, box] of Object.entries(boxes)) for (const pref of [-1, 1])
      for (const [visit, child] of [["couple", false], ["family", true], ["solo", false], ["single", false], ["neighbours", false]]) {
        const lay = layout(box, LEG, visitPlan(visit, child), pref);
        assertClear(box, LEG, lay, `${visit} pref=${pref} well ${at}`);
        assert.ok(lay.keeper || lay.visitors.length, `${visit} ${at}: somebody stands`);
      }
  });
  test("the keeper stands opposite the visitors when there is room, facing them across the well", () => {
    const lay = layout(boxes.middle, LEG, visitPlan("couple"), -1);
    assert.ok(lay.keeper.x > boxes.middle.x, "keeper on the far side");
    assert.equal(lay.keeper.dir, -1, "facing the visitors");
    assert.ok(lay.visitors.every((v) => v.x < boxes.middle.x && v.dir === 1), "visitors face the well");
    const layR = layout(boxes.middle, LEG, visitPlan("family", true), 1);
    assert.ok(layR.keeper.x < boxes.middle.x && layR.keeper.dir === 1, "mirrored: keeper left, facing right");
    assert.ok(layR.visitors.every((v) => v.dir === -1), "mirrored visitors face the well");
  });
  test("on a short side everyone stands on the side with room, the keeper nearest the well, and whoever has no room is left out", () => {
    // Well hard left, visitors would come from the left: they all stand right.
    const lay = layout(boxes.left, LEG, visitPlan("family", true), -1);
    assert.ok(lay.keeper && lay.keeper.x > boxes.left.x + boxes.left.w, "all on the right");
    assert.ok(lay.visitors.length >= 1 && lay.visitors.every((v) => v.x > lay.keeper.x), "keeper nearest the well");
    assert.ok(lay.keeper.dir === 1, "the keeper faces his visitors");
    assertClear(boxes.left, LEG, lay, "short left side");
    // A narrow card where the child has no room: the child is left out, the adults stand.
    const narrow = { x0: 0, x1: 210, y: 0 }, nb = { x: 51, w: 108 };
    const nl = layout(nb, narrow, visitPlan("family", true), -1);
    assertClear(nb, narrow, nl, "narrow card");
    assert.ok(!nl.visitors.some((v) => v.kind === "child"), "the child is left out");
    assert.ok(nl.visitors.some((v) => v.kind === "visitorA"), "the leader still stands");
  });
  test("two neighbours meet facing each other both ways, the keeper behind the first of them", () => {
    const lay = layout(boxes.middle, LEG, visitPlan("neighbours"), 1);
    assert.deepEqual(lay.visitors.map((v) => [v.kind, v.dir]), [["visitorA", 1], ["visitorB", -1]]);
    assert.ok(lay.visitors[0].x < boxes.middle.x && lay.visitors[1].x > boxes.middle.x + boxes.middle.w, "one each side");
    assert.ok(lay.keeper && Math.abs(lay.keeper.x - lay.visitors[0].x) >= 34, "the keeper behind, apart");
    const layL = layout(boxes.left, LEG, visitPlan("neighbours"), -1);
    assertClear(boxes.left, LEG, layL, "neighbours, well left");
    assert.ok(layL.visitors.every((v) => (v.x < boxes.left.x) === (v.dir === 1)), "each neighbour faces the well");
  });
  test("the lone visitor's second look is from the other side, the keeper behind him there", () => {
    const far = layoutFar(boxes.middle, LEG, -1);
    assert.ok(far.visitor.x > boxes.middle.x && far.visitor.dir === -1, "around the other side");
    assert.ok(far.keeper && far.keeper.x > far.visitor.x, "the keeper behind, outward");
    const farL = layoutFar(boxes.left, LEG, -1);
    assert.ok(!farL.visitor || farL.visitor.x > boxes.left.x, "never through the well");
    assertClear(boxes.left, LEG, { keeper: farL.keeper, visitors: farL.visitor ? [farL.visitor] : [] }, "solo far, well left");
  });
  test("the keeper alone takes the side with room, facing the well", () => {
    for (const pref of [-1, 1]) {
      const lay = layout(boxes.left, LEG, { scene: "quiet", visit: "none", keeper: "alone", child: false }, pref);
      assert.ok(lay.keeper, "the keeper stands");
      assertClear(boxes.left, LEG, lay, `keeper alone pref=${pref}`);
      assert.equal(lay.keeper.dir, lay.keeper.x < boxes.left.x ? 1 : -1, "facing the well");
    }
    const none = layout({ x: 0, w: 400 }, LEG, { scene: "quiet", visit: "none", keeper: "alone", child: false }, 1);
    assert.equal(none.keeper, null, "no room anywhere: nobody is clamped on");
  });
});

describe("Osterbrunnen: sprites", () => {
  test("the crown: at least four arches with daylight between them, garlands thick enough to see", () => {
    assert.ok(ARCH_BANDS.length >= 4, "four arches");
    for (let i = 1; i < ARCH_BANDS.length; i++) assert.ok(ARCH_BANDS[i - 1][0] - ARCH_BANDS[i][0] >= 4, "daylight between arches");
    const row = CROWN[0][18];
    const runs = [];
    for (let x = 0; x < 26; x++) if (row[x] !== "." && (x === 0 || row[x - 1] === ".")) runs.push(x);
    assert.ok(runs.length >= 4, `four green bands on the left half of row 18 (${runs})`);
    for (let i = 1; i < runs.length; i++) assert.ok(runs[i] - runs[i - 1] > 2, "clear daylight between the bands");
    assert.ok(count(CROWN[0], "G") + count(CROWN[0], "L") >= 200, "the garlands are thick");
    assert.ok(has(CROWN[0], "L"), "pale tips on the crown");
  });
  test("the eggs: large enough to be eggs (3 by 4), with a stripe or a dot on some, strung along every arch and round the ring", () => {
    const eggPx = EGG_COLS.reduce((n, ch) => n + count(CROWN[0], ch), 0);
    assert.ok(eggPx >= 180, `many painted eggs (${eggPx} px)`);
    for (const ch of ["r", "y", "u", "O"]) assert.ok(count(CROWN[0], ch) >= 12, `eggs of ${ch}`);
    assert.ok(CROWN[0].some((r) => /nnn/.test(r)), "a striped egg");
    assert.ok(CROWN[0].some((r) => /k/.test(r)) && count(CROWN[0], "k") >= 20, "dotted eggs and strings");
    // Eggs round the ring at the foot: egg colours across the ring rows.
    const ring = CROWN[0].slice(29, 34).join("");
    for (const ch of ["r", "y", "u"]) assert.ok(ring.split(ch).length - 1 >= 3, `ring eggs of ${ch}`);
    // Along every arch: egg colours near sampled points of each band's curve.
    for (const [rx, ry] of ARCH_BANDS) {
      let hits = 0;
      const steps = Math.round(rx * 2.4);
      for (let i = 2; i <= steps; i += 3) {
        const a = Math.PI - (i / steps) * Math.PI;
        const x = Math.round(26 + rx * Math.cos(a)), y = Math.round(31 - ry * Math.sin(a)) + 1;
        let found = false;
        for (let dy = -2; dy <= 2 && !found; dy++) for (let dx = -2; dx <= 2; dx++)
          if (EGG_COLS.includes(CROWN[0][y + dy]?.[x + dx])) { found = true; break; }
        if (found) hits++;
      }
      assert.ok(hits >= 3, `eggs along the arch of radius ${rx} (${hits} hits)`);
    }
  });
  test("water runs visibly from the spout into the basin, and the glints move between frames", () => {
    for (const f of BASIN) assert.deepEqual(size([f]), [52, 12]);
    for (const k of [0, 2, 4]) {
      const stream = BASIN[k].slice(0, 5).map((r) => r[25] + r[26]).join("");
      assert.ok(/g|n/.test(stream), `frame ${k}: the stream reaches the basin`);
      assert.notDeepEqual(BASIN[k][4], BASIN[k + 1][4], `frame ${k}: the glints move`);
    }
    assert.ok(count(BASIN[LOOK_WET * 2].slice(0, 5), "g") > count(BASIN[0].slice(0, 5), "g"), "the wet stream runs fuller");
    assert.ok(has(BASIN[LOOK_WET * 2], "v"), "drips at the wet rim");
    assert.ok(CROWN[0].slice(24, 32).some((r) => r[25] === "g" || r[26] === "g"), "the stream falls from the spout lip");
    assert.ok(has(CROWN[0], "i"), "the iron spout");
  });
  test("wet and snowy looks differ from dry: darker wet green with beads, snow on the crown top and rim", () => {
    assert.ok(count(CROWN[LOOK_WET * 2], "D") > 100 && !has(CROWN[LOOK_WET * 2], "G"), "wet green, no dry green");
    assert.ok(has(CROWN[LOOK_WET * 2], "v"), "beads on the wet crown");
    assert.ok(count(CROWN[LOOK_SNOW * 2].slice(0, 6), "n") > count(CROWN[0].slice(0, 6), "n"), "snow on the crown top");
    assert.ok(/^n+$/.test(BASIN[LOOK_SNOW * 2][2].slice(4, 20)), "snow on the basin rim");
  });
  test("the people: one tinted adult body in three coats, a smaller child; every posed frame exists", () => {
    assert.equal(ADULT.length, 10, "walk, jump, slip, stand, reach, look, sit");
    for (const f of [FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_SIT]) assert.ok(ADULT[f], `adult frame ${f}`);
    assert.notDeepEqual(ADULT[FRAME_REACH], ADULT[FRAME_STAND], "the reach differs from standing");
    assert.notDeepEqual(ADULT[FRAME_LOOK], ADULT[FRAME_STAND], "the look differs from standing");
    assert.notDeepEqual(ADULT[FRAME_SIT], ADULT[FRAME_STAND], "sitting differs from standing");
    assert.equal(CHILD.length, 8);
    assert.ok(CHILD[FRAME_POINT] && CHILD[FRAME_POINT][3].length === 11, "the child's point exists");
    assert.deepEqual(size(ADULT), [14, 18]);
    assert.deepEqual(size(CHILD), [11, 14]);
    for (const [who, frames] of [["adult", ADULT], ["child", CHILD]]) for (const [i, f] of frames.entries())
      assert.ok(f.every((r) => r.length === f[0].length), `${who} frame ${i}: every row the same width`);
    assert.ok(has(ADULT[0], "J") && has(ADULT[0], "P"), "the base body before tinting");
    const jacket = (pal) => null;
    void jacket;
    for (const who of ["keeper", "visitorA", "visitorB"]) {
      const f = ART[who].frames[FRAME_STAND].join("");
      assert.ok(!/[HJ PW]/.test(f.replace(/[sk]/g, "")), `${who}: tinted, no capitals left`);
    }
    assert.ok(ART.keeper.frames[FRAME_STAND].join("").includes("t"), "the keeper's teal jacket");
    assert.ok(ART.visitorA.frames[FRAME_STAND].join("").includes("u"), "the first visitor's blue coat");
    assert.ok(ART.child.frames[0].join("").includes("y"), "the child's yellow coat");
    assert.equal(PEOPLE.keeper.J, "t");
  });
  test("snow and shade overlays sit on the outlined grids, one art pixel larger, ringed off", () => {
    for (const [base, ov] of [[ART.keeper.frames, ART.keeperSnow], [ART.child.frames, ART.childSnow]]) {
      assert.deepEqual(size(ov.frames), [base[0][0].length + 2, base[0].length + 2]);
      assert.equal(ov.frames.length, base.length);
      assert.equal(ov.ring, false);
    }
    for (const key of ["keeperShades", "visitorAShades", "childShades"]) {
      assert.equal(ART[key].ring, false);
      assert.equal(ART[key].frames.length, ART[{ keeperShades: "keeper", visitorAShades: "visitorA", childShades: "child" }[key]].frames.length, key);
    }
    assert.ok(has(ART.keeperSnow.frames[FRAME_STAND], "n"), "snow rests on the keeper");
    assert.ok(has(ART.keeperShades.frames[FRAME_STAND], "k"), "shades on the keeper's face");
  });
  test("the lantern is a warm glass in a dark frame; only the show's palette is used", () => {
    assert.deepEqual(size([LANTERN]), [5, 7]);
    assert.ok(has(LANTERN, "y") && has(LANTERN, "n") && has(LANTERN, "a"), "a lit lantern");
    assert.ok(WELL_PX_W >= 100, "the well reads at card size");
    for (const d of Object.values(ART)) assert.ok(!d.pal || d.pal === OB_PAL, "one palette");
    for (const v of Object.values(OB_PAL)) assert.ok(/^#[0-9a-f]{6}$/i.test(v), "every colour a hex value");
  });
});

test("the well's place and leg come from the props helper, used under its own name", () => {
  const src = readFileSync(new URL("../../../src/seasons/osterbrunnen-de.js", import.meta.url), "utf8");
  assert.match(src, /propLeg\(run,/, "propLeg places the figures");
  assert.match(src, /propSet\(run, (live|d), \{ look: lk \}, false\)/, "weather redraws without a dip");
  assert.doesNotMatch(src, /\b(function|const|let)\s+(propLeg|propSet|propLive|grid|px|hl|line|out|blank|stamp|tint|snowTop|shadesOn)\b/);
  assert.doesNotMatch(src, /getHours|setTimeout|setInterval|requestAnimationFrame|addEventListener|fetch\(/);
});
