// Le carnaval de Martinique: the four days, which scene plays in which time
// of day, the weather's choices, the order of the processions, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "vaval-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Vaval on the calendar", () => {
  test("2027 to 2031: from the Sunday 49 days before Easter to Ash Wednesday", () => {
    for (const [y, m, d] of [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]]) {
      const first = T.DAY.num(y, m, d);
      for (let i = 0; i < 4; i++) {
        const b = T.resolveDate(first + i, [S]);
        assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", i], `${y}`);
      }
      assert.equal(T.resolveDate(first - 1, [S]), null);
      assert.equal(T.resolveDate(first + 4, [S]), null);
    }
    assert.equal(beat(2027, 3, 1), null);
  });
  test("Martinique, the France calendar, no lead-up and no afterglow", () => {
    assert.deepEqual(S.region, ["Martinique"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const row = (day) => CELLS.map(([phase, rising]) => I.plan(ctx({ dayIndex: day, phase, rising })).scene);
  test("the table of the four days", () => {
    assert.deepEqual(row(0), ["drum", "drum", "vide", "king", "king", "vide"]);
    assert.deepEqual(row(1), ["wake", "wake", "slippers", "wedding", "wedding", "vide"]);
    assert.deepEqual(row(2), ["drum", "drum", "vide", "vide", "vide", "vide"]);
    assert.deepEqual(row(3), ["sweep", "sweep", "vide", "goodbye", "goodbye", "sweep"]);
  });
  test("bright, red on the Tuesday, black and white on the Wednesday; scraps red before the day, black and white at night", () => {
    assert.deepEqual([0, 1, 2, 3].map((d) => I.plan(ctx({ dayIndex: d })).colour), ["b", "b", "r", "w"]);
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ dayIndex: 3, phase, rising })).scraps).filter((_, i) => [0, 1, 5].includes(i)), ["red", "red", "bw"]);
  });
  test("weather: capes in rain, a quick step without the stop in a storm, wind, snow, cold, fog, heat", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({}).rain, p({}).stops, p({}).pace], [false, true, 1]);
    assert.equal(p({ family: "rain", condition: "rainy" }).rain, true);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.rain, storm.stops, storm.pace > 1], [true, false, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ band: "freezing", temperature: -2 }).cold, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
  });
  test("the processions: drummers first, a gap, then the others, a body apart; fewer on a narrow card", () => {
    for (const kind of ["vide", "king", "goodbye"]) for (const small of [false, true]) {
      const list = I.order(kind, small), offs = list.map((x) => x[1]);
      assert.ok(list[0][0].startsWith("drummer"));
      assert.ok(offs.every((o, i) => !i || o - offs[i - 1] >= 31), `${kind} ${small}: ${offs}`);
    }
    const names = (k, s) => I.order(k, s).map((x) => x[0]);
    assert.equal(names("king", false).filter((n) => n.startsWith("dancer")).length, 5);
    assert.equal(names("king", false).filter((n) => n.startsWith("drummer")).length, 2);
    assert.equal(names("goodbye", false).filter((n) => n.startsWith("drummer")).length, 1);
    assert.deepEqual(names("king", true), ["drummer0", "king", "dancer0", "dancer1"]);
  });
  test("a crossing never takes over 45 s, however long the card", () => {
    for (const w of [260, 800, 3000]) assert.ok(w / I.paceOf(w, 22) <= 45.01, `${w}`);
  });
});

describe("the sprites", () => {
  test("three women and two men among the dancers, brown skin in several tones", () => {
    assert.equal(I.DANCERS.filter((d) => d.skirt).length, 3);
    assert.ok(new Set(I.DANCERS.map((d) => d.skin)).size >= 3);
  });
  test("the red day has red clothes only", () => {
    for (let i = 0; i < 5; i++) assert.ok(I.DANCERS[i].r.every((c) => "RDM".includes(c)), `${i}`);
  });
  test("the king is about two and a half times a person with his poles", () => {
    const art = I.ART.king, person = I.ART.dancer0b.frames[4];
    const tall = person.length - person.findIndex((r) => /[^.]/.test(r));
    const up = art.frames[1].length - art.frames[1].findIndex((r) => /[^.]/.test(r)) + 8;
    assert.ok(up / tall > 2.2 && up / tall < 2.8, `${up / tall}`);
  });
  test("every overlay has its body's size", () => {
    const size = (f) => `${f[0].length}x${f.length}`;
    for (const k of ["kingSnow", "kingSheet"]) for (const f of I.ART[k].frames) assert.equal(size(f), `${I.ART.king.frames[0][0].length + 2}x${I.ART.king.frames[0].length + 2}`);
    for (const k of ["scarf", "capSnow"]) assert.equal(size(I.ART[k].frames[0]), `${I.ART.dancer0b.frames[0][0].length + 2}x${I.ART.dancer0b.frames[0].length + 2}`);
  });
  test("a bearer's two hands lie on the pole, one above the other", () => {
    for (const k of ["bearer0b", "bearer1w", "bearer0bL"]) for (const y of [12, 15]) assert.match(I.ART[k].frames[4][y].slice(11, 15), /^[123]{4}$/, `${k} ${y}`);
  });
  test("the side step takes head and shoulders to both sides; a yawn opens the mouth wide", () => {
    const top = (f) => I.ART.dancer1w.frames[f].find((r) => /h/.test(r)).indexOf("h");
    assert.deepEqual([top(20) - top(21), top(22) - top(21)], [-2, 2]);
    const dark = (rows) => rows.slice(5, 14).join("").split("k").length - 1;
    for (const who of ["grandpa", "motherHome", "father"]) assert.ok(dark(I.ART[who].frames[16]) >= dark(I.ART[who].frames[4]) + 4, who);
  });
  test("the groom turns to the bride to lift her, his hands on her far side", () => {
    for (const f of [5, 6]) {
      const art = I.ART.couple.frames[f];
      for (const y of [24, 28]) assert.match(art[y].slice(6, 9), /3/, `hand, frame ${f}, row ${y}`);
      // his eye is on the left of his head, towards her
      const row = art.find((r, y) => y > 19 && y < 25 && /3k|k3/.test(r.slice(14)));
      assert.ok(row && row.indexOf("k", 14) < 20, `eye, frame ${f}`);
    }
  });
  test("a breath is a puff with an edge of its own, about 12 by 10 px", () => {
    const f = I.ART.breath.frames[0];
    assert.deepEqual([f[0].length, f.length, I.ART.breath.ring], [6, 5, false]);
  });
});
