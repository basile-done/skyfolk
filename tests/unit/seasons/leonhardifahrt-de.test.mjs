// Leonhardifahrt (Germany, Bavaria): 6 November, no lead-up or afterglow;
// the scene per time of day; the horse's state that only moves on through
// the day; the wagons in turn; four horses in two pairs; the wheels turned
// as far as they roll; where the figures at the horse and the whip men stand.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "leonhardifahrt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (c, st) => I.plan(ctx({ phase: CELLS[c][0], rising: CELLS[c][1] }), st);

describe("Leonhardifahrt on the calendar", () => {
  test("2027 to 2031: 6 November is the day, nothing on the 5th or the 7th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 11, 6), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 11, 5), null, `${y}: the 5th`);
      assert.equal(beat(y, 11, 7), null, `${y}: the 7th`);
    }
  });
  test("the facts: Germany, Bavaria (regional), 0.3.3, no lead-up and no afterglow, aka Leonhardiritt and Leonhardi", () => {
    assert.deepEqual(S.date.how, ["fixed", 11, 6, 11, 6]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.3");
    assert.deepEqual(S.aka, ["Leonhardiritt", "Leonhardi"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["germany"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scene table: plaits, bells, the ride, the whips, the hay, the blanket", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).scene), ["plait", "bells", "ride", "whips", "feed", "rest"]);
    assert.deepEqual(CELLS.map((_, c) => I.sceneOf(ctx({ phase: CELLS[c][0], rising: CELLS[c][1] }))), [...I.SCENES]);
  });
  test("nothing runs backwards: the plaits only grow, the bells are on from dawn to dusk and off at night", () => {
    assert.equal(at(0).plaits, 0);
    assert.equal(at(0, { plaits: 2 }).plaits, 2);
    for (let c = 1; c < 6; c++) assert.equal(at(c).plaits, 4, `cell ${c}: all four plaits, nothing remembered`);
    assert.equal(at(0).bells, false);
    assert.equal(at(1).bells, false, "a fresh dawn: the bells still to hang");
    assert.equal(at(1, { belled: true }).bells, true);
    assert.equal(at(2).bells, true);
    assert.equal(at(3).bells, true);
    assert.equal(at(4).bells, true, "a fresh dusk: still on");
    assert.equal(at(4, { unbelled: true }).bells, false);
    assert.equal(at(5).bells, false);
    assert.equal(at(5, { rested: true }).blanket, true);
    assert.equal(at(5).blanket, false);
    assert.equal(at(4, { fed: true }).hay, true);
    assert.equal(at(5).hay, true, "the hay stays at night");
  });
  test("the horse stands at its place all day but in the morning, when it draws the ride; the parked wagon from the afternoon", () => {
    assert.deepEqual(CELLS.map((_, c) => at(c).horseAt), [true, true, false, true, true, true]);
    assert.deepEqual(CELLS.map((_, c) => at(c).parked), [false, false, false, true, true, true]);
  });
  test("the wagons take turns: the blue box wagon, the saint's flat wagon, the green box wagon", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map(I.wagonOf), ["box_blue", "flat", "box_green", "flat", "box_blue"]);
  });
  test("the weather: blankets in rain, storm, snow and exceptional weather; a slower climb on snow; fewer rounds of whips", () => {
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(I.plan(ctx({ family, phase: "morning" })).blanket, true, family);
    assert.equal(I.plan(ctx({ family: "fog", phase: "morning" })).blanket, false);
    assert.equal(I.plan(ctx({ family: "snow", phase: "morning" })).climb, 0.5);
    assert.equal(I.plan(ctx({ phase: "morning" })).climb, 0.7);
    assert.deepEqual(["clear", "rain", "storm"].map((family) => I.plan(ctx({ family })).rounds), [3, 2, 1]);
    assert.equal(I.plan(ctx({ family: "fog", phase: "morning" })).early > 0, true, "the bells before the wagon in fog");
    assert.equal(I.plan(ctx({ band: "cold" })).breath, true);
    assert.equal(I.plan(ctx({ band: "mild" })).breath, false);
  });
});

describe("the pictures and the movement", () => {
  test("four horses: two pairs of 28 × 17, each a near and a far horse, the far one darker", () => {
    const f = I.ART.pair_c0.frames;
    assert.equal(f.length, 5);
    assert.ok(f.every((r) => r.length === 17 && r.every((s) => s.length === 28)));
    const all = f[4].join("");
    assert.ok(all.includes("c") && all.includes("j"), "the near bay and the far darker bay");
    // the horses' own pixels (not the traces): the lead pair's rearmost at
    // least 2 art px clear of the wheel pair's foremost, in every frame
    const shift = (I.RIG.lead - I.RIG.wheel) / 2, trace = (x, y) => (y === 10 && x <= 6) || (y === 11 && x === 0);
    for (const rows of f) {
      const xs = rows.flatMap((r, y) => [...r].map((ch, x) => (ch !== "." && !trace(x, y) ? x : null)).filter((x) => x != null));
      assert.ok(Math.min(...xs) + shift - Math.max(...xs) - 1 >= 2, "the lead pair ahead of the wheel pair, with the gap");
    }
  });
  test("the traces reach across the gap: the lead pair's touch the wheel pair on their row", () => {
    const row = I.ART.pair_c0.frames[4][10], shift = (I.RIG.lead - I.RIG.wheel) / 2;
    assert.equal(row.slice(0, 7), "kkkkkkk", "the traces: columns 0–6");
    const lastDrawn = Math.max(...[...row].map((ch, x) => (ch !== "." ? x : -1)));
    assert.ok(shift <= lastDrawn + 1, `the lead's traces start at ${shift}, the wheel pair's row ends at ${lastDrawn}`);
  });
  test("the horse nods: frame 3 has its head one row lower, the body where it stands", () => {
    const up = I.horseRows({ pose: 0, plaits: 4, bells: true }), down = I.horseRows({ pose: 3, plaits: 4, bells: true });
    assert.notDeepEqual(up, down);
    for (let y = 0; y < up.length; y++) assert.equal(down[y].slice(0, 11), up[y].slice(0, 11), `row ${y}: the body stays`);
    assert.equal(down[1].slice(11), up[0].slice(11), "the head one row down");
  });
  test("the hill under snow: the mound white, a little grass low down", () => {
    const [green, white] = I.ART.hill.frames, mound = (f) => f.slice(I.HILL.h - I.HILL.high).join("");
    const n = (s, ch) => [...s].filter((c) => c === ch).length;
    assert.ok(n(mound(green), "q") > n(mound(green), "n"), "green without snow");
    assert.ok(n(mound(white), "n") > 3 * n(mound(white), "q") && n(mound(white), "q") > 0, "white with snow, some grass");
  });
  test("the saint stands still: the flat wagon has one frame", () => {
    assert.equal(I.ART.flat.frames.length, 1);
    assert.ok(I.ART.flat.frames[0].join("").includes("Z"), "his chain");
  });
  test("wheels turn as far as they roll: a wheel of 20 px turns once in 62.8 px", () => {
    assert.ok(Math.abs(I.wheelDeg(Math.PI * 20, 20) - 360) < 1e-9);
    assert.ok(Math.abs(I.wheelDeg(Math.PI * 16 * 2, 16) - 720) < 1e-9);
  });
  test("the hill rises from both ends to its top", () => {
    assert.equal(I.hillHeight(0), 0);
    assert.equal(I.hillHeight(I.HILL.up), I.HILL.high);
    assert.equal(I.hillHeight(I.HILL.w), 0);
    assert.equal(I.hillHeight(I.HILL.w / 2), I.HILL.high);
  });
  test("the farmer stands at the horse's head on the side with room, the woman at its tail; nobody on the horse", () => {
    for (const [x, room] of [[10, "right"], [150, "right"], [355, "left"]]) {
      const box = { x, w: 40 }, s = I.horseSpots(box, 0, 400, [], 28);
      assert.equal(s.right, room === "right", `${x}`);
      assert.ok(s.farmer - 14 >= box.x + box.w + 4 || s.farmer + 14 <= box.x - 4, `${x}: the farmer clear of the horse`);
      if (s.woman != null) assert.ok(s.woman - 14 >= box.x + box.w + 4 || s.woman + 14 <= box.x - 4, `${x}: the woman clear`);
      if (s.woman != null) assert.ok(Math.abs(s.woman - s.farmer) >= 28, `${x}: not on each other`);
    }
    assert.equal(I.horseSpots({ x: 6, w: 40 }, 0, 400, [], 28).woman, null, "no room at the tail: she stays away");
    const s = I.horseSpots({ x: 100, w: 40 }, 0, 400, [[150, 380]], 28);
    assert.equal(s.right, false, "the wall on the right counts");
  });
  test("the climb and the brake: the near ramp at least 2 s up (3 s on snow), the hand down past the chapel and walking at the rear wheel for at least 1.5 s", () => {
    const B = I.BRAKE, v = 50;
    assert.equal(B.up, I.HILL.up * 2);
    assert.ok(B.up / (v * I.plan(ctx({ phase: "morning" })).climb) >= 2, "dry");
    assert.ok(B.up / (v * I.plan(ctx({ family: "snow", phase: "morning" })).climb) >= 2.8, "snow");
    const wall = (I.HILL.chapel[0] + I.HILL.chapel[1]) * 2 + 2;
    assert.ok(B.off0 + I.RIG.hand >= wall, "he gets down once past the chapel's far wall");
    assert.ok(B.off0 >= (I.HILL.up + I.HILL.top) * 2, "on the far ramp");
    assert.ok(B.on1 > I.HILL.w * 2, "up again past the far foot");
    assert.ok((B.on0 - B.off1) / (v * B.pace) >= 1.5, "the walk");
    assert.ok((B.on1 - B.off0) / (v * B.pace) >= 2.5, "down, the walk and up again");
  });
  test("the chapel drawn over the rig is the hill's own chapel, pixel for pixel, with no outline along its foot", () => {
    const [x0, cw] = I.HILL.chapel, ch = I.HILL.h - I.HILL.high;
    for (const f of [0, 1]) {
      const hill = I.ART.hill.frames[f], cover = I.ART.chapel.frames[f];
      assert.equal(cover.length, ch + 1);
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) assert.equal(cover[y + 1][x + 1], hill[y][x0 + x] === "." ? cover[y + 1][x + 1] === "o" ? "o" : "." : hill[y][x0 + x], `frame ${f}, ${x}, ${y}`);
      assert.ok(cover[ch].includes("U"), "its foot on the cover's last row");
    }
  });
  test("whip men: the first in stands deepest, so nobody walks through a man who stands", () => {
    for (const side of [1, -1]) {
      const st = [40, 400], xin = side > 0 ? st[0] : st[1], spots = I.whipSpots(st, 3, side);
      assert.equal(spots.length, 3);
      for (let i = 1; i < spots.length; i++) assert.ok(Math.abs(spots[i] - xin) < Math.abs(spots[i - 1] - xin), `side ${side}: man ${i} stops short of man ${i - 1}`);
      assert.ok(spots.every((x) => x > st[0] && x < st[1]));
    }
  });
  test("whip men: free stretches between the boxes, 70 px each, at most three", () => {
    assert.deepEqual(I.freeStretches(0, 400, [[100, 200]]), [[204, 400], [0, 96]]);
    assert.equal(I.crackers(400, 1280), 3);
    assert.equal(I.crackers(400, 390), 2);
    assert.equal(I.crackers(40, 1280), 1);
  });
});
