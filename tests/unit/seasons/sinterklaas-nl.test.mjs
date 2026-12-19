// Sinterklaas: the window on the calendar (lead-up 28 Nov to 4 Dec, the
// day 5 Dec, the afterglow 6 Dec), the scene each part and phase plays (the
// ride, the far rider, the treat found, the lots, the surprise, the poem,
// the shoe set out, the sack, the evening, the morning after), the treat
// and the craft by days to go, the weather's changes, and the sprite and
// content rules (the saint upright and dignified; only the household and
// the saint; every face the shared skin colour with one eye; the letter a
// wrapped slab, the poem plain bars, the house a plain front).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "sinterklaas-nl";
const S = T.season(ID);
const I = S.internals;
const { ART, SK_PAL, KID, ADULT, RIDER, RIDER_WIND, LETTER, TREAT_IN, VEL, SACK, TABLE, HOUSE, SCENES, plan, weatherOf, riderFrames, treatOf, shoeFrames } = I;
const beat = (y, m, d, list = [S]) => { const b = T.resolveDate(T.DAY.num(y, m, d), list); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctxOf = (part, togo, [phase, rising], o = {}) => ({ part, phase, rising, family: "clear", band: "cool", condition: "sunny", dayIndex: 0, daysToDay: togo, daysFromDay: part === "after" ? 1 : 0, ...o });
const at = (part, togo, c, st, o) => plan(ctxOf(part, togo, CELLS[c], o), st);

describe("sinterklaas-nl on the calendar", () => {
  // the design's table: the lead-up's first day and weekday, and the first Sunday of Advent (midwinterhoorn-nl's day)
  const YEARS = { 2027: [0, 28], 2028: [2, 3], 2029: [3, 2], 2030: [4, 1], 2031: [5, 30] };
  test("2027 to 2031: lead-up 28 Nov to 4 Dec (days 0 to 6), the day 5 Dec, afterglow 6 Dec; nothing on 27 Nov or 7 Dec", () => {
    for (const y of Object.keys(YEARS).map(Number)) {
      assert.equal(beat(y, 11, 27), null, `${y}-11-27`);
      for (let i = 0; i < 7; i++) {
        const n = T.DAY.num(y, 11, 28) + i, b = T.resolveDate(n, [S]);
        assert.deepEqual([b.id, b.part, b.dayIndex, b.daysToDay], [ID, "lead", i, 7 - i], `${y} lead ${i}`);
      }
      assert.deepEqual(beat(y, 12, 5), [ID, "day", 0]);
      assert.deepEqual(beat(y, 12, 6), [ID, "after", 0]);
      assert.equal(beat(y, 12, 7), null, `${y}-12-07`);
      assert.equal(new Date(Date.UTC(y, 10, 28)).getUTCDay(), YEARS[y][0], `${y}: 28 Nov's weekday as the table has it`);
    }
  });
  test("with midwinterhoorn-nl on: its Sunday (the first of Advent) is Midwinterhoorn's, every other date ours", () => {
    const M = T.season("midwinterhoorn-nl");
    for (const [y, [, sun]] of Object.entries(YEARS).map(([y, v]) => [+y, v])) {
      const advent = sun >= 27 ? [11, sun] : [12, sun];
      for (let n = T.DAY.num(y, 11, 28); n <= T.DAY.num(y, 12, 6); n++) {
        const [, m, d] = T.DAY.ymd(n), b = T.resolveDate(n, [S, M]);
        if (m === advent[0] && d === advent[1]) assert.equal(b.id, "midwinterhoorn-nl", `${y}-${m}-${d}`);
        else assert.equal(b.id, ID, `${y}-${m}-${d}`);
      }
    }
  });
  test("fixed on 5 December; a Dutch show, nationwide, since 0.3.1, aka Pakjesavond; through the card and switched off", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 5]);
    assert.equal(S.since, "0.3.1");
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Sinterklaas");
    assert.deepEqual(S.aka, ["Pakjesavond"]);
    assert.equal(S.snowCaps, true);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [7, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, `${p}: every phase`);
    const atCard = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(atCard("2027-11-30"), [ID, "lead"]);
    assert.deepEqual(atCard("2027-12-05"), [ID, "day"]);
    assert.deepEqual(atCard("2027-12-06"), [ID, "after"]);
    assert.equal(atCard("2027-12-07"), null);
    assert.equal(atCard("2027-12-05", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("sinterklaas-nl: the scene per part and phase", () => {
  test("the lead-up: the ride in the small hours; the far rider then the treat at dawn and in the morning; the craft in turns with the shoe in the afternoon; the shoe at dusk and in the evening", () => {
    for (let togo = 1; togo <= 7; togo++) {
      const craft = togo >= 5 ? "loten" : togo >= 2 ? "surprise" : "gedicht";
      assert.deepEqual(at("lead", togo, 0), { scene: "rit", treat: treatOf(togo), stops: 2 });
      for (const c of [1, 2]) {
        assert.deepEqual(at("lead", togo, c), { scene: "vinden", opener: "weg", treat: treatOf(togo) });
        assert.deepEqual(at("lead", togo, c, { weg: true }), { scene: "vinden", treat: treatOf(togo) }, "the far rider once a date");
      }
      const aft = at("lead", togo, 3);
      assert.deepEqual([aft.opener, aft.scene, aft.turns], [craft, "zetten", true]);
      for (const c of [4, 5]) assert.deepEqual(at("lead", togo, c), { scene: "zetten" });
    }
  });
  test("the day: the last ride, the letter found, the poem in turns with the sack; from dusk the sack opens the evening, then the two take turns", () => {
    assert.deepEqual(at("day", 0, 0), { scene: "rit", treat: "letter", stops: 2 });
    assert.deepEqual(at("day", 0, 2), { scene: "vinden", opener: "weg", treat: "letter" });
    const aft = at("day", 0, 3);
    assert.deepEqual([aft.opener, aft.scene, aft.turns], ["gedicht", "zak", true]);
    for (const c of [4, 5]) {
      assert.deepEqual(at("day", 0, c), { scene: "avond", opener: "zak", turns: false, table: [I.T_EVENING, I.T_OPEN] });
      assert.equal(at("day", 0, c, { zak: true }).turns, true);
    }
  });
  test("the afterglow: the morning after in every phase", () => {
    for (let c = 0; c < 6; c++) assert.deepEqual(at("after", 0, c), { scene: "vertrokken" });
  });
  test("every cell has a scene in every family and band; the scenes are the show's", () => {
    const fams = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"], bands = ["freezing", "cold", "cool", "mild", "warm", "hot"];
    for (const [part, togos] of [["lead", [1, 2, 3, 4, 5, 6, 7]], ["day", [0]], ["after", [0]]]) for (const togo of togos) for (let c = 0; c < 6; c++) for (const family of fams) for (const band of bands) {
      const p = at(part, togo, c, {}, { family, band });
      assert.ok(SCENES.includes(p.scene), `${part} ${togo} ${c} ${family} ${band}`);
      if (p.opener) assert.ok(SCENES.includes(p.opener));
    }
  });
  test("the four day shapes: the saint seen on every lead-up day and on the day, the shoe set or filled on every lead-up day, the sack on the day", () => {
    const SHAPES = { night: [0, 5], daylight: [2, 3], polarish: [0, 1, 4, 5], noNight: [1, 2, 3, 4] };
    for (const [name, cells] of Object.entries(SHAPES)) {
      for (const [part, togos] of [["lead", [1, 2, 3, 4, 5, 6, 7]], ["day", [0]]]) for (const togo of togos) {
        const seen = new Set();
        for (const c of cells) { const p = at(part, togo, c); seen.add(p.scene); if (p.opener) seen.add(p.opener); }
        assert.ok(seen.has("rit") || seen.has("weg") || seen.has("zak"), `${name} ${part} ${togo}: the saint`);
        if (part === "lead") assert.ok(seen.has("zetten") || seen.has("rit") || seen.has("vinden"), `${name} ${togo}: the shoe`);
        if (part === "day") assert.ok(seen.has("zak") || !cells.some((c) => c >= 3), `${name}: the sack`);
      }
    }
  });
  test("the treat by days to go: a mandarin on 7, 5, 3, a parcel on 6, 4, 2, the letter on 1 and on the day; the craft: lots, the surprise a stage a day, the poem", () => {
    assert.deepEqual([7, 6, 5, 4, 3, 2, 1, 0].map(treatOf), ["mandarijn", "pakje", "mandarijn", "pakje", "mandarijn", "pakje", "letter", "letter"]);
    assert.deepEqual([4, 3, 2].map((t) => at("lead", t, 3).table), [[I.T_BARE, I.T_CAT], [I.T_CAT, I.T_TAPED], [I.T_TAPED, I.T_PAINTED]]);
    for (const t of [7, 6, 5]) assert.deepEqual(at("lead", t, 3).table, [I.T_LOTS, I.T_LOTS]);
    assert.deepEqual(at("lead", 1, 3).table, [I.T_POEM, I.T_POEM]);
  });
});

describe("sinterklaas-nl: the weather", () => {
  test("a storm: the ride stops at the house's shoe only; storm and wind stream the cape", () => {
    assert.equal(at("lead", 3, 0, {}, { family: "storm" }).stops, 0);
    assert.equal(at("lead", 3, 0, {}, { family: "exceptional" }).stops, 0);
    assert.equal(weatherOf({ family: "storm", band: "mild" }).wind, true);
    assert.equal(weatherOf({ family: "clear", condition: "windy", band: "mild" }).wind, true);
    assert.equal(weatherOf({ family: "clear", condition: "sunny", band: "mild" }).wind, false);
  });
  test("the heat: the horse drinks at the bowl first (frame 7), then the shoe (frame 6), and the bowl is left empty; the rider stays upright in every band", () => {
    const hot = riderFrames({ band: "hot" }).give;
    assert.equal(hot[0], 7);
    assert.equal(hot[hot.length - 1], 6);
    assert.equal(riderFrames({ band: "mild" }).give, 6);
    for (const band of ["freezing", "hot", "mild"]) assert.equal(riderFrames({ band }).slip, undefined);
    assert.equal(weatherOf({ family: "clear", band: "hot" }).shoe.bowl2, "empty");
    assert.equal(weatherOf({ family: "rain", band: "mild" }).shoe.bowl2, "full");
    assert.equal(weatherOf({ family: "clear", band: "freezing" }).shoe.ice, true);
  });
  test("rain changes nothing at the table: the craft and the evening plan the same", () => {
    for (const [part, togo, c] of [["lead", 4, 3], ["lead", 6, 3], ["day", 0, 3], ["day", 0, 5]]) assert.deepEqual(at(part, togo, c, {}, { family: "rain" }), at(part, togo, c));
  });
});

describe("sinterklaas-nl: sprites and content", () => {
  const rows = (d) => d.frames.flat();
  test("only the show's own cast: no art for anything but the house, the people, the saint and their things", () => {
    assert.deepEqual(Object.keys(ART).sort(), ["huis", "huisLit", "kat", "kid", "kidShades", "kidSnow", "letter", "lot", "mandarijn", "pakje", "parent", "parent2", "parent2Shades", "parent2Snow", "parentShades", "parentSnow",
      "ruiter", "ruiterSnow", "ruiterVer", "ruiterWind", "schoen", "tafel", "vel", "wortel", "zak"].sort());
  });
  test("every face is the shared skin with one eye, in every frame; the palette's dark colours are the eyes, outlines, tack and trousers", () => {
    const face = (f, y, x0, x1) => f[y].slice(x0, x1);
    KID.forEach((f, i) => assert.match(face(f, { 7: 6, 11: 7 }[i] ?? 5, 3, 9), /^s+ks+$/, `kid ${i}`));
    ADULT.forEach((f, i) => assert.match(face(f, { 9: 6 }[i] ?? 4, 5, 10), /^s+ks+$/, `parent ${i}`));
    assert.deepEqual([KID.length, ADULT.length], [12, 11], "every frame read");
    for (const f of [...RIDER, ...RIDER_WIND]) assert.equal(f[4].slice(5, 10), "sssks");
    const faceColours = new Set([SK_PAL.s, SK_PAL.k, SK_PAL.n]), dark = (v) => parseInt(v.slice(1, 3), 16) + parseInt(v.slice(3, 5), 16) + parseInt(v.slice(5, 7), 16) < 150;
    assert.deepEqual(Object.values(SK_PAL).filter((v) => dark(v) && !faceColours.has(v) && v !== SK_PAL.o && v !== SK_PAL.a && v !== SK_PAL.T && v !== SK_PAL[4]), [], "the dark colours: eyes, outlines, tack, trousers");
    assert.equal(SK_PAL.s, T.PAL.s, "the core's skin");
  });
  test("the saint carries nothing but his staff: no jute, parcel, carrot or paper colour in his sprite", () => {
    for (const d of [ART.ruiter, ART.ruiterWind, ART.ruiterVer]) assert.doesNotMatch(rows(d).join(""), /[JCrpBOK]/);
    assert.match(RIDER[0].join(""), /G/, "the gold staff");
    assert.match(RIDER[0][1], /G\.G/, "the crook at its top");
  });
  test("the chocolate letter is a wrapped slab, a solid block (foil and chocolate fill its box)", () => {
    for (const slab of [LETTER, TREAT_IN.letter]) {
      const px = slab.join(""), filled = [...px].filter((ch) => ch === "F" || ch === "K").length;
      assert.ok(filled / px.length >= 0.85, `${filled} / ${px.length}`);
      assert.match(px, /K/, "a corner of chocolate shows");
    }
  });
  test("the poem's sheet holds plain bars, each one unbroken run; the lots are blank", () => {
    for (const r of VEL) assert.match(r, /^p(a*)p+$|^p+$/, r);
    assert.doesNotMatch(I.LOT.join(""), /[ak]/);
  });
  test("the house a plain front in its own colours; the sack in its three frames", () => {
    for (const f of HOUSE) assert.doesNotMatch(f.join(""), /[r]/);
    assert.equal(SACK.length, 3);
  });
  test("the shoe: the carrot in frame 1, the treat in frame 2 (carrot gone), empty in frame 3; iced, snowy and dry bowls", () => {
    for (const treat of ["mandarijn", "pakje", "letter"]) {
      const f = shoeFrames({ treat });
      assert.match(f[1].join(""), /C/);
      assert.doesNotMatch(f[2].join(""), /C/);
      assert.doesNotMatch(f[3].join(""), /[COFKr]/);
      assert.doesNotMatch(f[0].join(""), /S/, "frame 0 the bare mat");
    }
    assert.match(shoeFrames({ ice: true })[1].join(""), /Z/);
    for (const f of shoeFrames({ ice: true, treat: "letter" })) assert.match(f[8], /^(Zn){8}$/, "rime on the mat in a frost, every frame");
    for (const f of shoeFrames({ ice: true, bowl2: "half" }).slice(1)) assert.equal(f[5].slice(11), "nZnZn", "the bowl stays iced all night");
    for (const f of shoeFrames({})) assert.doesNotMatch(f.join(""), /Z/, "no rime without a frost");
    assert.doesNotMatch(shoeFrames({ bowl2: "empty" })[2].join(""), /W/);
    assert.match(shoeFrames({ snow: true })[1].join(""), /n/);
  });
  test("the table: no cat before the surprise is begun, the evening shows the letter and the dish; lit frames only light the lamp", () => {
    assert.doesNotMatch(TABLE[I.T_BARE].join(""), /9/);
    assert.match(TABLE[I.T_EVENING].join(""), /P/);
    for (let f = 0; f < 8; f++) assert.deepEqual(TABLE[f + 8].map((r) => r.replace(/6/g, "N")), TABLE[f]);
  });
  test("the scenes the code plays are the about file's", () => {
    assert.deepEqual(SCENES.slice().sort(), ["avond", "gedicht", "loten", "rit", "surprise", "vertrokken", "vinden", "weg", "zak", "zetten"]);
  });
});
