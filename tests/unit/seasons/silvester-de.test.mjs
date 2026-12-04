// Silvester, New Year in Germany: the window on the calendar (31 Dec – 1
// Jan, across the year, no lead-up, no afterglow), the scene each day and
// phase plays (the pouring, the midnight and the late doughnut only in the
// evening of the 31st, in the order of what the window has seen; the
// paper on the 1st), polar day and night, and the sprite and content rules
// (four charms in order, the pouring's frames, the glass only in the
// grown-ups' toast, the fireworks' colours never white, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "silvester-de";
const S = T.season(ID);
const I = S.internals;
const { ART, KID, ADULT, POUR, CHARMS, CHARM, PLATE, SV_SKY, SV_PAPER, WANT, POUR_REST, POUR_LIT, POUR_MOLTEN, POUR_DONE, STAND, REACH, TOAST, CHEER, EVE, plan, marked, corners } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const EVENING = [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }];
// st: what the date has seen ({ charmed, served, poured, bitten }), the evening's window (win) and its sequences so far (k).
const day = (dayIndex, phase, o = {}, st = {}) => plan({ part: "day", phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: 0, partDays: 2, ...o }, st);
const PROPS = (p) => [p.charms, p.plate, p.pour, p.paper];

describe("silvester-de on the calendar", () => {
  test("31 Dec and 1 Jan, across the year; nothing on 30 Dec or 2 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.equal(beat(y + 1, 1, 2), null, `${y + 1} 2 Jan`);
    }
  });
  test("a German show, nationwide, named Silvester, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Silvester");
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2026-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2027-01-01"), [ID, "day", 1]);
    assert.equal(at("2026-12-30"), null);
    assert.equal(at("2027-01-02"), null);
    assert.equal(at("2026-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a name for people no other show has", () => {
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
  });
});

describe("silvester-de: the scene per day and phase", () => {
  test("31 Dec: quiet in the small hours, the charms early, the doughnuts in the afternoon", () => {
    assert.deepEqual([day(0, "night", { rising: true }).scene, ...PROPS(day(0, "night", { rising: true }))], ["quiet", null, null, null, 0], "nothing is out yet");
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(0, phase).scene, ...PROPS(day(0, phase))], ["charms", 0, null, null, 0]);
    assert.deepEqual([day(0, "afternoon").scene, ...PROPS(day(0, "afternoon"))], ["doughnuts", 4, null, null, 0], "the plate appears when it has been carried in");
  });
  test("31 Dec in the evening (the midnight family's \"before\"): at dusk the pouring first, at night the midnight first; each scene once a round, then round again", () => {
    // one long window: k counts its evening sequences, the round is kept by marked()
    const seq = (o, n) => { let st = {}; return Array.from({ length: n }, (_, k) => { const p = day(0, o.phase, o, { ...st, k }); st = marked(st, p.scene); return p.scene; }); };
    assert.deepEqual(seq({ phase: "dusk" }, 4), ["pouring", "midnight", "late", "midnight"], "a new round inside a window: the midnight second at once");
    for (const o of EVENING.slice(1)) assert.deepEqual(seq(o, 4), ["midnight", "pouring", "late", "midnight"]);
    for (const o of EVENING) {
      assert.deepEqual(PROPS(day(0, o.phase, o)), [4, 0, POUR_REST, 0], "the charms out, the plate full, the kit at rest, no paper yet");
      assert.equal(day(0, o.phase, o, { poured: true }).pour, POUR_DONE, "the tin stays poured for the date");
      assert.equal(day(0, o.phase, o, { bitten: true }).plate, 1, "three doughnuts left once one is bitten");
    }
  });
  // Windows of n evening sequences each, the round kept across them → the scenes, window by window.
  const windows = (o, n, count, st0 = {}) => {
    let st = st0;
    return Array.from({ length: count }, () => Array.from({ length: n }, (_, k) => { const p = day(0, o.phase, o, { ...st, k }); st = marked(st, p.scene); return p.scene; }));
  };
  test("later windows of the evening go on where the round is: the midnight, while the round has not had it, first or second in every window; every scene comes within three short windows", () => {
    for (const o of [{ phase: "dusk" }, ...EVENING]) for (const n of [1, 2, 3]) {
      const ws = windows(o, n, 6), flat = ws.flat();
      assert.deepEqual([...new Set(flat.slice(0, 3))].sort(), ["late", "midnight", "pouring"], `${o.phase} ${n} a window: ${JSON.stringify(ws)}`);
      let round = [];
      for (const w of ws) w.forEach((sc, k) => {
        if (k === 1 && !round.includes("midnight")) assert.equal(sc, "midnight", `${o.phase} ${n}: ${JSON.stringify(ws)}`);
        round = [...round, sc];
        if (round.length >= 3) round = [];
      });
    }
  });
  test("the mustard doughnut in short windows, also on a dashboard with one card (no corner for the plate or the pouring kit): the date remembers what was done", () => {
    const at = corners([{ el: "one", width: 180 }]);
    assert.deepEqual([at.charms && at.charms.el, at.plate, at.pour], ["one", null, null], "one corner: the charms only");
    for (const o of [{ phase: "dusk" }, ...EVENING]) for (const n of [1, 2]) {
      const ws = windows(o, n, Math.ceil(3 / n));
      assert.ok(ws.flat().includes("late"), `${o.phase}: ${JSON.stringify(ws)}`);
    }
    const st = ["pouring", "midnight", "late"].reduce(marked, {});
    assert.deepEqual([st.poured, st.bitten, st.round], [true, true, []], "a new round");
  });
  test("a scene seen again is a quiet look, with nothing undone: the charms stay out, the plate stays in, the tin stays poured, the bitten doughnut stays gone", () => {
    const st = ["charms", "doughnuts", "pouring", "late"].reduce(marked, {});
    assert.deepEqual(st, { charmed: true, served: true, poured: true, bitten: true, round: ["pouring", "late"] });
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(0, phase, {}, st).again, day(0, phase, {}, st).charms], [true, 4]);
    assert.deepEqual([day(0, "afternoon", {}, st).again, day(0, "afternoon", {}, st).plate], [true, 0]);
    assert.equal(day(0, "afternoon").plate, null, "the plate appears once carried in");
    for (const o of EVENING) for (let k = 0; k < 3; k++) {
      const p = day(0, o.phase, o, { ...st, k });
      assert.equal(p.again, p.scene !== "midnight", `${p.scene}`);
      assert.deepEqual([p.plate, p.pour], [1, POUR_DONE]);
    }
    assert.equal(day(0, "dusk", { phase: "dusk" }, { k: 0 }).again, false);
    assert.deepEqual(marked({}, "midnight"), { round: ["midnight"] }, "the midnight leaves only its place in the round");
  });
  test("the fireworks only at the \"before\" beat: never by day, never in the small hours, never on the 1st", () => {
    const fire = ["midnight", "late"];
    for (const phase of ["dawn", "morning", "afternoon"]) for (const d of [0, 1]) assert.ok(!fire.includes(day(d, phase).scene));
    for (const d of [0, 1]) assert.ok(!fire.includes(day(d, "night", { rising: true }).scene));
    for (const o of EVENING) for (let k = 0; k < 3; k++) assert.ok(!fire.includes(day(1, o.phase, o, { poured: true, k }).scene));
  });
  test("1 Jan: the paper lies; the guest walks home in the small hours, the host sweeps by day, a quiet stroll in the evening with a little left", () => {
    assert.deepEqual([day(1, "night", { rising: true }).scene, day(1, "night", { rising: true }).paper], ["home", 1]);
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual([day(1, phase).scene, ...PROPS(day(1, phase))], ["sweep", null, null, null, 1]);
    for (const o of EVENING) assert.deepEqual([day(1, o.phase, o).scene, day(1, o.phase, o).paper], ["stroll", 0.35]);
  });
  test("every day plays something in every phase, by the sun alone (polar day and night included)", () => {
    const scenes = Object.keys({ quiet: 1, charms: 1, doughnuts: 1, pouring: 1, midnight: 1, late: 1, home: 1, sweep: 1, stroll: 1 });
    for (const d of [0, 1]) for (const phase of PHASES) for (const rising of [null, true, false]) for (const st of [{}, { poured: true, bitten: true, charmed: true, served: true, round: ["late"], k: 2 }]) {
      const p = day(d, phase, { rising }, st);
      assert.ok(scenes.includes(p.scene), `${d} ${phase} ${rising}`);
      assert.equal(p.day, d);
    }
  });
  test("polar day (no night, no dusk): no pouring and no fireworks; polar night: no charms, no sweep", () => {
    const polarDay = ["dawn", "morning", "afternoon"].flatMap((phase) => [day(0, phase), day(1, phase)]).map((p) => p.scene);
    assert.ok(!polarDay.some((s) => ["pouring", "midnight", "late"].includes(s)));
    assert.ok(polarDay.includes("charms") && polarDay.includes("doughnuts") && polarDay.includes("sweep"));
    const polarNight = [0, 1].flatMap((d) => [true, false].map((rising) => day(d, "night", { rising }).scene));
    assert.deepEqual(polarNight, ["quiet", "midnight", "home", "stroll"]);
  });
  test("the weather does not change the plan (the families and LOOKS carry it)", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const o of EVENING) assert.equal(day(0, o.phase, { ...o, family }).scene, day(0, o.phase, o).scene);
  });
  test("the corners on the 31st: the charms, then the plate, then the pouring kit", () => {
    assert.deepEqual(WANT, ["charms", "plate", "pour"]);
  });
});

describe("silvester-de: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  const count = (g, ch) => (g.join("").match(new RegExp(ch, "g")) || []).length;
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 9]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 9]);
    assert.deepEqual([STAND, REACH, TOAST, CHEER], [6, 7, 8, 8]);
    assert.deepEqual([size(POUR), POUR.length, size(CHARMS), CHARMS.length, size(PLATE), PLATE.length], [[22, 9], 4, [24, 5], 5, [18, 5], 2]);
  });
  test("the pouring: the candle unlit at rest, lit after; the tin grey in the spoon, molten over the flame, a shape in the water at the end", () => {
    assert.deepEqual(POUR.map((g) => count(g, "x") > 0), [false, true, true, true], "the flame from frame 1 on");
    assert.equal(count(POUR[POUR_MOLTEN], "x"), 3, "the flame and the molten tin");
    assert.equal(count(POUR[POUR_LIT], "x"), 1);
    const water = (g) => g.slice(4).map((r) => r.slice(I.BOWL_AT)).join("");
    assert.ok(!water(POUR[POUR_REST]).includes("h") && water(POUR[POUR_DONE]).includes("h"), "the shape in the water when poured");
    assert.ok(POUR[POUR_REST].join("").includes("h"), "the tin in the spoon before");
  });
  test("the charms: pig, clover, ladybird, horseshoe, one more in each frame, each kept", () => {
    assert.deepEqual(CHARM.map(([x]) => x), [0, 7, 13, 19]);
    const ink = ["p", "e", "r", "h"];
    CHARMS.forEach((g, n) => ink.forEach((ch, i) => assert.equal(count(g, ch) > 0, i < n, `frame ${n}: ${ch}`)));
    for (let n = 0; n < 4; n++) assert.ok(CHARMS[n].every((row, y) => [...row].every((ch, x) => ch === "." || CHARMS[n + 1][y][x] === ch)));
  });
  test("the plate: four alike doughnuts (the mustard a secret), one fewer when taken", () => {
    assert.equal(count(PLATE[0], "n") - count(PLATE[1], "n"), 2);
    assert.equal(count(PLATE[0], "t") + count(PLATE[1], "t"), 0, "no mustard to see");
  });
  test("the glass only in the grown-ups' toast frame; the child cheers with empty hands", () => {
    ADULT.forEach((g, f) => assert.equal(count(g, "q") > 0, f === TOAST, `frame ${f}`));
    assert.ok(KID.every((g) => count(g, "q") === 0));
    assert.ok(KID[CHEER][4].startsWith("s.") || KID[CHEER][4].startsWith("s"), "arms up");
  });
  test("the fireworks' colours: the show's, never near white; the paper the show's, firecracker red first", () => {
    const white = (c) => [1, 3, 5].every((i) => parseInt(c.slice(i, i + 2), 16) >= 0xc0);
    for (const pair of SV_SKY) { assert.equal(pair.length, 2); for (const c of pair) assert.match(c, /^#[0-9a-f]{6}$/); assert.ok(!white(pair[0])); }
    assert.ok(SV_PAPER.every((c) => /^#[0-9a-f]{6}$/.test(c) && !white(c)));
  });
  test("every palette letter used is defined", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.SV_PAL, `${k}: ${ch}`);
  });
});
