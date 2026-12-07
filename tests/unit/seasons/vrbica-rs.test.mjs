// Vrbica, Lazarus Saturday in Serbia: the window on the calendar (one main
// day, Orthodox Easter − 8, nothing before or after), the scene each phase
// plays (the bells laid out in the small hours, the children dressed at dawn
// and in the morning, the church in the afternoon, the twigs home at dusk,
// a bell laid down in the evening), how the weather plays it, and the
// sprite and content rules (the bells and the plain ribbon, the twig, no red
// and no blue anywhere, so never the tricolour).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "vrbica-rs";
const S = T.season(ID);
const I = S.internals;
const { plan, ART, VR_PAL, CH_PAL, RIBBON, CHURCH_H, ROOM, K, A, SH, SHELF, CHURCH, DING, kidFrame, kidSheet, adultSheet, BELL_CX, BELL_Y } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const COND = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (phase, o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase, rising: phase === "night" ? false : ["dawn", "morning"].includes(phase), part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, ...o });
const CELLS = [["ready", { phase: "night", rising: true }], ["dress", { phase: "dawn" }], ["dress", { phase: "morning" }], ["church", { phase: "afternoon" }], ["home", { phase: "dusk" }], ["rest", { phase: "night", rising: false }], ["rest", { phase: "night", rising: null }]];

describe("vrbica-rs on the calendar", () => {
  test("one main day, Lazarus Saturday (Orthodox Easter − 8), 2027–2031, the research's samples included; nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 4, 24], [2028, 4, 8], [2029, 3, 31], [2030, 4, 20], [2031, 4, 5]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.DAY.date(T.DAY.num(y, m, d)).getUTCDay(), 6, `${y}: a Saturday`);
      assert.equal(beat(...[y, m, d - 1]), null, `${y} Friday`);
      const n = T.DAY.num(y, m, d) + 1, t = T.DAY.date(n);
      assert.equal(beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()), null, `${y} Sunday`);
    }
  });
  test("its facts: the rule, no lead-up or afterglow, Serbia nationwide, snow caps", () => {
    assert.equal(S.name, "Vrbica");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.snowCaps, true);
    assert.deepEqual(T.factsOf(S).date, ["orthodoxEaster", -8, 1]);
    assert.ok(S.aka.includes("Lazareva subota"));
  });
});

describe("vrbica-rs: the scene of each phase", () => {
  test("small hours ready, dawn and morning dress, afternoon church, dusk home, the evening rest: in every family and band", () => {
    for (const [want, o] of CELLS) for (const family of FAMILIES) for (const band of BANDS) {
      assert.equal(plan(ctx(o.phase, { ...o, family, condition: COND[family], band })).scene, want, `${JSON.stringify(o)} ${family} ${band}`);
    }
  });
  test("the shelf's picture at the start and the end of each scene", () => {
    const at = (o) => plan(ctx(o.phase, o)).shelf;
    assert.deepEqual(at({ phase: "night", rising: true }), [SH.LAMP, SH.LAID], "the bells laid out");
    assert.deepEqual(at({ phase: "dawn" }), [SH.LAID, SH.LAMP], "the bells taken");
    assert.deepEqual(at({ phase: "afternoon" }), [SH.LAMP, SH.LAMP]);
    assert.deepEqual(at({ phase: "dusk" }), [SH.LAMP, SH.TWIGS], "the twigs stood by the lamp");
    assert.deepEqual(at({ phase: "night", rising: false }), [SH.TWIGS, SH.BELL], "a bell laid by them");
  });
  test("the cast: the mother alone in the small hours, she and the children at dawn, the family in the afternoon and at dusk, mother and girl in the evening", () => {
    assert.deepEqual(plan(ctx("night", { rising: true })).cast, ["mother"]);
    assert.deepEqual(plan(ctx("dawn")).cast, ["mother", "k0", "k1"]);
    assert.deepEqual(plan(ctx("afternoon")).cast.slice().sort(), ["father", "k0", "k1", "mother"]);
    assert.deepEqual(plan(ctx("dusk")).cast.slice().sort(), ["father", "k0", "k1", "mother"]);
    assert.deepEqual(plan(ctx("night")).cast, ["girl", "mother"]);
  });
  test("the weather: no hopping in a storm or the exceptional, rings by the wind, the church lit in fog and storm, snow on its roofs, speed, the lamp's glow, the lantern", () => {
    for (const family of FAMILIES) {
      const p = plan(ctx("afternoon", { family, condition: COND[family] }));
      assert.equal(p.hop, !["storm", "exceptional"].includes(family), family);
      assert.equal(p.lit, ["storm", "exceptional", "fog"].includes(family), family);
      assert.equal(p.snow, family === "snow", family);
    }
    assert.equal(plan(ctx("afternoon", { family: "rain", condition: "rainy" })).rings, 2, "wet");
    assert.equal(plan(ctx("afternoon")).rings, 3, "a breeze");
    assert.equal(plan(ctx("afternoon", { family: "partly", condition: "windy" })).rings, 4, "windy");
    assert.equal(plan(ctx("afternoon")).speed, 56);
    assert.equal(plan(ctx("afternoon", { family: "storm", condition: "lightning-rainy" })).speed, 84, "a hurry");
    assert.equal(plan(ctx("afternoon", { band: "hot" })).speed, 48);
    assert.equal(plan(ctx("afternoon")).glow, 0);
    assert.equal(plan(ctx("afternoon", { family: "fog", condition: "fog" })).glow, 40);
    for (const o of [{ phase: "dusk" }, { phase: "night" }, { phase: "night", rising: true }]) assert.equal(plan(ctx(o.phase, o)).glow, 40);
    assert.equal(plan(ctx("afternoon")).lantern, null);
    assert.equal(plan(ctx("afternoon", { family: "fog", condition: "fog" })).lantern, "father");
    assert.equal(plan(ctx("night", { rising: true })).lantern, "mother");
    assert.equal(plan(ctx("night")).lantern, "mother");
  });
});

describe("vrbica-rs: sprites and content", () => {
  const used = (frames) => new Set(frames.flat().join(""));
  test("sizes and frame counts", () => {
    for (const k of ["girl", "girlBell", "girlTwig", "boy", "boyBell", "boyTwig"]) {
      assert.equal(ART[k].frames.length, 9, k);
      for (const f of ART[k].frames) { assert.equal(f.length, 15, k); for (const r of f) assert.equal(r.length, 12, k); }
    }
    for (const k of ["mother", "father"]) {
      assert.equal(ART[k].frames.length, 8, k);
      for (const f of ART[k].frames) { assert.equal(f.length, 19, k); for (const r of f) assert.equal(r.length, 12, k); }
    }
    assert.equal(SHELF.length, 6);
    for (const f of SHELF) { assert.equal(f.length, 16); for (const r of f) assert.equal(r.length, 24); }
    assert.equal(CHURCH.length, 4);
    for (const f of CHURCH) { assert.equal(f.length, CHURCH_H); for (const r of f) assert.equal(r.length, 21); }
    assert.deepEqual([DING.length, DING[0].length], [4, 9]);
  });
  test("the bell hangs from the green ribbon at the neck on every belled frame, and only there; the twig only on the twig sheets", () => {
    for (const kind of ["girl", "boy"]) for (let f = 0; f < 9; f++) {
      const plain = kidFrame(kind, f), bell = kidFrame(kind, f, { bell: true }), twig = kidFrame(kind, f, { bell: true, twig: true });
      assert.ok(!/[cGt]/.test(plain.join("")), `${kind} ${f}: plain`);
      assert.ok(bell[BELL_Y].includes("c") && bell[BELL_Y + 1].includes("ccc") && bell[5].includes("GGGG"), `${kind} ${f}: the bell and its ribbon`);
      assert.ok(Math.abs(bell[BELL_Y].indexOf("c") - BELL_CX) <= 1, `${kind} ${f}: on the chest`);
      assert.ok(!/[tC]/.test(bell.join("")) && /t/.test(twig.join("")) && /C/.test(twig.join("")), `${kind} ${f}: the twig`);
    }
    assert.ok(used(kidSheet("girl", { bell: true })).has("F"), "the wreath's flowers");
  });
  test("never the tricolour: no PAL red, dark red or blue in any sprite, and no colour of the show's that is a red or a blue; the ribbon is one green", () => {
    const hue = (hex) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      if (!d) return { h: 0, s: 0, l: (mx + mn) / 2 };
      const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      return { h: (h * 60 + 360) % 360, s: d / (1 - Math.abs(mx + mn - 1)), l: (mx + mn) / 2 };
    };
    const red = (hex) => { const c = hue(hex); return c.s > 0.45 && (c.h < 15 || c.h > 345) && c.l > 0.2 && c.l < 0.75; };
    const blue = (hex) => { const c = hue(hex); return c.s > 0.3 && c.h > 190 && c.h < 255; };
    for (const [k, a] of Object.entries(ART)) {
      const pal = a.pal, chars = used(a.frames.filter(Boolean));
      for (const ch of chars) {
        if (ch === ".") continue;
        assert.ok(!"rduvg".includes(ch), `${k}: PAL ${ch}`);
        const hex = pal[ch];
        assert.ok(hex, `${k}: ${ch} has a colour`);
        assert.ok(!red(hex) && !blue(hex), `${k}: ${ch} ${hex} is a red or a blue`);
      }
    }
    assert.equal(VR_PAL.G, RIBBON);
    assert.ok(!red(VR_PAL.G) && !blue(VR_PAL.G) && hue(VR_PAL.G).h > 90 && hue(VR_PAL.G).h < 150, "the ribbon: green");
    assert.ok(!red(CH_PAL.V) && !blue(CH_PAL.V), "the church roof");
  });
  test("the parents: 12 × 19 on every frame, the reaching hand at the frame's edge, the white collar kept under the arms, the father bareheaded", () => {
    for (const who of ["mother", "father"]) {
      const S = adultSheet(who), collar = [];
      S[A.STAND].forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "w" && y < 15) collar.push([x, y]); }));
      assert.ok(collar.length >= 2, `${who}: a collar`);
      S.forEach((f, i) => {
        assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [19, 12], `${who} ${i}: 12 × 19`);
        for (const [x, y] of collar) assert.equal(f[y][x], "w", `${who} ${i}: the collar at ${x},${y}`);
      });
      assert.ok(S[A.REACH].some((r) => r.endsWith("ss")), `${who}: the hand out at the edge`);
    }
    assert.ok(adultSheet("mother")[0][0].includes("z"), "the mother's scarf");
    for (const f of adultSheet("father")) assert.ok(!/k/.test(f[0] + f[1]) && f[0].includes("a"), "the father: hair, no cap");
  });
  test("the church is tall enough that the tower's roof and cross stand clear over a grown-up at its door; the cards it uses have room for it", () => {
    const roofLow = CHURCH[0].reduce((y, r, i) => (/V/.test(r.slice(0, 8)) && i < 12 ? i : y), 0); // the tower roof's lowest row
    const clear = (CHURCH_H - 1 - roofLow) * 2, head = 19 * 2;
    assert.ok(clear >= head + 4, `the roof's foot ${clear} px up, a head ${head} px`);
    assert.ok(ROOM >= (CHURCH_H + 2) * 2);
  });
  test("the willow: catkins of two pixels and more on alternate sides of the twig, in hand and in the jar", () => {
    for (const kind of ["girl", "boy"]) for (let f = 0; f < 9; f++) {
      const g = kidFrame(kind, f, { bell: true, twig: true }), rows = g.map((r, y) => [y, [...r].flatMap((ch, x) => (ch === "C" ? [x] : []))]).filter(([, xs]) => xs.length);
      assert.ok(rows.filter(([, xs]) => xs.length >= 2).length >= 3, `${kind} ${f}: ${JSON.stringify(rows)}`);
    }
    const cats = (f) => SHELF[f].join("").split("").filter((ch) => ch === "C").length;
    assert.ok(cats(SH.TWIGS) > cats(SH.ONE) && cats(SH.ONE) >= 5, "one twig, then two");
    assert.ok(cats(SH.TWIGS) > SHELF[SH.TWIGS].join("").split("").filter((ch) => ch === "t").length, "more catkin than stem");
  });
  test("the shelf one step at a time: one bell and wreath left, then none; one twig, then two", () => {
    const n = (f, re) => (SHELF[f].join("").match(re) || []).length;
    assert.ok(n(SH.LAID, /c/g) > n(SH.HALF, /c/g) && n(SH.HALF, /c/g) > 0 && n(SH.LAMP, /c/g) === 0, "bells");
    assert.ok(n(SH.LAID, /e/g) > n(SH.HALF, /e/g) && n(SH.HALF, /e/g) > 0, "wreaths");
    assert.ok(n(SH.TWIGS, /t/g) > n(SH.ONE, /t/g) && n(SH.ONE, /t/g) > 0, "twigs");
  });
  test("the children's snow leaves the wreath showing: none of its pixels is covered on any belled frame", () => {
    for (const kind of ["girl", "boy"]) {
      const snow = ART[`${kind}Snow`].frames, belled = kidSheet(kind, { bell: true });
      snow.forEach((g, f) => {
        assert.ok(g.join("").includes("n"), `${kind} ${f}: some snow`);
        g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch === "n") assert.equal((belled[f][y - 1] || "")[x - 1] || ".", ".", `${kind} ${f} at ${x},${y}`); }));
      });
    }
  });
});
