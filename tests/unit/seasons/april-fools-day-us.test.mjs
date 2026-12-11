// April Fools' Day (United States): 1 April, one day, no lead-up or
// afterglow; the scenes per time of day, the fool's errand in every cell but
// the evening (where the returned trick and the phone play); every trick
// ends in a laugh; the bubbles show only the three pictures (never the
// weather or the sky); the one slip on ice is the old hand's; no letters.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "april-fools-day-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
// the six cells: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
// the design's table: [opener (even sequences), the scene taking turns with it (odd)]
const TABLE = [["board", "errand"], ["paper", "errand"], ["errand", "lace"], ["class", "errand"], ["purse", "errand"], ["box", "phone"]];

describe("April Fools' Day on the calendar", () => {
  test("2027 to 2031: 1 April only, as the design's date table (Thu, Sat, Sun, Mon, Tue)", () => {
    const WEEKDAY = { 2027: 4, 2028: 6, 2029: 0, 2030: 1, 2031: 2 };
    for (const [y, wd] of Object.entries(WEEKDAY)) {
      const n = T.DAY.num(+y, 4, 1), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.deepEqual(at(0), [ID, "day", 0], y);
      assert.equal(at(-1), null, `${y}: nothing on 31 March`);
      assert.equal(at(1), null, `${y}: nothing on 2 April`);
      assert.equal(new Date(Date.UTC(+y, 3, 1)).getUTCDay(), wd, `${y}: the weekday`);
    }
  });
  test("the facts: a fixed date, one day, the United States, nationwide, 0.3.1", () => {
    assert.deepEqual(S.date.how, ["fixed", 4, 1, 4, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.1");
    assert.equal(S.name, "April Fools' Day");
    assert.equal(S.aka, undefined);
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("each time of day plays its opener and the scene in turn, as the design's table", () => {
    CELLS.forEach(([phase, rising], c) => {
      const P = I.plan(ctx({ phase, rising }));
      assert.equal(P.cell, c);
      assert.deepEqual([P.opener, P.scene], TABLE[c], `${phase} ${rising}`);
      assert.deepEqual([0, 1, 2, 3].map((k) => I.sceneAt(P, k)), [...TABLE[c], ...TABLE[c]]);
    });
  });
  test("every cell, family and band gives a scene and the other in turn; the errand is one of them in every cell but the evening", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) CELLS.forEach(([phase, rising], c) => {
      const P = I.plan(ctx({ family, condition, band, phase, rising }));
      assert.ok(P.opener && P.scene && P.opener !== P.scene);
      const errand = [P.opener, P.scene].includes("errand");
      assert.equal(errand, c !== 5, `${family} ${band} ${phase}`);
      if (c === 5) assert.deepEqual([P.opener, P.scene], ["box", "phone"]);
    });
  });
  test("the weather changes only the pace of the tricks: a shorter search in a storm or wild weather, one slide of the purse in a storm", () => {
    assert.equal(I.plan(ctx()).search, 3);
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).search, 2);
    assert.equal(I.plan(ctx({ family: "exceptional", condition: "exceptional" })).search, 2);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).search, 3);
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).slides, 1);
    assert.equal(I.plan(ctx({ family: "exceptional", condition: "exceptional" })).slides, 2);
    for (const f of Object.keys(FAMILIES)) assert.deepEqual([I.plan(ctx({ family: f })).opener, I.plan(ctx({ family: f })).scene], TABLE[3]);
  });
  test("the bench as each scene opens: the tools hung but for the board, the toolbox on it but for the box", () => {
    assert.deepEqual(I.benchFor("board"), { tools: 0, top: 1 });
    assert.deepEqual(I.benchFor("errand"), { tools: 4, top: 1 });
    assert.deepEqual(I.benchFor("box"), { tools: 4, top: 0 });
    assert.deepEqual(I.benchFor("phone"), { tools: 4, top: 1 });
  });
  test("every trick ends with its target laughing (a child's giggle), and the old hand grins at the board", () => {
    const scenes = new Set(TABLE.flat());
    assert.deepEqual(Object.keys(I.ENDS).sort(), [...scenes].sort());
    for (const k of scenes) {
      assert.ok(I.ENDS[k].length >= 1);
      const kid = ["lace", "class"].includes(k);
      for (const f of I.ENDS[k]) assert.ok(kid ? [I.KF.giggle, I.KF.giggle2].includes(f) : [I.F.laugh, I.F.laugh2].includes(f), `${k}: ${f}`);
    }
    assert.equal(I.TARGET.board, null);
    assert.equal(I.TARGET.errand, "rookie");
    assert.equal(I.TARGET.box, "hand");
  });
  test("the bubbles hold exactly the wrench that does not exist, the square-wheeled bicycle and the brownie: nothing of the sky or the weather", () => {
    assert.deepEqual(I.BUBBLES, { wrench: 0, bicycle: 1, brownie: 2 });
    assert.equal(I.BUBBLE.length, 3);
    for (const f of I.BUBBLE) assert.match(f.join(""), /^[.nmTkCa]+$/, "white, metal grey, red, dark and brown only");
  });
  test("the slip on ice is given only to the old hand, never in the scene that fools him", () => {
    assert.deepEqual(I.SLIPS, ["hand"]);
    for (const [scene, target] of Object.entries(I.TARGET)) {
      for (const who of ["hand", "mate", "rookie", "walker"]) assert.equal(I.slipsIn(scene, who), who === "hand" && target !== "hand", `${scene}: ${who}`);
    }
    assert.equal(I.slipsIn("box", "hand"), false, "the evening's box fools the old hand: no slip");
  });
});

describe("the art", () => {
  test("every sheet's frames are one size; grown-ups 12 × 18 (18 frames), children 10 × 14 (14 frames)", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const [w, h] = [a.frames[0][0].length, a.frames[0].length];
      for (const f of a.frames) { assert.equal(f.length, h, k); for (const r of f) assert.equal(r.length, w, k); }
    }
    assert.equal(I.GROWN.length, 18);
    for (const f of I.GROWN) assert.deepEqual([f[0].length, f.length], [12, 18]);
    assert.equal(I.CHILD.length, 14);
    for (const f of I.CHILD) assert.deepEqual([f[0].length, f.length], [10, 14]);
  });
  test("the children's laces stay tied: every frame shows a white lace in a dark shoe", () => {
    for (const f of I.CHILD) {
      const feet = f.slice(-4).join("|");
      assert.match(feet, /kn|nk/, "a lace beside its shoe");
    }
  });
  test("no letters: the brown paper cut-out is a plain 3 × 3 square, never an E", () => {
    assert.deepEqual(I.CUTOUT, ["NNN", "NNN", "NNN"]);
    for (const r of I.CUTOUT) assert.doesNotMatch(r, /\./);
  });
  test("the tool board: four tools hung one by one, and the bare hook stays bare", () => {
    assert.equal(I.TOOLS.length, 5);
    assert.equal(I.TOOLS[0].join("").replace(/\./g, ""), "");
    for (let n = 1; n < 5; n++) assert.ok(I.TOOLS[n].join("").replace(/\./g, "").length > I.TOOLS[n - 1].join("").replace(/\./g, "").length);
    for (const f of I.TOOLS) for (let y = 0; y < 8; y++) assert.equal(f[y][I.HOOK], ".", "nothing on the bare hook");
    assert.equal(I.benchRows(false)[1][I.HOOK], "k");
  });
  test("plain things, no brands: the toolbox red with a grey handle, the wrapped box khaki with a rust ribbon", () => {
    assert.match(I.TOOLBOX.join(""), /^[.TtMi]+$/);
    for (const f of I.WRAPPED) assert.match(f.join(""), /^[.KOa]+$/);
  });
});
