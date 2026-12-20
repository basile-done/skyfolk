// Vogelhochzeit: the window on the calendar (lead-up 24 Jan, the day
// 25 Jan, no afterglow), the beat each part and phase plays, the birds'
// weather flags and the sprite rules (the magpie told from the raven and
// the small birds, plain pastries, the child in everyday clothes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("vogelhochzeit-de");
const {
  ART, CHILD, CHILD_SNOW, GARDEN, GARDEN2, MAGPIE_BIRD, MAGPIE_WEDDING, RAVEN_FRAMES, PANE, BARS, FRAME,
  EMPTY_PLATE, FILLED_PLATE, PASTRY_BIRD, NEST_PASTRY, weatherOf, paneOf, plan, sillData, plateFor, bowFacing, paradeOffsets, routeCards, clearOfWindow, bowStop,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Vogelhochzeit on the calendar", () => {
  test("lead-up 24 Jan, the day 25 Jan, nothing after, every year (samples 2027–2031)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 1, 23), null, `${y}-01-23`);
      assert.deepEqual(beat(y, 1, 24), ["vogelhochzeit-de", "lead", 0]);
      assert.deepEqual(beat(y, 1, 25), ["vogelhochzeit-de", "day", 0]);
      assert.equal(beat(y, 1, 26), null, `${y}-01-26`);
    }
  });
  test("the one lead-up day counts down to the day", () => {
    const b = T.resolveDate(T.DAY.num(2027, 1, 24), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [1, 1]);
  });
  test("through the card with the others switched off; seasons: { vogelhochzeit-de: false } turns it off", () => {
    const at = (date, cfg = only("vogelhochzeit-de")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-01-25"), ["vogelhochzeit-de", "day"]);
    assert.deepEqual(at("2027-01-24"), ["vogelhochzeit-de", "lead"]);
    assert.equal(at("2027-01-25", { seasons: { ...only("vogelhochzeit-de").seasons, "vogelhochzeit-de": false } }), null);
  });
  test("snow caps in snow (a January season)", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.caps({ family: "snow" }), true);
    assert.equal(S.caps({ family: "rain" }), false);
  });
});

describe("Vogelhochzeit: the beat per part and phase", () => {
  const c = (part, phase, o = {}) => plan({ part, phase, rising: phase === "night" ? false : null, family: "clear", band: "cool", condition: "sunny", ...o });
  test("lead-up: roosting in the small hours and at dawn, feeding in the morning, the plate from dusk", () => {
    assert.deepEqual([c("lead", "night", { rising: true }).scene, c("lead", "night", { rising: true }).plate], ["roost", "absent"]);
    assert.equal(c("lead", "dawn").scene, "roost");
    assert.deepEqual([c("lead", "morning").scene, c("lead", "morning").plate, c("lead", "morning").pose], ["feed", "absent", "peck"]);
    assert.equal(c("lead", "afternoon").scene, "feed");
    for (const phase of ["dusk", "night"]) assert.deepEqual([c("lead", phase).scene, c("lead", phase).plate], ["plate", "empty"]);
    // In snow and frost the feeding birds are fluffed, not pecking.
    const sn = c("lead", "morning", { family: "snow", condition: "snowy" });
    assert.deepEqual([sn.pose, sn.w.fluff], ["fluff", true], "snow: fluffed while feeding");
    const fr = c("lead", "morning", { family: "clear", band: "freezing", condition: "sunny" });
    assert.deepEqual([fr.pose, fr.w.fluff], ["fluff", true], "frost: fluffed while feeding");
  });
  test("lead-up in rain: the feeding birds sit fluffed instead of pecking", () => {
    const p = c("lead", "morning", { family: "rain", condition: "rainy" });
    assert.deepEqual([p.scene, p.pose, p.w.sit, p.w.fluff], ["feed", "sit", true, true]);
  });
  test("the day: empty plate in the small hours, filled in the morning and all afternoon, taken in at dusk", () => {
    assert.deepEqual([c("day", "night", { rising: true }).scene, c("day", "night", { rising: true }).plate], ["roost", "empty"]);
    assert.equal(c("day", "dawn").plate, "empty");
    assert.deepEqual([c("day", "morning").scene, c("day", "morning").plate], ["found", "filled"]);
    assert.deepEqual([c("day", "afternoon").scene, c("day", "afternoon").plate], ["parade", "filled"], "the sill stays, filled, through the parade");
    assert.deepEqual([c("day", "dusk").scene, c("day", "dusk").plate], ["takein", "empty"]);
    assert.deepEqual([c("day", "night").scene, c("day", "night").plate], ["roost", "absent"]);
  });
  test("every phase of both parts picks a scene", () => {
    for (const part of ["lead", "day"]) for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(c(part, phase).scene, `${part} ${phase}`);
    for (const part of ["lead", "day"]) for (const rising of [true, false]) assert.ok(c(part, "night", { rising }).scene, `${part} night rising=${rising}`);
  });
});

describe("Vogelhochzeit: weather", () => {
  const w = (family, band, condition) => weatherOf({ family, band, condition, phase: "morning" });
  test("rain and storm: sitting, fluffed, close trail", () => {
    for (const [f, cond] of [["rain", "rainy"], ["storm", "lightning-rainy"], ["exceptional", "exceptional"]]) {
      const x = w(f, "cool", cond);
      assert.deepEqual([x.sit, x.fluff, x.gap], [true, true, 34], f);
    }
  });
  test("a change of weather alone changes the plan key, so the sill refreshes next sequence", () => {
    const base = { part: "lead", phase: "morning", rising: null, family: "clear", band: "cool", condition: "sunny" };
    assert.notEqual(plan(base).key, plan({ ...base, family: "snow", condition: "snowy" }).key, "snow changes the key");
    assert.notEqual(plan(base).key, plan({ ...base, band: "hot" }).key, "heat changes the key");
  });
  test("a weather refresh keeps the plate the child's flags settled, eve and day (item 1)", () => {
    const eveSun = plan({ part: "lead", phase: "dusk", rising: null, family: "clear", band: "cool", condition: "sunny" });
    const eveCloud = plan({ part: "lead", phase: "dusk", rising: null, family: "cloudy", band: "cool", condition: "cloudy" });
    assert.notEqual(eveSun.key, eveCloud.key, "the weather change refreshes the sill");
    assert.equal(eveCloud.scene, "plate");
    assert.equal(plateFor(eveCloud, { setDone: true }), "empty", "on the eve the set plate stays through the refresh");
    assert.equal(sillData(eveCloud, { setDone: true }).plate, "empty", "the refresh assigns the kept plate");
    assert.equal(plateFor(eveCloud, { setDone: false }), "absent", "before the set-down there is no plate to keep");
    const daySun = plan({ part: "day", phase: "dusk", rising: null, family: "clear", band: "cool", condition: "sunny" });
    const dayRain = plan({ part: "day", phase: "dusk", rising: null, family: "rain", band: "cool", condition: "rainy" });
    assert.notEqual(daySun.key, dayRain.key, "the weather change refreshes the sill");
    assert.equal(dayRain.scene, "takein");
    assert.equal(plateFor(dayRain, { takeDone: true }), "absent", "on the day the taken-in plate does not come back");
    assert.equal(sillData(dayRain, { takeDone: true }).plate, "absent", "the refresh assigns no plate");
    assert.equal(plateFor(dayRain, { takeDone: false }), "empty", "before the take-in the empty plate stands");
  });
  test("snow and frost: fluffed; frost closes the trail; heat shades the ledge; wind scatters the crumbs", () => {
    assert.deepEqual([w("snow", "cool", "snowy").fluff, w("snow", "cool", "snowy").sit], [true, false]);
    assert.deepEqual([w("clear", "freezing", "sunny").fluff, w("clear", "freezing", "sunny").gap], [true, 34]);
    assert.equal(w("clear", "hot", "sunny").shade, true);
    assert.equal(w("clear", "cool", "windy").windDx, 8);
    assert.equal(w("clear", "cool", "sunny").windDx, 0);
    assert.deepEqual([w("cloudy", "mild", "cloudy").fluff, w("cloudy", "mild", "cloudy").gap], [false, 46]);
  });
  test("the pane: grey in fog, dark at night, pale by day", () => {
    assert.equal(paneOf({ family: "fog", phase: "morning" }), 2);
    assert.equal(paneOf({ family: "clear", phase: "night" }), 1);
    assert.equal(paneOf({ family: "clear", phase: "dusk" }), 0);
  });
});

describe("Vogelhochzeit: sprites", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const ink = (f, ch) => f.join("").split(ch).length - 1;
  test("the child: 7 frames of 12 × 16 in plain everyday winter colours", () => {
    assert.equal(CHILD.length, 7);
    assert.deepEqual(size(CHILD), [12, 16]);
    assert.ok(CHILD.every((f) => f.every((r) => /^[.wuskrab]+$/.test(r))), "only the plain clothes colours: hat, scarf, coat, skin, boots");
    assert.ok(CHILD[6].join("").includes("s"), "the reaching hand in the stand frame");
    assert.equal(CHILD_SNOW.length, 7);
    assert.ok(CHILD_SNOW.every((f) => f.join("").includes("n")), "snow on the hat, for the child out of doors on the stroll");
  });
  test("the garden birds: 10 frames of 10 × 8, two colourways of one drawing", () => {
    for (const fs of [GARDEN, GARDEN2]) { assert.equal(fs.length, 10); assert.deepEqual(size(fs), [10, 8]); }
    assert.deepEqual(GARDEN.map((f) => f.map((r) => r.replace(/[^.]/g, "x"))), GARDEN2.map((f) => f.map((r) => r.replace(/[^.]/g, "x"))), "same shapes");
    assert.ok(GARDEN.every((f) => f.join("").includes("y")), "a beak");
    assert.notDeepEqual(GARDEN, GARDEN2, "the guests differ: two colourings");
    assert.ok(GARDEN2[0].join("").includes("Z") && GARDEN2[0].join("").includes("l") && !GARDEN[0].join("").includes("Z"), "brown with a white head against slate with a tan head");
  });
  test("the magpie: long tail, white belly and bib; the wedding look adds only the flower", () => {
    assert.equal(MAGPIE_BIRD.length, 7);
    assert.deepEqual(size(MAGPIE_BIRD), [21, 12]);
    assert.ok(ink(MAGPIE_BIRD[0], "n") > 15, "white belly, patch and bib");
    assert.ok(/[k]/.test(MAGPIE_BIRD[0][8].slice(0, 3)), "the long tail reaches the lower left");
    assert.ok(!MAGPIE_BIRD.some((f) => f.join("").includes("r")), "no flower on the plain magpie");
    assert.ok(MAGPIE_WEDDING.every((f) => f.join("").includes("r") && f.join("").includes("y")), "the flower on every wedding frame");
  });
  test("the raven: all dark, clearly bigger than the magpie, a short wedge tail, slate wing", () => {
    assert.equal(RAVEN_FRAMES.length, 7);
    assert.deepEqual(size(RAVEN_FRAMES), [23, 13]);
    const [rw, rh] = size(RAVEN_FRAMES), [mw, mh] = size(MAGPIE_BIRD);
    assert.ok(rw > mw && rh > mh, `the raven (${rw}×${rh}) is clearly bigger than the magpie (${mw}×${mh})`);
    assert.ok(RAVEN_FRAMES.every((f) => /^[.kZn]+$/.test(f.join(""))), "black, slate and the eye only");
    assert.ok(RAVEN_FRAMES.every((f) => ink(f, "n") <= 1), "no white belly: the eye pixel at most");
    assert.ok(RAVEN_FRAMES[0].join("").includes("Z"), "the slate wing");
    assert.ok(RAVEN_FRAMES[0].slice(7, 11).some((r) => /[k]/.test(r.slice(0, 7))) && !/[k]/.test(RAVEN_FRAMES[0][12].slice(0, 4)), "a short wedge tail, nothing streaming to the bottom corner");
  });
  test("the window: three panes of 40 × 24 and the bars on the same grid", () => {
    assert.equal(PANE.length, 3);
    for (const f of PANE) assert.deepEqual(size([f]), [40, 24]);
    assert.ok(PANE[0].join("").includes("P") && PANE[1].join("").includes("N") && PANE[2].join("").includes("G"), "day, night and fog glass");
    assert.equal(PANE[0].filter((r) => r.includes("P")).length, 14, "the pane is the larger part: fourteen glass rows, the wood below it low");
    assert.deepEqual(size(BARS), [40, 24]);
    assert.ok(BARS[0].join("").includes("a"), "bars drawn");
  });
  test("the plates: empty is a flat pale oval; filled is plain golden pastries and sweets, nothing else", () => {
    assert.deepEqual(size([EMPTY_PLATE]), [12, 4], "the empty plate is a flat oval, four rows, not a bowl");
    assert.ok(EMPTY_PLATE.join("").includes("w") && EMPTY_PLATE.join("").includes("l") && !EMPTY_PLATE.join("").includes("a"), "pale with a rim, no shadowed underside");
    assert.ok(!EMPTY_PLATE.join("").includes("C") && !EMPTY_PLATE.join("").includes("B"), "empty");
    assert.ok(FILLED_PLATE.join("").includes("C"), "the pastry bird");
    assert.ok(PASTRY_BIRD.join("").includes("B") && ink(PASTRY_BIRD, "B") >= 3, "the pastry bird has a beak, an eye and a wing in crust brown");
    assert.ok(PASTRY_BIRD[2].startsWith("C.") && PASTRY_BIRD[3].startsWith("CC"), "its tail is raised behind it");
    // Both nest pastries are golden like the pastry bird, not dark crust.
    assert.ok(!NEST_PASTRY.join("").includes("B") && ink(NEST_PASTRY, "C") >= 8, "the nest pastries are golden");
    assert.ok(ink(FILLED_PLATE, "C") >= 24, "golden pastry bird and nests together");
    assert.ok(FILLED_PLATE.every((r) => /^[.CBwlayrv]+$/.test(r)), "golden, crust, plate and sweet colours only — no icing or decoration colours");
    // The frame sprite keeps the window's a/b frame and leaves the glass out.
    assert.deepEqual(size(FRAME), [40, 24]);
    assert.ok(FRAME[0][5].startsWith("aaa") && FRAME[0][5].endsWith("aaa"), "the side frame stands in the overlay");
    assert.ok([...FRAME[0][5].slice(3, 37)].every((ch) => ch === "."), "no glass in the overlay's middle row");
    assert.ok(FRAME[0][0] === "a".repeat(40), "the top rail stands in the overlay");
  });
  test("every sprite the scenes use exists", () => {
    for (const name of ["child", "childSnow", "magpieWedding", "magpieSnow", "raven", "ravenSnow", "gardenA", "gardenB", "gardenSnow", "pane", "bars", "frame", "sillSnow", "crumbs", "plateEmpty", "plateFilled"])
      assert.ok(ART[name], name);
  });
});

describe("Vogelhochzeit: the parade pair and its route", () => {
  const inkCols = (f) => { let lo = 99, hi = -1; f.forEach((r) => [...r].forEach((ch, x) => { if (ch !== ".") { lo = Math.min(lo, x); hi = Math.max(hi, x); } })); return [lo, hi]; };
  test("the bow: bride and groom face each other on either way of walking (item 1)", () => {
    assert.deepEqual(bowFacing(1), [-1, 1], "walking right, the bride faces back to the groom, the groom to her");
    assert.deepEqual(bowFacing(-1), [1, -1], "walking left, mirrored");
  });
  test("the trail: the groom never reaches the bride's tail, the small birds keep the close gap (item 9)", () => {
    assert.deepEqual(paradeOffsets(34), [0, 52, 86, 120, 154, 188]);
    assert.deepEqual(paradeOffsets(46), [0, 52, 98, 144, 190, 236]);
    // Painted extents in decor px from each box's centre: the bride's tail
    // tip behind her, the groom's beak ahead of him.
    const tail = ((inkCols(MAGPIE_BIRD[0])[0] + 1) * 2) - ((MAGPIE_BIRD[0][0].length + 2) * 2) / 2;
    const beak = ((inkCols(RAVEN_FRAMES[0])[1] + 2) * 2) - ((RAVEN_FRAMES[0][0].length + 2) * 2) / 2;
    assert.ok(paradeOffsets(34)[1] >= -tail + beak + 2, `pair gap clears tail and beak (${-tail + beak}px needed)`);
    assert.deepEqual([paradeOffsets(34)[2] - paradeOffsets(34)[1], paradeOffsets(34)[3] - paradeOffsets(34)[2]], [34, 34], "the small birds keep the weather gap");
  });
  test("the route: cards on the far side of the window only, either way (item 11)", () => {
    const cards = [{ l: 0, r: 100 }, { l: 110, r: 210 }, { l: 220, r: 320 }];
    const box = { x: 110, w: 84 };
    assert.deepEqual(routeCards(cards, box, 1), [{ l: 220, r: 320 }], "right of the window, walking right");
    assert.deepEqual(routeCards(cards, box, -1), [{ l: 0, r: 100 }], "left of the window, walking left");
    assert.deepEqual(routeCards(cards, null, 1), cards, "no box: every card offered");
  });
  test("the route in one column: the rows above and below the sill's card stay (item 4)", () => {
    const oneCol = [120, 300, 480, 660].map((top) => ({ l: 8, r: 382, top }));
    const colBox = { x: 110, w: 84, y: 428, h: 52, card: { top: 480 } };
    assert.deepEqual(routeCards(oneCol, colBox, 1).map((c) => c.top), [120, 300, 660], "every card spans the window, yet the rows above and below carry the parade");
    assert.deepEqual(routeCards(oneCol, colBox, -1).map((c) => c.top), [120, 300, 660], "either way of walking");
    // A hop from the card above the window's row to one below it would drop
    // the party through the window: the route ends before it.
    const win = { x: 112, y: 248, w: 84, h: 52 }, L = (x0, x1, y) => ({ x0, x1, y });
    const through = [L(34, 144, 120), L(168, 278, 480)];
    assert.equal(clearOfWindow(through, win, 1, 390)?.length, 1, "the hop through the window is cut");
    assert.equal(clearOfWindow(through, { ...win, x: 300, w: 60 }, 1, 390).length, 2, "a window beside the hop leaves the route whole");
    assert.equal(clearOfWindow([L(34, 100, 300)], win, 1, 390), null, "no route when the exit jump would pass the window");
    assert.deepEqual(clearOfWindow(through, null, 1, 390), through, "no window, nothing cut");
  });
  test("the bow on a single leg: on the leg, with room for the trail behind (item 2)", () => {
    const s = bowStop([{ x0: 700, x1: 1048 }], 232);
    assert.equal(s.leg, 0);
    assert.ok(s.x >= 700 + 232 && s.x <= 1048 - 48, `walking right on a card leg clear of the screen's middle: stop at ${s.x}, trail fits, room ahead`);
    const l = bowStop([{ x0: 1048, x1: 700 }], 232);
    assert.ok(l.x <= 1048 - 232 && l.x >= 700 + 48, `walking left, mirrored: stop at ${l.x}`);
    const short = bowStop([{ x0: 700, x1: 850 }], 232);
    assert.ok(short.x > 775 && short.x < 850, `a short leg: still past its middle, off the entry point (${short.x})`);
    assert.deepEqual(bowStop([{ x0: 0, x1: 300 }, { x0: 320, x1: 620 }], 232), { leg: 1, x: 470 }, "two legs: the middle of the second");
    assert.deepEqual(bowStop([{ x0: 34, x1: 144 }, { x0: 168, x1: 278 }], 184), { leg: 1, x: 242 }, "two short legs: further along, so the trail fits behind");
    assert.equal(bowStop([{ x0: 0, x1: 300 }, { x0: 320, x1: 620 }, { x0: 640, x1: 940 }], 232).leg, 2, "three legs: on the last");
    assert.equal(bowStop([], 232), null);
  });
});
