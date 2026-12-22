// Mother's Day: the one day on the calendar (the research's sample dates),
// the scene each time of day plays, what each weather changes, and the
// sprite and content rules (a single ruffled carnation on a long thin stem,
// pink or red and never white, no snow on a flower; a card with a drawn
// heart and no words; a family at a table; nothing that would tie the show
// to one country, so entries can play it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "mothers-day-us";
const S = T.season(ID);
const I = S.internals;
const { ART, MD_PAL, SCENE_NAMES, SKIES, SEATS, plan, HEAD, FLOWER, VASE, PIN, BUNCH, CARD, CARD_DONE, TABLE, VASE_X, SERVED, HANDED, SEATED, KID, KIDSIT, MUM, GROWN } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const base = { part: "day", dayIndex: 0, daysToDay: 0, daysFromDay: 0, partDays: 1, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true };
const at = (o) => plan({ ...base, ...o });
const scenes = (o) => CELLS.map(([phase, rising]) => at({ ...o, phase, rising }).scene);
const count = (g, re) => (g.join("").match(re) || []).length;
const WEATHERS = [["sunny", "clear"], ["partlycloudy", "partly"], ["cloudy", "cloudy"], ["rainy", "rain"], ["lightning-rainy", "storm"], ["snowy", "snow"], ["fog", "fog"], ["windy", "partly"], ["exceptional", "exceptional"]];

describe("mothers-day-us on the calendar", () => {
  test("the second Sunday in May, one day: the research's sample dates, nothing the day before or after", () => {
    for (const [y, d] of [[2027, 9], [2028, 14], [2029, 13], [2030, 12], [2031, 11]]) {
      assert.deepEqual(beat(y, 5, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 5, d - 1), null, `${y}: no lead-up`);
      assert.equal(beat(y, 5, d + 1), null, `${y}: no afterglow`);
      assert.equal(beat(y, 5, d - 7), null, `${y}: not the first Sunday`);
    }
  });
  test("an American holiday, nationwide, through the card and switched off", () => {
    assert.deepEqual([S.name, S.cultures, S.region, S.since], ["Mother's Day", ["usa"], ["nationwide"], "0.3.4"]);
    const on = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(on("2027-05-09"), [ID, "day"]);
    assert.equal(on("2027-05-08"), null);
    assert.equal(on("2027-05-09", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("mothers-day-us: the day's story", () => {
  test("small hours, dawn, morning, afternoon, dusk, evening: still, finish, give, meal, shelf, shelf", () => {
    assert.deepEqual(scenes(), ["still", "finish", "give", "meal", "shelf", "shelf"]);
    assert.deepEqual([...new Set(scenes())], SCENE_NAMES);
    assert.equal(at({ phase: "night", rising: null }).scene, "shelf", "an unknown sun at night is the evening");
  });
  test("no weather changes which scene plays: every one has a scene at every time of day", () => {
    for (const [condition, family] of WEATHERS) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) assert.deepEqual(scenes({ condition, family, band }), scenes(), `${condition} ${band}`);
  });
  test("an entry plays the same story: the plan reads neither the date nor the holiday's id", () => {
    for (const [phase, rising] of CELLS) assert.deepEqual(at({ phase, rising, season: "another", show: ID, entry: "another" }), at({ phase, rising }));
  });
  test("the bunch comes under a coat in rain, storm and snow, and only then", () => {
    for (const [condition, family] of WEATHERS) assert.equal(at({ condition, family, phase: "afternoon" }).coat, ["rain", "storm", "snow"].includes(family), condition);
  });
  test("the table is in the garden only on a mild to hot clear or partly cloudy afternoon without wind", () => {
    const g = (o) => at({ phase: "afternoon", ...o }).garden;
    for (const band of ["mild", "warm", "hot"]) assert.equal(g({ band }), true, band);
    assert.equal(g({ family: "partly", condition: "partlycloudy" }), true);
    for (const band of ["freezing", "cold", "cool"]) assert.equal(g({ band }), false, band);
    for (const [condition, family] of WEATHERS.slice(2)) assert.equal(g({ condition, family }), false, condition);
    for (const phase of ["morning", "dusk", "night", "dawn"]) assert.equal(at({ phase }).garden, false, phase);
  });
  test("in wind the glass holds the card; the window shows the weather; the lamp is lit at dusk and in the evening only", () => {
    assert.equal(at({ condition: "windy", family: "partly" }).windy, true);
    assert.equal(at({ condition: "lightning", family: "storm" }).windy, true);
    assert.equal(at({}).windy, false);
    assert.deepEqual(WEATHERS.map(([condition, family]) => at({ condition, family }).sky), ["sun", "cloud", "cloud", "rain", "rain", "snow", "fog", "wind", "cloud"]);
    assert.equal(at({ phase: "night", rising: false }).sky, "night");
    assert.equal(at({ phase: "dawn" }).sky, "dusk");
    for (const [c, f] of WEATHERS) assert.ok(SKIES.includes(at({ condition: c, family: f }).sky));
    assert.deepEqual(CELLS.map(([phase, rising]) => at({ phase, rising }).lamp), [false, false, false, false, true, true]);
  });
});

describe("mothers-day-us: sprites and content", () => {
  test("every frame of a sprite is the same size; every letter is in the palette", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || MD_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([KID.length, MUM.length, GROWN.length, KIDSIT.length, TABLE.length, CARD.length], [9, 9, 8, 2, 3, 4]);
  });
  // A white head would be the carnation for a mother who has died: every
  // flower's colours are pinks and reds, and nothing pale is among them.
  const redness = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r > g + 40 && g < 180; };
  test("no white carnation: the head, the held flower, the one in the glass, the pinned one and the bunch are pink or red", () => {
    const heads = [HEAD, ART.flower.frames[0].slice(0, 6), ART.flowerred.frames[0].slice(0, 6), VASE.slice(0, 6), PIN.slice(0, 3), ART.pin.frames[0].slice(0, 3), BUNCH.slice(0, 6)];
    for (const h of heads) for (const ch of new Set(h.join(""))) if (ch !== "." && ch !== "e") assert.ok(redness(ART.flower.pal[ch]), `${ch} ${ART.flower.pal[ch]}`);
    for (const k of ["flower", "flowerred", "vase", "pin", "bunch"]) assert.equal(count(ART[k].frames[0], /[nwgx]/g), 0, `${k}: no white, cream or pale grey`);
  });
  test("no snow ever lands on a flower: only the people have a snow strip", () => {
    assert.deepEqual(Object.keys(ART).filter((k) => /Snow$/.test(k)).sort(), ["childSnow", "grownSnow", "motherSnow"]);
  });
  test("one single carnation, its head frilled, on a long thin stem", () => {
    const top = HEAD[0];
    assert.ok(count([top], /\.[pm]\./g) >= 2 && count([top], /\./g) >= 4, "a frilled edge");
    const stem = FLOWER.slice(HEAD.length);
    assert.ok(stem.length >= 2 * HEAD.length, "long: at least twice the head");
    assert.ok(stem.every((r) => r[4] === "e"), "one unbroken stem");
    assert.ok(stem.slice(1).every((r) => count([r], /[eG]/g) <= 2), "thin below the calyx");
    assert.ok(VASE.slice(0, 6).join() === HEAD.join(), "the same flower in the glass");
  });
  test("the card is a child's: it is drawn stage by stage, only a heart and a little stalk, no words", () => {
    const reds = CARD.map((g) => count(g, /r/g));
    assert.ok(reds[0] === 0 && reds[1] > 0 && reds[2] > reds[1], `${reds}`);
    assert.equal(reds[CARD_DONE], reds[2]);
    assert.ok(count(CARD[CARD_DONE], /e/g) > 0);
    for (const g of CARD) assert.ok(count(g, /[kwn]/g) === 0, "no writing");
  });
  test("a family at a table: three and an empty chair, then the flowers handed over, then all four; the carnation's place stays free in the middle", () => {
    assert.equal(SEATS.length, 4);
    const skin = (g, k) => count(g.slice(0, 10).map((r) => r.slice(SEATS[k].x, SEATS[k].x + 9)), /s/g);
    for (const k of [0, 1, 2]) assert.ok(skin(TABLE[SERVED], k) >= 10, `seat ${k}`);
    assert.equal(skin(TABLE[SERVED], 3), 0, "the chair is empty");
    assert.ok(skin(TABLE[SEATED], 3) >= 10, "and then taken");
    assert.equal(count(TABLE[SERVED], /m/g), 0, "no bunch before it arrives");
    assert.ok(count(TABLE[HANDED], /m/g) > 0 && count(TABLE[SEATED], /m/g) > 0, "the bunch on the table after");
    for (const g of TABLE) assert.equal(count(g.slice(0, 10).map((r) => r.slice(VASE_X, VASE_X + 9)), /[^.]/g) === 0 || g === TABLE[HANDED], true, "room for the glass");
    assert.ok(VASE_X > SEATS[0].x && VASE_X < SEATS[3].x, "in the middle");
  });
  test("nothing written, sold, religious or national", () => {
    const src = String(S.play) + Object.values(I).filter((v) => typeof v === "function").map(String).join("");
    assert.doesNotMatch(src, /fillText|ctx\.season|flag|cross|shop|price|restaurant|trophy/i);
    assert.ok(!Object.keys(ART).some((k) => /flag|shop|trophy|church/i.test(k)));
  });
});
