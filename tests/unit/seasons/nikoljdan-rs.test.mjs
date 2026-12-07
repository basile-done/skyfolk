// Nikoljdan, the family slava: the window on the calendar (18 December the
// lead-up, 19 December the day, nothing before or after), the scene each
// part and phase plays (the bread baked on the eve; the table laid before
// dawn, the candle lit and the bread broken in the morning, the guests at
// the door by day and at dusk, the farewell in the evening), the weather's
// beat at the door, the four special days, and the sprite and content rules
// (the bread's ornaments and never a cross, a plain jug, nothing blue, no
// icon, no boots or gifts).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "nikoljdan-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, NK_PAL, TABLE_PAL, DOOR_ART_PAL, ADULT, BREAD, BAKED, BROKEN, DOVE, WHEAT, HELD, BOARD, STOVE, STOVE_STATE, TABLE, TABLE_STATE, HOUSE, STAND, REACH, SCENES, plan, arrival } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (part, phase, o = {}) => ({ part, phase, rising: phase === "night" ? false : null, dayIndex: 0, daysToDay: part === "lead" ? 1 : 0, family: "clear", condition: "sunny", band: "cool", ...o });
const sceneAt = (part, phase, o) => plan(ctx(part, phase, o)).scene;
const count = (g, re) => (g.join("").match(re) || []).length;

describe("nikoljdan-rs on the calendar", () => {
  test("18 December the lead-up, 19 December the day; nothing on the 17th or the 20th, 2026–2040", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 12, 17), null, `${y}-12-17`);
      assert.deepEqual(beat(y, 12, 18), [ID, "lead", 0], `${y}-12-18`);
      assert.deepEqual(beat(y, 12, 19), [ID, "day", 0], `${y}-12-19`);
      assert.equal(beat(y, 12, 20), null, `${y}-12-20`);
    }
  });
  test("the facts: a fixed rule on 19 Dec, one lead-up day, no afterglow, no phase limits, Serbia, nationwide, snow caps on, its names", () => {
    assert.deepEqual([...S.date.how], ["fixed", 12, 19, 12, 19]);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Nikoljdan");
    assert.equal(S.since, "0.2.9");
    assert.deepEqual(S.aka, ["Никољдан", "Sveti Nikola", "Свети Никола"]);
  });
  test("through the card, on its own dates only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-18"), [ID, "lead"]);
    assert.deepEqual(at("2027-12-19"), [ID, "day"]);
    assert.equal(at("2027-12-17"), null);
    assert.equal(at("2027-12-20"), null);
  });
});

describe("nikoljdan-rs: the story", () => {
  test("the eve bakes the bread in every phase, the small hours too; only the stove and the board stand", () => {
    for (const ph of PHASES) for (const rising of [true, false, null]) {
      const p = plan(ctx("lead", ph, { rising }));
      assert.equal(p.scene, "bake", `${ph} ${rising}`);
      assert.deepEqual([p.stove, p.table, p.door], [true, null, false]);
    }
  });
  test("the day: laid in the small hours and at dawn, the bread in the morning, the guests in the afternoon and at dusk, the farewell in the evening", () => {
    assert.equal(sceneAt("day", "night", { rising: true }), "lay");
    assert.equal(sceneAt("day", "dawn"), "lay");
    assert.equal(sceneAt("day", "morning"), "bread");
    assert.equal(sceneAt("day", "afternoon"), "guests");
    assert.equal(sceneAt("day", "dusk"), "guests");
    assert.equal(sceneAt("day", "night", { rising: false }), "farewell");
    assert.equal(sceneAt("day", "night", { rising: null }), "farewell", "an unknown night is the evening");
  });
  test("the table's state as each scene starts, and the door only for the guests", () => {
    const at = (phase, rising) => { const p = plan(ctx("day", phase, { rising })); return [p.table, p.door]; };
    assert.deepEqual(at("night", true), ["bare", false]);
    assert.deepEqual(at("dawn"), ["bare", false]);
    assert.deepEqual(at("morning"), ["laid", false]);
    assert.deepEqual(at("afternoon"), ["broken", true]);
    assert.deepEqual(at("night", false), ["broken", true]);
  });
  test("the glows are larger when lamps are lit (dusk, night, fog); the door ajar only in the heat", () => {
    assert.deepEqual([plan(ctx("day", "morning")).glow, plan(ctx("day", "dusk")).glow, plan(ctx("day", "morning", { family: "fog" })).glow], [26, 38, 38]);
    assert.deepEqual([plan(ctx("lead", "afternoon")).stoveGlow, plan(ctx("lead", "night")).stoveGlow], [34, 48]);
    for (const band of BANDS) assert.equal(plan(ctx("day", "afternoon", { band })).rest, band === "hot" ? 1 : 0, band);
  });
  test("the weather never changes the scene: every family, band and phase", () => {
    for (const part of ["lead", "day"]) for (const ph of PHASES) for (const family of FAMILIES) for (const band of BANDS) {
      assert.equal(sceneAt(part, ph, { family, band }), sceneAt(part, ph), `${part} ${ph} ${family} ${band}`);
      assert.ok(SCENES.includes(sceneAt(part, ph, { family, band })));
    }
  });
  test("the arrival at the door: umbrellas down in rain and storm, snow brushed off, feet stamped in a dry frost, else nothing", () => {
    for (const family of FAMILIES) for (const band of BANDS) {
      const want = family === "rain" || family === "storm" ? "furl" : family === "snow" ? "brush" : band === "freezing" ? "stamp" : null;
      assert.equal(arrival({ family, band }), want, `${family} ${band}`);
    }
  });
  test("the four special days each tell a whole story", () => {
    const day = (cells) => cells.map(([ph, rising]) => sceneAt("day", ph, { rising }));
    assert.deepEqual(day([["night", true], ["night", false]]), ["lay", "farewell"], "night only");
    assert.deepEqual(day([["morning"], ["afternoon"]]), ["bread", "guests"], "morning and afternoon only");
    assert.deepEqual(day([["night", true], ["dawn"], ["dusk"], ["night", false]]), ["lay", "lay", "guests", "farewell"], "night, dawn, dusk, night");
    assert.deepEqual(day([["dawn"], ["morning"], ["afternoon"], ["dusk"]]), ["lay", "bread", "guests", "guests"], "no night");
    for (const ph of PHASES) assert.equal(sceneAt("lead", ph), "bake");
  });
});

describe("nikoljdan-rs: the art and the content rules", () => {
  test("sizes and frame counts: every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || (v.pal || NK_PAL)[ch], `${k}: ${ch}`);
    }
    const size = (F) => [F[0][0].length, F[0].length, F.length];
    assert.deepEqual([size(ADULT), size(BREAD), size(HELD), size(BOARD), size(STOVE), size(TABLE), size(HOUSE)],
      [[12, 16, 8], [15, 6, 7], [9, 5, 3], [21, 8, 6], [18, 18, 5], [40, 18, 8], [18, 20, 8]]);
    for (const who of ["hostess", "host", "elder", "guestA", "guestB"]) assert.equal(ART[who].frames.length, 8, who);
    assert.deepEqual([STAND, REACH], [6, 7]);
    assert.equal(ADULT[REACH][6][11], "s", "an arm out");
  });
  test("the candle's flame and the stove's fire are the only lit frames (the ember colours nowhere else)", () => {
    const lit = (g) => /[EF]/.test(g.join(""));
    assert.deepEqual(STOVE.map(lit), [false, true, true, true, true]);
    assert.deepEqual(TABLE.map(lit), [false, false, true, true, true, true, true, true]);
    for (const [k, v] of Object.entries(ART)) if (k !== "stove" && k !== "table") assert.ok(!v.frames.some(lit), k);
    assert.deepEqual(STOVE_STATE, { cold: 0, fire: [1, 2], open: [3, 2] });
    assert.deepEqual(TABLE_STATE, { bare: 0, laid: 1, lit: [2, 2], turned: [4, 2], broken: [6, 2] });
  });
  test("the bread: a braided rim, a dove and a wheat ear put on one by one; turned, mirrored; broken by one upright gap; never a cross", () => {
    assert.ok(count(BREAD[0], /[pP]/g) > 50 && count(BREAD[0], /w/g) === 0, "plain dough");
    assert.ok(count(BREAD[2], /w/g) === DOVE.length && count(BREAD[3], /w/g) === DOVE.length, "the dove");
    assert.ok(count(BREAD[4], /Y/g) === WHEAT.length && count(BREAD[4], /z/g) >= 6, "baked: the ear and the braid");
    assert.deepEqual(BREAD[5], BREAD[4].map((r) => [...r].reverse().join("")), "turned");
    for (const r of BROKEN) assert.equal(r.slice(6, 9), "...", "one upright gap, the whole height");
    assert.ok(BROKEN.every((r) => !/^\.*$/.test(r)));
    // no plus of ornament pixels (a cross): no ornament pixel with ornament pixels on all four sides
    const on = new Set([...DOVE, ...WHEAT].map(([x, y]) => `${x},${y}`));
    for (const [x, y] of [...DOVE, ...WHEAT]) assert.ok(![[0, -1], [0, 1], [-1, 0], [1, 0]].every(([dx, dy]) => on.has(`${x + dx},${y + dy}`)), `a cross at ${x},${y}`);
    for (const g of BREAD) assert.ok(g.every((r) => !/[kr]/.test(r)), "no stamp, no lettering");
    const diff = (a, b) => a.join("").split("").filter((c, i) => c !== b.join("")[i]).length;
    for (let k = 1; k <= 3; k++) assert.ok(diff(BREAD[k], BREAD[k - 1]) >= 5, `ornament ${k} put on`);
  });
  test("the table: the candle, the bread and the bowl of wheat once laid, the core's clay jug; red only in the cloth's end stripes", () => {
    const jug = (g) => g.slice(3, 11).map((r) => r.slice(33, 39));
    for (const g of TABLE) assert.deepEqual(jug(g), T.CLAY_JUG || jug(TABLE[0]));
    assert.equal(count(TABLE[0], /[mMq]/g), 0, "bare: no bread, no wheat");
    assert.ok(count(TABLE[1], /[mM]/g) > 30 && count(TABLE[1], /q/g) >= 4, "laid");
    assert.equal(count(TABLE[0], /c/g), 12, "a tall candle");
    for (const g of TABLE) assert.equal(count(g, /r/g), 6, "the stripes");
  });
  test("no blue anywhere in the show's own art (no tricolour): no colour of PAL u, v or g", () => {
    const blue = new Set(["#2d5ea8", "#5a8fd6", "#9ad0ff"]); // PAL u, v, g
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const ch of new Set(f.join(""))) if (ch !== ".") assert.ok(!blue.has((v.pal || NK_PAL)[ch]), `${k}: ${ch}`);
    assert.equal(DOOR_ART_PAL.v, "#a9b4b0", "the door's pane grey, not blue");
  });
  test("nothing of the saint, the rite or the gift-bringer: no icon, priest, boots or gifts", () => {
    assert.ok(!Object.keys(ART).some((k) => /icon|saint|priest|boot|shoe|gift|sack|glass|cup/i.test(k)));
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /icon|priest|boot|gift|fillText|drink/i);
  });
});
