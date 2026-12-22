// La Mi-Carême (France, Guadeloupe): one Thursday, 24 days before Western
// Easter, afternoon and dusk only; which story each time of day plays, who
// walks in which order, and what the sprites wear and hold.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "mi-careme-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
const HAIR = "HMG", SKIN = "12345";
const PERSONS = Object.keys(I.PEOPLE);
const role = (r) => PERSONS.filter((k) => I.PEOPLE[k].role === r);

describe("La Mi-Carême on the calendar", () => {
  const DATES = { 2027: [3, 4], 2028: [3, 23], 2029: [3, 8], 2030: [3, 28], 2031: [3, 20] };
  test("2027 to 2031: the Thursday the research gives, and nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], y);
      assert.equal(T.DAY.weekday(n), 4, `${y}: a Thursday`);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: no eve`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: no day after`);
    }
  });
  test("the facts: France, Guadeloupe, since 0.3.4, one day, in the afternoon and at dusk only", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -24, 1]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Guadeloupe"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "La Mi-Carême");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk"]);
    const pick = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([pick.id, pick.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the walk in the afternoon; the group passing on at dusk, and in a preview after dark", () => {
    assert.equal(I.plan(ctx()).scene, "walk");
    assert.equal(I.plan(ctx({ phase: "dusk" })).scene, "passing");
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).scene, "passing");
    for (const phase of ["dawn", "morning"]) assert.equal(I.plan(ctx({ phase, rising: true })).scene, "walk", `a forced preview in the ${phase} still plays`);
  });
  test("drummers in front, then the shaker and the conch, the walkers behind; narrow screens keep all four parts", () => {
    for (const phone of [false, true]) {
      const g = I.plan(ctx(), phone).group.map((k) => I.PEOPLE[k].role);
      const first = (r) => g.indexOf(r), lastOf = (r) => g.lastIndexOf(r);
      assert.equal(g[0], "drum");
      for (const r of ["drum", "shaker", "conch", "walker"]) assert.ok(g.includes(r), r);
      assert.ok(lastOf("drum") < first("shaker") && lastOf("drum") < first("conch"), "the drums lead");
      assert.ok(Math.max(first("shaker"), first("conch")) < first("walker"), "the walkers are behind");
    }
    assert.ok(I.plan(ctx(), true).group.length < I.plan(ctx()).group.length);
  });
  test("at dusk one drum stays behind, and the lamp is lit; by day neither", () => {
    const day = I.plan(ctx()), dusk = I.plan(ctx({ phase: "dusk" }));
    assert.equal(day.last, null);
    assert.equal(day.lamp, false);
    assert.equal(dusk.lamp, true);
    assert.equal(I.PEOPLE[dusk.last].role, "drum");
    assert.ok(!dusk.group.includes(dusk.last));
    assert.equal(dusk.group.length, day.group.length - 1);
  });
  test("a storm hurries the walk and the beat with it", () => {
    const calm = I.plan(ctx()), storm = I.plan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.ok(storm.speed > calm.speed);
    assert.ok(storm.cycle < calm.cycle);
  });
});

describe("the sprites", () => {
  test("every person has nine frames of one size; every frame uses the palette", () => {
    for (const k of PERSONS) {
      const f = I.ART[k].frames;
      assert.equal(f.length, 9, k);
      for (const fr of f) { assert.equal(fr.length, 22, k); for (const r of fr) assert.equal(r.length, 16, k); }
    }
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || ch in d.pal, `${k}: ${ch}`);
  });
  test("bare heads: above the eyes there is only hair and skin (and what a hand holds up)", () => {
    for (const k of PERSONS) {
      const f = I.ART[k].frames[I.STAND], eyes = f.findIndex((r) => r.slice(5, 12).includes("k"));
      assert.ok(eyes > 0, k);
      for (let y = 0; y < eyes; y++) for (const ch of f[y].slice(4, 12)) {
        // the conch at the mouth reaches up beside the face
        if (I.PEOPLE[k].role === "conch" && "RQP".includes(ch)) continue;
        assert.ok(ch === "." || HAIR.includes(ch) || SKIN.includes(ch), `${k}: ${ch} on the head`);
      }
    }
  });
  test("the group wears plain red and black; people by the way also other colours", () => {
    for (const k of PERSONS.filter((k) => I.PEOPLE[k].role !== "look")) {
      const p = I.PEOPLE[k];
      for (const c of [p.top, p.bottom]) assert.ok(c === "r" || c === "K", `${k}: ${c}`);
    }
    assert.ok(role("look").some((k) => !["r", "K"].includes(I.PEOPLE[k].top)));
  });
  test("varied people: at least four skin tones and four ways of wearing the hair in the group", () => {
    const group = I.GROUP.map((k) => I.PEOPLE[k]);
    assert.ok(new Set(group.map((p) => p.skin)).size >= 4);
    assert.ok(new Set(group.map((p) => p.hair)).size >= 4);
  });
  test("the drum is held before the body and the hands take turns on its skin as they walk", () => {
    for (const k of role("drum")) {
      const p = I.PEOPLE[k], dy = p.short ? 2 : 0;
      const onSkin = (frame, y) => { const row = I.ART[k].frames[frame][y]; return [row.slice(4, 8).includes(p.skin), row.slice(8, 12).includes(p.skin)]; };
      const hands = [0, 1, 2, 3].map((f) => onSkin(f, 2 + dy - (f % 2) + 9));
      assert.deepEqual(hands, [[false, true], [true, false], [false, true], [true, false]], k);
      for (const f of [0, 1, 2, 3]) assert.ok(I.ART[k].frames[f].join("").includes("CCCC"), `${k}: the skin of the drum in frame ${f}`);
    }
  });
  test("the walk bounces in step: the two passing frames stand a pixel higher", () => {
    for (const k of I.GROUP) {
      const top = (f) => I.ART[k].frames[f].findIndex((r) => r.slice(5, 11).replace(/\./g, "") !== "");
      assert.equal(top(1), top(0) - 1, k);
      assert.equal(top(3), top(2) - 1, k);
    }
  });
  test("no sprite for a mask, a devil, a king, a whip, a fire, a drink or a flag", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /mask|devil|king|vaval|whip|fire|torch|cup|glass|bottle|flag|hat/i, k);
  });
});
