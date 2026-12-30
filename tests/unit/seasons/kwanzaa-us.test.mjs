// Kwanzaa: its seven dates; which scene plays in which part of the day and on
// which day; the candles by the date alone, never full before 1 January; the
// record of the date; what every scene's steps keep to.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "kwanzaa-us";
const S = T.season(ID);
const I = S.internals;
const resolve = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 4, phase: "morning", rising: true, ...o });
const evening = { phase: "dusk", rising: false };
// every state of a scene, step by step
const states = (p, mode = "wide") => { let st = I.kwFresh(p); const out = [st]; for (const [, patch] of I.stepsFor(p, mode)) { st = I.kwMerge(st, patch); out.push(st); } return out; };
const DAY = ["table", "own", "chair", "coins", "lesson", "drum", "gifts"];

describe("Kwanzaa on the calendar", () => {
  test("26 December to 1 January, 2027 to 2031, nothing around it", () => {
    for (let y = 2027; y <= 2031; y++) {
      for (let d = 26; d <= 31; d++) assert.deepEqual(resolve(y, 12, d), [ID, "day"]);
      assert.deepEqual(resolve(y + 1, 1, 1), [ID, "day"]);
      assert.equal(resolve(y, 12, 25), null);
      assert.equal(resolve(y + 1, 1, 2), null);
    }
    assert.deepEqual([S.name, S.since, S.version, [].concat(S.region).join(), S.parts.lead.days, S.parts.after.days], ["Kwanzaa", "0.3.4", 3, "African American communities", 0, 0]);
  });
});

describe("which scene plays", () => {
  test("the table of the scenario, day by day", () => {
    for (let d = 0; d < 7; d++) {
      const at = (phase, rising) => I.sceneOf(ctx({ dayIndex: d, phase, rising }))[0];
      assert.deepEqual([at("night", true), at("dawn", true), at("morning", true), at("afternoon", false), at("dusk", false), at("night", false)],
        ["quiet", "quiet", DAY[d], DAY[d], "candle", d === 5 ? "feast" : "candle"]);
    }
  });
});

describe("the candles", () => {
  const colours = (list) => list.map(I.kwColour).join("");
  test("black, then red and green in turn from the middle outwards", () => {
    assert.equal(colours(I.kwBurning(7)), "KRQRQRQ");
    assert.deepEqual(I.KW_ORDER, [3, 2, 4, 1, 5, 0, 6]);
    assert.equal(colours([0, 1, 2, 3, 4, 5, 6]), "RRRKQQQ");
  });
  test("as many as the day, the day's own lit in the first evening scene and burning from the start in a later one", () => {
    for (let d = 0; d < 7; d++) {
      const first = I.planOf(ctx({ dayIndex: d, ...evening })), later = I.planOf(ctx({ dayIndex: d, ...evening }), { lit: true });
      assert.deepEqual([first.lit, later.lit], [d, d + 1]);
      for (const p of [first, later]) assert.equal(Math.max(...states(p).map((s) => s.lit)), d + 1);
      assert.ok(states(first).some((s) => s.beat === 3));
      assert.ok(!states(later).some((s) => s.beat === 3), "beat 3 is left out");
      for (const s of [states(first), states(later)]) assert.ok(s.some((x) => x.pour === 1), "the cup");
      for (const mode of ["wide", "mid"]) assert.ok(states(first, mode).every((s) => d === 6 || s.lit < 7), "never full before 1 January");
    }
  });
  test("by day none burn; six in the feast, seen or not", () => {
    for (let d = 0; d < 7; d++) for (const phase of ["night", "dawn", "morning", "afternoon"]) {
      const p = I.planOf(ctx({ dayIndex: d, phase, rising: phase !== "afternoon" }), { lit: true });
      assert.equal(p.lit, 0);
      assert.ok(states(p).every((s) => s.lit === 0));
    }
    for (const st of [{}, { lit: true }]) assert.equal(I.planOf(ctx({ dayIndex: 5, phase: "night", rising: false }), st).lit, 6);
  });
  test("on the second, fourth and sixth day the boy lights", () => {
    for (let d = 0; d < 7; d++) assert.equal(I.planOf(ctx({ dayIndex: d, ...evening })).child, d % 2 ? "bo" : "gi");
  });
});

describe("what the date has seen", () => {
  test("corn, cup and fruit from the dusk of the 26th; the girl polishes in a second table", () => {
    assert.equal(I.planOf(ctx()).set, false);
    assert.equal(I.planOf(ctx(evening)).set, true);
    assert.equal(I.planOf(ctx({ dayIndex: 1 })).set, true);
    assert.equal(I.planOf(ctx({ phase: "night", rising: true })).set, false);
    assert.ok(I.stepsFor(I.planOf(ctx())).some(([, q]) => q.mark === "laid"));
    assert.ok(states(I.planOf(ctx(), { laid: true })).some((s) => s.apple.a === 1 && s.cloth.a === 1));
  });
  test("no mat and no holder before the morning of the 26th; table lays them, and then they are there", () => {
    const early = I.planOf(ctx({ phase: "night", rising: true }));
    for (const st of states(early)) assert.deepEqual([st.mat.a, st.holder.a], [0, 0]);
    assert.deepEqual([I.kwFresh(I.planOf(ctx({ phase: "dawn" }))).holder.a, I.kwFresh(I.planOf(ctx())).holder.a], [0, 0]);
    const laid = states(I.planOf(ctx())).at(-1);
    assert.deepEqual([laid.mat.a, laid.mat.w, laid.holder.a, laid.holder.x, laid.holder.y], [1, 65, 1, 59, 25]);
    for (const p of [I.planOf(ctx(), { laid: true }), I.planOf(ctx(evening)), I.planOf(ctx({ dayIndex: 1, phase: "night", rising: true }))]) assert.equal(I.kwFresh(p).holder.a, 1);
  });
  test("nobody is in front of the flames: the feast and the lesson keep clear of the holder", () => {
    for (const [o, st] of [[{ dayIndex: 5, phase: "night", rising: false }, {}], [{ dayIndex: 4 }, {}]]) for (const s of states(I.planOf(ctx(o), st))) for (const k of Object.keys(I.KW_CAST)) {
      if (s[k].a && s[k].z > 0) assert.ok(s[k].x + 5 <= 59 || s[k].x - 5 >= 82, `${k} ${s[k].x}`);
    }
  });
  test("parcels under the table up to the morning of the 1st, the gifts on it from dusk", () => {
    for (let d = 0; d < 7; d++) assert.equal(I.planOf(ctx({ dayIndex: d })).parcels, true);
    const s = I.kwFresh(I.planOf(ctx({ dayIndex: 6, ...evening })));
    assert.deepEqual([s.red.a, s.green.a, s.book.a, s.toy.a], [0, 0, 1, 1]);
  });
});

describe("the room", () => {
  test("the small hours of the 26th: the tea is set down and let go, then the top is wiped with a cloth", () => {
    const all = states(I.planOf(ctx({ phase: "night", rising: true })));
    const wipe = all.filter((s) => s.mo.over === "r");
    assert.ok(wipe.length > 4 && wipe.every((s) => s.tea.down === 1 && s.cloth.a === 1 && s.mo.l === null));
    assert.ok(new Set(wipe.map((s) => s.mo.r[0])).size > 1, "to and fro");
  });
  test("dishes are carried clear of the faces and set down left of the holder", () => {
    const all = states(I.planOf(ctx({ dayIndex: 5 })));
    for (const s of all) if (s.bo.a) assert.equal(s.bo.y, 37);
    const end = all.at(-1);
    for (const d of [end.dishA, end.dishB]) assert.ok(d.x + 11 <= 59 && d.y === 33, `${d.x}`);
  });
  test("in the heat nobody stands right behind the jug", () => {
    const hot = { temperature: 27, band: "hot" };
    for (const [o, st] of [[{ dayIndex: 5, phase: "night", rising: false }, {}], [{ dayIndex: 4 }, {}], [{ dayIndex: 3 }, {}], [{ dayIndex: 1, ...evening }, {}]]) {
      const all = states(I.planOf(ctx({ ...o, ...hot }), st)).slice(1);
      // (the girl who dances in front of the table passes it)
      for (const s of all) for (const k of Object.keys(I.KW_CAST)) if (s[k].a && !s[k].z && !(k === "gi" && s[k].y === 45)) assert.ok(Math.abs(s[k].x - (s.jug.x + 4)) >= 7, `${k} ${s[k].x} at the jug ${s.jug.x}`);
    }
  });
  test("on the narrow card everybody is wholly inside", () => {
    for (let d = 0; d < 7; d++) for (const [phase, rising] of [["morning", true], ["dusk", false]]) for (const s of states(I.planOf(ctx({ dayIndex: d, phase, rising })), "mid").slice(1)) {
      for (const k of ["gf", "gi"]) if (s[k].a) assert.ok(s[k].x - 6 >= 20 && s[k].x + 6 <= 119, `${k} ${s[k].x}`);
    }
  });
  test("the mother claps clear of the dancing girl", () => {
    const dance = states(I.planOf(ctx({ dayIndex: 5, phase: "night", rising: false }))).filter((s) => s.gf.pose === "stand" && s.gf.a).slice(1);
    assert.ok(dance.length > 8);
    for (const s of dance) assert.ok(s.mo.x - s.gi.x >= 15, `${s.mo.x} ${s.gi.x}`);
  });
  test("weather", () => {
    const w = (o) => I.kwWeather(ctx(o));
    assert.ok(w({ family: "storm" }).rain && w({ family: "storm" }).storm);
    assert.ok(w({ temperature: 25 }).hot && !w({ temperature: 24 }).hot);
    assert.ok(w({ condition: "windy" }).wind);
  });
  test("every scene's steps keep arms to their length and use no umbrella", () => {
    for (let d = 0; d < 7; d++) for (const [phase, rising] of [["night", true], ["morning", true], ["dusk", false], ["night", false]]) for (const mode of ["wide", "mid"]) {
      const p = I.planOf(ctx({ dayIndex: d, phase, rising }));
      for (const s of states(p, mode)) for (const [k, c] of Object.entries(I.KW_CAST)) {
        if (!s[k].a) continue;
        for (const side of ["l", "r"]) assert.ok(I.kwHandAt(k, s[k], side).every(Number.isFinite));
        assert.ok(c.arm < c.h);
      }
      const ms = I.stepsFor(p, mode).reduce((a, [t]) => a + t, 0);
      assert.ok(ms > 8000 && ms < 45000, `${p.scene} ${ms}`);
    }
  });
  test("sprites", () => {
    for (const [name, art] of Object.entries(I.KW_ART)) for (const f of art.frames) {
      assert.equal(new Set(f.map((r) => r.length)).size, 1, name);
      for (const ch of f.join("")) assert.ok(ch === "." || art.pal[ch], `${name}: ${ch}`);
    }
  });
});
