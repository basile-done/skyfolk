// Skyfolk 0.3.2, show file "friedensfest-de": built from src/seasons/friedensfest-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "friedensfest-de";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, edgeLeg, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, legDir, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, propDrop, propLeg, propSet, puff, px, shown, snowTop, sweat, tint } = K;
{ // the show's own code
// friedensfest-de: Friedensfest (Augsburg, 8 August: tables carried onto the square before dawn, the shared peace table from late morning, the children's afternoon ending in the living peace sign and a plain roll, the tables cleared away at dusk). One long white table, people on both sides.

// ---- art
const FF_PAL = {
  ...PAL,
  1: "#f6cf9f", 2: "#d29a68", 3: "#8a5632", 4: "#5f3a22", // skins, light to deep
  i: "#c8ccd2", j: "#e3b23c", m: "#f4ead0", t: "#9a5a2c", h: "#3f5f8f", f: "#2f6b4f",
  p: "#ee6a9a", q: "#d9a55c", x: "#a3213f", c: "#fbfaf4", C: "#e6ddc8", K: "#232020", E: "#2c6e35",
};
// Adults 12x25, kids 10x18, facing right (tinted per figure): scale-2
// figures with the seated people's head size, tall through their legs
// and body (top 15 rows adult / 12 kid, then the legs).
const FF_AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....",
  "...CCCCCC...", "..CCCCCCCC..", "..ACCCCCCAs.", "..sCCCCCC...", "...CCCCCC...", "...CCCCCC...",
  "...CCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
// Short legs stretched downwards: stride rows repeat, tucked pad.
const ffLongLegs = (sets, n) => Object.fromEntries(Object.entries(sets).map(([k, rows]) => {
  if (/^\.+$/.test(rows.at(-1))) return [k, [...rows, ...Array(n - rows.length).fill(rows.at(-1))]];
  const mid = rows.slice(1, -1), out = [rows[0]];
  for (let i = 0; i < n - 2; i++) out.push(mid[Math.min(mid.length - 1, Math.floor(i * mid.length / (n - 2)))]);
  out.push(rows.at(-1));
  return [k, out];
}));
const FF_AD_LEGS = ffLongLegs({
  a: ["...LL..LL...", "..KK....KK..", "..KK....KK..", ".KK......KK.", ".BB......BBB"],
  pass: ["....LLLL....", "....KKK.....", "....KKK.....", "....KK......", "....BBB....."],
  b: ["...LL..LL...", "...KK...KK..", "...KK....KK.", "..KK.....KK.", "..BB.....BBB"],
  pass2: ["....LLLL....", ".....KKK....", ".....KK.....", ".....KK.....", ".....BBB...."],
  stand: ["...LL..LL...", "...KK..KK...", "...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
  jump: ["..LL...LL...", ".KK.....KK..", ".BB......BB.", "............", "............"],
  slip: [".LL......LL.", "KK........KK", "KK........KK", "BB........BB", "............"],
}, 10);
// Coat legs: same shapes, in k.
const FF_COAT_LEGS = Object.fromEntries(Object.entries(FF_AD_LEGS).map(([k, rows]) => [k, rows.map((r) => r.replace(/[LKB]/g, "k"))]));
const FF_AD_ARMS = {
  swing: { 8: "..CCCCCCCAs.", 9: "..sACCCCC..." },
  up: { 6: ".s.CCCCCC.s.", 7: ".ACCCCCCCCA.", 8: "...CCCCCC...", 9: "...CCCCCC..." },
  out: { 8: "sACCCCCCCCAs", 9: "...CCCCCC..." },
  carry: { 8: "..CCCCCCCAs.", 9: "..sCCCCCCss.", 10: "....CCCC.s.." },
  reach: { 8: "..CCCCCCCAss", 9: "...CCCCCC..." },
};
const FF_AD_HAIR = {
  short: {},
  bun: { 0: ".HH.HHHH....", 1: "HHHHHHHHH...", 2: ".HHHHsssss.." },
  long: { 1: "...HHHHHHH..", 2: "..HHHsssss..", 3: "..HHssskss..", 4: "..HHHsssss..", 5: "..HH.ssss..." },
};
const FF_KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "..HHssss..",
  "...CCCC...", "..CCCCCC..", "..ACCCCAs.", "..sCCCC...", "...CCCC...", "...CCCC...", "...LLLL...",
];
const FF_KD_LEGS = ffLongLegs({
  a: ["..LL..LL..", ".KK....KK.", ".KK....KK.", ".BB....BBB"],
  pass: ["...LLL....", "...KKK....", "...KK.....", "...BBB...."],
  b: ["..LL..LL..", "..KK...KK.", "..KK...KK.", "..BB...BBB"],
  pass2: ["...LLL....", "....KK....", "....KK....", "....BBB..."],
  stand: ["..LL..LL..", "..KK..KK..", "..KK..KK..", ".BBB..BBB."],
  jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
  slip: ["LL......LL", "KK......KK", "BB......BB", ".........."],
}, 6);
const FF_KD_ARMS = {
  swing: { 7: "..CCCCCAs.", 8: "..sACCC..." },
  up: { 5: ".s.CCCC.s.", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
  out: { 7: "sACCCCCCAs", 8: "...CCCC..." },
  carry: { 7: "..CCCCCAs.", 8: "..sCCCCCss" },
  reach: { 7: "..CCCCCCAs", 8: "..sCCCC..." },
};
const FF_KD_HAIR = {
  short: {},
  pigtails: { 0: ".HH.HHHH..", 1: "HHHHHHHH..", 2: "HHssssssHH", 3: "XHssskssHX", 4: ".HHssssHH.", 5: ".HH.sssHH." },
  ponytail: { 1: "..HHHHHHH.", 2: "..HHssssH.", 3: "..HsssksH.", 4: "..HHssssH.", 5: "....sss.H." },
  long: { 2: ".HHHssss..", 3: ".HHsssks..", 4: ".HHHssss..", 5: ".HH.sss..." },
};
// Frames 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 carry, 9 reach, 10 up.
const FF_STAND = 6, FF_CARRY = 7, FF_REACH = 9, FF_UP = 10;
function ffPerson(top, legs, arms, hair) {
  const up = (a) => fr(fr(top, hair || {}), a || {});
  return [
    [...up(), ...legs.a], [...up(arms.swing), ...legs.pass], [...up(), ...legs.b], [...up(arms.swing), ...legs.pass2],
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...up(), ...legs.stand],
    [...up(arms.carry), ...legs.pass], [...up(arms.carry), ...legs.pass2], [...up(arms.reach), ...legs.stand], [...up(arms.up), ...legs.stand],
  ];
}
const ffAdult = (hair, coat) => ffPerson(FF_AD_TOP, coat ? FF_COAT_LEGS : FF_AD_LEGS, FF_AD_ARMS, FF_AD_HAIR[hair]);
const ffKid = (hair) => ffPerson(FF_KD_TOP, FF_KD_LEGS, FF_KD_ARMS, FF_KD_HAIR[hair]);
const FF_COLLAR = [[5, 6, "n"], [6, 6, "n"], [5, 7, "n"], [6, 7, "n"], [5, 8, "n"], [6, 8, "n"]];
const FF_PEOPLE = {
  pastor: [ffAdult("short", true).map((f) => dots(f, FF_COLLAR)), { H: "i", C: "K", A: "K", L: "K", s: "1" }, "adult"],
  priest: [ffAdult("short", true).map((f) => dots(f, FF_COLLAR)), { H: "k", C: "K", A: "K", L: "K", s: "3" }, "adult"],
  carrier: [ffAdult("short"), { H: "k", C: "t", A: "t", L: "h", K: "h", B: "k", s: "2" }, "adult"],
  helper: [ffAdult("bun"), { H: "a", C: "f", A: "f", L: "k", K: "k", B: "k", s: "4" }, "adult"],
  parent: [ffAdult("long"), { H: "a", C: "j", A: "j", L: "x", K: "x", B: "k", s: "1" }, "adult"],
  girlA: [ffKid("pigtails"), { H: "a", X: "r", C: "p", A: "p", L: "w", K: "s", B: "n", s: "2" }, "kid"],
  boy: [ffKid("short"), { H: "k", C: "e", A: "e", L: "h", K: "h", B: "k", s: "3" }, "kid"],
  girlB: [ffKid("ponytail"), { H: "y", C: "v", A: "v", L: "r", K: "s", B: "n", s: "4" }, "kid"],
};
const ffFrames = (who) => tint(FF_PEOPLE[who][0], FF_PEOPLE[who][1], "s");
const FF_FIT = { adult: { umbrella: [4, -16], mouth: [6, 10] }, kid: { umbrella: [2, -18], mouth: [4, 10] } };

// ---- the long table (88x20 art, 180x44 screen): six behind the cloth,
// two in front seen from behind; low against the scale-2 standing cast.
const FF_TW = 88, FF_TH = 20, FF_TOPY = 12; // FF_TOPY: the cloth's top row
const FF_SEATS = [12, 26, 40, 54, 68, 82]; // behind places, art x of the centre
const FF_FRONT = [22, 66]; // front bench places
const FF_BEHIND = [
  { skin: "2", hair: "k", top: "r", style: "short" }, { skin: "1", hair: "a", top: "u", style: "long" },
  { skin: "4", hair: "k", top: "e", style: "bun" }, { skin: "3", hair: "i", top: "j", style: "short" },
  { skin: "1", hair: "y", top: "p", style: "long" }, { skin: "2", hair: "a", top: "h", style: "short" },
];
const FF_FRONT_PEOPLE = [
  { skin: "3", hair: "k", top: "u" }, { skin: "1", hair: "y", top: "e" },
];
const FF_CLERGY_BEHIND = { skin: "1", hair: "i", top: "K", collar: true };
const FF_CLERGY_FRONT = { skin: "3", hair: "k", top: "K", collar: true };
function ffBust(P, H, cx, sp, o = {}) {
  const dy = o.duck ? 1 : 0, hy = 1 + dy + (o.nod ? 1 : 0);
  const headW = [3, 3, 4, 4, 3, 3];
  headW.forEach((w, r) => H(cx - w + 1, cx + w - 1, hy + r, sp.skin));
  H(cx - 3, cx + 3, hy, sp.hair); H(cx - 2, cx + 2, hy + 1, sp.hair);
  if (sp.style === "long") { P(cx - 3, hy + 2, sp.hair); P(cx - 3, hy + 3, sp.hair); P(cx + 3, hy + 2, sp.hair); }
  if (sp.style === "bun") { P(cx - 1, hy - 1, sp.hair); }
  if (o.turn === "L") P(cx - 3, hy + 3, "k");
  else if (o.turn === "R") P(cx + 2, hy + 3, "k");
  else { P(cx - 2, hy + 3, "k"); P(cx + 1, hy + 3, "k"); }
  H(cx - 1, cx, hy + 6, sp.skin);
  for (let r = 8 + dy; r <= 11; r++) H(cx - 5, cx + 5, r, sp.top);
  if (sp.collar) { P(cx - 1, 8 + dy, "n"); P(cx, 8 + dy, "n"); P(cx - 1, 9 + dy, "n"); P(cx, 9 + dy, "n"); }
  if (o.arm === "giveR") { H(cx + 5, cx + 10, 10 + dy, sp.top); P(cx + 11, 10 + dy, sp.skin); }
  else if (o.arm === "giveL") { H(cx - 10, cx - 5, 10 + dy, sp.top); P(cx - 11, 10 + dy, sp.skin); }
  else if (o.arm === "break") { P(cx - 3, 11 + dy, sp.skin); P(cx + 3, 11 + dy, sp.skin); H(cx - 1, cx + 1, 10 + dy, "q"); }
  else if (o.arm === "cornerL") { H(cx - 8, cx - 5, 11, sp.top); P(cx - 9, 11, sp.skin); }
  // No cornerR arm: it would land inside the last guest's own torso.
  else { P(cx - 6, 11 + dy, sp.skin); P(cx + 6, 11 + dy, sp.skin); }
}
function ffFrontBack(P, H, cx, sp, o = {}) {
  const hy = 8 + (o.nod ? 1 : 0), turnX = o.turn === "L" ? -1 : o.turn === "R" ? 1 : 0;
  const widths = [5, 7, 7, 7, 5];
  widths.forEach((w, r) => H(cx - turnX - Math.floor(w / 2), cx - turnX + Math.ceil(w / 2) - 1, hy + r, sp.hair));
  P(cx - turnX - 3, hy + 4, sp.skin); P(cx - turnX + 3, hy + 4, sp.skin); // ears at the hair's foot
  H(cx - 2, cx + 1, hy + 5, sp.skin); // the neck below the hair, seen from behind
  for (let r = hy + 6; r <= 17; r++) H(cx - 6, cx + 5, r, sp.top);
  if (sp.collar) { P(cx - 1, hy + 5, "n"); P(cx, hy + 5, "n"); }
  if (o.arm === "reach") { H(cx - 4, cx + 3, hy + 5, sp.top); P(cx + 4, hy + 5, sp.skin); } // a row below ear and hair
  else P(cx + 5, hy + 7, sp.skin);
}
function ffTableBase(P, H, V, o = {}) {
  for (let r = FF_TOPY; r <= FF_TOPY + 2; r++) H(2, FF_TW - 3, r, "c");
  H(2, FF_TW - 3, FF_TOPY + 3, "C");
  for (const x of [5, 43, 83]) { V(x, FF_TOPY + 4, FF_TH - FF_TOPY - 5, "b"); V(x + 1, FF_TOPY + 5, FF_TH - FF_TOPY - 6, "a"); }
  H(9, FF_TW - 10, 18, "b"); H(9, FF_TW - 10, 19, "a"); // the front bench plank
  if (o.bowls !== "none") FF_SEATS.forEach((cx, i) => {
    const done = o.bowls === "done";
    H(cx - 2, cx + 2, FF_TOPY - 2, done ? "i" : "q"); P(cx - 2, FF_TOPY - 2, "u"); P(cx + 2, FF_TOPY - 2, "u");
    H(cx - 2, cx + 2, FF_TOPY - 1, done ? "C" : "u"); if (!done && i % 2) P(cx, FF_TOPY - 3, "r");
  });
}
function ffStackDraw(P, H, head, n) {
  const x0 = head === "L" ? 2 : FF_TW - 42;
  H(1, FF_TW - 2, 19, "a");
  if (n >= 1) { for (let r = 14; r <= 18; r++) H(x0, x0 + 39, r, r === 14 ? "l" : "b"); H(x0 + 2, x0 + 37, 17, "a"); }
  if (n >= 2) { for (let r = 8; r <= 13; r++) H(x0 + 2, x0 + 37, r, r === 8 ? "l" : "t"); }
}
function ffTableFrame(stage, head = "L") {
  const g = grid(FF_TW, FF_TH), [P, H, V] = pen(g);
  const clergySeat = head === "L" ? 0 : 5, clergyFront = head === "L" ? 0 : 1;
  const people = stage !== "bare" && stage !== "bareBowls" && stage !== "cleared" && !stage.startsWith("stack");
  const frontClergyGone = stage === "empty" || stage === "oneSeated" || stage === "stormOne";
  const duck = stage === "storm" || stage === "stormOne";
  if (people) {
    FF_SEATS.forEach((cx, i) => {
      if (stage === "empty" && i === clergySeat) return;
      const sp = i === clergySeat && stage !== "empty" ? FF_CLERGY_BEHIND : FF_BEHIND[i];
      const o = {};
      if (stage.startsWith("pass")) {
        const k = +stage.slice(4);
        if (i === k) { o.arm = "giveR"; o.turn = "R"; }
        if (i === k + 1) { o.arm = "giveL"; o.turn = "L"; }
      }
      if (stage === "idleBreak" && i === 2) o.arm = "break";
      if (stage === "idleTurn" && i === 4) o.turn = "L";
      if (stage === "idleNod" && i === 1) o.nod = true;
      if (duck) { o.duck = true; if (i === 0) o.arm = "cornerL"; }
      ffBust(P, H, cx, sp, o);
    });
    if (stage === "empty") { // the free place: an empty chair back
      const cx = FF_SEATS[clergySeat];
      for (let r = 5; r <= 11; r++) { P(cx - 4, r, "b"); P(cx + 4, r, "b"); }
      H(cx - 4, cx + 4, 5, "b"); H(cx - 4, cx + 4, 7, "b"); H(cx - 3, cx + 3, 9, "a");
    }
  }
  if (stage === "bareBowls") ffTableBase(P, H, V, {});
  else if (stage === "bare") ffTableBase(P, H, V, { bowls: "none" });
  else if (stage === "cleared") ffTableBase(P, H, V, { bowls: "done" });
  else if (stage.startsWith("stack")) ffStackDraw(P, H, head, +stage.slice(5) || 0);
  else ffTableBase(P, H, V, {});
  if (people) FF_FRONT.forEach((cx, i) => {
    if (frontClergyGone && i === clergyFront) return;
    const sp = i === clergyFront ? FF_CLERGY_FRONT : FF_FRONT_PEOPLE[i];
    const o = {};
    // The front clergy reaches only at the handoff nearest to them
    // (the pass whose midpoint is closest to their front place).
    if (stage.startsWith("pass") && i === clergyFront) {
      let near = 0;
      for (let j = 1; j < 5; j++) if (Math.abs((FF_SEATS[j] + FF_SEATS[j + 1]) / 2 - cx) < Math.abs((FF_SEATS[near] + FF_SEATS[near + 1]) / 2 - cx)) near = j;
      if (+stage.slice(4) === near) o.arm = "reach";
    }
    if (stage === "idleTurn" && i === 1) o.turn = "R";
    if (stage === "idleNod" && i === 0) o.nod = true;
    if (duck) o.nod = true;
    ffFrontBack(P, H, cx, sp, o);
  });
  return out(g);
}
const FF_STAGES = ["bare", "bareBowls", "cleared",
  ...["L", "R"].flatMap((head) => ["empty", "oneSeated", "seated", "pass0", "pass1", "pass2", "pass3", "pass4", "idleBreak", "idleTurn", "idleNod", "storm", "stormOne"].map((stage) => `${stage}:${head}`)),
  "stackL0", "stackL1", "stackL2", "stackR0", "stackR1", "stackR2"];
const FF_TABLE_FRAMES = FF_STAGES.map((key) => {
  if (key.startsWith("stack")) return ffTableFrame(`stack${key.slice(-1)}`, key[5]);
  const [stage, head] = key.includes(":") ? key.split(":") : [key, "L"];
  return ffTableFrame(stage, head || "L");
});
function ffTableFrameOf(stage, head = "L") {
  const key = stage.startsWith("stack") ? `stack${head}${stage.slice(5)}` : FF_STAGES.includes(`${stage}:${head}`) ? `${stage}:${head}` : stage;
  const i = FF_STAGES.indexOf(key);
  return i < 0 ? FF_STAGES.indexOf("seated:L") : i;
}
// Weather over the table (+1 ring), only over people in the stage
// (variant 0 all, 1 clergy empty, 2 front clergy empty, 3 nobody).
function ffTableOverlay(kind, variant = 0, head = "L") {
  const g = grid(FF_TW + 2, FF_TH + 2), [P, H, V] = pen(g), X = (x) => x + 1, Y = (y) => y + 1;
  const clergySeat = head === "L" ? 0 : 5, clergyFront = head === "L" ? 0 : 1;
  const behind = variant === 3 ? [] : [0, 1, 2, 3, 4, 5].filter((i) => variant !== 1 || i !== clergySeat);
  const front = variant === 3 ? [] : [0, 1].filter((i) => variant === 0 || i !== clergyFront);
  if (kind === "snow") {
    behind.forEach((i) => H(X(FF_SEATS[i] - 3), X(FF_SEATS[i] + 2), Y(0), "n"));
    front.forEach((i) => H(X(FF_FRONT[i] - 2), X(FF_FRONT[i] + 1), Y(7), "n"));
    if (front.length) H(X(9), X(FF_TW - 10), Y(17), "n");
    if (behind.length) H(X(2), X(FF_TW - 3), Y(FF_TOPY - 1), "n");
  } else if (kind === "rain") {
    for (const a of [0, 2, 4]) {
      if (!behind.includes(a) || !behind.includes(a + 1)) continue;
      const mx = Math.round((FF_SEATS[a] + FF_SEATS[a + 1]) / 2);
      H(X(mx - 8), X(mx + 8), Y(0), "u"); H(X(mx - 6), X(mx + 6), Y(1), "r");
      P(X(mx), Y(1), "k"); V(X(mx), Y(2), 9, "k");
    }
  } else if (kind === "lit") {
    // Right lantern below the last guest's torso, clear of their chest.
    for (const [x, r0] of [[2, 8], [FF_TW - 5, 12]]) {
      H(X(x), X(x + 2), Y(r0), "k"); H(X(x), X(x + 2), Y(r0 + 1), "y"); H(X(x), X(x + 2), Y(r0 + 2), "j"); H(X(x), X(x + 2), Y(r0 + 3), "k");
      P(X(x - 1), Y(r0 + 1), "j"); P(X(x + 3), Y(r0 + 2), "y");
    }
  } else if (kind === "hot") {
    if (behind.length) { H(X(4), X(28), Y(1), "r"); H(X(7), X(25), Y(0), "p"); V(X(16), Y(2), 10, "k"); }
    H(X(74), X(76), Y(9), "g"); H(X(74), X(76), Y(10), "v"); H(X(74), X(76), Y(11), "v");
  }
  return out(g);
}
const FF_HUD_KINDS = ["snow", "rain", "lit", "hot"];
function ffOverlayOf(stage, wet, head = "L") {
  const k = FF_HUD_KINDS.indexOf(wet);
  if (k < 0) return -1;
  const base = k * 8 + (head === "R" ? 4 : 0);
  if (stage === "empty") return base + 1;
  if (stage === "oneSeated" || stage === "stormOne") return base + 2;
  if (stage.startsWith("stack")) return -1;
  if (stage === "bare" || stage === "bareBowls" || stage === "cleared") return wet === "lit" || wet === "hot" ? base + 3 : -1;
  return base;
}
const FF_BOWL = ["....q....", "..r.r.r..", ".uuuuuuu.", "uuuuuuuuu", ".uuuuuuu."];
const FF_ROLL = [".qqqq..", "qqlqqq.", "qqqqqq.", ".qqqq.."];
const FF_PLANK = ["llllllllllllllllll", "bbbbbbbbbbbbbbbbbb", ".aaaaaaaaaaaaaaaa."];
const FF_BOWLSTACK = ["..uuuuu..", ".uqquqqu.", "uuuuuuuuu", ".uuuuuuu.", "..uuuuu..", ".uqquqqu.", "uuuuuuuuu"];

// ---- the lawn and the living peace sign (92x56 art): ring, centre line,
// two slanting arms; empty, gathering in steps, formed, waving.
const FF_LW = 92, FF_LH = 56, FF_SCX = 46, FF_SCY = 28;
function ffSignPoints() {
  const pts = [], seen = (x, y) => pts.some((p) => Math.abs(p.x - x) < 3 && Math.abs(p.y - y) < 3);
  const add = (x, y, zone) => { if (!seen(x, y)) pts.push({ x: Math.round(x), y: Math.round(y), zone }); };
  for (let y = 13; y <= 45; y += 4) add(FF_SCX, y, "centre");
  for (const s of [-1, 1]) for (let k = 1; k <= 8; k++) {
    const x = FF_SCX + s * k * 3.6, y = FF_SCY + k * 1.9;
    if (Math.pow((x - FF_SCX) / 37, 2) + Math.pow((y - FF_SCY) / 18, 2) > 1) break; // the arms end at the ring, not past it
    add(x, y, s < 0 ? "diagL" : "diagR");
  }
  for (let k = 0; k < 48; k++) {
    const a = (k / 48) * Math.PI * 2;
    add(FF_SCX + Math.cos(a) * 37, FF_SCY + Math.sin(a) * 18, "ring");
  }
  return pts;
}
const FF_SIGN = ffSignPoints();
const FF_SIGN_TOPS = ["r", "u", "y", "p", "x", "v", "j", "c"];
function ffTiny(P, x, y, k, o = {}) {
  const top = FF_SIGN_TOPS[k % FF_SIGN_TOPS.length], head = o.lit && k % 3 === 0 ? "y" : k % 3 ? "k" : "a";
  P(x - 1, y - 3, o.snow && k % 2 ? "n" : head); P(x, y - 3, o.snow && k % 2 ? "n" : head); P(x + 1, y - 3, head);
  P(x - 1, y - 2, top); P(x, y - 2, top); P(x + 1, y - 2, top);
  P(x - 1, y - 1, top); P(x, y - 1, top); P(x + 1, y - 1, top);
  P(x - 1, y, "k"); P(x + 1, y, "k");
  if (o.wave && k % 4 === 0) P(x + 2, y - 3, "s");
  if (o.rain && k % 6 === 0) { for (let dx = -2; dx <= 2; dx++) P(x + dx, y - 5, "u"); P(x, y - 4, "u"); }
}
function ffLawnFrame(stage, wet = "dry") {
  const g = grid(FF_LW, FF_LH), [P] = pen(g);
  const dark = wet === "rain" || wet === "lit";
  const inside = (x, y) => Math.pow((x - FF_SCX) / 41, 2) + Math.pow((y - FF_SCY) / 23, 2) <= 1;
  for (let y = 4; y <= 52; y++) for (let x = 4; x <= 88; x++) {
    if (!inside(x, y)) continue;
    const border = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
    P(x, y, border ? "E" : (x * 7 + y * 13) % 19 === 0 ? (dark ? "E" : "f") : (dark ? "f" : "e"));
    if (wet === "snow" && y < 10 && (x * 3) % 5 === 0) P(x, y, "n");
  }
  const o = { rain: wet === "rain" || wet === "storm", snow: wet === "snow", lit: wet === "lit" };
  const shown = FF_SIGN.filter((p, k) => {
    if (stage === "empty") return false;
    if (stage === "gather1") return p.x < 19 || p.x > 73;
    if (stage === "gather2") return p.zone === "centre" ? p.y < 34 : p.zone.startsWith("diag") ? Math.abs(p.x - FF_SCX) < 16 : k % 5 < 3;
    return true;
  });
  shown.forEach((p, k) => ffTiny(P, p.x, p.y + (stage === "gather1" ? -2 : 0), k + p.x, { ...o, wave: stage === "wave" }));
  if ((stage === "formed" || stage === "wave") && wet === "lit") for (const [x, y] of [[FF_SCX, 8], [FF_SCX, 48], [8, FF_SCY], [84, FF_SCY]]) { P(x, y, "y"); P(x, y + 1, "j"); }
  return out(g);
}
const FF_LAWN_STAGES = ["empty", "gather1", "gather2", "formed", "wave"];
const FF_LAWN_WETS = ["dry", "rain", "snow", "lit"];
const FF_LAWN_FRAMES = FF_LAWN_WETS.flatMap((wet) => FF_LAWN_STAGES.map((stage) => ffLawnFrame(stage, wet)));
function ffLawnFrameOf(stage, wet = "dry") {
  const w = FF_LAWN_WETS.includes(wet) ? wet : "dry";
  return FF_LAWN_WETS.indexOf(w) * FF_LAWN_STAGES.length + FF_LAWN_STAGES.indexOf(stage);
}
const FF_OVERLAY_FRAMES = FF_HUD_KINDS.flatMap((k) => ["L", "R"].flatMap((h) => [0, 1, 2, 3].map((v) => ffTableOverlay(k, v, h))));
const ffArt = (frames, o = {}) => ({ frames, pal: FF_PAL, ...o });
const ART = {};
for (const k of Object.keys(FF_PEOPLE)) { ART[k] = ffArt(ffFrames(k)); ART[k + "Snow"] = ffArt(snowTop(ffFrames(k), { rel: true }), { ring: false }); }
Object.assign(ART, {
  friedenstafel: ffArt(FF_TABLE_FRAMES),
  tHud: ffArt(FF_OVERLAY_FRAMES, { ring: false }),
  lawn: ffArt(FF_LAWN_FRAMES),
  dish: ffArt(Array(7).fill(FF_BOWL)),
  roll: ffArt(Array(7).fill(FF_ROLL)),
  plank: ffArt([FF_PLANK]),
  bowlStack: ffArt([FF_BOWLSTACK]),
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const FF_SCENES = ["carryout", "setup", "table", "children", "clearing", "lastload"];
const ffSceneOf = (ctx) => FF_SCENES[cell(ctx)];
function ffWeatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    rain: f === "rain", storm: WILD(f), snow: f === "snow",
    wet, hot: ctx.band === "hot",
    lit: lampsLit(ctx), steam: f === "snow" || ctx.band === "freezing" || ctx.band === "cold",
  };
}
function ffWetKey(w) {
  if (w.storm) return "storm";
  if (w.rain) return "rain";
  if (w.snow) return "snow";
  if (w.lit) return "lit";
  if (w.hot) return "hot";
  return "dry";
}
function ffPlan(ctx, st = {}) {
  const w = ffWeatherOf(ctx);
  return {
    scene: ffSceneOf(ctx), w, wet: ffWetKey(w),
    headLeft: st.headLeft != null ? !!st.headLeft : null, // chosen once for the date, then kept
    piecesIn: (st.topIn ? 1 : 0) + (st.benchIn ? 1 : 0),
    tableUp: !!st.tableUp, bowlsLaid: !!st.bowlsLaid,
    clergySeated: !!st.clergySeated,
    signFormed: !!st.signFormed, rollGiven: !!st.rollGiven,
    bowlsIn: !!st.bowlsIn, tableDown: !!st.tableDown,
    stackLeft: st.stackLeft != null ? st.stackLeft : st.tableDown ? 1 : 2, // folded pieces still on the square
  };
}
const ffSeatScreen = (box, i) => box.x + (FF_SEATS[i] + 1) * 2;
const ffFrontScreen = (box, i) => box.x + (FF_FRONT[i] + 1) * 2;
const ffBowlOrder = (headLeft) => headLeft ? [0, 1, 2, 3, 4, 5] : [5, 4, 3, 2, 1, 0];

// ---- staging: same card/head all day (diary); places must really fit.
const FF_TABLE_W = 180, FF_TABLE_H = 44, FF_LAWN_W = 188, FF_LAWN_H = 116;
// 260 px: the flush table still leaves one head place beside it.
const FF_TABLE_MINW = 260;
// Room over a card: tallest figure 54 px, plus its umbrella in rain.
const FF_FIG_H = 54, ffRoomFor = (wet) => wet ? FF_FIG_H + 16 : FF_FIG_H + 2;
// Hand places at scale 2 (the carry hand is at art row 8, 18 px down).
const FF_HOLD = { adult: { plank: [-4, 15], bowlStack: [3, 11] } };
// Table place on its card: flush opposite the head.
const ffTableAt = (cardW, headLeft) => headLeft
  ? Math.min(0.85, Math.max(0.5, (cardW - FF_TABLE_W / 2 - 6) / cardW))
  : Math.min(0.5, Math.max(0.15, (FF_TABLE_W / 2 + 6) / cardW));
function ffCardFor(run, needW, roomH) {
  const cards = DECOR.forDecor(run.owner), avoid = [];
  for (let i = 0; i < cards.length; i++) {
    const c = pickCard(cards, needW, { room: roomH, tall: roomH, own: ownCard(run), avoid });
    if (!c) return null;
    if (c.width >= needW && (c.room == null || c.room >= roomH)) return c;
    avoid.push(c.el); // not tall enough: try the next card
  }
  return null;
}
// Places beside a box on a leg (pure).
function ffSideSpots(leg, box, side, count, spacing = 34) {
  if (!leg || !box) return [];
  const lo = Math.min(leg.x0, leg.x1) + 18, hi = Math.max(leg.x0, leg.x1) - 18, out = [];
  if (side === "L") { for (let x = box.x - 20; x >= lo && out.length < count; x -= spacing) out.push(Math.round(x)); }
  else { for (let x = box.x + box.w + 20; x <= hi && out.length < count; x += spacing) out.push(Math.round(x)); }
  return out;
}
// Places in a row along a leg from its start (pure).
function ffRowSpots(leg, count, spacing = 38) {
  if (!leg) return [];
  const d = legDir(leg), lo = Math.min(leg.x0, leg.x1) + 18, hi = Math.max(leg.x0, leg.x1) - 18, out = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round((d > 0 ? lo : hi) + d * i * spacing);
    if (x < lo || x > hi) break;
    out.push(x);
  }
  return out;
}
const ffExitEnd = (leg, dirOut) => dirOut > 0 ? Math.max(leg.x0, leg.x1) : Math.min(leg.x0, leg.x1);
const ffLeg = (X) => X.mode === "card" ? X.leg : edgeLeg(X.side);
const ffSpots = (X, side, count) => ffSideSpots(ffLeg(X), ffBox(X), side, count);
function ffDress(X, kind, o = {}) {
  const { run, S, look } = X, F = FF_FIT[FF_PEOPLE[kind][2]];
  return (el) => {
    LOOKS.dress(run, el, look, { umbrella: o.umbrella === false ? null : F.umbrella, strips: { snow: S[kind + "Snow"] }, glow: o.glow == null ? 90 : o.glow, mouth: F.mouth, sweat: o.sweat });
    if (o.prop) { const h = (FF_HOLD[FF_PEOPLE[kind][2]] || {})[o.prop] || [0, 14]; run.wear(el, S[o.prop], h[0], h[1], "prop"); }
  };
}
function ffActor(X, C, kind, name, o = {}) {
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return C.actor(X.S[kind], o.name || name || kind, { speed: (o.speed || 70) * k, cycle: 480 / k, dress: ffDress(X, kind, o) });
}
const ffHold = (C, a, f, dir, ms) => $(C.hold([[a, f, dir]], ms, 300));
const ffMark = (X, k, v = true) => diaryMark(X.D, k, v);
function ffTableDecor(X, card, stage) {
  const { run, S } = X, sp = S.friedenstafel;
  // slide: false: the core otherwise slides it to the card's middle.
  const at = ffTableAt(card.width, X.headLeft);
  const d = run.decorate({
    id: "friedenstafel", zone: "centre-top", at, slide: false, inset: 4, sink: 6, w: sp.w, h: sp.h,
    data: { f: ffTableFrameOf(stage, X.head), hud: ffOverlayOf(stage, X.P.wet, X.head) },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = ffTableHtml(X, box.data); },
  });
  X.decors.push(d);
  return d;
}
// Frame change with the old boxes at full strength underneath the new.
function ffFade(run, d, fields, ms) {
  if (!d || d.dead) return Promise.resolve(true);
  if (d.fading) return d.fading.then(() => ffFade(run, d, fields, ms));
  if (Object.keys(fields).every((k) => d.data[k] === fields[k])) return Promise.resolve(true);
  const old = new Map([...d.boxes].map(([c, b]) => [c, b.el])), fades = [];
  Object.assign(d.data, fields);
  DECOR.redraw(d);
  for (const [c, b] of DECOR.state === "shown" ? d.boxes : []) {
    const e = old.get(c);
    if (!e || e === b.el) continue;
    d.g.insertBefore(e, b.el);
    fades.push(run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out", fill: "forwards" }).finished);
  }
  const done = () => { d.fading = null; for (const e of old.values()) if (![...d.boxes.values()].some((b) => b.el === e)) e.remove(); return !d.dead && !run.dead; };
  return (d.fading = Promise.all(fades).then(done, done));
}
const ffTableFields = (X, stage) => ({ f: ffTableFrameOf(stage, X.head), hud: ffOverlayOf(stage, X.P.wet, X.head) });
const ffTableHtml = (X, fl) => frameHtml(X.S.friedenstafel, fl.f, 0, 0) + (fl.hud >= 0 ? frameHtml(X.S.tHud, fl.hud, 0, 0) : "");
function ffLawnDecor(X, card, stage) {
  const { run, S } = X, sp = S.lawn, wet = X.P.wet === "storm" ? "rain" : X.P.wet;
  // At one end of its card: the people fit on the wide side.
  const d = run.decorate({
    id: "lawn", zone: X.side > 0 ? "top-left" : "top-right", slide: false, inset: 4, sink: 2, w: sp.w, h: sp.h,
    data: { f: ffLawnFrameOf(stage, wet) },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); },
  });
  X.decors.push(d);
  return d;
}
// Fixed box re-measured on every use, so a resize is picked up.
function ffBox(X) {
  if (X.mode === "card") return firstBox(X.d);
  const F = X.run.ffFixed;
  if (F) {
    const sp = X.S.friedenstafel;
    F.box.x = innerWidth / 2 - sp.w / 2; F.box.y = innerHeight - 4 - sp.h; F.box.w = sp.w; F.box.h = sp.h;
    X.fixedBox = F.box;
  }
  return X.fixedBox || null;
}
// Beside the head end: carriers stop there, hands at most over it.
const ffEndX = (X) => { const b = ffBox(X); return b ? (X.headLeft ? b.x - 16 : b.x + b.w + 16) : null; };
const ffArtX = (X, cx) => { const b = ffBox(X); return b && b.x + (cx + 1) * 2; };
const ffSeatX = (X, i) => { const b = ffBox(X); return b && ffSeatScreen(b, i); };
const ffFrontX = (X, i) => { const b = ffBox(X); return b && ffFrontScreen(b, i); };
const ffTopY = (X) => { const b = ffBox(X); return b && b.y + (FF_TOPY + 1) * 2; };
const ffClampLeg = (X, x) => onLeg(ffLeg(X), x);
// The table without a card: screen-fixed scenery for the whole window.
function ffFixedUp(X) {
  const { run, S } = X, sp = S.friedenstafel;
  let F = run.ffFixed;
  if (F && F.el.isConnected) { X.fixedBox = F.box; return F; }
  const el = document.createElement("div");
  el.dataset.sfFixed = ""; el.dataset.ffTable = "";
  el.style.cssText = `position:absolute;left:50%;bottom:4px;margin-left:-${sp.w / 2}px;width:${sp.w}px;height:${sp.h}px`;
  const base = document.createElement("div"), top = document.createElement("div");
  for (const d of [base, top]) d.style.cssText = "position:absolute;inset:0";
  top.style.opacity = "0";
  el.append(base, top);
  run.stage.appendChild(el);
  F = run.ffFixed = { el, base, top, f: -1, hud: -2, box: { x: innerWidth / 2 - sp.w / 2, y: innerHeight - 4 - sp.h, w: sp.w, h: sp.h } };
  X.fixedBox = F.box;
  const fields = ffTableFields(X, X.stage0);
  F.base.innerHTML = ffTableHtml(X, fields);
  F.f = fields.f; F.hud = fields.hud;
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "both" });
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  return F;
}
async function ffFixedGo(X, stage, ms) {
  const F = X.run.ffFixed;
  if (!F || !F.el.isConnected) return true;
  const fields = ffTableFields(X, stage);
  if (fields.f === F.f && fields.hud === F.hud) return true;
  F.top.innerHTML = ffTableHtml(X, fields);
  await X.run.fx(F.top, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
  if (!F.el.isConnected) return false;
  F.base.innerHTML = F.top.innerHTML; F.top.innerHTML = ""; F.top.style.opacity = "0";
  F.f = fields.f; F.hud = fields.hud;
  return true;
}
async function ffGo(X, C, stage, ms) {
  return X.mode === "card" ? ffFade(X.run, X.d, ffTableFields(X, stage), ms) : ffFixedGo(X, stage, ms);
}
async function ffExit(X, C, a, dirOut) {
  const leg = ffLeg(X);
  await $(C.walk(a, leg, ffExitEnd(leg, dirOut)));
  return $(C.exit(a, dirOut));
}
async function ffArriveAt(X, C, a, x, dirFace, legO) {
  const leg = legO || ffLeg(X);
  if (!legO && X.mode === "card") return $(C.drop(a, leg, x, dirFace));
  if (leg.c) return $(C.drop(a, leg, x, dirFace));
  const y = leg.y - 2;
  C.place(a, x, y, dirFace); a.el.style.opacity = "";
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 450));
}
const ffWalkTo = (X, C, a, x) => x == null ? Promise.resolve(true) : $(C.walk(a, ffLeg(X), ffClampLeg(X, x)));
function ffWearProp(X, a, kind, prop) {
  const h = (FF_HOLD[FF_PEOPLE[kind][2]] || {})[prop] || [0, 14];
  X.run.wear(a.el, X.S[prop], h[0], h[1], "prop");
}
async function ffWithTable(X, act) {
  const { run } = X, D = X.D;
  if (X.P.headLeft != null) { X.headLeft = X.P.headLeft; X.head = X.headLeft ? "L" : "R"; }
  else { X.headLeft = X.side > 0; X.head = X.headLeft ? "L" : "R"; }
  let d = null, leg = null, card = null;
  const roomH = ffRoomFor(X.P.w.wet);
  if (!D.cardBad) {
    const cards = DECOR.forDecor(run.owner);
    card = (D.cardEl && cards.find((c) => c.el === D.cardEl && c.width >= FF_TABLE_MINW && (c.room == null || c.room >= roomH))) || ffCardFor(run, FF_TABLE_MINW, roomH);
  }
  if (card) {
    // A card has turned up: take the fixed table away first.
    if (run.ffFixed) { run.ffFixed.el.remove(); run.ffFixed = null; X.fixedBox = null; }
    d = ffTableDecor(X, card, X.stage0);
    await run.sleep(60);
    const pl = d && propLeg(run, d, roomH);
    if (pl && pl.box && pl.box.card.el === card.el && ffSideSpots(pl.leg, pl.box, X.headLeft ? "L" : "R", 1).length) leg = pl.leg;
    else { DECOR.retire(d); d = null; D.cardBad = true; }
  }
  X.d = d; X.leg = leg; X.mode = d ? "card" : "bottom";
  if (d) {
    D.cardEl = card.el;
    if (X.P.headLeft == null) ffMark(X, "headLeft", X.headLeft);
    propSet(run, d, ffTableFields(X, X.stage0), false);
  } else {
    if (X.P.headLeft == null) ffMark(X, "headLeft", X.headLeft);
    X.head = X.headLeft ? "L" : "R";
    ffFixedUp(X);
    await ffFixedGo(X, X.stage0, 600);
  }
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: X.side, legs: d ? [leg] : null, stand: FF_STAND, speed: 70 * k, cycle: 480 / k }, async (C, legs) => { await act(C, legs); });
}
// One or two people standing empty-handed by the head end, then out.
async function ffQuietPair(X, C, ms = 1800) {
  const dir = X.headLeft ? 1 : -1, spots = ffSpots(X, X.headLeft ? "L" : "R", 2);
  if (!spots.length) { await $(C.wait(1200)); return; }
  const a = ffActor(X, C, "carrier", "carrier", { name: "carrier" });
  await ffArriveAt(X, C, a, spots[0], dir);
  let b = null;
  if (spots[1]) { b = ffActor(X, C, "helper", "helper", {}); await ffArriveAt(X, C, b, spots[1], dir); }
  C.pose(a, FF_STAND, dir); if (b) C.pose(b, FF_STAND, dir);
  await $(C.wait(ms));
  if (b) await ffExit(X, C, b, -dir);
  await ffExit(X, C, a, -dir);
}
// One carrier, one piece, their own place; mark set as seen.
async function ffBringPiece(X, C, kind, mark, stageAfter, spot) {
  const dir = X.headLeft ? 1 : -1;
  const a = ffActor(X, C, kind, kind, { prop: "plank" });
  a.carry = FF_CARRY;
  await ffArriveAt(X, C, a, spot, dir);
  await ffWalkTo(X, C, a, ffEndX(X));
  C.pose(a, FF_REACH, dir);
  await $(C.wait(500));
  ffMark(X, mark);
  await $(ffGo(X, C, stageAfter, 900));
  propDrop(a);
  a.carry = null;
  C.pose(a, FF_STAND, dir);
  await $(C.wait(800));
  await ffWalkTo(X, C, a, spot);
  return ffExit(X, C, a, -dir);
}
async function ffCarryout(X) {
  const acts = [];
  if (X.P.piecesIn < 1) acts.push(["carrier", "topIn", "stack1"]);
  if (X.P.piecesIn < 2) acts.push(["helper", "benchIn", "stack2"]);
  X.stage0 = `stack${Math.min(2, X.P.piecesIn)}`;
  await ffWithTable(X, async (C) => {
    if (!acts.length) return ffQuietPair(X, C, 2600);
    const spots = ffSpots(X, X.headLeft ? "L" : "R", acts.length);
    for (let j = 0; j < acts.length; j++) {
      if (spots[j] == null) break;
      await ffBringPiece(X, C, acts[j][0], acts[j][1], acts[j][2], spots[j]);
    }
    if (!spots.length) await $(C.wait(1200));
  });
}
async function ffSetup(X) {
  X.stage0 = X.P.tableUp ? (X.P.bowlsLaid ? "bareBowls" : "bare") : `stack${Math.min(2, X.P.piecesIn)}`;
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1;
    if (X.P.tableUp && X.P.bowlsLaid) return ffQuietPair(X, C);
    const spots = ffSpots(X, X.headLeft ? "L" : "R", 2);
    if (!X.P.tableUp) {
      if (!spots[0]) { await $(C.wait(1200)); return; }
      const a = ffActor(X, C, "carrier", "carrier", {});
      await ffArriveAt(X, C, a, spots[0], dir);
      await ffWalkTo(X, C, a, ffEndX(X));
      C.pose(a, FF_REACH, dir);
      await $(C.wait(500));
      ffMark(X, "tableUp");
      await $(ffGo(X, C, "bare", 1300));
      C.pose(a, FF_STAND, dir);
      await $(C.wait(800));
      await ffWalkTo(X, C, a, spots[0]);
      await ffExit(X, C, a, -dir);
    }
    if (!X.P.bowlsLaid) {
      // Beyond the far end if it fits; else from the head end, after
      // the carrier has left: no dawn play without anybody.
      const farSide = X.headLeft ? "R" : "L", far = ffSpots(X, farSide, 1)[0];
      const spot = far != null ? far : spots[0], face = far != null ? -dir : dir;
      if (spot == null) { await $(C.wait(1200)); return; }
      const b = ffActor(X, C, "helper", "helper", { prop: "bowlStack" });
      b.carry = FF_CARRY;
      await ffArriveAt(X, C, b, spot, face);
      C.pose(b, FF_REACH, face);
      await $(C.wait(500));
      ffMark(X, "bowlsLaid");
      await $(ffGo(X, C, "bareBowls", 900));
      propDrop(b);
      b.carry = null;
      C.pose(b, FF_STAND, face);
      await $(C.wait(600));
      await ffExit(X, C, b, -face);
    }
  });
}
async function ffFadeOut(C, a) {
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y - 5), opacity: 0 }], 900));
}
async function ffTable(X) {
  // Ask what is left of the window first: under ~6 s the greetings are
  // short and no bowl passes are started (see the loop below), so the
  // play still shows the table and ends inside its window.
  const shortPlay = X.run.left() < 6000;
  const storm = X.P.wet === "storm";
  const seatedStage = storm ? "storm" : "seated";
  X.stage0 = X.P.clergySeated ? seatedStage : "empty";
  await ffWithTable(X, async (C) => {
    const { run, S, P } = X, dir = X.headLeft ? 1 : -1;
    const headLeft = dir > 0;
    const clergySeat = headLeft ? 0 : 5, clergyFrontIdx = headLeft ? 0 : 1;
    if (!P.clergySeated) {
      const seatBX = ffSeatX(X, clergySeat), frontBX = ffFrontX(X, clergyFrontIdx);
      const spots = ffSpots(X, headLeft ? "L" : "R", 2);
      // Each sits when they themself arrive (nobody seen twice).
      const sitDown = async (a, toX, stage) => {
        await $(C.walk(a, ffLeg(X), onLeg(ffLeg(X), toX)));
        await $(Promise.all([ffFadeOut(C, a), ffGo(X, C, stage, 900)]));
      };
      if (spots.length >= 2) {
        // Two places at the head end: they greet side by side there.
        const pastor = ffActor(X, C, "pastor", "pastor", {}), priest = ffActor(X, C, "priest", "priest", {});
        await ffArriveAt(X, C, pastor, spots[0], dir);
        await ffArriveAt(X, C, priest, spots[1], dir);
        await $(C.hold([[pastor, FF_STAND, dir], [priest, FF_STAND, dir]], shortPlay ? 500 : 2000, 300));
        await sitDown(pastor, seatBX, storm ? "stormOne" : "oneSeated");
        await sitDown(priest, frontBX, seatedStage);
      } else if (spots.length === 1) {
        // One place on the card: each greets at it in turn, then sits.
        const pastor = ffActor(X, C, "pastor", "pastor", {});
        await ffArriveAt(X, C, pastor, spots[0], dir);
        await $(C.hold([[pastor, FF_STAND, dir]], shortPlay ? 400 : 1600, 300));
        await sitDown(pastor, seatBX, storm ? "stormOne" : "oneSeated");
        const priest = ffActor(X, C, "priest", "priest", {});
        await ffArriveAt(X, C, priest, spots[0], dir);
        await $(C.hold([[priest, FF_STAND, dir]], shortPlay ? 400 : 1600, 300));
        await sitDown(priest, frontBX, seatedStage);
      } else {
        // No head place at all (the fixed table on a tiny screen):
        // greet along the bottom edge, where that table stands.
        const greetLeg = edgeLeg(X.side);
        const px = onLeg(greetLeg, seatBX);
        let qx = onLeg(greetLeg, frontBX);
        if (Math.abs(qx - px) < 34) qx = onLeg(greetLeg, px + (headLeft ? 34 : -34));
        const pastor = ffActor(X, C, "pastor", "pastor", {}), priest = ffActor(X, C, "priest", "priest", {});
        await ffArriveAt(X, C, pastor, px, dir, greetLeg);
        await ffArriveAt(X, C, priest, qx, dir, greetLeg);
        await $(C.hold([[pastor, FF_STAND, dir], [priest, FF_STAND, dir]], shortPlay ? 500 : 2000, 300));
        await $(C.walk(pastor, greetLeg, onLeg(greetLeg, seatBX)));
        await $(Promise.all([ffFadeOut(C, pastor), ffGo(X, C, storm ? "stormOne" : "oneSeated", 900)]));
        await $(C.walk(priest, greetLeg, onLeg(greetLeg, frontBX)));
        await $(Promise.all([ffFadeOut(C, priest), ffGo(X, C, seatedStage, 900)]));
      }
      ffMark(X, "clergySeated");
    }
    // every play: a fresh bowl at the head end, hand to hand to the far end
    const order = ffBowlOrder(headLeft);
    let at = order[0];
    const bowl = C.actor(S.dish, "dish", {});
    const topY = ffTopY(X);
    C.place(bowl, ffSeatX(X, at), topY, dir);
    bowl.el.style.opacity = "";
    if (storm) {
      await $(C.wait(Math.min(2400, Math.max(300, run.left() - 400))));
      return;
    }
    for (let k = 1; k < order.length; k++) {
      // End within the window: stop when what is left is too short.
      if (run.left() < (order.length - k) * 3600 + 1500) break;
      const next = order[k], pair = Math.min(at, next);
      await $(ffGo(X, C, `pass${pair}`, 600));
      const midX = (ffSeatX(X, at) + ffSeatX(X, next)) / 2, toX = ffSeatX(X, next);
      await $(C.move(bowl.el, [C.at(bowl, bowl.x, bowl.y), C.at(bowl, midX, topY)], 500));
      await $(C.wait(500));
      await $(C.move(bowl.el, [C.at(bowl, bowl.x, bowl.y), C.at(bowl, toX, topY)], 500));
      if (P.w.steam && !P.w.wet) puff(run, toX, topY - 4, { n: 3, spread: 3, colour: "#f4f6f8", dy: -8, ms: 1100 });
      at = next;
      if (k < order.length - 1) {
        await $(ffGo(X, C, ["idleBreak", "idleTurn", "idleNod"][pair % 3], 600));
        await $(C.wait(800));
      }
    }
    await $(ffGo(X, C, "seated", 700));
    if (run.left() > 1300) await $(C.wait(1000));
  });
}
// Children's afternoon: big figures at the lawn's places; then the roll.
async function ffRollBeat(X, C, parent, boy, already) {
  const pdir = Math.sign(boy.x - parent.x) || 1;
  if (already) {
    const r = C.actor(X.S.roll, "roll", {});
    C.place(r, boy.x - pdir * 12, boy.y - boy.h + 16, -pdir);
    r.el.style.opacity = "";
    C.pose(boy, FF_UP, -pdir);
    await ffHold(C, boy, FF_UP, -pdir, 1500);
    r.el.style.opacity = "0";
    return;
  }
  C.pose(parent, FF_REACH, pdir);
  C.pose(boy, FF_STAND, -pdir);
  await $(C.wait(400));
  const from = { x: parent.x + pdir * 14, y: parent.y - parent.h + 18 };
  const to = { x: boy.x - pdir * 12, y: boy.y - boy.h + 16 };
  const rollEl = await C.toss(X.S.roll, 0, from, to, 16, 650, { keep: true });
  if (!rollEl) return;
  ffMark(X, "rollGiven");
  C.pose(boy, FF_UP, -pdir);
  await $(C.wait(1500));
  rollEl.remove();
}
async function ffCastAt(X, C, want, face) {
  const got = {}, cast = [];
  for (const [kind, x] of want) {
    if (x == null) continue;
    const a = ffActor(X, C, kind, kind, {}); got[kind] = a; cast.push(a);
    await ffArriveAt(X, C, a, x, face(kind), face.leg);
  }
  return [got, cast];
}
async function ffChildren(X) {
  const { run, S, P } = X, wet = P.wet === "storm" ? "rain" : P.wet === "dry" || P.wet === "hot" ? "dry" : P.wet;
  const card = ffCardFor(run, FF_LAWN_W + 110, FF_LAWN_H + 4);
  let d = null, leg = null;
  if (card) {
    d = ffLawnDecor(X, card, P.signFormed ? "wave" : "empty");
    await run.sleep(60);
    const pl = d && propLeg(run, d, FF_LAWN_H + 4);
    if (pl && pl.box && pl.box.card.el === card.el) leg = pl.leg;
    else { DECOR.retire(d); d = null; }
  }
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: X.side, legs: d ? [leg] : undefined, stand: FF_STAND, speed: 70 * k, cycle: 480 / k }, async (C, legs) => {
    const L = d ? leg : legs && legs[0];
    let parent, boy, girlA, girlB;
    const cast = [];
    if (d) {
      X.mode = "card"; X.leg = L;
      const bb = firstBox(d);
      const spotsL = ffSideSpots(L, bb, "L", 4), spotsR = ffSideSpots(L, bb, "R", 4);
      const sideChar = spotsL.length >= spotsR.length ? "L" : "R", spots = sideChar === "L" ? spotsL : spotsR;
      const towardLawn = sideChar === "L" ? 1 : -1, outDir = -towardLawn;
      const face = (kind) => kind === "parent" ? outDir : towardLawn;
      const [got] = await ffCastAt(X, C, [["parent", spots[0]], ["boy", spots[1]], ["girlA", spots[2]], ["girlB", spots[3]]], face);
      cast.push(...Object.values(got));
      parent = got.parent; boy = got.boy; girlA = got.girlA; girlB = got.girlB;
      for (const a of cast) C.pose(a, FF_STAND, a === parent && boy ? Math.sign(boy.x - parent.x) || outDir : a === boy && parent ? Math.sign(parent.x - boy.x) || towardLawn : towardLawn);
      if (!P.signFormed) {
        for (const st of ["gather1", "gather2", "formed"]) {
          if (st === "formed") ffMark(X, "signFormed");
          await $(ffFade(run, d, { f: ffLawnFrameOf(st, wet) }, 1300));
          await $(C.wait(700));
        }
        await $(ffFade(run, d, { f: ffLawnFrameOf("wave", wet) }, 1200));
      }
      await $(C.wait(1200));
      if (parent && boy) await ffRollBeat(X, C, parent, boy, P.rollGiven);
      const order = [girlB, girlA, boy, parent].filter(Boolean);
      for (const a of order) await ffExit(X, C, a, outDir);
      return;
    }
    // roll alone: the places that fit along the leg in its own direction
    X.mode = L ? "card" : "bottom"; X.leg = L;
    const rowLeg = L || edgeLeg(X.side), xs = ffRowSpots(rowLeg, 4);
    const face = () => legDir(rowLeg); face.leg = L ? null : rowLeg;
    const [got] = await ffCastAt(X, C, [["parent", xs[0]], ["boy", xs[1]], ["girlA", xs[2]], ["girlB", xs[3]]], face);
    parent = got.parent; boy = got.boy; girlA = got.girlA; girlB = got.girlB;
    const pdir = parent && boy ? (Math.sign(boy.x - parent.x) || legDir(rowLeg)) : legDir(rowLeg);
    if (parent) C.pose(parent, FF_STAND, pdir);
    if (boy) C.pose(boy, FF_STAND, -pdir);
    if (girlA) C.pose(girlA, FF_STAND, -legDir(rowLeg));
    if (girlB) C.pose(girlB, FF_STAND, -legDir(rowLeg));
    await $(C.wait(900));
    if (parent && boy) await ffRollBeat(X, C, parent, boy, P.rollGiven);
    const exitDir = legDir(rowLeg);
    for (const a of [girlB, girlA, boy, parent].filter(Boolean)) await ffExit(X, C, a, exitDir);
  });
}
async function ffClearing(X) {
  X.stage0 = X.P.tableDown ? "stack1" : X.P.bowlsIn ? "bare" : "cleared";
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1;
    if (X.P.bowlsIn && X.P.tableDown) return ffQuietPair(X, C);
    const spots = ffSpots(X, X.headLeft ? "L" : "R", 2);
    if (!X.P.bowlsIn) {
      if (!spots[0]) { await $(C.wait(1200)); return; }
      const a = ffActor(X, C, "carrier", "carrier", {});
      await ffArriveAt(X, C, a, spots[0], dir);
      await ffWalkTo(X, C, a, ffEndX(X));
      C.pose(a, FF_REACH, dir);
      await $(C.wait(500));
      ffWearProp(X, a, "carrier", "bowlStack");
      a.carry = FF_CARRY;
      ffMark(X, "bowlsIn");
      await $(ffGo(X, C, "bare", 900));
      await ffWalkTo(X, C, a, spots[0]);
      await ffExit(X, C, a, -dir);
    }
    if (!X.P.tableDown) {
      const spot = spots[1] != null ? spots[1] : spots[0];
      if (spot == null) return;
      const b = ffActor(X, C, "helper", "helper", {});
      await ffArriveAt(X, C, b, spot, dir);
      await ffWalkTo(X, C, b, ffEndX(X));
      C.pose(b, FF_REACH, dir);
      await $(C.wait(500));
      ffMark(X, "tableDown");
      ffMark(X, "stackLeft", 1);
      await $(ffGo(X, C, "stack2", 1100));
      await ffWalkTo(X, C, b, ffEndX(X));
      C.pose(b, FF_REACH, dir);
      await $(C.wait(400));
      ffWearProp(X, b, "helper", "plank");
      b.carry = FF_CARRY;
      await $(ffGo(X, C, "stack1", 800));
      await ffWalkTo(X, C, b, spot);
      await ffExit(X, C, b, -dir);
    }
  });
}
async function ffLastload(X) {
  const left = Math.max(0, Math.min(2, X.P.stackLeft));
  X.stage0 = `stack${left}`;
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1;
    if (!left) return ffQuietPair(X, C);
    const spots = ffSpots(X, X.headLeft ? "L" : "R", 2);
    if (!spots[0]) { await $(C.wait(1200)); return; }
    const a = ffActor(X, C, "carrier", "carrier", {});
    await ffArriveAt(X, C, a, spots[0], dir);
    await ffWalkTo(X, C, a, ffEndX(X));
    C.pose(a, FF_REACH, dir);
    await $(C.wait(500));
    ffWearProp(X, a, "carrier", "plank");
    a.carry = FF_CARRY;
    ffMark(X, "stackLeft", left - 1);
    await $(ffGo(X, C, `stack${left - 1}`, 900));
    await ffWalkTo(X, C, a, spots[0]);
    await ffExit(X, C, a, -dir);
  });
}
async function ffPlay(run, ctx) {
  const S = sprites();
  const D = diaryOf(run, "friedensfestDate", { cardEl: null, cardBad: false });
  const P = ffPlan(ctx, D.st);
  run.ffSeq = (run.ffSeq || 0) + 1;
  const side = run.ffSeq % 2 ? 1 : -1;
  const X = { run, S, ctx, P, D, side, look: LOOKS.of(ctx), head: side > 0 ? "L" : "R", decors: [] };
  if (!(await run.settle(1200))) return;
  try {
    if (P.scene === "carryout") await ffCarryout(X);
    else if (P.scene === "setup") await ffSetup(X);
    else if (P.scene === "table") await ffTable(X); // asks run.left() itself
    else if (P.scene === "children") await ffChildren(X);
    else if (P.scene === "clearing") await ffClearing(X);
    else await ffLastload(X);
    if (run.left() > 900) await run.sleep(700);
  } finally {
    for (const d of X.decors) if (d && !d.dead) DECOR.retire(d);
  }
}
defineSeason({
  id: "friedensfest-de",
  name: "Friedensfest",
  aka: ["Friedenstafel"],
  since: "0.3.3",
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.fixed(8, 8),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: ffPlay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the carrier", select: '[data-sf-actor="carrier"]' },
    decor: { name: "the long table", id: "friedenstafel", min: 1 },
  },
  internals: {
    ART, FF_PAL, FF_TABLE_FRAMES, FF_STAGES, FF_SEATS, FF_FRONT, FF_LAWN_FRAMES, FF_SIGN, FF_PEOPLE,
    ffFrames, ffTableFrameOf, ffLawnFrameOf, ffSignPoints, ffWeatherOf, ffWetKey, ffPlan, ffSceneOf, FF_SCENES,
    ffSideSpots, ffRowSpots, ffExitEnd, ffOverlayOf, ffBowlOrder, ffSeatScreen, ffFrontScreen, ffTableAt, ffRoomFor,
    plan: ffPlan, sceneOf: ffSceneOf, SCENES: FF_SCENES,
    FF_STAND, FF_CARRY, FF_REACH, FF_UP, FF_TABLE_W, FF_TABLE_H, FF_LAWN_W, FF_LAWN_H, FF_TABLE_MINW, FF_FIG_H, sprites,
  },
});
} // end of the show's own code
}
