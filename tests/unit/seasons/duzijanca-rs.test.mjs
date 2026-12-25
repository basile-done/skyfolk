// Dužijanca: its dates (15 August, two lead-up days, no afterglow), the
// scene each part and phase plays, the weather's flags and the sprite and
// content rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "duzijanca-rs";
const S = T.season(ID);
const I = S.internals;
const { ART, DZ_PAL, CAST, RIGS, WREATH, KOLO, KF, KN, DANCERS, FR, SCENES, DAY_SCENES, KEEPS, LOAF, TABLE, STOOKS, TRAIN, LOAF_UP, tableFrame, plan, sceneOf } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
const ctx = (part, phase, o = {}) => ({ part, phase, rising: phase === "night" ? false : null, dayIndex: 0, daysToDay: part === "lead" ? 2 : 0, family: "clear", condition: "sunny", band: "mild", ...o });

describe("duzijanca-rs on the calendar", () => {
  test("13 and 14 August the lead-up, 15 August the day, nothing on the 12th or 16th, 2027–2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 12), null, `${y}-08-12`);
      assert.deepEqual(beat(y, 8, 13), [ID, "lead", 0], `${y}-08-13`);
      assert.deepEqual(beat(y, 8, 14), [ID, "lead", 1], `${y}-08-14`);
      assert.deepEqual(beat(y, 8, 15), [ID, "day", 0], `${y}-08-15`);
      assert.equal(beat(y, 8, 16), null, `${y}-08-16`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([...S.date.how], ["fixed", 8, 15, 8, 15]);
    assert.equal(S.parts.lead.days, 2);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Northern Bačka"]);
    assert.equal(S.name, "Dužijanca");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Дужијанца", "Dan Dužijance"]);
  });
  test("through the card, on its own dates only", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-08-13"), [ID, "lead"]);
    assert.deepEqual(at("2027-08-15"), [ID, "day"]);
    assert.equal(at("2027-08-12"), null);
    assert.equal(at("2027-08-16"), null);
  });
});

describe("duzijanca-rs: the story", () => {
  test("each lead day has its own scene in every phase", () => {
    for (const ph of PHASES) for (const rising of [true, false, null]) {
      assert.equal(sceneOf(ctx("lead", ph, { rising, daysToDay: 2 })), "plait");
      assert.equal(sceneOf(ctx("lead", ph, { rising, daysToDay: 1 })), "cooling");
    }
  });
  test("the day: every phase and the small hours their own scene", () => {
    const at = (ph, rising) => sceneOf(ctx("day", ph, { rising }));
    assert.deepEqual([at("night", true), at("dawn"), at("morning"), at("afternoon"), at("dusk"), at("night", false)], DAY_SCENES);
    assert.deepEqual(DAY_SCENES, ["stable", "peg", "wreath", "procession", "handing", "kolo"]);
    assert.equal(new Set(SCENES).size, 8);
    assert.equal(at("night", null), "kolo");
  });
  test("the weather never changes the scene, and the plan never throws", () => {
    for (const part of ["lead", "day"]) for (const ph of PHASES) for (const family of FAMILIES) for (const band of BANDS) {
      const p = plan(ctx(part, ph, { family, band }));
      assert.equal(p.scene, sceneOf(ctx(part, ph)));
      assert.ok(KEEPS[p.scene]);
    }
  });
  test("the weather's flags: covered in rain and storm, hats held in wind, the shade and the glint in heat, lamps in fog", () => {
    assert.equal(plan(ctx("day", "dusk", { family: "rain" })).wet, true);
    assert.equal(plan(ctx("day", "dusk", { family: "storm", condition: "lightning-rainy" })).wet, true);
    assert.equal(plan(ctx("day", "dusk")).wet, false);
    assert.equal(plan(ctx("day", "dusk", { condition: "windy", family: "partly" })).windy, true);
    assert.equal(plan(ctx("day", "dusk", { condition: "windy", family: "partly" })).lean, 1);
    assert.equal(plan(ctx("day", "dusk")).lean, 0);
    assert.equal(plan(ctx("day", "dusk", { band: "hot" })).hot, true);
    assert.equal(plan(ctx("day", "morning", { family: "fog" })).lit, true);
    assert.equal(plan(ctx("day", "morning")).lit, false);
  });
});

describe("duzijanca-rs: the art and the content rules", () => {
  test("every frame of a sprite the same size; every palette letter known", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || (v.pal || DZ_PAL)[ch], `${k}: ${ch}`);
    }
  });
  test("the costume: the girl in white with a little gold, bareheaded; the wreath and the straw ornaments only where set", () => {
    const n = (g, re) => (g.join("").match(re) || []).length;
    for (const f of CAST.bandasica) assert.ok(n(f, /G/g) >= 8 && n(f, /[Gq]/g) <= 20, "a little gold stitching");
    for (const f of CAST.bandas) assert.equal(n(f, /H/g), 0, "no wreath, no ornament yet");
    for (const f of CAST.bandasWreath) assert.ok(n(f, /[GH]/g) >= 16, "the wreath of ears");
    assert.ok(n(CAST.bandasBoth[FR.stand], /H/g) > n(CAST.bandasWreath[FR.stand], /H/g), "the ornament on his waistcoat");
    assert.ok(n(CAST.bandasicaStraw[FR.stand], /H/g) >= 3, "the matching one in her hair");
  });
  test("no flags: beside the white shirts nobody wears red, blue or green; his waistcoat alone is navy", () => {
    // a colour's name by its hue, "" for a grey, a brown or a muted one
    const hue = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
      if (d === 0 || d / max < 0.4) return "";
      const h = (60 * (max === r ? (g - b) / d + 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4)) % 360;
      return h < 12 || h > 345 ? "red" : h > 190 && h < 260 ? "blue" : h > 75 && h < 170 ? "green" : "";
    };
    assert.deepEqual(["#d63a33", "#8e2320", "#2d5ea8", "#2c3150", "#2f6b31", "#4f8a3c", "#ffffff", "#8b5a2e"].map(hue), ["red", "red", "blue", "blue", "green", "green", "", ""], "it knows a flag's colours");
    DANCERS.forEach((who, i) => { for (const k of ["top", "skirt", "vest", "trim"]) if (who[k]) assert.equal(hue(DZ_PAL[who[k]]), i === 1 && k === "vest" ? "blue" : "", `dancer ${i}'s ${k}`); });
    const letters = (frames, but = "") => [...new Set(frames.flat().join(""))].filter((ch) => ch !== "." && ch !== "o" && !but.includes(ch));
    for (const k of ["manA", "manB", "womanA", "womanB", "bandasica", "bandasicaStraw"]) for (const ch of letters(CAST[k])) assert.equal(hue(DZ_PAL[ch]), "", `${k}: ${ch}`);
    for (const [k, frames] of Object.entries(RIGS)) for (const ch of letters(frames, "R")) assert.equal(hue(DZ_PAL[ch]), "", `${k}: ${ch}`); // R: the carriage's seat and trim
  });
  test("the wreath in her hands is no wider than the band and brim it goes on, and a ring", () => {
    const [ring] = WREATH.slice(-1), wide = Math.max(...ring.map((r) => r.replace(/^\.+|\.+$/g, "").length));
    const band = CAST.bandasWreath[FR.stand][3].match(/[GH]+/)[0].length;
    assert.ok(wide <= band + 2, `${wide} over a band of ${band}`);
    assert.ok(ring.some((r) => /[GH]\.{3,}[GH]/.test(r)), "open in the middle");
  });
  test("the loaf: a round golden loaf on a white napkin, covered or not; no knife, no cut", () => {
    assert.equal(LOAF.length, 2);
    assert.equal(LOAF[0].length, LOAF[1].length);
    const n = (g, re) => (g.join("").match(re) || []).length;
    assert.ok(n(LOAF[0], /[MNOP]/g) > 90, "crust");
    assert.ok(n(LOAF[0], /n/g) > 20, "napkin");
    assert.doesNotMatch(LOAF[1].slice(0, 7).join(""), /[rRd]/, "no red on the cloth over it, which would read as a cut");
    assert.ok(n(LOAF[1], /[MNOP]/g) > 40 && n(LOAF[1], /n/g) > n(LOAF[0], /n/g), "under a cloth, the crust still showing");
  });
  test("the ring turns a full round, seven dancers, the bandašica among them", () => {
    assert.equal(KOLO.length, KF);
    assert.equal(KN, DANCERS.length);
    assert.equal(DANCERS[0].straw, true);
    assert.notDeepEqual(KOLO[0], KOLO[KF / 2]);
  });
  test("the art is only what the story needs: people, wheat, loaf, table, carriages, shelter, ring", () => {
    const people = Object.keys(CAST), things = ["loaf", "wreath", "straw", "peg", "table", "spark", "fan", "lantern", "wheat", "field", "stooks", "hut", "rig", "rigWind", "rigHood", "rigWait", "rigWaitHood", "tree", "arcade", "kolo", "koloGap"];
    assert.deepEqual(people, ["bandas", "bandasWreath", "bandasBoth", "bandasica", "bandasicaStraw", "manA", "manB", "womanA", "womanB"]);
    assert.deepEqual(Object.keys(ART).filter((k) => !/Snow$/.test(k)).sort(), [...people, ...things].sort());
  });
  test("the loaf on the table is the carried loaf, pixel for pixel, where the carried one is set down", () => {
    for (const cloth of [false, true]) {
      const t = TABLE[tableFrame(true, cloth, 0)], l = LOAF[+cloth], x0 = (t[0].length - l[0].length) / 2;
      l.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") assert.equal(t[y][x0 + x], ch, `${x},${y}`); }));
      assert.equal(LOAF_UP, (t.length - l.length) * 2, "the drop between the two pictures' feet, scale 2");
    }
  });
  test("a hand on the hat goes up behind the head: the face stays free", () => {
    const face = (g) => g.slice(6, 10).map((r) => r.slice(7, 13)).join();
    for (const who of ["bandas", "bandasBoth", "manA", "manB"]) for (const f of [FR.head, FR.windy, FR.windy + 1, FR.windy + 2, FR.windy + 3]) assert.equal(face(CAST[who][f]), face(CAST[who][FR.stand]), `${who} ${f}`);
  });
  test("his straw ornament shows in every pose, standing and walking", () => {
    const chest = (g) => g.slice(11, 17).join("").match(/[GH]/g) || [];
    CAST.bandasBoth.forEach((g, f) => assert.ok(chest(g).length >= 8, `frame ${f}: ${chest(g).length}`));
  });
  test("the hat shows over and under the wreath: a band of ears, no crown", () => {
    const [top, , , ears, , brim] = CAST.bandasWreath[FR.stand];
    assert.ok(/h/.test(top) && !/[GH]/.test(top), "the hat's top");
    assert.ok(/[GH]{6}/.test(ears), "the band");
    assert.ok(/h{10}/.test(brim) && !/[GH]/.test(brim), "the brim");
  });
  test("the wind shows: the cloth's hem lifts and swells, the stooks shake", () => {
    const diff = (a, b) => a.reduce((n, r, y) => n + [...r].filter((ch, x) => ch !== b[y][x]).length, 0);
    assert.ok(diff(TABLE[0], TABLE[1]) > 25 && diff(TABLE[0], TABLE[2]) > 45, "a visible billow");
    assert.ok(diff(STOOKS[0], STOOKS[1]) > 20);
  });
  test("snow lies on every dancer's head in every frame of the ring", () => {
    assert.equal(ART.koloSnow.frames.length, KF);
    for (const f of [...ART.koloSnow.frames, ...ART.koloGapSnow.frames]) assert.ok((f.join("").match(/n/g) || []).length >= 4 * (KN - 2), "caps of snow"); // one or two may stand behind another
  });
  test("the ring with a place open is the first frame without the bandašica", () => {
    const n = (g) => (g.join("").match(/G/g) || []).length;
    assert.equal(ART.koloGap.frames.length, 1);
    assert.ok(n(KOLO[0]) > n(ART.koloGap.frames[0]));
  });
  test("the procession: the couple first, a clear body's width before the horses", () => {
    assert.deepEqual(TRAIN.slice(0, 2).map(([, , as]) => as).sort(), ["bandas", "bandasica"]);
    const half = (who) => (who === "rig" ? 82 : 17);
    TRAIN.forEach(([who, back], i) => { if (who === "rig") assert.ok(back - TRAIN[i - 1][1] - half(who) - half(TRAIN[i - 1][0]) >= 20, `${i}`); });
  });
});

describe("duzijanca-rs: the about file's weather", () => {
  const about = JSON.parse(fs.readFileSync(new URL("../../../src/about/duzijanca-rs.json", import.meta.url)));
  test("each lead day has its own sentence for every weather the day has one for, and names nothing its scene has not", () => {
    const keys = Object.keys(about.weather).sort(), days = about.days.filter((d) => d.match.part === "lead");
    assert.equal(days.length, 2);
    for (const d of days) {
      assert.deepEqual(Object.keys(d.weather).sort(), keys, d.title);
      for (const t of Object.values(d.weather)) assert.ok(!/carriage|horse|dance|arcade|walker|\bmen\b|hats/i.test(t), t);
    }
    for (const t of Object.values(days[0].weather)) assert.ok(!/loaf|table/i.test(t), t);
  });
});
