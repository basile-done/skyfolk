// Espírito Santo (the Azores, Pentecost Sunday and Monday, lead-up Friday
// and Saturday): the calendar, one scene for each time of day on each of the
// four days, what the império, the table and the band are when a scene
// opens, the plan in every weather, and the sprite rules (the dove on the
// flag and in the gable, the foliões in red with their instruments, the
// cattle with flowers on their horns, nothing on the table but bread and
// soup).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "espirito-santo-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const FRI = { part: "lead", dayIndex: 0, daysToDay: 2 }, SAT = { part: "lead", dayIndex: 1, daysToDay: 1 }, SUN = { part: "day", dayIndex: 0 }, MON = { part: "day", dayIndex: 1 };
const chars = (rows) => rows.join("");
const count = (rows, c) => chars(rows).split(c).length - 1;

describe("Espírito Santo on the calendar", () => {
  test("2027 to 2031: Pentecost Sunday and Monday, the Friday and Saturday before, nothing after", () => {
    const PENTECOST = { 2027: [5, 16], 2028: [6, 4], 2029: [5, 20], 2030: [6, 9], 2031: [6, 1] };
    for (const [y, [m, d]] of Object.entries(PENTECOST).map(([y, v]) => [+y, v])) {
      const at = (k) => { const n = T.DAY.num(y, m, d) + k, [yy, mm, dd] = T.DAY.ymd(n); return beat(yy, mm, dd); };
      assert.equal(at(-3), null, `${y}`);
      assert.deepEqual(at(-2), [ID, "lead", 0]);
      assert.deepEqual(at(-1), [ID, "lead", 1]);
      assert.deepEqual(at(0), [ID, "day", 0]);
      assert.deepEqual(at(1), [ID, "day", 1]);
      assert.equal(at(2), null, `${y}`);
    }
    assert.deepEqual(beat(2027, 5, 16), [ID, "day", 0]);
    assert.deepEqual(beat(2028, 6, 5), [ID, "day", 1]);
    assert.deepEqual(beat(2029, 5, 21), [ID, "day", 1]);
  });
  test("the facts: Western Easter + 49 for two days, lead 2, after 0, Portugal, the Azores (a regional holiday), its name", () => {
    assert.deepEqual(S.date.how, ["westernEaster", 49, 2]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [2, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Açores"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Espírito Santo");
  });
  test("seasonal_preview picks each part", () => {
    for (const [pick, want] of [[`${ID}:lead`, ["lead", 0]], [`${ID}:lead:1`, ["lead", 1]], [`${ID}:day`, ["day", 0]], [`${ID}:day:1`, ["day", 1]]]) {
      const b = T.seasonFor(card({ seasonal_preview: pick, preview: { date: "2026-02-01" } }));
      assert.deepEqual([b.id, b.part, b.dayIndex], [ID, ...want], pick);
    }
  });
});

describe("the story", () => {
  test("one scene for each time of day on each day", () => {
    assert.deepEqual(cells(FRI).map(I.sceneOf), ["bandeira", "bandeira", "gado", "gado", "sovadas", "sovadas"]);
    assert.deepEqual(cells(SAT).map(I.sceneOf), ["flores", "flores", "gado", "gado", "sovadas", "sovadas"]);
    assert.deepEqual(cells(SUN).map(I.sceneOf), ["porta", "porta", "cortejo", "mesa", "despedida", "noite"]);
    assert.deepEqual(cells(MON).map(I.sceneOf), ["porta", "porta", "cortejo", "segunda", "despedida", "noite"]);
    assert.equal(I.sceneOf(ctx({ ...SUN, phase: "night", rising: null })), "noite", "an unknown rising at night is the evening");
    const played = new Set([...Object.values(I.SCENE_OF.lead), ...Object.values(I.SCENE_OF.day)].flat());
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...played].sort(), "every scene played is written, and every scene written is played");
  });
  test("the império is dressed day by day: the flag on Friday, the flowers on Saturday, the door open on Sunday and Monday", () => {
    const state = (c) => { const P = I.plan(c); return [P.imp % 4, P.impTo % 4]; };
    assert.deepEqual(cells(FRI).map(state), [[0, 1], [0, 1], [1, 1], [1, 1], [1, 1], [1, 1]]);
    assert.deepEqual(cells(SAT).map(state), [[1, 2], [1, 2], [2, 2], [2, 2], [2, 2], [2, 2]]);
    for (const day of [SUN, MON]) assert.deepEqual(cells(day).map(state), [[2, 3], [2, 3], [3, 3], [3, 3], [3, 3], [3, 3]]);
    assert.deepEqual(cells(SUN).map((c) => I.plan(c).imp >= 4), [true, false, false, false, true, true], "lit at dusk and at night");
    assert.equal(I.plan(ctx({ ...SUN, family: "fog", condition: "fog", phase: "morning", rising: true })).imp, 7, "and in fog by day");
  });
  test("who walks: the cattle in the lead-up, the flag at the head on the feast mornings, the foliões at night", () => {
    const at = (day, phase, rising, family = "clear") => I.plan(ctx({ ...day, phase, rising, family, condition: FAMILIES[family] }));
    assert.equal(at(FRI, "morning", true).cattle, 2);
    assert.equal(at(SAT, "afternoon", false).cattle, 2);
    assert.equal(at(FRI, "morning", true, "storm").cattle, 1, "one calf in a storm");
    assert.equal(at(SUN, "morning", true).cattle, 0, "no cattle on the feast days");
    assert.equal(at(SUN, "morning", true).flag, true);
    assert.equal(at(MON, "morning", true).flag, true);
    assert.equal(at(SUN, "night", false).flag, false);
    assert.equal(at(FRI, "morning", true).flag, false, "the cattle walk with music only");
  });
  test("the table: laid on Sunday for three, cleared and laid again on Monday for strangers, the guests sent home at dusk", () => {
    const T0 = (day, phase, family = "clear") => I.plan(ctx({ ...day, phase, family, condition: FAMILIES[family] })).table;
    assert.deepEqual(T0(SUN, "afternoon"), { seated: [null, null, null], come: ["homem", "mulher", "forasteiro"], set: [0, 0, 0] });
    assert.deepEqual(T0(SUN, "afternoon", "storm").come, ["homem", null, "forasteiro"], "two guests in a storm");
    const mon = T0(MON, "afternoon");
    assert.deepEqual(mon.seated, ["homem", "mulher", null]);
    assert.ok(mon.come.filter(Boolean).every((k) => k.startsWith("forasteir")), "Monday's new guests are strangers");
    assert.deepEqual(T0(SUN, "dusk").seated, ["homem", "mulher", "forasteiro"]);
    assert.deepEqual(T0(SUN, "night").set, [1, 1, 1], "the evening: loaves only");
    for (const day of [SUN, MON]) for (const phase of ["dawn", "morning"]) assert.deepEqual(T0(day, phase).set, [0, 0, 0], "bare until the afternoon lays it");
    assert.deepEqual(T0(SUN, "dusk"), { seated: ["homem", "mulher", "forasteiro"], come: [null, null, null], set: [4, 4, 4] });
    assert.deepEqual(T0(MON, "dusk"), { seated: ["forasteira", null, "forasteiro"], come: [null, null, null], set: [4, 0, 4] }, "Monday's dusk: the strangers of the second sitting");
    assert.deepEqual(T0(MON, "dusk", "storm").seated, ["forasteira", null, null]);
    assert.deepEqual(T0(MON, "dusk", "storm").seated, T0(MON, "afternoon", "storm").come, "who sat down in the afternoon rises at dusk");
  });
  test("on ice one folião slips, once: never the flag's bearer, nobody walking with the flag, never a calf, never on the império's card", () => {
    const icy = (day, phase, rising) => I.plan(ctx({ ...day, phase, rising, band: "freezing" }));
    const band = ["bandeira", "caixa", "pratos", "pandeiro", "bezerro", "bezerro"].map((kind) => ({ kind }));
    const lead = icy(FRI, "morning", true);
    assert.equal(lead.slip, true);
    const who = I.slipWho(lead, 2);
    assert.deepEqual(band.filter((m) => who(m, 0)).map((m) => m.kind), ["pratos"], "the cymbals alone");
    assert.deepEqual(band.filter((m) => who(m, 2)), [], "not on the império's card");
    for (const day of [SUN, MON]) {
      const P = icy(day, "morning", true);
      assert.equal(P.flag, true);
      assert.equal(I.slipWho(P, 0), null, "nobody slips with the flag at the head");
    }
    assert.equal(I.slipWho(I.plan(ctx({ ...FRI, phase: "morning", rising: true })), 0), null, "no ice, no slip");
  });
  test("the plan, named cases: the awning, the steam, the house door in the lead-up evenings", () => {
    const at = (family, band, extra = {}) => I.plan(ctx({ family, condition: FAMILIES[family], band, ...extra }));
    assert.deepEqual([at("rain", "mild").awning, at("storm", "mild").awning, at("snow", "freezing").awning, at("clear", "mild").awning, at("fog", "mild").awning], [true, true, true, false, false]);
    assert.equal(at("snow", "freezing").snow, true);
    assert.deepEqual([at("clear", "cold").steam, at("clear", "freezing").steam, at("snow", "cool").steam, at("clear", "mild").steam, at("clear", "hot").steam], [true, true, true, false, false]);
    assert.equal(at("clear", "mild", { ...FRI, phase: "dusk" }).main, "casa");
    assert.equal(at("clear", "mild", { ...FRI, phase: "dusk" }).beside, "casa");
    assert.equal(at("clear", "mild", { ...FRI, phase: "morning", rising: true }).beside, null);
    assert.equal(at("clear", "mild", SUN).beside, "mesa");
    assert.deepEqual([at("clear", "mild", { ...FRI, phase: "dusk" }).loaves, at("exceptional", "mild", { ...FRI, phase: "dusk" }).loaves], [2, 1]);
  });
  test("every weather, band and time of day on every day has a plan for a written scene", () => {
    for (const day of [FRI, SAT, SUN, MON]) for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ ...day, family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${f} ${band} ${c.phase}`);
      assert.ok(P.imp >= 0 && P.imp < I.IMPERIO.length && P.impTo >= 0 && P.impTo < I.IMPERIO.length);
      assert.equal(P.table.seated.length, 3);
    }
  });
});

describe("the pictures", () => {
  test("the dove: white on the red flag (hanging and carried) and on the gable's blue panel; nothing else is white on the flag", () => {
    assert.ok(I.DOVE.every((r) => r.length === I.DOVE[0].length));
    const imp = I.IMPERIO;
    assert.equal(imp.length, 8);
    assert.ok(imp.every((f) => f.length === imp[0].length && f.every((r) => r.length === imp[0][0].length)));
    const gable = (f) => f.slice(5, 13).map((r) => r.slice(11, 25));
    for (const f of imp) assert.equal(count(gable(f), "n"), count(I.DOVE, "n"), "the dove in the gable on every frame");
    const hung = (f) => f.slice(25, 34).map((r) => r.slice(21, 35));
    assert.equal(count(hung(imp[0]), "F"), 0, "no flag before it is hung");
    for (const i of [1, 2, 3, 5, 6, 7]) { assert.ok(count(hung(imp[i]), "F") > 40); assert.equal(count(hung(imp[i]), "n"), count(I.DOVE, "n")); }
    for (const f of I.BEARER) assert.equal(count(f.slice(0, 11), "n"), count(I.DOVE, "n"), "the carried flag's dove in every frame");
    for (const f of imp) assert.ok(f.slice(34, 36).every((r) => r.slice(5, 31) === "U".repeat(26)), "the wall's blue base shows under the hanging flag");
  });
  test("the dove: small, seen from the side, its head and beak at the front, the wing raised from the middle of the back", () => {
    const D = I.DOVE, w = D[0].length, cols = (c) => D.flatMap((r) => [...r].map((ch, x) => (ch === c ? x : -1))).filter((x) => x >= 0);
    assert.ok(w <= 10 && D.length <= 6, "small");
    assert.deepEqual(cols("Y"), [w - 1], "one beak pixel, at the front");
    assert.equal(cols("k").length, 1, "one eye");
    assert.ok(D[3].endsWith("nY"), "the head before the beak");
    const wing = cols("n").filter((x, i, a) => a.indexOf(x) === i && D[0][x] === "n");
    assert.ok(wing.every((x) => x > 0 && x < w / 2), "the wing tip raised behind the head, clear of the tail");
    assert.ok(D[0][w - 2] === "." && D[0][w - 1] === ".", "nothing over the head");
    assert.equal(D[3][1], ".", "a notched tail");
  });
  test("the carried flag stays still: the top 11 rows (the flag and its dove) are the same in every frame of its bearer, and he has no slip or jump of his own", () => {
    for (const f of I.BEARER) assert.deepEqual(f.slice(0, 11), I.BEARER[0].slice(0, 11));
    assert.deepEqual(I.BEARER[4], I.BEARER[0], "the hop between cards: a walking step");
    assert.deepEqual(I.BEARER[5], I.BEARER[2], "frame 5: a walking step, never a slip");
  });
  test("the shut door: two plain upright panels and the handles, no bar across it, no pane in it", () => {
    for (const i of [0, 1, 2, 4, 5, 6]) {
      const door = I.IMPERIO[i].slice(20, 34).map((r) => r.slice(14, 22));
      for (const [y, r] of door.entries()) {
        assert.doesNotMatch(r, /U{3}/, `frame ${i}, row ${20 + y}: no bar across the door`);
        assert.doesNotMatch(r, /[jLnW]/, `frame ${i}, row ${20 + y}: no pane in the door`);
      }
      for (const x of [17, 18]) assert.ok(I.IMPERIO[i].slice(20, 34).every((r) => r[x] !== "U"), `frame ${i}: no line down the middle`);
    }
  });
  test("the império: shut, then the flowers about the door, then open; lit windows when lit; three steps", () => {
    const door = (f) => f.slice(20, 33).map((r) => r.slice(15, 21));
    for (const i of [0, 1, 2]) assert.equal(count(door(I.IMPERIO[i]), "K"), 0, `frame ${i} shut`);
    assert.ok(count(door(I.IMPERIO[3]), "K") > 30, "frame 3 open");
    assert.ok(count(door(I.IMPERIO[7]), "L") > 30, "frame 7 open and lit");
    assert.equal(count(I.IMPERIO[1], "P"), 0); assert.ok(count(I.IMPERIO[2], "P") > 4, "paper flowers from frame 2");
    for (let i = 0; i < 4; i++) { assert.equal(count(I.IMPERIO[i], "j"), 0); assert.ok(count(I.IMPERIO[i + 4], "j") > 20); }
    assert.equal(I.IMPERIO[0].slice(36).filter((r) => r.includes("t")).length, 3, "three steps");
  });
  test("the foliões: long red opas and red caps, each with its instrument; the walk plays both beats", () => {
    for (const k of I.FOLIOES) {
      const F = I.FOL[k];
      assert.equal(F.length, 9, k);
      for (const f of F) { assert.ok(count(f, "O") > 60, `${k}: the opa`); assert.ok(f[0].includes("O") && f[1].includes("O"), `${k}: the cap`); }
      assert.notEqual(chars(F[7]), chars(F[8]), `${k}: two beats`);
    }
    assert.ok(I.FOL.caixa.every((f) => count(f, "W") >= 12), "the drum");
    assert.ok(I.FOL.pratos.every((f) => count(f, "Y") >= 6), "the cymbals");
    assert.ok(I.FOL.pandeiro.every((f) => count(f, "c") === 2), "the tambourine's jingles");
    // the tambourine held at the chest, in front of the robe: clear of the face (rows 0-6)
    for (const f of I.FOL.pandeiro) assert.ok(f.every((r, y) => y > 6 || !/[bc]/.test(r.slice(11))), "nothing held up at the face");
  });
  test("the young cattle: paper flowers on the horns in every frame; only walking, standing and the head lowered", () => {
    assert.equal(I.CALF.length, 8);
    for (const f of I.CALF) { assert.ok(count(f, "P") >= 2 && count(f, "p") >= 1 && count(f, "m") >= 1, "flowers and ribbons"); assert.ok(count(f, "h") === 2, "two horns"); }
    const walk = I.CALF.slice(0, 4).map(chars);
    assert.ok(walk.includes(chars(I.CALF[4])) && walk.includes(chars(I.CALF[5])), "the hop between cards and frame 5 are walking steps: no jump, no slip");
  });
  test("the table: bread and soup with mint, nothing else; the things that fly are loaves and the music's notes", () => {
    assert.deepEqual(Object.keys(I.THINGS).sort(), ["nota", "pao", "tigela"]);
    assert.deepEqual([...new Set(chars(I.THINGS.nota[0]).replace(/\./g, ""))], ["Z"], "the notes in gold, never the robes' red");
    assert.match(chars(I.THINGS.tigela[0]), /M/, "the sprig of mint"); assert.match(chars(I.THINGS.tigela[0]), /S/, "the soup");
    assert.doesNotMatch(chars(I.THINGS.tigela[1]), /[MS]/, "an emptied bowl");
    assert.equal(I.SEATS.length, 3);
    for (const k of I.GUESTS) assert.ok(I.PPL[k], k);
    assert.ok(I.PPL.irmao[I.PF.carry].join("").includes("q"), "the member's basket of loaves");
  });
});
