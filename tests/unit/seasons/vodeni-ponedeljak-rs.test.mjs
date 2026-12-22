// Vodeni ponedeljak (Bunjevac and Croat communities, Easter Monday by the
// western calendar): the sample dates, which scene and which beats play in
// which time of day, the sprinkling and the gifts in one scene, the buckets
// for the hostess alone, the answer to the weather and to a phone's width,
// the plain dress, both community names together, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card } from "../env.mjs";

const ID = "vodeni-ponedeljak-rs";
const S = T.season(ID);
const I = S.internals;
const about = JSON.parse(fs.readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url)));
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const every = (fn) => {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const n of [0, 1]) for (const narrow of [false, true]) fn(ctx({ family, condition, band, phase, rising }), n, narrow);
};
const chars = (rows) => rows.join("");
const after = (beats, a, b) => beats.indexOf(a) >= 0 && beats.indexOf(b) > beats.indexOf(a);

describe("Vodeni ponedeljak on the calendar", () => {
  test("2027 to 2031: Western Easter Monday only (the research's sample dates)", () => {
    const days = { 2027: [3, 29], 2028: [4, 17], 2029: [4, 2], 2030: [4, 22], 2031: [4, 14] };
    for (const [y, [m, d]] of Object.entries(days)) {
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(+y, m, d - 1), null, `${y}: Easter Sunday is not the show's`);
      assert.equal(beat(+y, m, d + 1), null, `${y}: nor the Tuesday`);
    }
  });
  test("the facts: one day, Serbia, both community names together, the other names", () => {
    assert.deepEqual(S.date.how.slice(0, 2), ["westernEaster", 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Bunjevac and Croat communities"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.deepEqual(S.aka, ["Водени понедељак", "Vodeni ponedjeljak", "Polivači"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("each time of day has its scene; the afternoon takes turns between the round and the buckets", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["rest"], ["lay"], ["sprinkle"], ["round", "buckets"], ["home"], ["home"]]);
    assert.deepEqual([0, 1, 2].map((n) => I.beatOf(ctx({ phase: "afternoon" }), n).scene), ["round", "buckets", "round"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: null })), ["home"]);
  });
  test("every beat of every plan is one the scene knows", () => {
    every((c, n, narrow) => {
      const P = I.beatOf(c, n, narrow);
      for (const b of P.beats) assert.ok(I.BEATS[P.scene].includes(b), `${P.scene}: ${b}`);
    });
  });
  test("the sprinkling: the carriage, the jug, a few drops, and the girl's gifts follow in the same scene", () => {
    every((c, n, narrow) => {
      const P = I.beatOf(c, n, narrow);
      if (P.scene !== "sprinkle" && P.scene !== "round") return;
      assert.ok(after(P.beats, "bells", "arrive") && after(P.beats, "arrive", "dip") && after(P.beats, "dip", "pour"));
      assert.ok(after(P.beats, "pour", "laugh") && after(P.beats, "laugh", "flower") && after(P.beats, "flower", "egg") && after(P.beats, "egg", "show"));
      assert.deepEqual([P.water.on, P.water.vessel], ["girl", "jug"]);
      assert.ok(P.water.drops <= 5, "a few drops only");
      assert.ok(!P.beats.includes("douse"), "never a dousing of the girl");
    });
  });
  test("the buckets: for the hostess on the doorstep alone, and she gives back", () => {
    every((c, n, narrow) => {
      const P = I.beatOf(c, n, narrow);
      if (P.scene !== "buckets") { assert.notEqual(P.water && P.water.vessel, "bucket"); return; }
      assert.equal(P.water.on, "host");
      assert.ok(after(P.beats, "douse", "laugh") && after(P.beats, "laugh", "flower") && after(P.beats, "flower", "gifts"));
    });
  });
  test("the dance: in the afternoon round, in the morning only to warm up, never in a storm", () => {
    const dances = (c) => I.beatOf(c, 0).beats.includes("dance");
    assert.equal(dances(ctx({ phase: "afternoon" })), true);
    assert.equal(dances(ctx()), false);
    assert.equal(dances(ctx({ band: "cold" })), true);
    assert.equal(dances(ctx({ band: "freezing" })), true);
    assert.equal(dances(ctx({ condition: "windy", family: "partly" })), true);
    assert.equal(dances(ctx({ family: "storm", condition: "lightning-rainy", phase: "afternoon" })), false);
  });
  test("the weather: ice cracked first in frost, more drops in the heat, a hurry without music in a storm, the rest as usual", () => {
    const P = (o, n = 0) => I.beatOf(ctx(o), n);
    const frost = P({ band: "freezing" });
    assert.ok(after(frost.beats, "ice", "dip") && frost.well === "ice" && frost.chill);
    assert.ok(!P({}).beats.includes("ice"));
    const hot = P({ band: "hot" });
    assert.ok(after(hot.beats, "laugh", "again") && after(hot.beats, "again", "flower"));
    assert.ok(!hot.chill);
    const storm = P({ family: "storm", condition: "lightning-rainy" });
    assert.ok(storm.wild && storm.rain && !storm.music && storm.speed > 1);
    assert.ok(P({ family: "rain", condition: "rainy" }).rain && P({ family: "rain", condition: "rainy" }).water.vessel === "jug");
    assert.equal(P({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(P({ condition: "windy", family: "cloudy" }).flap, true);
    assert.equal(P({}).flap, false);
    const bucket = (o) => P({ phase: "afternoon", ...o }, 1).water.vessel;
    assert.equal(bucket({}), "bucket");
    assert.equal(bucket({ band: "freezing" }), "hand");
    assert.equal(bucket({ family: "storm", condition: "lightning-rainy" }), "hand");
  });
  test("a phone: no musician; a narrow yard drops the table and keeps the well and the carriage", () => {
    assert.equal(I.beatOf(ctx(), 0, false).music, true);
    assert.equal(I.beatOf(ctx(), 0, true).music, false);
    assert.ok(I.placesOf(I.STAGE).table);
    assert.ok(!I.placesOf(I.LEAST).table);
    const q = I.placesOf(I.LEAST);
    assert.ok(q.cart < q.well && q.well < q.man && q.man < q.girl && q.girl < I.LEAST);
  });
});

describe("the content and the pictures", () => {
  const letters = (frames) => new Set(frames.flatMap((f) => [...chars(f)]));
  test("the girl wears plain festive dress with no head-scarf; the older women keep theirs", () => {
    assert.ok(!letters(I.ART.girl.frames).has("u"), "no kerchief on the girl");
    assert.ok(letters(I.ART.host.frames).has("u"), "the hostess's kerchief");
  });
  test("nothing to drink, no car, no perfume, no siphon: the pictures are these and no others", () => {
    for (const k of Object.keys(I.ART)) assert.doesNotMatch(k, /wine|glass$|bottle|perfume|siphon|^car$|orange/i);
  });
  test("the text: both community names together every time, the water's reason not stated, nobody drinking", () => {
    const text = [about.summary, ...Object.values(about.scenes), ...Object.values(about.weather)].join(" ");
    for (const m of text.matchAll(/Bunjev\w+|Croats?\b/g)) assert.ok(/Bunjevac and Croat/.test(text.slice(Math.max(0, m.index - 14), m.index + 30)), `one name alone near "${m[0]}"`);
    assert.match(about.summary, /Bunjevac and Croat/);
    assert.doesNotMatch(text, /sins|luck|bride|wine|drink|toast|perfume/i);
  });
  test("the flower, the egg and the cakes are laid over the young man's poses; the egg is in his hand", () => {
    const n = (frames, ch) => (chars(frames[I.M.gifts]).match(new RegExp(ch, "g")) || []).length;
    assert.ok(n(I.ART.ladFlower.frames, "f") >= 6, "a flower on the lapel");
    assert.ok(n(I.ART.ladEgg.frames, "E") >= 8, "a red egg");
    assert.ok(n(I.ART.ladCake.frames, "C") >= 6, "cakes");
    assert.ok(!letters(I.ART.lad.frames).has("f") && !letters(I.ART.lad.frames).has("E"), "none before she gives them");
  });
  test("the jug: a small glass jug dipped, raised and tipped; the bucket only in the older man's poses", () => {
    for (const f of [I.M.dip, I.M.raise, I.M.tip, I.M.carry]) assert.ok(/I/.test(chars(I.ART.lad.frames[f])), `glass in ${f}`);
    assert.ok(!/[IW]/.test(chars(I.ART.lad.frames[I.M.stand])));
  });
  test("every frame of a sheet is one size and every letter is in the palette", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), k);
      for (const f of a.frames) for (const ch of chars(f)) if (ch !== ".") assert.ok(a.pal[ch] || ch === "o", `${k}: ${ch}`);
    }
  });
  test("the carriage's wheels and horse step; the well's and table's frames are where the show asks for them", () => {
    assert.notEqual(chars(I.carriage({}, 0)), chars(I.carriage({}, 1)));
    const jugThere = I.ART.well.frames[I.wellFrame(true, "full", false)], gone = I.ART.well.frames[I.wellFrame(false, "full", false)];
    assert.notEqual(chars(jugThere), chars(gone));
    assert.notEqual(chars(I.ART.well.frames[I.wellFrame(false, "ice", false)]), chars(I.ART.well.frames[I.wellFrame(false, "cracked", false)]));
    assert.equal(I.ART.table.frames.length, 12);
    assert.ok(I.tableFrame(2, true, true) < 12);
  });
});
