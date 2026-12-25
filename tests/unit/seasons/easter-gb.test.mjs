// Easter in the United Kingdom: the window on the calendar (Good Friday and
// the Saturday the lead-up, Easter Sunday and Monday the days), the scene
// each day and phase plays, chosen by the days to go, the crowd by the
// weather, the layout, and the sprite and content rules (the cross only on
// the bun; a slope that goes down; nothing written).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "easter-gb";
const S = T.season(ID);
const I = S.internals;
const { ART, GB_PAL, GB_PARTS, BUN, BOWL, CHOCEGGS, HILL, TOASTER, CROWD_X, CROWD_ORDER, BOWL_FULL, KID_AT, ALL_PICKED, LANE_UP, HILL_W, plan, layout, crowdOf } = I;
const LEAD = GB_PARTS.lead.days; // the tests follow the lead-up's length: 2 days, or fewer
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: false, daysFromDay: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 2, ...o }, st);
const mon = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 1, daysToDay: 0, partDays: 2, ...o }, st);
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const SMALL = { rising: true };
const DAY_PHASES = ["dawn", "morning", "afternoon", "dusk"];

describe("easter-gb on the calendar", () => {
  test("the research's sample dates: Good Friday and the Saturday the lead-up, Sunday and Monday the days; nothing on the Thursday or the Tuesday", () => {
    for (const [y, m, d] of [[2027, 3, 28], [2028, 4, 16], [2029, 4, 1], [2030, 4, 21], [2031, 4, 13]]) {
      const at = (k) => beat(...shift(y, m, d, k));
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 0, `${y}: a Sunday`);
      assert.equal(at(-3), null, `${y} Thursday`);
      assert.deepEqual(at(-2), LEAD >= 2 ? [ID, "lead", 2] : null, `${y} Good Friday`);
      assert.deepEqual(at(-1), LEAD >= 1 ? [ID, "lead", 1] : null, `${y} Saturday`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y} Sunday`);
      assert.deepEqual(at(1), [ID, "day", 1], `${y} Monday`);
      assert.equal(at(2), null, `${y} Tuesday`);
    }
  });
  test("a British show, nationwide, named Easter, at most two lead-up days and no afterglow; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Easter (United Kingdom)");
    assert.equal(S.since, "0.3.4");
    assert.ok([0, 1, 2].includes(LEAD));
    assert.equal(GB_PARTS.after.days, 0);
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-26"), LEAD >= 2 ? [ID, "lead"] : null);
    assert.deepEqual(at("2027-03-27"), LEAD >= 1 ? [ID, "lead"] : null);
    assert.deepEqual(at("2027-03-29"), [ID, "day"]);
    assert.equal(at("2027-03-25"), null);
    assert.equal(at("2027-03-30"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("easter-gb: the scene per day and phase", () => {
  const scenes = (f, st) => [f("night", SMALL, st), ...DAY_PHASES.map((p) => f(p, {}, st)), f("night", {}, st)].map((p) => p.opener ? `${p.opener}+${p.scene}` : p.scene);
  test("small hours, dawn, morning, afternoon, dusk, evening of each day, before the date has seen anything", () => {
    assert.deepEqual(scenes(fri), ["rest", "bun", "bun", "quiet", "bun", "bun"]);
    assert.deepEqual(scenes(sat), ["still", "wrap", "wrap", "wrap", "wrap", "wrap"]);
    assert.deepEqual(scenes(sun), ["wait", "give", "give+hunt", "give+hunt", "give", "give"]);
    assert.deepEqual(scenes(mon), ["hill", "roll", "roll", "roll", "roll", "gather+linger"]);
  });
  test("the lead-up days go by the days to go, not by their place in the lead-up: with a one day lead-up the Saturday is still the Saturday", () => {
    assert.equal(sat("morning", { dayIndex: 0, partDays: 1 }).scene, "wrap");
    assert.equal(sat("morning", { dayIndex: 0, partDays: 1 }).day, "sat");
    assert.equal(fri("morning", { dayIndex: 1, partDays: 3 }).day, "fri");
  });
  test("Good Friday stays quiet in every weather: only the bun at the table, in the afternoon the quietest", () => {
    for (const family of ["clear", "rain", "storm", "snow", "fog"]) for (const band of ["freezing", "mild", "hot"]) {
      assert.deepEqual([fri("morning", { family, band }).scene, fri("afternoon", { family, band }).scene], ["bun", "quiet"]);
    }
  });
  test("Sunday's opening gift plays once; the garden until its eggs are found, then the gifts again", () => {
    assert.deepEqual(scenes(sun, { given: true }), ["wait", "give", "hunt", "hunt", "give", "give"]);
    assert.deepEqual(scenes(sun, { given: true, found: true }), ["wait", "give", "give", "give", "give", "give"]);
  });
  test("on Monday evening the eggs are picked once; with both picked the evening is another scene, and the day is not touched", () => {
    assert.equal(ALL_PICKED, 3);
    for (const picked of [1, 2]) assert.equal(mon("night", {}, { picked }).opener, "gather", `${picked}: one egg still there`);
    assert.deepEqual(scenes(mon, { picked: ALL_PICKED }), ["hill", "roll", "roll", "roll", "roll", "linger"]);
  });
  test("few on the slope in poor weather, the most in sunshine", () => {
    const n = (condition, family) => crowdOf({ condition, family });
    assert.deepEqual([n("sunny", "clear"), n("partlycloudy", "partly"), n("cloudy", "cloudy")], [7, 4, 4]);
    for (const [c, f] of [["rainy", "rain"], ["pouring", "rain"], ["lightning-rainy", "storm"], ["snowy", "snow"], ["fog", "fog"]]) assert.equal(n(c, f), 2, c);
    assert.equal(new Set(CROWD_ORDER).size, CROWD_X.length, "every place in the order once");
  });
});

describe("easter-gb: the layout", () => {
  const c = (el, width, o = {}) => ({ el, width, ...o });
  test("the table and the hill on the widest card with room, the garden on another; none without a card wide enough", () => {
    const L = layout([c("a", 300), c("b", 420), c("d", 390)]);
    assert.deepEqual([L.table.el, L.hill.el, L.garden.el], ["b", "b", "d"]);
    assert.deepEqual(layout([c("a", 150)]), { table: null, hill: null, garden: null });
    assert.deepEqual(layout([c("a", 500, { room: 20 }), c("b", 300, { room: 200 })]).hill.el, "b");
  });
});

describe("easter-gb: sprites and content", () => {
  const count = (g, re) => (g.join("").match(re) || []).length;
  test("every frame of a sprite the same size; palette letters all known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.ok(f.length === v.frames[0].length && f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || GB_PAL[ch], `${k}: ${ch}`);
    }
  });
  test("the hot cross bun: a pale line right across it and one down it, on a brown glossy bun with currants", () => {
    assert.ok(BUN.some((r) => /^c+$/.test(r)), "across");
    const col = BUN[0].indexOf("c");
    assert.ok(col > 2 && BUN.every((r) => r[col] === "c"), "down, the whole height");
    assert.ok(count(BUN, /B/g) > 25 && count(BUN, /h/g) >= 2 && count(BUN, /C/g) >= 2);
  });
  test("the cross is drawn on the buns and nowhere else", () => {
    for (const [k, v] of Object.entries(ART)) if (!["bun", "pile", "halves", "open"].includes(k)) {
      for (const f of v.frames) assert.ok(!f.some((r, y) => f[0].split("").some((_, x) => r[x] === "c" && [1, 2].every((d) => r[x - d] === "c" && r[x + d] === "c" && (f[y - d] || "")[x] === "c" && (f[y + d] || "")[x] === "c"))), `${k} holds a cross`);
    }
  });
  test("the toaster: empty, the halves low in it, then popped up higher and toasted", () => {
    const top = (g) => g.findIndex((r) => /[qtB]/.test(r));
    assert.equal(top(TOASTER[0]), -1);
    assert.ok(top(TOASTER[2]) < top(TOASTER[1]), "popped higher");
    assert.ok(count(TOASTER[2], /t/g) > 0 && count(TOASTER[1], /t/g) === 0);
  });
  test("the bowl holds 0 to 4 gold eggs, more each time; chocolate eggs: four foils, half unwrapped with chocolate over foil, then less and less", () => {
    assert.equal(BOWL.length, BOWL_FULL + 1);
    for (let n = 1; n < BOWL.length; n++) assert.ok(count(BOWL[n], /[^.]/g) >= count(BOWL[n - 1], /[^.]/g) && BOWL[n].join() !== BOWL[n - 1].join(), `${n}`);
    for (const n of [1, 2, 3]) assert.ok(count(BOWL[n], /[gm]/g) > count(BOWL[n - 1], /[gm]/g), `${n}`); // the fourth stands before the others
    assert.equal(count(BOWL[0], /[gm]/g), 0);
    assert.equal(CHOCEGGS.length, 12);
    ["g", "v", "r", "u"].forEach((ink, i) => {
      assert.ok(count(CHOCEGGS[i], new RegExp(ink, "g")) > 15 && count(CHOCEGGS[i], /[KC]/g) === 0, `foil ${ink}`);
      assert.ok(count(CHOCEGGS[4 + i], new RegExp(ink, "g")) > 5 && count(CHOCEGGS[4 + i], /[KC]/g) > 5, `half ${ink}`);
    });
    const choc = (i) => count(CHOCEGGS[i], /[KC]/g);
    assert.ok(choc(8) > choc(9) && choc(9) > choc(10) && choc(10) > choc(11) && choc(11) > 0);
    CHOCEGGS.slice(0, 4).forEach((f, i) => assert.ok(new Set(f.join("").replace(/\./g, "")).size >= 4, `foil ${i} glints: more than one tone`));
  });
  test("eggs are round on top, never a point; the raw ones on the cloth stand apart, none beside a full bowl", () => {
    for (const [k, frames] of [["eggs", ART.eggs.frames], ["garden", ART.garden.frames], ["choc", CHOCEGGS.slice(0, 9)]]) for (const f of frames) {
      assert.ok(f[0].replace(/\./g, "").length >= 2 && f.at(-1).replace(/\./g, "").length >= 4, k);
    }
    const [none, one, two] = ART.raws.frames, clear = (g) => [...g[0]].map((_, x) => x).filter((x) => g.every((r) => r[x] === "."));
    assert.equal(count(none, /[^.]/g), 0);
    assert.ok(count(two, /t/g) === 2 * count(one, /t/g) && clear(two).some((x) => x > 4 && x < 9), "a gap between the two");
  });
  test("both children stand on the crest, clear of the hill's end", () => {
    for (const x of KID_AT) assert.ok(x >= 14 && LANE_UP(x / 2 + 5) >= LANE_UP(0) - 0.5, `${x}`);
    const g = HILL[0], full = Math.max(...[...g[0]].map((_, x) => g.filter((r) => r[x] !== ".").length));
    for (const x of KID_AT) assert.equal(g.filter((r) => r[Math.round(x / 2) - 4] !== ".").length, full, `the grass is at its full height under the heel at ${x}`);
  });
  test("the slope is grass, high on the left and lower on the right, never climbing on the way down", () => {
    const g = HILL[0], top = (x) => g.findIndex((r) => r[x] !== ".");
    assert.ok(top(10) + 8 <= top(85), "the crest well above the foot");
    for (let x = 6; x < 90; x++) assert.ok(top(x + 1) >= top(x), `column ${x}`);
    assert.ok(count(g, /[ef]/g) === count(g, /[^.]/g), "grass only");
    for (let x = 0; x < HILL_W; x++) assert.equal(HILL[1][HILL[1].findIndex((r) => r[x] !== ".")][x], "n", `white on top in snow, column ${x}`);
  });
  test("nothing written and nothing the brief keeps out: no letters, church, flag, rabbit, lamb or play", () => {
    assert.ok(!Object.keys(ART).some((k) => /church|flag|rabbit|hare|bunny|lamb|mummer/i.test(k)));
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /fillText|glowHtml|church|flag|Happy/i);
  });
});
