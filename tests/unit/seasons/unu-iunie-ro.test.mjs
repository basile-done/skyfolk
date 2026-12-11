// 1 Iunie (Ziua Copilului): the window on the calendar (lead-up 30–31 May,
// the day 1 June, afterglow 2–3 June), the beat of each part, what the
// weather and the daylight change, the card casting and the sprite rules
// (the three children in three outfits, the kite, balloons, chalk).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "unu-iunie-ro";
const S = T.season(ID);
const {
  ART, KIDS, OUTFITS, kidFrames, scooter, poser, POSE, huddle, KITE, KITE_BRIDLE, TAIL, TAIL_LIT, STRING_FLY, STRING_DRAG, BALLOON, BALLOON_SOFT, BALLOON_LIMP,
  BUBBLE, FROZEN, CHALK, CHALK_KINDS, HOPSCOTCH, HOP_SQUARES, PUDDLE, stuckLayout, weatherOf, plan, cast, popAt, shelterCard, line, STAND, CHEER, JUMP, LEAD_CHALK,
} = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const size = (frames) => [frames[0][0].length, frames[0].length];
const ink = (f) => f.join("").replace(/\./g, "").length;
const has = (f, ch) => f.join("").includes(ch);
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", ...o });

describe("1 Iunie on the calendar", () => {
  test("lead-up 30–31 May, the day 1 June, afterglow 2–3 June, every year", () => {
    for (let y = 2026; y <= 2040; y++) {
      assert.equal(beat(y, 5, 29), null, `${y}-05-29`);
      assert.deepEqual(beat(y, 5, 30), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 5, 31), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 6, 1), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 2), [ID, "after", 0]);
      assert.deepEqual(beat(y, 6, 3), [ID, "after", 1]);
      assert.equal(beat(y, 6, 4), null, `${y}-06-04`);
    }
  });
  test("countdown and afterglow counters", () => {
    const b = T.resolveDate(T.DAY.num(2027, 5, 31), [S]);
    assert.deepEqual([b.partDays, b.daysToDay], [2, 1]);
    const a = T.resolveDate(T.DAY.num(2027, 6, 3), [S]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("through the card with the others switched off; seasons: { unu-iunie-ro: false } turns it off", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-06-01"), [ID, "day"]);
    assert.deepEqual(at("2027-05-30"), [ID, "lead"]);
    assert.deepEqual(at("2027-06-03"), [ID, "after"]);
    assert.equal(at("2027-06-01", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("snow caps while it snows, as for every show; the display name", () => {
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "1 Iunie");
  });
});

describe("1 Iunie: the beat per part", () => {
  test("lead-up: the kite drags on 30 May and hops up for a moment on the 31st; chalk appears, more on the 31st", () => {
    const a = plan(ctx({ part: "lead", dayIndex: 0 })), b = plan(ctx({ part: "lead", dayIndex: 1 }));
    assert.deepEqual([a.kite, b.kite], ["drag", "hop"]);
    assert.deepEqual(a.show, ["kite"]);
    assert.deepEqual(a.chalk, LEAD_CHALK[0]);
    assert.ok(b.chalk.length > a.chalk.length && a.chalk.every((k) => b.chalk.includes(k)));
    assert.ok(b.chalk.includes("hopscotch"), "the hopscotch is ready for the day");
    assert.deepEqual(a.fresh, a.chalk, "the first drawings are drawn on the first day");
    assert.ok(b.fresh.every((k) => !a.chalk.includes(k)), "only the new ones are drawn on the 31st");
    assert.equal(plan(ctx({ part: "lead", condition: "windy", family: "partly" })).kite, "hop", "the wind lifts it now and then already on 30 May");
    assert.equal(a.balloons, 0);
  });
  test("the day: the kite flies; balloons on two corners; kite passes alternate with the hopscotch; a heart is drawn", () => {
    const p = plan(ctx());
    assert.deepEqual([p.kite, p.balloons, p.show], ["fly", 2, ["kite", "hop"]]);
    assert.deepEqual(p.chalk, CHALK_KINDS);
    assert.deepEqual(p.fresh, ["heart"]);
    assert.equal(p.fade, 1);
  });
  test("afterglow: chalk fades, the balloon deflates, the kite is stuck; the scooter; the kite fetched on the 3rd", () => {
    const a = plan(ctx({ part: "after", dayIndex: 0 })), b = plan(ctx({ part: "after", dayIndex: 1 }));
    assert.ok(a.fade < 1 && b.fade < a.fade, "fainter each day");
    assert.deepEqual([a.caught, b.caught], ["soft", "limp"]);
    assert.ok(a.stuck && b.stuck);
    assert.deepEqual(a.show, ["scooter"]);
    assert.deepEqual(b.show, ["fetch", "scooter"]);
    assert.equal(a.balloons, 0);
  });
});

describe("1 Iunie: weather and daylight", () => {
  const w = (o) => weatherOf(ctx(o));
  test("wind: the kite soars (and pulls her along); hot and still: the kite droops, the ice cream melts", () => {
    assert.equal(plan(ctx({ condition: "windy", family: "partly" })).kite, "soar");
    assert.equal(w({ condition: "windy-variant", family: "partly" }).wind, true);
    assert.equal(plan(ctx({ band: "hot" })).kite, "droop");
    assert.deepEqual([w({ band: "hot" }).ice, w({ band: "hot" }).melt], [true, true]);
    assert.deepEqual([w({ band: "warm" }).ice, w({ band: "warm" }).melt], [true, false], "warm: an ice cream, it does not drip");
    assert.equal(w({ band: "hot", condition: "windy", family: "partly" }).melt, false, "the wind cools it");
    assert.equal(w({ band: "mild" }).ice, false);
  });
  test("rain: raincoats, an umbrella, no kite, no bubbles, puddles, the chalk washes away", () => {
    const r = w({ family: "rain", condition: "rainy", band: "cool" });
    assert.deepEqual([r.outfit, r.umbrella, r.kite, r.boy, r.puddles, r.wash], ["rain", true, "none", null, true, true]);
    assert.equal(plan(ctx({ family: "rain", condition: "rainy" })).kite, "none");
  });
  test("storm: the kite is reeled in and the children shelter under a card", () => {
    const s = w({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([s.kite, s.shelter, s.boy, s.wash], ["reeled", true, null, true]);
    for (const part of ["lead", "day", "after"]) assert.deepEqual(plan(ctx({ part, family: "storm", condition: "lightning-rainy" })).show, ["kite", "rest"]);
  });
  test("night: sparklers and fireflies; the kite is lit from dusk", () => {
    const n = w({ phase: "night", condition: "clear-night" });
    assert.deepEqual([n.boy, n.fireflies, n.lit, n.ice], ["sparkler", true, true, false]);
    assert.equal(w({ phase: "dusk" }).lit, true);
    assert.equal(w({ phase: "dusk" }).fireflies, false);
    assert.equal(w({ phase: "night", band: "cold" }).fireflies, false, "no fireflies in the cold");
  });
  test("fog, cold and snow", () => {
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
    for (const o of [{ band: "cold" }, { band: "freezing" }, { family: "snow", condition: "snowy", band: "cool" }]) {
      assert.deepEqual([w(o).outfit, w(o).freeze], ["coat", true], JSON.stringify(o));
    }
    assert.deepEqual([w({}).outfit, w({}).freeze, w({}).boy], ["summer", false, "bubbles"]);
  });
  test("snow: the chalk lies under it, a faint trace only, fainter still in the afterglow; cold without snow keeps it", () => {
    const snow = { family: "snow", condition: "snowy", band: "freezing" };
    for (const [part, dayIndex] of [["lead", 0], ["day", 0], ["after", 0], ["after", 1]]) {
      const dry = plan(ctx({ part, dayIndex, band: "freezing" })), white = plan(ctx({ part, dayIndex, ...snow }));
      assert.equal(dry.fade, part === "after" ? dry.fade : 1, "cold and dry: as usual");
      assert.ok(white.fade > 0 && white.fade <= 0.3 * dry.fade + 1e-9, `${part} ${dayIndex}: ${white.fade} under snow`);
      assert.deepEqual(white.chalk, dry.chalk, "the same drawings, only faint");
    }
    assert.equal(w(snow).snowed, true);
    assert.equal(w({ band: "freezing" }).snowed, false);
  });
});

describe("1 Iunie: cards", () => {
  const k = (left, top, width, height = 120) => ({ left, top, width, height, l: left, r: left + width, el: { id: `${left},${top}` } });
  test("casting: the hopscotch on a wide card, the boy and the chalk on others, balloons on two corners", () => {
    const cards = [k(0, 120, 150), k(160, 120, 300), k(470, 120, 150), k(0, 260, 150), k(160, 260, 150)];
    const K = cast(cards);
    assert.equal(K.hop, cards[1].el);
    assert.notEqual(K.boy, K.hop);
    assert.deepEqual(K.chalk.map((s) => s.kind).sort(), [...CHALK_KINDS].sort());
    assert.ok(K.chalk.every((s) => s.kind === "hopscotch" ? s.el === K.hop : s.el !== K.hop));
    assert.equal(K.balloons.length, 2);
    assert.notEqual(K.caught, K.stuck);
    assert.equal(cast([k(0, 120, 150)]), null, "needs two cards");
  });
  test("casting skips thin strips (a header card) when it can", () => {
    const strip = k(0, 100, 600, 36), cards = [strip, k(0, 150, 200), k(220, 150, 200)];
    const K = cast(cards);
    assert.ok(![K.boy, K.hop, ...K.balloons, K.caught, K.stuck].includes(strip.el));
  });
  test("bubbles pop on the first card edge above them", () => {
    const a = k(0, 300, 200), b = k(220, 120, 200), b2 = k(0, 123, 200), narrow = k(0, 120, 60);
    const over = k(0, 100, 200, 100); // bottom edge at 200
    assert.equal(popAt([over], 50, 300, 120), 200);
    assert.equal(popAt([over], 260, 300, 120), 120, "not above it: pops in the air");
  });
  test("the storm shelter: the card with the most room below it", () => {
    const top = k(0, 120, 200, 100), under = k(0, 228, 200, 100), free = k(220, 120, 200, 100);
    assert.equal(shelterCard([top, under, free]), free);
  });
});

describe("1 Iunie: sprites", () => {
  test("three children in three outfits: 8 frames of 12 × 15 (walk, jump, slip, stand, cheer)", () => {
    for (const who of Object.keys(KIDS)) for (const o of OUTFITS) {
      const f = kidFrames(who, o);
      assert.equal(f.length, 8);
      assert.deepEqual(size(f), [12, 15]);
      assert.ok(ART[`${who}-${o}`].frames === undefined || ART[`${who}-${o}`].frames.length === 8);
    }
    assert.deepEqual([JUMP, STAND, CHEER], [4, 6, 7]);
  });
  test("summer: bare arms and legs; coat: a hat and covered legs; rain: a hood and rubber boots", () => {
    const legs = (f) => f.slice(12).join("");
    for (const who of Object.keys(KIDS)) {
      const s = kidFrames(who, "summer")[STAND], c = kidFrames(who, "coat")[STAND], r = kidFrames(who, "rain")[STAND];
      assert.ok(legs(s).includes("s"), `${who}: bare legs in summer`);
      assert.ok(!legs(c).includes("s") && !legs(r).includes("s"), `${who}: covered legs`);
      assert.equal(c[1].replace(/\./g, "")[0], KIDS[who].coat.R, `${who}: a hat`);
      assert.equal(r[1].replace(/\./g, "")[0], KIDS[who].rain.R, `${who}: a hood`);
    }
    assert.notDeepEqual(kidFrames("kite", "summer"), kidFrames("hop", "summer"), "the children differ");
  });
  test("the scooter (17 × 16, 6 frames) with deck and wheels; the boy's poses; the huddle", () => {
    for (const o of OUTFITS) {
      const s = scooter(o);
      assert.equal(s.length, 6);
      assert.deepEqual(size(s), [17, 16]);
      assert.ok(s.every((f) => f[15].includes("n") && f[14].includes("kkkkkkkk")));
      assert.deepEqual(size(poser(o)), [17, 15]);
      assert.equal(poser(o).length, 6);
      assert.deepEqual(size(huddle(o)), [32, 12]);
    }
    const p = poser("summer");
    assert.ok(has(p[POSE.WAND], "h") && has(p[POSE.BLOW], "h"), "the bubble wand");
    assert.ok(has(p[POSE.ICE], "j") && has(p[POSE.ICE], "l"), "the cone");
    assert.ok(has(p[POSE.SPARK], "t"), "sparks");
  });
  test("the kite: a 13 × 13 diamond with spars, the tail wiggles, a lit tail at night; the strings have no outline", () => {
    assert.deepEqual(size([KITE]), [13, 13]);
    assert.equal(KITE[KITE_BRIDLE[1]][KITE_BRIDLE[0]], "b");
    assert.equal(TAIL.length, 2);
    assert.notDeepEqual(TAIL[0], TAIL[1]);
    assert.ok(TAIL_LIT.every((f) => has(f, "t") && !/[ref]/.test(f.join(""))));
    assert.equal(ART.stringFly.ring, false);
    assert.equal(ART.stringDrag.ring, false);
    const g = STRING_FLY[0];
    assert.equal(g[0][0], "q");
    assert.equal(g[g.length - 1][g[0].length - 1], "q", "from the bridle to her hand");
    assert.ok(STRING_DRAG[0][0].endsWith("q"));
    assert.deepEqual(line(3, 3, 0, 0, 2, 2, "x"), ["x..", ".x.", "..x"]);
  });
  test("balloons: five colours; soft and limp are smaller", () => {
    assert.equal(ART.balloon.frames.length, 5);
    assert.deepEqual(size([BALLOON]), size([BALLOON_SOFT]));
    assert.ok(ink(BALLOON) > ink(BALLOON_SOFT) && ink(BALLOON_SOFT) > ink(BALLOON_LIMP));
  });
  test("bubbles shimmer (two frames); frozen ones are filled; puddles ripple", () => {
    assert.equal(BUBBLE.length, 2);
    assert.ok(ink(FROZEN[0]) > ink(BUBBLE[0]));
    assert.equal(PUDDLE.length, 2);
    assert.equal(ART.bubble.ring, false);
  });
  test("chalk: flat drawings 6 px high, no outline; the hopscotch has six numbered boxes", () => {
    for (const k of CHALK_KINDS) {
      assert.equal(CHALK[k].length, k === "hopscotch" ? 7 : 6, k);
      assert.equal(ART[`chalk-${k}`].ring, false, k);
    }
    assert.deepEqual(size([HOPSCOTCH]), [37, 7]);
    assert.equal(HOP_SQUARES.length, 6);
    for (const x of HOP_SQUARES) assert.ok(HOPSCOTCH.slice(1, 6).some((r) => r.slice(x - 2, x + 3).includes("6")), `a digit in the box at ${x}`);
    for (let k = 0; k <= 6; k++) assert.equal(HOPSCOTCH[2][6 * k], "3", "the box walls");
    // each number a whole 3 × 5 digit, one column clear of the walls on each side
    for (const x of HOP_SQUARES) assert.equal(HOPSCOTCH.slice(1, 6).filter((r) => r.slice(x - 1, x + 2).includes("6")).length, 5, `a 5-row digit at ${x}`);
  });
  test("the stuck kite: its tail hangs from the kite's bottom tip, over the card's right edge", () => {
    // painted sizes (2 px a pixel, a clear ring round each): the kite and the tail
    const k = { w: (KITE[0].length + 2) * 2, h: (KITE.length + 2) * 2 }, t = { w: (TAIL[0][0].length + 2) * 2, h: (TAIL[0].length + 2) * 2 };
    const L = stuckLayout(k, t);
    assert.ok(Math.abs(L.tx + t.w / 2 - L.tip.x) <= 1, `the string's top under the tip (${L.tx + t.w / 2} vs ${L.tip.x})`);
    assert.ok(L.ty + 2 <= L.tip.y + 1 && L.ty + 2 >= L.tip.y - 3, "the string starts at the tip's height");
    assert.ok(L.tip.x >= L.w - 2 && L.tip.x <= L.w, "the tip at the box's right edge (the card's, inset 0)");
    assert.ok(L.kx >= 0 && L.mid < L.w, "the kite inside the box");
  });
});
