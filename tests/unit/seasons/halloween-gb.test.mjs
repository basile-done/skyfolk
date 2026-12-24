// Halloween in Scotland: 31 October only (2027 to 2031), what stands at each
// time of day (never less than the hour before, raised by what the date has
// seen), which stations stand on one, two or three cards, the figures' places
// with a station at the left end, the middle and the right end of a card, the
// plan in every weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "halloween-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (ci, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[ci][0], rising: CELLS[ci][1], ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };

describe("Halloween (Scotland) on the calendar", () => {
  test("31 October 2027 to 2031, and nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 10, 31), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 10, 30), null, `${y}`);
      assert.equal(beat(y, 11, 1), null, `${y}`);
    }
  });
  test("the facts: the day only, from one constant; the United Kingdom calendar, Scotland", () => {
    assert.deepEqual(S.date.how, ["fixed", 10, 31, 10, 31]);
    assert.deepEqual([I.PARTS.lead.days, I.PARTS.after.days], [0, 0]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01" } })).id, ID);
  });
});

describe("the day, hour by hour", () => {
  test("a scene for each time of day, the turn at the door at dusk and in the evening", () => {
    assert.deepEqual(CELLS.map((_, ci) => I.plan(ctx(ci)).scene), I.SCENES);
    assert.deepEqual(I.SCENES.slice(4), ["guising", "guisingLate"]);
  });
  test("what stands never falls from one hour to the next: turnip, apples, scones", () => {
    for (const st of [{}, { apples: 1 }, { apples: 3 }, { hung: true }, { carved: true }, { bitten: 1 }, { bitten: 2 }]) {
      const day = CELLS.map((_, ci) => I.plan(ctx(ci), st));
      for (const k of ["neep", "apples", "scone"]) for (let i = 1; i < 6; i++) assert.ok(day[i][k] >= day[i - 1][k], `${k} ${i} ${JSON.stringify(st)}`);
    }
    assert.deepEqual(CELLS.map((_, ci) => I.plan(ctx(ci)).neep), [0, 0, 1, 1, 3, 3]);
  });
  test("what the date has seen stays: the face once cut, each apple once in, a bitten scone", () => {
    assert.equal(I.plan(ctx(3), { carved: true }).neep, 2);
    for (const n of [1, 2, 3]) assert.equal(I.plan(ctx(1), { apples: n }).apples, n, `${n} apples seen at dawn`);
    assert.equal(I.plan(ctx(1)).apples, 0);
    assert.equal(I.plan(ctx(3), { bitten: 2 }).scone, 3);
    assert.equal(I.plan(ctx(3), { bitten: 1 }).scone, 2);
  });
  test("a plan for every weather and temperature, the same scene in all", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      for (let ci = 0; ci < 6; ci++) assert.equal(I.plan(ctx(ci, { family, condition, band })).scene, I.SCENES[ci]);
    }
    assert.equal(I.plan(ctx(4, { band: "hot" })).ajar, true);
    assert.equal(I.plan(ctx(3, { family: "fog" })).lit, true);
    assert.equal(I.plan(ctx(3)).lit, false);
  });
});

describe("stations and places", () => {
  test("the doorstep alone keeps one card at dusk; fewer cards than stations take turns by day", () => {
    const dusk = I.plan(ctx(4)), noon = I.plan(ctx(3));
    assert.deepEqual(I.standing(dusk, 3, 0), ["door", "basin", "scones"]);
    for (let t = 0; t < 4; t++) assert.deepEqual(I.standing(dusk, 1, t), ["door"]);
    assert.deepEqual([0, 1, 2].map((t) => I.standing(noon, 1, t)[0]), ["door", "basin", "scones"]);
    assert.deepEqual([0, 1].map((t) => I.standing(noon, 2, t)), [["door", "basin"], ["door", "scones"]]);
    assert.equal(I.standing(noon, 0, 1).length, 1);
  });
  test("before the morning the scene's own station stands on one card or none: the doorstep in the small hours, the basin at dawn", () => {
    for (const n of [0, 1]) for (let t = 0; t < 4; t++) {
      assert.deepEqual(I.standing(I.plan(ctx(0)), n, t), ["door"], `small hours, ${n} cards, turn ${t}`);
      assert.deepEqual(I.standing(I.plan(ctx(1)), n, t), ["basin"], `dawn, ${n} cards, turn ${t}`);
    }
    assert.deepEqual(I.standing(I.plan(ctx(1)), 2, 1), ["door", "basin"]);
  });
  test("at the left end, the middle and the right end of a card the figures stand on the side with room, apart, off the station and on the card", () => {
    const l = 100;
    for (const kind of ["door", "basin", "scones"]) {
      // a card wide enough for the core to slide the station anywhere along it
      const w = I.BOX[kind].w, r = l + w + 2 * I.NEED[kind] + 12;
      for (const x of [l + 6, Math.round((l + r - w) / 2), r - 6 - w]) {
        const s = I.sideOf(x, w, l, r), n = kind === "door" ? 3 : 1;
        const at = I.places(x, w, s, n, kind === "door" ? I.DOOR_AT : {});
        for (const c of at) {
          assert.ok(c + 14 <= x || c - 14 >= x + w, `${kind} at ${x}: ${c} on the station`);
          assert.ok(c - 14 >= l && c + 14 <= r, `${kind} at ${x}: ${c} off the card`);
        }
        for (let i = 1; i < at.length; i++) assert.ok(Math.abs(at[i] - at[i - 1]) >= 28);
      }
    }
  });
});

describe("the games' places", () => {
  // the CSS px a frame's pixels of the given letters cover, for a figure centred at c facing d (one art pixel is 2 px, the outline adds one each side)
  const span = (rows, c, d, re = /[^.]/) => {
    const w = rows[0].length, xs = [];
    for (const r of rows) [...r].forEach((ch, i) => { if (re.test(ch)) xs.push(d > 0 ? i : w - 1 - i); });
    const l = c - (w + 2), lo = Math.min(...xs), hi = Math.max(...xs);
    return [l + 2 * lo + 2, l + 2 * hi + 4];
  };
  const overlap = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]);
  test("the dooker's bent head is over the basin and its feet beside it, on either side; the minder stands off the basin and the dooker", () => {
    const B = I.ART.basin.frames[3], kid = I.ART.kid.frames, w = I.BOX.basin.w;
    for (const x of [100, 300]) for (const s of [1, -1]) {
      const [kx, ax] = I.dookAt(x, w, s), d = -s;
      const water = [x + 2, x + 2 + 2 * B[0].length], bottom = span([B[9]], x + B[0].length + 2, 1);
      const head = span(kid[I.FR.bent].slice(4, 8), kx, d, /[bsk]/), feet = span([kid[I.FR.bent][15]], kx, d);
      assert.ok(overlap(head, water) >= 2, `side ${s}: head ${head} over the water ${water}`);
      assert.ok(overlap(feet, bottom) <= 0, `side ${s}: feet ${feet} off the basin ${bottom}`);
      assert.ok(Math.abs(ax - kx) >= 28 && overlap([ax - 12, ax + 12], [x, x + w]) <= 0, `side ${s}: the minder at ${ax}`);
    }
  });
  test("the biters stand between the strings, each facing its scone, its mouth at the scone's edge and not through it", () => {
    const x = 100, at = I.biteAt(x), sw = I.ART.scone.frames[0][0].length * 2 + 4;
    const strings = I.SCONE_AT.map((col) => x + 2 * col + 2);
    at.forEach(([c, d], i) => {
      assert.ok(c > strings[0] && c < strings[1], `biter ${i} at ${c}, strings ${strings}`);
      assert.equal(d, i ? 1 : -1, "faces its own scone");
      const scone = [strings[i] - sw / 2 + 1, strings[i] + sw / 2 + 1], face = span(I.ART.kid.frames[5].slice(2, 6), c, d, /[s]/);
      const o = overlap(face, scone);
      assert.ok(o >= -2 && o <= 6, `biter ${i}: face ${face}, scone ${scone}`);
    });
    assert.ok(Math.abs(at[1][0] - at[0][0]) >= 28, "apart");
  });
});

describe("the knife and the snow", () => {
  const px = (rows, x0, y0, re) => rows.flatMap((r, y) => [...r].flatMap((ch, x) => (re.test(ch) ? [[x0 + 2 * x + 2, y0 + 2 * y + 2]] : [])));
  const gap = (A, B) => Math.min(...A.flatMap(([ax, ay]) => B.map(([bx, by]) => Math.max(Math.abs(ax - bx), Math.abs(ay - by)) - 2)));
  test("the carver holds the knife by its handle at the hand, the blade pointing away, in both strokes", () => {
    const knife = I.ART.knife.frames[0];
    for (const f of [I.FR.out, I.FR.low]) {
      const [x0, y0] = I.GRIP[f], rows = I.ART.adult.frames[f];
      const hand = px(rows.slice(7), 0, 14, /s/).filter(([x]) => x >= 20);
      const handle = px(knife, x0, y0, /a/), blade = px(knife, x0, y0, /n/);
      assert.ok(hand.length && gap(handle, hand) <= 2, `frame ${f}: the handle at the hand`);
      assert.ok(gap(blade, hand) > gap(handle, hand) + 2, `frame ${f}: the blade away from the hand`);
    }
  });
  test("the knife lies on the step by the turnip, on the carver's side, its handle towards the carver; it lies there only by day", () => {
    const nw = 36, kw = 14, w = I.BOX.door.w;
    assert.equal(I.knifeAt(1, w - nw, nw, kw) + kw, w);
    assert.equal(I.knifeAt(-1, 0, nw, kw), 0);
  });
  test("snow on the roof is two pixels deep, under the roof's outline", () => {
    const snow = I.roofSnow(I.HOUSE[0]);
    const cols = (y) => [...snow[y]].filter((c) => c === "n").length;
    assert.equal(cols(0), 0, "the outline row stays");
    assert.ok(cols(1) >= 14 && cols(2) >= 14, `${cols(1)} and ${cols(2)}`);
  });
});

describe("the sprites", () => {
  test("three guisers and a child of one size, ten and nine frames; no slip frame is used", () => {
    for (const id of I.GUISERS) assert.equal(I.ART[id].frames.length, 10, id);
    assert.equal(I.ART.kid.frames.length, 9);
    assert.equal(I.ART.adult.frames.length, 9);
    assert.equal(I.FR.slip, undefined);
  });
  test("the four children of the afternoon (watcher, dooker, two biters) each have a colouring of their own", () => {
    const look = (id) => I.ART[id].frames[5].join("");
    assert.equal(new Set(["kidC", "kidD", "kid", "kidB"].map(look)).size, 4);
  });
  test("the masks and the sheet show card and cloth where a face would be, and a hand at most", () => {
    for (const id of I.GUISERS) for (const f of I.ART[id].frames) for (const row of f.slice(0, 6)) {
      assert.ok(!/[rdbuvgeo]/.test(row), `${id}: ${row}`);
      assert.ok((row.match(/[s12]/g) || []).length <= 1, `${id}: a hand at most, ${row}`);
    }
  });
  test("the turnip: sliced off flat, two triangles for eyes, lit only in its last frame", () => {
    const [whole, cut, face, lit] = I.ART.neep.frames.map((f) => f.join(""));
    assert.ok(!whole.includes("K") && cut.includes("K"));
    assert.ok(!cut.includes("k") && face.includes("k"));
    assert.ok(!face.includes("Y") && lit.includes("Y"));
  });
});
