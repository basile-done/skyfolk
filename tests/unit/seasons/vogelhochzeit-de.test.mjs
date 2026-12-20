// Vogelhochzeit: the window on the calendar (lead-up 24 Jan, the day
// 25 Jan, no afterglow), the beat each part and phase plays, the birds'
// weather flags and the sprite rules (the magpie told from the raven and
// the small birds, plain pastries, the child in everyday clothes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("vogelhochzeit-de");
const {
  ART, CHILD, GARDEN, GARDEN2, MAGPIE_BIRD, MAGPIE_WEDDING, RAVEN_FRAMES, PANE, BARS, FRAME,
  EMPTY_PLATE, FILLED_PLATE, NEST_PASTRY, weatherOf, paneOf, plan, bowFacing, paradeOffsets, routeCards,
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
    assert.deepEqual([fr.pose, fr.w.fluff, fr.w.huddle], ["fluff", true, true], "frost: fluffed and huddled while feeding");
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
  test("rain and storm: sitting, fluffed, huddled, close trail", () => {
    for (const [f, cond] of [["rain", "rainy"], ["storm", "lightning-rainy"], ["exceptional", "exceptional"]]) {
      const x = w(f, "cool", cond);
      assert.deepEqual([x.sit, x.fluff, x.huddle, x.gap], [true, true, true, 34], f);
    }
  });
  test("fog: the birds huddle close on the ledge", () => {
    const x = w("fog", "cool", "fog");
    assert.deepEqual([x.huddle, x.fluff], [true, false]);
  });
  test("a change of weather alone changes the plan key, so the sill refreshes next sequence", () => {
    const base = { part: "lead", phase: "morning", rising: null, family: "clear", band: "cool", condition: "sunny" };
    assert.notEqual(plan(base).key, plan({ ...base, family: "snow", condition: "snowy" }).key, "snow changes the key");
    assert.notEqual(plan(base).key, plan({ ...base, band: "hot" }).key, "heat changes the key");
  });
  test("snow and frost: fluffed; frost huddles; heat shades the ledge; wind scatters the crumbs", () => {
    assert.deepEqual([w("snow", "cool", "snowy").fluff, w("snow", "cool", "snowy").sit], [true, false]);
    assert.deepEqual([w("clear", "freezing", "sunny").huddle, w("clear", "freezing", "sunny").gap], [true, 34]);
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
  });
  test("the garden birds: 10 frames of 10 × 8, two colourways of one drawing", () => {
    for (const fs of [GARDEN, GARDEN2]) { assert.equal(fs.length, 10); assert.deepEqual(size(fs), [10, 8]); }
    assert.deepEqual(GARDEN.map((f) => f.map((r) => r.replace(/[^.]/g, "x"))), GARDEN2.map((f) => f.map((r) => r.replace(/[^.]/g, "x"))), "same shapes");
    assert.ok(GARDEN.every((f) => f.join("").includes("y")), "a beak");
  });
  test("the magpie: long tail, white belly and bib; the wedding look adds only the flower", () => {
    assert.equal(MAGPIE_BIRD.length, 7);
    assert.deepEqual(size(MAGPIE_BIRD), [21, 12]);
    assert.ok(ink(MAGPIE_BIRD[0], "n") > 15, "white belly, patch and bib");
    assert.ok(/[k]/.test(MAGPIE_BIRD[0][8].slice(0, 3)), "the long tail reaches the lower left");
    assert.ok(!MAGPIE_BIRD.some((f) => f.join("").includes("r")), "no flower on the plain magpie");
    assert.ok(MAGPIE_WEDDING.every((f) => f.join("").includes("r") && f.join("").includes("y")), "the flower on every wedding frame");
  });
  test("the raven: all dark, bulkier, a short wedge tail, slate wing — told from the magpie and the small birds", () => {
    assert.equal(RAVEN_FRAMES.length, 7);
    assert.deepEqual(size(RAVEN_FRAMES), [19, 12]);
    assert.ok(RAVEN_FRAMES.every((f) => /^[.kZn]+$/.test(f.join(""))), "black, slate and the eye only");
    assert.ok(RAVEN_FRAMES.every((f) => ink(f, "n") <= 1), "no white belly: the eye pixel at most");
    assert.ok(RAVEN_FRAMES[0].join("").includes("Z"), "the slate wing");
    assert.ok(/[k]/.test(RAVEN_FRAMES[0][8].slice(0, 3)) && !/[k]/.test(RAVEN_FRAMES[0][10].slice(0, 3)), "a short wedge tail, nothing streaming below it");
    // The white belly is what tells the magpie from the raven at a glance.
    assert.ok(ink(MAGPIE_BIRD[0], "n") >= 8 * Math.max(1, ink(RAVEN_FRAMES[0], "n")), "magpie white, raven dark");
  });
  test("the window: three panes of 40 × 24 and the bars on the same grid", () => {
    assert.equal(PANE.length, 3);
    for (const f of PANE) assert.deepEqual(size([f]), [40, 24]);
    assert.ok(PANE[0].join("").includes("P") && PANE[1].join("").includes("N") && PANE[2].join("").includes("G"), "day, night and fog glass");
    assert.deepEqual(size(BARS), [40, 24]);
    assert.ok(BARS[0].join("").includes("a"), "bars drawn");
  });
  test("the plates: empty is bare; filled is plain golden pastries and sweets, nothing else", () => {
    assert.ok(!EMPTY_PLATE.join("").includes("C") && !EMPTY_PLATE.join("").includes("B"), "empty");
    assert.ok(FILLED_PLATE.join("").includes("C"), "the pastry magpie");
    // Both nest pastries are golden like the pastry bird, not dark crust.
    assert.ok(!NEST_PASTRY.join("").includes("B") && ink(NEST_PASTRY, "C") >= 8, "the nest pastries are golden");
    assert.ok(ink(FILLED_PLATE, "C") >= 24, "golden pastry bird and nests together");
    assert.ok(FILLED_PLATE.every((r) => /^[.CBwaryv]+$/.test(r)), "golden, crust, plate and sweet colours only — no icing or decoration colours");
    // The frame sprite keeps the window's a/b frame and leaves the glass out.
    assert.deepEqual(size(FRAME), [40, 24]);
    assert.ok(FRAME[0][5].startsWith("aaa") && FRAME[0][5].endsWith("aaa"), "the side frame stands in the overlay");
    assert.ok([...FRAME[0][5].slice(3, 37)].every((ch) => ch === "."), "no glass in the overlay's middle row");
    assert.ok(FRAME[0][0] === "a".repeat(40), "the top rail stands in the overlay");
  });
  test("every sprite the scenes use exists", () => {
    for (const name of ["child", "magpieWedding", "magpieSnow", "raven", "ravenSnow", "gardenA", "gardenB", "gardenSnow", "pane", "bars", "frame", "sillSnow", "crumbs", "plateEmpty", "plateFilled"])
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
    assert.deepEqual(paradeOffsets(34), [0, 48, 82, 116, 150, 184]);
    assert.deepEqual(paradeOffsets(46), [0, 48, 94, 140, 186, 232]);
    // Painted extents in decor px from each box's centre: the bride's tail
    // tip behind her, the groom's beak ahead of him.
    const tail = ((inkCols(MAGPIE_BIRD[0])[0] + 1) * 2) - ((21 + 2) * 2) / 2;
    const beak = ((inkCols(RAVEN_FRAMES[0])[1] + 2) * 2) - ((19 + 2) * 2) / 2;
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
});
