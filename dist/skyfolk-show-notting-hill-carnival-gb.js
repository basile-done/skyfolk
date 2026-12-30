// Skyfolk 0.3.5, show file "notting-hill-carnival-gb": built from src/seasons/notting-hill-carnival-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "notting-hill-carnival-gb";
export const helpers = ["props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, cast, castPass, cell, defineSeason, evening, fadeIn, firstBox, fr, frameHtml, glowHtml, grid, hl, imgHtml, lazyArt, line, nod, out, pen, propLeg, propLive, propSet, px, rise, shadesAt, shadesOn, sharedArt, shown, snowTop, sweat, tint, trailing, wearFrame, windOf } = K;
{ // the show's own code
// notting-hill-carnival-gb: Notting Hill Carnival (the Sunday and Monday of London's August bank holiday weekend: a steel band rolls along a card on its wheeled rack, children in small feathered headpieces on the Sunday, a band in matching T-shirts on the Monday, and a quiet street early and late)
//
// Two main days, no lead-up or afterglow. dayIndex 0 is the Sunday, the
// children's and family day; 1 is the Monday, the main parade.
//   small hours  the rack parked, a player beside it; a grown-up walks up
//                and the player nods.
//   dawn         the same rack; a second player tries a few notes.
//   morning,     the procession over one card: the rack with its two players
//   afternoon    and a pusher, an iron (and on the Monday a cowbell beside it), then
//                children (Sunday) or T-shirt dancers (Monday); onlookers
//                stand on another card.
//   dusk         the last pass of the rack.
//   evening      the pans under a cloth; a grown-up walks by and waves.
// The procession stays on one card (a rack does not hop). Its place is read
// from the decoration's real box, so nobody stands on a figure or on it.

// ---- art
const NH_PAL = {
  ...PAL, x: "#c68a5e", z: "#8a5a3c", // the skins (with s)
  A: "#2a9d8f", R: "#b5532b", N: "#2b3a5c", E: "#8f96a0", K: "#3a3a42", M: "#3d5a80",
  F: "#2a6fc9", B: "#dfe6ec", I: "#9aa3ad", T: "#6b7480", C: "#7f8fa6",
  P: "#ff6fb5", Y: "#f2c443", Q: "#2bbfbf", D: "#ff6f59", L: "#a9784a",
};
const SKINS = ["s", "x", "z"]; // one small set shared by every role
const dressAs = (frames, map, skin) => tint(frames, { ...map, s: skin }, "s");
// The feather colours keep their letters through the tint (it drops every
// capital its map does not name).
const FEATHERS = { P: "P", Y: "Y", Q: "Q" };

// The grown-up, 12 × 18: H hair, J top, T trousers, s skin. Frames: 0–3
// walk, 4 stand, 5–6 a dance step with one arm raised (left, right), 7–8
// hands forward (playing), 9 a wave.
const UPPER = ["....HHHH....", "...HHHHHH...", "...HsssssH..", "...Hsksks...", "....sssss...", ".....sss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...TTTTTT...", "...TTTTTT..."];
const LEGS = {
  a: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kk......kk."],
  b: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..kkk..kkk.."],
};
const ARMS = {
  down: {},
  left: { 3: ".s.Hsksks...", 4: ".J..sssss...", 5: "..J..sss....", 6: "..JJJJJJJ...", 7: "...JJJJJJJ..", 8: "...JJJJJJJ..", 9: "...JJJJJJJ..", 10: "...JJJJJJs.." },
  right: { 3: "...Hsksks.s.", 4: "....sssss.J.", 5: ".....sss.J..", 6: "...JJJJJJJ..", 7: "..JJJJJJJ...", 8: "..JJJJJJJ...", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  playA: { 8: "..JJJJJJJJss", 9: "..sJJJJJJ...", 10: "...JJJJJJ..." },
  playB: { 8: "..JJJJJJJJ..", 9: "..sJJJJJJJss", 10: "...JJJJJJ..." },
  wave: { 1: "...HHHHHH.s.", 2: "...HsssssHJ.", 3: "...Hsksks.J.", 4: "....sssss.J.", 5: ".....sss..J.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJ...", 8: "..JJJJJJJ...", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
};
const POSES = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["down", "b"], ["left", "a"], ["right", "b"], ["playA", "a"], ["playB", "b"], ["wave", "b"]];
const ADULT = POSES.map(([a, l]) => [...fr(UPPER, ARMS[a]), ...LEGS[l]]);
const STAND = 4, DANCE = 5, PLAY = 7, WAVE = 9;
// Behind the rack's trailing end, hands out on it.
const PUSHER = ["a", "b"].map((l) => [...fr(UPPER, { 8: "..JJJJJJJJJs", 9: "..JJJJJJJJJs", 10: "...JJJJJJ..." }), ...LEGS[l]]);

// The child, 10 × 13. Frames: 0–1 walk, 2–3 a dance step with an arm raised.
const KID_HEAD = ["..HHHHHH..", "..HssssH..", "..sksks...", "...sssss.."];
const KID_BODY = ["..JJJJJJ..", ".sJJJJJJs.", "..JJJJJJ..", "..TTTTTT.."];
const KID_LEGS = { a: ["..ss..ss..", ".ss....ss.", ".kk....kk."], b: ["..ss..ss..", "..ss..ss..", ".kkk..kkk."] };
const KID_ARM = { 2: [{ 2: "s.sksks...", 3: ".J.sssss.." }, { 0: ".JJJJJJJ..", 1: "..JJJJJJs." }], 3: [{ 2: "..sksks..s", 3: "...sssss.J" }, { 0: "..JJJJJJJ.", 1: ".sJJJJJJ.." }] };
// Small plain feathers on a band: up, leaning in the wind, drooping wet.
const PLUMES = {
  up: [".PP.YY.QQ.", "..P.YY.Q.."],
  lean: ["..PP.YY.QQ", "..P.YY.Q.."],
  droop: ["..........", "PPPYYYYQQQ"],
  none: ["..........", ".........."],
};
const kid = (plume) => [["a"], ["b"], ["a", 2], ["b", 3]].map(([l, arm]) => {
  const [h, b] = arm ? KID_ARM[arm] : [{}, {}];
  return [...PLUMES[plume], ...fr(KID_HEAD, { 2: h[2] || KID_HEAD[2], 3: h[3] || KID_HEAD[3] }), ...fr(KID_BODY, b), ...KID_LEGS[l]];
});

// The rack, 32 × 24, facing right: a blue frame on two black wheels, two
// pans (pale chrome faces with dents, a short drum skirt) hung by straps,
// a gap under each. players: a player behind each pan, a stick in each hand
// (red tips), alternating with f. cover: the pans under a plain cloth.
const PAN = ["...BBBBBBB...", ".BBIBBBIBBBB.", "BBBBBBIBBBIBB", ".IIIIIIIIIII.", ".TTTTTTTTTTT.", "..IIIIIIIII.."];
const put = (g, rows, dx, dy) => rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, dx + x, dy + y, ch)));
function rackFrame(f, players, cover = false) {
  const g = grid(32, 24);
  const [P, H, V] = pen(g);
  if (players) [[2, "x", "k", "D"], [17, "z", "k", "Q"]].forEach(([x, skin, hair, top]) => {
    put(g, dressAs([UPPER], { H: hair, J: top, T: "K" }, skin)[0], x, 0);
    put(g, LEGS[f ? "a" : "b"].slice(0, 4).map((r) => r.replace(/T/g, "K")), x, 16);
  });
  for (const x of [1, 15, 30]) V(x, 10, 20, "F");
  H(1, 30, 10, "F");
  H(1, 30, 20, "F");
  if (cover) {
    for (const x0 of [2, 17]) { H(x0 + 2, x0 + 10, 11, "C"); for (let y = 12; y <= 17; y++) H(x0, x0 + 12, y, "C"); H(x0 + 4, x0 + 8, 14, "M"); }
    H(2, 29, 13, "C");
  } else for (const x0 of [2, 17]) { V(x0 + 1, 11, 12, "K"); V(x0 + 11, 11, 12, "K"); put(g, PAN, x0, 12); }
  for (const x0 of [2, 24]) put(g, [[".kkk.", "kkIkk", ".kkk."], [".kkk.", "k.I.k", ".kkk."]][f], x0, 21);
  if (players) [2, 17].forEach((x0) => [[x0 + 3, -1], [x0 + 9, 1]].forEach(([x, side], i) => {
    const low = (i === 0) === !f;
    P(x, 9, x0 < 10 ? "x" : "z");
    P(x - side, low ? 10 : 8, "l");
    P(x - side * 2, low ? 11 : 7, "l");
    P(x - side * 3, low ? 12 : 6, "r");
  }));
  return out(g);
}
const RACK = [0, 1].map((f) => rackFrame(f, true));
// The parked rack with a player sitting on a crate at its far end, 46 × 24.
// Frames: 0 sitting, 1 a nod, 2 and 3 the same with the pans under a cloth.
const SITTER = dressAs([[...UPPER.slice(0, 11), "...TTTTTTTTT", "...TTTTTTTTT"]], { H: "k", J: "A", T: "N" }, "x")[0];
function restFrame(f) {
  const g = grid(46, 24), nodding = f % 2;
  put(g, rackFrame(0, false, f > 1), 14, 0);
  for (let y = 18; y <= 23; y++) hl(g, 0, 8, y, y === 18 || y === 23 ? "a" : "L");
  put(g, nodding ? [...SITTER.slice(0, 6).map((r) => "." + r.slice(0, 11)), ...SITTER.slice(6)] : SITTER, 0, 5 + nodding);
  put(g, [".NN", ".NN", ".NN", ".NN", ".kkk"], 8, 19); // the shins, in the thighs' navy
  return out(g);
}
const REST = [0, 1, 2, 3].map(restFrame);
// Dark glasses for the players on the rack and the seated player: one
// line over the eyes of each face, [row, from, to] per frame.
const glassesOn = (frames, lines) => frames.map((f, i) => {
  const g = grid(f[0].length + 2, f.length + 2);
  for (const [y, x0, x1] of lines(i)) hl(g, x0 + 1, x1 + 1, y + 1, "k");
  return out(g);
});
const RACK_SHADES = glassesOn(RACK, () => [[3, 6, 10], [3, 21, 25]]);
const REST_SHADES = glassesOn(REST, (f) => (f % 2 ? [[9, 5, 9]] : [[8, 4, 8]]));

const IRON = [[".III.", "IT.TI", "I...I", "IT.TI", ".III."]];
const BELL = [[".kk..", ".YY..", "YYYY.", "YYYY.", "YYYYY"]];
const STICKS = [["r....", ".ll..", "...ll", "r....", ".ll..", "...ll"]];
const WAIST_PAN = [PAN];
const NOTE = ["...Y.", "...YY", "...Y.", ".YYY.", "YYYY.", ".YY.."];

const A = (frames, o = {}) => ({ frames, pal: NH_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const PEOPLE = {
  grownA: { H: "k", J: "M", T: "K" }, grownB: { H: "a", J: "R", T: "N" }, grownC: { H: "k", J: "E", T: "K" },
  drummer: { H: "k", J: "E", T: "N" }, tuner: { H: "a", J: "A", T: "K" }, pusher: { H: "k", J: "N", T: "K" },
  coral: { H: "k", J: "D", T: "K" }, turquoise: { H: "a", J: "Q", T: "K" }, yellow: { H: "k", J: "Y", T: "K" },
};
const TEES = ["coral", "turquoise", "yellow"];
const KIDS = [{ H: "k", J: "D", T: "Q" }, { H: "a", J: "Y", T: "F" }, { H: "k", J: "Q", T: "D" }];
const PLAIN_KID = { H: "a", J: "A", T: "N" };
const ART = {
  rack: A(RACK), rackSnow: strip(snowTop(RACK, { maxRow: 12 })), rest: A(REST), restSnow: strip(snowTop(REST, { maxRow: 12 })),
  rackShades: strip(RACK_SHADES), restShades: strip(REST_SHADES),
  adultSnow: strip(snowTop(ADULT, { rel: true })), adultShades: strip(shadesOn(ADULT, shadesAt([]))),
  pusherSnow: strip(snowTop(PUSHER, { rel: true })), pusherShades: strip(shadesOn(PUSHER, shadesAt([]))),
  kidSnow: strip(snowTop(kid("none"), { rel: true })), kidShades: strip(shadesOn(kid("none"), shadesAt([]))),
  iron: A(IRON), bell: A(BELL), sticks: A(STICKS), waist: A(WAIST_PAN), note: A([NOTE]),
};
SKINS.forEach((s, i) => {
  for (const [who, map] of Object.entries(PEOPLE)) ART[who + i] = A(dressAs(who === "pusher" ? PUSHER : ADULT, map, s));
  KIDS.forEach((map, k) => ["up", "lean", "droop"].forEach((p) => { ART[`kid${k}${p}${i}`] = A(dressAs(kid(p), { ...map, ...FEATHERS }, s)); }));
  ART[`child${i}`] = A(dressAs(kid("none"), PLAIN_KID, s));
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per day (Sunday, Monday) and cell (the small hours, dawn,
// morning, afternoon, dusk, the evening).
const SCENES = Object.freeze([
  Object.freeze(["rest-early", "tune", "kids-band", "kids-band", "kids-last", "rest-night"]),
  Object.freeze(["rest-early", "tune", "tee-band", "tee-band", "last-rack", "rest-night"]),
]);
const MOVING = Object.freeze(["kids-band", "kids-last", "tee-band", "last-rack"]);
const sceneOf = (ctx) => SCENES[ctx.dayIndex ? 1 : 0][cell(ctx)];
// The procession, front first: each unit moves as one (its members side by side).
function unitsOf(scene, phone, family) {
  const fewer = family === "storm" ? 1 : 0, front = ["rack", "pusher"];
  const some = (kind, n) => Array.from({ length: n }, () => [kind]);
  if (scene === "kids-band") return [front, ["iron"], ...some("kid", (phone ? 2 : 3) - fewer)];
  if (scene === "kids-last") return [front, ["grown", "child"]];
  if (scene === "tee-band") return [front, ["iron", "bell"], ...some("tee", (phone ? 2 : 3) - fewer)];
  if (scene === "last-rack") return [front, ["tee"]];
  return [];
}
// Who stands on the kerb of a moving scene.
function kerbOf(scene, phone) {
  if (!MOVING.includes(scene)) return [];
  if (scene.startsWith("kids")) return ["grown", "child"];
  return phone ? ["grown"] : ["grown", "grown"];
}
function plan(ctx, phone = false) {
  const scene = sceneOf(ctx), moving = MOVING.includes(scene);
  return { scene, moving, units: unitsOf(scene, phone, ctx.family), kerb: kerbOf(scene, phone), covered: scene === "rest-night", wind: windOf(ctx) };
}
// The longest stretch of [x0, x1] left free by a box (with a gap to it), or
// the whole when there is none. → [from, to] (to - from may be ≤ 0).
function freeStretch(x0, x1, box, gap = 8) {
  if (!box) return [x0, x1];
  const left = [x0, Math.min(x1, box.x - gap)], right = [Math.max(x0, box.x + box.w + gap), x1];
  return right[1] - right[0] >= left[1] - left[0] ? right : left;
}
const plumeOf = (wind) => (wind === 0 ? "droop" : wind >= 2 ? "lean" : "up");

// ---- cards
const ROOM = 56;
const onScreen = (k) => k.top < innerHeight * 0.92 && k.width >= 120;
const widest = (cards) => blankFirst(cards.filter(onScreen).sort((p, q) => q.width - p.width), { w: 100, up: 56 })[0] || null;
// The band's card and the card of what stands (the same one only when there
// is no other).
function cardsOf(run) {
  const band = widest(DECOR.forPass(run.owner));
  const other = widest(DECOR.forDecor(run.owner).filter((k) => !band || k.el !== band.el));
  return { band, stand: other || band, shared: !!band && !other };
}

// ---- what stands on the cards
const UMB_AT = { adult: [4, -10], kid: [0, -12] };
const standPick = (W) => (cards) => {
  const c = cards.find((k) => k.el === W.standEl) || widest(cards.filter((k) => k.el !== W.bandEl)) || widest(cards);
  return c ? [c] : [];
};
// The onlookers: d.data.who, d.data.f (0 standing, 1 a wave).
function kerbHtml(box) {
  const S = sprites(), look = LOOKS.of(box.ctx), { who, f } = box.data;
  let x = 4, html = "";
  who.forEach((kind, i) => {
    const small = kind === "child", sp = S[small ? `child${i % 3}` : `${["grownA", "grownB"][i % 2]}${(i + 1) % 3}`], frame = small ? (f ? 2 : 1) : f && i % 2 === 0 ? WAVE : STAND;
    const y = box.h - sp.h, at = small ? UMB_AT.kid : UMB_AT.adult;
    if (look.glow) html += glowHtml(40, x + sp.w / 2, y + sp.h / 2);
    html += frameHtml(sp, frame, x, y, { attrs: `data-kerb="${kind}"` });
    if (look.acc === "snow") html += frameHtml(small ? S.kidSnow : S.adultSnow, frame, x, y);
    if (look.acc === "shades") html += frameHtml(small ? S.kidShades : S.adultShades, frame, x, y);
    if (look.acc === "umbrella") html += imgHtml(sharedArt().umbrella, x + at[0], y + at[1], { attrs: "data-umbrella" });
    x += small ? 32 : 38;
  });
  box.el.innerHTML = html;
}
const kerbWidth = (who) => who.reduce((w, k) => w + (k === "child" ? 32 : 38), 8);
// The parked rack. The player sits at the end away from the free stretch of
// the card and looks over the pans towards it.
const restSide = (box) => (box.card.left + box.card.width - (box.x + box.w) >= box.x - box.card.left ? 1 : -1);
function restHtml(box) {
  const S = sprites(), look = LOOKS.of(box.ctx), f = (box.data.covered ? 2 : 0) + box.data.nod, flip = restSide(box) < 0, y = box.h - S.rest.h;
  const sitter = flip ? S.rest.w - 14 : 14;
  // the hand on the side away from the pans (art column 2, 7 px in with the
  // ring); the umbrella's shaft (19 px in) ends in it, beside the head
  const hand = flip ? S.rest.w - 7 : 7;
  let html = look.glow ? glowHtml(44, sitter, y + 22) : "";
  html += frameHtml(S.rest, f, 0, y, { flip, attrs: `data-rest="${box.data.covered ? "covered" : "open"}"` });
  if (look.acc === "snow") html += frameHtml(S.restSnow, f, 0, y, { flip });
  if (look.acc === "shades") html += frameHtml(S.restShades, f, 0, y, { flip });
  if (look.acc === "umbrella") html += imgHtml(sharedArt().umbrella, hand - 19, y - 2, { attrs: "data-umbrella" });
  box.el.innerHTML = html;
}
const lookKey = (ctx) => `${ctx.family}|${ctx.band}|${ctx.phase}`;
// Put up (or keep) the decoration of this scene and take the other away.
function standing(run, W, P, ctx, cards) {
  const S = sprites(), key = lookKey(ctx);
  const gone = P.moving ? "rest" : "kerb";
  if (propLive(W[gone], true)) { DECOR.retire(W[gone]); W[gone] = null; }
  if (P.moving) {
    // one card only, and it had no room for both: the band alone, no coming and going
    if (cards.shared && W.noKerb === cards.band.el) return null;
    const w = kerbWidth(P.kerb), h = S.grownA0.h + 12;
    if (propLive(W.kerb, true) && W.kerb.w !== w) { DECOR.remove(W.kerb); W.kerb = null; }
    if (!propLive(W.kerb, true)) W.kerb = run.decorate({ id: "nhc-kerb", zone: "top-right", w, h, inset: 8, sink: 2, data: { who: P.kerb, f: 0, key }, pick: standPick(W), draw: kerbHtml, grow: (b) => fadeIn(b, 500) });
    else propSet(run, W.kerb, { who: P.kerb, f: 0, key }, false);
    return W.kerb;
  }
  if (!propLive(W.rest, true)) W.rest = run.decorate({ id: "nhc-rest", zone: "centre-top", at: 0.62, w: S.rest.w, h: S.rest.h + 4, inset: 8, sink: 2, data: { covered: P.covered, nod: 0, key }, pick: standPick(W), draw: restHtml, grow: (b) => fadeIn(b, 500) });
  else propSet(run, W.rest, { covered: P.covered, nod: 0, key }, false);
  return W.rest;
}

// ---- the people who move
// the actor the self-test looks for, under its name
const WATCHED = { name: "pusher" };
// kind → { a, kind }; n: its place in the cast (skin and clothes).
function figure(X, C, kind, n) {
  const { run, S, P, look } = X, skin = n % 3, rack = kind === "rack", small = kind === "kid" || kind === "child";
  const wet = look.acc === "umbrella"; // under an umbrella the feathers droop, whatever the wind
  const sheet = rack ? "rack" : kind === "kid" ? `kid${n % 3}${wet ? "droop" : plumeOf(P.wind)}${skin}` : kind === "child" ? `child${skin}`
    : kind === "tee" ? `${X.tee}${skin}` : kind === "grown" ? `grown${"ABC"[n % 3]}${skin}` : kind === "iron" || kind === "bell" ? `drummer${kind === "iron" ? skin : (skin + 1) % 3}`
      : `${kind}${kind === "pusher" ? (skin + 1) % 3 : skin}`;
  const free = small || kind === "tee" || kind === "grown"; // a hand for an umbrella
  const snow = rack ? S.rackSnow : small ? S.kidSnow : kind === "pusher" ? S.pusherSnow : S.adultSnow;
  const shades = rack ? S.rackShades : small ? S.kidShades : kind === "pusher" ? S.pusherShades : S.adultShades;
  const a = C.actor(S[sheet], kind === WATCHED.name ? WATCHED.name : kind, {
    n: rack || kind === "pusher" || small ? 2 : 4,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: free ? (small ? UMB_AT.kid : UMB_AT.adult) : null, strips: { snow, shades }, glow: rack ? 70 : 44, mouth: rack ? null : small ? [3, 11] : [4, 11], sweat: rack ? false : undefined });
      if (kind === "iron") wearFrame(el, S.iron, 16, 14, "iron");
      if (kind === "bell") wearFrame(el, S.bell, 16, 13, "bell");
      if (kind === "tuner") wearFrame(el, S.sticks, 18, 12, "sticks");
      if (kind === "drummer") wearFrame(el, S.waist, 8, 18, "pan");
    },
  });
  if (kind === "iron" || kind === "bell") { a.carry = PLAY; a.cycle = 1400; }
  if (kind === "tee" && !wet) { a.carry = DANCE; a.cycle = X.lively ? 1200 : 1800; }
  if (kind === "kid" && !wet) { a.carry = 2; a.cycle = 1400; }
  if (rack) a.cycle = 600;
  // in the wind the feathers lean one way and back
  if (kind === "kid" && P.wind >= 2 && !wet) {
    let lean = true;
    const flip = () => { if (run.dead || !a.el.isConnected) return; lean = !lean; C.swap(a, S[`kid${n % 3}${lean ? "lean" : "up"}${skin}`]); run.later(700, flip); };
    run.later(700, flip);
  }
  return { a, kind };
}
// Notes rise from a thing that plays, while on() holds.
function notesFrom(X, C, el, at, on) {
  const { run, S } = X;
  (async () => {
    while (!C.done && !C.halted && !run.dead && el.isConnected && on()) {
      if (shown(el)) rise(run, el, S.note, at[0], at[1], { up: 14, ms: 1500 });
      if (!(await run.sleep(900))) return;
    }
  })();
}
const FADE = 450;
const fade = (C, a, from, to) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], FADE);
// The procession's spacing. A unit fades in while it already walks and out
// over the last FADE ms of its walk, so all keep one speed and one gap:
// the next unit starts once its own width plus GAP is clear behind the one
// in front. → the ms from one unit's start to the next's.
const GAP = 8;
const nextAfter = (w, v) => ((w + GAP) / v) * 1000;

// ---- the procession: every unit fades in at the start of the stretch,
// walks it and fades out at its end, one behind the other at one speed,
// GAP px apart (on a card of 384 px the rack and the last dancers are in
// view together for some seconds).
async function procession(X, leg, from, to, units, side) {
  const { run, P, look } = X, len = to - from, v = Math.min(110, Math.max(40, len / 12)) * (look.hurry ? LOOKS.HURRY : 1);
  const legs = leg.c ? [leg] : null;
  return castPass(run, { side, legs }, async (C) => {
    let n = 0;
    const cast = units.map((kinds) => {
      let off = 0;
      const members = kinds.map((kind) => {
        const m = figure(X, C, kind, n++);
        m.off = off + m.a.w / 2;
        off += m.a.w;
        return m;
      });
      return { members, w: off };
    });
    for (const u of cast) for (const m of u.members) m.a.el.style.opacity = "0";
    const d = side, start = d > 0 ? from : to, end = d > 0 ? to : from;
    let after = 0;
    const go = cast.map((u, i) => {
      if (i) after += nextAfter(u.w, v);
      const delay = after;
      return (async () => {
        if (!(await C.wait(delay))) return false;
        const lead0 = start + d * u.w;
        const done = await Promise.all(u.members.map(async (m) => {
          const a = m.a;
          C.place(a, lead0 - d * m.off, leg.y, d);
          const ms = ((len - u.w) / v) * 1000;
          // the fades go with the walk (opacity only, beside its transform)
          const shownIn = C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], Math.min(FADE, ms / 2)).then((ok) => {
            if (ok && m.kind === "rack") notesFrom(X, C, a.el, [a.w / 2, 20], () => a.el.style.opacity !== "0");
            return ok;
          });
          const gone = C.wait(Math.max(ms / 2, ms - FADE)).then((ok) => ok && C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], Math.min(FADE, ms / 2)));
          const walked = await C.walk(a, m.kind === "rack" ? null : legs && leg, end - d * m.off, v);
          if (!(await shownIn) || !walked || !(await gone)) return false;
          a.el.style.opacity = "0";
          return true;
        }));
        return done.every(Boolean);
      })();
    });
    // the onlookers wave now and then while it passes
    const kerb = X.W.kerb;
    let passing = true;
    if (P.moving) (async () => {
      for (let k = 1; passing && !C.done && !C.halted; k++) {
        if (!(await C.wait(k % 2 ? 1800 : 1200))) break;
        propSet(run, kerb, { f: k % 2 }, false);
      }
      propSet(run, kerb, { f: 0 }, false);
    })();
    await Promise.all(go);
    passing = false;
  });
}
const bandLeg = (run, card) => (card ? { c: card, y: card.top - (card.cap ? 2 : 0) } : { c: null, y: innerHeight - 2 });
async function march(X, cards) {
  const { run, P, W } = X;
  let card = cards.band, from = 0, to = innerWidth;
  if (card) {
    const d = propLive(W.kerb), box = d && firstBox(d);
    let [a, b] = freeStretch(card.l + 6, card.r - 6, box && box.card.el === card.el ? box : null);
    if (b - a < 140 && box && box.card.el === card.el) { // no room beside them: the band is the character
      DECOR.remove(W.kerb);
      W.kerb = null;
      W.noKerb = card.el;
      [a, b] = [card.l + 6, card.r - 6];
    }
    from = a;
    to = b;
    if (to - from < 110) { card = null; from = 0; to = innerWidth; }
  }
  return procession(X, bandLeg(run, card), from, to, P.units, X.side);
}

// ---- a quiet scene: the parked rack, and one person who walks up to it and
// back the way they came
async function quiet(X, cards) {
  const { run, S, P, W, look } = X, d = propLive(W.rest);
  if (!cards.band) { // no card for anyone to walk on: a player strolls along the bottom with a pan
    return procession(X, bandLeg(run, null), 0, innerWidth, [["drummer"]], X.side);
  }
  const L = d && propLeg(run, d, ROOM);
  if (!L) return procession(X, bandLeg(run, cards.band), cards.band.l + 6, cards.band.r - 6, [["grown"]], X.side);
  const box = L.box, c = L.leg.c;
  const [a, b] = freeStretch(c.l + 6, c.r - 6, box, 3);
  if (b - a < 66) { // no room beside the rack: the walk goes over another card
    const other = widest(DECOR.forPass(run.owner).filter((k) => k.el !== c.el));
    return procession(X, bandLeg(run, other), other ? other.l + 6 : 0, other ? other.r - 6 : innerWidth, [[P.scene === "tune" ? "tuner" : "grown"]], X.side);
  }
  // towards the rack: walking left when the free stretch is on its right
  const towards = box ? (a >= box.x + box.w ? -1 : 1) : X.side;
  const kind = P.scene === "tune" ? "tuner" : "grown", leg = { c, y: c.top - (c.cap ? 2 : 0) };
  return castPass(run, { side: -towards, legs: [leg], speed: 34 * (look.hurry ? LOOKS.HURRY : 1) }, async (C) => {
    const m = figure(X, C, kind, run.nhc.step), p = m.a;
    if (P.scene === "tune") p.cycle = 600;
    const near = towards < 0 ? a + p.w / 2 : b - p.w / 2;
    const far = towards < 0 ? Math.min(b - p.w / 2, near + 200) : Math.max(a + p.w / 2, near - 200);
    p.el.style.opacity = "0";
    C.place(p, far, leg.y, towards);
    C.pose(p, -1, towards);
    await $(fade(C, p, 0, 1));
    p.el.style.opacity = "1";
    await $(C.walk(p, leg, near));
    if (P.scene === "tune") {
      C.cycle(p, PLAY, 2, 800, towards);
      for (let k = 0; k < 5; k++) {
        const q = firstBox(d);
        if (q && d.g) { rise(run, d.g, S.note, q.x + (restSide(q) > 0 ? q.w * 0.6 : q.w * 0.4), q.y + 26, { up: 16, ms: 1500 }); }
        await $(C.wait(800));
      }
      C.pose(p, STAND, towards);
      await $(C.wait(700));
    } else {
      C.pose(p, P.scene === "rest-night" ? WAVE : STAND, towards);
      await $(C.wait(500));
      propSet(run, d, { nod: 1 }, false);
      await $(C.wait(700));
      propSet(run, d, { nod: 0 }, false);
      await $(C.wait(900));
    }
    await $(C.walk(p, leg, far));
    await $(fade(C, p, 1, 0));
    p.el.style.opacity = "0";
  });
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.nhc || (run.nhc = { step: 0, kerb: null, rest: null }), phone = innerWidth < 600, P = plan(ctx, phone);
  const cards = cardsOf(run);
  // in a quiet scene nobody else needs the widest card: the rack takes it
  W.bandEl = P.moving && cards.band && !cards.shared ? cards.band.el : null;
  W.standEl = P.moving ? cards.stand && cards.stand.el : cards.band ? cards.band.el : cards.stand && cards.stand.el;
  standing(run, W, P, ctx, cards);
  if (!(await run.settle(1500))) return;
  const step = W.step++;
  const X = { run, S: sprites(), ctx, P, W, look: LOOKS.of(ctx), side: step % 2 ? -1 : 1, tee: TEES[step % 3], lively: cell(ctx) === 3 };
  await (P.moving ? march : quiet)(X, cardsOf(run));
  await run.sleep(900 + Math.random() * 600);
}

defineSeason({
  id: "notting-hill-carnival-gb",
  name: "Notting Hill Carnival",
  since: "0.3.4",
  cultures: ["uk"],
  region: ["London"],
  // the last Monday of August and the Sunday before it
  date: DATE.weekdayOnOrAfter(8, 24, 0, 2),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the pusher of the rack", select: '[data-sf-actor="pusher"]' },
    decor: { name: "the onlookers", id: "nhc-kerb", min: 1 },
  },
  internals: { ART, NH_PAL, ADULT, PUSHER, RACK, REST, SCENES, MOVING, sprites, plan, sceneOf, unitsOf, kerbOf, freeStretch, plumeOf, KIDS, GAP, nextAfter },
});
} // end of the show's own code
}
