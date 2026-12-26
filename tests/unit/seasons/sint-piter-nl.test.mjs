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

describe("the quay's card (quayCost, quaySide)", () => {
  const at = (width, ink, l = 0) => ({ l, left: l, width, top: 300, room: 200, free: 200, ink });
  test("what is drawn where the quay and the boat stand counts, at the end they stand at; what is over the crowd does not", () => {
    for (const scene of ["farewell", "quay"]) {
      const span = I.quaySpan(scene, 384), right = { l: 384 - span + 4, r: 380, t: 270, b: 290, k: 1 }, left = { l: 0, r: 40, t: 270, b: 290, k: 1 };
      assert.equal(I.quayCost(at(384, []), scene, 1), 0);
      assert.equal(I.quayCost(at(384, [left]), scene, 1), 0, scene);
      assert.ok(I.quayCost(at(384, [right]), scene, 1) > 0, scene);
      assert.deepEqual([I.quaySide(at(384, [right]), scene, 1), I.quaySide(at(384, [left]), scene, 1), I.quaySide(at(384, []), scene, -1)], [-1, 1, -1]);
    }
  });
});

describe("what fits where he is on the card or not (PITER true and false)", () => {
  test("the ride: on every leg from 114 px nobody stands off the leg, and nobody in another's place", () => {
    for (const rider of [true, false]) for (let len = 114; len <= 700; len++) {
      const g = I.rideGroup(len, rider), u0 = I.RIDE_IN, u1 = Math.max(u0, len - g.end), front = Math.max(g.ahead, rider ? 36 : 48);
      assert.ok(u1 + front <= len, `${rider} ${len}: the first at ${u1 + front}`);
      assert.ok(u0 - 46 >= 0);
      if (!rider && g.ahead) assert.ok(g.ahead - 48 >= 28, "the child clear of the leader");
    }
    assert.ok(I.rideGroup(300, true).ahead && I.rideGroup(300, false).ahead, "a child ahead where there is room");
  });
  test("the school: the horse comes only where it (and its leader) has room beside it, else someone on foot", () => {
    for (let wall = 20; wall <= 400; wall++) for (const rider of [true, false]) if (I.schoolWay(wall, rider) === "horse") {
      const stop = wall - I.HORSE_W / 2 - (rider ? 2 : 30);
      assert.ok(stop >= I.HORSE_W / 2 - 2, `${rider} ${wall}: the horse on the card, at ${stop}`);
    }
    assert.deepEqual([I.schoolWay(44, true), I.schoolWay(44, false), I.schoolWay(90, false), I.schoolWay(110, false)], ["foot", "foot", "foot", "horse"]);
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
    for (const [sheet, w, n] of [[I.ROPE, 44, 3], [I.ROPE2, 27, 2]]) for (const f of sheet) {
      // every column has the rope or a hand on it, in the hands' row or, sagging, one below
      for (let x = 0; x < w; x++) assert.ok(/[Ds]/.test(f[10][x]) || f[11][x] === "D", `column ${x}`);
      assert.equal(f[0].length, w);
      const hands = [...f[10]].flatMap((ch, x) => (ch === "s" && /D/.test(f[10][x - 1] + f[10][x + 1]) ? [x] : []));
      assert.equal(hands.length, n, "a hand of each child");
      for (let i = 1; i < n; i++) assert.ok(f[11].slice(hands[i - 1] + 1, hands[i]).includes("DDD"), "it sags between them: no pole");
    }
  });
  test("turning for home the children keep their places: the other sheet, mirrored, has the coats, hats, arms and walk as before", () => {
    const flip = (f) => f.map((r) => [...r].reverse().join(""));
    // the coats from left to right with their middle columns, in row y
    const coats = (f, y) => ["R", "G", "Y"].flatMap((c) => {
      const xs = [...f[y]].flatMap((ch, x) => (ch === c ? [x] : []));
      return xs.length ? [[c, xs.reduce((a, b) => a + b) / xs.length]] : [];
    }).sort((a, b) => a[1] - b[1]);
    for (const name of ["rope", "rope2"]) {
      const front = I.ART[name].frames, back = I.ART[`${name}Back`].frames;
      assert.equal(back.length, front.length);
      for (const [a, b] of [[front, back], [I.ART[`${name}Arm`].frames, I.ART[`${name}BackArm`].frames]]) a.forEach((f, i) => {
        const g = flip(b[i]);
        assert.deepEqual([g.length, g[0].length], [f.length, f[0].length], `${name} ${i}`);
        for (let y = 7; y <= 9; y++) {
          const was = coats(f, y), is = coats(g, y);
          assert.deepEqual(is.map((c) => c[0]), was.map((c) => c[0]), `${name} ${i}, row ${y}`);
          was.forEach(([c, x], n) => assert.ok(Math.abs(is[n][1] - x) <= 3, `${name} ${i}, row ${y}: ${c} moves from ${x} to ${is[n][1]}`));
        }
      });
    }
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
      for (const r of [...f.slice(10, 12), ...f.slice(17)]) assert.equal(count([r], "z"), 1);
      assert.deepEqual(f.slice(12, 17).map((r) => r.replace(/\./g, "")), ["zzzzzzz", "znnnnnz", "znnnnnz", "znnnnnz", "zzzzzzz"]);
      // in the hand, the card hangs above the child's head: 2 px an art row, the child's ring 2 px
      assert.ok(I.HELD_Y + 17 * 2 <= 2, "the card is clear of the child");
      const hand = I.ART.kidAArm.frames[0].findIndex((r) => r.includes("s"));
      assert.ok(Math.abs(I.HELD_Y + f.length * 2 - ((hand + 1) * 2 + 1)) <= 2, "the string ends in the hand");
    });
  });
  test("on the boat he faces the quay and waves to it, his staff on the other side, in both boats", () => {
    for (const [name, sheet] of [["boat", I.BOAT], ["boatS", I.BOAT_S]]) {
      const [, foot] = I.BOATS[name].man, x0 = I.BOATS[name].man[0] - 8, top = foot - 22;
      const cols = (f, ch, y0, y1) => f.slice(y0, y1).flatMap((r) => [...r.slice(x0, x0 + 16)].flatMap((c, x) => (c === ch ? [x] : [])));
      for (const i of [2, 3, 6, 7]) {
        const hand = cols(sheet[i], "s", top + 5, top + 8).filter((x) => x < 5), staff = cols(sheet[i], "j", top + 4, top + 16);
        assert.ok(hand.length >= 2, `${name} ${i}: the raised hand on the quay's side`);
        assert.ok(staff.length && Math.min(...staff) >= 12, `${name} ${i}: the staff on the bow's side`);
      }
      // the eye: nearer the quay than the back of his head is
      assert.ok(Math.max(...cols(sheet[1], "k", top + 5, top + 6)) < 8);
    }
    assert.ok(I.BOATS.boatS.man[1] > I.BOATS.boat.man[1], "he stands lower in the short boat");
  });
  test("sizes: a child is well under a grown-up's height, the school's door as high as he is", () => {
    const h = (k) => I.ART[k].frames[0].length;
    assert.ok(h("kidA") <= h("manA") * 0.75 && h("rope") === h("kidA") && h("rope2") === h("kidA"));
    const lintel = I.SCHOOL[0].findIndex((r) => /Z{12}/.test(r.slice(25, 37)));
    assert.ok(h("school") - lintel >= h("piter"), "he goes in upright");
  });
  test("the shop window: the glass and the shelf are above a child's shoulders, so who stands at it is outside", () => {
    const kid = I.CHILD.kidA[0].length, H = I.SHOP[0].length;
    for (const f of I.SHOP) f.forEach((r, y) => { if (/[fg]{3}/.test(r)) assert.ok(y < H - (kid - 7), `glass in row ${y}`); });
  });
  test("the quay's lamp post stands in the gap between the first two children", () => {
    const post = I.QUAY[0][10].indexOf("i"), x = (post + 1) * 2 + 1 - 46; // px from the water's edge
    for (const [sheet, step, w] of [[I.ROPE, 15, 92], [I.ROPE2, 13, 58]]) {
      const mid = (i) => -w + ((sheet[0][0].length - 14 - i * step) + 1 + 6) * 2; // the i-th child from the edge
      for (const i of [0, 1]) assert.ok(Math.abs(mid(i) - x) >= 10, `child ${i}: ${mid(i)}, the post ${x}`);
    }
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
