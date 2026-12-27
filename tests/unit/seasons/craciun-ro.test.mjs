// Crăciun: the window on the calendar (lead-up 21–23 Dec, the four main days
// 24–27 Dec, no afterglow), the story by day and phase (plan: the getting
// ready, the carollers of the eve, Moș Crăciun's night, the presents, the
// Steaua, little Ștefan), the looks by weather and the sprite data (Moș
// Crăciun, the sleigh, the children, the Steaua with its small picture, the
// fir, the tree, what the cards get).
import { test, describe, after } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const { looks, PAL, UMBRELLA, SF } = T;
const XMAS = T.season("craciun-ro");
const { SANTA, UPPER, UPPER_B, PASS, SANTA_RIDER, SLEIGH_GIFTS, overlay, SNOW_ON, SHADES } = XMAS.internals;
const K = T.TOOLKIT; // the helper families' pure parts (tree, sleigh)
const I = XMAS.internals;
const TZ0 = process.env.TZ;
after(() => { if (TZ0 === undefined) delete process.env.TZ; else process.env.TZ = TZ0; });
// The beat on a local date, Christmas alone (other holidays may border it;
// the overlap rules are tested in calendar.test.mjs).
const beat = (d) => { const b = T.resolveDate(T.DAY.of(d), [XMAS]); return b && [b.id, b.part, b.dayIndex]; };

describe("Christmas on the calendar: lead-up 21–23 Dec, the days 24–27 Dec, no afterglow", () => {
  const WANT = { 19: null, 20: null, 21: ["lead", 0], 22: ["lead", 1], 23: ["lead", 2], 24: ["day", 0], 25: ["day", 1], 26: ["day", 2], 27: ["day", 3], 28: null, 29: null, 30: null, 31: null };
  test("every date from 19 to 31 Dec, 2026 to 2040: four main days, and the 28th is an ordinary day", () => {
    for (let y = 2026; y <= 2040; y++) for (const [d, w] of Object.entries(WANT)) assert.deepEqual(beat(new Date(y, 11, +d, 12)), w && ["craciun-ro", ...w], `${y}-12-${d}`);
    assert.equal(beat(new Date(2027, 0, 1, 12)), null, "1 Jan");
    assert.equal(beat(new Date(2026, 10, 25, 12)), null, "25 Nov");
  });
  test("the lead-up counts down to the eve; four days in the day part", () => {
    const b = T.resolveDate(T.DAY.of(new Date(2026, 11, 22)), [XMAS]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [3, 2, 0]);
    const a = T.resolveDate(T.DAY.of(new Date(2026, 11, 27)), [XMAS]);
    assert.deepEqual([a.part, a.partDays, a.dayIndex, a.daysFromDay], ["day", 4, 3, 0]);
  });
  test("around midnight", () => {
    assert.equal(beat(new Date(2026, 11, 20, 23, 59, 59, 999)), null);
    assert.deepEqual(beat(new Date(2026, 11, 21, 0, 0, 0, 0)), ["craciun-ro", "lead", 0]);
    assert.deepEqual(beat(new Date(2026, 11, 27, 23, 59, 59, 999)), ["craciun-ro", "day", 3]);
    assert.equal(beat(new Date(2026, 11, 28, 0, 0, 0, 0)), null);
  });
  test("the local date, not UTC: 21 Dec 00:30 in UTC+14 is still 20 Dec in UTC", () => {
    process.env.TZ = "Pacific/Kiritimati"; // UTC+14
    try {
      const d = new Date(2026, 11, 21, 0, 30);
      assert.equal(d.getUTCDate(), 20);
      assert.deepEqual(beat(d), ["craciun-ro", "lead", 0]);
    } finally {
      process.env.TZ = TZ0 || "UTC";
    }
  });
  test("seasonal_preview craciun-ro:lead:1 etc. pick that beat; plain craciun-ro uses the date if in the window, else the day; no afterglow to pick", () => {
    const pick = (pv, date) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: date ? { date } : undefined })); return b && [b.part, b.dayIndex, b.daysToDay]; };
    assert.deepEqual(pick("craciun-ro:lead:1", "2026-07-01"), ["lead", 1, 2]);
    assert.deepEqual(pick("craciun-ro:lead:9", "2026-07-01"), ["lead", 2, 1], "index clamped to the part");
    assert.deepEqual(pick("craciun-ro:day:3", "2026-12-22"), ["day", 3, 0]);
    assert.deepEqual(pick("craciun-ro", "2026-12-27"), ["day", 3, 0]);
    assert.deepEqual(pick("craciun-ro", "2026-07-01"), ["day", 0, 0]);
    assert.equal(pick("craciun-ro:feast", "2026-12-25"), null, "unknown part: nothing");
  });
  test("snow caps only in snow", () => {
    assert.equal(XMAS.snowCaps, true);
    assert.equal(XMAS.caps({ family: "snow" }), true);
    for (const f of ["clear", "partly", "cloudy", "rain", "storm", "fog", "exceptional"]) assert.equal(XMAS.caps({ family: f }), false, f);
  });
});

describe("sprite data", () => {
  const PALETTE = new Set([".", ...Object.keys(PAL)]);
  const grid = (frame, rows, cols, name) => {
    assert.equal(frame.length, rows, `${name}: ${rows} rows`);
    for (const [i, row] of frame.entries()) {
      assert.equal(row.length, cols, `${name} row ${i}: ${cols} wide`);
      for (const ch of row) assert.ok(PALETTE.has(ch), `${name} row ${i}: "${ch}" is not in the palette`);
    }
  };
  test("palette: valid colours, outline colour present", () => {
    for (const [k, v] of Object.entries(PAL)) {
      assert.equal(k.length, 1);
      assert.match(v, /^#[0-9a-f]{6}$/i, k);
    }
    assert.ok(PAL.o, "o is the outline colour paint() adds");
    assert.equal(PAL["."], undefined, ". is transparent");
  });
  test("Santa: 6 frames of 14 × 17 (walk 1–4, jump, slip)", () => {
    assert.equal(SANTA.length, 6);
    SANTA.forEach((f, i) => grid(f, 17, 14, `SANTA[${i}]`));
    grid(UPPER, 13, 14, "UPPER");
    grid(UPPER_B, 13, 14, "UPPER_B");
    grid(PASS, 4, 14, "PASS");
    // the passing frames (1, 3) ride 1 px higher: no blank top row
    assert.notEqual(SANTA[1][0], ".".repeat(14));
    assert.equal(SANTA[0][0], ".".repeat(14));
  });
  test("overlays: snow and sunglasses on the outlined 16 × 19 grid, bobbing with the walk", () => {
    for (const [name, rows] of [["snow", SNOW_ON], ["shades", SHADES]]) {
      for (const r of Object.values(rows)) assert.equal(r.length, 14, name);
      const o = overlay(rows);
      assert.equal(o.length, 6);
      o.forEach((f, i) => grid(f, 19, 16, `${name}[${i}]`));
      assert.deepEqual(o[0], o[2]);
      assert.deepEqual(o[1], o[3]);
      assert.notDeepEqual(o[0], o[1], "the passing frames sit 1 px higher");
    }
  });
  test("umbrella 17 × 17 with the shaft in column 8", () => {
    grid(UMBRELLA, 17, 17, "UMBRELLA");
    for (const row of UMBRELLA.slice(6)) assert.equal(row[8], "k");
  });
  test("the sleigh (the sleigh family's) with Santa in its seat: 2 gallop frames of 48 × 13, no red noses", () => {
    assert.ok(SANTA_RIDER.length <= 7 && SANTA_RIDER.every((r) => r.length <= 10), "the family's rider: up to 7 × 10");
    for (const r of SANTA_RIDER) for (const ch of r) assert.ok(PALETTE.has(ch), `rider: "${ch}"`);
    const f = K.sleighFrames({ rider: SANTA_RIDER });
    assert.equal(f.frames.length, 2);
    for (const g of f.frames) { assert.equal(g.length, 13); assert.ok(g.every((r) => r.length === 48)); }
    assert.ok(f.frames[0].slice(2, 7).some((r) => r.slice(2, 12).includes("s")), "Santa's face over the sleigh's side");
    for (const g of f.frames) for (const row of g) assert.ok(!/[rd]/.test(row.slice(16)), "no red on the reindeer");
  });
  test("the gifts the sleigh drops: the tree family's 7 × 7 boxes in three colourways of palette letters", () => {
    assert.equal(SLEIGH_GIFTS.length, 3);
    for (const [box, ribbon] of SLEIGH_GIFTS) {
      assert.ok(PALETTE.has(box) && PALETTE.has(ribbon));
      const [g] = K.treeGiftFrames(box, ribbon).frames;
      grid(g, 7, 7, `gift ${box}/${ribbon}`);
      assert.ok(g.join("").includes(box) && g.join("").includes(ribbon));
    }
  });
});

// ---- the Romanian Christmas story
// A context for plan(): part, dayIndex, phase and rising (the sun on its way
// up; at night false is the evening, true the small hours, null unknown).
const at = (part, dayIndex, phase = "afternoon", rising = phase === "dawn" || phase === "morning") => ({
  part, dayIndex, daysToDay: part === "lead" ? 3 - dayIndex : 0, daysFromDay: 0,
  phase, rising, family: "clear", band: "cold", date: new Date(2026, 11, 21 + (part === "lead" ? dayIndex : 3 + dayIndex), 12),
});
const TIMES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]];
const every = (part, i) => TIMES.map(([phase, rising]) => I.plan(at(part, i, phase, rising)));

describe("the story: which show on which day (plan)", () => {
  test("21–23 Dec: getting ready, at any hour: the fir carried home, then the baking; no carollers, no star, no tree yet", () => {
    for (const [i, show] of [[0, "fir"], [1, "baking"], [2, "baking"]]) for (const p of every("lead", i)) {
      assert.equal(p.show, show, `${21 + i} Dec`);
      assert.equal(p.tree, null, "the tree goes up on the 24th");
      assert.equal(p.fir, i > 0, "the fir lies tied up once it is home");
      assert.ok(!(p.team || []).some((w) => ["star", "singer", "lad"].includes(w)), "nobody carols");
    }
    assert.deepEqual([I.plan(at("lead", 1)).load, I.plan(at("lead", 2)).load], ["tray", "loaves"]);
  });
  test("24 Dec: the carollers from the small hours to dusk, without the star; the tree goes up and is dressed hour by hour", () => {
    const want = [[["night", true], 0], [["dawn", true], 0], [["morning", true], 1], [["afternoon", false], 2], [["dusk", false], 3]];
    let cards = 0;
    for (const [[phase, rising], tree] of want) {
      const p = I.plan(at("day", 0, phase, rising));
      assert.deepEqual([p.show, p.tree], ["carols", tree], phase);
      assert.ok(!p.team.includes("star"), "the star waits for Christmas Day");
      assert.ok(p.kinds.every((k) => ["covrig", "apple", "nuts"].includes(I.REWARD_KINDS[k])), "covrigi, apples, nuts");
      assert.ok(p.rewards >= cards, "never fewer cards than before");
      cards = p.rewards;
    }
  });
  test("Moș Crăciun only in the night of 24 to 25 Dec: the evening of the 24th (presents left) and the small hours of the 25th", () => {
    const seen = [];
    for (const part of ["lead", "day"]) for (let i = 0; i < (part === "lead" ? 3 : 4); i++) for (const [phase, rising] of TIMES) {
      if (I.plan(at(part, i, phase, rising)).show === "santa") seen.push([part, i, phase, rising]);
    }
    assert.deepEqual(seen, [["day", 0, "night", false], ["day", 0, "night", null], ["day", 1, "night", true]]);
    assert.equal(I.plan(at("day", 0, "night", false)).gifts, "left");
    assert.equal(I.plan(at("day", 1, "night", true)).gifts, "now");
  });
  test("25 Dec: the presents found at dawn and in the morning, the Steaua from the afternoon on", () => {
    assert.deepEqual(TIMES.slice(1).map(([phase, rising]) => I.plan(at("day", 1, phase, rising)).show), ["presents", "presents", "star", "star", "star", "star"]);
    assert.equal(I.plan(at("day", 1, "morning")).gifts, "now", "still wrapped");
    assert.deepEqual([I.plan(at("day", 1)).wraps, I.plan(at("day", 1)).gifts], [true, undefined], "opened by the afternoon");
    assert.ok(I.GIFTS.length === 9 && I.GIFTS.every((r) => r.length === 16), "the gift pile is 16 x 9");
  });
  test("25, 26, 27 Dec: the star group grows: a singer, a drum, a bell; the third day is little Ștefan's; no goat and no bear on any day", () => {
    assert.deepEqual([1, 2, 3].map((i) => I.plan(at("day", i)).team), [["star", "singer"], ["star", "singer", "drum"], ["star", "singer", "bell", "drum"]]);
    for (const [i, show] of [[2, "star"], [3, "stefan"]]) for (const p of every("day", i)) {
      assert.equal(p.show, show, `day ${i}`);
      assert.equal(p.tree, 3);
      assert.equal(p.team[0], "star", "the star-bearer leads, so the one who slips is never the star's");
    }
    assert.deepEqual([I.plan(at("day", 2)).wraps, I.plan(at("day", 3)).wraps], [true, false]);
    assert.deepEqual(Object.keys(XMAS.art).filter((k) => /capra|ursul/i.test(k)), []);
  });
  test("looks: snow on every hat, umbrellas for the free hands, a plastic cover on the star in the rain", () => {
    const look = (family) => looks({ family, band: "cold", phase: "afternoon" }), all = Object.keys(I.KIDS);
    for (const who of all) {
      assert.equal(I.dressFor(who, look("snow")).key, `${who}Snow`);
      assert.equal(I.dressFor(who, look("clear")).key, who);
      assert.ok(XMAS.art[`${who}Snow`] && XMAS.art[who], `${who}: plain and snowy sprites`);
    }
    for (const f of ["rain", "storm"]) {
      assert.deepEqual(all.filter((w) => I.dressFor(w, look(f)).umbrella), ["lad", "kid1", "kid2", "singer", "drum"], f);
      assert.equal(I.dressFor("star", look(f)).star, "steauaWet", f);
    }
    assert.equal(I.dressFor("star", look("snow")).star, "steaua");
    assert.equal(I.dressFor("kid1", look("clear")).star, null);
  });
  test("the troupe walks side by side, each a little overlapping the one ahead, always on the card", () => {
    assert.deepEqual(I.spacing([28, 28, 28]), [0, 24, 48]);
    assert.deepEqual(I.spacing([44, 36, 32]), [0, 36, 66]);
    const g = { c: { l: 100, r: 300 } };
    assert.equal(I.slot(g, 200, 24, 1), 176);
    assert.equal(I.slot(g, 200, 24, -1), 224);
    assert.equal(I.slot(g, 130, 48, 1), 122, "kept on the card (PAD from its edge)");
    assert.equal(I.slot(g, 290, 0, 1), 278);
  });
});

describe("sprite data of the Romanian Christmas", () => {
  const ok = new Set([".", ...Object.keys(I.XM_PAL)]);
  const grid = (frame, rows, cols, name) => {
    assert.equal(frame.length, rows, `${name}: ${rows} rows`);
    for (const [i, row] of frame.entries()) {
      assert.equal(row.length, cols, `${name} row ${i}: ${cols} wide`);
      for (const ch of row) assert.ok(ok.has(ch), `${name} row ${i}: "${ch}" is not in the palette`);
    }
  };
  const frames = (name) => XMAS.art[name].frames;
  test("the palette adds only valid colours and keeps the shared ones", () => {
    for (const [k, v] of Object.entries(I.XM_PAL)) { assert.equal(k.length, 1); assert.match(v, /^#[0-9a-f]{6}$/i, k); }
    for (const [k, v] of Object.entries(PAL)) assert.equal(I.XM_PAL[k], v, `shared colour ${k}`);
  });
  test("children: 8 frames of 12 × 15 (walk 1–4, jump, slip, stand, sing), smaller than Moș Crăciun; the singing frame opens the mouth; who holds something swings no arm", () => {
    for (const who of Object.keys(I.KIDS).filter((k) => k !== "drum")) for (const k of [who, `${who}Snow`]) {
      const f = frames(k);
      assert.equal(f.length, 8, k);
      f.forEach((fr, i) => grid(fr, 15, 12, `${k}[${i}]`));
      assert.ok(f[0].length < SANTA[0].length, "shorter than Moș Crăciun");
      assert.equal(f[6].filter((r, i) => r !== f[7][i]).length, 1, `${k}: only the mouth moves`);
      const swings = f[0].slice(0, 12).join() !== f[2].slice(0, 12).join();
      assert.equal(swings, !I.KIDS[who].still, `${k}: arms`);
    }
    assert.ok(frames("kid1Snow")[0][1].includes("n"), "snow on the hat");
  });
  test("a paper crown on the children of the star, and only on them", () => {
    const crowned = Object.keys(I.KIDS).filter((k) => /y..y..y/.test(frames(k)[6][1]));
    assert.deepEqual(crowned, ["star", "singer", "drum", "bell"]);
  });
  test("the cut fir: tied up on its card, carried by two children (one actor of 6 frames, 30 × 15), snow on it in snow", () => {
    grid(I.FIR_TIED, 6, 26, "FIR_TIED");
    for (const k of ["firPair", "firPairSnow"]) { assert.equal(frames(k).length, 6); frames(k).forEach((f, i) => grid(f, 15, 30, `${k}[${i}]`)); }
    assert.ok(frames("firPair").every((f) => f.join("").includes("eej")));
    assert.ok(frames("firTiedSnow")[0].join("").includes("n"));
  });
  test("what they hold has a sprite and a place in the hands", () => {
    for (const k of Object.keys(I.HOLD)) grid(frames(k)[0], frames(k)[0].length, frames(k)[0][0].length, k);
    for (const t of Object.values(I.TOYS)) assert.ok(I.HOLD[t]);
  });
  test("the drummer: 8 frames of 15 × 15 with the drum; frames 6 / 7 lift and beat the stick", () => {
    for (const k of ["drum", "drumSnow"]) {
      frames(k).forEach((fr, i) => grid(fr, 15, 15, `${k}[${i}]`));
      assert.notDeepEqual(frames(k)[6], frames(k)[7]);
    }
    assert.ok(frames("drum").every((f) => f.some((r) => r.includes("nnnnn"))), "the drum skin in every frame");
  });
  test("the Steaua: 13 × 24, an eight-pointed star on a pole whose foot is in the child's hand; the wet one only adds the cover", () => {
    grid(I.STEAUA, 24, 13, "STEAUA");
    grid(I.STEAUA_WET, 24, 13, "STEAUA_WET");
    const [fx, fy] = I.STAR_FOOT;
    assert.equal(I.STEAUA[fy][fx], "b", "pole foot");
    for (let y = 13; y < 24; y++) assert.equal(I.STEAUA[y][fx], "b", `pole row ${y}`);
    I.STEAUA.forEach((row, y) => [...row].forEach((ch, x) => assert.ok(I.STEAUA_WET[y][x] === ch || (ch === "." && I.STEAUA_WET[y][x] === "t"), `${x},${y}`)));
    assert.ok(I.STEAUA_WET.join("").includes("t"));
    // the foot lands on the front hand (10, 7 of the upper body; row 8 of a still frame) of the 12 × 15 child
    assert.equal(I.STAR_AT[0] + (fx + 1) * 2, (10 + 1) * 2);
    assert.ok(Math.abs(I.STAR_AT[1] + (fy + 1) * 2 - (8 + 1) * 2) <= 2);
  });
  test("the Steaua's middle: a small picture too small to read, a gold frame round one dot of colour, inside the red ring", () => {
    const mid = I.STEAUA.slice(5, 8).map((r) => r.slice(5, 8));
    assert.deepEqual(mid, ["hhh", "huh", "hhh"]);
    assert.notEqual(I.XM_PAL.h, I.XM_PAL.y || "#f2c443", "the frame's gold is not the star's yellow");
    for (const y of [4, 8]) assert.equal(I.STEAUA[y].slice(4, 9), "rrrrr", "the ring above and below");
    for (const y of [5, 6, 7]) assert.deepEqual([I.STEAUA[y][4], I.STEAUA[y][8]], ["r", "r"], "the ring at the sides");
    // nothing but the frame and the dot: no figure, no scene
    const star = I.STEAUA.slice(0, 13).join("");
    assert.equal(star.split("u").length - 1, 1);
    assert.equal(star.split("h").length - 1, 8);
    assert.match(star, /^[.yrhu]*$/, "the star: its points, its ring and the picture");
  });
  test("the tree (the tree family's fir): 8 frames of 15 × 21 (bare, lights, baubles, star; two twinkle frames each), dressed in the show's colours", () => {
    const F = K.treeFrames(I.XM_TREE), T8 = F.frames, has = (f, chars) => f.join("").split("").some((c) => chars.includes(c));
    assert.equal(T8.length, 2 * K.TREE_STAGES);
    for (const f of [...T8, ...F.snow]) { assert.equal(f.length, 21); assert.ok(f.every((r) => r.length === 15)); }
    assert.deepEqual(T8[0], T8[1], "bare: nothing twinkles");
    assert.ok(!has(T8[0], "yrvi"), "bare: no lights");
    for (let s = 1; s < 4; s++) assert.notDeepEqual(T8[2 * s], T8[2 * s + 1], `stage ${s} twinkles`);
    for (let s = 0; s < 3; s++) assert.equal(T8[2 * s].slice(0, 3).join("").replace(/\./g, ""), "", `stage ${s}: no star on top`);
    assert.ok(T8[6][0].includes("y"), "the star on top at the end");
    assert.deepEqual(K.TREE_BAUBLE_AT.map(([x, y]) => T8[4][y][x]), ["d", "u", "d", "u", "c", "c"], "the baubles as the show had them");
    for (const [x, y] of K.TREE_LIGHT_AT) assert.ok("yrvi".includes(T8[2][y][x]), `light ${x},${y}`);
    assert.ok(F.snow[0].join("").includes("n") && !T8[0].join("").includes("n"), "snow on the branches only in snow");
  });
  test("small things: rewards 9 × 7 (covrig, apple, nuts, cozonac), the pile of presents 16 × 9, the wrappings (the tree family's) in palette letters, notes", () => {
    I.REWARDS.forEach((f, i) => grid(f, 7, 9, `reward ${I.REWARD_KINDS[i]}`));
    assert.deepEqual(I.REWARD_KINDS, ["covrig", "apple", "nuts", "cozonac"]);
    grid(I.GIFTS, 9, 16, "GIFTS");
    assert.ok(I.WRAP_COLOURS.length <= 3 && I.WRAP_COLOURS.every((c) => c.length === 5 && c.every((x) => ok.has(x))), "up to three colourways of five letters");
    const W = K.treeWrapFrames(I.WRAP_COLOURS).frames;
    assert.equal(W.length, I.WRAP_COLOURS.length);
    W.forEach((f, i) => { assert.equal(f.length, 5, `wraps ${i}`); assert.ok(f.every((r) => r.length === 16)); });
    grid(frames("note1")[0], 5, 5, "note1");
    grid(frames("note2")[0], 5, 7, "note2");
  });
  test("no show-local copy of a family's picture: the sleigh, the far sleigh, the fir and the wrappings come from the families", () => {
    for (const k of ["sleigh", "sleighFar", "gift0", "gift1", "gift2", "tree", "treeSnow", "wraps"]) assert.equal(XMAS.art[k], undefined, k);
  });
});
