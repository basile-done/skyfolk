// Matari'i i ni'a: 20 November; which scene plays when, the stars' height, the
// weather's sheets and cast, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "matarii-i-nia-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "mild", temperature: 24, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, extra) => ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("Matari'i i ni'a on the calendar", () => {
  test("20 November, 2027 to 2031, no eve and no morrow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 11, 20), [ID, "day", 0]);
      assert.equal(beat(y, 11, 19), null);
      assert.equal(beat(y, 11, 21), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.version, S.cultures, S.region], ["Matari'i i ni'a", ["Te Tau 'Auhune", "la fête de l'Abondance"], "0.3.4", 2, ["france"], ["Polynésie française"]]);
  });
});

describe("the story", () => {
  test("by the part of the day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(at(i))), ["shore", null, null, ["games", "float"], "rise", ["flowers", "rise"]]);
  });
  test("two scenes take turns", () => {
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(at(3), { n3: n }).scene), ["games", "float", "games"]);
    assert.deepEqual([0, 1].map((n) => I.planOf(at(5), { n5: n }).scene), ["flowers", "rise"]);
  });
  test("in a storm nobody parades: the games under the roof instead", () => {
    for (const family of ["storm", "exceptional"]) assert.equal(I.planOf(at(3, { family }), { n3: 1 }).scene, "games");
    assert.equal(I.planOf(at(3, { family: "rain" }), { n3: 1 }).scene, "float");
  });
  test("the stars: none by day and in the small hours, rising at dusk, a hand up once found, two at night", () => {
    assert.deepEqual([0, 3, 4, 5].map((i) => I.planOf(at(i)).stars), [null, null, 0, 2]);
    assert.equal(I.planOf(at(4), { found: true }).stars, 1);
    for (const family of ["rain", "storm", "fog", "cloudy"]) assert.ok(I.planOf(ctx({ family })).patch, family);
    assert.ok(!I.planOf(ctx()).patch);
  });
  test("the sheet a figure wears", () => {
    assert.equal(I.sheetOf(ctx(), "granny"), "granny");
    assert.equal(I.sheetOf(ctx({ band: "hot" }), "granny"), "grannyFan");
    assert.equal(I.sheetOf(ctx({ band: "hot" }), "girl"), "girl");
    assert.equal(I.sheetOf(ctx({ band: "freezing" }), "girl"), "girlCold");
    assert.equal(I.sheetOf(ctx({ family: "snow", band: "freezing" }), "boy"), "boySnowCold");
    assert.equal(I.sheetOf(ctx({ family: "snow" }), "boy"), "boySnow");
  });
  test("the cast by the card's width", () => {
    assert.deepEqual([199, 200, 259, 260].map(I.castOf), ["none", "small", "small", "full"]);
  });
});

describe("the pictures", () => {
  const rows = (name, f = 0) => I.MI_ART[name].frames[f];
  const tall = (name, f) => { const r = rows(name, f), used = r.map((x, i) => (/[^.]/.test(x) ? i : -1)).filter((i) => i >= 0); return used.at(-1) - used[0] + 1; };
  test("sizes beside a person: the palm three persons high, the fire and the crab low, the float three long", () => {
    const grown = tall("father", I.MI_F.stand);
    // (the palm leans: its length, from the foot to the top of the crown)
    const trunk = rows("palm"), bark = /[υτ]/, foot = trunk.at(-1).search(bark), crown = trunk[14].search(bark);
    assert.ok(Math.hypot(crown - foot, tall("palm")) >= grown * 3, `palm ${tall("palm")} of ${grown}`);
    const wide = (name) => Math.max(...rows(name).map((x) => x.replace(/^\.+|\.+$/g, "").length));
    assert.ok(wide("crab") <= grown / 3);
    assert.ok(tall("fire") <= grown * 0.45);
    assert.ok(rows("cart")[0].length >= 3 * 14);
    assert.ok(tall("cart") <= grown);
  });
  const people = I.MI_PEOPLE, hand = (n, f) => I.armsOf(people[n].who, f), head = (n, f) => I.geoOf(people[n].who, f).t;
  test("hands reach: \"wait\" lies on the girl's head, the crown is set on it, a blossom passes from hand to hand", () => {
    for (const n of ["father", "granny"]) assert.ok(Math.abs(hand(n, "pat")[3] + 1 - head("girl", "shade")) <= 1, n);
    assert.equal(hand("granny", "sitCrown")[3] + 1, head("girl", "kneel"));
    assert.ok(Math.abs(hand("girl", "give")[3] - hand("granny", "sitTake")[3]) <= 1);
  });
  test("he takes the stilts where they stand: the planted poles are the ones in his hands", () => {
    const planted = rows("stilts"), held = rows("boy", I.MI_F.grip);
    for (let y = 0; y < planted.length; y++) for (const x of [6, 17]) assert.equal(held[y][x] !== ".", planted[y][x] !== "." || held[y][x] !== ".", `row ${y}`);
  });
  test("the dance: two poses in turn that differ in hips, knees and hands", () => {
    for (const n of ["dancer1", "dancer2", "dancer3", "dancer4"]) {
      const a = I.armsOf(people[n].who, "d0"), b = I.armsOf(people[n].who, "d2");
      assert.ok(Math.abs(a[1] - b[1]) >= 6 && Math.abs(a[3] - b[3]) >= 6, n);
      assert.notDeepEqual(rows(n, I.MI_F.d0).slice(-7), rows(n, I.MI_F.d2).slice(-7), n);
    }
    assert.ok(new Set(["dancer1", "dancer2", "dancer3", "dancer4"].map((n) => head(n, "d1"))).size >= 3, "different heights");
  });
  test("the wish: lids shut, two lines wider than an open eye, no dark dot", () => {
    const face = rows("girl", I.MI_F.wish).join("\n");
    assert.equal(face.match(/ц{2}/g).length, 2);
    assert.ok(!face.includes("k"));
  });
  test("the lift: the father's two hands are at the boy's waist at every step", () => {
    I.MI_LIFT.forEach(([dx, up], i) => {
      const [ax, ay, bx, by] = I.armsOf(people.father.who, `h${i}`), mid = father => 26 - (father + 1) * 2;
      assert.ok(ay === by && Math.abs(30 - ay) * 2 - (up + 16) <= 2 && (up + 16) - (30 - ay) * 2 <= 2, `height ${i}`);
      assert.ok(Math.abs((mid(ax) + mid(bx)) / 2 - dx) <= 4, `side ${i}`);
    });
  });
  test("every sheet has every frame", () => {
    for (const n of Object.keys(I.MI_PEOPLE)) for (const v of ["", "Cold", "Snow", "SnowCold"]) assert.equal(I.MI_ART[`${n}${v}`].frames.length, Object.keys(I.MI_F).length, `${n}${v}`);
  });
  test("every face, turned or not, has an eye and a mouth", () => {
    for (const n of Object.keys(I.MI_PEOPLE)) I.MI_ART[n].frames.forEach((f, i) => {
      const all = f.join("");
      assert.ok(all.includes(i === I.MI_F.wish ? "ц" : "k") && all.includes("m"), `${n} frame ${i}`);
    });
  });
});
