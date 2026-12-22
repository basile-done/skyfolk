// Fèt Kaf (La Réunion): 20 December, one day; the scene per time of day
// (one quiet walker, the parade, the stalls, the kabar); the ring's layout
// (a far and a near side, drum, rattle, singer and dancers inside, fewer
// people when narrow); what is left out; every frame a story step asks for.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fet-kaf-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "night", rising: false, date: new Date(2027, 11, 20), ...extra });
const role = (L, r) => L.list.filter((it) => it.role === r);

describe("Fèt Kaf on the calendar", () => {
  test("2027 to 2031: 20 December, one day, nothing before or after", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 12, 20), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 12, 19), null, `${y}: no eve`);
      assert.equal(beat(y, 12, 21), null, `${y}: nothing after`);
    }
  });
  test("the facts: France, La Réunion, 0.3.4, no lead-up or afterglow, the research's names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 20]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["La Réunion"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["20 désanm", "Fête réunionnaise de la liberté"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-07-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("a scene for every time of day: quiet, quiet, parade, stalls, kabar, kabar", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["quiet", "quiet", "parade", "stalls", "kabar", "kabar"]);
  });
  test("the weather never changes the scene; umbrellas in rain and storms; no stop in wild weather", () => {
    for (const family of FAMILIES) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ family, phase, rising }));
      assert.equal(p.scene, I.sceneOf(ctx({ phase, rising })), family);
      assert.equal(p.umbrella, family === "rain" || family === "storm", family);
      assert.equal(p.stop, family !== "storm" && family !== "exceptional", family);
    }
  });
  test("the parade: the drummers lead, then the flat rattles, then people; fewer on a phone", () => {
    for (const narrow of [false, true]) {
      const kinds = I.paradeCast(narrow).map((c) => c[0]);
      assert.equal(kinds[0], "drummer");
      assert.ok(kinds.includes("rattle"));
      assert.deepEqual(kinds, [...kinds].sort((a, b) => ["drummer", "rattle", "walker"].indexOf(a) - ["drummer", "rattle", "walker"].indexOf(b)));
    }
    assert.ok(I.paradeCast(true).length < I.paradeCast(false).length);
  });
});

describe("the ring", () => {
  for (const narrow of [false, true]) {
    test(`${narrow ? "narrow" : "wide"}: one drum with its player, one flat rattle, one singer, dancers, a far and a near side`, () => {
      const L = I.kabarLayout(narrow);
      for (const r of ["drum", "drummer", "rattle", "singer"]) assert.equal(role(L, r).length, 1, r);
      assert.ok(role(L, "dancer").length >= 1);
      const [singer] = role(L, "singer"), front = role(L, "front"), ring = role(L, "ring");
      assert.ok(front.length >= 2 && ring.length >= 4);
      // the singer is at the far side, the backs we see at the near side, the dancers and the drum between
      for (const it of [...role(L, "dancer"), ...role(L, "drum")]) {
        assert.ok(it.d < singer.d && front.every((f) => it.d > f.d), it.role);
        assert.ok(it.x > Math.min(...front.map((f) => f.x)) && it.x < Math.max(...front.map((f) => f.x)), `${it.role} inside the ring`);
      }
      // the sides step down from the far side to the near one
      const xs = [...ring, singer, ...front].map((it) => it.x);
      assert.ok(Math.min(...xs) < 25 && Math.max(...xs) > L.w - 25);
    });
    test(`${narrow ? "narrow" : "wide"}: drawn from far to near, inside its box, no two of the ring on one spot`, () => {
      const L = I.kabarLayout(narrow);
      for (let i = 1; i < L.list.length; i++) assert.ok(L.list[i - 1].d >= L.list[i].d);
      for (const it of L.list) {
        const f = I.ART[it.sp].frames[0], w = (f[0].length + 2) * 2, h = (f.length + 2) * 2;
        assert.ok(it.x - w / 2 >= -2 && it.x + w / 2 <= L.w + 2, `${it.sp} across`);
        assert.ok(it.d + h <= L.h, `${it.sp} up`);
      }
      const people = L.list.filter((it) => it.role !== "drum");
      for (const a of people) for (const b of people) if (a !== b) assert.ok(Math.abs(a.x - b.x) >= 20 || Math.abs(a.d - b.d) >= 10, `${a.sp} and ${b.sp}`);
    });
  }
  test("a narrow card has fewer people and fits half a phone", () => {
    assert.ok(I.kabarLayout(true).list.length < I.kabarLayout(false).list.length);
    assert.ok(I.kabarLayout(true).w <= 169 && I.stallLayout(true).w <= 169);
    assert.equal(I.isNarrow(390, 370), true);
    assert.equal(I.isNarrow(1280, 188), true);
    assert.equal(I.isNarrow(1280, 383), false);
  });
});

describe("the sprites", () => {
  test("every sheet has the frames the story sets", () => {
    const n = (name) => I.ART[name].frames.length;
    for (const narrow of [false, true]) for (const it of I.kabarLayout(narrow).list) {
      assert.equal(n(it.sp), { ring: 5, singer: 5, front: 5, dancer: 4, drum: 3, drummer: 3, rattle: 3 }[it.role], it.sp);
      for (const extra of ["Snow", "Shades"]) if (I.ART[it.sp + extra]) assert.equal(n(it.sp + extra), n(it.sp), it.sp + extra);
    }
    for (const narrow of [false, true]) {
      for (const [, name] of I.paradeCast(narrow)) assert.equal(n(name), 9, name);
      for (const t of I.stallLayout(narrow).tasters) assert.equal(n(t.sp), 3, t.sp);
    }
    assert.equal(n("walkA"), 9);
    assert.equal(n("awning"), 2);
  });
  test("every frame of a sheet has one size and only colours the palette knows", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const pal = d.pal || I.KF_PAL, size = `${d.frames[0][0].length}×${d.frames[0].length}`;
      for (const f of d.frames) {
        for (const r of f) assert.equal(`${r.length}×${f.length}`, size, name);
        for (const c of new Set(f.join(""))) assert.ok(c === "." || c === "o" || pal[c], `${name}: ${c}`);
      }
    }
  });
  test("several skin tones in the ring, children and older people among them, every person different", () => {
    assert.ok(new Set(I.PEOPLE.slice(0, 11).map((p) => p.skin)).size === I.SKINS.length);
    assert.ok(I.PEOPLE.some((p) => p.child) && I.PEOPLE.some((p) => p.grey));
    assert.equal(new Set(I.PEOPLE.map((p) => `${p.hair} ${p.lower} ${p.top} ${p.bottom} ${p.skin}`)).size, I.PEOPLE.length);
  });
  test("the drum lies on its side: wider than tall, its skin end at the left, on a stand", () => {
    for (const f of I.DRUM) {
      assert.ok(f[0].length > f.length);
      assert.ok(f.some((r) => r.indexOf("f") >= 0 && r.indexOf("f") < 4));
      assert.equal([...f[f.length - 2]].filter((c) => c === "a").length, 4, "the stand's feet");
    }
  });
});
