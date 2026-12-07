// The fireflies everyday show: when it plays (a clear or partly cloudy
// night in the mild, warm or hot band, on a date without a holiday), how many
// fireflies, the story of a window, and the cat's frames.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only, hass } from "../env.mjs";

const S = T.season("fireflies");
const { WHEN, fits, count, plan, SCENES, CAT, F, ZED, FF_PAL } = S.internals;
const SKIES = ["clear-night", "sunny", "partlycloudy"], WARM = ["mild", "warm", "hot"];
const NOT = ["windy", "windy-variant", "cloudy", "fog", "rainy", "pouring", "hail", "snowy-rainy", "lightning", "lightning-rainy", "snowy", "exceptional"];
// The show due for a card with these seasons on a date, in this weather.
const due = (seasons, date, sc) => { const el = card({ ...seasons, preview: { date } }); el._sc = sc; const b = T.seasonFor(el); return b && b.id; };
const NIGHT = { condition: "clear-night", band: "mild", phase: "night" };
const at = (sc, date = "2026-07-10") => due(only("fireflies"), date, { ...NIGHT, ...sc });

describe("fireflies: when", () => {
  test("an everyday show, due on a clear or partly cloudy night in the mild, warm or hot band", () => {
    assert.equal(S.kind, "weather");
    for (const condition of SKIES) for (const band of WARM) assert.equal(at({ condition, band }), "fireflies", `${condition} ${band}`);
    for (const condition of NOT) assert.equal(at({ condition }), null, condition);
    for (const band of ["freezing", "cold", "cool"]) assert.equal(at({ band }), null, band);
    for (const phase of ["dawn", "morning", "afternoon", "dusk"]) assert.equal(at({ phase }), null, phase);
    assert.equal(at({ band: undefined }), null, "no band");
    assert.equal(at({ phase: undefined }), null, "no phase");
  });
  test("its facts are data, the same test as fits()", () => {
    assert.deepEqual(T.factsOf(S).weather, { condition: SKIES, band: WARM, phase: ["night"], phaseBy: ["sun"] });
    assert.deepEqual(WHEN, { condition: SKIES, band: WARM, phase: "night", phaseBy: "sun" });
    for (const condition of Object.keys(T.SF.FAMILY)) for (const band of T.SF.ORDER) for (const phase of T.SF.PHASES) for (const phaseBy of ["sun", "weather", undefined]) {
      const ctx = { condition, family: T.SF.FAMILY[condition], band, phase, phaseBy };
      assert.equal(fits(ctx), S.weather(ctx), `${condition} ${band} ${phase} ${phaseBy}`);
    }
    assert.equal(Object.keys(T.SF.FAMILY).length, 15);
  });
  test("not on a holiday's dates (lead-up and afterglow too): Sânziene's window has no fireflies", () => {
    const both = only("fireflies", "sanziene-ro");
    for (const date of ["2027-06-22", "2027-06-24", "2027-06-26"]) assert.equal(due(both, date, NIGHT), "sanziene-ro", date);
    assert.equal(due(both, "2027-06-27", NIGHT), "fireflies");
    assert.equal(due({ seasons: { ...both.seasons, "sanziene-ro": false } }, "2027-06-24", NIGHT), "fireflies", "Sânziene off");
  });
  test("never with the snowman: their conditions cannot both hold", () => {
    const both = only("fireflies", "snowman");
    assert.equal(due(both, "2026-07-10", { ...NIGHT, condition: "snowy" }), "snowman");
    assert.equal(due(both, "2026-07-10", NIGHT), "fireflies");
    const snow = T.season("snowman");
    for (const condition of Object.keys(T.SF.FAMILY)) for (const band of T.SF.ORDER) for (const phase of T.SF.PHASES) {
      const ctx = { condition, family: T.SF.FAMILY[condition], band, phase };
      assert.ok(!(S.weather(ctx) && snow.weather(ctx)), `${condition} ${band} ${phase}`);
    }
  });
  test("on by default; seasons: { fireflies: false } switches it off", () => {
    assert.equal(S.defaultOn, true);
    assert.equal(T.seasonOn(S, {}), true);
    assert.equal(S.snowCaps, true);
    assert.equal(due({ seasons: { ...only("fireflies").seasons, fireflies: false } }, "2026-07-10", NIGHT), null);
  });
  test("no sun entity, no fireflies: the card only guesses the phase from the weather state then", () => {
    const night = { state: "below_horizon", attributes: { elevation: -20, rising: false } };
    const at = (state, sun, preview = {}) => { const el = card({ ...only("fireflies"), preview: { date: "2026-07-10", ...preview } }, hass(state, { temperature: 20, humidity: 60, wind_speed: 3 }, sun)); const b = T.seasonFor(el); return [el._sc.phase, el._sc.phaseBy, b && b.id]; };
    assert.deepEqual(at("clear-night", night), ["night", "sun", "fireflies"], "with a sun entity");
    assert.deepEqual(at("partlycloudy", night), ["night", "sun", "fireflies"]);
    assert.deepEqual(at("clear-night"), ["night", "weather", null], "no sun entity: clear-night is taken as night, but no fireflies");
    assert.deepEqual(at("partlycloudy"), ["afternoon", "weather", null]);
    assert.deepEqual(at("clear-night", undefined, { phase: "night" }), ["night", "sun", "fireflies"], "a forced phase counts as known");
    assert.equal(T.season("snowman").weather({ family: "snow", phaseBy: "weather" }), true, "other moments do not mind");
  });
  test("no night, no fireflies: never playable through a polar day; playable all through a polar night; the due key changes when the night begins", () => {
    const el = card({ ...only("fireflies"), preview: { date: "2026-07-10" } });
    const key = (phase) => { el._sc = { ...NIGHT, phase }; return T.SHOW.due(el); };
    for (const phase of ["morning", "afternoon", "morning", "afternoon"]) assert.equal(T.SHOW.playable(key(phase)), false, phase);
    for (let i = 0; i < 4; i++) assert.equal(T.SHOW.playable(key("night")), true);
    const dusk = key("dusk"), night = key("night");
    assert.equal(dusk, "");
    assert.notEqual(night, dusk, "an idle card starts it at once");
    assert.match(night, /^fireflies\|/);
  });
});

describe("fireflies: how many, the story", () => {
  const ctx = (o) => ({ ...NIGHT, family: "clear", rising: false, ...o });
  test("count: 8 / 10 on a clear sky, 6 / 8 partly cloudy (mild / warmer); half in the small hours; 0.6 on a phone; 3…10; 0 outside", () => {
    const table = [["clear-night", "mild", 8, 4], ["clear-night", "warm", 10, 5], ["clear-night", "hot", 10, 5], ["sunny", "mild", 8, 4], ["partlycloudy", "mild", 6, 3], ["partlycloudy", "warm", 8, 4], ["partlycloudy", "hot", 8, 4]];
    for (const [condition, band, evening, small] of table) {
      assert.equal(count(ctx({ condition, band }), 1280), evening, `${condition} ${band}`);
      assert.equal(count(ctx({ condition, band, rising: true }), 1280), small, `${condition} ${band}, small hours`);
      assert.equal(count(ctx({ condition, band, rising: null }), 1280), evening, "rising unknown: the evening");
      assert.equal(count(ctx({ condition, band }), 390), Math.max(3, Math.ceil(evening * 0.6)), `${condition} ${band}, phone`);
    }
    assert.equal(count(ctx({}), 390), 5);
    for (const condition of SKIES) for (const band of WARM) for (const rising of [true, false, null]) for (const w of [320, 390, 599, 600, 1280, 3840]) {
      const n = count(ctx({ condition, band, rising }), w);
      assert.ok(n >= 3 && n <= 10, `${n}`);
    }
    assert.ok(count(ctx({ condition: "partlycloudy" }), 1280) < count(ctx({}), 1280));
    assert.ok(count(ctx({ rising: true }), 1280) < count(ctx({}), 1280));
    for (const o of [{ condition: "windy" }, { band: "cool" }, { phase: "dusk" }]) assert.equal(count(ctx(o), 1280), 0, JSON.stringify(o));
  });
  test("plan: the evening's story; hot: no swipe, sprawled; the small hours: asleep; nothing outside the condition", () => {
    const beats = (o, n = 12) => Array.from({ length: n }, (_, s) => plan(ctx(o), s).beat);
    assert.deepEqual(beats({}), ["arrive", "watch", "swipe", "nose", "rest", "rest", "watch", "swipe", "nose", "rest", "rest", "watch"]);
    assert.deepEqual(beats({ band: "warm" }, 6), ["arrive", "watch", "swipe", "nose", "rest", "rest"]);
    assert.deepEqual(beats({ band: "hot" }, 7), ["arrive", "watch", "nose", "rest", "watch", "nose", "rest"]);
    assert.equal(plan(ctx({ band: "hot" }), 3).pose, "sprawl");
    assert.equal(plan(ctx({}), 3).pose, "sit");
    assert.deepEqual(beats({ rising: true }, 5), ["arrive", "sleep", "sleep", "sleep", "sleep"]);
    assert.equal(plan(ctx({ rising: true, band: "hot" }), 2).pose, "sleep");
    for (const condition of SKIES) for (const band of WARM) for (const rising of [true, false, null]) for (let s = 0; s < 12; s++) {
      const p = plan(ctx({ condition, band, rising }), s);
      assert.ok(p.beat in SCENES, p.beat);
      assert.equal(p.n, count(ctx({ condition, band, rising }), 1280));
    }
    assert.deepEqual(plan(ctx({ condition: "rainy" }), 1), { n: 0, pose: null, beat: null });
  });
});

describe("fireflies: art", () => {
  const diff = (a, b) => a.map((r, i) => (r === b[i] ? -1 : i)).filter((i) => i >= 0);
  test("13 cat frames of 16 × 14 in the palette; the eye variants differ only in their eye row", () => {
    assert.equal(CAT.length, 13);
    assert.equal(Object.keys(F).length, 13);
    const ok = new Set([".", ...Object.keys(FF_PAL)]);
    CAT.forEach((f, i) => {
      assert.equal(f.length, 14, `frame ${i}`);
      f.forEach((r, j) => { assert.equal(r.length, 16, `frame ${i} row ${j}`); for (const ch of r) assert.ok(ok.has(ch), `frame ${i} row ${j}: ${ch}`); });
    });
    for (const k of ["LEFT", "CROSS", "BLINK"]) assert.deepEqual(diff(CAT[F[k]], CAT[F.SIT]), [4], k);
    for (const k of ["LOAF_L", "SLEEP"]) assert.deepEqual(diff(CAT[F[k]], CAT[F.LOAF]), [10], k);
    for (const k of ["SPRAWL_L", "SPRAWL_X", "SPRAWL_B"]) assert.deepEqual(diff(CAT[F[k]], CAT[F.SPRAWL]), [11], k);
    // the eyes: shine (f) and pupil (k) in each eye's two pixels; shut (t, t)
    const eyes = (row) => [row.slice(3, 5), row.slice(8, 10)];
    assert.deepEqual(eyes(CAT[F.SIT][4]), ["fk", "fk"], "looking right");
    assert.deepEqual(eyes(CAT[F.LEFT][4]), ["kf", "kf"], "looking left");
    assert.deepEqual(eyes(CAT[F.CROSS][4]), ["fk", "kf"], "cross-eyed");
    assert.deepEqual(eyes(CAT[F.LOAF_L][10]), ["kf", "kf"]);
    assert.deepEqual(eyes(CAT[F.SPRAWL_L][11]), ["kf", "kf"]);
    assert.deepEqual(eyes(CAT[F.SPRAWL_X][11]), ["fk", "kf"]);
    for (const [f, r] of [[F.BLINK, 4], [F.SLEEP, 10], [F.SPRAWL_B, 11]]) assert.deepEqual(eyes(CAT[f][r]), ["tt", "tt"], `frame ${f}: eyes shut`);
    assert.equal(FF_PAL.f, "#d9ff6a", "the eyes shine in the firefly's colour");
  });
  test("each pose lower than the one before; a paw up in REACH; a 4 × 4 z", () => {
    const clear = (f, n) => CAT[f].slice(0, n).every((r) => r === ".".repeat(16));
    assert.ok(clear(F.LOAF, 6) && !CAT[F.LOAF][6].match(/^\.+$/), "the loaf: rows 0–5 clear");
    assert.ok(clear(F.SPRAWL, 8) && !CAT[F.SPRAWL][8].match(/^\.+$/), "the sprawl: rows 0–7 clear");
    assert.ok(!CAT[F.SIT][0].match(/^\.+$/), "sitting: the ears in row 0");
    assert.match(CAT[F.REACH][5].slice(12), /w/, "a white paw right of the head");
    assert.doesNotMatch(CAT[F.SIT][5].slice(12), /w/);
    assert.deepEqual([ZED.length, ...new Set(ZED.map((r) => r.length))], [4, 4]);
    for (const ch of ZED.join("")) assert.ok(ch === "." || T.PAL[ch], ch);
  });
});
