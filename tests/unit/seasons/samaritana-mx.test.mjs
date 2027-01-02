// La Samaritana: the fourth Friday of Lent in Oaxaca: dates, which scene plays
// when, the weather's choices, the queue's turns and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "samaritana-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "afternoon", rising: false, ...extra });

describe("La Samaritana on the calendar", () => {
  test("2027 to 2031: one Friday, 23 days before Easter", () => {
    for (const [y, m, d] of [[2027, 3, 5], [2028, 3, 24], [2029, 3, 9], [2030, 3, 29], [2031, 3, 21]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("Oaxaca, no lead-up, no afterglow", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Oaxaca"]);
    assert.deepEqual(S.aka, ["Día de la Samaritana", "Viernes de Samaritana"]);
  });
});

describe("the story", () => {
  test("the scenes by the part of the day", () => {
    const at = (phase, n = 0, rising = false) => I.sceneAt(ctx({ phase, rising }), n);
    assert.equal(at("night", 0, true), "street-night");
    assert.equal(at("night", 3), "street-night");
    assert.equal(at("dawn"), "arch");
    assert.deepEqual([0, 1, 2].map((n) => at("morning", n)), ["making", "first-glass", "first-glass"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => at("afternoon", n)), ["giving", "queue", "giving", "queue"]);
    assert.equal(at("dusk"), "last-drops");
  });
  test("the traveller first, then the others, and every fourth again; the pots never below half", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map(I.firstOf), ["traveller", "postman", "builder", "sweeper", "traveller"]);
    assert.deepEqual([0, 2, 9].map(I.levelAfter), [0, 2, 4]);
  });
  test("the weather", () => {
    assert.equal(I.planOf(ctx()).queue, 4);
    assert.equal(I.planOf(ctx({ temperature: 29 })).queue, 6);
    assert.equal(I.planOf(ctx({ temperature: 3 })).queue, 2);
    assert.equal(I.planOf(ctx({ temperature: 3 })).variant, "cold");
    assert.equal(I.planOf(ctx({ family: "rain", condition: "rainy" })).variant, "hood");
    assert.equal(I.planOf(ctx({ family: "storm", condition: "lightning" })).storm, true);
  });
  test("the stage by the card's width, and a queue spaced a body apart", () => {
    assert.deepEqual([100, 150, 230, 300].map(I.stageFor), [null, "small", "mid", "wide"]);
    for (const w of [262, 300, 600]) assert.ok(I.spacing(w) >= 8 && I.spacing(w) <= 12);
    // four and the toddler fit on a card of 300 px
    assert.ok(3 * I.spacing(300) + 9 <= I.roomFor(300));
  });
});

describe("the pictures", () => {
  test("five pots, five drinks, six tumblers on the spare shelf", () => {
    assert.equal(new Set(Object.keys(I.STAGES.wide.pots)).size, 5);
    const n = (f) => f.join("").split("G").length - 1;
    assert.equal(n(I.ART.shelf.frames[0]), 6 * (n(I.ART.shelf.frames[0]) - n(I.ART.shelf.frames[1])));
  });
  test("every guest has a glass or cup from home and no stemmed glass is among them", () => {
    for (const g of Object.values(I.GUESTS)) assert.ok(["tumbler", "mug", "jar", "cup"].includes(g.vessel));
  });
  test("the model well is empty: wood and stone, no pot and no water in it", () => {
    for (const f of I.ART.well.frames) assert.doesNotMatch(f.slice(5).join(""), /[XIR]/);
  });
  test("the table carries every pot, the jug and the spare glasses, and the children stand behind it", () => {
    for (const s of Object.values(I.STAGES)) {
      const on = (x, w) => assert.ok(x + 1 >= s.table[0] && x + w - 1 <= s.table[1], `${x} + ${w}`);
      for (const x of Object.values(s.pots)) on(x, 11);
      on(s.jug, 7);
      if (s.shelf != null) on(s.shelf, 13);
      for (const k of ["g", "b"]) if (s.home[k] != null) on(s.home[k] - 4, 8);
    }
  });
  test("every guest can be given red, and the glass can be emptied; in the cold all wear a coat, the toddler and the sweeper at work too", () => {
    for (const n of Object.keys(I.GUESTS)) for (const v of ["", "hood", "cold"]) for (const f of ["red", "empty"]) assert.ok(I.ART[`${n}_${f}_${v}`]);
    for (const n of ["toddler_empty", "broomer"]) assert.notDeepEqual(I.ART[`${n}_cold`].frames, I.ART[`${n}_`].frames);
  });
  test("the bucket is upright while it is carried and pours only at the pot, into the pot's mouth", () => {
    const at = (k, n) => I.ART[`s${k}_`].frames[I.SNAMES.indexOf(n)];
    for (const n of ["carry", "carry0", "carry1", "setdown"]) assert.doesNotMatch(at("t", n).join(""), /[RWVF]/);
    // the stream ends at the height of the mouth, 12 px over the pavement
    for (const k of ["t", "g"]) { const f = at(k, "bucket-green"); assert.equal(f.length - 1 - f.findLastIndex((r) => r.includes("V")), 12); }
  });
  test("bent down to the dog or the bucket, the feet stay where they are", () => {
    for (const f of [I.GF.stroke, I.GF.dip]) { const a = I.ART.traveller_empty_.frames; assert.equal(a[f].at(-1), a[I.GF.stand].at(-1)); }
  });
  test("the pupils are children: a head shorter than the teacher, their eyes no higher than her shoulder, in every coat", () => {
    const up = (a, row) => a.frames[0].length - 1 - row; // px over the pavement
    for (const v of ["", "hood", "cold"]) {
      const t = I.ART[`st_${v}`], idle = I.SNAMES.indexOf("idle"), topOf = (a) => up(a, a.frames[idle].findIndex((r) => /[^.]/.test(r)));
      for (const k of ["g", "b"]) {
        const a = I.ART[`s${k}_${v}`], eyes = a.frames[idle].findIndex((r) => r.includes("K"));
        assert.ok(topOf(t) - topOf(a) >= 4, `${k} ${v}`);
        assert.ok(up(a, eyes) <= I.KIND.adult.h - I.KIND.adult.T, `${k} ${v}`);
      }
    }
  });
  test("a child's ladle goes down into the pot's mouth, and its face keeps two eyes and a mouth at every pot", () => {
    const mouth = 6 + I.ART.pot_red.frames[0].length - 1 - 5; // the drink's lower row, over a table 6 px high
    for (const k of ["g", "b"]) for (const c of ["pink", "green", "white", "brown", "red"]) for (const p of ["dip", "pour"]) {
      const f = I.ART[`s${k}_`].frames[I.SNAMES.indexOf(`${p}-${c}`)], eyes = f.find((r) => r.includes("K"));
      assert.equal(eyes.split("K").length - 1, 2, `${k} ${p}-${c}`);
      assert.ok(f.some((r) => r[10] === "M"), `${k} ${p}-${c}`);
      if (p === "dip") assert.equal(f.length - 1 - f.findIndex((r) => r.slice(14).includes("BB")), mouth);
    }
  });
  test("the sweeper's two sheets have as many frames, so that he can change between them", () => {
    for (const v of ["", "hood", "cold"]) assert.equal(I.ART[`broomer_${v}`].frames.length, I.ART[`sweeper_none_${v}`].frames.length);
  });
  test("nobody works beside the model well: every pot is a good step from it", () => {
    for (const s of Object.values(I.STAGES)) if (s.well != null) for (const x of Object.values(s.home)) assert.ok(x - 5 > s.well + 13);
  });
  test("every frame of a person keeps one size", () => {
    for (const [n, a] of Object.entries(I.ART)) for (const f of a.frames) assert.equal(f.length, a.frames[0].length, n);
  });
});
