// Materice, the three Sundays of the tied feet: the dates (Detinjci, Materice
// and Oci, the third, second and first Sunday before 7 January, one day each,
// nothing between, no lead-up or afterglow) with which one each is; the
// scene each plays by the phase of the day; the neighbour's snow and
// umbrella; the sprite rules (every frame of a sprite the same size, known
// palette letters); the scarf on the tied frames only, and the whole gift in
// every one of them, the tied one laughing but for the surprise and the
// scolding; a gift in a hand before the body, never behind it; the sweat at the
// face of a figure that stands, sits or kneels; the dishes of the meatless lunch; and the furniture inside its box.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "materice-rs";
const S = T.season(ID);
const { ART, F, K, TIED, HAND, BROW, LUNCH_ON, ROOM, ROOM_H, SCENES, plan, tableFrame } = S.internals;
const iso = (s) => T.DAY.num(...s.split("-").map(Number));
const beat = (s) => { const b = T.resolveDate(iso(s), [S]); return b && [b.id, b.part, b.which]; };
const plus = (s, n) => { const [y, m, d] = T.DAY.ymd(iso(s) + n); return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; };
const ctx = (which, phase, o = {}) => ({ part: "day", which, phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "cool", ...o });

// Detinjci, Materice, Oci, by the year the first falls in.
const DATES = [
  ["2027-12-19", "2027-12-26", "2028-01-02"],
  ["2028-12-17", "2028-12-24", "2028-12-31"],
  ["2029-12-23", "2029-12-30", "2030-01-06"],
  ["2030-12-22", "2030-12-29", "2031-01-05"],
  ["2031-12-21", "2031-12-28", "2032-01-04"],
];

describe("materice-rs on the calendar", () => {
  test("the sample dates: three one-day plays a week apart, nothing the days before, between and after", () => {
    for (const [det, mat, oci] of DATES) {
      for (const [d, which] of [[det, 3], [mat, 2], [oci, 1]]) {
        assert.deepEqual(beat(d), [ID, "day", which], d);
        for (const k of [-6, -2, -1, 1, 2, 6]) assert.equal(beat(plus(d, k)), null, plus(d, k));
      }
      assert.equal(mat, plus(det, 7));
      assert.equal(oci, plus(det, 14));
    }
  });
  test("every year 2026–2060 has exactly the three, all Sundays before 7 January", () => {
    for (let y = 2026; y <= 2060; y++) {
      const found = [];
      for (let n = T.DAY.num(y, 12, 1); n < T.DAY.num(y + 1, 1, 10); n++) {
        const b = T.resolveDate(n, [S]);
        if (b) found.push([T.DAY.weekday(n), b.which, b.partDays, n < T.DAY.num(y + 1, 1, 7)]);
      }
      assert.deepEqual(found, [[0, 3, 1, true], [0, 2, 1, true], [0, 1, 1, true]], String(y));
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Materice");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.aka, ["Материце", "Detinjci", "Детињци", "Oci", "Оци", "Očevi"]);
  });
  test("through the card, on its own dates only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.which]; };
    assert.deepEqual(at("2027-12-26"), [ID, 2]);
    assert.equal(at("2027-12-25"), null);
  });
});

describe("materice-rs: the story", () => {
  const sceneAt = (which, phase, o) => plan(ctx(which, phase, o)).scene;
  test("the small hours lay out, dawn creeps, the morning plays its Sunday's game", () => {
    for (const which of [3, 2, 1]) {
      assert.equal(sceneAt(which, "night", { rising: true }), "ready", `${which}`);
      assert.equal(sceneAt(which, "dawn"), "creep", `${which}`);
    }
    assert.deepEqual([3, 2, 1].map((w) => sceneAt(w, "morning")), ["children", "mother", "father"]);
  });
  test("afternoon, dusk and evening rest; Materice's afternoon is the meatless lunch", () => {
    assert.deepEqual([3, 2, 1].map((w) => sceneAt(w, "afternoon")), ["rest", "lunch", "rest"]);
    for (const w of [3, 2, 1]) for (const ph of ["dusk", "night"]) assert.equal(sceneAt(w, ph), "rest", `${w} ${ph}`);
  });
  test("the lamp is lit at dusk and night; the children doze only in the evening", () => {
    const at = (ph, o) => { const p = plan(ctx(2, ph, o)); return [p.lamp, p.asleep]; };
    assert.deepEqual(at("afternoon"), [false, false]);
    assert.deepEqual(at("dusk"), [true, false]);
    assert.deepEqual(at("night", { rising: false }), [true, true]);
    assert.deepEqual(at("night", { rising: true }), [true, false]);
  });
  test("weather never changes a scene; the neighbour brings an umbrella in rain and storm, else snow in snow or frost", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = plan(ctx(2, "morning", { family, band })), wet = family === "rain" || family === "storm", snow = !wet && (family === "snow" || band === "freezing");
      assert.equal(p.scene, "mother", `${family} ${band}`);
      assert.equal(p.snow, snow, `${family} ${band}`);
      assert.equal(p.umbrella, wet, `${family} ${band}`);
      assert.ok(SCENES.includes(p.scene));
    }
  });
});

describe("materice-rs: the art", () => {
  test("every frame of a sprite has the same size and known colours", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || v.pal[ch], `${k}: ${ch}`);
    }
  });
  const SCARF = /[cCh]/;
  // where the picture `rows` lies on frame f, all of it but `hidden` pixels (a hand over its corner), or null
  const find = (f, rows, hidden = 0) => {
    for (let y = 0; y + rows.length <= f.length; y++) for (let x = 0; x + rows[0].length <= f[0].length; x++) {
      let miss = 0;
      rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== "." && f[y + j][x + i] !== ch) miss++; }));
      if (miss <= hidden) return [x, y];
    }
    return null;
  };
  test("the scarf is on the tied frames only, low on the legs, never at the hands", () => {
    const of = { mother: TIED.grownUp, father: TIED.grownUp, neighbour: TIED.grownUp, girl: TIED.child, boy: TIED.child };
    for (const [who, tied] of Object.entries(of)) ART[who].frames.forEach((f, i) => {
      const rows = f.flatMap((r, y) => (SCARF.test(r) ? [y] : []));
      assert.equal(rows.length > 0, tied.includes(i), `${who} ${i}`);
      if (!rows.length) return;
      assert.ok(rows.at(-1) >= f.length - 4, `${who} ${i}: round the ankles`);
      assert.ok(rows[0] >= f.length / 2 - 2, `${who} ${i}: a bow at the feet only`);
    });
    assert.ok(TIED.grownUp.includes(F.scold) && TIED.grownUp.includes(F.door2));
  });
  test("the frames the browser test takes for tied", () => assert.deepEqual([[...TIED.grownUp].sort((a, b) => a - b), TIED.child], [[11, 12, 13, 16, 17, 18], [10, 11, 12]]));
  test("the tied one has the whole gift in every tied frame, the scolding father and the neighbour too, and before being tied", () => {
    const [plate, parcel, treat] = [ART.plate, ART.parcel, ART.sweets].map((a) => a.frames[0]);
    const cakes = ["..zz.zz..", ".zzmmzzm.", "mmmmmmmmm", "nnnnnnnnn", ".nnnnnnn."];
    for (const i of TIED.grownUp) assert.ok(find(ART.neighbour.frames[i], cakes, 2), `the neighbour's cakes ${i}`);
    for (const i of [F.sit, F.away, F.asleep, F.free, ...TIED.grownUp]) {
      assert.ok(find(ART.mother.frames[i], plate, 2), `the plate ${i}`);
      assert.ok(find(ART.father.frames[i], parcel, 2), `the parcel ${i}`);
    }
    for (const who of ["girl", "boy"]) for (const i of [K.sit, K.freeOffer, ...TIED.child]) assert.ok(find(ART[who].frames[i], treat, 1), `${who} the treat ${i}`);
  });
  test("the tied one laughs in every tied frame but the surprise and the scolding", () => {
    // an open mouth with teeth, on the laughing heads only
    const laughs = (f) => /qnq/.test(f.join("|"));
    for (const who of ["mother", "father", "neighbour"]) for (const i of TIED.grownUp) assert.equal(laughs(ART[who].frames[i]), ![F.surprised, F.scold].includes(i), `${who} ${i}`);
    for (const who of ["girl", "boy"]) for (const i of TIED.child) assert.ok(laughs(ART[who].frames[i]), `${who} ${i}`);
  });
  test("the sweat starts just before the face, standing, sitting or kneeling", () => {
    const poses = [["mother", BROW.grownUp, F], ["father", BROW.grownUp, F], ["girl", BROW.child, K], ["boy", BROW.child, K]];
    for (const [who, brow, P] of poses) for (const [pose, [dx, dy]] of Object.entries(brow)) {
      const f = ART[who].frames[P[pose]], x = f[0].length / 2 + dx / 2, y = Math.round(dy / 2) - 1; // art px, without the outline
      const row = [y - 1, y, y + 1].flatMap((j) => [...f[j]].flatMap((ch, i) => (ch === "s" && Math.abs(i - x) < 7 ? [i] : [])));
      assert.ok(row.length, `${who} ${pose}: beside the face`);
      const gap = x - Math.max(...row);
      assert.ok(gap >= 0 && gap <= 5, `${who} ${pose}: ${gap} before the face`);
    }
  });
  test("the children who tie have nothing in hand until it is given to them", () => {
    const treat = ART.sweets.frames[0];
    for (const who of ["girl", "boy"]) for (const i of [K.walk, K.stand, K.hands, K.kneel, K.cheer, K.hold, K.holdLaugh, K.free, K.rest, K.asleep]) {
      assert.equal(find(ART[who].frames[i], treat, 4), null, `${who} ${i}`);
      assert.ok(!/[pn]{2}/.test(ART[who].frames[i].slice(6).join("|")), `${who} ${i}: no sweets, no bowl`);
    }
  });
  test("what is carried sits in the hand, before the body", () => {
    const mid = { reach: ART.mother, stand: ART.mother, kneel: ART.mother, hold: ART.girl, small: ART.girl, tie: ART.girl };
    for (const [k, [x]] of Object.entries(HAND)) assert.ok(x > mid[k].frames[0][0].length / 2 + 3, `${k}: ${x}`);
    const skin = (f, [x, y]) => [-1, 0, 1].some((dx) => [1, 2].some((dy) => f[y + dy][x + dx] === "s"));
    for (const i of [F.reach, F.reachLaugh]) assert.ok(skin(ART.mother.frames[i], HAND.reach), `the hand under the gift, ${i}`);
    for (const i of [K.hold, K.holdLaugh]) assert.ok(skin(ART.girl.frames[i], HAND.hold), `the child's hand under the gift, ${i}`);
  });
  test("the lunch: only bread, a pot and plain bowls, one for each of the four", () => {
    const on = LUNCH_ON.map(([dish]) => dish).sort();
    assert.deepEqual(on, ["bowl", "bowl", "bowl", "bowl", "loaf", "pot"]);
    const pot = ART.pot.frames[0], faces = (f) => f.join("|").match(/ksk/g).length;
    assert.equal(find(ART.lunch.frames[0], pot), null, "the pot is not there before it is brought");
    for (const i of [1, 2, 3]) assert.ok(find(ART.lunch.frames[i], pot), `the pot ${i}`);
    assert.deepEqual(ART.lunch.frames.map(faces), [3, 3, 4, 4], "the mother sits down with the others");
  });
  test("the furniture fits its box, and every place is inside its room", () => {
    for (const k of ["door", "table", "lunch"]) assert.ok((ART[k].frames[0].length + 2) * 2 <= ROOM_H, k);
    for (const [scene, at] of Object.entries(ROOM)) for (const [k, x] of Object.entries(at)) if (k !== "w") {
      const half = ART[k] && ["door", "table", "lunch"].includes(k) ? ART[k].frames[0][0].length + 2 : 12;
      assert.ok(x - half >= 0 && x + half <= at.w, `${scene} ${k}`);
    }
  });
  test("the table: its Sunday's gift, one scarf or two, the lamp", () => {
    const all = [3, 2, 1].flatMap((w) => [0, 1, 2].flatMap((cord) => [false, true].flatMap((lamp) => [false, true].map((gifts) => tableFrame(w, { cord, gifts, lamp })))));
    assert.deepEqual([...all].sort((a, b) => a - b), ART.table.frames.map((_, i) => i));
    for (const [w, gift] of [[2, ART.plate], [1, ART.parcel]]) assert.ok(find(ART.table.frames[tableFrame(w, { gifts: true })], gift.frames[0]), `${w}`);
    assert.ok(!SCARF.test(ART.table.frames[tableFrame(3, { gifts: true, lamp: true })].join("")));
    assert.ok(SCARF.test(ART.table.frames[tableFrame(1, { cord: 1 })].join("")));
  });
});
