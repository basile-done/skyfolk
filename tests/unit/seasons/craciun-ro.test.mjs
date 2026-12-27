// Christmas: the three-part window on the calendar, the story by part and
// day (plan: carollers, Santa's night and day, the dancers), Santa's looks by
// weather (the shared LOOKS table) and the sprite data (Santa, the sleigh,
// the carollers and the Steaua with its small picture, Capra, Ursul, the tree, the rewards).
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

describe("Christmas on the calendar: lead-up 21–23 Dec, the days 24–25 Dec, afterglow 26–28 Dec", () => {
  test("every date from 19 Dec to 1 Jan", () => {
    const want = { 19: null, 20: null, 21: ["craciun-ro", "lead", 0], 22: ["craciun-ro", "lead", 1], 23: ["craciun-ro", "lead", 2], 24: ["craciun-ro", "day", 0],
      25: ["craciun-ro", "day", 1], 26: ["craciun-ro", "after", 0], 27: ["craciun-ro", "after", 1], 28: ["craciun-ro", "after", 2], 29: null, 30: null, 31: null };
    for (const [d, w] of Object.entries(want)) assert.deepEqual(beat(new Date(2026, 11, +d, 12)), w, `${d} Dec`);
    assert.equal(beat(new Date(2027, 0, 1, 12)), null, "1 Jan");
    assert.equal(beat(new Date(2026, 10, 25, 12)), null, "25 Nov");
    assert.equal(beat(new Date(2027, 0, 25, 12)), null, "25 Jan");
  });
  test("lead-up counts down to the day; the afterglow counts from it", () => {
    const b = T.resolveDate(T.DAY.of(new Date(2026, 11, 22)), [XMAS]);
    assert.deepEqual([b.partDays, b.daysToDay, b.daysFromDay], [3, 2, 0]);
    const a = T.resolveDate(T.DAY.of(new Date(2026, 11, 28)), [XMAS]);
    assert.deepEqual([a.partDays, a.daysToDay, a.daysFromDay], [3, 0, 3]);
  });
  test("around midnight", () => {
    assert.equal(beat(new Date(2026, 11, 20, 23, 59, 59, 999)), null);
    assert.deepEqual(beat(new Date(2026, 11, 21, 0, 0, 0, 0)), ["craciun-ro", "lead", 0]);
    assert.deepEqual(beat(new Date(2026, 11, 28, 23, 59, 59, 999)), ["craciun-ro", "after", 2]);
    assert.equal(beat(new Date(2026, 11, 29, 0, 0, 0, 0)), null);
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
  test("every year: same window (2026–2040)", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(new Date(y, 11, 20, 12)), null, `${y}-12-20`);
      assert.deepEqual(beat(new Date(y, 11, 25, 12)), ["craciun-ro", "day", 1], `${y}-12-25`);
      assert.equal(beat(new Date(y, 11, 29, 12)), null, `${y}-12-29`);
    }
  });
  test("seasonal_preview craciun-ro:lead:1 etc. pick that beat; plain craciun-ro uses the date if in the window, else the day", () => {
    const pick = (pv, date) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: date ? { date } : undefined })); return b && [b.part, b.dayIndex, b.daysToDay]; };
    assert.deepEqual(pick("craciun-ro:lead:1", "2026-07-01"), ["lead", 1, 2]);
    assert.deepEqual(pick("craciun-ro:lead:9", "2026-07-01"), ["lead", 2, 1], "index clamped to the part");
    assert.deepEqual(pick("craciun-ro:after", "2026-12-22"), ["after", 0, 0]);
    assert.deepEqual(pick("craciun-ro", "2026-12-27"), ["after", 1, 0]);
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
// A context for plan(): part, dayIndex (and daysFromDay after), phase and
// rising (the sun on its way up; at night false is the evening, true the
// small hours, null unknown). Dawn and morning rise, afternoon and dusk set.
const at = (part, dayIndex, phase = "afternoon", rising = phase === "dawn" || phase === "morning") => ({
  part, dayIndex, daysToDay: part === "lead" ? 3 - dayIndex : 0, daysFromDay: part === "after" ? dayIndex + 1 : 0,
  phase, rising, family: "clear", band: "cold", date: new Date(2026, 11, 21 + (part === "lead" ? dayIndex : part === "day" ? 3 + dayIndex : 5 + dayIndex), 12),
});

describe("the story: which show on which day (plan)", () => {
  test("21–24 Dec by day (the lead-up, then the first main day): the carollers, a bigger group and more rewarded cards each day; the tree a step further", () => {
    const want = [[["star"], 0, 1], [["star", "kid1"], 1, 2], [["star", "kid1", "kid2"], 2, 2], [["star", "kid1", "kid2"], 3, 2]];
    want.forEach(([team, stage, stops], i) => {
      const p = I.plan(i < 3 ? at("lead", i) : at("day", 0));
      assert.equal(p.show, "carols", `${21 + i} Dec`);
      assert.deepEqual(p.team, team, `${21 + i} Dec: the troupe`);
      assert.equal(p.tree, stage, `${21 + i} Dec: the tree's stage`);
      assert.equal(p.rewards, i, `${21 + i} Dec: cards rewarded on earlier days`);
      assert.equal(p.stops, stops, `${21 + i} Dec: songs per pass`);
      assert.equal(p.team[0], "star", "the star-bearer leads");
    });
  });
  test("24 Dec from dusk is Santa's night (by the finished tree); the small hours' night is still the carollers'", () => {
    for (const [phase, rising] of [["dusk", false], ["night", false], ["night", null]]) {
      const p = I.plan(at("day", 0, phase, rising));
      assert.deepEqual([p.show, p.tree, p.rewards], ["santa", 3, 3], `${phase}, rising ${rising}`);
    }
    for (const [phase, rising] of [["night", true], ["dawn", true], ["morning", true], ["afternoon", false]]) assert.equal(I.plan(at("day", 0, phase, rising)).show, "carols", `${phase}, rising ${rising}`);
    for (let i = 0; i < 3; i++) assert.equal(I.plan(at("lead", i, "dusk")).show, "carols", `lead ${i} at dusk: carollers`);
    for (const rising of [true, false, null]) assert.equal(I.santaNight({ ...at("day", 0, "night", rising), date: new Date(2026, 11, 24, rising ? 22 : 3) }), rising !== true, "the clock's hour plays no part");
  });
  test("25 Dec: Santa and the sleigh at any time of day; the finished tree at once, the unopened gifts beside it, no rewards or wrappings", () => {
    for (const phase of SF.PHASES) {
      const p = I.plan(at("day", 1, phase));
      assert.deepEqual([p.show, p.tree, p.done, p.rewards, p.wraps, p.gifts, p.far], ["santa", 3, true, 0, false, true, false], phase);
    }
    assert.ok(I.GIFTS.length === 9 && I.GIFTS.every((r) => r.length === 16), "the gift pile is 16 x 9");
    for (const part of ["lead", "after"]) assert.equal(I.plan(at(part, 1)).gifts, false, part);
  });
  test("26–28 Dec: Capra 26–27, Ursul 27–28, the drummer every day; wrappings by the full tree; the sleigh seen far away on the 26th only", () => {
    const want = [["drum", "capra"], ["drum", "capra", "ursul"], ["drum", "ursul"]];
    want.forEach((team, i) => {
      const p = I.plan(at("after", i));
      assert.equal(p.show, "dancers");
      assert.deepEqual(p.team, team, `after ${i}`);
      assert.deepEqual([p.tree, p.wraps, p.far], [3, true, i === 0], `after ${i}`);
    });
  });
  test("the plan of every forced beat is one of the three shows", () => {
    for (const part of ["lead", "day", "after"]) for (let i = 0; i < 4; i++) for (const phase of SF.PHASES) {
      assert.ok(["carols", "santa", "dancers"].includes(I.plan(at(part, i, phase)).show), `${part} ${i} ${phase}`);
    }
  });
  test("looks: snow on every hat, umbrellas for the free hands, a plastic cover on the star in the rain", () => {
    const look = (family) => looks({ family, band: "cold", phase: "afternoon" });
    for (const who of ["star", "kid1", "kid2", "drum", "capra", "ursul"]) {
      assert.equal(I.dressFor(who, look("snow")).key, `${who}Snow`);
      assert.equal(I.dressFor(who, look("clear")).key, who);
      assert.ok(XMAS.art[`${who}Snow`] && XMAS.art[who], `${who}: plain and snowy sprites`);
    }
    for (const f of ["rain", "storm"]) {
      assert.deepEqual(["star", "kid1", "kid2", "drum", "capra", "ursul"].filter((w) => I.dressFor(w, look(f)).umbrella), ["kid1", "kid2", "drum"], f);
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
  test("children: 8 frames of 12 × 15 (walk 1–4, jump, slip, stand, sing), smaller than Santa; the singing frame opens the mouth", () => {
    for (const k of ["star", "kid1", "kid2", "starSnow", "kid1Snow", "kid2Snow"]) {
      const f = frames(k);
      assert.equal(f.length, 8, k);
      f.forEach((fr, i) => grid(fr, 15, 12, `${k}[${i}]`));
      assert.ok(f[0].length < SANTA[0].length, "shorter than Santa");
      assert.notDeepEqual(f[6], f[7], `${k}: singing`);
      assert.equal(f[6].filter((r, i) => r !== f[7][i]).length, 1, `${k}: only the mouth moves`);
    }
    assert.deepEqual(frames("star")[0].slice(0, 12), frames("star")[2].slice(0, 12), "the star-bearer holds the pole: no arm swing");
    assert.notDeepEqual(frames("kid1")[0].slice(0, 12), frames("kid1")[2].slice(0, 12), "the others swing their arms");
    assert.ok(frames("kid1Snow")[0][1].includes("n"), "snow on the hat");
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
  test("Capra: 8 frames of 20 × 16; the wooden jaw clacks while walking and dancing; a person's legs under the cloth", () => {
    for (const k of ["capra", "capraSnow"]) frames(k).forEach((fr, i) => grid(fr, 16, 20, `${k}[${i}]`));
    const C = I.CAPRA, head = (f) => f.slice(0, 9).map((r) => r.slice(11)).join();
    assert.notEqual(head(C[0]), head(C[1]), "walk: shut, open");
    assert.equal(head(C[0]), head(C[2]));
    assert.notEqual(head(C[6]), head(C[7]), "dance: shut, open");
    assert.ok(C.every((f) => f.slice(13).join("").includes("b")), "trousers below the cloth");
  });
  test("Capra's head reads as a goat's, not a horse's: short horns swept back, a beard under the chin, a short muzzle; the beard drops with the jaw", () => {
    const H = I.GOAT_HEAD, O = I.GOAT_OPEN, col = (g, ch) => g.flatMap((r, y) => [...r].map((c, x) => (c === ch ? [x, y] : null)).filter(Boolean));
    assert.equal(H.length, 9);
    assert.ok(H.every((r) => r.length === 9) && O.every((r) => r.length === 9));
    const horns = col(H, "a"), wood = col(H, "m"), eye = col(H, "k")[0];
    assert.ok(horns.length >= 6 && horns.every(([, y]) => y <= 2), "the horns on top, short (three rows)");
    assert.ok(Math.min(...horns.map(([x]) => x)) < Math.min(...wood.map(([x]) => x)), "swept back, behind the face");
    const front = Math.max(...wood.map(([x]) => x));
    assert.ok(front - eye[0] <= 3, `a short muzzle: ${front - eye[0]} px in front of the eye`);
    const chin = Math.max(...wood.map(([, wy]) => wy)), beard = col(H, "b").filter(([, y]) => y > chin);
    assert.ok(beard.length >= 2, "a beard hanging under the chin");
    assert.deepEqual(H.slice(0, 6), O.slice(0, 6), "only the jaw moves");
    assert.ok(O.join("").includes("r"), "the mouth opens red");
    assert.ok(col(O, "b").filter(([, y]) => y > chin).length >= 2, "the beard goes with the jaw");
  });
  test("Ursul: 8 frames of 16 × 20; a costume: the dancer's face shows under the bear's head, red tassels and belt", () => {
    for (const k of ["ursul", "ursulSnow"]) frames(k).forEach((fr, i) => grid(fr, 20, 16, `${k}[${i}]`));
    for (const f of I.BEAR) {
      assert.ok(f.slice(6, 8).join("").includes("s"), "a person's face");
      assert.ok(f.join("").includes("r"), "red tassels");
    }
    assert.notDeepEqual(I.BEAR[6], I.BEAR[7], "arms up");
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
  test("small things: rewards 9 × 7 (covrig, apple, nuts), the pile of presents 16 × 9, the wrappings (the tree family's) in palette letters, notes", () => {
    I.REWARDS.forEach((f, i) => grid(f, 7, 9, `reward ${I.REWARD_KINDS[i]}`));
    assert.deepEqual(I.REWARD_KINDS, ["covrig", "apple", "nuts"]);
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
