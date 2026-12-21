// Erster Mai: the calendar, the part-by-phase table from a fresh record,
// what the record keeps (a stage reached stays reached, push by push), the
// weather changes, and the placement functions the scenes use: guards,
// crew, dancers and attenders at the pole's left, middle and right on
// 240/400/600 px legs and the bottom edge, nobody on the trunk or on each
// other, the chain keeping its order hand in hand. Art: every posed frame
// exists and is painted; snow only on treetop, wreath and foot.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "erster-mai-de";
const S = T.season(ID);
const I = S.internals;
const { ART, MAN, WOMAN, KID, FRAME_OF, POLE_FRAMES, POLE_SNOW, POLE_FROST, BIRCH_FRAMES, HANDPOLE, BIRCHPROP, ANGLES, HALF, UP, PW2, PH2, FX, FY, PLEN, plan, stageOnCard, zoneList, poleFrameAt, birchFrameAt, trunkZones, guardSpecs, readySpecs, raiseSpecs, danceSpecs, attendSpecs, flankSpecs, walkBySpecs, doorSpot, doorSpecs, setSpecs } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "cool", condition: "sunny", rising: null, daysFromDay: 0, wet: 0 };
const at = (part, phase, o = {}, st = {}) => plan({ ...base, part, phase, dayIndex: 0, partDays: 1, daysToDay: part === "lead" ? 1 : 0, ...o }, st);
const CELLS = [
  { phase: "night", rising: true }, { phase: "dawn" }, { phase: "morning" },
  { phase: "afternoon" }, { phase: "dusk" }, { phase: "night", rising: false },
];
const SCENES = {
  lead: ["guard", "ready", "raiseHalf", "raiseUp", "gatherFoot", "danceEve"],
  day: ["setBirch", "lookBirch", "danceDay", "danceDayChild", "danceDayThin", "quietRing"],
  after: ["lanternWalk", "walkBy", "walkByChild", "pointWreath", "pairDusk", "lanternWalkEve"],
};

describe("erster-mai-de on the calendar", () => {
  test("2027–2031: 30 April the lead-up, 1 May the day, 2 May the afterglow; nothing on 29 April or 3 May", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 4, 29), null, `${y} 29 April`);
      assert.deepEqual(beat(y, 4, 30), [ID, "lead", 0], `${y} 30 April`);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0], `${y} 1 May`);
      assert.deepEqual(beat(y, 5, 2), [ID, "after", 0], `${y} 2 May`);
      assert.deepEqual(beat(y, 5, 3), null, `${y} 3 May`);
    }
  });
  test("a nationwide German show named Erster Mai since 0.3.3 with snow caps; through the card and switched off", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Erster Mai");
    assert.equal(S.since, "0.3.3");
    assert.equal(S.snowCaps, true);
    assert.ok(S.aka.includes("Maibaum") && S.aka.includes("Tanz in den Mai"));
    assert.ok(!T.SEASONS.some((s) => s.id !== ID && s.name === S.name));
    const at2 = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at2("2028-04-30"), [ID, "lead"]);
    assert.deepEqual(at2("2028-05-01"), [ID, "day"]);
    assert.deepEqual(at2("2028-05-02"), [ID, "after"]);
    assert.equal(at2("2028-05-03"), null);
    assert.equal(at2("2028-05-01", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("erster-mai-de: the scene per part and phase", () => {
  test("the full table from a fresh record: the eve's raising in stages, the day's dance round the standing pole, the quiet afterglow", () => {
    for (const part of ["lead", "day", "after"]) {
      CELLS.forEach((c, i) => assert.equal(at(part, c.phase, c).scene, SCENES[part][i], `${part} cell ${i}`));
    }
    assert.deepEqual(CELLS.map((c) => at("lead", c.phase, c).poleStart), [0, 0, 0, HALF, UP, UP], "fresh page: the hour's starting stage");
    assert.deepEqual(CELLS.map((c) => at("lead", c.phase, c).poleTarget), [0, 0, HALF, UP, UP, UP]);
    for (const part of ["day", "after"]) for (const c of CELLS) assert.equal(at(part, c.phase, c).poleStart, UP, part);
    assert.deepEqual(CELLS.map((c) => at("day", c.phase, c).birch), [1, 2, 2, 2, 2, 2], "the birch is set in the day's small hours, standing from dawn");
    for (const c of CELLS) assert.equal(at("lead", c.phase, c).birch, 0);
    for (const c of CELLS) assert.equal(at("after", c.phase, c).birch, 2);
  });
  test("what was reached stays reached: half-way in the morning is kept for the next sequence, upright in the afternoon; the birch stays set", () => {
    assert.deepEqual([at("lead", "morning", {}, { pole: 1 }).poleStart, at("lead", "morning", {}, { pole: 1 }).steps], [HALF, [HALF]]);
    assert.deepEqual([at("lead", "afternoon", {}, { pole: 1 }).poleStart, at("lead", "afternoon", {}, { pole: 2 }).poleStart], [HALF, UP]);
    assert.deepEqual([at("lead", "morning", {}, { pole: 1 }).poleTarget, at("lead", "afternoon", {}, { pole: 2 }).poleTarget], [HALF, UP]);
    assert.equal(at("day", "night", { rising: true }, { birch: true }).birch, 2, "set in the small hours, standing for the next sequence");
    assert.equal(at("lead", "morning").markPole, 1);
    assert.equal(at("lead", "afternoon").markPole, 2);
    assert.equal(at("lead", "morning", {}, { pole: 1 }).markPole, 1);
  });
  test("no child in the small hours, and the child dances only where the plan puts them", () => {
    for (const part of ["lead", "day", "after"]) assert.equal(at(part, "night", { rising: true }).child, false, part);
    assert.equal(at("day", "afternoon").child, "dancer");
    assert.equal(at("day", "morning").child, "side");
    assert.equal(at("after", "morning").child, "walker");
    assert.equal(at("lead", "evening", { phase: "night", rising: false }).child, "side");
    assert.equal(at("lead", "night", { rising: false }).scene, "danceEve");
    assert.equal(at("day", "night", { rising: false }).child, false);
  });
  test("in rain and wind the raising takes smaller steps with longer holds, in the morning and the afternoon too", () => {
    const calm = at("lead", "morning"), wet = at("lead", "morning", { family: "rain" }), windy = at("lead", "morning", { condition: "windy", family: "partly" });
    assert.deepEqual(calm.steps, [0, 2, HALF]);
    assert.deepEqual(wet.steps, [0, 1, 2, 3, HALF], "smaller pushes");
    assert.deepEqual(windy.steps, wet.steps);
    assert.ok(wet.holdMs > calm.holdMs && windy.holdMs > calm.holdMs, "longer holds");
    assert.ok(wet.steps.slice(1).every((s, i) => ANGLES[s] - ANGLES[wet.steps[i]] <= 20), "no push over 20 degrees in rain");
    assert.equal(at("lead", "morning", { family: "storm" }).holdMs > wet.holdMs, true);
    assert.deepEqual(at("lead", "afternoon").steps, [HALF, 6, UP], "calm afternoon pushes");
    assert.deepEqual(at("lead", "afternoon", { family: "rain" }).steps, [HALF, 5, 6, UP], "smaller afternoon pushes in rain");
    assert.deepEqual(at("lead", "afternoon", { condition: "windy", family: "partly" }).steps, [HALF, 5, 6, UP], "and in wind");
    assert.deepEqual(at("lead", "afternoon", { family: "exceptional" }).steps, [HALF, 5, 6, UP], "and slowly in exceptional weather");
  });
  test("a push reached is kept: a halted raising goes on from the angle reached", () => {
    assert.deepEqual([at("lead", "morning", { family: "rain" }, { poleIdx: 2 }).poleStart, at("lead", "morning", { family: "rain" }, { poleIdx: 2 }).steps], [2, [2, 3, HALF]]);
    assert.deepEqual([at("lead", "morning", {}, { poleIdx: 2 }).poleStart, at("lead", "morning", {}, { poleIdx: 2 }).steps], [2, [2, HALF]]);
    assert.deepEqual([at("lead", "afternoon", {}, { poleIdx: 6 }).poleStart, at("lead", "afternoon", {}, { poleIdx: 6 }).steps], [6, [6, UP]]);
    assert.deepEqual([at("lead", "afternoon", {}, { poleIdx: 2 }).poleStart, at("lead", "morning", {}, { poleIdx: 9 }).poleStart], [HALF, HALF], "clamped to the hour's stage");
  });
  test("exceptional weather: the raising is still pushed by at least two people; snow, frost and fog change the frames", () => {
    for (const part of ["lead", "day", "after"]) for (const c of CELLS) {
      assert.equal(at(part, c.phase, { ...c, family: "exceptional" }).attend, true, `${part} ${c.phase}`);
    }
    assert.deepEqual([at("day", "morning", { family: "snow" }).snow, at("day", "morning", { band: "freezing" }).frost], [true, true]);
    assert.deepEqual([at("day", "morning").glowFoot, at("day", "morning", { family: "fog" }).glowFoot, at("lead", "dusk").glowFoot], [false, true, true]);
    for (const part of ["lead", "day", "after"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"]) for (const rising of [null, true, false]) for (const family of ["clear", "rain", "snow", "fog", "storm", "exceptional"]) for (const band of ["freezing", "cool", "hot"]) {
      const p = at(part, phase, { rising, family, band });
      assert.ok(SCENES[part].includes(p.scene), `${part} ${phase}: ${p.scene}`);
      assert.ok(p.poleStart <= p.poleTarget && p.poleTarget <= UP);
    }
  });
});

describe("erster-mai-de: where figures stand", () => {
  const leg = { x0: 26, x1: 974 };
  const boxAt = (x0, w = 116) => ({ x0, x1: x0 + w });
  const clear = (spots, box, figW = 28) => {
    for (const x of spots) assert.ok(x + figW / 2 <= box.x0 - 10 || x - figW / 2 >= box.x1 + 10, `spot ${x} on the box ${box.x0}..${box.x1}`);
    for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) assert.ok(Math.abs(spots[i] - spots[j]) >= figW + 8, `${spots[i]} and ${spots[j]} overlap`);
  };
  test("decoration at the left end, the middle and the right end: both flanks clear of the box, nearest first, room on at least one side", () => {
    for (const [label, box] of [["left end", boxAt(26)], ["middle", boxAt(430)], ["right end", boxAt(834)]]) {
      const L = zoneList(box, leg, -1), R = zoneList(box, leg, 1);
      clear([...L, ...R], box);
      assert.ok(L.length + R.length >= 5, `${label}: room for a queue`);
      for (let i = 1; i < L.length; i++) assert.equal(L[i - 1] - L[i], 36, `${label}: left flank nearest-first steps`);
      for (let i = 1; i < R.length; i++) assert.equal(R[i] - R[i - 1], 36, `${label}: right flank nearest-first steps`);
    }
    assert.equal(zoneList(boxAt(26), leg, -1).length, 0, "at the left end no room left of the box");
    assert.ok(zoneList(boxAt(26), leg, 1).length >= 5, "at the left end the queue stands right of the box");
    assert.equal(zoneList(boxAt(834), leg, 1).length, 0, "at the right end no room right of the box");
    assert.ok(zoneList(boxAt(834), leg, -1).length >= 5, "at the right end it stands left");
    assert.ok(zoneList(boxAt(430), leg, -1).length >= 2 && zoneList(boxAt(430), leg, 1).length >= 2, "middle fills both flanks");
  });
  test("a short leg cuts the count, never the spacing", () => {
    const short = { x0: 26, x1: 256 };
    const few = [...zoneList(boxAt(120, 90), short, -1), ...zoneList(boxAt(120, 90), short, 1)];
    clear(few, boxAt(120, 90));
    assert.ok(few.length < 5 && few.length >= 2, `short leg: ${few}`);
    assert.ok(zoneList(boxAt(430), leg, -1).length + zoneList(boxAt(430), leg, 1).length >= 6, "wide leg: room for six");
    assert.deepEqual(zoneList(boxAt(430), leg, -1).slice(0, 3), [406, 370, 334]);
  });

  // the scenes' own placement functions, on fake stages
  const fakeY = (part, phase, o = {}, { legW = 600, pos = "middle", side = 1, st = {}, boxW = 128, bottom = false } = {}) => {
    const ctx = { ...base, part, phase, dayIndex: 0, partDays: 1, daysToDay: part === "lead" ? 1 : 0, ...o };
    const p = plan(ctx, st);
    const lo = bottom ? 24 : 26, hi = bottom ? 24 + legW : 26 + legW;
    const L = side > 0 ? { x0: lo, x1: hi, y: 400 } : { x0: hi, x1: lo, y: 400 };
    const tx = pos === "left" ? lo + 44 : pos === "right" ? hi - 44 : Math.round((lo + hi) / 2);
    const box = { x0: tx - 36, x1: tx - 36 + boxW, x: tx - 36, w: boxW, h: 110 };
    return { box, L, tx, side, p, ctx, bottom };
  };
  const apart = (spots, label) => {
    for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) {
      assert.ok(Math.abs(spots[i] - spots[j]) >= 28, `${label}: ${spots[i]} and ${spots[j]} closer than a figure's width`);
    }
  };
  const onLeg = (Y, specs, label) => {
    const lo = Math.min(Y.L.x0, Y.L.x1) + 14, hi = Math.max(Y.L.x0, Y.L.x1) - 14;
    for (const s of specs) assert.ok(s.x >= lo && s.x <= hi, `${label}: spot ${s.x} off the leg ${lo}..${hi}`);
  };
  const neighboursDiffer = (specs, label) => {
    const sorted = [...specs].sort((a, b) => a.x - b.x);
    for (let i = 1; i < sorted.length; i++) assert.notEqual(sorted[i].who, sorted[i - 1].who, `${label}: neighbours ${sorted[i - 1].x}/${sorted[i].x} in the same clothes`);
  };

  test("guards, dawn crew and sneaks: distinct spots clear of each other and of the lying trunk, pole left, middle and right", () => {
    for (const legW of [240, 400, 600]) for (const pos of ["left", "middle", "right"]) for (const side of [1, -1]) {
      const label = `${legW}px pole ${pos} side ${side}`;
      const Yg = fakeY("lead", "night", { rising: true }, { legW, pos, side });
      const guards = guardSpecs(Yg);
      assert.ok(guards.filter((s) => s.role === "guard").length >= 2 || legW === 240, `${label}: two guards where there is room`);
      apart(guards.map((s) => s.x), label);
      onLeg(Yg, guards, label);
      neighboursDiffer(guards, label);
      for (const s of guards.filter((q) => q.role === "sneak")) {
        assert.ok(s.x < Yg.tx - 14 || s.x > Yg.tx + 110, `${label}: sneak at ${s.x} inside the lying pole (foot ${Yg.tx})`);
      }
      const Yr = fakeY("lead", "dawn", {}, { legW, pos, side });
      const ready = readySpecs(Yr);
      apart(ready.map((s) => s.x), `${label} dawn`);
      onLeg(Yr, ready, label);
      neighboursDiffer(ready, label);
      for (const s of ready) assert.ok(s.x < Yr.box.x0 - 10 + 14 || s.x > Yr.box.x1 + 10 - 14 || Math.abs(s.x - Yr.tx) > 60, `${label}: dawn spot ${s.x} on the lying trunk`);
      assert.ok(ready.filter((s) => s.role === "raiser").every((s) => s.noUmbrella), `${label}: dawn raisers carry no umbrella`);
    }
    // bottom edge: guards apart on the full-width leg
    const Yb = fakeY("lead", "night", { rising: true }, { legW: 950, bottom: true });
    const gb = guardSpecs(Yb);
    assert.ok(gb.filter((s) => s.role === "guard").length >= 2, "bottom edge: two guards");
    apart(gb.map((s) => s.x), "bottom edge guards");
  });

  test("the raising crew: clear of the trunk's footprint, in lanes, at least two pushers in exceptional weather", () => {
    for (const legW of [240, 400, 600]) for (const pos of ["left", "middle", "right"]) for (const side of [1, -1]) {
      const label = `${legW}px pole ${pos} side ${side}`;
      const Ym = fakeY("lead", "morning", {}, { legW, pos, side });
      const crew = raiseSpecs(Ym);
      assert.ok(crew.length >= 1, `${label}: somebody on the card`);
      apart(crew.map((s) => s.x), label);
      onLeg(Ym, crew, label);
      neighboursDiffer(crew, label);
      for (const s of crew) assert.ok(s.x < Ym.tx - 8 || s.x > Ym.tx + 96, `${label}: figure at ${s.x} on the lying trunk`);
      assert.ok(crew.filter((s) => s.role === "raiser").every((s) => s.noUmbrella && !s.carry), `${label}: raisers push with both arms, no umbrella, nothing carried`);
      const Ye = fakeY("lead", "morning", { family: "exceptional" }, { legW, pos, side });
      const exc = raiseSpecs(Ye);
      assert.ok(exc.filter((s) => s.role === "raiser").length >= 2, `${label}: at least two pushers in exceptional weather`);
      apart(exc.map((s) => s.x), `${label} exceptional`);
      const Ya = fakeY("lead", "afternoon", {}, { legW, pos, side });
      for (const s of raiseSpecs(Ya)) assert.ok(s.x < Ya.tx - 8 || s.x > Ya.tx + 68, `${label}: figure at ${s.x} under the half-raised trunk`);
    }
    const Yb = fakeY("lead", "morning", {}, { legW: 950, bottom: true });
    const cb = raiseSpecs(Yb);
    assert.ok(cb.filter((s) => s.role === "raiser").length >= 4, "bottom edge: four raisers");
    apart(cb.map((s) => s.x), "bottom edge crew");
    // in rain fewer umbrellas watch: at most three watchers, clear of the crew's spots
    const Yw = fakeY("lead", "morning", { family: "rain" }, { legW: 600 });
    const wet = raiseSpecs(Yw);
    assert.ok(wet.filter((s) => s.role === "onlooker").length <= 3, `rain watchers: ${wet.filter((s) => s.role === "onlooker").length}`);
    apart(wet.map((s) => s.x), "rain crew and watchers");
  });

  test("the chain: four dancers and two or three clappers where there is room, at least two and one where there is less; order kept, hands meeting", () => {
    const day = (legW, pos, side, o = {}, extra = {}) => fakeY("day", "morning", o, { legW, pos, side, ...extra });
    for (const [legW, pos] of [[600, "middle"], [480, "middle"], [400, "middle"], [390, "middle"]]) {
      const Y = day(legW, pos, 1);
      const specs = danceSpecs(Y);
      const dancers = specs.filter((s) => s.role === "dancer"), clappers = specs.filter((s) => s.role === "clapper" && s.name !== "child");
      assert.ok(dancers.length >= 4, `${legW}px: ${dancers.length} dancers`);
      assert.ok(clappers.length >= 2 && clappers.length <= 3, `${legW}px: ${clappers.length} clappers`);
      apart(specs.map((s) => s.x), `${legW}px starts`);
      apart([...dancers.map((s) => s.far), ...clappers.map((s) => s.x)], `${legW}px far side`);
      // hand in hand: neighbours 28..34 px apart at the start
      const row = [...dancers].sort((a, b) => a.x - b.x);
      for (let i = 1; i < row.length; i++) {
        const gap = row[i].x - row[i - 1].x;
        assert.ok(gap >= 28 && gap <= 34, `${legW}px: hand-hold gap ${gap}`);
      }
      // order kept across: far spots strictly monotonic with start order, first dancer farthest
      const fars = row.map((s) => s.far);
      const mono = fars.every((v, i) => i === 0 || Math.sign(v - fars[i - 1]) === Math.sign(fars[1] - fars[0]));
      assert.ok(mono && new Set(fars).size === fars.length, `${legW}px: far order ${fars}`);
      const farSideRight = Math.sign(Y.tx - dancers[0].x) > 0;
      assert.equal(dancers[0].far, farSideRight ? Math.max(...fars) : Math.min(...fars), `${legW}px: the first in the row ends farthest on the other side`);
    }
    for (const legW of [240, 342]) {
      const specs = danceSpecs(day(legW, "middle", 1));
      assert.ok(specs.filter((s) => s.role === "dancer").length >= 2, `${legW}px: at least two dancers`);
      assert.ok(specs.filter((s) => s.role === "clapper").length >= 1, `${legW}px: at least one clapper`);
      apart(specs.map((s) => s.x), `${legW}px starts`);
    }
    // pole at either end on a wide leg: nobody on top of anybody
    for (const pos of ["left", "right"]) for (const side of [1, -1]) {
      const specs = danceSpecs(day(600, pos, side));
      apart(specs.map((s) => s.x), `600px pole ${pos} starts`);
      apart(specs.flatMap((s) => [s.x, s.far].filter((x) => x != null)), `600px pole ${pos} starts and fars`);
      neighboursDiffer(specs.filter((s) => s.x != null), `600px pole ${pos}`);
    }
    // the child at the side stands on no dancer's starting or far spot, on the card and on the bottom edge
    for (const extra of [{}, { legW: 342, bottom: true }]) {
      const Y = day(extra.legW || 600, "middle", 1, {}, extra.bottom ? { bottom: true } : {});
      const specs = danceSpecs(Y);
      const child = specs.find((s) => s.name === "child" && s.role === "clapper");
      assert.ok(child, "child at the side");
      const used = specs.flatMap((s) => [s.x, s.far]).filter((x) => x != null && x !== child.x);
      assert.ok(!specs.filter((s) => s.role === "dancer").some((s) => s.far === child.x || s.x === child.x), "child not on a dancer's spot");
      apart([...used, child.x], "child among the spots");
    }
    // rain: the chain still dances, four hand in hand
    const wet = danceSpecs(day(600, "middle", 1, { family: "rain" }));
    assert.ok(wet.filter((s) => s.role === "dancer").length >= 4, "rain: four dancers");
    // bottom edge
    const bot = danceSpecs(fakeY("day", "morning", {}, { legW: 342, bottom: true }));
    assert.ok(bot.filter((s) => s.role === "dancer").length >= 2 && bot.filter((s) => s.role === "clapper").length >= 1, "bottom edge: dancers and a clapper");
    apart(bot.map((s) => s.x), "bottom edge dance");
  });

  test("standing-pole scenes have people on a short card: the thin trunk's spots, not the whole pole box", () => {
    for (const legW of [240, 400, 600]) for (const pos of ["left", "middle", "right"]) {
      const Y = fakeY("after", "morning", {}, { legW, pos });
      const flank = flankSpecs(["manA", "womanA"], 2)(Y);
      assert.ok(flank.length >= 1, `${legW}px pole ${pos}: flank scene empty`);
      apart(flank.map((s) => s.x), `${legW}px flank`);
      const wb = walkBySpecs(["womanA"])(Y);
      assert.ok(wb.length >= 1 && wb[0].x !== wb[0].farX, `${legW}px pole ${pos}: walk-by has somewhere to walk`);
      const zones = trunkZones(Y);
      for (const s of [...flank, ...wb]) assert.ok(Math.abs(s.x - Y.tx) >= 22, `${legW}px: spot ${s.x} on the trunk`);
      assert.ok(zones.left.length + zones.right.length >= 2, `${legW}px pole ${pos}: trunk spots`);
    }
    for (const part of ["lead", "day", "after"]) for (const c of CELLS) {
      const Y = fakeY(part, c.phase, { ...c, family: "exceptional" }, { legW: 400 });
      const att = attendSpecs(Y);
      assert.ok(att.length >= 2, `exceptional ${part} ${c.phase}: ${att.length} attenders`);
      apart(att.map((s) => s.x), `exceptional ${part} ${c.phase}`);
    }
  });

  test("the pole's real foot on narrow cards: at least two dancers and a clapper, on the card or along the bottom edge, lags 30 px apart", () => {
    assert.deepEqual([150, 180, 235].map((w) => stageOnCard("pole", w)), [false, false, false], "narrow pole cards play along the bottom edge");
    assert.deepEqual([292, 390].map((w) => stageOnCard("pole", w)), [true, true]);
    const pDay = plan({ ...base, part: "day", phase: "morning", dayIndex: 0, partDays: 1, daysToDay: 0 }, {});
    for (const cardW of [150, 180, 235, 292, 390]) {
      const tx = Math.round(cardW / 2) - 28; // the foot, 28 px left of the card's centre
      const Y = stageOnCard("pole", cardW)
        ? { box: { x0: tx - 36, x1: tx - 36 + 132, x: tx - 36, w: 132, h: 110 }, L: { x0: 26, x1: cardW - 26, y: 400 }, tx, side: 1, p: pDay, ctx: { family: "clear" }, bottom: false }
        : { box: { x0: 442, x1: 558, x: 442, w: 116, h: 110 }, L: { x0: 24, x1: 974, y: 400 }, tx: 500, side: 1, p: pDay, ctx: { family: "clear" }, bottom: true };
      const specs = danceSpecs(Y);
      const dancers = specs.filter((s) => s.role === "dancer"), clappers = specs.filter((s) => s.role === "clapper");
      assert.ok(dancers.length >= 2, `${cardW}px: ${dancers.length} dancers`);
      assert.ok(clappers.length >= 1, `${cardW}px: ${clappers.length} clappers`);
      apart(specs.flatMap((s) => [s.x, s.far].filter((x) => x != null)), `${cardW}px starts and fars`);
      dancers.forEach((s, i) => assert.equal(s.lag, i * 450, `${cardW}px dancer ${i}: lag keeps the chain 30 px apart from the first step`));
    }
  });

  test("on 390 to 403 px cards the sneaks' way in and out never passes through the guard, and he walks a few steps out to them", () => {
    const pGuard = plan({ ...base, part: "lead", phase: "night", rising: true, dayIndex: 0, partDays: 1, daysToDay: 1 }, {});
    const between = (a, b, x) => { const lo = Math.min(a, b), hi = Math.max(a, b); return x > lo && x < hi; };
    for (const cardW of [390, 403, 600]) {
      const tx = Math.round(cardW / 2) - 28;
      const Y = { box: { x0: tx - 36, x1: tx - 36 + 132, x: tx - 36, w: 132, h: 110 }, L: { x0: 26, x1: cardW - 26, y: 400 }, tx, side: 1, p: pGuard, ctx: { family: "clear" } };
      const specs = guardSpecs(Y);
      const guards = specs.filter((s) => s.role === "guard"), sneaks = specs.filter((s) => s.role === "sneak");
      assert.ok(guards.length >= 2, `${cardW}px: two guards`);
      assert.ok(sneaks.length >= 1, `${cardW}px: a sneak creeps in`);
      const lo = Y.L.x0, hi = Y.L.x1;
      for (const sn of sneaks) {
        const edge = sn.creepSide > 0 ? hi + 26 : lo - 26;
        for (const g of guards) {
          assert.ok(!between(edge, sn.x, g.x), `${cardW}px: way in ${edge}->${sn.x} passes the guard at ${g.x}`);
          assert.ok(!between(sn.x, edge, g.x), `${cardW}px: way out ${sn.x}->${edge} passes the guard at ${g.x}`);
        }
      }
      const sn = sneaks.reduce((a, b) => (Math.abs(b.x - tx) < Math.abs(a.x - tx) ? b : a));
      const gr = guards.reduce((a, b) => (Math.abs(b.x - sn.x) < Math.abs(a.x - sn.x) ? b : a));
      const gd = Math.sign(sn.x - gr.x) || 1, confront = sn.x - gd * 36;
      assert.ok((confront - gr.x) * (confront - sn.x) < 0, `${cardW}px: guard stops between his post ${gr.x} and the sneak ${sn.x}`);
      assert.ok(Math.abs(confront - gr.x) >= 18, `${cardW}px: guard walks ${Math.abs(confront - gr.x)}px to the sneak`);
    }
  });

  test("on 160 to 183 px cards the birch scene plays along the bottom edge; on the card no spot stands in the birch", () => {
    assert.deepEqual([160, 183].map((w) => stageOnCard("birch", w)), [false, false], "narrow birch cards play along the bottom edge");
    const pSet = plan({ ...base, part: "day", phase: "night", rising: true, dayIndex: 0, partDays: 1, daysToDay: 0 }, {});
    const Yb = { box: { x0: 442, x1: 558, x: 442, w: 116, h: 110 }, L: { x0: 24, x1: 974, y: 400 }, tx: 500, side: 1, p: pSet, ctx: { family: "clear" } };
    const xb = doorSpot(Yb);
    assert.ok(xb != null && (xb >= Yb.box.x1 + 24 || xb <= Yb.box.x0 - 24), `bottom door spot ${xb} clear of the house`);
    for (const cardW of [160, 183, 200]) {
      const bx0 = Math.round((cardW - 68) / 2);
      const Y = { box: { x0: bx0, x1: bx0 + 68, x: bx0, w: 68, h: 60 }, L: { x0: 26, x1: cardW - 26, y: 400 }, tx: cardW / 2, side: 1, p: pSet, ctx: { family: "clear" } };
      const x = doorSpot(Y);
      if (cardW < 200) {
        assert.equal(x, null, `${cardW}px: no clear spot on the card, never clamped into the birch`);
        assert.deepEqual(doorSpecs(Y), [], `${cardW}px: no door figure on the card`);
      } else assert.ok(x != null && (x >= Y.box.x1 + 24 || x <= Y.box.x0 - 24), `${cardW}px door spot ${x} clear of the house`);
    }
  });

  test("the door spot is clear of the house wall, and the setter carries the birch only before it is set", () => {
    for (const legW of [200, 260]) {
      const Y = fakeY("day", "night", { rising: true }, { legW, boxW: 72 });
      const x = doorSpot(Y);
      assert.ok(x >= Y.box.x1 + 24 || x <= Y.box.x0 - 24, `${legW}px: door spot ${x} on the house ${Y.box.x0}..${Y.box.x1}`);
      const set = setSpecs(Y).find((s) => s.role === "setter");
      assert.deepEqual(set.carry, ["birchprop"], "before it is set the setter carries the birch");
      const Y2 = fakeY("day", "night", { rising: true }, { legW, boxW: 72, st: { birch: true } });
      const set2 = setSpecs(Y2).find((s) => s.role === "setter");
      assert.ok(!set2.carry, "once set, the setter comes empty-handed");
    }
  });
});

describe("erster-mai-de: the art", () => {
  const painted = (f) => f.join("").replace(/\./g, "").length;
  const count = (f, ch) => f.join("").split(ch).length - 1;
  test("every sprite uses the show's palette, frames of one size, and every posed frame exists", () => {
    for (const [k, a] of Object.entries(ART)) {
      const [f0] = a.frames;
      for (const f of a.frames) {
        assert.equal(f.length, f0.length, k);
        for (const r of f) assert.equal(r.length, f0[0].length, k);
        for (const ch of new Set(f.join(""))) assert.ok(ch === "." || I.EM_PAL[ch], `${k}: ${ch}`);
      }
    }
    // every frame the code poses or cycles exists in that sprite and is painted
    const grids = { man: MAN, woman: WOMAN, child: KID };
    for (const [kind, grid] of Object.entries(grids)) {
      const refs = new Set([0, 1, 2, 3, 4, 5, 6]);
      for (const v of Object.values(FRAME_OF[kind])) for (const f of [].concat(v)) refs.add(f);
      if (kind !== "woman") refs.add(8), refs.add(9);
      for (const f of refs) {
        assert.ok(f < grid.length, `${kind}: frame ${f} missing from its sheet`);
        assert.ok(painted(grid[f]) > 20, `${kind}: frame ${f} is blank`);
      }
      // the hand-hold frames stretch both arms to the sheet's edges
      for (const f of FRAME_OF[kind].hold) {
        const top = grid === KID ? 7 : 8;
        const row = grid[f][top - 1];
        assert.ok(/^\.?sJ/.test(row), `${kind} hold frame ${f} reaches out on the near side: ${row}`);
        assert.ok(/Js\.?$/.test(row), `${kind} hold frame ${f} reaches out on the far side: ${row}`);
      }
    }
    assert.ok(painted(HANDPOLE) > 20 && painted(BIRCHPROP) > 20, "carried things are painted");
  });
  test("every face holds skin and an eye, in every figure", () => {
    for (const [grid, rows, x0, x1] of [[MAN, [2, 3, 4], 4, 11], [WOMAN, [2, 3, 4], 3, 11], [KID, [1, 2, 3], 2, 8]]) {
      for (const f of grid) {
        const face = rows.map((y) => f[y].slice(x0, x1 + 1)).join("");
        assert.ok(face.includes("s") && face.includes("k"), face);
      }
    }
  });
  test("the laden walk: the carry frame and the same arms in mid-stride", () => {
    for (const grid of [MAN, KID]) {
      const top = grid === MAN ? 16 : 10;
      assert.deepEqual(grid[9].slice(0, top), grid[8].slice(0, top));
      assert.deepEqual(grid[9].slice(top), (grid === MAN ? MAN : KID)[0].slice(top));
    }
  });
  test("the upright pole at full height: cream trunk, green treetop, a wreath with dots below it, five ribbon colours; the top reads apart in every wind and when hot", () => {
    const up = POLE_FRAMES[poleFrameAt({ ...base, phase: "morning" }, UP)];
    assert.equal(up.length, PH2);
    for (const r of up) assert.equal(r.length, PW2);
    const top = up.slice(0, 22).join("");
    for (const ch of ["m", "p", "q"]) assert.ok(top.includes(ch), `treetop ${ch}`);
    assert.ok(count(up.slice(9, 45), "c") >= 20, "the straight cream trunk");
    assert.ok(up.slice(26, 45).every((r) => "ca".includes(r[FX])), "one unbroken trunk line from foot to wreath");
    assert.ok(/r/.test(top) && /y/.test(top), "wreath dots");
    for (const ch of ["r", "y", "u", "e", "n"]) assert.ok(count(up, ch) >= 3, `ribbons ${ch}`);
    assert.equal(up[30][FX], "c"); assert.equal(up[30][FX + 1], "t", "the straight trunk with its shading line");
    const limp = POLE_FRAMES[poleFrameAt({ ...base, family: "rain" }, UP)];
    const flying = POLE_FRAMES[poleFrameAt({ ...base, condition: "windy", family: "partly" }, UP)];
    assert.notDeepEqual(limp, up, "wet ribbons hang");
    assert.notDeepEqual(flying, up, "wind streams the ribbons");
    const hot = POLE_FRAMES[poleFrameAt({ ...base, band: "hot" }, UP)];
    assert.notDeepEqual(hot, up, "the hot top droops");
    assert.ok(count(hot.slice(0, 14), "y") > count(up.slice(0, 14), "y"), "wilted yellow in the hot top");
  });
  test("the lying pole runs along the ground to its trestles; every angle frame exists for every wind and band", () => {
    const lying = POLE_FRAMES[poleFrameAt({ ...base }, 0)];
    assert.ok([...lying[FY]].join("").includes("c"), "the trunk lies along the ground row");
    assert.ok(lying.slice(FY + 1).join("").includes("b"), "trestle blocks under it");
    for (let a = 0; a < 8; a++) for (const o of [{ family: "rain" }, { condition: "windy" }, { band: "hot" }, { family: "snow" }, { family: "storm" }]) {
      const f = poleFrameAt({ ...base, ...o }, a);
      assert.ok(f >= 0 && f < POLE_FRAMES.length, `angle ${a}: frame ${f}`);
      assert.ok(painted(POLE_FRAMES[f]) > 50, `angle ${a} is drawn`);
    }
    for (const f of [0, 1, 2, 3, 4, 5, 6, 7]) assert.ok(count(POLE_FRAMES[f], "c") >= 15, `angle index ${f}: trunk drawn`);
  });
  test("snow lies on the treetop, the wreath and the foot only; frost likewise", () => {
    for (const [cap, ch] of [[POLE_SNOW, "n"], [POLE_FROST, "g"]]) {
      const up = cap[UP];
      assert.ok(count(up, ch) >= 8, `${ch}: snow/frost is drawn`);
      // the middle of the trunk (below wreath, above foot) stays bare
      for (let y = 26; y <= FY - 2; y++) assert.ok(!up[y].includes(ch), `${ch} on the trunk at row ${y}`);
      assert.ok(up[FY - 1].includes(ch) || up[FY].includes(ch), `${ch} on the foot`);
      assert.ok(up.slice(0, 10).join("").includes(ch), `${ch} on the treetop`);
    }
  });
  test("the birch and its gabled house: roof wide at the eaves, heart clear of the door on a white trunk; every weather frame exists", () => {
    assert.equal(BIRCH_FRAMES.length, 6);
    for (const f of BIRCH_FRAMES) { assert.equal(f.length, 30); for (const r of f) assert.equal(r.length, 34); }
    const standing = BIRCH_FRAMES[birchFrameAt(base, true)], bare = BIRCH_FRAMES[birchFrameAt(base, false)];
    const roofW = (f, y) => [...f[y]].filter((c) => c === "a").length;
    assert.ok(roofW(standing, 8) > roofW(standing, 3), "the roof widens toward the eaves");
    assert.ok(roofW(standing, 9) >= roofW(standing, 8), "eaves at least as wide as the roof's foot");
    assert.ok(count(standing, "r") >= 20, "the solid heart");
    assert.ok(count(bare, "r") < 5, "no heart before it is set");
    assert.ok(standing.join("").includes("n") && standing.join("").includes("k"), "white trunk, black dashes");
    const doorXs = [], heartXs = [], trunkXs = [];
    standing.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === "b" && y >= 19) doorXs.push(x);
      if (c === "r" && y >= 15 && y <= 21) heartXs.push(x);
      if (c === "n" && x >= 23) trunkXs.push(x);
    }));
    assert.ok(Math.min(...heartXs) > Math.max(...doorXs), `heart (${Math.min(...heartXs)}) clear of the door (${Math.max(...doorXs)})`);
    assert.ok(trunkXs.length > 10, "the white trunk stands beside the door");
    assert.notDeepEqual(BIRCH_FRAMES[birchFrameAt({ ...base, band: "hot" }, true)], standing, "wilted in heat");
    assert.notDeepEqual(BIRCH_FRAMES[birchFrameAt({ ...base, band: "freezing" }, true)], standing, "frosted");
  });
});
