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
  ART, OB_PAL, PEOPLE, ADULT, ADULT_SETS, CHILD, CROWN, BASIN, ARCH_BANDS, EGG_COLS, LANTERN,
  LOOK_DRY, LOOK_WET, LOOK_SNOW, SWAY_SPECS, WELL_PX_W, FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_BEND, FRAME_POINT,
  weatherOf, cell, visitOf, plan, sideSlots, layout, layoutFar, depthOf,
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
  test("the six cells of the day (the core's cell)", () => {
    assert.equal(cell({ phase: "night", rising: true }), 0);
    assert.equal(cell({ phase: "dawn", rising: true }), 1);
    assert.equal(cell({ phase: "morning", rising: true }), 2);
    assert.equal(cell({ phase: "afternoon", rising: false }), 3);
    assert.equal(cell({ phase: "dusk", rising: false }), 4);
    assert.equal(cell({ phase: "night", rising: false }), 5);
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
    assert.equal(p.dir, p.x < box.x ? 1 : -1, `${label}: ${p.kind} faces the well`);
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
        assert.ok(lay.keeper, `${visit} pref=${pref} well ${at}: the keeper always stands`);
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
    assert.ok(lay.keeper.dir === -1, "the keeper faces the well, not away from it");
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
    assert.equal(layL.visitors.length, 2, "both neighbours stand although the left side has no room");
    assert.ok(layL.visitors.every((v) => v.x > boxes.left.x + boxes.left.w && v.dir === -1), "both on the side with room, facing the well");
    assert.ok(layL.keeper && layL.keeper.x > layL.visitors[1].x, "the keeper behind the second neighbour");
    const layR = layout(boxes.right, LEG, visitPlan("neighbours"), 1);
    assertClear(boxes.right, LEG, layR, "neighbours, well right");
    assert.equal(layR.visitors.length, 2, "both neighbours stand although the right side has no room");
    assert.ok(layR.visitors.every((v) => v.x < boxes.right.x && v.dir === 1), "both on the left, facing the well");
    assert.ok(layR.keeper, "the keeper stands too");
  });
  test("the lone visitor's second look is from the other side than the first, behind the keeper there", () => {
    // Compare against the same sequence's first look, not a fresh layout.
    for (const [at, box] of Object.entries(boxes)) for (const pref of [-1, 1]) {
      const first = layout(box, LEG, visitPlan("solo"), pref);
      const fv = first.visitors[0];
      assert.ok(fv, `${at} pref=${pref}: the visitor stands first`);
      const kPos = first.keeper ? { side: first.keeper.x < box.x + box.w / 2 ? -1 : 1, depth: depthOf(box, first.keeper) } : null;
      const far = layoutFar(box, LEG, fv.side, kPos);
      if (far.visitor) {
        assert.equal(far.side, -fv.side, `${at} pref=${pref}: the second look is from the other side`);
        assert.equal(far.visitor.dir, far.visitor.x < box.x ? 1 : -1, `${at}: facing the well`);
        if (kPos && kPos.side === far.side) assert.ok(depthOf(box, far.visitor) > kPos.depth, `${at}: behind the keeper, never through him`);
        assertClear(box, LEG, { keeper: kPos && kPos.side === far.side ? first.keeper : null, visitors: [far.visitor] }, `solo far ${at} pref=${pref}`);
      } else {
        // No room on the far side: the card scene steps the visitor back and
        // looks again from his own side, where the step is a visible one;
        // assert that really is the geometry.
        const s = sideSlots(box, LEG, far.side, ["visitorA", "visitorB"]);
        assert.ok(!s.length || (kPos && kPos.side === far.side && s.length <= kPos.depth + 1), `${at} pref=${pref}: no far place free, so he steps back`);
      }
    }
    // A card that just fits the keeper on the far side and the visitor on
    // this one: no far place behind the keeper fits either, and the step
    // back to the card's edge is a few px, so there is no second look there.
    const edgeLeg = { x0: 0, x1: 210, y: 0 }, edgeBox = { x: 51, w: 108 };
    const edge = layout(edgeBox, edgeLeg, visitPlan("solo"), -1);
    assert.ok(edge.keeper && edge.visitors.length === 1, "edge card: keeper and visitor stand");
    const edgeFar = layoutFar(edgeBox, edgeLeg, edge.visitors[0].side, { side: edge.keeper.x < edgeBox.x ? -1 : 1, depth: depthOf(edgeBox, edge.keeper) });
    assert.equal(edgeFar.visitor, null, "edge card: no far place behind the keeper");
    assert.ok(Math.abs(edgeLeg.x0 + 20 - edge.visitors[0].x) < 12, "edge card: the step back is under 12 px, so no second look there");
    const first = layout(boxes.middle, LEG, visitPlan("solo"), -1);
    const far = layoutFar(boxes.middle, LEG, first.visitors[0].side, { side: 1, depth: depthOf(boxes.middle, first.keeper) });
    assert.ok(far.visitor.x > first.keeper.x && far.visitor.dir === -1, "behind the keeper on the far side");
  });
  test("the keeper alone takes the side with room, facing the well", () => {
    for (const pref of [-1, 1]) {
      const lay = layout(boxes.left, LEG, { scene: "quiet", visit: "none", keeper: "alone", child: false }, pref);
      assert.ok(lay.keeper, "the keeper stands");
      assertClear(boxes.left, LEG, lay, `keeper alone pref=${pref}`);
      assert.equal(lay.keeper.dir, lay.keeper.x < boxes.left.x ? 1 : -1, "facing the well");
    }
    // On a card too narrow for anybody beside the well the layout is empty;
    // that emptiness is the signal for the visit along the bottom edge,
    // where the keeper still walks. On a card the well is picked for first
    // (328 px and up) he always has his place.
    const narrowLeg = { x0: 10, x1: 188, y: 0 };
    const none = layout({ x: 45, w: 108 }, narrowLeg, { scene: "quiet", visit: "none", keeper: "alone", child: false }, 1);
    assert.ok(!none.keeper && !none.visitors.length, "a 198 px card fits nobody: the caller falls back to the bottom edge");
    const wideLeg = { x0: 10, x1: 318, y: 0 };
    assert.ok(layout({ x: 110, w: 108 }, wideLeg, { scene: "quiet", visit: "none", keeper: "alone", child: false }, 1).keeper, "a 328 px card always fits the keeper");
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
  test("the eggs: each an egg 4 by 5, taller than wide, narrower at the top and fuller below, with a band or a dot on some, along every arch and round the ring", () => {
    // Measure every egg-coloured blob: it must be a whole egg, not a speck.
    const eggSet = new Set([...EGG_COLS, "n"]); // n: the pale band, dot and highlight
    const f = CROWN[0], H = f.length, W = f[0].length, seen = new Set(), blobs = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!eggSet.has(f[y][x]) || seen.has(`${x},${y}`)) continue;
      const q = [[x, y]], pts = [];
      seen.add(`${x},${y}`);
      while (q.length) {
        const [cx, cy] = q.pop();
        pts.push([cx, cy]);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, ny = cy + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H && eggSet.has(f[ny][nx]) && !seen.has(`${nx},${ny}`)) { seen.add(`${nx},${ny}`); q.push([nx, ny]); }
        }
      }
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const rowW = (yy) => { const rx = pts.filter((p) => p[1] === yy).map((p) => p[0]); return rx.length ? Math.max(...rx) - Math.min(...rx) + 1 : 0; };
      blobs.push({ w: Math.max(...xs) - Math.min(...xs) + 1, h: Math.max(...ys) - Math.min(...ys) + 1, n: pts.length, topW: rowW(Math.min(...ys)), botW: rowW(Math.max(...ys)) });
    }
    const eggs = blobs.filter((b) => b.w >= 3);
    assert.ok(eggs.length >= 10, `whole eggs on the crown (${eggs.length} blobs, fewer and larger)`);
    for (const b of eggs) assert.ok(b.h === 5 && b.w === 4 && b.h > b.w && b.n >= 14, `an egg is 4 by 5 (${b.w}x${b.h}, ${b.n} px)`);
    for (const b of eggs) assert.ok(b.topW < b.botW, `an egg is narrower at the top (${b.topW} px) than below (${b.botW} px)`);
    for (const ch of ["r", "y", "u", "O", "m"]) assert.ok(count(CROWN[0], ch) >= 12, `eggs of ${ch}`);
    assert.ok(CROWN[0].some((r) => /nnnn/.test(r)), "a banded egg");
    // Eggs round the ring at the foot: egg colours across the ring rows.
    const ring = CROWN[0].slice(29, 34).join("");
    for (const ch of ["r", "y", "u"]) assert.ok(ring.split(ch).length - 1 >= 2, `ring eggs of ${ch}`);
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
      // The innermost arch is small and carries the hanging strings inside
      // it, so two eggs on it (plus the strings) is its share.
      assert.ok(hits >= (rx === 8 ? 2 : 3), `eggs along the arch of radius ${rx} (${hits} hits)`);
    }
    // The hanging string pictures carry even gaps between whole eggs.
    for (const key of ["stringA", "stringB"]) {
      const fr2 = ART[key].frames[0];
      assert.deepEqual([fr2[0].length, fr2.length], [5, 19], `${key} is one string`);
      assert.ok(fr2.some((r) => /nnnn/.test(r)) || fr2.join("").includes("n"), `${key} has patterned eggs`);
      const eggRows = fr2.map((r, y) => y).filter((y) => [...fr2[y]].some((ch) => eggSet.has(ch)));
      const blocks = [];
      for (const y of eggRows) {
        const last = blocks[blocks.length - 1];
        if (last && y === last[1] + 1) last[1] = y; else blocks.push([y, y]);
      }
      assert.equal(blocks.length, 3, `${key}: three eggs on the string`);
      for (const [a, b] of blocks) assert.equal(b - a + 1, 5, `${key}: each egg 5 rows`);
      const gaps = [blocks[1][0] - blocks[0][1] - 1, blocks[2][0] - blocks[1][1] - 1];
      assert.ok(gaps[0] > 0 && gaps[0] === gaps[1], `${key}: even gaps between the eggs (${gaps})`);
    }
  });
  test("water runs visibly from the spout into the basin, uncut by the ring or an egg, and the glints move between frames", () => {
    for (const f of BASIN) assert.deepEqual(size([f]), [52, 12]);
    for (const [fi, f] of CROWN.entries()) {
      // The whole fall: every row from the lip to the crown's foot (through
      // the ring rows) and on through the basin's rim rows to the water.
      for (let y = 25; y < 34; y++) assert.ok(f[y][26] === "g" || f[y][26] === "n", `crown frame ${fi} row ${y}: the stream is uncut`);
      assert.equal(f[31][26] === "G" || f[32][26] === "G", false, `crown frame ${fi}: no green row across the stream`);
      for (let y = 24; y <= 31; y++) assert.equal(f[y][24], "i", `crown frame ${fi} row ${y}: the spout post stands`);
      assert.ok([24, 25, 26, 27, 28, 29].every((x) => f[24][x] === "i"), `crown frame ${fi}: the lip is clear of eggs`);
    }
    for (const [fi, f] of BASIN.entries()) for (let y = 0; y <= 4; y++)
      assert.ok(f[y][26] === "g" || f[y][26] === "n", `basin frame ${fi} row ${y}: the stream reaches the water over the rim`);
    for (const k of [0, 2, 4]) assert.notDeepEqual(BASIN[k][4], BASIN[k + 1][4], `frame ${k}: the glints move`);
    assert.ok(count(BASIN[LOOK_WET * 2].slice(0, 5), "g") > count(BASIN[0].slice(0, 5), "g"), "the wet stream runs fuller");
    assert.ok(has(BASIN[LOOK_WET * 2], "v"), "drips at the wet rim");
    assert.ok(has(CROWN[0], "i"), "the iron spout");
  });
  test("wet and snowy looks differ from dry: darker wet green with beads, snow on the crown top and rim", () => {
    assert.ok(count(CROWN[LOOK_WET * 2], "D") > 100 && !has(CROWN[LOOK_WET * 2], "G"), "wet green, no dry green");
    assert.ok(has(CROWN[LOOK_WET * 2], "v"), "beads on the wet crown");
    assert.ok(count(CROWN[LOOK_SNOW * 2].slice(0, 6), "n") > count(CROWN[0].slice(0, 6), "n"), "snow on the crown top");
    assert.ok(/^n+$/.test(BASIN[LOOK_SNOW * 2][2].slice(4, 20)), "snow on the basin rim");
  });
  test("the swaying strings and tails take the crown's look: wet green in rain, a white top in snow", () => {
    for (const key of ["stringA", "stringB", "tailA", "tailB"]) {
      const frs = ART[key].frames;
      assert.equal(frs.length, 3, `${key}: one frame per look`);
      assert.ok(has(frs[LOOK_WET], "D") && !has(frs[LOOK_WET], "G"), `${key}: wet green, no dry green`);
      assert.ok(has(frs[LOOK_WET], "v"), `${key}: a bead in rain`);
      assert.equal(frs[LOOK_SNOW][0], ".nnn.", `${key}: a white top in snow`);
      assert.ok(has(frs[LOOK_SNOW], "G"), `${key}: green under the snow`);
    }
  });
  test("the right string in a storm swings clear of the spout post and lip", () => {
    const spec = SWAY_SPECS.find((s) => s.key === "stringB");
    const rad = (12 * Math.PI) / 180, ox = spec.x + 5; // origin: the top centre of the 10 px wide string
    const swungLeft = (px2, py2) => ox + (px2 - ox) * Math.cos(rad) - (py2 - spec.y) * Math.sin(rad);
    // Crown art plus its ringed border, 2 CSS px per art px: the lip ends at
    // art x 29, the post's right column is art x 27.
    const lipRight = (29 + 1) * 2 + 2, postRight = (27 + 1) * 2 + 2;
    // The lowest egg: left edge at spec.x, art rows 14..18 of the string.
    assert.ok(swungLeft(spec.x, spec.y + 28) > lipRight, "the egg's top corner clears the lip at a storm's swing");
    assert.ok(swungLeft(spec.x, spec.y + 38) > postRight, "the egg's bottom corner clears the post at a storm's swing");
  });
  test("the people: one tinted adult body in three coats, a smaller child; every posed frame exists", () => {
    assert.equal(ADULT.length, 10, "walk, jump, slip, stand, reach, look, bend");
    for (const f of [FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_BEND]) assert.ok(ADULT[f], `adult frame ${f}`);
    assert.notDeepEqual(ADULT[FRAME_REACH], ADULT[FRAME_STAND], "the reach differs from standing");
    assert.notDeepEqual(ADULT[FRAME_LOOK], ADULT[FRAME_STAND], "the look differs from standing");
    assert.notDeepEqual(ADULT[FRAME_BEND], ADULT[FRAME_STAND], "the bend differs from standing");
    // Each adult's head is their own, turned to the well with a raised hand
    // when they reach or look up at it.
    const heads = ["keeper", "visitorA", "visitorB"].map((w) => ADULT_SETS[w][FRAME_STAND].slice(0, 6).join(""));
    assert.equal(new Set(heads).size, 3, "three different heads");
    for (const who of ["keeper", "visitorA", "visitorB"]) {
      assert.ok(ADULT_SETS[who][FRAME_REACH][3].slice(12).includes("s"), `${who}: the reaching hand is up`);
      assert.ok(ADULT_SETS[who][FRAME_LOOK][3].slice(12).includes("s"), `${who}: the pointing hand is up`);
      assert.ok(ADULT_SETS[who][FRAME_LOOK][2].includes("k"), `${who}: an eye in the raised head`);
    }
    assert.equal(CHILD.length, 8);
    assert.ok(CHILD[FRAME_POINT] && CHILD[FRAME_POINT][3].length === 11, "the child's point exists");
    assert.deepEqual(size(ADULT), [14, 18]);
    assert.deepEqual(size(CHILD), [11, 14]);
    for (const [who, frames] of [["adult", ADULT], ["child", CHILD]]) for (const [i, f] of frames.entries())
      assert.ok(f.every((r) => r.length === f[0].length), `${who} frame ${i}: every row the same width`);
    assert.ok(has(ADULT[0], "J") && has(ADULT[0], "P"), "the base body before tinting");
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
    // Sunglasses in every frame, at the eyes of that frame: no posed frame
    // (reach, look, bend, jump, slip) may lose them.
    for (const key of ["keeperShades", "visitorAShades", "visitorBShades", "childShades"])
      for (const [i, fr2] of ART[key].frames.entries())
        assert.ok(has(fr2, "k"), `${key} frame ${i}: shades present`);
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
  assert.doesNotMatch(src, /\b(function|const|let)\s+(propLeg|propSet|propLive|grid|px|hl|line|out|blank|stamp|tint|snowTop|shadesOn|windOf|cell|sway)\b/);
  assert.match(src, /windOf\(ctx\)/, "the wind comes from the core's windOf");
  assert.match(src, /\bsway\(el, wind, o\)/, "the strings sway with the core's sway");
  assert.match(src, /prev\.currentTime/, "the sway phase is read from the old animation itself");
  assert.doesNotMatch(src, /ct\.currentTime/, "no currentTime is read where there is none");
  assert.doesNotMatch(src, /rotate\(/, "no hand-rolled turning of the crown");
  assert.doesNotMatch(src, /getHours|setTimeout|setInterval|requestAnimationFrame|addEventListener|fetch\(/);
});
