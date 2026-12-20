// Fronleichnam (Corpus Christi, Germany): Western Easter + 60, one lead-up
// day (sorting petals, the board picture outdoors), the day at dawn and in
// the morning only (the carpet grows picture by picture, then the
// procession crosses it); the diary's step count only rises, the child is
// absent in the small hours and at dawn, geometry from the carpet box, and
// the art (the canopy group as one wide sprite, four growing pictures).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "fronleichnam-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", false], ["morning", false], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "lead", dayIndex: 0, daysToDay: 1, daysFromDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: false, dark: false, ...extra });
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ ...extra, phase, rising }));
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const chars = (frames) => new Set(frames.flat().join(""));

describe("Fronleichnam on the calendar", () => {
  const TABLE = [[2027, [5, 26], [5, 27]], [2028, [6, 14], [6, 15]], [2029, [5, 30], [5, 31]], [2030, [6, 19], [6, 20]], [2031, [6, 11], [6, 12]]];
  test("2027 to 2031: Wednesday the lead-up, Thursday the day, nothing either side", () => {
    for (const [y, lead, day] of TABLE) {
      const before = new Date(Date.UTC(y, lead[0] - 1, lead[1] - 1)), after = new Date(Date.UTC(y, day[0] - 1, day[1] + 1));
      assert.equal(beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1 < 1 ? 28 : before.getUTCDate() - 1) && beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1) === null ? null : beat(y, before.getUTCMonth() + 1, before.getUTCDate() - 1), null, `${y} two days before`);
      assert.deepEqual(beat(y, ...lead), ["lead", 0], `${y} lead`);
      assert.deepEqual(beat(y, ...day), ["day", 0], `${y} day`);
      assert.equal(beat(y, after.getUTCMonth() + 1, (after.getUTCDate() - 1) % 28 + 1) && beat(y, after.getUTCMonth() + 1, after.getUTCDate()), null, `${y} day after`);
    }
  });
  test("1950-2100: always a Thursday, 21 May to 24 June", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      const iso = T.DAY.iso(o.start), dt = new Date(`${iso}T12:00:00Z`);
      assert.equal(dt.getUTCDay(), 4, `${iso} Thursday`);
      assert.ok(iso.slice(5) >= "05-21" && iso.slice(5) <= "06-24", iso);
    }
  });
  test("the facts: Easter + 60, lead 1, after 0, day dawn and morning, six states, Germany, 0.3.3", () => {
    const ref = T.DATE.westernEaster(60);
    for (const y of [2027, 2029, 2031]) assert.deepEqual(S.date.occ(y), ref.occ(y), `${y}`);
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Bavaria", "Hesse", "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.equal(S.since, "0.3.3");
    assert.equal(S.name, "Fronleichnam");
    assert.deepEqual(S.aka, ["Prangertag", "Blumenteppich"]);
  });
});

describe("the story", () => {
  test("lead: sorting until dusk, the boards at dusk and evening; child from the morning, crates fill at dawn", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["sort", "sort", "sort", "sort", "boards", "boards"]);
    assert.deepEqual(cells().map((c) => I.plan(c).child), [false, false, true, true, true, true]);
    assert.deepEqual(cells().map((c) => I.plan(c).crates), [0, 1, 1, 1, 1, 1]);
    assert.deepEqual(cells().map((c) => I.plan(c).boardFrame), [0, 0, 0, 0, 0, 1]);
  });
  test("day: dawn grows the carpet picture by picture from the diary's steps, morning the finished carpet, other cells nothing", () => {
    const dawn = ctx({ part: "day", phase: "dawn" });
    const got = [];
    for (let total = 0; total <= 16; total++) { const p = I.plan(dawn, { carpet: total }); got.push([p.pic, p.from]); }
    assert.deepEqual(got, [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4]]);
    assert.deepEqual(I.carpetStepsFor(I.plan(dawn, { carpet: 6 })), [4, 2, 0, 0]);
    assert.deepEqual(I.carpetStepsFor(I.plan(ctx({ part: "day", phase: "morning" }))), [4, 4, 4, 4]);
    assert.equal(I.plan(ctx({ part: "day", phase: "morning" })).scene, "procession");
    for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ part: "day", phase, rising }));
      if (phase !== "dawn" && phase !== "morning") assert.equal(p.scene, null, `${phase}`);
      assert.equal(I.plan(ctx({ part: "after", phase, rising })).scene, null, `after ${phase}`);
    }
  });
  test("the diary: a mark already seen raises the dawn picture, a later morning step never lowers it", () => {
    const dawn = ctx({ part: "day", phase: "dawn" });
    let prev = -1;
    for (let total = 0; total <= 16; total++) {
      const steps = I.carpetStepsFor(I.plan(dawn, { carpet: total }));
      const sum = steps.reduce((a, b) => a + b, 0);
      assert.equal(sum, total, `total ${total}`);
      assert.ok(sum >= prev, "never backwards");
      prev = sum;
    }
    // One procession a window is run state, not diary/plan state: the plan carries no passed flag.
    const mp = I.plan(ctx({ part: "day", phase: "morning" }), { passed: true });
    assert.equal(mp.scene, "procession");
    assert.equal("passed" in mp, false);
    assert.equal("slip" in mp, false);
  });
  test("the about file's scenes are the plan's", () => {
    const about = JSON.parse(readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8"));
    const seen = new Set();
    for (const part of ["lead", "day"]) for (const c of cells({ part })) for (const st of [{}, { carpet: 5 }, { carpet: 16 }]) {
      const sc = I.plan(c, st).scene;
      if (sc) seen.add(sc);
    }
    assert.deepEqual([...seen].sort(), Object.keys(about.scenes).sort());
    // Only colours the crates actually hold (red, pink, yellow, white petals).
    assert.ok(!about.scenes.sort.includes("orange"), "sort names no colour that is not drawn");
  });
});

describe("weather and temperature", () => {
  const at = (extra) => I.plan(ctx({ part: "day", phase: "dawn", ...extra }));
  test("the tarpaulin in rain and exceptional weather at dawn and on the boards; stray petals only in wind; fog slows the colours; snow dusts the grass; the procession is never hurried", () => {
    for (const family of FAMILIES) {
      const p = at({ family, condition: family === "rain" ? "rainy" : "sunny" });
      assert.equal(p.tarp, family === "rain" || family === "exceptional", family);
      assert.equal(p.snow, family === "snow", family);
      assert.equal(p.fogSlow, family === "fog", family);
      assert.equal(p.scene, "lay", `${family} still lays`);
      const b = I.plan(ctx({ part: "lead", phase: "night", family, condition: family === "rain" ? "rainy" : "sunny" }));
      assert.equal(b.scene, "boards");
      assert.equal(b.tarp, family === "rain" || family === "exceptional", `boards ${family}`);
    }
    assert.equal(at({ family: "partly", condition: "windy" }).stray, true);
    assert.equal(at({ family: "partly", condition: "partlycloudy" }).stray, false);
    assert.equal(at({ family: "rain", condition: "rainy" }).wind, 0);
    assert.equal(at({ family: "storm", condition: "lightning-rainy" }).wind, 3);
  });
  test("never hurried: the procession speed the plan hands the walk is the same in every family and band", () => {
    for (const family of FAMILIES) for (const band of ["freezing", "hot", "mild"]) {
      const p = I.plan(ctx({ part: "day", phase: "morning", family, band, condition: family === "storm" ? "lightning-rainy" : "sunny" }));
      assert.equal(p.scene, "procession", `${family}/${band}`);
      assert.equal(p.speed, I.PROC_SPEED, `${family}/${band} speed is PROC_SPEED`);
      assert.equal(p.speed, 36, `${family}/${band} speed`);
    }
  });
});

describe("geometry", () => {
  const card = { l: 100, r: 500, top: 300 };
  const clearOfBox = (spot, box, half = 7) => spot + half <= box.x - 2 || spot - half >= box.x + box.w + 2;
  const onCard = (spot, c) => spot >= c.l + 8 && spot <= c.r - 8;
  test("figures flank the box in both orders: a box at the left end yields places only on its right, at the right end only on its left, all on the card and clear of the box", () => {
    const atLeft = I.flankSpots({ x: 104, w: 240 }, card);
    assert.ok(atLeft.length >= 1 && atLeft.every((s) => s > 344), `left-end box: ${atLeft}`);
    const atRight = I.flankSpots({ x: 256, w: 240 }, card);
    assert.ok(atRight.length >= 1 && atRight.every((s) => s < 256), `right-end box: ${atRight}`);
    const mid = I.flankSpots({ x: 220, w: 160 }, card);
    assert.ok(mid.length >= 2 && mid[0] < 220 && mid[1] > 380, `middle box: ${mid}`);
    for (const spots of [atLeft, atRight, mid]) {
      for (const s of spots) assert.ok(onCard(s, card), `${s} on the card`);
      for (let i = 1; i < spots.length; i++) assert.ok(Math.abs(spots[i] - spots[i - 1]) >= 24, `spots apart ${spots}`);
    }
    for (const s of atLeft) assert.ok(clearOfBox(s, { x: 104, w: 240 }));
    for (const s of atRight) assert.ok(clearOfBox(s, { x: 256, w: 240 }));
    for (const s of mid) assert.ok(clearOfBox(s, { x: 220, w: 160 }));
  });
  test("figures flank the box with the child counted: places that fit are counted, whoever has none is left out, the worker is last to go", () => {
    const names = ["makerW", "makerM", "child"];
    // Room for three: everyone is placed, the child on the card and clear.
    const three = I.assignFlank({ x: 220, w: 160 }, card, names);
    assert.deepEqual(three.map((s) => s.name), names);
    for (const s of three) assert.ok(onCard(s.x, card) && clearOfBox(s.x, { x: 220, w: 160 }), `${s.name} at ${s.x}`);
    // Room for two (box at the left end): the child is left out.
    const two = I.assignFlank({ x: 104, w: 240 }, card, names);
    assert.deepEqual(two.map((s) => s.name), ["makerW", "makerM"]);
    // Room for one: only the worker (first name) stands.
    const one = I.assignFlank({ x: 110, w: 340 }, card, names);
    assert.deepEqual(one.map((s) => s.name), ["makerW"]);
    assert.ok(one[0] && onCard(one[0].x, card));
    // No room at all: nobody, and no undefined spot.
    assert.deepEqual(I.assignFlank({ x: 120, w: 360 }, card, names), []);
  });
  test("zone centres run left to right inside the box, four pictures or three on a narrow carpet", () => {
    const box = { x: 150, w: 280 };
    assert.deepEqual([0, 1, 2, 3].map((i) => I.zoneX(box, i)), [185, 255, 325, 395]);
    assert.deepEqual([0, 1, 2].map((i) => I.zoneX(box, i, 3)), [150 + 140 / 3, 290, 150 + 700 / 3]);
    assert.equal(I.picCount(119), 3);
    assert.equal(I.picCount(120), 4);
    assert.equal(I.picCount(600), 4);
  });
  test("procession members keep their fixed gaps at every card width; narrow cards drop the server and the people behind", () => {
    const expect = {
      110: ["canopy"], 150: ["serverA", "canopy"], 180: ["serverA", "canopy"], 200: ["serverA", "serverB", "canopy", "folW", "folM"],
      270: ["serverA", "serverB", "canopy", "folW", "folM"], 300: ["serverA", "serverB", "canopy", "folW", "folM"],
      400: ["serverA", "serverB", "canopy", "folW", "folM"], 600: ["serverA", "serverB", "canopy", "folW", "folM"],
    };
    for (const [w, names] of Object.entries(expect)) {
      const ms = I.procMembers(+w, 1280);
      assert.deepEqual(ms.map((m) => m.name), names, `width ${w}`);
      const slots = ms.map((m) => m.slot).sort((a, b) => a - b);
      for (let i = 1; i < slots.length; i++) assert.ok(slots[i] - slots[i - 1] >= 26, `width ${w} gaps ${slots}`);
      for (const m of ms) if (m.slot !== 0) assert.ok(Math.abs(m.slot) >= 66, `width ${w} slot ${m.slot} clears the canopy group`);
    }
    // A phone screen takes the short train even on a wide card.
    assert.deepEqual(I.procMembers(360, 390).map((m) => m.name), ["serverA", "canopy"]);
    // No card at all: the bottom-edge train by screen width, empty below 110px of card.
    assert.deepEqual(I.procMembers(null, 1280).map((m) => m.name), ["serverA", "serverB", "canopy", "folW", "folM"]);
    assert.deepEqual(I.procMembers(100, 1280), []);
  });
  test("the day's direction is the date's own, the same whenever asked", () => {
    assert.equal(I.procDir("2027-05-27"), I.procDir("2027-05-27"));
    const dirs = new Set();
    for (let d = 1; d <= 28; d++) dirs.add(I.procDir(`2027-05-${String(d).padStart(2, "0")}`));
    assert.deepEqual([...dirs].sort(), [-1, 1]);
  });
  test("makers at dawn and watchers beside the carpet at every width, carpet at the left end, middle and right end", () => {
    for (const W of [110, 150, 180, 200, 270, 300, 400, 600]) {
      const c = { l: 1000, r: 1000 + W };
      const cw = I.carpetWFor(W);
      const birches = I.birchRects(c, W, 11);
      const pics = I.picCount(cw);
      const leftX = birches.length ? birches[0].x + birches[0].w + 2 : c.l + 3;
      const rightX = birches.length ? birches[1].x - 2 - cw : c.r - 3 - cw;
      for (const bx of [leftX, c.l + Math.round((W - cw) / 2), rightX]) {
        const box = { x: bx, w: cw };
        for (let pic = 0; pic <= 3; pic++) {
          const s = I.laySpots(box, c, pic, pics, birches);
          const Z = I.zoneX(box, Math.min(pic, pics - 1), pics);
          assert.equal(s.Z, Z, `W${W} box@${bx} pic${pic} zone`);
          assert.ok(s.t >= c.l + 8 && s.t <= c.r - 8, `W${W} box@${bx} pic${pic} trickler ${s.t} on card`);
          assert.ok(s.pr >= c.l + 8 && s.pr <= c.r - 8, `W${W} box@${bx} pic${pic} presser ${s.pr} on card`);
          assert.ok(s.t < Z && s.pr > Z, `W${W} box@${bx} pic${pic} makers either side of ${Z}: ${s.t},${s.pr}`);
          assert.ok(s.pr - s.t >= 20, `W${W} box@${bx} pic${pic} makers apart`);
          assert.ok(s.t + 6 >= Z - 8 && s.t + 6 <= Z + 8, `W${W} box@${bx} pic${pic} hand ${s.t + 6} at the picture ${Z}`);
          for (const b of birches) for (const x of [s.t, s.pr]) {
            assert.ok(x <= b.x - 9 || x >= b.x + b.w + 9, `W${W} box@${bx} pic${pic} maker ${x} clear of birch ${JSON.stringify(b)}`);
          }
        }
        // The carpet never reaches onto a birch.
        for (const b of birches) assert.ok(box.x + box.w <= b.x || box.x >= b.x + b.w, `W${W} box@${bx} off birch`);
        // Watchers: beside the carpet between its end and the birch, or none.
        const ws = I.watcherSpots(box, c, birches);
        for (const wx of ws) {
          assert.ok(wx >= c.l + 8 && wx <= c.r - 8, `W${W} box@${bx} watcher ${wx} on card`);
          assert.ok(wx + 7 <= box.x - 2 || wx - 7 >= box.x + box.w + 2, `W${W} box@${bx} watcher ${wx} off the carpet`);
          for (const b of birches) assert.ok(wx + 7 <= b.x - 2 || wx - 7 >= b.x + b.w + 2, `W${W} box@${bx} watcher ${wx} clear of birch`);
        }
        if (W === 110) assert.equal(ws.length, 0, "no room beside the carpet on a 110px card");
      }
    }
  });
  test("card picks use the scene's own limits: width at least propLeg's 120px floor and zoneBox's prop width + 2x8px inset, room the leg's room", () => {
    assert.equal(I.CARPET_ROOM, 46);
    assert.equal(I.TABLE_ROOM, 50);
    assert.equal(I.BOARDS_ROOM, 44);
    // zoneBox0 draws nothing below spec.w + 2*inset (inset 8 in every spec here); propLeg falls to another
    // card below 120px. At the carpet minimum the drawn carpet fills the card exactly.
    assert.equal(I.carpetWFor(I.CARPET_MIN_W) + 16, I.CARPET_MIN_W);
    assert.ok(I.CARPET_MIN_W >= 120, "carpet width reaches propLeg's floor");
    assert.ok(I.TABLE_MIN_W >= 120 && I.TABLE_MIN_W >= I.TABLE[0][0].length + 16, "table width");
    assert.ok(I.BOARDS_MIN_W >= 120 && I.BOARDS_MIN_W >= I.BOARDS[0][0].length + 16, "boards width");
  });
  test("dawn growth spreads over the pictures there are: three pictures clamp the fourth scene to the finished third", () => {
    assert.deepEqual(I.dawnPicFor(0, 3), { pic: 0, from: 0 });
    assert.deepEqual(I.dawnPicFor(5, 3), { pic: 1, from: 1 });
    assert.deepEqual(I.dawnPicFor(11, 3), { pic: 2, from: 3 });
    assert.deepEqual(I.dawnPicFor(12, 3), { pic: 2, from: 4 });
    assert.deepEqual(I.dawnPicFor(16, 3), { pic: 2, from: 4 });
    assert.deepEqual(I.dawnPicFor(13, 4), { pic: 3, from: 1 });
    assert.deepEqual(I.dawnPicFor(16, 4), { pic: 3, from: 4 });
  });
  test("finished-carpet walk places: every figure its own place 16px from the next, or home; on card, clear of birch and carpet end", () => {
    for (const W of [120, 150, 200, 300, 400, 600]) {
      const c = { l: 1000, r: 1000 + W };
      const cw = I.carpetWFor(W);
      const birches = I.birchRects(c, W, 11);
      const pics = I.picCount(cw);
      const leftX = birches.length ? birches[0].x + birches[0].w + 2 : c.l + 3;
      const rightX = birches.length ? birches[1].x - 2 - cw : c.r - 3 - cw;
      for (const bx of [leftX, c.l + Math.round((W - cw) / 2), rightX]) {
        const box = { x: bx, w: cw };
        for (let pic = 0; pic <= 3; pic++) {
          const s = I.laySpots(box, c, pic, pics, birches);
          const clearOfBirches = (x) => birches.every((b) => x < b.x - 9 || x > b.x + b.w + 9);
          let holderX = null;
          for (const cand of [box.x - 26, box.x + box.w + 26]) {
            if (cand >= c.l + 8 && cand <= c.r - 8 && clearOfBirches(cand) && Math.abs(cand - s.t) > 24 && Math.abs(cand - s.pr) > 24) { holderX = cand; break; }
          }
          const ws = I.walkSpots(box, c, birches, holderX, s.t, s.pr);
          const spots = [...(holderX != null ? [holderX] : []), ws.t != null ? ws.t : s.t, ws.pr != null ? ws.pr : s.pr];
          for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) {
            assert.ok(Math.abs(spots[i] - spots[j]) >= 16, `W${W} box@${bx} pic${pic} figures apart ${spots}`);
          }
          for (const x of [ws.t, ws.pr].filter((v) => v != null)) {
            assert.ok(x >= c.l + 8 && x <= c.r - 8, `W${W} walk ${x} on card`);
            assert.ok(x + 7 <= box.x - 2 || x - 7 >= box.x + box.w + 2, `W${W} walk ${x} off carpet`);
            for (const b of birches) assert.ok(x < b.x - 9 || x > b.x + b.w + 9, `W${W} walk ${x} clear of birch`);
          }
          assert.ok(ws.t === null || ws.pr === null || ws.t !== ws.pr, `W${W} makers never share a place`);
        }
      }
    }
  });
  test("wind drift: to the side with room, the resting petal and the fetcher's target on the card and clear of birches", () => {
    for (const W of [120, 150, 300, 600]) {
      const c = { l: 1000, r: 1000 + W };
      const cw = I.carpetWFor(W);
      const birches = I.birchRects(c, W, 11);
      const pics = I.picCount(cw);
      for (const bx of [c.l + 8, c.l + Math.round((W - cw) / 2), c.r - 8 - cw]) {
        const box = { x: bx, w: cw };
        for (let pic = 0; pic < pics; pic++) {
          const s = I.laySpots(box, c, pic, pics, birches);
          const sx = s.t + 6;
          const d = I.petalDrift(sx, c, birches, c.l + 26, c.r - 26);
          const rest = sx + d.dir * d.far;
          assert.ok(d.far <= 68 && d.far >= 6, `W${W} drift far ${d.far}`);
          assert.ok(rest >= c.l + 8 && rest + 4 <= c.r - 8, `W${W} petal rests on card at ${rest}`);
          assert.ok(d.target >= c.l + 8 && d.target <= c.r - 8, `W${W} fetcher target ${d.target} on card`);
          for (const b of birches) {
            assert.ok(rest + 2 <= b.x - 9 || rest + 2 >= b.x + b.w + 9, `W${W} petal clear of birch at ${rest}`);
            assert.ok(d.target < b.x - 9 || d.target > b.x + b.w + 9, `W${W} fetcher clear of birch at ${d.target}`);
          }
        }
      }
    }
    // A short birch-free stretch: drift goes to the roomier side and stops short of 68px.
    const d = I.petalDrift(92, { l: 0, r: 185 }, [{ x: 4, w: 11 }, { x: 170, w: 11 }], 26, 159);
    assert.equal(d.dir, 1);
    assert.equal(d.far, 65);
  });
  test("bottom-edge stretch: the group crosses only part of the edge around the stage carpet, inside 30s at any width", () => {
    for (const W of [390, 800, 1280, 1920, 2560]) {
      const cw = Math.max(180, Math.min(460, W - 16));
      const box = { x: (W - cw) / 2, w: cw };
      const [a, b] = I.bottomSeg(box, { l: 0, r: W }, 1);
      const [c2, d2] = I.bottomSeg(box, { l: 0, r: W }, -1);
      assert.deepEqual([c2, d2], [b, a]);
      assert.ok(a >= 0 && b <= W, `stretch ${a}..${b} inside ${W}`);
      assert.ok(a <= box.x && b >= box.x + cw, `stretch around the carpet ${box.x}..${box.x + cw}`);
      const ms = I.procMembers(null, W);
      const delay = (Math.max(...ms.map((m) => m.slot)) - Math.min(...ms.map((m) => m.slot))) / I.PROC_SPEED;
      assert.ok((b - a) / I.PROC_SPEED + delay < 30, `W${W} whole scene ${(b - a) / I.PROC_SPEED + delay}s`);
    }
  });
});

describe("the art", () => {
  const size = (frames) => { const h = frames[0].length, w = frames[0][0].length; for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, JSON.stringify(f)); } return [w, h, frames.length]; };
  test("sizes and frame counts", () => {
    assert.deepEqual(size(I.MAKER_W), [14, 20, 10]);
    assert.deepEqual(size(I.MAKER_M), [14, 20, 10]);
    assert.deepEqual(size(I.CHILD), [10, 13, 2]);
    assert.deepEqual(size(I.SERVER), [12, 16, 4]);
    assert.deepEqual(size(I.CANOPY), [48, 27, 4]);
    assert.deepEqual(size(I.TABLE), [42, 20, 2]);
    assert.deepEqual(size(I.BOARDS), [38, 16, 2]);
    assert.deepEqual(size(I.BIRCH), [11, 24, 1]);
    assert.deepEqual(size(I.FERN), [12, 4, 1]);
    assert.equal([...I.FERN[0][3]].filter((ch) => ch !== ".").length, 1, "fern fronds rise from one base point");
    for (const m of I.MOTIFS) assert.deepEqual(size(m), [16, 9, 5]);
  });
  test("each picture grows petal by petal: every step adds pixels, none is lost, the bare bed is empty", () => {
    for (const [kind, frames] of I.MOTIF_KINDS.map((k, i) => [k, I.MOTIFS[i]])) {
      assert.ok([...frames[0].join("")].every((ch) => ch === "."), `${kind} starts as grass`);
      for (let f = 1; f <= 4; f++) {
        let added = 0;
        for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) {
          const before = frames[f - 1][y][x], now = frames[f][y][x];
          if (before !== ".") assert.equal(now, before, `${kind} step ${f} keeps its petals`);
          if (before === "." && now !== ".") added++;
        }
        assert.ok(added > 0, `${kind} step ${f} grows`);
      }
    }
  });
  test("the canopy group in one sprite: wide cloth, four poles, the white cope and the golden sunburst clear of pole and bearers, no eye on the priest", () => {
    const f = I.CANOPY[0];
    const cloth = f.join("").split("").filter((ch) => ch === "C").length;
    assert.ok(cloth >= 24, `cloth ${cloth}`);
    const poleCols = [];
    for (let x = 0; x < 48; x++) { let n = 0; for (let y = 6; y <= 15; y++) if (f[y][x] === "b") n++; if (n >= 6) poleCols.push(x); }
    assert.equal(poleCols.length, 4, `poles ${poleCols}`);
    assert.ok(f.flat().join("").includes("nnnn"), "white cope");
    const gold = f.flat().join("").split("").filter((ch) => ch === "G").length;
    assert.ok(gold >= 20, `sunburst and trim ${gold}`);
    for (let k = 1; k < 4; k++) assert.notDeepEqual(I.CANOPY[k], I.CANOPY[k - 1], `walking frame ${k}`);
    // A clear pixel all round the sunburst disc and rays (x25-31, y7-12):
    // no pole, head or hair pixel next to a gold one (the window n inside
    // the disc is part of it).
    for (let y = 7; y <= 12; y++) for (let x = 25; x <= 31; x++) {
      if (f[y][x] !== "G") continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const ch = f[y + dy] && f[y + dy][x + dx];
        assert.ok(ch === "." || ch === "G" || ch === "n", `sunburst (${x},${y}) neighbour (${x + dx},${y + dy}) is ${ch}`);
      }
    }
    // No eye on the priest's face (x20-24, y8-10).
    for (let y = 8; y <= 10; y++) for (let x = 20; x <= 24; x++) assert.notEqual(f[y][x], "k", `priest face (${x},${y})`);
    // The bearers are not all alike: their hair differs.
    assert.equal(f[8][7], "k", "back bearer black hair");
    assert.equal(f[9][13], "H", "back near bearer brown hair");
    assert.equal(f[8][34], "a", "front bearer fair hair");
    assert.notDeepEqual(I.FL_PALS.server, I.FL_PALS.serverB, "the two servers differ");
    assert.ok(I.ART.serverB, "second server sprite");
  });
  test("every colour is in its palette; snow overlays share the figures' grids", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const fr of d.frames) for (const row of fr) for (const ch of row) assert.ok(ch === "." || ch in d.pal, `${name}: ${ch}`);
    for (const [fig, ov] of [["makerW", "makerWSnow"], ["makerM", "makerMSnow"], ["child", "childSnow"], ["server", "serverSnow"], ["folW", "folWSnow"], ["folM", "folMSnow"]]) {
      const a = I.ART[fig].frames, b = I.ART[ov].frames;
      assert.equal(b.length, a.length, ov);
      assert.deepEqual([b[0][0].length, b[0].length], [a[0][0].length + 2, a[0].length + 2], ov);
    }
    assert.deepEqual([...chars(I.MAKER_W)].filter((ch) => !"sTkHBaprynb.".includes(ch)), []);
  });
  test("no two neighbours share face and coat: the makers and followers differ in dress or hair", () => {
    assert.notDeepEqual(I.FL_PALS.makerW.T, I.FL_PALS.makerM.T);
    assert.notDeepEqual(I.FL_PALS.folW.T, I.FL_PALS.folM.T);
    assert.notDeepEqual(I.FL_PALS.makerW.H, I.FL_PALS.makerM.H);
    assert.ok(I.MAKER_W[0].join("").includes("H"), "hair");
    assert.ok(!I.CHILD.flat().join("").includes("T") || I.FL_PALS.child.T !== I.FL_PALS.makerW.T, "child dressed apart");
  });
});
