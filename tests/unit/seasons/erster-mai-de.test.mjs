// Erster Mai: the calendar (30 April the lead-up, 1 May the day, 2 May the
// afterglow), the full part-by-phase table from a fresh record (the pole
// lying on the eve's small hours and dawn, half-way in the morning, up from
// the afternoon; the birch being set only on the day's small hours), what
// the record keeps so a stage once reached stays reached, the weather
// changes (smaller raising steps and longer holds in rain and wind, at
// least two people in exceptional weather, snow/frost/hot frames), the
// standing spots from the decoration's real box on the whole card leg
// (left/middle/right ends, both sides, short legs: nobody on the box or on
// each other), and the art (the upright pole's treetop, wreath and ribbons;
// the birch's heart; faces; frames that exist for every pose and weather).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "erster-mai-de";
const S = T.season(ID);
const I = S.internals;
const { ART, MAN, WOMAN, KID, POLE_FRAMES, BIRCH_FRAMES, ANGLES, HALF, UP, PW2, PH2, FX, FY, PLEN, plan, danceN, spotsFor, zoneList, figN, poleFrameAt, birchFrameAt } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0, wet: 0 };
const at = (part, phase, o = {}, st = {}) => plan({ ...base, part, phase, dayIndex: 0, partDays: 1, daysToDay: part === "lead" ? 1 : 0, ...o }, st);
const CELLS = [
  { phase: "night", rising: true }, { phase: "dawn" }, { phase: "morning" },
  { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false },
];
const SCENES = {
  lead: ["guard", "ready", "raiseHalf", "raiseUp", "gatherFoot", "danceEve"],
  day: ["setBirch", "lookBirch", "danceDay", "danceDayChild", "danceDayThin", "quietRing"],
  after: ["lanternWalk", "walkBy", "walkByChild", "pointWreath", "pairDusk", "lanternWalkEve"],
};

describe("erster-mai-de on the calendar", () => {
  test("2027–2031: 30 April the lead-up, 1 May the day, 2 May the afterglow; nothing on 29 April or 3 May", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 4, 29), null, `${y} 29 April`);
      assert.deepEqual(beat(y, 4, 30), [ID, "lead", 0], `${y} 30 April`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0], `${y} 1 May`);
      assert.deepEqual(beat(y, 5, 2), [ID, "after", 0], `${y} 2 May`);
      assert.deepEqual(beat(y, 5, 3), null, `${y} 3 May`);
    }
  });
  test("a nationwide German show named Erster Mai since 0.3.3 with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Erster Mai");
    assert.equal(S.since, "0.3.3");
    assert.equal(S.snowCaps, true);
    assert.ok(S.aka.includes("Maibaum") && S.aka.includes("Tanz in den Mai"));
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
    const at2 = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at2("2028-04-30"), [ID, "lead"]);
    assert.deepEqual(at2("2028-05-01"), [ID, "day"]);
    assert.deepEqual(at2("2028-05-02"), [ID, "after"]);
    assert.equal(at2("2028-05-03"), null);
    assert.equal(at2("2028-05-01", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("erster-mai-de: the scene per part and phase", () => {
  test("the full table from a fresh record: the eve's raising in stages, the day's dance round the standing pole, the quiet afterglow", () => {
    for (const part of ["lead", "day", "after"]) {
      CELLS.forEach((c, i) => assert.equal(at(part, c.phase, c).scene, SCENES[part][i], `${part} cell ${i}`));
    }
    assert.deepEqual(CELLS.map((c) => at("lead", c.phase, c).poleStart), [0, 0, 0, HALF, UP, UP], "fresh page: the hour's starting stage");
    assert.deepEqual(CELLS.map((c) => at("lead", c.phase, c).poleTarget), [0, 0, HALF, UP, UP, UP]);
    for (const part of ["day", "after"]) for (const c of CELLS) assert.equal(at(part, c.phase, c).poleStart, UP, part);
    assert.deepEqual(CELLS.map((c) => at("day", c.phase, c).birch), [1, 2, 2, 2, 2, 2], "the birch is set in the day's small hours, standing from dawn");
    for (const c of CELLS) assert.equal(at("lead", c.phase, c).birch, 0);
    for (const c of CELLS) assert.equal(at("after", c.phase, c).birch, 2);
  });
  test("what was reached stays reached: half-way in the morning is kept for the next sequence, upright in the afternoon; the birch stays set", () => {
    assert.deepEqual([at("lead", "morning", {}, { pole: 1 }).poleStart, at("lead", "morning", {}, { pole: 1 }).steps], [HALF, [HALF]]);
    assert.deepEqual([at("lead", "afternoon", {}, { pole: 1 }).poleStart, at("lead", "afternoon", {}, { pole: 2 }).poleStart], [HALF, UP]);
    assert.deepEqual([at("lead", "morning", {}, { pole: 1 }).poleTarget, at("lead", "afternoon", {}, { pole: 2 }).poleTarget], [HALF, UP]);
    assert.equal(at("day", "night", { rising: true }, { birch: true }).birch, 2, "set in the small hours, standing for the next sequence");
    assert.equal(at("lead", "morning").markPole, 1);
    assert.equal(at("lead", "afternoon").markPole, 2);
    assert.equal(at("lead", "morning", {}, { pole: 1 }).markPole, 1);
  });
  test("no child in the small hours, and the child dances only where the plan puts them", () => {
    for (const part of ["lead", "day", "after"]) assert.equal(at(part, "night", { rising: true }).child, false, part);
    assert.equal(at("day", "afternoon").child, "dancer");
    assert.equal(at("day", "morning").child, "side");
    assert.equal(at("after", "morning").child, "walker");
    assert.equal(at("lead", "evening", { phase: "night", rising: false }).child, "side");
    assert.equal(at("lead", "night", { rising: false }).scene, "danceEve");
    assert.equal(at("day", "night", { rising: false }).child, false);
  });
  test("in rain and wind the raising takes smaller steps with longer holds; the dance keeps its chain", () => {
    const calm = at("lead", "morning"), wet = at("lead", "morning", { family: "rain" }), windy = at("lead", "morning", { condition: "windy", family: "partly" });
    assert.deepEqual(calm.steps, [0, 2, HALF]);
    assert.deepEqual(wet.steps, [0, 1, 2, 3, HALF], "smaller pushes");
    assert.deepEqual(windy.steps, wet.steps);
    assert.ok(wet.holdMs > calm.holdMs && windy.holdMs > calm.holdMs, "longer holds");
    assert.ok(wet.steps.slice(1).every((s, i) => ANGLES[s] - ANGLES[wet.steps[i]] <= 20), "no push over 20 degrees in rain");
    assert.equal(at("lead", "morning", { family: "storm" }).holdMs > wet.holdMs, true);
    assert.equal(at("day", "morning", { family: "rain" }).dancersWish >= 4, true, "the chain still dances in rain");
  });
  test("exceptional weather never empties the card: at least two people in every cell; snow, frost and heat change the frames", () => {
    for (const part of ["lead", "day", "after"]) for (const c of CELLS) {
      const p = at(part, c.phase, { ...c, family: "exceptional" });
      assert.equal(p.attend, true, `${part} ${c.phase}`);
      assert.ok(p.minFigures >= 2, `${part} ${c.phase}`);
    }
    assert.deepEqual([at("day", "morning", { family: "snow" }).snow, at("day", "morning", { band: "freezing" }).frost, at("day", "morning", { band: "hot" }).hot], [true, true, true]);
    assert.deepEqual([at("day", "morning").glowFoot, at("day", "morning", { family: "fog" }).glowFoot, at("lead", "dusk").glowFoot], [false, true, true]);
    for (const part of ["lead", "day", "after"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false]) for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cool", "hot"]) {
      const p = at(part, phase, { rising, family, band });
      assert.ok(SCENES[part].includes(p.scene), `${part} ${phase}: ${p.scene}`);
      assert.ok(p.poleStart <= p.poleTarget && p.poleTarget <= UP);
    }
  });
  test("the chain: four dancers where the leg has room, fewer only where it has not", () => {
    assert.deepEqual([600, 400, 300, 200, 120].map((len) => danceN(len, 5)), [5, 5, 5, 5, 3]);
    assert.equal(danceN(600, 4), 4);
    assert.ok(danceN(400, 5) >= 4);
  });
});

describe("erster-mai-de: where figures stand", () => {
  const leg = { x0: 26, x1: 974 };
  const boxAt = (x0, w = 116) => ({ x0, x1: x0 + w });
  const clear = (spots, box, figW = 28) => {
    for (const x of spots) assert.ok(x + figW / 2 <= box.x0 - 10 || x - figW / 2 >= box.x1 + 10, `spot ${x} on the box ${box.x0}..${box.x1}`);
    for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) assert.ok(Math.abs(spots[i] - spots[j]) >= figW + 8, `${spots[i]} and ${spots[j]} overlap`);
  };
  test("decoration at the left end, the middle and the right end, in both walking directions: nobody on the box or on another figure", () => {
    for (const [label, box] of [["left end", boxAt(26)], ["middle", boxAt(430)], ["right end", boxAt(834)]]) {
      for (const side of [1, -1]) {
        const spots = spotsFor(box, leg, 5, side);
        clear(spots, box);
        const entry = zoneList(box, leg, side > 0 ? -1 : 1), far = zoneList(box, leg, side > 0 ? 1 : -1);
        assert.equal(spots[0], entry[0] ?? far[0], `${label} side ${side}: entry side nearest first, else the far side`);
      }
    }
    assert.deepEqual(spotsFor(boxAt(26), leg, 5, 1), zoneList(boxAt(26), leg, 1).slice(0, 5), "at the left end the queue stands right of the box");
    assert.deepEqual(spotsFor(boxAt(834), leg, 5, 1), zoneList(boxAt(834), leg, -1).slice(0, 5), "at the right end it stands left");
    const mid = spotsFor(boxAt(430), leg, 4, 1);
    assert.ok(mid.some((x) => x < 430) && mid.some((x) => x > 546), `middle fills both flanks: ${mid}`);
  });
  test("a short leg cuts the count, never the spacing; the fill order reverses with the side and nothing else changes", () => {
    const short = { x0: 26, x1: 256 };
    const few = spotsFor(boxAt(120, 90), short, 5, 1);
    clear(few, boxAt(120, 90));
    assert.ok(few.length < 5 && few.length >= 2, `short leg: ${few}`);
    assert.equal(figN(boxAt(120, 90), short, 5), few.length);
    assert.equal(figN(boxAt(430), leg, 5), 5);
    assert.deepEqual([...spotsFor(boxAt(430), leg, 6, 1)].sort((a, b) => a - b), [...spotsFor(boxAt(430), leg, 6, -1)].sort((a, b) => a - b), "same spots, other order");
    assert.deepEqual(zoneList(boxAt(430), leg, -1).slice(0, 3), [406, 370, 334]);
  });
});

describe("erster-mai-de: the art", () => {
  const painted = (f) => f.join("").replace(/\./g, "").length;
  const count = (f, ch) => f.join("").split(ch).length - 1;
  test("every sprite uses the show's palette, frames of one size, and every posed frame exists", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, k);
        for (const r of f) assert.equal(r.length, f0[0].length, k);
        for (const ch of new Set(f.join(""))) assert.ok(ch === "." || I.EM_PAL[ch], `${k}: ${ch}`);
      }
    }
    assert.equal(MAN.length, 11); assert.equal(WOMAN.length, 10); assert.equal(KID.length, 11);
    for (const grid of [MAN, WOMAN, KID]) for (const f of [0, 1, 2, 3, 4, 5, 6]) assert.ok(f < grid.length);
    assert.ok(7 < MAN.length && 8 < MAN.length && 10 < MAN.length && 9 < WOMAN.length && 7 < WOMAN.length && 10 < KID.length, "push, carry, look-up and step frames exist");
  });
  test("every face holds skin and an eye, in every figure", () => {
    for (const [grid, rows, x0, x1] of [[MAN, [2, 3, 4], 4, 11], [WOMAN, [2, 3, 4], 3, 11], [KID, [1, 2, 3], 2, 8]]) {
      for (const f of grid) {
        const face = rows.map((y) => f[y].slice(x0, x1 + 1)).join("");
        assert.ok(face.includes("s") && face.includes("k"), face);
      }
    }
  });
  test("the laden walk: the carry frame and the same arms in mid-stride", () => {
    for (const grid of [MAN, KID]) {
      const top = grid === MAN ? 16 : 10;
      assert.deepEqual(grid[9].slice(0, top), grid[8].slice(0, top));
      assert.deepEqual(grid[9].slice(top), (grid === MAN ? MAN : KID)[0].slice(top));
    }
  });
  test("the upright pole at full height: cream trunk, green treetop, a wreath with dots below it, five ribbon colours; the top reads apart in every wind and when hot", () => {
    const up = POLE_FRAMES[poleFrameAt({ ...base, phase: "morning" }, UP)];
    assert.equal(up.length, PH2);
    for (const r of up) assert.equal(r.length, PW2);
    const top = up.slice(0, 22).join("");
    for (const ch of ["m", "p", "q"]) assert.ok(top.includes(ch), `treetop ${ch}`);
    assert.ok(count(up.slice(9, 45), "c") >= 20, "the straight cream trunk");
    assert.ok(up.slice(26, 45).every((r) => "ca".includes(r[FX])), "one unbroken trunk line from foot to wreath");
    assert.ok(/r/.test(top) && /y/.test(top), "wreath dots");
    for (const ch of ["r", "y", "u", "e", "n"]) assert.ok(count(up, ch) >= 3, `ribbons ${ch}`);
    assert.equal(up[30][FX], "c"); assert.equal(up[30][FX + 1], "t", "the straight trunk with its shading line");
    const limp = POLE_FRAMES[poleFrameAt({ ...base, family: "rain" }, UP)];
    const flying = POLE_FRAMES[poleFrameAt({ ...base, condition: "windy", family: "partly" }, UP)];
    assert.notDeepEqual(limp, up, "wet ribbons hang");
    assert.notDeepEqual(flying, up, "wind streams the ribbons");
    const hot = POLE_FRAMES[poleFrameAt({ ...base, band: "hot" }, UP)];
    assert.notDeepEqual(hot, up, "the hot top droops");
    assert.ok(count(hot.slice(0, 14), "y") > count(up.slice(0, 14), "y"), "wilted yellow in the hot top");
  });
  test("the lying pole runs along the ground to its trestles; every angle frame exists for every wind and band", () => {
    const lying = POLE_FRAMES[poleFrameAt({ ...base }, 0)];
    assert.ok([...lying[FY]].join("").includes("c"), "the trunk lies along the ground row");
    assert.ok(lying.slice(FY + 1).join("").includes("b"), "trestle blocks under it");
    for (let a = 0; a < 8; a++) for (const o of [{ family: "rain" }, { condition: "windy" }, { band: "hot" }, { family: "snow" }, { family: "storm" }]) {
      const f = poleFrameAt({ ...base, ...o }, a);
      assert.ok(f >= 0 && f < POLE_FRAMES.length, `angle ${a}: frame ${f}`);
      assert.ok(painted(POLE_FRAMES[f]) > 50, `angle ${a} is drawn`);
    }
    for (const f of [0, 1, 2, 3, 4, 5, 6, 7]) assert.ok(count(POLE_FRAMES[f], "c") >= 15, `angle index ${f}: trunk drawn`);
  });
  test("the birch and its house: heart in red, bark dashes on the white trunk; every weather frame exists", () => {
    assert.equal(BIRCH_FRAMES.length, 6);
    for (const f of BIRCH_FRAMES) { assert.equal(f.length, 30); for (const r of f) assert.equal(r.length, 34); }
    const standing = BIRCH_FRAMES[birchFrameAt(base, true)], bare = BIRCH_FRAMES[birchFrameAt(base, false)];
    assert.ok(count(standing, "r") >= 20, "the solid heart");
    assert.ok(count(bare, "r") < 5, "no heart before it is set");
    assert.ok(standing.join("").includes("n") && standing.join("").includes("k"), "white trunk, black dashes");
    assert.notDeepEqual(BIRCH_FRAMES[birchFrameAt({ ...base, band: "hot" }, true)], standing, "wilted in heat");
    assert.notDeepEqual(BIRCH_FRAMES[birchFrameAt({ ...base, band: "freezing" }, true)], standing, "frosted");
  });
});
