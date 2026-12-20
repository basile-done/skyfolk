// Vatertag (the handcart outing on Ascension Day): one main day, Western
// Easter + 39, no lead-up or afterglow, every phase; a day trip that runs
// forwards from the small-hours check to the evening unload, how the
// scenes rotate, where people stand beside a decoration, and the sprites
// (above all the handcart: its size, its load, its turning wheels and the
// drawbar meeting the puller's hands both ways).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, only } from "../env.mjs";

const ID = "vatertag-de";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (c, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], dark: c === 0 || c === 5, ...extra });
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const SRC = readFileSync(new URL("../../../src/seasons/vatertag-de.js", import.meta.url), "utf8");
const size = (frames) => { const h = frames[0].length, w = frames[0][0].length; for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, JSON.stringify(f)); } return [w, h, frames.length]; };

describe("Vatertag on the calendar: Ascension Thursday, one day, every phase", () => {
  test("2027 to 2031: the main day on Ascension Thursday, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 5, 6], [2028, 5, 25], [2029, 5, 10], [2030, 5, 30], [2031, 5, 22]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}-${m}-${d}`);
      const n = T.DAY.num(y, m, d);
      for (const k of [n - 1, n + 1]) assert.equal(T.resolveDate(k, [S]), null, T.DAY.iso(k));
    }
  });
  test("1950-2100: always a Thursday between 30 April and 3 June", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, o.end, `${y}: one day`);
      const iso = T.DAY.iso(o.start), dt = new Date(`${iso}T12:00:00Z`);
      assert.equal(dt.getUTCDay(), 4, `${iso} is a Thursday`);
      assert.ok(iso.slice(5) >= "04-30" && iso.slice(5) <= "06-03", iso);
    }
  });
  test("the facts: nationwide in Germany, Easter + 39, no lead-up or afterglow, no phase limits, snow caps", () => {
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    for (const k of ["lead", "day", "after"]) assert.equal(S.parts[k].phases, undefined, k);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Vatertag");
    assert.equal(S.since, "0.3.3");
    const ref = T.DATE.westernEaster(39);
    for (const y of [2027, 2040, 2062]) assert.deepEqual(S.date.occ(y), ref.occ(y), `${y}`);
  });
});

describe("the story: a day trip that runs forwards, in every weather", () => {
  test("each cell opens with its heart beat; the rotation brings the stick beat and the carriage; the carriage never opens a window", () => {
    const heart = ["check", "load", "pull", "picnic", "pull", "home"];
    for (let c = 0; c < 6; c++) {
      assert.equal(I.planFor(ctx(c), { step: 0 }).scene, heart[c], `cell ${c} step 0`);
      assert.notEqual(I.planFor(ctx(c), { step: 0 }).scene, "carriage", `cell ${c}: carriage first`);
    }
    assert.equal(I.planFor(ctx(1), { step: 1 }).scene, "pull");
    assert.equal(I.planFor(ctx(1), { step: 1 }).stick, true, "the dawn variant walks with a stick beat");
    assert.equal(I.planFor(ctx(2), { step: 1 }).stick, true, "the morning variant walks with a stick beat");
    assert.equal(I.planFor(ctx(3), { step: 1 }).scene, "pull", "the afternoon walks on after the picnic");
    assert.equal(I.planFor(ctx(2), { step: 2 }).scene, "carriage");
    assert.equal(I.planFor(ctx(3), { step: 2 }).scene, "carriage");
    for (const c of [0, 1, 4, 5]) for (let step = 0; step < 6; step++) assert.notEqual(I.planFor(ctx(c), { step }).scene, "carriage", `cell ${c} step ${step}`);
  });
  test("the carriage stays away in a storm and in exceptional weather, in the morning and the afternoon alike", () => {
    for (const fam of ["storm", "exceptional"]) for (const c of [2, 3]) for (let step = 0; step < 6; step++)
      assert.notEqual(I.planFor(ctx(c, { family: fam }), { step }).scene, "carriage", `${fam} cell ${c} step ${step}`);
    for (const fam of FAMILIES) {
      const p = I.planFor(ctx(2, { family: fam }), { step: 2 });
      assert.equal(p.scene === "carriage", !(fam === "storm" || fam === "exceptional"), fam);
    }
  });
  test("in a storm and in exceptional weather at least two people are out with the cart; exceptional is exactly the puller and the sticker, with no child", () => {
    for (let c = 0; c < 6; c++) for (const fam of FAMILIES) for (const band of BANDS) for (let step = 0; step < 3; step++) {
      const p = I.planFor(ctx(c, { family: fam, band }), { step }), w = `${c}/${fam}/${band}/${step}`;
      if (p.scene === "carriage") { assert.deepEqual(p.cast, [], w); assert.ok(c === 2 || c === 3, w); continue; }
      if (c >= 1 && c <= 4) assert.ok(p.cast.length >= 2, `${w}: ${p.cast}`);
      if (fam === "exceptional" && c >= 1) { assert.deepEqual(p.cast, ["puller", "sticker"], w); assert.equal(p.cloth, false, w); }
      assert.ok(!p.cast.includes("child") || (c >= 1 && c <= 4), `${w}: child in cell ${c}`);
      if (fam === "exceptional") assert.ok(!p.cast.includes("child"), w);
    }
    assert.deepEqual(I.planFor(ctx(0), { step: 0 }).cast, ["puller"], "the small-hours check is one adult");
    assert.deepEqual(I.planFor(ctx(5), { step: 0 }).cast, ["puller", "sticker"], "the evening unload");
    assert.ok(!I.planFor(ctx(1), { step: 0 }).cast.includes("child"), "no child at the dawn loading");
    assert.ok(I.planFor(ctx(1), { step: 1 }).cast.includes("child"), "the child walks from the second dawn sequence");
  });
  test("the tarpaulin covers the cart in rain, in a storm and in the small hours; the cloth picnic needs dry mild weather; heat makes the shade rest", () => {
    assert.equal(I.planFor(ctx(2, { family: "rain" }), { step: 0 }).tarp, true);
    assert.equal(I.planFor(ctx(2, { family: "storm" }), { step: 0 }).tarp, true);
    assert.equal(I.planFor(ctx(0), { step: 0 }).tarp, true, "packed under its cover before dawn");
    assert.equal(I.planFor(ctx(2), { step: 0 }).tarp, false);
    assert.equal(I.planFor(ctx(3), { step: 0 }).cloth, true, "a mild dry afternoon picnic on the cloth");
    for (const fam of ["rain", "snow", "storm", "exceptional"]) assert.equal(I.planFor(ctx(3, { family: fam }), { step: 0 }).cloth, false, fam);
    const hot = I.planFor(ctx(3, { band: "hot" }), { step: 0 });
    assert.equal(hot.shade, true, "heat: the shade rest");
    assert.equal(hot.cloth, false);
    assert.equal(I.planFor(ctx(3, { band: "hot", family: "rain" }), { step: 0 }).shade, false, "no shade rest in rain");
    assert.equal(I.planFor(ctx(3, { band: "warm" }), { step: 0 }).shade, false);
    assert.equal(I.planFor(ctx(2, { family: "storm" }), { step: 0 }).shelter, true, "a storm shelters");
    assert.equal(I.planFor(ctx(2), { step: 0 }).shelter, false);
  });
  test("fog closes the group up, rain and snow slow it, heat slows it, exceptional weather is the most careful; the lantern shows in the small hours, at dusk and in fog", () => {
    assert.ok(I.planFor(ctx(2, { family: "fog" })).gap < I.planFor(ctx(2)).gap);
    assert.ok(I.planFor(ctx(2, { family: "rain" })).speedK < 1);
    assert.ok(I.planFor(ctx(2, { family: "snow" })).speedK < 1);
    assert.ok(I.planFor(ctx(2, { band: "hot" })).speedK < 1);
    assert.ok(I.planFor(ctx(2, { family: "exceptional" })).speedK < I.planFor(ctx(2, { family: "storm" })).speedK);
    assert.equal(I.planFor(ctx(0)).lantern, true);
    assert.equal(I.planFor(ctx(4)).lantern, true);
    assert.equal(I.planFor(ctx(2, { family: "fog", phase: "morning" })).lantern, true);
    assert.equal(I.planFor(ctx(2)).lantern, false);
    assert.equal(I.planFor(ctx(2, { band: "freezing" })).slip, true, "one slip on ice when freezing without snow");
    assert.equal(I.planFor(ctx(2, { band: "freezing", family: "snow" })).slip, false);
  });
  test("narrow cards keep the puller, the cart and the sticker, and drop the followers first", () => {
    assert.deepEqual(I.castOf(I.planFor(ctx(2), { step: 0 }), true), ["puller", "sticker"]);
    assert.deepEqual(I.castOf(I.planFor(ctx(3), { step: 0 }), true), ["puller", "sticker"]);
    assert.deepEqual(I.castOf(I.planFor(ctx(1), { step: 0 }), true), ["puller", "sticker"]);
    assert.deepEqual(I.castOf(I.planFor(ctx(0), { step: 0 }), true), ["puller"]);
    assert.deepEqual(I.castOf(I.planFor(ctx(2), { step: 0 }), false), ["puller", "sticker", "walkerB", "walkerC", "child"]);
    assert.equal(I.backoffOf("puller"), 0);
    assert.ok(I.backoffOf("sticker") > 60, "the first follower keeps clear of the cart");
    assert.ok(I.backoffOf("child") > I.backoffOf("walkerC"), "the trail order holds");
  });
  test("a stop with room behind it for the whole trail, in either walking direction", () => {
    const leg = (x0, x1) => ({ c: null, x0, x1, y: 0 });
    const room = (legs, s) => legs.slice(0, s.leg).reduce((t, L) => t + Math.abs(L.x1 - L.x0), 0) + Math.abs(s.x - legs[s.leg].x0);
    for (const legs of [[leg(0, 150), leg(200, 700)], [leg(0, 400), leg(450, 600)], [leg(800, 650), leg(600, 100)], [leg(0, 900)]]) {
      for (const need of [170, 120, 40]) {
        const s = I.stopAtTrail(legs, 0, need);
        assert.ok(room(legs, s) >= need, JSON.stringify([legs, need, s]));
        const L = legs[s.leg];
        assert.ok(s.x >= Math.min(L.x0, L.x1) && s.x <= Math.max(L.x0, L.x1), `stop ${s.x} off its leg`);
      }
    }
    assert.equal(I.stopAtTrail([leg(0, 900)], 0, 170).x, 450, "the middle of a long leg");
  });
  test("plan works without a step; the cell scenes are the about file's lists", async () => {
    assert.equal(I.planFor(ctx(2)).scene, "pull");
    assert.equal(I.planFor(ctx(3), null).scene, "picnic");
    const { readFileSync: rf } = await import("node:fs");
    const a = JSON.parse(rf(new URL("../../../src/about/vatertag-de.json", import.meta.url), "utf8"));
    assert.deepEqual(Object.keys(a.scenes).sort(), [...I.SCENES].sort());
    const phases = a.days[0].phases;
    for (let c = 0; c < 6; c++) {
      const key = ["small", "dawn", "morning", "afternoon", "dusk", "night"][c];
      const want = I.sceneOf(ctx(c)), got = phases[key];
      assert.deepEqual([].concat(got), want, `cell ${c}`);
    }
  });
});

describe("beside a decoration: nobody on it, nobody on anybody", () => {
  const card = (l, r) => ({ l, r });
  const box = (x, w) => ({ x, w });
  test("the box at the left end, middle and right end of its card, in both walking directions: clear of the box, apart, on the card, the puller with cart room", () => {
    for (const bx of [126, 360, 594]) for (const d of [1, -1]) for (const n of [2, 3, 5]) {
      const c = card(100, 700), b = box(bx, 52), res = I.spotsAround(b, c, d, n), w = `box ${bx} d ${d} n ${n}`;
      assert.ok(res.spots.length >= Math.min(n, 2), w);
      for (const s of res.spots) {
        assert.ok(s.x >= c.l + 26 && s.x <= c.r - 26, `${w}: ${s.x} off the leg`);
        assert.ok(s.x <= b.x - 12 || s.x >= b.x + b.w + 12, `${w}: ${s.x} on the box`);
        assert.equal(s.dir, s.x < b.x + b.w / 2 ? 1 : -1, `${w}: facing at ${s.x}`);
      }
      const xs = res.spots.map((s) => s.x).sort((x, y) => x - y);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 16, `${w}: ${xs} too close`);
      const p = res.spots[0];
      const cartL = p.dir > 0 ? p.x - I.CART_EXT : p.x + 11, cartR = p.dir > 0 ? p.x - 11 : p.x + I.CART_EXT;
      assert.ok(cartL >= c.l && cartR <= c.r, `${w}: the halted cart at ${cartL}..${cartR} off the card`);
      const sameSide = res.spots.filter((s) => s.side === p.side);
      assert.ok(sameSide.every((s) => (p.side < 0 ? s.x >= p.x : s.x <= p.x)), `${w}: the puller is not outermost on his side`);
    }
  });
  test("the puller takes the side with cart room when the back side is full, and a card too narrow for the cart gives no picnic places", () => {
    // box hard against the left end, walking right: the back (left) side
    // has no cart room, so the puller sits on the right with the cart
    // behind him away from the box
    const res = I.spotsAround(box(126, 52), card(100, 700), 1, 4);
    assert.equal(res.pullerSide, 1);
    assert.equal(res.spots[0].dir, -1);
    const res2 = I.spotsAround(box(622, 52), card(100, 700), -1, 4);
    assert.equal(res2.pullerSide, -1);
    assert.deepEqual(I.spotsAround(box(130, 52), card(100, 260), 1, 5).spots, [], "a 160 px card leaves no cart room beside a box at its left end");
  });
  test("two people across a box face each other, whichever way the group walked in", () => {
    for (const d of [1, -1]) {
      const res = I.spotsAround(box(360, 52), card(100, 700), d, 5);
      const left = res.spots.filter((s) => s.side < 0), right = res.spots.filter((s) => s.side > 0);
      assert.ok(left.length && right.length, `d ${d}: both sides filled`);
      assert.ok(left.every((s) => s.dir === 1) && right.every((s) => s.dir === -1), `d ${d}`);
    }
  });
});

describe("the sprites", () => {
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.PULLER), [14, 20, 14]);
    assert.deepEqual(size(I.STICKER), [14, 20, 14]);
    assert.deepEqual(size(I.WALKER_B), [14, 20, 14]);
    assert.deepEqual(size(I.WALKER_C), [14, 20, 14]);
    assert.deepEqual(size(I.CHILD), [12, 16, 11]);
    assert.deepEqual(size(I.CART), [36, 14, 5]);
    assert.deepEqual(size(I.CART_TARP), [36, 14, 5]);
    assert.deepEqual(size(I.CART_WIND), [36, 14, 5]);
    assert.deepEqual(size(I.CART_RAIN), [36, 14, 5]);
    assert.deepEqual(size(I.CARRIAGE), [62, 24, 4]);
    assert.deepEqual(size(I.CLOTH), [26, 9, 2]);
    assert.deepEqual(size([I.LOAF]), [7, 3, 1]);
    assert.deepEqual(size([I.STICK]), [3, 14, 1]);
    assert.deepEqual(size([I.LANTERN]), [7, 10, 1]);
    assert.deepEqual(size(I.BOOTS), [9, 6, 2]);
    assert.deepEqual(size(I.HOUSE), [18, 20, 5]);
    assert.deepEqual(size(I.TREE), [30, 44, 2]);
  });
  test("every frame number the story poses exists in its sprite, the laden walk included", () => {
    for (const [frames, fr] of [[I.PULLER, I.FR], [I.STICKER, I.FR], [I.WALKER_B, I.FR], [I.WALKER_C, I.FR]])
      for (const [k, v] of Object.entries(fr)) assert.ok(v < frames.length, `${k}=${v}`);
    for (const [k, v] of Object.entries(I.FR_K)) assert.ok(v < I.CHILD.length, `child ${k}=${v}`);
    for (let f = 0; f <= 4; f++) assert.ok(f < I.CART.length, `cart frame ${f} (wheels turning, then standing)`);
    assert.ok(I.CARRIAGE.length >= 4, "the carriage cycles four frames");
    // the puller's walk is laden: frames 0-3 keep both hands back
    for (let f = 0; f < 4; f++) assert.ok(I.PULLER[f].slice(7, 13).join("").includes("ss"), `puller walk ${f} has its hands back`);
    assert.ok(I.PULLER[7].join("") !== I.PULLER[6].join(""), "the look-up frame differs from standing");
  });
  test("no two adults share a face and a coat; the group is mixed, two in skirts and two in trousers", () => {
    const sig = Object.entries(I.PEOPLE).map(([k, p]) => `${p.head}|${p.tint.H}${p.tint.J}${p.tint.T}`);
    assert.equal(new Set(sig).size, 4, sig.join(" "));
    const coats = Object.values(I.PEOPLE).map((p) => p.tint.J);
    assert.equal(new Set(coats).size, 4, "four different jackets");
    assert.equal(Object.values(I.PEOPLE).filter((p) => p.skirt).length, 2);
    const masks = Object.values(I.PEOPLE).map((p) => I.HEADS[p.head].map((r) => r.replace(/[^.]/g, "#")).join("/"));
    assert.equal(new Set(masks).size, 4, "four different heads");
    for (const f of [I.PULLER, I.STICKER, I.WALKER_B, I.WALKER_C]) assert.ok(f[0].join("").includes("s"), "skin in every sheet");
  });
  test("the handcart reads at first sight: a box wider than a person, two thirds of a person's height, the picnic heaped above the rim", () => {
    const rows = I.CART[0], body = rows.slice(5, 10);
    const span = (rs) => Math.max(...rs.map((r) => [...r].join("").replace(/[.]/g, "").length ? r.lastIndexOf(r.replace(/\./g, "#").lastIndexOf("#")) : 0)) + 1;
    const bodySpan = Math.max(...body.map((r) => { const xs = [...r].map((ch, x) => (ch !== "." ? x : -1)).filter((x) => x >= 0); return Math.max(...xs) - Math.min(...xs) + 1; }));
    assert.ok(bodySpan >= 20, `the slatted box is ${bodySpan} art px long`);
    assert.ok(bodySpan >= 14, "at least an adult's width");
    const ratio = rows.length / I.PULLER[0].length;
    assert.ok(ratio > 0.6 && ratio < 0.8, `cart height ${rows.length} against adult ${I.PULLER[0].length}: ${ratio.toFixed(2)}`);
    const above = rows.slice(0, 5).join("");
    for (const [ch, what] of [["l", "the basket"], ["c", "the loaf"], ["r", "the checked cloth"], ["g", "the thermos"]])
      assert.ok(above.includes(ch), `${what} heaped above the rim`);
    const below = rows.slice(10).join("");
    assert.ok(below.includes("k"), "two big dark-tyred wheels below the box");
    assert.ok(rows.slice(6, 10).join("").includes("a"), "the far wheels showing under the box");
  });
  test("the wheels turn between frames while the box stands still; the tarpaulin variants differ at the load and in rain at the wheels", () => {
    const [a, b] = [I.CART[0], I.CART[1]];
    assert.deepEqual(a.slice(5, 10), b.slice(5, 10), "the box is steady while the wheels turn");
    assert.notDeepEqual(a.slice(10), b.slice(10), "the spokes move under the box");
    assert.notDeepEqual(I.CART[0], I.CART_TARP[0], "the covered load differs");
    assert.ok(I.CART_TARP[0].slice(0, 5).join("").includes("P"), "the pale tarpaulin over the load");
    assert.ok(I.CART_RAIN[0].slice(10).join("").includes("m"), "mud flecks at the wheels in rain");
    assert.ok(!I.CART[0].join("").includes("m"), "dry wheels carry no mud");
    assert.notDeepEqual(I.CART_TARP[0].slice(0, 6), I.CART_WIND[0].slice(0, 6), "the tarp corner streams in wind");
  });
  test("the drawbar tip meets the puller's back hands in both directions at the cart's following distance", () => {
    // the puller's back hands: skin pixels in the left columns of the
    // torso rows of a walk frame, as px offsets from his centre
    const handPx = (f) => {
      const pts = [];
      f.slice(7, 13).forEach((r, y) => { for (let x = 0; x <= 2; x++) if (r[x] === "s") pts.push([x, y + 7]); });
      assert.ok(pts.length, "hands back found");
      const mx = pts.reduce((t, p) => t + p[0], 0) / pts.length, my = pts.reduce((t, p) => t + p[1], 0) / pts.length;
      return { x: mx * 2 + 1 - 14, up: (19 - my) * 2 + 1 };
    };
    // the drawbar tip: the rightmost drawn pixel in the cart's top half
    const tipPx = (f) => {
      let best = null;
      f.slice(0, 7).forEach((r, y) => { const x = r.lastIndexOf("k"); if (x > (best?.x ?? -1) && y <= 5) best = { x, y }; });
      let tip = null;
      f.forEach((r, y) => { const x = r.lastIndexOf("k"); if (y <= 5 && x >= 30) tip = { x, y }; });
      assert.ok(tip, "drawbar tip found");
      return { x: tip.x * 2 + 1 - 36, up: (13 - tip.y) * 2 + 1 };
    };
    for (let f = 0; f < 4; f++) {
      const h = handPx(I.PULLER[f]), t = tipPx(I.CART[f]);
      assert.ok(Math.abs(h.up - t.up) <= 4, `frame ${f}: hand ${h.up}px up, tip ${t.up}px up`);
      assert.equal(-h.x + t.x, I.CART_D, `frame ${f}: following distance ${-h.x + t.x} (hand ${h.x}, tip ${t.x})`);
      // mirrored (walking the other way) the offsets negate and still meet
      assert.equal(-(-h.x) + -t.x, -I.CART_D);
    }
  });
  test("overlays on their figures' outlined grids, on the same frame grid", () => {
    for (const [fig, ov] of [["puller", "pullerSnow"], ["puller", "pullerShades"], ["sticker", "stickerSnow"], ["child", "childSnow"], ["child", "childShades"]]) {
      const a = I.ART[fig].frames, b = I.ART[ov].frames;
      assert.equal(b.length, a.length, ov);
      assert.equal(I.ART[ov].ring, false, ov);
      assert.deepEqual([b[0][0].length, b[0].length], [a[0][0].length + 2, a[0].length + 2], ov);
    }
  });
  test("every colour is in its sprite's palette", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) for (const r of f) for (const ch of r)
      assert.ok(ch === "." || ch in d.pal, `${name}: ${ch}`);
  });
  test("the source uses the shared helpers under their own names and declares no copy of them; the self-test selector matches an actor the story makes", () => {
    for (const n of ["propLeg", "propSet", "propLive", "propDrop", "sway", "houseFront", "lineAt", "throughDoor", "routeStepIn"]) {
      assert.doesNotMatch(SRC, new RegExp(`function ${n}\\b|const ${n} =`), `own copy of ${n}`);
      assert.ok(SRC.includes(`${n}(`), `${n} used`);
    }
    const sel = S.selftest.actor.select;
    assert.ok(sel.includes('[data-sf-actor="puller"]'), sel);
    assert.ok(SRC.includes('puller: "puller"'), "the puller actor is made under the self-test name");
    assert.doesNotMatch(SRC, /getHours|getMinutes|Date\.now|new Date|setTimeout|setInterval|addEventListener|fetch\(|import\s*\(/);
  });
  test("the about file's scenes are the code's scenes, and its x-height of claims stays inside the drawn story", () => {
    const a = JSON.parse(readFileSync(new URL("../../../src/about/vatertag-de.json", import.meta.url), "utf8"));
    assert.ok(a.summary.length >= 120 && a.summary.length <= 600);
    for (const [k, t] of Object.entries(a.scenes)) { assert.ok(t.length >= 80 && t.length <= 500, `${k}: ${t.length}`); assert.ok(I.SCENES.includes(k), k); }
  });
});
