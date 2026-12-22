// St. Lucia Day (United States): 13 December, one day; one scene per time of
// day, the buns never more as the day goes on, the company and where it stands
// beside the room, every weather and band, and the art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "st-lucia-day-us";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dawn", rising: true, ...extra });
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));

describe("St. Lucia Day on the calendar", () => {
  test("2027 to 2031: 13 December only, no lead-up and no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      const at = (d) => { const b = T.resolveDate(T.DAY.num(y, 12, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.equal(at(12), null, `${y}`);
      assert.deepEqual(at(13), [ID, "day", 0], `${y}`);
      assert.equal(at(14), null, `${y}`);
    }
  });
  test("the facts: the United States, a regional holiday, 0.3.4", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 13]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Swedish American communities"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "St. Lucia Day");
    assert.deepEqual(S.aka, ["Santa Lucia"]);
  });
  test("the real date through the card", () => {
    const d = T.seasonFor(card({ ...only(ID), preview: { date: "2028-12-13" } }));
    assert.deepEqual([d.id, d.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("one scene per time of day; the procession at dawn and in the morning, the table else", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["set", "enter", "sing", "rest", "rest", "rest"]);
    assert.deepEqual(cells().map((c) => I.plan(c).table), [true, false, false, true, true, true]);
  });
  test("the plate never gains a bun from the small hours to the evening", () => {
    const shown = cells().map((c) => I.plan(c)).filter((p) => p.table).map((p) => p.buns);
    assert.deepEqual(shown, [6, 3, 3, 2]);
  });
  test("what the date has seen reaches the plan: the plate set straight, the buns taken so far", () => {
    assert.deepEqual([I.plan(ctx()).laid, I.plan(ctx()).served], [false, 0]);
    assert.deepEqual([I.plan(ctx(), { laid: true }).laid, I.plan(ctx(), { served: 2 }).served], [true, 2]);
    assert.ok(I.plan(ctx(), { served: true }).served >= 5, "all taken holds for any company");
  });
  test("the small hours' plate is askew until the date has seen it set straight", () => {
    const set = cells()[0];
    assert.equal(I.roomData(I.plan(set), 1).askew, true);
    assert.equal(I.roomData(I.plan(set, { laid: true }), 1).askew, false);
    for (const c of cells().slice(1)) assert.equal(I.roomData(I.plan(c), 1).askew, false);
  });
  test("a morning that goes on from the buns already taken hands out no bun twice, and in the end everyone holds one", () => {
    for (const n of [3, 4, 5]) {
      // a round halted after each bun, each next morning planned from the date's count
      const held = new Set();
      for (let k = 0; k < n; k++) {
        const R = I.round(n, I.plan(ctx({ phase: "morning" }), { served: k }).served);
        assert.deepEqual([...R.held].sort(), [...held].sort(), `${n} ${k}: the ones who took a bun hold it`);
        assert.equal(R.tray, n - k, `${n} ${k}: the tray holds the rest`);
        assert.equal(R.held.length + R.takes.length, n);
        for (const i of R.takes) assert.ok(!held.has(i), `${n} ${k}: ${i} takes a second bun`);
        held.add(R.takes[0]);
      }
      assert.equal(held.size, n, "everyone, the carrier too");
      assert.deepEqual(I.round(n, 0).takes, Array.from({ length: n }, (_, j) => n - 1 - j), "from the carrier at the back to Lucia");
    }
  });
  test("after a full round the next morning has a full tray, whatever the company's size", () => {
    for (const n of [3, 4, 5]) {
      for (const served of [true, n, 5]) {
        const R = I.round(n, I.plan(ctx({ phase: "morning" }), { served }).served);
        assert.deepEqual([R.tray, R.held.length, R.takes.length], [n, 0, n], `${n} ${served}`);
      }
    }
  });
  test("every weather and band has a plan with a pane in the sheet; the window carries the weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family, condition, band })) {
      const p = I.plan(c), d = I.roomData(p, 1);
      assert.ok(d.pane >= 0 && d.pane + 1 < I.ART.pane.frames.length, `${family} ${p.cell}`);
      assert.equal(I.FAMILIES[(d.pane >> 1) % 8], family);
      assert.equal(p.frost, band === "freezing" || band === "cold");
      assert.equal(p.open, band === "warm" || band === "hot");
    }
  });
  test("the company: Lucia first, an attendant in every size, the tray's carrier last", () => {
    for (const n of [3, 4, 5]) {
      const c = I.company(n);
      assert.equal(c.length, n);
      assert.equal(c[0], "lucia");
      assert.equal(c[n - 1], "carrier");
      assert.ok(c.includes("star"));
    }
    assert.deepEqual(I.company(0), []);
  });
  test("the room at the left end, the middle and the right end, either way: every place beside it and on the card", () => {
    for (const w of [I.MIN_CARD, 340, 360, 470, 900]) for (const at of [0, 0.5, 1]) for (const pref of [1, -1]) {
      const lo = 100, hi = lo + w, bx = Math.round(lo + 4 + at * (w - I.BOX_W - 8));
      const L = I.layout(lo, hi, bx, I.BOX_W, pref), tag = `${w} ${at} ${pref}`;
      assert.ok(L.n >= 3, tag);
      assert.equal(L.stops.length, L.n);
      if (at === 0) assert.equal(L.dir, 1, tag);
      if (at === 1) assert.equal(L.dir, -1, tag);
      for (let i = 0; i < L.n; i++) {
        const x = L.stops[i];
        assert.ok(x - 16 >= lo && x + 16 <= hi, `${tag} on the card`);
        assert.ok(L.dir > 0 ? x - 16 >= bx + I.BOX_W : x + 16 <= bx, `${tag} clear of the room`);
        if (i) assert.equal((L.stops[i - 1] - x) * L.dir, I.GAP, `${tag}: Lucia farthest from the door`);
      }
      assert.ok(L.door > bx && L.door < bx + I.BOX_W, "the door inside the room");
      assert.ok((L.end - L.stops[0]) * L.dir >= 0, `${tag}: she walks on, not back`);
    }
  });
});

describe("the art", () => {
  const top = (f) => f.findIndex((r) => /[^.]/.test(r));
  test("Lucia is the tallest of the company; every frame a sheet's size", () => {
    const tall = (frames) => frames[5].length - top(frames[5]);
    for (const other of [I.ATT, I.CARRIER, I.STAR]) assert.ok(tall(I.LUCIA) > tall(other));
    for (const frames of [I.LUCIA, I.ATT, I.CARRIER, I.STAR, I.ADULT]) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length, r);
    }
    assert.deepEqual([I.LUCIA.length, I.ATT.length, I.CARRIER.length, I.STAR.length, I.ADULT.length], [7, 7, 7, 7, 8]);
  });
  test("the flames stand clear of her hair: at least a row of candle and band between", () => {
    for (const f of I.LUCIA) {
      const flame = Math.max(...f.map((r, y) => (/[yF]/.test(r) && y < 6 ? y : -1))), hair = f.findIndex((r) => r.includes("a"));
      assert.ok(hair - flame >= 3, `flame row ${flame}, hair row ${hair}`);
    }
  });
  test("the singing frame opens a mouth; the tray and the plate count their buns", () => {
    for (const frames of [I.LUCIA, I.ATT, I.STAR]) assert.notDeepEqual(frames[I.F.sing], frames[I.F.stand]);
    const buns = (f) => f.join("").replace(/[^y]/g, "").length;
    assert.deepEqual(I.ART.tray.frames.map(buns), [0, 4, 8, 12, 16, 20]);
    assert.deepEqual(I.ART.plate.frames.map(buns), [0, 4, 8, 12, 16, 20, 24, 24]);
    assert.notDeepEqual(I.ART.plate.frames[I.ASKEW], I.ART.plate.frames[6], "the askew plate differs from the straight one");
  });
  test("every colour of the art is in its palette", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) for (const r of f) for (const ch of r) if (ch !== ".") assert.ok(a.pal[ch], `${k}: ${ch}`);
  });
});
