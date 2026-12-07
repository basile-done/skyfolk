// Passagem de Ano, New Year in Portugal: the window on the calendar (31 Dec
// – 1 Jan, across the year, no lead-up, no afterglow), the scene each day
// and phase plays (the raisins counted in the morning, the chair in the
// afternoon, the midnight and the noise taking turns all evening, the
// rockets few in a window; the swim, the broom and the stroll on the 1st), the swim
// in the weather, where the things go, and the sprite and content rules
// (twelve raisins, the glasses only from the evening, the banknote only in
// the host's hand up, the fireworks never white, no text).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "passagem-de-ano-pt";
const S = T.season(ID);
const I = S.internals;
const { ART, PDA_PAL, ADULT, KID, SWIM, TABLE, CHAIR, BEACH, RAISIN_AT, PDA_SKY, LATE_SKY, SAND, SEAT_ROW, WAIST, BEACH_H, ROCKETS, EAT, HOLD, STEP, NOTE, STOP, BANG, LIDS, REACH, WADE, SPLASH, TOWEL, SHIVER, plan, marks, played, swimOf, spots, tableFrame, people } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const day = (dayIndex, phase, o = {}, st = {}, w = {}) => plan({ part: "day", phase, family: "clear", band: "cool", condition: "sunny", rising: null, dayIndex, daysToDay: 0, daysFromDay: 0, partDays: 2, ...o }, st, w);
// A window of n sequences at one phase, each played through (or, did(i) false, cut short). → their plans
const windowOf = (dayIndex, o, n, did = () => true) => {
  let w = {};
  return Array.from({ length: n }, (_, i) => { const p = day(dayIndex, o.phase, o, {}, w); w = played(w, p, did(i)); return p; });
};
const EVENING = [{ phase: "dusk" }, { phase: "night", rising: false }, { phase: "night" }];
const count = (rows, ch) => rows.join("").split(ch).length - 1;

describe("passagem-de-ano-pt on the calendar", () => {
  test("31 Dec and 1 Jan, across the year; nothing on 30 Dec or 2 Jan, 2026–2045", () => {
    for (let y = 2026; y <= 2045; y++) {
      assert.equal(beat(y, 12, 30), null, `${y} 30 Dec`);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.equal(beat(y + 1, 1, 2), null, `${y + 1} 2 Jan`);
    }
  });
  test("a Portuguese show, nationwide, named Passagem de Ano, with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Passagem de Ano");
    assert.equal(S.snowCaps, true);
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name), "a name no other show has");
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-12-31"), [ID, "day", 0]);
    assert.deepEqual(at("2028-01-01"), [ID, "day", 1]);
    assert.equal(at("2027-12-30"), null);
    assert.equal(at("2028-01-02"), null);
    assert.equal(at("2027-12-31", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("passagem-de-ano-pt: the scene per day and phase", () => {
  test("31 Dec: a guest in the small hours, the raisins counted early, the chair in the afternoon", () => {
    const small = day(0, "night", { rising: true });
    assert.deepEqual([small.scene, small.table, small.chair, small.clock], ["quiet", tableFrame(0, false), false, null]);
    for (const phase of ["dawn", "morning"]) {
      assert.deepEqual([day(0, phase).scene, day(0, phase).again, day(0, phase).table], ["raisins", false, 0]);
      assert.deepEqual([day(0, phase, {}, { counted: true }).again, day(0, phase, {}, { counted: true }).table], [true, 12], "counted: a look at the full dish");
    }
    const aft = day(0, "afternoon");
    assert.deepEqual([aft.scene, aft.again, aft.table, aft.chair], ["chair", false, 12, false], "the chair comes when it is carried in");
    assert.deepEqual([day(0, "afternoon", {}, { chair: true }).again, day(0, "afternoon", {}, { chair: true }).chair], [true, true]);
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(day(0, phase).rockets, 0, "no fireworks by day");
  });
  test("31 Dec in the evening: every window opens with the midnight, then the noise and the midnight take turns", () => {
    for (const o of EVENING.slice(0, 2)) {
      const p = day(0, o.phase, o);
      assert.deepEqual([p.opener, p.scene, p.table, p.chair, p.clock, p.rockets], ["midnight", "noise", tableFrame(12, true), true, "almost", 2], o.phase);
      const seq = windowOf(0, o, 8);
      assert.deepEqual(seq.map((q) => q.opener || q.scene), ["midnight", "noise", "midnight", "noise", "midnight", "noise", "midnight", "noise"], o.phase);
      const q = seq[1];
      assert.deepEqual([q.opener, q.scene, q.table, q.clock], [null, "noise", tableFrame(0, true), "past"]);
      for (const m of seq.filter((x) => x.opener)) assert.deepEqual([m.table, m.clock], [tableFrame(12, true), "almost"], "a full dish and the clock before twelve each time");
      assert.deepEqual(seq.map((x) => x.rockets), [2, 1, 0, 0, 0, 0, 0, 0], "two after the first midnight, one in the first noise, then none");
    }
    assert.deepEqual(day(0, "night", { rising: null }).opener, "midnight", "a night whose sun is not known to rise is the evening");
  });
  test("31 Dec in the evening: a midnight cut short plays again; the rockets of a window never pass ROCKETS", () => {
    const o = EVENING[1], seq = windowOf(0, o, 5, (i) => i !== 0);
    assert.deepEqual(seq.map((q) => q.opener || q.scene), ["midnight", "midnight", "noise", "midnight", "noise"]);
    assert.ok(seq.reduce((n, q) => n + q.rockets, 0) <= ROCKETS);
    assert.ok(ROCKETS <= 3, "few");
    assert.deepEqual(played({}, { opener: null, scene: "raisins", rockets: 0 }, true), { struck: false, fired: 0 });
  });
  test("1 Jan: home in the small hours, the swim in the morning, the broom in the afternoon, a stroll from dusk", () => {
    const small = day(1, "night", { rising: true });
    assert.deepEqual([small.scene, small.table, small.clock, small.rockets], ["home", tableFrame(0, true), "past", 1]);
    assert.deepEqual(windowOf(1, { phase: "night", rising: true }, 6).map((q) => q.rockets), [1, 0, 0, 0, 0, 0], "one rocket in a window of the small hours");
    for (const phase of ["dawn", "morning"]) assert.deepEqual([day(1, phase).scene, day(1, phase).beach, day(1, phase).table], ["swim", true, null]);
    assert.deepEqual([day(1, "afternoon").scene, day(1, "afternoon").broom], ["broom", true]);
    for (const o of EVENING.slice(0, 2)) assert.deepEqual([day(1, o.phase, o).scene, day(1, o.phase, o).broom, day(1, o.phase, o).rockets], ["stroll", true, 0]);
  });
  test("every phase of both days plays a scene (a night-only day, a day without night, polar day)", () => {
    const SCENES = new Set(["quiet", "raisins", "chair", "midnight", "noise", "home", "swim", "broom", "stroll"]);
    for (const d of [0, 1]) for (const [phase, rising] of [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false], ["night", null]]) {
      const p = day(d, phase, { rising });
      assert.ok(SCENES.has(p.scene), `${d} ${phase} ${rising}`);
      if (p.opener) assert.ok(SCENES.has(p.opener));
    }
  });
  test("marks: the raisins counted, the chair set; the midnight is the window's, not the date's", () => {
    assert.deepEqual(marks({}, "raisins"), { counted: true });
    assert.deepEqual(marks({ counted: true }, "chair"), { counted: true, chair: true });
    assert.deepEqual(marks({}, "midnight"), {});
    assert.deepEqual(marks({ counted: true }, "noise"), { counted: true });
  });
});

describe("passagem-de-ano-pt: the swim keeps to the sky as it is", () => {
  const w = (family, band, condition = "sunny") => swimOf({ family, band, condition });
  test("a storm or wild weather: to the knees and straight out, the sea rough; otherwise a full dip", () => {
    for (const f of ["storm", "exceptional"]) assert.deepEqual([w(f, "cool").dip, w(f, "cool").sea], ["brief", 1]);
    for (const f of ["clear", "partly", "cloudy", "rain", "snow", "fog"]) assert.equal(w(f, "cool").dip, "swim", f);
    assert.equal(w("partly", "mild", "windy").sea, 1, "a rough sea in the wind");
    assert.equal(w("fog", "cool").sea, 2, "grey in fog");
    assert.equal(w("clear", "hot").sea, 0);
  });
  test("a shiver only in the cold and freezing bands, never from the date", () => {
    for (const b of ["freezing", "cold"]) assert.equal(w("clear", b).shiver, true);
    for (const b of ["cool", "mild", "warm", "hot"]) assert.equal(w("clear", b).shiver, false);
  });
});

describe("passagem-de-ano-pt: where the things go", () => {
  const c = (name, width) => ({ el: name, width });
  test("the widest card to stand on carries the things; the clock on another upper card", () => {
    assert.deepEqual(spots([c("a", 180), c("b", 320), c("d", 240)], [c("a", 180), c("b", 320)]), { main: "b", clock: { el: "a", zone: "top-right" } });
    assert.deepEqual(spots([c("b", 320)], [c("b", 320)]), { main: "b", clock: { el: "b", zone: "top-left" } }, "one wide card: the clock in its other corner");
    assert.deepEqual(spots([c("b", 240)], [c("b", 240)]), { main: "b", clock: null });
    assert.deepEqual(spots([], [c("x", 150), c("y", 150)]), { main: "x", clock: { el: "y", zone: "top-right" } }, "no card to stand on: the first upper card");
    assert.deepEqual(spots([], []), { main: null, clock: null });
  });
});

describe("passagem-de-ano-pt: the art", () => {
  test("every sprite's frames are the same size, in the show's palette", () => {
    for (const [name, a] of Object.entries(ART)) {
      const w = a.frames[0][0].length, h = a.frames[0].length;
      for (const f of a.frames) {
        assert.equal(f.length, h, name);
        for (const row of f) {
          assert.equal(row.length, w, name);
          for (const ch of row) assert.ok(ch === "." || ch in (a.pal || PDA_PAL), `${name}: ${ch}`);
        }
      }
    }
    assert.deepEqual([ADULT.length, KID.length, SWIM.length], [14, 12, 11]);
    assert.deepEqual([ADULT[0][0].length, ADULT[0].length, KID[0][0].length, KID[0].length], [12, 17, 10, 14]);
  });
  test("the dish holds 0 to 12 raisins, the twelve apart; the glasses only from the evening", () => {
    assert.equal(TABLE.length, 26);
    assert.equal(new Set(RAISIN_AT.map(([x, y]) => `${x},${y}`)).size, 12);
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) assert.ok(Math.abs(RAISIN_AT[i][0] - RAISIN_AT[j][0]) + Math.abs(RAISIN_AT[i][1] - RAISIN_AT[j][1]) >= 2, "no two raisins touch side by side");
    for (const gl of [false, true]) for (let n = 0; n <= 12; n++) {
      const f = TABLE[tableFrame(n, gl)];
      assert.equal(count(f, "p"), n, `${n} raisins`);
      assert.equal(count(f, "q") > 0, gl, "plain glasses only in the evening frames");
    }
  });
  test("raisins only at the mouth or in the hand; the banknote only up in the hand or on the step", () => {
    for (const [i, f] of ADULT.entries()) {
      assert.equal(count(f, "p") > 0, i === EAT || i === HOLD, `adult frame ${i}`);
      assert.equal(count(f, "x") > 0, i === STEP || i === NOTE, `adult frame ${i}`);
    }
    for (const [i, f] of KID.entries()) {
      assert.equal(count(f, "p") > 0, i === EAT || i === HOLD, `child frame ${i}`);
      assert.equal(count(f, "i") > 0, i === LIDS || i === LIDS + 1, `child frame ${i}: the lids`);
    }
    assert.ok(count(ADULT[BANG], "i") > 0 && count(ADULT[BANG + 1], "b") > 0, "the pot and the spoon");
    assert.ok(STOP > NOTE && REACH === 11);
  });
  test("the swimmer: a swimsuit, bare feet, the waves at the waist, the towel", () => {
    const sw = people("swimmer");
    assert.equal(count(sw[0].slice(13), "k"), 0, "bare feet");
    assert.ok(count(sw[0], "u") > 0, "the swimsuit");
    for (const f of [WADE, SPLASH]) assert.ok(count(sw[f].slice(WAIST, WAIST + 1), "n") > 0 && sw[f].slice(WAIST + 1).every((r) => /^\.+$/.test(r)), `frame ${f}: in to the waist`);
    for (const f of [TOWEL, SHIVER]) assert.ok(count(sw[f], "r") > 0 && count(sw[f], "n") > 0, `frame ${f}: the striped towel`);
    assert.ok(count(sw[0].slice(0, 5), "k") >= 1, "an eye");
  });
  test("the chair's seat, the beach's sand and sea", () => {
    assert.equal(CHAIR[SEAT_ROW], "llllllll");
    for (const f of BEACH) { assert.equal(f.length, BEACH_H); assert.equal(f[BEACH_H - 1][0], "t"); assert.notEqual(f[BEACH_H - 1][SAND], "t"); }
    const calm = BEACH[0], waterRows = calm.filter((row) => row[SAND + 1] !== ".").length;
    assert.equal(waterRows, 17 - WAIST, "the sea comes up to the swimmer's waist line");
    const count = (f, chs) => f.join("").split("").filter((ch) => chs.includes(ch)).length;
    assert.ok(count(BEACH[1], "n") >= 2 * count(BEACH[0], "n"), "the rough sea has far more white caps");
    assert.ok(count(BEACH[1], "u") >= 2 * count(BEACH[0], "u"), "the rough sea is darker");
    assert.ok(BEACH[1].slice(0, 2).some((row) => row.slice(SAND).includes("n")), "its crests rise above the calm sea's surface");
  });
  test("the fireworks' colours: pairs of #rrggbb, never near white", () => {
    for (const pair of [...PDA_SKY, ...LATE_SKY]) for (const c of pair) {
      assert.match(c, /^#[0-9a-f]{6}$/);
      const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      assert.ok(Math.min(...v) < 200, c);
    }
  });
  test("the small hours' lone rocket is no louder than midnight's", () => {
    const lum = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const sat = (c) => { const v = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return Math.max(...v) - Math.min(...v); };
    const most = (f) => Math.max(...PDA_SKY.flat().map(f));
    for (const c of LATE_SKY.flat()) { assert.ok(lum(c) <= most(lum), c); assert.ok(sat(c) < most(sat), c); }
  });
});
