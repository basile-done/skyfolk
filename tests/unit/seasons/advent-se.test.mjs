// Advent in Sweden: the four Sundays before Christmas; which sequence plays in
// which part of the day; the candles' staircase; what each sequence shows at
// its moments; the calendar's doors; the weather; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "advent-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.which]; };
const ctx = (o = {}) => ({ part: "day", which: 3, date: new Date(2027, 11, 5, 12), family: "clear", condition: "sunny", band: "cold", temperature: 1, phase: "dusk", rising: false, ...o });
const plan = (o, st, mode = "wide", k = 0) => I.planOf(ctx(o), st, mode, k);
const frames = (p, step = 125) => Array.from({ length: Math.floor(p.dur / step) + 1 }, (_, i) => I.asFrame(p, i * step));
const has = (F, kind) => F.things.some((t) => t.kind === kind);
const lit = (F) => F.lit.filter(Boolean).length;

describe("Advent in Sweden on the calendar", () => {
  test("the four Sundays of 2027 to 2031, counting down, and nothing on the Saturdays", () => {
    for (const [y, m, d] of [[2027, 11, 28], [2028, 12, 3], [2029, 12, 2], [2030, 12, 1], [2031, 11, 30]]) {
      for (let k = 0; k < 4; k++) {
        const date = new Date(y, m - 1, d + 7 * k, 12);
        assert.deepEqual(beat(y, date.getMonth() + 1, date.getDate()), [ID, "day", 4 - k]);
        const sat = new Date(y, m - 1, d + 7 * k - 1, 12);
        assert.equal(beat(sat.getFullYear(), sat.getMonth() + 1, sat.getDate()), null);
      }
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.name, S.since, S.cultures], ["Advent (Sweden)", "0.3.7", ["sweden"]]);
    assert.deepEqual(S.aka, ["Första advent", "Andra advent", "Tredje advent", "Fjärde advent"]);
  });
});

describe("which sequence plays", () => {
  const of = (phase, rising = false) => I.sceneOf(ctx({ phase, rising }));
  test("the parts of the day", () => {
    assert.deepEqual(of("night", true), ["dark"]);
    assert.deepEqual(of("dawn", true), ["calendar"]);
    assert.deepEqual(of("morning", true), ["calendar"]);
    assert.deepEqual(of("afternoon"), ["fika"]);
    assert.deepEqual(of("dusk"), ["light", "evening"]);
    assert.deepEqual(of("night"), ["evening", "snuff"]);
  });
  test("dusk: light once, then evening; night: every third sequence puts them out; no calendar on a narrower card", () => {
    assert.deepEqual([0, 1, 2, 3].map((k) => plan({}, {}, "wide", k).scene), ["light", "evening", "evening", "evening"]);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => plan({ phase: "night" }, {}, "wide", k).scene), ["evening", "evening", "snuff", "evening", "evening", "snuff"]);
    assert.equal(plan({ phase: "morning", rising: true }, {}, "mid").scene, "fika");
    assert.equal(plan({ which: 1 }, {}, "mid").guest, false);
    assert.equal(plan({ which: 1 }).guest, true);
    assert.equal(plan({ which: 3 }).guest, false);
  });
  test("the candles burn at the start of an evening unless the last sequence put them out", () => {
    const P = plan({ phase: "night" }, { lit: true });
    assert.equal(lit(I.asFrame(P, 0)), 2);
    const out = plan({ phase: "night" }, { lit: true, out: true });
    assert.equal(lit(I.asFrame(out, 0)), 0);
    assert.ok(frames(out).some((F) => has(F, "match")));
    assert.equal(lit(I.asFrame(out, 5000)), 2);
  });
});

describe("the candles", () => {
  test("in art px they stand like steps, the first the shortest", () => {
    assert.deepEqual(I.AS_HEIGHTS, [[8, 8, 8, 8], [6, 8, 8, 8], [4, 6, 8, 8], [2, 4, 6, 8]]);
    assert.deepEqual([4, 3, 2, 1].map((which) => plan({ which }).n), [1, 2, 3, 4]);
  });
  test("light: none at first, then one by one up to the Sunday's number, never more", () => {
    for (const which of [4, 3, 2, 1]) {
      const p = plan({ which });
      const fs = frames(p);
      assert.equal(lit(fs[0]), 0);
      assert.equal(lit(fs.at(-1)), p.n);
      assert.ok(fs.every((F, i) => !i || lit(F) >= lit(fs[i - 1])));
      assert.ok(fs.some((F) => has(F, "match")) && !has(fs.at(-1), "match"), "the match is put away");
    }
  });
  test("light, second Sunday: her finger goes on to the third candle while the father shakes his head", () => {
    const at = frames(plan({})).find((F) => F.shake && F.finger === 3);
    assert.ok(at && lit(at) === 2);
  });
  test("snuff: each flame put out with a snuffer, a wisp, a kiss to the last", () => {
    const p = plan({ phase: "night" }, { lit: true }, "wide", 2);
    const fs = frames(p);
    assert.equal(lit(fs[0]), 2);
    assert.equal(lit(fs.at(-1)), 0);
    for (const k of ["snuffer", "kiss"]) assert.ok(fs.some((F) => has(F, k)), k);
    assert.ok(fs.some((F) => F.wisps.length));
  });
});

describe("the other sequences", () => {
  test("evening: a heart taken, broken in two, one half for the cat; the guest's bow", () => {
    const fs = frames(plan({ which: 2, phase: "night" }));
    assert.ok(fs.some((F) => has(F, "heart")));
    assert.ok(fs.some((F) => F.things.filter((t) => t.kind === "half").length === 2));
    assert.ok(fs.some((F) => F.cat.look === -1 && F.cat.down > 1), "the cat only sniffs");
    assert.ok(fs.some((F) => F.who.guest && F.who.guest.hy > 2), "a bow");
    assert.equal(fs.at(-1).things.filter((t) => t.kind === "half").length, 0, "nothing left lying");
  });
  test("fika: no flame, a tower of five, the lowest taken out and the rest stand", () => {
    const fs = frames(plan({ phase: "afternoon" }));
    assert.ok(fs.every((F) => !lit(F)));
    assert.ok(fs.some((F) => F.tower === 5));
    assert.ok(fs.some((F) => F.tower === 4 && F.things.some((t) => t.taken)));
    assert.equal(fs.at(-1).tower, 0);
    assert.ok(fs.some((F) => has(F, "steam")));
  });
  test("calendar: today's door from shut to open, the finger on to the next; all shut in November; open already later", () => {
    const morning = (o, st) => frames(plan({ which: 2, date: new Date(2027, 11, 12, 12), phase: "morning", rising: true, ...o }, st));
    const fs = morning();
    assert.equal(fs[0].open, 11);
    assert.equal(fs.at(-1).open, 12);
    assert.ok(fs.some((F) => F.finger === 13));
    const later = morning({}, { door: true });
    assert.ok(later.every((F) => F.open === 12));
    const nov = morning({ which: 4, date: new Date(2027, 10, 28, 12) });
    assert.ok(nov.every((F) => F.open === 0));
    assert.ok(nov.some((F) => F.finger === 24));
    assert.ok(nov.some((F) => F.who.kid.mouth === "sigh" && F.who.kid.fy < 42), "a sigh on the stool");
    assert.equal(plan({ phase: "afternoon", date: new Date(2027, 11, 12, 12) }).open, 12);
  });
  test("dark: nobody, no flame, the cat walks past the candles and lies down", () => {
    const fs = frames(plan({ phase: "night", rising: true }));
    assert.ok(fs.every((F) => !lit(F) && !Object.keys(F.who).length));
    assert.deepEqual([...new Set(fs.map((F) => F.cat.pose))], ["sit", "walk", "lie"]);
    assert.ok(fs.at(-1).cat.x < I.AS_PLACES.wide.candles[3]);
  });
});

describe("the weather", () => {
  test("in the window; the star lit from dusk to dawn and in fog", () => {
    const w = (o) => I.asLooks(ctx(o));
    for (const phase of ["dusk", "night", "dawn"]) assert.equal(w({ phase }).glow, true);
    for (const phase of ["morning", "afternoon"]) assert.equal(w({ phase }).glow, false);
    assert.equal(w({ phase: "afternoon", family: "fog", condition: "fog" }).glow, true);
    assert.equal(w({ temperature: 25 }).hot, true);
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({ family: "rain", condition: "rainy" }).rain, true);
    assert.equal(w({ condition: "windy" }).wind, true);
  });
  test("the cat lies on the sill in the heat where it has nothing to do", () => {
    for (const [phase, k] of [["afternoon", 0], ["night", 2]]) {
      const p = plan({ phase, temperature: 27 }, {}, "wide", k);
      assert.equal(I.asFrame(p, 8000).cat.pose, "stretch", p.scene);
    }
  });
});

describe("how they move", () => {
  const stepped = (p, who, from, to) => {
    const xs = frames(p).map((F) => F.who[who]);
    assert.ok(xs.every((A) => A.a === 1), "nobody fades out and in");
    assert.ok(xs.every((A, i) => !i || Math.abs(A.x - xs[i - 1].x) <= 8), "no jump");
    assert.ok(xs.some((A) => A.step && A.x > from && A.x < to), "seen walking");
  };
  test("the child walks to the calendar and back; on a narrower card the father walks round", () => {
    stepped(plan({ phase: "morning", rising: true }), "kid", 40, 70);
    stepped(plan({ phase: "afternoon" }, {}, "mid"), "father", 20, 80);
    stepped(plan({ phase: "night" }, { lit: true }, "mid"), "father", 20, 80);
    const again = plan({ phase: "night" }, { out: true }, "mid");
    stepped(again, "father", 40, 80);
    assert.equal(frames(again).at(-1).who.father.x, I.AS_PLACES.mid.father);
  });
  test("the cat goes on its own feet, and a repeated dark takes up where the last one left it", () => {
    for (const o of [{}, { temperature: 27 }]) {
      const fs = frames(plan({ phase: "afternoon", ...o }));
      assert.ok(fs.every((F) => F.cat.a === 1));
      assert.ok(fs.some((F) => F.cat.pose === "walk"));
    }
    const first = frames(plan({ phase: "night", rising: true })), next = frames(plan({ phase: "night", rising: true }, { lay: true }));
    assert.deepEqual([next[0].cat.pose, next[0].cat.x], ["lie", first.at(-1).cat.x]);
    assert.equal(next.at(-1).cat.pose, "lie");
    assert.ok(next.some((F) => F.cat.x === I.AS_PLACES.wide.cat));
  });
  test("fika: the cat jumps down and up at the free end of the table, clear of the child and the grown-ups' places", () => {
    for (const mode of ["wide", "mid"]) {
      const fs = frames(plan({ phase: "afternoon" }, {}, mode));
      assert.ok(fs.some((F) => F.cat.y > 40), "on the floor");
      for (const F of fs) {
        assert.ok(F.cat.x - 6 > F.who.kid.x + 4, `${mode}: the cat at ${F.cat.x} beside the child at ${F.who.kid.x}`);
        if (F.who.gran) assert.ok(F.cat.x + 6 < F.who.gran.x - 4);
      }
    }
  });
  test("the guest eats his biscuit and the plate is held", () => {
    const fs = frames(plan({ which: 2, phase: "night" }));
    assert.ok(fs.some((F) => F.who.guest.mouth === "eat"));
    assert.ok(fs.some((F) => has(F, "grip") && has(F, "plate")));
  });
});
