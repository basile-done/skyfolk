// Mother's Day: the one day on the calendar (the research's sample dates),
// the scene each time of day plays, what each weather changes, and the
// sprite and content rules (a single ruffled carnation on a long thin stem,
// pink or red and never white, no snow on a flower; a card with a drawn
// heart and no words; a family at a table; nothing that would tie the show
// to one country, so entries can play it).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "mothers-day-us";
const S = T.season(ID);
const I = S.internals;
const { ART, MD_PAL, SCENE_NAMES, SKIES, SEATS, plan, HEAD, FLOWER, VASE, PIN, BUNCH, CARD, CARD_DONE, HOLDS, TABLE, TABLE_SHORT, CUT, VASE_X, BUNCH_X, SERVED, HANDED, SEATED, KID, KIDSIT, MUM, GROWN, COATED, K, M, G, APART, FIT, pace, KIN, tableFrame, BESIDE, NEXT, roomFor } = I;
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
  test("in wind the glass holds the card; the lamp is lit at dusk and in the evening only; the card is blank until it is drawn", () => {
    assert.equal(at({ condition: "windy", family: "partly" }).windy, true);
    assert.equal(at({ condition: "lightning", family: "storm" }).windy, true);
    assert.equal(at({}).windy, false);
    assert.deepEqual(CELLS.map(([phase, rising]) => at({ phase, rising }).lamp), [false, false, false, false, true, true]);
    assert.deepEqual([at({ phase: "night", rising: true }).card, at({ phase: "dusk" }).card, at({ phase: "night", rising: false }).card], [0, CARD_DONE, CARD_DONE]);
  });
  test("the window shows the time of day and the weather: every phase in every weather has its picture", () => {
    const views = ["clear", "partly", "cloudy", "rain", "rain", "snow", "fog", "wind", "cloudy"];
    for (const [phase, time] of [["dawn", "low"], ["morning", "day"], ["afternoon", "day"], ["dusk", "low"], ["night", "night"]]) {
      assert.deepEqual(WEATHERS.map(([condition, family]) => at({ condition, family, phase }).sky), views.map((v) => `${time}-${v}`), phase);
    }
    for (const v of views) for (const t of ["day", "low", "night"]) assert.ok(SKIES.includes(`${t}-${v}`));
  });
  test("a dark pane at night in every weather; sun, moon and stars only in a clear or partly cloudy sky", () => {
    const light = (hex) => [1, 3, 5].reduce((n, i) => n + parseInt(hex.slice(i, i + 2), 16), 0) / 3;
    const pane = (name) => ART.window.frames[SKIES.indexOf(name)].slice(2, 14).map((r) => r.slice(3, 15));
    for (const name of SKIES) {
      const [t, v] = name.split("-"), g = pane(name), open = v === "clear" || v === "partly";
      const counts = {};
      for (const ch of g.join("").replace(/w/g, "")) counts[ch] = (counts[ch] || 0) + 1;
      const [bg] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      if (t === "night") assert.ok(light(MD_PAL[bg]) < 95, `${name}: the pane is dark (${bg})`);
      if (t === "day") assert.ok(light(MD_PAL[bg]) > 95, `${name}: the pane is light (${bg})`);
      assert.equal(count(g, /y/g) > 0, open, `${name}: sun or moon`);
    }
  });
  test("a covered or snowy sky is quiet: one bank of cloud, no white shapes between the glazing bars, a few pale flakes", () => {
    const panes = (name) => ART.window.frames[SKIES.indexOf(name)].slice(2, 14).map((r) => r.slice(3, 15));
    for (const t of ["day", "low", "night"]) {
      const bars = count(panes(`${t}-rain`), /[wn]/g); // drops are blue: the white is the bars'
      const g = panes(`${t}-cloudy`), cloud = t === "night" ? /x/ : /W/;
      assert.equal(count(g, /[wn]/g), bars, `${t}: no white cloud`);
      const rows = g.map((r, y) => (cloud.test(r) ? y : -1)).filter((y) => y >= 0);
      assert.ok(rows.length >= 2 && rows.every((y, i) => y === rows[0] + i), `${t}: one bank (rows ${rows})`);
      const above = panes(`${t}-snow`).slice(0, -2);
      assert.ok(count(above, /g/g) >= 3 && count(above, /g/g) <= 5 && above.every((r) => !/n/.test(r)), `${t}: a few pale flakes`);
    }
  });
  test("who looks at the shelf stands free of it and of the others, with room kept for each", () => {
    const w = (k) => 2 * (ART[k].frames[0][0].length + 2);
    assert.ok(BESIDE >= w("mother") / 2, "clear of the shelf");
    assert.ok(NEXT >= (w("mother") + w("child")) / 2, "the child clear of the mother");
    assert.deepEqual([roomFor(1), roomFor(2)], [BESIDE + 14, BESIDE + NEXT + 14], "and both on the card");
  });
  test("in a storm walkers hurry", () => {
    assert.ok(pace({ hurry: true }, 50).speed > 1.3 * pace({ hurry: false }, 50).speed);
  });
});

describe("mothers-day-us: sprites and content", () => {
  test("every frame of a sprite is the same size; every letter is in the palette", () => {
    for (const [k, v] of Object.entries(ART)) for (const f of v.frames) {
      assert.equal(f.length, v.frames[0].length, k);
      assert.ok(f.every((r) => r.length === v.frames[0][0].length), k);
      for (const ch of new Set(f.join(""))) assert.ok(ch === "." || MD_PAL[ch], `${k}: ${ch}`);
    }
    assert.deepEqual([KID.length, MUM.length, GROWN.length, KIDSIT.length, TABLE.length, TABLE_SHORT.length, CARD.length], [11, 12, 10, 3, 6, 3, 4]);
  });
  // A white head would be the carnation for a mother who has died: every
  // flower's colours are pinks and reds, and nothing pale is among them.
  const redness = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r > g + 70 && r > b + 25 && g < 160; };
  test("no white carnation: the head, the held flower, the one in the glass, the pinned one and the bunch are pink or red", () => {
    const heads = [HEAD, ART.flower.frames[0].slice(0, HEAD.length), VASE.slice(0, HEAD.length), PIN.slice(0, 3), ART.pin.frames[0].slice(0, 3), BUNCH.slice(0, 6)];
    for (const h of heads) for (const ch of new Set(h.join(""))) if (ch !== "." && ch !== "e") assert.ok(redness(ART.flower.pal[ch]), `${ch} ${ART.flower.pal[ch]}`);
    for (const k of ["flower", "vase", "pin", "bunch", "cover"]) assert.equal(count(ART[k].frames[0], /[nwgx]/g), 0, `${k}: no white, cream or pale grey`);
  });
  test("no snow ever lands on a flower: only the people have a snow strip", () => {
    assert.deepEqual(Object.keys(ART).filter((k) => /Snow$/.test(k)).sort(), ["childSnow", "coatedSnow", "grownSnow", "motherSnow"]);
  });
  test("one single carnation, its head frilled, on a long thin stem", () => {
    const w = HEAD.map((r) => count([r], /[^.]/g)), left = HEAD.map((r) => r.search(/[^.]/));
    assert.ok(count([HEAD[0]], /\.[pm]\./g) >= 2, "a frilled edge on top");
    assert.ok(Math.max(...w) > w[0] && Math.max(...w) > 1.5 * w[w.length - 1], "round: widest in the middle");
    assert.ok(left.filter((x, i) => i && Math.abs(x - left[i - 1]) === 1).length >= 4, "notched sides");
    const stem = FLOWER.slice(HEAD.length);
    assert.ok(stem.length >= 2 * HEAD.length, "long: at least twice the head");
    assert.ok(stem.every((r) => /[eG]/.test(r[5])), "one unbroken stem");
    assert.ok(stem.slice(2).every((r) => count([r], /[eG]/g) <= 2), "thin below the cup");
    assert.ok(VASE.slice(0, HEAD.length).join() === HEAD.join(), "the same flower in the glass");
    const glass = VASE.slice(-7);
    assert.ok(glass.length >= Math.max(...glass.map((r) => count([r], /[^.]/g))), "a narrow straight glass");
  });
  test("the card is a child's: it is drawn stage by stage, only a heart and a little stalk, no words", () => {
    const reds = CARD.map((g) => count(g, /r/g));
    assert.ok(reds[0] === 0 && reds[1] > 0 && reds[2] > reds[1], `${reds}`);
    assert.equal(reds[CARD_DONE], reds[2]);
    assert.ok(count(CARD[CARD_DONE], /e/g) > 0);
    for (const g of [...CARD, ART.held.frames[0]]) assert.ok(count(g, /[kwn]/g) === 0, "no writing");
    assert.ok(count(ART.held.frames[0], /r/g) > 10, "the heart shows on the card held out");
  });
  test("the child draws: the crayon's tip is on the card, the tip of the tongue is out", () => {
    for (const [i, g] of KIDSIT.entries()) {
      assert.ok(g.some((r) => r.slice(13).includes("r")), `frame ${i}: the crayon reaches the card`); // the card's left edge is the child's column 12
      assert.ok(count(g.slice(5, 8), /p/g) >= 2, `frame ${i}: the tongue`);
    }
    assert.ok(new Set(KIDSIT.map(String)).size === KIDSIT.length, "the hand moves");
  });
  // Nothing held, worn or handed over lies over a face (its skin, eyes and
  // mouth), the picture's outline included.
  const faceOf = (f) => { const y0 = f.findIndex((r) => /[^.]/.test(r)), F = []; for (let y = y0; y < y0 + 7; y++) [...f[y]].forEach((ch, x) => { if (/[skM]/.test(ch) && f[y].slice(0, x + 1).includes("s")) F.push([x, y]); }); return F; };
  const covers = (rows, ox, oy) => { const S = new Set(); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) S.add(`${x + ox + dx},${y + oy + dy}`); })); return S; };
  const USED = { childCard: [KID, [K.hold, K.carry, K.carry + 1]], childBack: null, childOut: [KID, [K.hold, K.pin, K.carry]], kneelCard: [MUM, [M.kneel, M.reach]], kneelFlower: [MUM, [M.reach]], kneelPin: [MUM, [M.kneel]], standCard: [MUM, [M.stand, M.take, M.carry]], standFlower: [MUM, [M.take, M.carry]], standPin: [MUM, [M.stand, 0]], grownBunch: [GROWN, [G.hold, G.carry]], grownCover: [COATED, [G.hold, G.carry, G.carry + 1]], motherBunch: [MUM, [M.take, M.carry]] };
  test("faces stay free: nothing held or worn lies over the face of who has it", () => {
    assert.deepEqual(Object.keys(HOLDS).sort(), Object.keys(USED).sort());
    for (const [how, use] of Object.entries(USED)) {
      if (!use) { assert.equal(HOLDS[how][4], true, `${how}: behind the body`); continue; }
      const [sp, hand, grip] = HOLDS[how], C = covers(ART[sp].frames[0], hand[0] - grip[0], hand[1] - grip[1]);
      for (const i of use[1]) assert.deepEqual(faceOf(use[0][i]).filter(([x, y]) => C.has(`${x},${y}`)), [], `${how}, frame ${i}`);
    }
  });
  test("faces stay free as things change hands, and beside the umbrella's shaft", () => {
    // px from the giver's centre; the mother stands APART px on and faces back
    const w = (f) => 2 * (f[0][0].length + 2), right = (x, f) => 2 * (x + 2) - w(f) / 2;
    const mumFace = APART - Math.max(...faceOf(MUM[M.reach]).map(([x]) => right(x, MUM)));
    for (const how of ["childCard", "childOut"]) {
      const [sp, hand, grip] = HOLDS[how], rows = how === "childOut" ? FLOWER.slice(HEAD.length) : ART[sp].frames[0]; // the bloom is over their heads
      const edge = Math.max(...rows.flatMap((r) => [...r].map((ch, x) => (ch === "." ? -99 : right(x + hand[0] - grip[0], KID)))));
      assert.ok(edge + 2 <= mumFace, `${how}: ${edge} px, her face from ${mumFace}`);
    }
    const [, h, gr] = HOLDS.childOut;
    assert.ok(h[1] - gr[1] + HEAD.length <= 0, "the bloom is held over the child's head");
    for (const [who, F] of [["child", KID], ["mother", MUM]]) {
      const shaft = FIT[who].umbrella[0] / 2 + 8, face = Math.min(...faceOf(F[6]).map(([x]) => x));
      assert.ok(shaft + 1 < face, `${who}: the shaft at ${shaft}, the face from ${face}`);
    }
  });
  test("under the raincoat only the flowers' tips show, and the face is free", () => {
    const g = ART.cover.frames[0], bloom = g.slice(0, 3).join("");
    assert.ok(/m/.test(bloom) && /r/.test(bloom), "pink and red tips");
    assert.equal(count(g.slice(3), /[pmtrd]/g), 0, "the rest is covered");
    for (const f of COATED) assert.ok(count(f.slice(0, 7), /E/g) > 20 && count(f.slice(0, 7), /s/g) >= 10, "a hood round a face");
  });
  test("a family at a table: three and an empty chair, then the flowers handed over, then all four; the carnation's place stays free in the middle", () => {
    assert.equal(SEATS.length, 4);
    assert.deepEqual(SEATS.map((q) => q.who), ["other", "child", "grown", "mother"], "the mother at the end where the flowers arrive");
    for (const [T, cut] of [[TABLE, 0], [TABLE_SHORT, CUT]]) {
      const cell = (g, x, n) => g.slice(0, 10).map((r) => r.slice(Math.max(0, x - cut), Math.max(0, x - cut + n))), skin = (g, k) => count(cell(g, SEATS[k].x, 9), /s/g);
      const here = cut ? [1, 3] : [0, 1, 3];
      for (const k of here) for (const g of T) assert.ok(skin(g, k) >= 10, `seat ${k}: the face is free in every frame`);
      assert.equal(skin(T[SERVED], 2), 0, "the chair is empty");
      assert.equal(skin(T[HANDED], 2), 0, "and still while the flowers are given");
      assert.ok(skin(T[SEATED], 2) >= 10, "and then taken");
      assert.equal(count(T[SERVED], /m/g), 0, "no bunch before it arrives");
      for (const g of [T[HANDED], T[SEATED]]) assert.ok(count(cell(g, BUNCH_X, 11), /m/g) > 0, "the bunch beside her after");
      for (const g of T) assert.equal(count(cell(g, VASE_X, 11), /[^.]/g), 0, "room for the glass");
    }
    // nothing fixes who is in the family: the seat at the far end changes
    assert.deepEqual(KIN.map((q) => [q.who, q.x]), [["other", SEATS[0].x], ["other", SEATS[0].x]]);
    for (const f of [SERVED, HANDED, SEATED]) {
      const [a, b] = [0, 1].map((kin) => TABLE[tableFrame({ v: 0, kin, f })]);
      assert.notDeepEqual(a.map((r) => r.slice(0, 10)), b.map((r) => r.slice(0, 10)), `frame ${f}: another one there`);
      assert.deepEqual(a.map((r) => r.slice(11)), b.map((r) => r.slice(11)), `frame ${f}: the others the same`);
      assert.equal(tableFrame({ v: 2, kin: 1, f }), f, "the short table has no such seat");
    }
    assert.ok(VASE_X > SEATS[0].x && VASE_X < SEATS[3].x, "in the middle");
  });
  test("nothing written, sold, religious or national", () => {
    const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, "").replace(/ \/\/ .*$/gm, "");
    assert.ok(src.includes("async function give"), "the scenes are read");
    assert.doesNotMatch(src, /fillText|<text|flag|cross\b|church|shop|price|restaurant|trophy/i);
    // an entry on another date plays it: nothing asks for the holiday's id or its date
    assert.doesNotMatch(src, /\.(season|entry|date|variant)\b/);
    assert.equal(src.split(ID).length - 1, 1, "its id stands only in defineSeason");
    assert.ok(!Object.keys(ART).some((k) => /flag|shop|trophy|church/i.test(k)));
  });
});
