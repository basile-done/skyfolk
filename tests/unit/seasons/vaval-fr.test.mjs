// Le carnaval de Martinique: four days from Dimanche gras to Ash Wednesday,
// nothing before or after; a scene for every day and time of day; the king
// only on the Sunday and the Wednesday; each day's own clothes; the king's
// height beside a person and the air under him; the couple's faces and the
// bouquet in its hand; skins; no light anywhere.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "vaval-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: "afternoon", rising: false, wet: 0, date: new Date(2027, 1, 7), ...extra });
const colours = (frames) => new Set(frames.flat().join("").replace(/\./g, ""));

describe("the carnival on the calendar", () => {
  // the research's sample dates: Dimanche gras
  const FIRST = { 2027: [2, 7], 2028: [2, 27], 2029: [2, 11], 2030: [3, 3], 2031: [2, 23] };
  test("2027 to 2031: four days from Dimanche gras, nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(FIRST)) {
      const n = T.DAY.num(+y, m, d);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      for (let i = 0; i < 4; i++) {
        const b = T.resolveDate(n + i, [S]);
        assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", i], `${y} + ${i}`);
      }
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: nothing the day before`);
      assert.equal(T.resolveDate(n + 4, [S]), null, `${y}: nothing the day after`);
    }
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 2], "a leap day is Mardi gras");
  });
  test("the facts: France, Martinique, 0.3.4, no other name (its English one is a translation)", () => {
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Martinique"]);
    assert.equal(S.since, "0.3.4");
    assert.ok(!S.aka || !S.aka.length, String(S.aka));
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    const b = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const row = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
  test("each day's scenes by the time of day", () => {
    assert.deepEqual(row(0), ["gather", "gather", "gather", "king", "king", "vide"]);
    assert.deepEqual(row(1), ["pyjamas", "pyjamas", "home", "wedding", "wedding", "wedding"]);
    assert.deepEqual(row(2), ["early", "early", "early", "red", "red", "red"]);
    assert.deepEqual(row(3), ["afterred", "mourners", "mourners", "farewell", "farewell", "street"]);
  });
  test("the king is out on the Sunday and the Wednesday only; he leads the walk and the mourners follow", () => {
    for (let day = 0; day < 4; day++) for (const [phase, rising] of CELLS) for (const phone of [false, true]) {
      const K = I.castOf(I.plan(ctx({ dayIndex: day, phase, rising })), phone);
      const has = K.street.includes("vaval"), want = (day === 0 || day === 3) && (phase === "afternoon" || phase === "dusk");
      assert.equal(has, want, `day ${day} ${phase} ${phone}`);
      if (day === 3 && has) {
        assert.equal(K.street[0], "vaval");
        assert.ok(K.street.length >= 4 && K.street.slice(1).every((k) => k === "mourner"), K.street.join());
      }
    }
  });
  test("Wednesday: red paper before sunrise, black and white only after the walk; nobody in the street either time", () => {
    const at = (phase, rising) => I.castOf(I.plan(ctx({ dayIndex: 3, phase, rising })), false);
    for (const [K, paper] of [[at("night", true), "red"], [at("night", false), "mourn"]]) {
      assert.deepEqual([K.street.length, K.crowd, K.sleeper, K.paper], [0, 0, false, paper]);
      assert.ok(K.scraps > 0);
    }
    const used = (name) => colours(I.ART[name].frames);
    assert.deepEqual([...used("paperRed")].sort(), ["Q", "R"]);
    assert.deepEqual([...used("paperMourn")].sort(), ["K", "W", "j"]);
  });
  test("a drummer leads the pyjama parade", () => {
    for (const phone of [false, true]) assert.equal(I.castOf(I.plan(ctx({ dayIndex: 1, phase: "dawn", rising: true })), phone).street[0], "drummer");
  });
  test("the king pauses where he covers least, everyone still on the street", () => {
    const cost = (x) => (x > 180 && x < 260 ? 500 : 0); // buttons at 180 to 260
    assert.equal(I.pauseAt(360, 200, null, cost), 270, "without a king: three quarters along");
    const x = I.pauseAt(360, 200, 60, cost);
    assert.equal(cost(x - 60), 0, `the king at ${x - 60}`);
    assert.ok(x >= 230 && x <= 336, String(x));
    assert.equal(I.pauseAt(360, 200, 60, () => 7), 270, "all the same: no move");
    assert.equal(I.pauseAt(200, 260, 60, cost), 176, "a short street: at its end");
  });
  test("every cell, family and band: a scene with somebody or something, the same whatever the weather", () => {
    for (let day = 0; day < 4; day++) for (const [phase, rising] of CELLS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const p = I.plan(ctx({ dayIndex: day, phase, rising, family, condition, band }));
      assert.equal(p.scene, I.SCENES[day][CELLS.findIndex(([a, b]) => a === phase && b === rising)]);
      const K = I.castOf(p, false);
      assert.ok(K.street.length || K.scraps, `${day} ${phase} ${family}`);
      assert.equal(p.stop, !["storm", "exceptional"].includes(family));
    }
  });
  test("the king is never left out on a narrow street, nor the couple", () => {
    for (const day of [0, 3]) {
      const K = I.castOf(I.plan(ctx({ dayIndex: day })), true);
      assert.ok(I.fitting(K.street, 100).includes("vaval"));
    }
    const w = I.fitting(I.castOf(I.plan(ctx({ dayIndex: 1 })), true).street, 80);
    assert.ok(w.includes("bride") && w.includes("groom"), w.join());
  });
});

describe("the look of each day", () => {
  const worn = (set) => { const out = new Set(); for (let b = 0; b < 2; b++) for (let s = 0; s < I.SKINS.length; s++) { const c = I.clothes(set, b, s); [c.J, c.T, c.P].filter(Boolean).forEach((k) => out.add(k)); } return [...out].sort(); };
  test("red clothes on the Tuesday, black and white on the Wednesday, neither anywhere else", () => {
    assert.deepEqual(worn("red"), ["Q", "R"]);
    assert.deepEqual(worn("mourn"), ["K", "W"]);
    for (const set of ["bright", "pj"]) assert.ok(!worn(set).some((k) => k === "R" || k === "Q" || k === "K"), `${set}: ${worn(set)}`);
    assert.deepEqual([0, 1, 2, 3].map((dayIndex) => I.plan(ctx({ dayIndex })).set), ["bright", "bright", "red", "mourn"]);
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "dawn", rising: true })).set, "pj");
  });
  test("pyjamas are striped", () => {
    assert.ok(colours(I.PYJAMA).has("P"));
    assert.ok(!colours(I.TROUSERS).has("P"));
  });
  test("skins: four plain tones, mostly brown; every face, hand and leg of every frame is its figure's own skin", () => {
    assert.equal(new Set(I.SKINS.map((k) => I.VV_PAL[k] || T.PAL[k])).size, 4);
    const pale = I.SKIN_OF.filter((k) => k === 0).length;
    assert.ok(pale >= 1 && pale * 4 <= I.SKIN_OF.length, `${pale} of ${I.SKIN_OF.length} pale`);
    for (const k of I.SKINS) for (const [set, list] of Object.entries(I.SETS)) assert.ok(!list.flat().includes(k), `${set} wears a skin colour`);
    // where the body is drawn in skin, the painted figure has that skin, and nowhere else
    const same = (base, name, skin, over = "") => {
      const painted = I.ART[name].frames;
      assert.equal(painted.length, base.length, name);
      base.forEach((f, i) => f.forEach((row, y) => [...row].forEach((ch, x) => {
        const c = painted[i][y][x];
        if (ch === "s") assert.ok(c === I.SKINS[skin] || over.includes(c), `${name} frame ${i} (${x}, ${y}): ${c}`);
        else assert.ok(!I.SKINS.includes(c), `${name} frame ${i} (${x}, ${y}): skin ${c} on ${ch}`);
      })));
    };
    for (const set of Object.keys(I.SETS)) for (let b = 0; b < 2; b++) for (let k = 0; k < 4; k++) same(b ? I.SKIRTS : I.TROUSERS, `${set}${b}${k}`, k);
    for (const k of I.COUPLE_SKINS) { same(I.BRIDE, `bride${k}`, k, "51R"); same(I.GROOM, `groom${k}`, k); }
    // the bearers: two brown men, both hands of each on his pole
    for (const f of [...I.FLOATS.bright, ...I.FLOATS.mourn]) I.POLE_X.forEach((x, i) => {
      for (const y of [4, 8]) assert.equal(f[y][x], I.SKINS[2 + i], `a hand at the pole, row ${y}`);
    });
  });
  test("the couple's faces are open: two eyes on skin, the bride's lower face all plain skin under short hair, long hair on both sides of the groom's; no dark glasses for anybody", () => {
    for (const k of I.COUPLE_SKINS) for (const f of [0, 1, I.STAND, I.RAISE]) {
      const c = I.SKINS[k], bride = I.ART[`bride${k}`].frames[f], groom = I.ART[`groom${k}`].frames[f];
      for (const g of [bride, groom]) assert.ok(g[3].includes(`${c}k${c}k${c}`), `${k} ${f}: ${g[3]}`);
      // the lower face: nothing but skin, two rows of it (a flower may touch its corner)
      for (const y of [4, 5]) assert.match(bride[y].slice(7, 12), new RegExp(`^${c}{4}[${c}5]$`), `row ${y}: ${bride[y]}`);
      assert.ok(bride.slice(0, 3).join("").includes("k") && !bride.slice(4).join("").includes("k"), "his hair ends over the jaw");
      for (let y = 3; y <= 7; y++) assert.deepEqual([groom[y][5], groom[y][12]], ["a", "a"], `her hair on both sides, row ${y}`);
      assert.equal(groom[12][4], "a", "and down her back");
      assert.ok(bride.join("").includes("m") && !groom.join("").includes("m"), "the veil is the bride's");
    }
    assert.ok(!Object.keys(I.ART).some((n) => /shades/i.test(n)));
    for (const f of [I.BRIDE, I.GROOM, I.SKIRTS]) assert.equal(f[0].length, I.TROUSERS[0].length, "as tall as anybody");
  });
  test("the bouquet's stem stands on the bride's hand in every frame the bride is shown in", () => {
    for (const k of I.COUPLE_SKINS) for (const f of [0, 1, 2, 3, I.STAND, I.RAISE]) {
      const g = I.ART[`bride${k}`].frames[f], y = g.findIndex((r) => r.includes("e")), x = g[y].indexOf("e");
      assert.equal(g[y + 1][x], I.SKINS[k], `frame ${f}: under the stem (${x}, ${y})`);
    }
  });
  test("a mourner's lowered head: as wide a face as ever, lower than standing", () => {
    for (const f of [I.BOW_A, I.BOW_B]) {
      const up = I.TROUSERS[I.STAND], low = I.TROUSERS[f], eyes = (g) => g.findIndex((r) => r.includes("sksks")), skin = (g) => g.slice(0, 7).map((r) => r.lastIndexOf("s"));
      assert.ok(eyes(low) > eyes(up));
      assert.ok(Math.max(...skin(low)) <= Math.max(...skin(up)), "no nose or peak past the face");
    }
  });
  test("the king: several times a person's height, the bar he stands on clear over the bearers' heads, nothing under it but the poles", () => {
    const person = (I.TROUSERS[0].length + 2) * 2, all = -I.KING_AT.y + person;
    assert.ok(all >= 3 * person, `${all} px beside ${person} px`);
    assert.ok(all <= I.KING_UP, "the street asks for that room");
    assert.ok(I.KING_AT.y + (I.BAR_ROW + 3) * 2 <= -2, "air between the bar and the heads");
    for (const row of I.KING[0].slice(I.BAR_ROW + 1)) assert.equal(row.replace(/\./g, ""), "bb", row);
    I.POLE_X.forEach((x, i) => assert.equal(I.KING_AT.x / 2 + [2, 29][i], x, "a pole in each bearer's hands"));
  });
  test("nothing burns or glows: the show's code names no glow, lamp, lantern or fire helper", () => {
    const src = fs.readFileSync(new URL("../../../src/seasons/vaval-fr.js", import.meta.url), "utf8");
    for (const word of ["glowHtml", "steadyGlowHtml", "run.glow", "glow:", "lampGlow", "emberFire", "lampsLit"]) assert.ok(!src.includes(word), word);
  });
});
