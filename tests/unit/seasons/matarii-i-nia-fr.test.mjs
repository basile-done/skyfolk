// Matari'i i ni'a (20 November): the calendar, the scene of each time of day,
// what the weather does to the cluster and to the people, and the sprites
// (one added sky object; nothing that the research holds out).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const ID = "matarii-i-nia-fr";
const S = T.season(ID);
const I = S.internals;
const ABOUT = JSON.parse(readFileSync(new URL(`../../../src/about/${ID}.json`, import.meta.url), "utf8"));
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, wet: 0, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Matari'i i ni'a on the calendar", () => {
  test("2027 to 2031: 20 November alone, no lead-up and no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 19), null, `${y}`);
      assert.deepEqual(beat(y, 11, 20), [ID, "day", 0]);
      assert.equal(beat(y, 11, 21), null, `${y}`);
    }
  });
  test("the facts: from the afternoon on, French Polynesia, regional, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 11, 20]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk", "night"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Polynésie française"]);
    assert.equal(T.holidayKind(S), "regional");
    assert.equal(S.name, "Matari'i i ni'a");
    assert.deepEqual(S.aka, ["Te Tau 'Auhune", "la fête de l'Abondance"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2027-03-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("small hours, dawn, morning, afternoon, dusk, evening", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["watch", "parade", "parade", "parade", "rising", "shore"]);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "shore");
  });
  test("the cluster shows under a clear or partly cloudy sky only; the people stay at the shore in every weather", () => {
    // the small hours come before the first rise of the date: no cluster in any weather
    for (const [family, condition] of Object.entries(FAMILIES)) assert.equal(I.plan(ctx({ family, condition, phase: "night", rising: true })).cluster, false, family);
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of ["dusk", "night"]) {
      const P = I.plan(ctx({ family, condition, band, phase }));
      const clear = family === "clear" || family === "partly";
      assert.equal(P.cluster, clear, `${family} ${band} ${phase}`);
      assert.equal(!!P.cloud || P.mist, !clear, `${family}: cloud (or mist) stands where the stars would be`);
      assert.ok(I.WATCHERS[P.scene].length >= 2, `${family}: the watchers stay`);
    }
  });
  test("the cluster climbs from dusk to the evening; its top stays inside the sky", () => {
    const lift = ["dusk", "night"].map((phase) => I.plan(ctx({ phase })).lift);
    assert.ok(lift[0] < lift[1], `${lift}`);
    const half = S.art.stars.frames[0].length; // half its height on screen (scale 2)
    assert.ok(I.HORIZON - lift[1] * 2 - half >= 0);
    // its lowest star (row 8 of 12) clears the sea once up
    assert.ok(lift[0] - (8 - 5) > 0, "low, but clear of the sea once up");
  });
  test("the small hours are before the day: no cluster, no blossoms, one person; the text claims no stars either", () => {
    const P = I.plan(ctx({ phase: "night", rising: true, condition: "clear-night" }));
    assert.deepEqual([P.scene, P.cluster, P.blossoms, P.lift, P.sky], ["watch", false, false, 0, "night"]);
    assert.doesNotMatch(ABOUT.scenes.watch, /higher|cluster|Pleiades/);
    // the weather lines show all day long: what is only at the shore says when
    for (const k of ["clear", "cloudy", "rain", "storm", "snow", "fog", "exceptional", "hot"]) assert.match(ABOUT.weather[k], /at dusk/i, k);
    // and "at night" would take in the small hours, which have no stars to hide
    for (const [k, line] of Object.entries(ABOUT.weather)) assert.doesNotMatch(line, /at night/, k);
  });
  test("the sky at dusk is the eastern one, away from the sunset: no warm glow in any band", () => {
    for (const k of "abcdef") {
      const hex = S.art.sky_dusk.pal[k];
      const [r, , b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      assert.ok(b > r, `${k} ${hex}`);
    }
    const [r, , b] = [1, 3, 5].map((i) => parseInt(S.art.sea_dusk.pal.h.slice(i, i + 2), 16));
    assert.ok(b > r, "no lit line on the horizon");
  });
  test("a few blossoms in the evening only, unevenly, by the people", () => {
    assert.equal(I.plan(ctx()).blossoms, false);
    assert.equal(I.plan(ctx({ phase: "night" })).blossoms, true);
    const xs = I.PETALS.map(([x]) => x), gaps = xs.slice(1).map((x, i) => x - xs[i]);
    assert.ok(xs.length <= 5 && Math.max(...xs) < I.SHORE_W * 0.7, `${xs}`);
    assert.ok(new Set(gaps).size >= 3, `${gaps}`);
    assert.ok(S.art.loose0.frames[0][0].length <= 3 && S.art.loose0.ring === false, "small, without an outline");
  });
  test("one person sits alone in the small hours", () => {
    assert.equal(I.WATCHERS.watch.length, 1);
    assert.equal(I.WATCHERS.watch[0][2], 9);
  });
  test("rain is welcome: no umbrella, no hurry, no slip, in every weather", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) {
      const look = I.lookOf(ctx({ family, condition, band, phase: "afternoon" }));
      assert.notEqual(look.acc, "umbrella", `${family} ${band}`);
      if (family === "rain" || family === "storm") assert.equal(look.acc, null, `nothing worn in the rain, no dark glasses either: ${family} ${band}`);
      assert.equal(look.hurry || look.slip, false, `${family} ${band}`);
    }
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).rings, true);
    // the sources tell only that the rains return: not minding it is the show's own
    assert.match(ABOUT.weather.rain, /in this show/);
  });
  test("the heat: sweat, never dark glasses, on the dancers", () => {
    const look = I.lookOf(ctx({ band: "hot", phase: "afternoon" }));
    assert.deepEqual([look.acc, look.sweat], [null, true]);
    assert.ok(!Object.keys(S.art).some((k) => /shades/i.test(k)));
  });
  test("wind, fog, snow, cold and heat", () => {
    const at = (family, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family] || family, ...extra }));
    assert.ok(at("storm").waves < at("clear").waves);
    assert.ok(at("partly", { condition: "windy" }).waves < at("clear").waves);
    assert.equal(at("fog").mist, true);
    // the sand is grey under a grey sky, and cloud, rain, storm and fog differ
    for (const f of ["cloudy", "rain", "storm", "fog", "exceptional"]) assert.equal(at(f).sand, "grey", f);
    assert.equal(at("clear").sand, "dusk");
    assert.equal(new Set(["cloudy", "rain", "storm", "fog"].map((f) => `${at(f).sky} ${at(f).cloud}`)).size, 4);
    assert.equal(at("snow").snow, true);
    assert.equal(at("clear", { band: "freezing" }).freezing, true);
    assert.equal(at("clear", { band: "hot" }).hot, true);
    assert.equal(at("rain", { band: "hot" }).hot, false);
  });
});

describe("the sprites", () => {
  const rows = (a) => a.frames[0];
  test("the cluster is small and tight: seven stars in 16 by 12, one picture (no twinkle)", () => {
    assert.equal(S.art.stars.frames.length, 1);
    assert.ok(rows(S.art.stars).length <= 12 && rows(S.art.stars)[0].length <= 16);
    assert.equal(rows(S.art.stars).join("").split("n").length - 1, 7);
  });
  test("no fire: no glow or ember helper anywhere in the show, no fire colour on the shore; no drum, carving or flag by name", () => {
    for (const k of Object.keys(S.art)) assert.ok(!/fire|ember|flame|drum|tiki|flag|coconut|grass/i.test(k), k);
    const code = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    assert.equal((code.match(/\b\w*(?:ember(?:s|Fire)\b|glowHtml|bonfire|campfire|flame)|run\.glow/gi) || []).join(), "");
    // the colours really drawn, of all but the people and the blossoms
    let seen = 0;
    for (const [k, a] of Object.entries(S.art)) {
      if (!/^(sky|sea|rough|waves|sand|cloud)_|^(stars|mist|curtain|ring)$/.test(k)) continue;
      for (const c of new Set(a.frames.flat().join("").replaceAll(".", ""))) {
        const [r, g, b] = [1, 3, 5].map((i) => parseInt(a.pal[c].slice(i, i + 2), 16)), max = Math.max(r, g, b);
        seen++;
        assert.ok(!(r === max && b < max * 0.5), `${k} ${c} ${a.pal[c]}: a warm, saturated colour`);
      }
    }
    assert.ok(seen > 60, `${seen}`);
  });
  test("snow lies along the float's arch and on the table, not on heads alone", () => {
    const columns = (a) => { const f = a.frames[0]; return [...f[0]].filter((_, x) => f.some((r) => r[x] === "n")).length; };
    assert.ok(columns(S.art.floatSnow) > 40, `${columns(S.art.floatSnow)}`);
    assert.ok(columns(S.art.tableSnow) >= 38, `${columns(S.art.tableSnow)}`);
  });
  test("the float is heaped with flowers: more bloom than leaf", () => {
    const px = rows(S.art.float).join("");
    const count = (set) => [...px].filter((c) => set.includes(c)).length;
    assert.ok(count("RPYFO") > count("GHh"), `${count("RPYFO")} / ${count("GHh")}`);
    // a mixed heap: no one colour, so no one bloom, makes up most of it
    for (const c of "RPYFO") assert.ok(count(c) < count("RPYFO") * 0.35, `${c}: ${count(c)}`);
  });
  test("looking up leaves no gap between face and shirt", () => {
    const f = I.WATCHER[7];
    for (let x = 6; x <= 9; x++) assert.ok(!/s\.+T/.test(f.map((r) => r[x]).join("")), `${x}`);
  });
  test("the picture has no frame: nothing at its top and side edges, whole where the cluster stands", () => {
    const { SHORE_W, SKY_H, SAND, thin, STARS_X, LIFT } = I;
    for (const f of S.art.sky_dusk.frames) assert.ok(!/[^.]/.test(f[0]), "the top row is empty");
    // it narrows upward: a curve, not a rectangle
    const wide = (y) => [...Array(SHORE_W).keys()].filter((x) => thin(x, y) < 4).length;
    assert.ok(wide(3) < wide(12) && wide(12) < wide(SKY_H - 1), `${[3, 12, 23].map(wide)}`);
    assert.ok(wide(3) < SHORE_W * 0.7, `${wide(3)}`);
    assert.deepEqual([thin(0, 10), thin(SHORE_W - 1, 10)], [4, 4]);
    // every star of the cluster has whole sky behind it, at dusk and in the evening
    for (const lift of Object.values(LIFT)) S.art.stars.frames[0].forEach((r, y) => [...r].forEach((c, x) => {
      if (c === "n") assert.equal(thin(STARS_X + x, SKY_H - lift - 6 + y), 0, `lift ${lift}: ${x}, ${y}`);
    }));
    // the beach is a curve: the sand starts lower on the right
    const top = (x) => SAND[0].findIndex((r) => /[lmd]/.test(r[x]));
    assert.ok(top(80) > top(20) + 2 && top(3) < top(20), `${[3, 20, 80].map(top)}`);
  });
  test("the dancers hold both arms away from the body and sway in the round; the man wears two colours", () => {
    for (const [sheet, name] of [[I.DANCER, "woman"], [I.DANCER_M, "man"]]) {
      for (const f of I.DANCE) {
        const skin = sheet[f].slice(2, 12).map((r) => [r.indexOf("s"), r.lastIndexOf("s")]);
        assert.ok(skin.some(([a]) => a >= 0 && a <= 3) && skin.some(([, b]) => b >= 14), `${name} ${f}: a hand out on each side`);
      }
      const hips = I.DANCE.map((f) => sheet[f][12].search(/[TJLM]/));
      assert.ok(new Set(hips).size >= 3, `${name}: ${hips}`);
    }
    assert.notEqual(S.art.dancer1.pal.T, S.art.dancer1.pal.J);
  });
  test("the finished crown is held out clear of the face, the arm in sight", () => {
    const f = I.WEAVER[2], face = f.findIndex((r) => r.includes("k")), eye = f[face].indexOf("k");
    const hand = f.map((r, y) => [y, r.lastIndexOf("s")]).reduce((a, b) => (b[1] > a[1] ? b : a));
    assert.ok(hand[0] > face + 3, `at the chest, under the chin: ${hand}`);
    assert.ok(hand[1] >= eye + 4, `${hand} / ${eye}`);
  });
  test("a sitting watcher is much shorter than a standing one, the knees up in front", () => {
    for (const [sheet, name] of [[I.WATCHER, "woman"], [I.OTHER, "man"], [I.CHILD, "child"]]) {
      const top = (f) => sheet[f].findIndex((r) => /[^.]/.test(r)), h = sheet[0].length;
      assert.ok(h - top(9) <= (h - top(6)) * 0.75, name);
      const knee = sheet[9][h - (name === "child" ? 4 : 5)], shirt = sheet[9][h - 2].search(/[^.]/);
      assert.ok(knee.search(/.(?=\.*$)/) >= shirt + 5, `${name}: ${knee}`);
    }
  });
  test("snow lies on top of the hair, over the outline", () => {
    const snow = S.art.otherSnow.frames[6], hair = I.OTHER[6].findIndex((r) => r.includes("N"));
    assert.ok(snow[hair].includes("n"), "on the outline row, one above the hair");
  });
  test("two dancers on a narrow card, three on a wide one", () => {
    assert.deepEqual([I.dancersFor(224), I.dancersFor(329), I.dancersFor(330), I.dancersFor(500)], [2, 2, 3, 3]);
  });
  test("the procession never touches: each a gap behind the one before, and it fits on its narrowest card", () => {
    const w = (k) => (S.art[k].frames[0][0].length + 2) * 2, widths = ["float", ...I.DANCERS].map(w), off = I.spacing(widths);
    for (let i = 1; i < off.length; i++) assert.ok(off[i] - off[i - 1] >= (widths[i] + widths[i - 1]) / 2 + 4, `${off}`);
    // on a card's walk (50 px in at each end) the last one is on the card at the halt
    for (const card of [Math.min(...I.FLOAT_NEED), 330]) assert.ok(off[I.dancersFor(card)] <= card - 100, `${card}: ${off}`);
  });
  test("the cards of an afternoon are settled at once: both, the float alone, or the table with the float below", () => {
    const on = (...els) => (avoid) => els.find((e) => !avoid.includes(e)) || null;
    assert.deepEqual(I.share(["a", "b"], on("a", "b")), { float: "b", table: "a" });
    assert.deepEqual(I.share(["a", "b"], on("a")), { float: "a", table: "b" });
    assert.deepEqual(I.share(["a"], on("a")), { float: "a", table: null });
    assert.deepEqual(I.share(["a"], on()), { float: null, table: "a" });
    assert.deepEqual(I.share([], on()), { float: null, table: null });
  });
});
