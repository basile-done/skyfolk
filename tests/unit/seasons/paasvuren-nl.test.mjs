// Paasvuren, the Easter fires of the east of the Netherlands: the window on
// the calendar (Good Friday and Holy Saturday the lead-up, Easter Sunday the
// day, nothing on Maundy Thursday or Easter Monday), the scene each day and
// phase plays (Friday's stacking with its growth per phase; Saturday's
// finish, roses and measuring in order and by phase; Sunday's look, the
// gathering, and from dusk only the lantern, the fire and the embers),
// decided by what the date has seen and never going back; the weather's
// changes (two tries on wet wood, a smoulder in rain and storms); the ring;
// and the sprite and content rules (a mirror-symmetric finished stack, the
// flames' equal counts and their share, the unlit stack in branch colours,
// faces in skin only, the roses on one line, the glow's cap).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "paasvuren-nl";
const S = T.season(ID);
const I = S.internals;
const { ART, PV_PAL, ADULT, LONG, KIND, PEOPLE, people, BULT, STATES, VERTE, SLINGER, LANTAARN, GLOW_MAX, CARRY, plan, ringN, ringCast, ringSpots, glowOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0, wet: 0 };
const fri = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 0, daysToDay: 2, partDays: 2, ...o }, st);
const sat = (phase, o = {}, st = {}) => plan({ ...base, part: "lead", phase, dayIndex: 1, daysToDay: 1, partDays: 2, ...o }, st);
const sun = (phase, o = {}, st = {}) => plan({ ...base, part: "day", phase, dayIndex: 0, daysToDay: 0, partDays: 1, ...o }, st);
const DAYS = { fri, sat, sun };
const SMALL = { phase: "night", rising: true };
const EVENING = [{ phase: "dusk" }, { phase: "night", rising: false }, { phase: "night", rising: null }];
const DAYTIME = [{ phase: "dawn" }, { phase: "morning" }, { phase: "afternoon" }];
const ALL = [SMALL, ...DAYTIME, ...EVENING];
const MARKS = [{}, { built: 1 }, { built: 2 }, { vol: true }, { vol: true, rozen: true }, { vol: true, rozen: true, gemeten: true }, { lit: true }, { lit: true, branden: 1 }, { lit: true, branden: 2 }, { lit: true, branden: 3, gloed: true }];
const NUM = (s) => (typeof s === "number" ? s : Array.isArray(STATES[s]) ? STATES[s][0] : STATES[s]);

// The design's table: Good Friday, Holy Saturday, Easter Sunday.
const TABLE = { 2027: [[3, 26], [3, 27], [3, 28]], 2028: [[4, 14], [4, 15], [4, 16]], 2029: [[3, 30], [3, 31], [4, 1]], 2030: [[4, 19], [4, 20], [4, 21]], 2031: [[4, 11], [4, 12], [4, 13]] };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

describe("paasvuren-nl on the calendar", () => {
  test("2027–2031: Good Friday (2 to go) and Holy Saturday (1 to go) the lead-up, Easter Sunday the day; nothing on Maundy Thursday or Easter Monday", () => {
    for (const [y, [f, s, e]] of Object.entries(TABLE)) {
      assert.deepEqual(beat(+y, ...f), [ID, "lead", 2], `${y} Good Friday`);
      assert.deepEqual(beat(+y, ...s), [ID, "lead", 1], `${y} Holy Saturday`);
      assert.deepEqual(beat(+y, ...e), [ID, "day", 0], `${y} Easter Sunday`);
      assert.equal(beat(+y, ...shift(+y, ...f, -1)), null, `${y} Thursday`);
      assert.equal(beat(+y, ...shift(+y, ...e, 1)), null, `${y} Monday`);
    }
  });
  test("a regional Dutch show in Overijssel, Gelderland and Drenthe, named Paasvuren, since 0.3.1, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Overijssel", "Gelderland", "Drenthe"]);
    assert.equal(S.name, "Paasvuren");
    assert.equal(S.since, "0.3.1");
    assert.equal(S.snowCaps, true);
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-03-26"), [ID, "lead"]);
    assert.deepEqual(at("2027-03-28"), [ID, "day"]);
    assert.equal(at("2027-03-29"), null);
    assert.equal(at("2027-03-28", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("paasvuren-nl: the scene per day and phase", () => {
  test("Good Friday: stil in the small hours, stapelen elsewhere; the stack grows to the second heap from dawn, the third from the afternoon, one step a sequence, never further", () => {
    assert.deepEqual([fri("night", { rising: true }).scene, fri("night", { rising: true }).grow], ["stil", null]);
    for (const o of [...DAYTIME, ...EVENING]) assert.equal(fri(o.phase, o).scene, "stapelen");
    const g = (o, built) => fri(o.phase, o, { built }).grow;
    for (const o of [{ phase: "dawn" }, { phase: "morning" }]) assert.deepEqual([0, 1, 2].map((b) => g(o, b)), [1, null, null], o.phase);
    for (const o of [{ phase: "afternoon" }, ...EVENING]) assert.deepEqual([0, 1, 2].map((b) => g(o, b)), [1, 2, null], `${o.phase} ${o.rising}`);
    for (const b of [0, 1, 2]) assert.equal(fri("morning", {}, { built: b }).stack, b, "the stack starts where the date left it");
    assert.equal(fri("dawn", {}, { built: 9 }).stack, 2);
    for (const o of ALL) assert.equal(fri(o.phase, o).ladder, true);
  });
  test("Holy Saturday: stil in the small hours; afwerken, rozen, meten in that order as the phase allows, then kijken; a morning never measures; the stack is the third heap until finished", () => {
    assert.equal(sat("night", { rising: true }).scene, "stil");
    const seq = (o) => {
      const out = [];
      let st = {};
      for (let i = 0; i < 6; i++) {
        const p = sat(o.phase, o, st);
        out.push(p.scene);
        if (p.scene === "kijken") break;
        st = { ...st, [{ afwerken: "vol", rozen: "rozen", meten: "gemeten" }[p.scene]]: true };
      }
      return out;
    };
    assert.deepEqual(seq({ phase: "dawn" }), ["afwerken", "kijken"]);
    assert.deepEqual(seq({ phase: "morning" }), ["afwerken", "rozen", "kijken"]);
    for (const o of [{ phase: "afternoon" }, ...EVENING]) assert.deepEqual(seq(o), ["afwerken", "rozen", "meten", "kijken"], `${o.phase} ${o.rising}`);
    for (const st of [{}, { vol: true }, { vol: true, rozen: true }]) assert.notEqual(sat("morning", {}, st).scene, "meten");
    assert.deepEqual([sat("morning").stack, sat("morning", {}, { vol: true }).stack], [2, 3]);
    assert.deepEqual([sat("afternoon").roses, sat("afternoon", {}, { vol: true, rozen: true }).roses], [false, true]);
  });
  test("Easter Sunday: stil in the small hours, kijken at dawn and in the morning, verzamelen in the afternoon; from dusk stoet, then branden, then nagloed; never lit outside the evening; no ladder", () => {
    assert.equal(sun("night", { rising: true }).scene, "stil");
    assert.deepEqual(DAYTIME.map((o) => sun(o.phase, o).scene), ["kijken", "kijken", "verzamelen"]);
    for (const o of EVENING) {
      assert.equal(sun(o.phase, o).scene, "stoet");
      assert.equal(sun(o.phase, o, { lit: true }).scene, "branden");
      assert.equal(sun(o.phase, o, { lit: true, branden: 3, gloed: true }).scene, "nagloed");
    }
    for (const o of [SMALL, ...DAYTIME]) for (const st of [{}, { vol: true, rozen: true, gemeten: true }]) {
      const p = sun(o.phase, o, st);
      assert.notEqual(p.scene, "stoet");
      assert.equal(p.stack, 3, "unlit by day");
      assert.equal(p.roses, true);
    }
    for (const o of ALL) for (const st of MARKS) assert.equal(sun(o.phase, o, st).ladder, false);
  });
  test("the fire slumps on the third ring sequence, the band plays every other one; rain and storms end at a smoulder and never slump", () => {
    const b = (n, o = {}) => sun("night", { rising: false, ...o }, { lit: true, branden: n });
    assert.deepEqual([0, 1, 2, 3].map((n) => b(n).slump), [false, false, true, true]);
    assert.deepEqual([0, 1, 2, 3].map((n) => b(n).band), [false, true, false, true]);
    for (const family of ["rain", "storm", "exceptional"]) {
      assert.equal(b(0, { family }).end, "smeul");
      assert.equal(b(0, { family }).stack, "smeul");
      assert.equal(b(5, { family }).slump, false);
    }
    for (const family of ["storm", "exceptional"]) assert.equal(b(1, { family }).band, false, "the band does not play in a storm");
    for (const family of ["clear", "partly", "cloudy", "fog", "snow"]) assert.equal(b(0, { family }).end, "vlam");
    assert.deepEqual([sun("dusk", { family: "rain" }).tries, sun("dusk", { family: "snow" }).tries, sun("dusk", { wet: 2 }).tries, sun("dusk").tries], [2, 2, 2, 1]);
    assert.deepEqual([fri("morning", { family: "storm" }).loads, fri("morning").loads], [1, 2]);
  });
  test("a plan with lit never goes back: the stack stays lit, the embers stay embers", () => {
    for (const o of ALL) for (const family of ["clear", "rain", "snow", "storm"]) {
      const lit = sun(o.phase, { ...o, family }, { lit: true }), gl = sun(o.phase, { ...o, family }, { lit: true, gloed: true });
      assert.ok(NUM(lit.stack) >= 4, `${o.phase} ${family}: ${lit.stack}`);
      assert.equal(gl.stack, "gloed");
      assert.equal(lit.roses, false);
      assert.ok(!["stoet", "verzamelen"].includes(lit.scene));
    }
  });
  test("in the cold, palms go out to the stack only once it burns; a nod before", () => {
    for (const band of ["cold", "freezing"]) {
      assert.deepEqual([fri("morning", { band }).look, sat("afternoon", { band }).look, sun("morning", { band }).look, sun("dusk", { band }).look], ["nod", "nod", "nod", "nod"], band);
      assert.deepEqual([sun("dusk", { band }, { lit: true }).look, sun("night", { band, rising: false }, { lit: true, gloed: true }).look], ["warm", "warm"], band);
    }
    assert.equal(sun("dusk", { family: "rain" }, { lit: true }).look, "palm");
  });
  test("every day plays something in every phase and weather, and every glow is at most 110 px", () => {
    const scenes = ["stil", "stapelen", "afwerken", "rozen", "meten", "kijken", "verzamelen", "stoet", "branden", "nagloed"];
    for (const [name, f] of Object.entries(DAYS)) for (const phase of PHASES) for (const rising of [null, true, false]) for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cool", "hot"]) for (const st of MARKS) {
      const p = f(phase, { rising, family, band }, st);
      assert.ok(scenes.includes(p.scene), `${name} ${phase}: ${p.scene}`);
      assert.equal(p.day, name);
      assert.ok(p.glow > 0 && p.glow <= GLOW_MAX, `${p.glow}`);
      assert.ok(NUM(p.stack) != null);
    }
    assert.equal(GLOW_MAX, 110);
    assert.deepEqual([glowOf({ ...base, phase: "dusk" }), glowOf({ ...base, phase: "night", family: "fog" }), glowOf({ ...base, phase: "night", family: "rain" }), glowOf({ ...base, phase: "night", band: "hot" })], [96, 110, 50, 80]);
  });
  test("the ring: 2 to 5 by the card's width, one more in a frost, 2 in a storm or on a phone; nearest first, both sides in turn, upwind only in wind, stepped back in the warmth", () => {
    const c = (band = "cool", family = "clear") => ({ band, family });
    assert.deepEqual([200, 300, 400, 600].map((w) => ringN(w, c())), [2, 3, 4, 5]);
    assert.equal(ringN(600, c("freezing")), 6);
    assert.equal(ringN(600, c("cool", "storm")), 2);
    assert.equal(ringN(600, c(), true), 2);
    const inRing = (w, band, family = "clear", ph = false) => { const ctx = { ...base, part: "day", phase: "dusk", band, family }, r = ringCast(w, ctx, sun("dusk", { band, family }, { lit: true }), ph); return r.folk.length; };
    assert.deepEqual([inRing(200, "cool"), inRing(600, "cool"), inRing(200, "freezing"), inRing(600, "freezing")], [2, 5, 3, 6], "one more in a frost, no more");
    assert.deepEqual([inRing(600, "freezing", "storm"), inRing(600, "freezing", "clear", true)], [2, 2]);
    assert.equal(ringCast(600, base, sun("dusk", {}, { lit: true }), false).folk.at(-1).who, "kind");
    assert.deepEqual(ringSpots(500, 0, 1000, 4, 0, 1), [546, 454, 572, 428]);
    assert.deepEqual(ringSpots(500, 0, 1000, 3, 0, 1, -1), [454, 428, 402]);
    assert.deepEqual(ringSpots(500, 0, 1000, 2, 14, -1), [440, 560]);
    assert.deepEqual(ringSpots(500, 480, 560, 5, 0, 1), [546]);
    assert.deepEqual([sun("dusk", { band: "freezing" }).back, sun("dusk", { band: "mild" }).back, sun("dusk", { band: "warm" }).back, sun("dusk", { band: "hot" }).back], [0, 8, 14, 20]);
    assert.deepEqual([sun("dusk", { band: "warm" }).scale, sun("dusk", { band: "hot" }).scale, sun("dusk").scale], [0.9, 0.8, 1]);
    assert.equal(sun("dusk", { condition: "windy", family: "partly" }).windy, true);
  });
});

describe("paasvuren-nl: the art", () => {
  const painted = (f) => f.join("").replace(/\./g, "").length;
  const count = (f, ch) => f.join("").split(ch).length - 1;
  test("every sprite uses the show's palette and has frames of one size", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, k);
        for (const r of f) assert.equal(r.length, f0[0].length, k);
        for (const ch of new Set(f.join(""))) assert.ok(ch === "." || PV_PAL[ch], `${k}: ${ch}`);
      }
    }
  });
  test("the stack: 26 × 32; heaps of 18, 24 and 29 rows and the finished 32; the finished stack's outline is mirror-symmetric", () => {
    assert.equal(BULT.length, 9);
    for (const f of BULT) { assert.equal(f.length, 32); for (const r of f) assert.equal(r.length, 26); }
    const rows = (f) => f.filter((r) => /[^.]/.test(r)).length;
    assert.ok(Math.abs(rows(BULT[0]) - 18) <= 2 && Math.abs(rows(BULT[1]) - 24) <= 2 && Math.abs(rows(BULT[2]) - 29) <= 2, [0, 1, 2].map((i) => rows(BULT[i])).join());
    assert.equal(rows(BULT[3]), 32);
    for (const r of BULT[3]) assert.equal(r.replace(/[^.]/g, "#"), [...r.replace(/[^.]/g, "#")].reverse().join(""));
    assert.ok(rows(BULT[8]) <= 14);
  });
  test("the unlit stack in branch colours; the three flame frames hold the same E and the same F counts, and at most 35 % of their pixels are flame; five embers in the smoulder", () => {
    for (const f of [0, 1, 2, 3]) assert.doesNotMatch(BULT[f].join(""), /[EF]/, `frame ${f}`);
    const [a, n] = STATES.vlam, fl = BULT.slice(a, a + n);
    assert.equal(n, 3);
    for (const f of fl) {
      assert.equal(count(f, "E"), count(fl[0], "E"));
      assert.equal(count(f, "F"), count(fl[0], "F"));
      assert.ok(count(f, "F") > 0);
      assert.ok((count(f, "E") + count(f, "F")) / painted(f) <= 0.35, `${count(f, "E") + count(f, "F")} of ${painted(f)}`);
    }
    assert.notDeepEqual(fl[0], fl[1]);
    for (const f of BULT.slice(4)) assert.ok((count(f, "E") + count(f, "F")) / painted(f) <= 0.35, "every lit frame");
    assert.equal(count(BULT[STATES.smeul], "E"), 5);
    assert.equal(count(BULT[STATES.smeul], "F"), 0);
    assert.match(BULT[STATES.gloed].join(""), /[EF]/);
    assert.doesNotMatch(VERTE[0].join(""), /[EF]/);
    assert.match(VERTE[1].join(""), /[EF]/);
  });
  test("every face pixel of every person frame is skin or an eye, before and after the fire", () => {
    for (const [grid, rows, x0, x1, n] of [[ADULT, [2, 3, 4], 4, 8, 11], [LONG, [2, 3, 4], 4, 8, 11], [KIND, [2, 3, 4], 3, 7, 10]]) {
      assert.equal(grid.length, n);
      for (const f of grid) for (const y of rows) for (let x = x0; x <= x1; x++) assert.ok(".sk".includes(f[y][x]), `${y},${x}: ${f[y]}`);
    }
    for (const who of Object.keys(PEOPLE)) for (const f of people(who)) {
      const face = [2, 3, 4].map((y) => f[y]).join("");
      assert.doesNotMatch(face, /[EFAHC]/, who);
      assert.ok(face.includes("s") && face.includes("k"), who);
    }
  });
  test("the laden walk: the carry frame and the same arms in mid-stride", () => {
    for (const grid of [ADULT, LONG]) {
      assert.deepEqual(grid[CARRY + 1].slice(0, 12), grid[CARRY].slice(0, 12));
      assert.deepEqual(grid[CARRY + 1].slice(12), grid[0].slice(12));
      assert.notDeepEqual(grid[CARRY + 1].slice(12), grid[CARRY].slice(12));
    }
  });
  test("the roses hang as round blobs along a drooping twine, red and white in turn, a leaf each; the lantern's pane is the only flame colour outside the fire", () => {
    for (let x = 0; x < SLINGER[0].length; x++) assert.ok(SLINGER.filter((r) => "rw".includes(r[x])).length <= 3, `column ${x}`);
    // the twine runs edge to edge, aslant (its right end well below its left), sagging below the straight line between them;
    // the roses step down along it, so no two lie side by side at one height
    const tw = [...SLINGER[0]].map((_, x) => SLINGER.findIndex((r) => r[x] === "l")), n = tw.length - 1;
    assert.equal(tw[0], 0); assert.ok(tw[n] >= 4, "aslant");
    assert.ok(tw.some((y, x) => y > (tw[n] * x) / n + 0.5), "it sags");
    const tops = [...SLINGER[0]].map((_, x) => SLINGER.findIndex((r) => "rw".includes(r[x]))).filter((y, x, a) => y >= 0 && (x === 0 || a[x - 1] < 0));
    for (let i = 1; i < tops.length; i++) assert.ok(tops[i] > tops[i - 1], `rose ${i} lower than the one before`);
    // no row of the string is a solid band of roses: at most three rose pixels side by side
    for (const r of SLINGER) assert.doesNotMatch(r, /[rw]{4}/);
    assert.equal(SLINGER.join("").split("p").length - 1, 4, "a leaf each");
    assert.equal(ART.slingerOp.ring, false, "no outline on the stack");
    assert.match(LANTAARN.join(""), /F/);
    for (const [k, a] of Object.entries(ART)) if (!["bult", "verte", "lantaarn"].includes(k)) for (const f of a.frames) assert.doesNotMatch(f.join(""), /[EF]/, k);
  });
});
