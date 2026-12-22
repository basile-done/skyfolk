// Pinksterbruidjes: the window on the calendar (the Friday before Whit Sunday
// to Whit Sunday), the scene per part, day and phase, the weather looks and
// the sprites (the joined ring, the arch group, the crown).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "pinksterbruidjes-nl";
const S = T.season(ID);
const { ART, SCENES, STAGE, STREET, BAND, RINGS, RING_STEPS, WRAPS, LOOK, GF, GROUP_CX, ARCH_LEG, CARRIER, HANDS, EGG, EGGS_AT, ringSize, girl, crownRows, plan, sceneFor, walkersOf, stageSize, stageHtml } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// Whit Sundays, from the research.
const WHIT = { 2027: [5, 16], 2028: [6, 4], 2029: [5, 20], 2030: [6, 9], 2031: [6, 1] };
const ctx = (part, o = {}) => ({ part, dayIndex: 0, phase: "morning", rising: true, family: "clear", band: "mild", condition: "sunny", ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part, dayIndex) => CELLS.map(([phase, rising]) => { const s = sceneFor(ctx(part, { dayIndex, phase, rising })); return s.opener ? `${s.opener}+${s.scene}` : s.scene; });

describe("Pinksterbruidjes on the calendar", () => {
  test("Whit Sunday 2027 to 2031, from the Friday before to the Sunday, nothing either side", () => {
    for (const [y, [m, d]] of Object.entries(WHIT)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.equal(at(-3), null, `${y}: Thursday`);
      assert.deepEqual(at(-2), ["lead", 0], `${y}: Friday`);
      assert.deepEqual(at(-1), ["lead", 1], `${y}: Saturday`);
      assert.equal(at(1), null, `${y}: no afterglow`);
    }
  });
  test("through the card with the others switched off; switched off it does not play", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, shows: { cultures: ["netherlands"] }, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-05-16"), [ID, "day"]);
    assert.deepEqual(at("2027-05-14"), [ID, "lead"]);
    assert.equal(at("2027-05-17"), null);
    assert.equal(at("2027-05-16", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a regional Dutch show of Overijssel with its other names", () => {
    assert.deepEqual([...S.cultures], ["netherlands"]);
    assert.deepEqual([...S.region], ["Overijssel"]);
    assert.deepEqual([...S.aka], ["Pinksterbruid", "Pinksterkroon"]);
  });
});

describe("Pinksterbruidjes: the scene per part, day and phase", () => {
  test("Friday: the bare arches by day, bound with conifer in the evening", () => {
    assert.deepEqual(scenes("lead", 0), ["bare", "bare", "bare", "bare", "bind", "bind"]);
  });
  test("Saturday: the rehearsal in the morning, else everything ready", () => {
    assert.deepEqual(scenes("lead", 1), ["ready", "ready", "practice", "ready", "ready", "ready"]);
  });
  test("Whit Sunday: flowers at dawn, the street in the morning, the row and the square after noon, the crown from dusk", () => {
    assert.deepEqual(scenes("day", 0), ["ready", "flowers", "street", "row+square", "crown", "crown"]);
  });
  test("every scene that is planned has a name and a box, and no box is wider than a phone's card", () => {
    for (const part of ["lead", "day"]) for (const dayIndex of [0, 1]) for (const s of scenes(part, dayIndex)) for (const k of s.split("+")) assert.ok(SCENES.includes(k), k);
    for (const k of SCENES) { assert.ok(STAGE[k], k); assert.ok(stageSize(k).w <= 300, `${k}: ${stageSize(k).w} px`); }
  });
});

describe("Pinksterbruidjes: weather and temperature", () => {
  const p = (o) => plan(ctx("day", o));
  test("rain: ponchos, a roof, a shower waited out; a storm only waits", () => {
    const rain = p({ family: "rain", condition: "rainy" });
    assert.deepEqual([rain.wrap, rain.look, rain.roof, rain.shower, rain.wait], ["poncho", "-rain", true, true, false]);
    const storm = p({ family: "storm", condition: "lightning-rainy" }), wild = p({ family: "exceptional", condition: "exceptional" });
    assert.deepEqual([storm.wait, storm.roof, wild.wait, wild.roof], [true, true, true, true]);
  });
  test("cold and snow: warm capes; heat: the row in the shade; fog: a glow", () => {
    assert.equal(p({ band: "cold" }).wrap, "cape");
    assert.equal(p({ band: "freezing" }).wrap, "cape");
    const snow = p({ family: "snow", condition: "snowy" });
    assert.deepEqual([snow.wrap, snow.look], ["capeSnow", "-snow"]);
    assert.deepEqual([p({ band: "hot" }).shade, p({ band: "hot" }).look], [true, "-hot"]);
    assert.equal(p({ family: "fog", condition: "fog" }).glow, true);
    assert.deepEqual([p({}).wrap, p({}).look, p({}).shade, p({}).roof], ["none", "", false, false]);
  });
  test("wind: the arch held with both hands and the eggs swinging", () => {
    const w = p({ condition: "windy", family: "partly" });
    assert.deepEqual([w.grip, w.swing], [true, true]);
    assert.deepEqual([p({}).grip, p({}).swing], [false, false]);
  });
  test("indoors (the binding, the rehearsal, all ready, the flowers) the weather outside changes nothing; the windows are dark in the evening and the small hours", () => {
    for (const [c, night] of [[ctx("lead", { dayIndex: 0, phase: "dusk", rising: false }), true], [ctx("lead", { dayIndex: 1 }), false], [ctx("lead", { dayIndex: 1, phase: "afternoon", rising: false }), false], [ctx("day", { phase: "night" }), true], [ctx("day", { phase: "dawn" }), false]]) {
      const q = plan({ ...c, family: "storm", condition: "lightning-rainy", band: "freezing" });
      assert.deepEqual([q.indoor, q.wrap, q.look, q.wait, q.roof, q.night], [true, "none", "", false, false, night]);
    }
  });
  test("without cards each part's own people walk, dressed for outdoors; the brides only on Whit Sunday from the morning", () => {
    const cells = (part, dayIndex, o = {}) => CELLS.map(([phase, rising]) => walkersOf(ctx(part, { dayIndex, phase, rising, ...o })).join("+"));
    const row = "group-none+trio-none+trioB-none+trio-none";
    assert.deepEqual(cells("lead", 0), ["catWalk", "catWalk", "catWalk", "catWalk", "folkA+folkB", "folkA+folkB"]);
    assert.deepEqual(cells("lead", 1), ["catWalk", "catWalk", "leader+trioPlain-none", "catWalk", "catWalk", "catWalk"]);
    assert.deepEqual(cells("day", 0), ["catWalk", "folkA+folkB", row, row, "catWalk", "catWalk"]);
    assert.deepEqual(cells("lead", 0, { family: "rain", condition: "rainy" })[5], "folkA-rain+folkB-rain");
    assert.deepEqual(cells("day", 0, { family: "storm", condition: "lightning-rainy" })[2], "neighbour-rain");
    for (const part of ["lead", "day"]) for (const dayIndex of [0, 1]) for (const family of ["clear", "rain", "storm", "snow", "fog"]) for (const names of cells(part, dayIndex, { family })) for (const n of names.split("+")) {
      assert.ok(ART[n], n);
      assert.equal(new Set(ART[n].frames.slice(0, 4).map(String)).size > 1, true, `${n}: walking frames`);
    }
  });
});

describe("Pinksterbruidjes: what stands in the box", () => {
  // the painted sprites' sizes without painting them: 2 px a pixel, an outline round
  const PX = Object.fromEntries(Object.entries(ART).map(([k, v]) => { const b = v.ring === false ? 0 : 2; return [k, { url: k, n: v.frames.length, w: 2 * (v.frames[0][0].length + b), h: 2 * (v.frames[0].length + b) }]; }));
  const pieces = (html) => [...html.matchAll(/<div data-pb="([\w-]+)"[^>]*?style="position:absolute;left:(-?\d+)px;top:(-?\d+)px;width:(\d+)px;height:(\d+)px/g)].map((m) => ({ name: m[1], x: +m[2], y: +m[3], w: +m[4], h: +m[5] }));
  test("every scene can be drawn in every weather, open or shut, whoever is there, and nothing is larger than its box", () => {
    let n = 0;
    for (const scene of SCENES) for (const family of ["clear", "rain", "storm", "snow", "fog", "exceptional"]) for (const band of ["freezing", "mild", "hot"]) for (const condition of ["sunny", "windy"]) {
      const P = plan(ctx("day", { family, band, condition })), { w, h } = stageSize(scene);
      for (const open of [false, true]) for (const stage of [0, 3]) for (const kind of scene === "square" ? ["none", "great", "joined"] : ["none"]) {
        const list = pieces(stageHtml(PX, { ...P, scene, open, stage, show: kind }));
        assert.ok(list.length > 0, scene);
        for (const b of list) assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h, `${scene} ${family} ${band}: ${JSON.stringify(b)} in ${w} x ${h}`);
        n++;
      }
    }
    assert.ok(n > 500);
  });
  test("in rain the roof covers the ring and the arch group, the canvas the whole square; the neighbour alone has an umbrella", () => {
    const P = plan(ctx("day", { family: "rain", condition: "rainy" }));
    const street = pieces(stageHtml(PX, { ...P, scene: "street", open: true })), of = (n) => street.find((b) => b.name === n);
    for (const n of ["ring", "group"]) assert.ok(of(n).x >= of("roof").x && of(n).x + of(n).w <= of("roof").x + of("roof").w && of(n).y > of("roof").y, n);
    const square = stageHtml(PX, { ...P, scene: "square", show: "great" });
    assert.equal(pieces(square).filter((b) => b.name === "canvas").length, 2);
    assert.ok(!square.includes("umbrella"));
    const taller = (who) => ART[`${who}-rain`].frames[0].length - ART[who].frames[0].length;
    assert.deepEqual(["neighbour", "folkA", "folkB", "accordion", "horn"].map((w) => taller(w) > 0), [true, false, false, false, false]);
  });
  test("a small band of two stands inside the posts, clear of the great ring and the joined one", () => {
    for (const show of ["great", "joined"]) {
      const list = pieces(stageHtml(PX, { ...plan(ctx("day")), scene: "square", show })), ring = list.find((b) => b.name === "ring"), players = list.filter((b) => b.name === "player");
      assert.equal(players.length, 2);
      assert.ok(players[0].x >= 8 && players[0].x + players[0].w <= ring.x + 4, `${show}: left ${JSON.stringify([players[0], ring])}`);
      assert.ok(players[1].x >= ring.x + ring.w - 4 && players[1].x + players[1].w <= stageSize("square").w - 8, `${show}: right`);
      // their notes start at them
      BAND.forEach(([x], i) => assert.ok(x * 2 > players[i].x && x * 2 < players[i].x + players[i].w, `${show}: note ${i}`));
    }
  });
});

describe("Pinksterbruidjes: sprites", () => {
  const all = (f) => f.join("");
  test("each ring joins its girls hand to hand in one piece, in white with flowers in their hair", () => {
    for (const kind of ["small", "great", "joined"]) {
      const frames = ART[`ring-${kind}-none`].frames, { w, h } = ringSize(kind);
      assert.equal(frames.length, RINGS[kind].period * RING_STEPS, kind);
      for (const f of frames) {
        assert.deepEqual([f[0].length, f.length], [w, h], kind);
        // one connected picture: every girl holds on to her neighbours
        const seen = new Set(), at = (x, y) => f[y] && f[y][x] && f[y][x] !== ".";
        let parts = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (!at(x, y) || seen.has(y * w + x)) continue;
          parts++;
          const q = [[x, y]]; seen.add(y * w + x);
          while (q.length) {
            const [a, b] = q.pop();
            for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++)
              if (at(a + dx, b + dy) && !seen.has((b + dy) * w + a + dx)) { seen.add((b + dy) * w + a + dx); q.push([a + dx, b + dy]); }
          }
        }
        assert.equal(parts, 1, `${kind}: one ring`);
        assert.ok(all(f).split("n").length > 60, `${kind}: white dresses`);
      }
      assert.notDeepEqual(frames[0], frames[1], `${kind}: it turns`);
    }
  });
  test("flowers sit inside the round outline of the hair: none stands up from it, from any side", () => {
    for (const view of ["front", "side", "back"]) for (const dir of [1, -1]) for (let hair = 0; hair < 4; hair++) for (const long of [false, true]) {
      const draw = (bare) => { const g = Array.from({ length: 17 }, () => Array(13).fill(".")); girl(g, 6, 1, { view, dir, hair, long, bare }); return g; };
      const g = draw(false), bald = draw(true), shape = (q) => q.slice(0, 7).map((r) => r.map((c) => c !== ".").join());
      assert.deepEqual(shape(g), shape(bald), `${view}: the same outline as without flowers`);
      assert.match(g[1].join(""), /^\.*([ahbl])\1\1\.*$/, `${view}: an even top, hair only`);
      const blooms = g.slice(0, 7).flat().filter((c, i) => c !== bald.slice(0, 7).flat()[i]);
      assert.ok(blooms.length >= 4, `${view}: flowers`);
    }
  });
  test("the arch is carried: its legs run beside the carriers down past a raised hand of each, in wind two hands of each", () => {
    for (const w of WRAPS) for (const [k, rows] of [["group", ["up"]], ["grip", ["up", "low"]]]) ART[`${k}-${w}`].frames.forEach((f, i) => {
      const top = f.length - 15, on = (x, y) => f[y][x] === "s";
      for (const s of [-1, 1]) {
        const x = GROUP_CX + s * ARCH_LEG;
        for (const r of rows) {
          if (k === "grip" && r === "low" && i === GF.take && s > 0) continue; // she takes a sweet
          const y = top + HANDS[r];
          assert.ok(on(x, y) && on(x + s, y), `${k}-${w} ${i}: a hand on the leg`);
          assert.ok("GLrymnv".includes(f[y - 2][x]), `${k}-${w} ${i}: the leg above the hand`);
          assert.ok(on(x + 2 * s, y) || on(x + 2 * s, y + 1) || on(x + 2 * s, y - 1), `${k}-${w} ${i}: an arm to it`);
        }
        assert.ok("GLrymnv".includes(f[top + 9][x]), `${k}-${w} ${i}: the leg goes on below the hands`);
        if (k === "group") assert.ok(!on(x, top + HANDS.low), "one hand in calm weather");
      }
    });
  });
  test("the Rosa's dress is long, white and lace-trimmed, the girls who carry her arch have short ones; at the rehearsal nobody is in white", () => {
    for (const k of ["group-none", "grip-none"]) ART[k].frames.forEach((f, i) => {
      const up = f.length - 15, feet = [-1, 0].map((d) => f[f.length - 1 + d]);
      // the Rosa: from the waist to the ground no leg, the hem lace and white by turns (a hop lifts it a row)
      const hem = [f.length - 1, f.length - 2].find((y) => f[y][GROUP_CX] !== ".");
      assert.match(f[hem].slice(GROUP_CX - 3, GROUP_CX + 4), /^(gn){3}g$|^(ng){3}n$/, `${k} ${i}: a lace hem`);
      for (let y = up + 10; y < hem; y++) assert.match(f[y].slice(GROUP_CX - 1, GROUP_CX + 2), /^[ng]{3}$/, `${k} ${i}: white to the ground`);
      for (const x of [GROUP_CX - CARRIER, GROUP_CX + CARRIER]) {
        assert.match(feet[0].slice(x - 2, x + 3), /s.*s/, `${k} ${i}: a carrier's bare legs`);
        assert.match(feet[1].slice(x - 2, x + 3), /k.*k/, `${k} ${i}: her shoes`);
        assert.ok(!/[ng]/.test(feet.map((r) => r.slice(x - 2, x + 3)).join("")), `${k} ${i}: a short dress`);
      }
    });
    for (const f of ART["ring-practice-none"].frames) assert.ok(!all(f).includes("n"), "everyday clothes");
  });
  test("a cape is open in front: the white dress shows", () => {
    const g = Array.from({ length: 17 }, () => Array(13).fill("."));
    girl(g, 6, 1, { view: "front", wrap: "cape" });
    for (const y of [8, 9]) assert.equal(g[y].slice(3, 10).join(""), "ccnnncc");
  });
  test("the Rosa walks and has her own dance; ponchos and capes change the dresses", () => {
    const f = ART["group-none"].frames;
    assert.equal(new Set(f.slice(0, 4).map(String)).size >= 3, true, "walking");
    assert.equal(new Set(f.slice(GF.turn, GF.turn + 4).map(String)).size, 4, "she turns round");
    for (const k of ["ring-small", "group", "trio"]) for (const w of ["poncho", "cape"]) assert.notDeepEqual(ART[`${k}-${w}`].frames[0], ART[`${k}-none`].frames[0], k);
    for (const l of LOOK) if (l) assert.notDeepEqual(ART[`neighbour${l}`].frames[4], ART.neighbour.frames[4], l);
    assert.notDeepEqual(ART["ring-joined-hot"].frames[0], ART["ring-joined-none"].frames[0], "sunglasses in the ring");
  });
  test("the crown: a hoop of green with flowers and rounded blown eggs, the eggs swinging", () => {
    const green = crownRows(2), dressed = crownRows(3);
    for (const ch of ["r", "y", "m", "n", "E"]) assert.ok(all(dressed).includes(ch), ch);
    assert.ok(!/[nE]/.test(all(green)), "no eggs before Sunday's dawn");
    const wide = EGG.map((r) => r.replace(/\./g, "").length);
    assert.ok(wide[0] >= 2 && wide[4] >= 2 && Math.max(...wide) === 4 && all(EGG).includes("F"), "round ends, a shaded side");
    for (const [x, y] of EGGS_AT) EGG.forEach((r, i) => assert.equal(dressed[y + 3 + i].slice(x, x + 4).replace(/[^EF]/g, "."), r, "a whole egg"));
    assert.notDeepEqual(crownRows(3, -1), crownRows(3, 1));
  });
  test("a treat goes from the neighbour's hand to the nearest girl's: a few px, past nobody", () => {
    const f = ART["group-none"].frames[GF.take], y = f.length - 15 + 6;
    assert.equal(f[y].lastIndexOf("s") + 1 + STREET.group, STREET.takes, "her hand");
    assert.ok(STREET.gives > STREET.takes && STREET.gives - STREET.takes <= 8);
  });
});
