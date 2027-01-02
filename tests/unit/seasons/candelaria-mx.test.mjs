// Día de la Candelaria: 2 February; which scene plays in which time of day,
// the weather's choices, who walks, and the figure's drawing.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "candelaria-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 15, phase: "night", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Candelaria on the calendar", () => {
  test("2 February 2027 to 2031, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 2, 1), null);
      assert.deepEqual(beat(y, 2, 2), [ID, "day", 0]);
      assert.equal(beat(y, 2, 3), null);
    }
  });
  test("nationwide, Mexico, no lead and no afterglow", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days, S.region, S.cultures, S.since], [0, 0, ["nationwide"], ["mexico"], "0.3.7"]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    const lists = CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })));
    assert.deepEqual(lists, [["shelf"], ["husks"], ["gown", "walk"], ["walk-back", "tamales"], ["tamales", "table"], ["shelf"]]);
    for (const s of lists.flat()) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("first and later sequences, and in turn at dusk", () => {
    const run = (phase, rising) => [0, 1, 2, 3].map((n) => I.pickScene(ctx({ phase, rising }), n));
    assert.deepEqual(run("morning", true), ["gown", "walk", "walk", "walk"]);
    assert.deepEqual(run("afternoon", false), ["walk-back", "tamales", "tamales", "tamales"]);
    assert.deepEqual(run("dusk", false), ["tamales", "table", "tamales", "table"]);
  });
  test("the weather and the heat", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain" }).street, "rain");
    assert.equal(p({ family: "storm" }).street, "storm");
    assert.equal(p({ family: "snow", temperature: -3 }).street, "snow");
    assert.equal(p({ temperature: 3 }).cold, true);
    assert.equal(p({ temperature: 29 }).hot, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ phase: "night", rising: true }).small, true);
  });
  test("who walks, by width; the candles", () => {
    const names = (W, low) => I.walkers(W, low).map((w) => w[0]);
    assert.deepEqual(names(358), ["woman", "girl", "grandma", "brother", "man"]);
    assert.deepEqual(names(230), ["girl", "grandma"]);
    assert.deepEqual(names(390, true), ["girl", "grandma", "brother"]);
    const dry = I.planOf(ctx());
    const rain = I.planOf(ctx({ family: "rain" })), storm = I.planOf(ctx({ family: "storm" }));
    assert.deepEqual([I.streetPose(dry, "girl", false), I.streetPose(dry, "brother", false)], ["candles", "skirt"]);
    // on the way back one each; where the small one is not there, the girl has both
    assert.deepEqual([I.streetPose(dry, "girl", true), I.streetPose(dry, "brother", true), I.streetPose(dry, "girl", true, true)], ["candle", "candle", "candles"]);
    assert.deepEqual(I.streetPose(rain, "girl", true), "tucked");
    // the boy has no candle on the way there: he holds her skirt, in rain and storm too
    assert.deepEqual([rain, storm].map((p) => [I.streetPose(p, "brother", false), I.streetPose(p, "brother", true)]), [["skirt", "tucked"], ["skirt", "tucked"]]);
    assert.deepEqual([I.streetPose(rain, "woman"), I.streetPose(storm, "woman"), I.streetPose(rain, "grandma"), I.streetPose(rain, "girl")], ["brolly", "carry", "carry", "tucked"]);
    assert.equal(I.streetWear(storm, "woman"), "storm+v");
    assert.equal(I.streetWear(rain, "grandma"), "rain+v");
  });
});

describe("the figure and the cast", () => {
  test("the figure: a plain white gown with two soft folds, a white cap, a pale oval with nothing on it or beside it", () => {
    const rows = I.NINO, face = rows.filter((r) => r.includes("9"));
    for (const r of rows) assert.match(r, /^[.n9L]+$/);
    assert.ok(rows.length >= 10 && face.length >= 2, "a face and a long gown");
    for (const r of face) assert.match(r, /^\.*9+\.*$/, "nothing but the face in its rows");
    assert.match(rows[0] + rows[1], /^[.n]+$/, "the cap");
    const gown = rows.slice(5), folds = new Set(gown.flatMap((r) => [...r].flatMap((c, i) => (c === "L" ? [i] : []))));
    assert.ok(folds.size >= 1 && folds.size <= 2, "one or two folds, each in its own column");
    for (const c of folds) assert.ok(gown.map((r) => (r[c] === "L" ? "L" : "-")).join("").match(/^-*L+$/), "a line down to the hem, no dots");
    assert.equal(rows[rows.length - 1].replace(/\./g, "").length, 6, "the hem is the widest");
    // its colours: white, a pale grey with no blue in it, and one skin colour
    const pal = I.defOf("grandma", "plain").pal, rgb = (c) => [1, 3, 5].map((i) => parseInt(pal[c].slice(i, i + 2), 16));
    for (const c of "nL") { const [r, , b] = rgb(c); assert.ok(r >= 200 && b <= r, `${c}: ${pal[c]}`); }
    for (const r of I.LAID_CLOTH) assert.match(r, /^[.n9L]+$/);
  });
  test("the gown comes down in small steps, the cap last, by her hand; the hem never on the floor", () => {
    // (cloth and gown are one white: the grey line of the hem shows how far the gown is)
    const last = I.LAP_EDGE.length - 1, hem = (i) => I.lapArt(i).filter((r) => r[I.LAP_EDGE[i] - 1] === "L").length;
    for (let i = 1; i <= last; i++) {
      assert.ok(I.LAP_EDGE[i] >= I.LAP_EDGE[i - 1] + 3, I.LAP_EDGE.join());
      if (i < last) assert.ok(hem(i) >= 3, `stage ${i}: the hem`);
    }
    for (let i = 0; i <= last; i++) for (const cap of [false, true]) for (const r of I.lapArt(i, cap)) assert.match(r, /^[.n9L]+$/, "one white and its grey fold, at every stage");
    const gownAt = (i) => I.lapArt(i).slice(5).join("").replace(/[^nL]/g, "").length;
    assert.ok(gownAt(last) > gownAt(last - 1) && gownAt(last - 1) > gownAt(1), "it falls further and further past the lap");
    const { lap2, lapCap, lapCap2, lap3 } = I.POSES;
    assert.deepEqual([lap2.cap, lapCap.cap, lapCap2.cap, lapCap2.touch, lap3.cap], ["hand", "near", "on", 1, "on"]);
    // her hand with the cap never comes before her mouth
    const mouth = (n, wear = "plain") => I.defOf("grandma", wear).frames[I.NAMES.indexOf(n)].join("").split("m").length - 1;
    for (const wear of ["plain", "hot"]) for (const n of Object.keys(I.POSES).filter((k) => /^lap/.test(k))) assert.ok(mouth(n, wear) >= 2, `${n}: her mouth is free`);
    for (const [n, white] of [["lap3", 2], ["carry", 2]]) {
      const f = I.defOf("grandma", n === "carry" ? "plain+v" : "plain").frames[I.NAMES.indexOf(n)];
      for (const r of f.slice(-white)) assert.ok(!/[nL]/.test(r), `${n}: white on the floor`);
    }
  });
  test("his hand lies on her skirt, in every weather", () => {
    const off = -I.walkers(374, false, false).find(([who]) => who === "brother")[1] / 2;
    for (const street of ["plain", "hot", "cold", "snow", "rain", "storm"]) for (const wind of ["", "+w"]) for (const a of ["skirt", "skirt.w", "skirt.w2"]) for (const b of ["carry", "carry.w", "carry.w2"]) {
      const boy = I.defOf("brother", street + wind).frames[I.NAMES.indexOf(a)], her = I.defOf("grandma", `${street}+v${wind}`).frames[I.NAMES.indexOf(b)], up = her.length - boy.length;
      const on = boy.flatMap((r, y) => [...r].filter((c, x) => c === "s" && y > boy.length - 10 && x >= I.HX + 11 && /[^.]/.test((her[y + up] || "")[x - off] || ".")));
      assert.ok(on.length >= 2, `${street}${wind} ${a} ${b}: ${on.length} pixels of his hand on her clothes`);
    }
  });
  test("steam comes out of the pot, in thin wisps, and never stays on his head", () => {
    for (const big of [false, true]) {
      const list = I.burst(big), Q = I.placesOf(374), head = Q.serve - 10 - Q.pot; // (the front of his face, from the pot's middle)
      const his = list.filter((b) => b.x + b.dx + b.w / 2 > head);
      assert.ok(list.length >= 12 && list.every((b) => Math.abs(b.x) <= 10 && b.w <= 18 && b.h > b.w), "thin, out of the pot's mouth");
      assert.ok(his.length && his.length <= list.length / 3, "a few cross his face");
      for (const b of his) assert.ok(b.dx >= 30 && b.rise <= 6 && b.ms <= 1100, "past his face and gone, not up onto his hair");
    }
  });
  test("one dog: the same brown asleep and awake", () => {
    const main = (o) => { const n = {}; for (const c of I.dog(o).join("").replace(/\./g, "")) n[c] = (n[c] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]; };
    assert.deepEqual([main({ asleep: 1 }), main({ asleep: 2 }), main({ step: 1 }), main({ sniff: 1 })], ["b", "b", "b", "b"]);
    // it sniffs with its head lifted, on a neck as long as before; asleep it is lower than the table's underside
    const eye = (f) => { const y = f.findIndex((r) => r.includes("k") && r.indexOf("k") < 17); return [f[y].indexOf("k"), y]; }, [a, b] = [eye(I.dog({})), eye(I.dog({ sniff: 1 }))];
    assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) <= 2, `${a} ${b}`);
    for (const k of [1, 2]) assert.ok(I.dog({ asleep: k }).filter((r) => /[^.]/.test(r)).length * 2 <= I.TOP - 4);
  });
  test("the candles stand beside the face, never on it", () => {
    for (const [who, n] of [["girl", "candles"], ["girl", "candle"], ["girl", "watch"], ["brother", "candle"]]) {
      const f = I.defOf(who, "plain").frames[I.NAMES.indexOf(n)];
      const wax = f.flatMap((r, y) => [...r].flatMap((c, x) => (c === "n" && y < I.PTOP + 13 && x > I.HX + 7 ? [x] : [])));
      assert.ok(wax.length >= 5 && Math.min(...wax) >= I.HX + 9, `${who} ${n}: ${[...new Set(wax)]}`);
    }
  });
  test("an unlit candle has a dark wick on white wax, and a round foot wider than the wax", () => {
    for (const [who, n] of [["girl", "candles"], ["girl", "candle"], ["girl", "watch"], ["brother", "candle"]]) {
      const f = I.defOf(who, "plain").frames[I.NAMES.indexOf(n)];
      const wicks = f.flatMap((r, y) => [...r].flatMap((c, x) => (c === "k" && f[y - 1] && f[y - 1][x + 1] === "k" && f[y + 1] && f[y + 1][x] === "n" && f[y + 1][x + 1] === "L" ? [[x, y]] : [])));
      assert.equal(wicks.length, n === "candle" ? 1 : 2, `${who} ${n}`);
      for (const [x, y] of wicks) { const foot = f.slice(y + 8, y + 14).find((r) => r.slice(x - 1, x + 3) === "nnnL"); assert.ok(foot, `${who} ${n}: the foot`); }
    }
  });
  test("in snow a plain cream blanket round the figure, no green", () => {
    for (const wear of ["snow+v", "snow+v+w"]) { const f = I.defOf("grandma", wear).frames[I.NAMES.indexOf("carry")].join(""); assert.ok(!/[UV]/.test(f) && f.split("7").length > 10); }
  });
  test("a storm ties a cloth over the pot in his hands and over the lid", () => {
    const red = (wear, n) => I.defOf("uncle", wear).frames[I.NAMES.indexOf(n)].join("").split("r").length - 1;
    for (const n of ["steamer", "steamer.w", "potDown"]) { assert.ok(red("apron+c", n) > 20, n); assert.equal(red("apron", n), 0, n); }
    assert.ok(I.THING_ART.lid[1].join("").includes("r") && I.THING_ART.lidOff[1].join("").includes("r"));
  });
  test("the seed basket stays in his arms, looking up too", () => {
    for (const n of ["basket", "lookUp"]) assert.equal(I.POSES[n].hold, "basket");
  });
  test("the uncle has two feet on the floor standing, halfway down and on his chair; the bowl stays on his knees", () => {
    for (const n of ["stand", "half", "sit", "sitSip", "sitSip2", "two", "down", "free"]) {
      const f = I.defOf("uncle", "apron").frames[I.NAMES.indexOf(n)];
      assert.ok(f[f.length - 1].includes("kkk"), `${n}: a shoe on the lowest row`);
    }
    assert.equal(I.RAISE.uncle, 0);
    for (const n of ["stepRest", "spread", "spread2", "fold", "stepFree", "count1", "count2", "count3", "look", "sigh"]) assert.equal(I.POSES[n].bowl, 1, n);
    // the stack: one husk less each time, by 6 px; pale green-yellow leaves with a point at each side in turn
    const { stack, leaf } = I.THING_ART, tall = (f) => f.filter((r) => /[iz]/.test(r)).length;
    assert.ok(stack.length === 5 && stack.every((f, i, a) => !i || tall(f) === tall(a[i - 1]) - 3), "one husk less each time");
    assert.ok(tall(stack[0]) * 2 < 40 && tall(stack[4]) > 0, "lower than the man beside it, and never gone");
    for (const f of leaf) { assert.match(f.join(""), /^[.iz]+$/); const w = f.map((r) => r.replace(/\./g, "").length); assert.ok(w[1] > w[0] && w[1] > w[2], "pointed"); }
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(I.defOf("uncle", "apron").pal.i.slice(i, i + 2), 16));
    assert.ok(g > r && r > b && r > 200, "pale green-yellow");
  });
  test("every person has every pose in every wear", () => {
    for (const who of Object.keys(I.PEOPLE)) for (const wear of I.wearsOf(who)) assert.equal(typeof I.people[`${who}-${wear}`], "function", `${who}-${wear}`);
    const sp = I.person({ look: I.PEOPLE.grandma, wear: "plain", fig: 1 });
    assert.equal(sp[0].length, I.PW);
  });
  test("the places: the pot, the speck and the plates stay on the table", () => {
    for (const W of [180, 200, 230, 340, 358, 374, 430]) {
      const Q = I.placesOf(W);
      for (const x of [Q.pot, Q.speck, Q.plates, Q.cup, ...Object.values(Q.seats)]) assert.ok(x > Q.l && x < Q.r, `${W}: ${x}`);
      assert.equal(Object.keys(Q.seats).length, W >= 340 ? 6 : 3);
      assert.ok(Q.door + 15 <= W, `${W}: the door`);
      if (Q.stool) assert.ok(Q.stool + 14 <= W, `${W}: the stool`);
      assert.ok(Q.offer > Q.l && Q.over > Q.l && Q.pot - Q.offer >= 12, `${W}: the plate held out before the pot`);
      // his two fingers: over the pot, beside the tongs that stand in it
      const tip = 2 * (I.ARM.two[1][0] + I.HX - I.PW / 2);
      assert.ok(Q.two - tip - 8 >= Q.tongs[0] + 6 && Q.two - tip - 8 <= Q.pot + 12, `${W}: two fingers`);
    }
  });
  test("nothing stands on the nativity scene's place, at any width", () => {
    const end = 2 * (I.NAT_W + 2) + 4;
    for (let W = 180; W <= 560; W += 2) {
      const Q = I.placesOf(W), full = W >= 340;
      if (full) assert.ok(Q.l >= end && Q.pour - 7 >= end && Q.jug - 10 >= end, `${W}: the table and what is on it`);
      const t = Q.nightTable;
      if (t) assert.ok(t.l >= end && t.r <= W && t.r - t.l >= 40, `${W}: the table in the small hours`);
      assert.ok(full || !t || W >= 192, `${W}: no room for a table`);
      // the white speck has its table while she dresses the figure, at every width, clear of the girl
      const at = Q.gownTable;
      assert.ok(at.l >= Q.lap + 116 && at.r <= W && at.r - at.l >= 28 && Q.gownSpeck < at.r - 6 && Q.gownSpeck > at.l + 6, `${W}: the table while she dresses it`);
      if (full) assert.ok(at.l >= Q.lap + 120 && Q.gownSpeck === Q.speck);
    }
  });
  test("tamales are parcels tied at one end", () => {
    const { tamal, plate, tongs } = I.THING_ART;
    for (const f of [tamal[0], plate[1], tongs[1]]) assert.ok(f.filter((r) => /Y.*b.*Y/.test(r)).length >= 2, f.join("/"));
    assert.ok(plate[2].join("").includes("pppp") && !plate[2].join("").includes("Y"), "unwrapped: a pale block, the husk laid aside");
    for (const [f, rows] of [[tamal[0], 3], [plate[1], 2]]) { const own = f.filter((r) => r.includes("Y")); assert.ok(own.length <= rows && own.every((r) => r.replace(/[.n]/g, "").length <= 7), "no longer than a hand"); }
  });
});

// The scenes of the room and the doorstep, played by their own code on a bare
// stage without a browser: every arm that reaches for a thing is measured.
async function rehearse(W, scenes, weather = {}) {
  const was = document.createElement, style = globalThis.getComputedStyle, pic = () => new Proxy({}, { get: (o, k) => (k === "createImageData" || k === "getImageData" ? (w, h) => ({ data: new Uint8ClampedArray(4 * w * h) }) : () => ({})), set: () => true });
  const El = () => Object.assign(was.call(document, "div"), { isConnected: true, before() {}, querySelector: () => null, remove() { this.isConnected = false; } });
  document.createElement = (tag) => (tag === "canvas" ? Object.assign(El(), { getContext: pic, toDataURL: () => "data:," }) : tag === "template" ? { content: { firstChild: El() } } : El());
  globalThis.getComputedStyle = () => ({ transform: "none" });
  const arms = [], ctxOf = (small) => ctx({ phase: "afternoon", rising: small, ...weather }), D = { people: [], things: [], table: false };
  const st = { W, card: {}, x0: 0, y: 200, D, paint() {}, q: () => null }, done = { finished: Promise.resolve() };
  try {
    for (const [name, small] of scenes) {
      const P = { ...I.planOf(ctxOf(small)), small: !!small }, loose = [];
      const C = {
        actors: [], wait: () => new Promise((ok) => setImmediate(() => ok(true))),
        actor: (sp) => { const a = { el: Object.assign(El(), { sq: El() }), w: 64, h: 66, d: 1, sp }; C.actors.push(a); return a; },
        place: (a, x, y, d = a.d) => Object.assign(a, { x, y, d }),
        pose: (a, f, d = a.d) => { a.d = d; },
        walk: async (a, g, x) => { a.d = Math.sign(x - a.x) || a.d; a.x = x; await C.wait(); return true; },
        move: async (el, kf) => {
          const to = kf[kf.length - 1].transform, a = C.actors.find((p) => p.grip && p.grip.arm === el), m = /rotate\((-?[\d.]+)deg\) scaleX\((-?[\d.]+)\)/.exec(to);
          if (a) arms.push({ W, name, who: a.who, pose: a.pose, len: Math.abs(m[2]) * 40, across: Math.cos((m[1] * Math.PI) / 180) * m[2] * 40, hand: +/translate\((-?[\d.]+)/.exec(to)[1] - a.x });
          el.style.transform = to;
          await C.wait();
          return true;
        },
      };
      const X = { run: { fx: () => done, stage: El(), cdRoom: st }, ctx: ctxOf(small), P, T: I.THINGS(), st, Q: I.placesOf(W), scene: name, loose, old: {}, here: {}, over: false, C };
      await I.takeOver(X);
      await I.SCENES[name](X);
      assert.equal(X.rested, true, `${W} ${name}: played to its end`);
    }
  } finally { document.createElement = was; globalThis.getComputedStyle = style; }
  return arms;
}

describe("arms of a real length", () => {
  const MEAL = [["tamales"], ["tamales"], ["table"], ["tamales"]];
  for (const W of [180, 200, 230, 320, 340, 374, 430]) test(`${W} px: no arm longer than its body without the head, whatever it reaches for`, async () => {
    for (const weather of [{}, { temperature: -2 }, { temperature: 29, family: "storm" }]) {
      const arms = [...(await rehearse(W, MEAL, weather)), ...(await rehearse(W, [["table"], ["tamales"]], weather)), ...(await rehearse(W, [["husks"], ["husks"]], weather))];
      assert.ok(arms.length > 150, `${arms.length} reaches measured`);
      for (const a of arms) assert.ok(a.len <= I.armMax(I.PEOPLE[a.who].kind) + 0.1, JSON.stringify(a));
      // and it runs from the hand back to the body, on either side
      for (const a of arms) assert.ok(Math.abs(a.hand + a.across) <= 5, JSON.stringify(a));
    }
  });
  test("the arms drawn with a person keep to the same length", () => {
    assert.deepEqual(["adult", "child", "small"].map(I.armMax), [30, 22, 18]);
    for (const [who, look] of Object.entries(I.PEOPLE)) for (const n of Object.keys(I.POSES)) {
      const o = I.poseOf(who, n);
      if (who === "uncle" && !/^(basket|lookUp)$/.test(n) || who !== "uncle") for (const [from, key] of [[[5, 9], o.f], [[2, 9], o.near]]) {
        if (!I.ARM[key]) continue;
        const path = [from, ...I.shorten(I.ARM[key], I.REACH[look.kind])];
        const len = 2 * path.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
        if (ownPoses(who).has(n)) assert.ok(len <= I.armMax(look.kind), `${who} ${n}: ${len}`);
      }
    }
  });
});
// the poses a person really takes
function ownPoses(who) {
  const small = ["skirt", "candle", "tucked", "plate", "hem", "stand", "free"], seat = Object.keys(I.POSES).filter((n) => /^sit/.test(n));
  return new Set({
    brother: [...small, ...seat], girl: ["candles", "candle", "tucked", "plate", "watch", ...seat], grandma: seat, mother: seat, father: seat, woman: ["carry", "brolly"], man: ["basket", "lookUp"],
    uncle: Object.keys(I.POSES).filter((n) => !/^(lap|hem|skirt|candle|basket|lookUp)/.test(n)),
  }[who]);
}
