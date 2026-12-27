// Christmas in the United States: the window on the calendar (lead-up 23
// Dec, the days 24–25 Dec, no afterglow), how it shares 23 and 24 Dec with
// the regional shows, the scene each part and phase plays
// (Santa only from dusk on the Eve and in the small hours of the 25th), what
// stands by the tree and on the fireplaces, the weather's touches, and the
// sprite and content rules (no text, Santa in the sleigh's seat).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "christmas-us", S = T.season(ID);
const I = S.internals;
const { ART, KID, ADULT, SANTA, SANTA_FRAMES, SANTA_RIDER, TRIKE_RIDE, WAGON_PULL, FIREPLACE, PLATE, CAKES, LIGHTS, BARE, HUNG, FULL, plan, weatherOf, presents } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const c = (part, phase, o = {}, n = 0) => plan({ part, phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex: 0, daysToDay: 0, daysFromDay: 0, ...o }, n);

describe("christmas-us on the calendar", () => {
  test("lead-up 23 Dec, the days 24–25 Dec, nothing on 22 or 26 Dec, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 22), null, `${y} 22`);
      assert.deepEqual(beat(y, 12, 23), ["christmas-us", "lead", 0]);
      assert.deepEqual(beat(y, 12, 24), ["christmas-us", "day", 0]);
      assert.deepEqual(beat(y, 12, 25), ["christmas-us", "day", 1]);
      assert.equal(beat(y, 12, 26), null, `${y} 26`);
    }
  });
  test("the countdown", () => {
    const a = T.resolveDate(T.DAY.num(2026, 12, 23), [S]), b = T.resolveDate(T.DAY.num(2026, 12, 24), [S]);
    assert.deepEqual([a.partDays, a.daysToDay, b.partDays, b.daysToDay], [1, 1, 2, 0]);
  });
  test("a United States show, nationwide, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
    const at = (date, cfg = only("christmas-us")) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2026-12-25"), ["christmas-us", "day"]);
    assert.deepEqual(at("2026-12-24"), ["christmas-us", "day"]);
    assert.equal(at("2026-12-26"), null);
    assert.equal(at("2026-12-25", { seasons: { ...only("christmas-us").seasons, "christmas-us": false } }), null);
  });
});

describe("christmas-us beside the regional shows of Christmas Eve", () => {
  const BON = "bonfires-on-the-levee-us", FAR = "farolitos-us";
  const at = (day, shows, elevation = -20) => card({ shows, preview: { date: `2026-12-${day}`, elevation, rising: false } });
  // three rounds of turns, as the scheduler moves them on
  const round = (o) => {
    const seen = [];
    T.TURN.at = null;
    for (let i = 0; i < 9; i++) { const b = T.seasonFor(o); seen.push(b.id); T.TURN.at = b.turns ? T.CALENDAR.nextTurn(b.turns, b.id) : null; }
    T.TURN.at = null;
    return seen;
  };
  const each = (seen, ids) => { for (const id of ids) assert.equal(seen.filter((x) => x === id).length, 9 / ids.length, `${id} in ${seen}`); };
  test("the whole calendar: all three in turn on the evening of the 24th, and by day", () => {
    for (const elevation of [-20, -3, 20]) each(round(at(24, { cultures: ["usa"] }, elevation)), [BON, ID, FAR]);
  });
  test("the whole calendar on the 23rd: Christmas's lead-up and the bonfires' in turn", () => {
    const seen = round(at(23, { cultures: ["usa"] }));
    assert.deepEqual([...new Set(seen)].sort(), [BON, ID]);
    assert.ok(seen.every((x, i) => !i || x !== seen[i - 1]), `${seen}`);
  });
  test("beside another calendar's Christmas, every pair and all four: each has its turn on the 24th, the 23rd is shared with Crăciun's carollers", () => {
    const C = { romania: "craciun-ro", netherlands: "kerst-nl", uk: "christmas-gb", usa: ID }, keys = Object.keys(C);
    const pairs = keys.flatMap((a, i) => keys.slice(i + 1).map((b) => [a, b]));
    for (const g of [...pairs, keys]) {
      const o = at(24, { cultures: g.map((k) => `${k}/national`) }), seen = new Set(round(o));
      assert.deepEqual([...seen].sort(), g.map((k) => C[k]).sort(), g.join(" + "));
    }
    assert.deepEqual([...new Set(round(at(23, { cultures: ["romania/national", "usa/national"] })))].sort(), [ID, "craciun-ro"]);
  });
  test("one of them crashed: the other two go on in turn, and what is due never names it (its rest stays whole)", () => {
    const st = T.LOADER.st(ID), was = st.off, o = at(24, { cultures: ["usa"] });
    st.off = "broken";
    try {
      const seen = [];
      T.TURN.at = ID;
      for (let i = 0; i < 6; i++) {
        assert.ok(!T.SHOW.due(o).startsWith(ID), T.SHOW.due(o));
        const b = T.seasonFor(o, undefined, (s) => T.LOADER.st(s.id).off == null);
        assert.equal(T.SHOW.due(o), T.SHOW.due(o, b));
        seen.push(b.id);
        T.TURN.at = T.CALENDAR.nextTurn(b.turns, b.id);
      }
      assert.deepEqual([...new Set(seen)].sort(), [BON, FAR]);
      assert.ok(seen.every((x, i) => !i || x !== seen[i - 1]), `${seen}`);
    } finally { st.off = was; T.TURN.at = null; }
  });
  test("only one state's show: it alone on its days; only the national holidays: Christmas alone on all three", () => {
    const one = (id) => ({ cultures: [], holidays: { [id]: true } });
    each(round(at(24, one(BON))), [BON]);
    each(round(at(23, one(BON))), [BON]);
    each(round(at(24, one(FAR))), [FAR]);
    assert.equal(T.seasonFor(at(23, one(FAR))), null);
    for (const d of [23, 24, 25]) each(round(at(d, { cultures: ["usa/national"] })), [ID]);
  });
});

describe("christmas-us: the scene per part and phase", () => {
  test("23 Dec: the baking by day and in the small hours, the lights at dusk and in the evening; no stockings yet", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(c("lead", phase, { daysToDay: 1 }).scene, "baking");
    assert.equal(c("lead", "dusk", { daysToDay: 1 }).scene, "lights");
    assert.equal(c("lead", "night", { daysToDay: 1 }).scene, "lights", "the evening");
    assert.equal(c("lead", "night", { daysToDay: 1, rising: true }).scene, "baking", "the small hours");
    for (const phase of PHASES) assert.equal(c("lead", phase, { daysToDay: 1 }).stockings, null);
  });
  test("24 Dec: the child hangs the stockings by day, the plate by the tree; Santa from dusk (the stockings hung); the small hours before are the baking", () => {
    for (const phase of ["dawn", "morning", "afternoon"]) assert.deepEqual(c("day", phase), { scene: "stockings", stockings: BARE, under: ["plate"], plate: 0 });
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: false }]) {
      assert.deepEqual(c("day", o.phase, o), { scene: "santa", stockings: HUNG, under: ["plate"], plate: 0 });
    }
    assert.equal(c("day", "night", { rising: true }).scene, "baking", "not Santa before the Eve");
  });
  test("25 Dec: Santa in the small hours (still the Eve's night); the morning's presents by day; the lights in the evening", () => {
    assert.equal(c("day", "night", { dayIndex: 1, rising: true }).scene, "santa");
    for (const phase of ["dawn", "morning", "afternoon"]) {
      const p = c("day", phase, { dayIndex: 1 });
      assert.equal(p.scene, "morning");
      assert.equal(p.stockings, FULL);
      assert.deepEqual(p.under, ["trike", "wagon", "gift", "gift", "plate"]);
      assert.equal(p.plate, 1, "the cookie bitten, the glass empty");
    }
    assert.equal(c("day", "dusk", { dayIndex: 1 }).scene, "lights");
    assert.equal(c("day", "night", { dayIndex: 1 }).scene, "lights");
    assert.equal(c("day", "dusk", { dayIndex: 1 }).stockings, FULL);
  });
  test("the morning: the tricycle and the wagon in turn, the wagon in a storm; the toy taken leaves the tree", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => c("day", "morning", { dayIndex: 1 }, n).toy), ["trike", "wagon", "trike", "wagon"]);
    assert.equal(c("day", "morning", { dayIndex: 1, family: "storm" }, 0).toy, "wagon");
    assert.deepEqual(presents("trike"), ["wagon", "gift", "gift", "plate"]);
    assert.deepEqual(presents("wagon"), ["trike", "gift", "gift", "plate"]);
  });
  test("every part plays something in every phase, by the sun alone", () => {
    for (const [part, o] of [["lead", { daysToDay: 1 }], ["day", {}], ["day", { dayIndex: 1 }]]) {
      for (const phase of PHASES) for (const rising of [null, true, false]) assert.ok(["baking", "lights", "stockings", "santa", "morning"].includes(c(part, phase, { ...o, rising }).scene));
    }
  });
  test("the weather: the cakes under a cloth in rain, storm and snow; steam only below the warm band", () => {
    for (const family of ["rain", "storm", "snow"]) assert.equal(weatherOf({ family, band: "cool" }).covered, true);
    for (const family of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(weatherOf({ family, band: "cool" }).covered, false);
    assert.equal(weatherOf({ family: "clear", band: "hot" }).steam, false);
    assert.equal(weatherOf({ family: "clear", band: "freezing" }).steam, true);
  });
});

describe("christmas-us: sprites and content", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("sizes and frame counts: every frame of a sprite the same size", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
    }
    assert.deepEqual([size(KID), KID.length], [[10, 14], 7]);
    assert.deepEqual([size(ADULT), ADULT.length], [[12, 17], 7]);
    assert.deepEqual([size(SANTA), SANTA.length], [[16, 20], 7]);
    assert.deepEqual([size(TRIKE_RIDE), size(WAGON_PULL)], [[16, 15], [26, 15]]);
    assert.deepEqual([size(FIREPLACE), FIREPLACE.length, PLATE.length, CAKES.length, LIGHTS.length], [[14, 11], 3, 2, 2, 2]);
    assert.equal(SANTA_FRAMES.give, 6);
  });
  test("the fireplace: bare, two stockings hung from the shelf (one each), the stockings full (something at both tops)", () => {
    assert.notDeepEqual(FIREPLACE[BARE], FIREPLACE[HUNG]);
    assert.ok(FIREPLACE[HUNG].join("").includes("r") && !FIREPLACE[BARE].join("").includes("r"));
    const cuffs = (g) => (g[3].match(/n+/g) || []).length;
    assert.deepEqual([cuffs(FIREPLACE[BARE]), cuffs(FIREPLACE[HUNG]), cuffs(FIREPLACE[FULL])], [0, 2, 2], "two white cuffs under the shelf");
    const tops = (g) => (g[2].slice(1, 13).match(/[ecy]+/g) || []).length;
    assert.deepEqual([tops(FIREPLACE[HUNG]), tops(FIREPLACE[FULL])], [0, 2], "full: both");
    assert.ok(FIREPLACE.every((g) => g.length === 11 && g.every((r) => r.length === 14)));
  });
  test("the toy wagon carries no maker's mark (plain red sides)", () => {
    assert.ok(!I.WAGON_GIFT.join("").includes("n"));
    assert.ok(I.WAGON_GIFT.slice(2, 5).every((r) => /^\.*r+$/.test(r.replace(/[y]/g, "r"))));
  });
  test("the tree's lights are never the fir's own green (they would vanish in turn as they chase)", () => {
    assert.ok(!I.XU_TREE.lightColours.some((c) => c === "e" || c === "j"));
  });
  test("a name for people without brackets, now that the Romanian show is Crăciun", () => {
    assert.equal(S.name, "Christmas");
    assert.equal(T.season("craciun-ro").name, "Crăciun");
  });
  test("Santa in the sleigh's seat fits the family's rider (up to 7 × 10)", () => {
    assert.ok(SANTA_RIDER.length <= 7 && SANTA_RIDER.every((r) => r.length <= 10));
  });
  test("the house lights are steady: one frame off, one lit, the same bulbs in the same places", () => {
    const at = (g) => g.flatMap((r, y) => [...r].map((ch, x) => (/[^.k5]/.test(ch) ? `${x},${y}` : null)).filter(Boolean));
    assert.deepEqual(at(LIGHTS[0]), at(LIGHTS[1]));
  });
  test("every palette letter used is defined; no text in the source's pictures", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(ch in I.XU_PAL, `${k}: ${ch}`);
  });
});
