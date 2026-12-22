// Sint Piter in Grou (Friesland; 21 February with the two days before): the
// calendar (19 to 21 February of 2027 to 2031, no afterglow), the scene for
// each part and time of day, the weather's choices, and the sprite rules (a
// white cloak on a black horse, the rider a sprite of his own, one long rope,
// a boot with a present in the window, no mayor's chain and no flag).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "sint-piter-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Sint Piter on the calendar", () => {
  test("2027 to 2031: the lead on 19 and 20 February, the day on the 21st, nothing on the 18th or the 22nd", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 18), null, `${y}`);
      assert.deepEqual(beat(y, 2, 19), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 2, 20), [ID, "lead", 1], `${y}`);
      assert.deepEqual(beat(y, 2, 21), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 2, 22), null, `${y}`);
    }
  });
  test("the facts: fixed 21 Feb, two days before and none after, the Netherlands, Friesland, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 2, 21]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Friesland"]);
    assert.equal(S.name, "Sint Piter");
    assert.equal(S.snowCaps, true);
  });
  test("seasonal_preview picks the lead and the day", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  const two = (c, st) => { const p = I.plan(c, st); return [p.opener, p.scene]; };
  test("the day: stable, the empty quay, the ride, the balloons once, the farewell at dusk, the shoe at night", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["stable", "quay", "ride", "ride", "farewell", "shoe"]);
    assert.deepEqual(two(ctx()), ["balloons", "ride"]);
    assert.deepEqual(two(ctx(), { balloons: true }), [null, "ride"]);
  });
  test("the days before: the school on the 19th's morning and the ride on the 20th's; the ride and the shop window; no boat", () => {
    assert.deepEqual(cells({ part: "lead" }).map((c) => two(c)), [[null, "stable"], [null, "stable"], [null, "school"], ["ride", "window"], ["window", "ride"], [null, "window"]]);
    assert.deepEqual(two(ctx({ part: "lead", dayIndex: 1, phase: "morning" })), [null, "ride"]);
    for (const c of [...cells({ part: "lead" }), ...cells({ part: "lead", dayIndex: 1 })]) {
      const p = I.plan(c);
      assert.ok(!["farewell", "quay", "balloons", "shoe"].includes(p.scene) && !["farewell", "quay", "balloons"].includes(p.opener));
    }
  });
  test("the school is a scene of the days before, never of the 21st itself, in any weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family, condition, band })) {
      const p = I.plan(c);
      assert.ok(p.scene !== "school" && p.opener !== "school", `${family} ${band} ${c.phase}`);
    }
  });
  test("every part, day, weather, band and time of day has a written scene", () => {
    for (const [part, dayIndex] of [["lead", 0], ["lead", 1], ["day", 0]]) for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ part, dayIndex, family: f, condition, band })) {
      const p = I.plan(c);
      assert.ok(I.PLAY[p.scene] && I.NEED[p.scene], `${part} ${f} ${band} ${c.phase}`);
      assert.ok(p.opener === null || I.PLAY[p.opener]);
    }
    assert.deepEqual(Object.keys(I.PLAY).sort(), [...I.SCENES].sort());
  });
  test("the weather: umbrellas and the blanket in rain, snow, the soft lamp in fog, wind, hurry in wild weather, the horse's breath in the cold", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], ...extra }));
    assert.deepEqual(["clear", "rain", "storm", "snow"].map((f) => at(f).rain), [false, true, true, false]);
    assert.deepEqual([at("snow").snow, at("fog").fog, at("fog").lit], [true, true, true]);
    assert.deepEqual([at("partly").windy, at("partly", { condition: "windy" }).windy, at("storm").windy], [false, true, true]);
    assert.deepEqual([at("storm").hurry, at("exceptional").hurry, at("rain").hurry], [true, true, false]);
    assert.deepEqual(BANDS.map((band) => at("clear", { band }).breath), [true, true, false, false, false, false]);
  });
});

describe("the farewell's places (quayPlan)", () => {
  test("on every card width the crowd is a village, children and grown-ups, each clear of the next and all behind the water's edge", () => {
    for (let W = 130; W <= 1000; W++) {
      const Q = I.quayPlan(W), kids = Q.crowd[0], folk = Q.crowd.slice(1);
      assert.match(kids.kind, /^(rope2?|kidA)$/, `${W}`);
      assert.ok(folk.length >= (W >= 160 ? 2 : 1), `${W}: ${folk.length} grown-ups`);
      assert.ok(kids.u + kids.w / 2 <= Q.edge, `${W}: no child in the water`);
      let left = kids.u - kids.w / 2;
      for (const f of folk) {
        // a grown-up's body is 8 px behind its middle to 6 px before it
        assert.ok(f.u + 6 <= left, `${W}: ${f.kind} stands clear`);
        left = f.u - 8;
      }
      assert.ok(left >= 0, `${W}: all on the card`);
      assert.equal(Q.edge + Q.ww, W);
    }
  });
  test("half-width phone cards get the short boat and no horse; a tile of 288 px, a full-width phone card and a wide one the horse, with room for it", () => {
    for (const W of [140, 160, 175, 190]) assert.deepEqual([I.quayPlan(W).small, I.quayPlan(W).horse], [true, false], `${W}`);
    for (const W of [288, 300, 358, 400, 600]) assert.deepEqual([I.quayPlan(W).small, I.quayPlan(W).horse], [false, true], `${W}`);
    for (let W = 130; W <= 1000; W++) {
      const Q = I.quayPlan(W), boat = I.BOATS[Q.small ? "boatS" : "boat"];
      assert.ok((boat.w + 2) * 2 <= Q.ww, `${W}: the boat fits its water`);
      if (Q.horse) assert.ok(Q.crowd[0].u - Q.ahead - Q.crowd[0].w / 2 >= 8 + 24, `${W}: the horse, the rope and a grown-up fit on the quay`);
    }
  });
});

describe("the pictures", () => {
  const same = (frames) => frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length));
  const count = (rows, ch) => chars(rows).split(ch).length - 1;
  test("every sheet's frames are the same size; the rider and the blanket sit on the horse's grid", () => {
    for (const [k, d] of Object.entries(I.ART)) assert.ok(same(d.frames), k);
    assert.equal(I.HORSE.length, 9);
    for (const sheet of [I.RIDER, I.RIDER_WIND, I.BLANKET]) {
      assert.equal(sheet.length, I.HORSE.length);
      assert.equal(sheet[0].length, I.HORSE[0].length);
      assert.equal(sheet[0][0].length, I.HORSE[0][0].length);
    }
  });
  test("the horse is black and the cloak white, never red; the rider is not part of the horse", () => {
    assert.equal(I.PITER, true);
    for (const f of I.HORSE) {
      assert.ok(count(f, "K") > 100, "black");
      assert.doesNotMatch(chars(f), /[Wsr]/, "no rider, no cloak and nothing red on the horse's own sheet");
    }
    for (const f of [...I.RIDER, ...I.RIDER_WIND, ...I.PITER_ON_FOOT]) {
      assert.ok(count(f, "W") > 60, "a white cloak");
      assert.doesNotMatch(chars(f), /[rdR]/, "nothing red");
    }
  });
  test("a walk ends in a plain stand (frame 6): the lowered head and the wave are frames of their own", () => {
    for (const sheet of [I.HORSE, I.RIDER, I.RIDER_WIND, I.PITER_ON_FOOT]) assert.deepEqual(sheet[6], sheet[4]);
    assert.notDeepEqual(I.HORSE[I.HF.graze], I.HORSE[6]);
    assert.deepEqual(I.HORSE[I.HF.greet], I.HORSE[6], "the horse stands while he greets");
    assert.notDeepEqual(I.RIDER[I.HF.greet], I.RIDER[6]);
    for (const k of ["waveA", "waveB"]) assert.notDeepEqual(I.PITER_ON_FOOT[I.MF[k]], I.PITER_ON_FOOT[6]);
  });
  test("both boats: nobody aboard, then him, then him waving in two frames; no funnel; the lamp lit only in the lit frames; an open rail", () => {
    for (const sheet of [I.BOAT, I.BOAT_S]) {
      assert.equal(sheet.length, 8);
      sheet.forEach((f, i) => {
        assert.equal(chars(f).includes("s"), i % 4 !== 0, `aboard ${i}`);
        assert.equal(chars(f).includes("f"), i >= 4, `lit ${i}`);
      });
      assert.notDeepEqual(sheet[2], sheet[3], "his hand moves");
      // the bar, open air under it (no solid plank), the posts down to the deck
      assert.match(sheet[0][16], /S{8,}/);
      for (const y of [18, 19]) assert.match(sheet[0][y], /S\.{5}S/);
    }
  });
  test("the children hold one long rope from end to end", () => {
    for (const f of I.ROPE) assert.match(f[11], /^[Ds]{44}$/);
    for (const f of I.ROPE2) assert.match(f[11], /^[Ds]{27}$/);
  });
  test("no mayor's chain and no flag: no gold on a villager's coat, nothing of either among the pictures", () => {
    for (const [k, sheet] of Object.entries(I.VILLAGER)) for (const f of sheet) assert.doesNotMatch(chars(f.slice(8, 16)), /[FYyf]/, k);
    assert.doesNotMatch(Object.keys(I.ART).join(" "), /flag|mayor|chain|pennant/i);
  });
  test("snow on the cloak shows: a shade under it on the shoulders, on foot and on the horse", () => {
    for (const k of ["riderSnow", "piterSnow"]) for (const f of I.ART[k].frames) assert.ok(f.slice(8).some((r) => r.includes("l")), k);
  });
  test("a balloon: a thin string, one pixel wide, and a blank rectangular card; no ring to thicken them", () => {
    I.BALLOONS.forEach((f, i) => {
      assert.equal(I.ART[`balloon${i}`].ring, false);
      for (const r of f.slice(10, 22)) assert.equal(count([r], "z"), 1);
      assert.deepEqual(f.slice(22).map((r) => r.replace(/\./g, "")), ["zzzzzzz", "znnnnnz", "znnnnnz", "znnnnnz", "zzzzzzz"]);
    });
  });
  test("PITER false: the leader holds the rein behind her, up to the bridle, in every frame", () => {
    for (const f of I.VILLAGER.leader) assert.deepEqual([f[7][0], f[8][1], f[9][1]], ["T", "T", "s"]);
  });
  test("the shop window: the child's boot with its red present, gone once taken; other boots stay", () => {
    assert.ok(count(I.SHOP[0], "r") > 0 && count(I.SHOP[1], "r") === 0);
    assert.ok(count(I.SHOP[1], "E") > 0);
    assert.ok(count(I.CHILD.kidA[I.KF.hold], "r") > 0, "the boot in the child's hand");
  });
  test("the doorstep: nothing, the boot with spice nuts, then the plain sack; no figure on it", () => {
    assert.equal(I.DOOR.length, 12);
    I.DOOR.forEach((f, i) => {
      const items = i % 3;
      assert.equal(chars(f).includes("p"), items >= 1, `${i}: spice nuts`);
      assert.equal(chars(f).includes("J"), items >= 2, `${i}: the sack`);
      assert.doesNotMatch(chars(f), /s/);
      // room for a child between the boot and the sack
      if (items === 2) for (const r of f.slice(8)) assert.match(r.slice(37, 44), /^\.{7}$/, `${i}`);
    });
  });
});
