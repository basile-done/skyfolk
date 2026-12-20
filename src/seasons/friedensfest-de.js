// friedensfest-de: Friedensfest (Augsburg, 8 August: long tables carried onto the square before dawn, the shared peace table from late morning with strangers passing dishes hand to hand and two clergy greeting then sitting among them, the children's afternoon festival on the lawn ending in the living peace sign and a plain roll for each child, the tables cleared and carried away at dusk)
// The Hohes Friedensfest is a public holiday in the city of Augsburg alone.
// At the Friedenstafel people sit at long tables on the square and share the
// food they have brought; in the afternoon there is a children's peace
// festival in the botanical garden, where the visitors form a living peace
// sign and the children are given a bread roll. The table here is one long
// white table with people on both sides: those behind it from the chest up,
// two or three in front on the bench seen from behind.

// ---- art
const FF_PAL = {
  ...PAL,
  1: "#f6cf9f", 2: "#d29a68", 3: "#8a5632", 4: "#5f3a22", // skins, light to deep
  i: "#c8ccd2", j: "#e3b23c", m: "#f4ead0", t: "#9a5a2c", h: "#3f5f8f", f: "#2f6b4f",
  p: "#ee6a9a", q: "#d9a55c", x: "#a3213f", c: "#fbfaf4", C: "#e6ddc8", K: "#232020", E: "#2c6e35",
};
// Adults 12 x 17, kids 10 x 14, facing right. H hair, X bow, C top, A sleeve,
// L hips, K legs, B shoes, s skin (tinted per figure). Front hand near (10, 8).
const FF_AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....",
  "...CCCCCC...", "..CCCCCCCC..", "..ACCCCCCAs.", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const FF_AD_LEGS = {
  a: ["...LL..LL...", "..KK....KK..", "..KK....KK..", ".KK......KK.", ".BB......BBB"],
  pass: ["....LLLL....", "....KKK.....", "....KKK.....", "....KK......", "....BBB....."],
  b: ["...LL..LL...", "...KK...KK..", "...KK....KK.", "..KK.....KK.", "..BB.....BBB"],
  pass2: ["....LLLL....", ".....KKK....", ".....KK.....", ".....KK.....", ".....BBB...."],
  stand: ["...LL..LL...", "...KK..KK...", "...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
  jump: ["..LL...LL...", ".KK.....KK..", ".BB......BB.", "............", "............"],
  slip: [".LL......LL.", "KK........KK", "KK........KK", "BB........BB", "............"],
};
const FF_COAT_LEGS = {
  a: ["...kk..kk...", "..kk....kk..", "..kk....kk..", ".kk......kk.", ".kk......kkk"],
  pass: ["....kkkk....", "....kkk.....", "....kkk.....", "....kk......", "....kkk....."],
  b: ["...kk..kk...", "...kk...kk..", "...kk....kk.", "..kk.....kk.", "..kk.....kkk"],
  pass2: ["....kkkk....", ".....kkk....", ".....kk.....", ".....kk.....", ".....kkk...."],
  stand: ["...kk..kk...", "...kk..kk...", "...kk..kk...", "...kk..kk...", "..kkk..kkk.."],
  jump: ["..kk...kk...", ".kk.....kk..", ".kk......kk.", "............", "............"],
  slip: [".kk......kk.", "kk........kk", "kk........kk", "kk........kk", "............"],
};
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
  grey: { 0: "....HHHH....", 1: "...HHHHHH...", 2: "...HHsssss.." },
};
const FF_KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "..HHssss..",
  "...CCCC...", "..CCCCCC..", "..ACCCCAs.", "..sCCCC...", "...LLLL...",
];
const FF_KD_LEGS = {
  a: ["..LL..LL..", ".KK....KK.", ".KK....KK.", ".BB....BBB"],
  pass: ["...LLL....", "...KKK....", "...KK.....", "...BBB...."],
  b: ["..LL..LL..", "..KK...KK.", "..KK...KK.", "..BB...BBB"],
  pass2: ["...LLL....", "....KK....", "....KK....", "....BBB..."],
  stand: ["..LL..LL..", "..KK..KK..", "..KK..KK..", ".BBB..BBB."],
  jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
  slip: ["LL......LL", "KK......KK", "BB......BB", ".........."],
};
const FF_KD_ARMS = {
  swing: { 7: "..CCCCCAs.", 8: "..sACCC..." },
  up: { 5: ".s.CCCC.s.", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
  out: { 7: "sACCCCCCAs", 8: "...CCCC..." },
  carry: { 7: "..CCCCCAs.", 8: "..sCCCCCss" },
  reach: { 7: "..CCCCCCCAs".slice(0, 10), 8: "..sCCCC..." },
};
const FF_KD_HAIR = {
  short: {},
  pigtails: { 0: ".HH.HHHH..", 1: "HHHHHHHH..", 2: "HHssssssHH", 3: "XHssskssHX", 4: ".HHssssHH.", 5: ".HH.sssHH." },
  ponytail: { 1: "..HHHHHHH.", 2: "..HHssssH.", 3: "..HsssksH.", 4: "..HHssssH.", 5: "....sss.H." },
  long: { 2: ".HHHssss..", 3: ".HHsssks..", 4: ".HHHssss..", 5: ".HH.sss..." },
};
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 carry (laden steps),
// 9 reach (front arm out), 10 arms up.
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
  pastor: [ffAdult("grey", true).map((f) => dots(f, FF_COLLAR)), { H: "i", C: "K", A: "K", L: "K", s: "1" }, "adult"],
  priest: [ffAdult("short", true).map((f) => dots(f, FF_COLLAR)), { H: "k", C: "K", A: "K", L: "K", s: "3" }, "adult"],
  carrier: [ffAdult("short"), { H: "k", C: "t", A: "t", L: "h", K: "h", B: "k", s: "2" }, "adult"],
  helper: [ffAdult("bun"), { H: "a", C: "f", A: "f", L: "k", K: "k", B: "k", s: "4" }, "adult"],
  parent: [ffAdult("long"), { H: "a", C: "j", A: "j", L: "x", K: "x", B: "k", s: "1" }, "adult"],
  girlA: [ffKid("pigtails"), { H: "a", X: "r", C: "p", A: "p", L: "w", K: "s", B: "n", s: "2" }, "kid"],
  boy: [ffKid("short"), { H: "k", C: "e", A: "e", L: "h", K: "h", B: "k", s: "3" }, "kid"],
  girlB: [ffKid("ponytail"), { H: "y", C: "v", A: "v", L: "r", K: "s", B: "n", s: "4" }, "kid"],
};
const ffFrames = (who) => tint(FF_PEOPLE[who][0], FF_PEOPLE[who][1], "s");
const FF_FIT = { adult: { umbrella: [4, -16], mouth: [6, 10] }, kid: { umbrella: [3, -18], mouth: [4, 9] } };

// ---- the long table (88 x 30 art px, 180 x 64 on screen with its outline):
// six places behind the cloth (chest up, faces to the viewer), two places in
// front on the bench seen from behind. Frames are built from the same
// people so a handoff, a held corner or a snow cap always lines up.
const FF_TW = 88, FF_TH = 30, FF_TOPY = 15; // FF_TOPY: the cloth's top row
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
  const dy = o.duck ? 1 : 0, hy = 2 + dy + (o.nod ? 1 : 0);
  const headW = [3, 3, 4, 4, 3, 3];
  headW.forEach((w, r) => H(cx - w + 1, cx + w - 1, hy + r, sp.skin));
  H(cx - 3, cx + 3, hy, sp.hair); H(cx - 2, cx + 2, hy + 1, sp.hair);
  if (sp.style === "long") { P(cx - 3, hy + 2, sp.hair); P(cx - 3, hy + 3, sp.hair); P(cx + 3, hy + 2, sp.hair); }
  if (sp.style === "bun") { P(cx - 1, hy - 1, sp.hair); }
  if (o.turn === "L") P(cx - 3, hy + 3, "k");
  else if (o.turn === "R") P(cx + 2, hy + 3, "k");
  else { P(cx - 2, hy + 3, "k"); P(cx + 1, hy + 3, "k"); }
  H(cx - 1, cx, hy + 6, sp.skin);
  for (let r = 9 + dy; r <= 14; r++) H(cx - 5, cx + 5, r, sp.top);
  if (sp.collar) { P(cx - 1, 10 + dy, "n"); P(cx, 10 + dy, "n"); P(cx - 1, 11 + dy, "n"); P(cx, 11 + dy, "n"); }
  if (o.arm === "giveR") { H(cx + 5, cx + 10, 11 + dy, sp.top); P(cx + 11, 11 + dy, sp.skin); }
  else if (o.arm === "giveL") { H(cx - 10, cx - 5, 11 + dy, sp.top); P(cx - 11, 11 + dy, sp.skin); }
  else if (o.arm === "break") { P(cx - 3, 12 + dy, sp.skin); P(cx + 3, 12 + dy, sp.skin); H(cx - 1, cx + 1, 11 + dy, "q"); }
  else if (o.arm === "holdL") { H(cx - 8, cx - 5, 13 + dy, sp.top); P(cx - 9, 13 + dy, sp.skin); }
  else if (o.arm === "holdR") { H(cx + 5, cx + 8, 13 + dy, sp.top); P(cx + 9, 13 + dy, sp.skin); }
  else { P(cx - 6, 13 + dy, sp.skin); P(cx + 6, 13 + dy, sp.skin); }
}
function ffFrontBack(P, H, cx, sp, o = {}) {
  const hy = 17 + (o.nod ? 1 : 0), turnX = o.turn === "L" ? -1 : o.turn === "R" ? 1 : 0;
  const widths = [5, 7, 7, 7, 5];
  widths.forEach((w, r) => H(cx - turnX - Math.floor(w / 2), cx - turnX + Math.ceil(w / 2) - 1, hy + r, sp.hair));
  for (let r = hy + 5; r <= 25; r++) H(cx - 6, cx + 5, r, sp.top);
  if (sp.collar) { P(cx - 1, hy + 5, "n"); P(cx, hy + 5, "n"); }
  if (o.arm === "reach") { H(cx - 4, cx + 3, hy + 4, sp.top); P(cx + 4, hy + 4, sp.skin); }
  else P(cx + 5, hy + 7, sp.skin);
}
function ffTableBase(P, H, V, o = {}) {
  for (let r = FF_TOPY; r <= FF_TOPY + 2; r++) H(2, FF_TW - 3, r, "c");
  H(2, FF_TW - 3, FF_TOPY + 3, "C");
  for (const x of [5, 43, 83]) { V(x, FF_TOPY + 4, 28, "b"); V(x + 1, FF_TOPY + 5, 28, "a"); }
  H(9, FF_TW - 10, 26, "b"); H(9, FF_TW - 10, 27, "a"); // the front bench plank
  if (o.bowls !== "none") FF_SEATS.forEach((cx, i) => {
    const done = o.bowls === "done";
    H(cx - 2, cx + 2, FF_TOPY - 2, done ? "i" : "q"); P(cx - 2, FF_TOPY - 2, "u"); P(cx + 2, FF_TOPY - 2, "u");
    H(cx - 2, cx + 2, FF_TOPY - 1, done ? "C" : "u"); if (!done && i % 2) P(cx, FF_TOPY - 3, "r");
  });
}
function ffStackDraw(P, H, head, n) {
  const x0 = head === "L" ? 2 : FF_TW - 42;
  H(1, FF_TW - 2, 29, "a");
  if (n >= 1) { for (let r = 20; r <= 28; r++) H(x0, x0 + 39, r, r === 20 ? "l" : "b"); H(x0 + 2, x0 + 37, 24, "a"); }
  if (n >= 2) { for (let r = 13; r <= 19; r++) H(x0 + 2, x0 + 37, r, r === 13 ? "l" : "t"); }
  if (n >= 3) { H(x0 + 5, x0 + 34, 8, "c"); H(x0 + 5, x0 + 34, 9, "C"); for (let r = 10; r <= 12; r++) H(x0 + 5, x0 + 34, r, "b"); }
}
function ffTableFrame(stage, head = "L") {
  const g = grid(FF_TW, FF_TH), [P, H, V] = pen(g);
  const clergySeat = head === "L" ? 0 : 5, clergyFront = head === "L" ? 0 : 1;
  const people = stage !== "bare" && stage !== "bareBowls" && stage !== "cleared" && !stage.startsWith("stack");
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
      if (stage === "storm") { o.duck = true; if (i === 0) o.arm = "holdL"; if (i === 5) o.arm = "holdR"; }
      ffBust(P, H, cx, sp, o);
    });
    if (stage === "empty") { // the free place: an empty chair back
      const cx = FF_SEATS[clergySeat];
      for (let r = 10; r <= 14; r++) { P(cx - 4, r, "b"); P(cx + 4, r, "b"); }
      H(cx - 4, cx + 4, 10, "b"); H(cx - 4, cx + 4, 12, "b"); H(cx - 3, cx + 3, 14, "a");
    }
  }
  if (stage === "bareBowls") ffTableBase(P, H, V, {});
  else if (stage === "bare") ffTableBase(P, H, V, { bowls: "none" });
  else if (stage === "cleared") ffTableBase(P, H, V, { bowls: "done" });
  else if (stage.startsWith("stack")) ffStackDraw(P, H, head, +stage.slice(5) || 0);
  else ffTableBase(P, H, V, {});
  if (people) FF_FRONT.forEach((cx, i) => {
    if (stage === "empty" && i === clergyFront) return;
    const sp = i === clergyFront && stage !== "empty" ? FF_CLERGY_FRONT : FF_FRONT_PEOPLE[i];
    const o = {};
    if (stage === "idleTurn" && i === 1) o.turn = "R";
    if (stage === "idleNod" && i === 0) o.nod = true;
    if (stage === "storm") o.nod = true;
    ffFrontBack(P, H, cx, sp, o);
  });
  return out(g);
}
const FF_STAGES = ["bare", "bareBowls", "cleared",
  ...["L", "R"].flatMap((head) => ["empty", "seated", "pass0", "pass1", "pass2", "pass3", "pass4", "idleBreak", "idleTurn", "idleNod", "storm"].map((stage) => `${stage}:${head}`)),
  "stackL0", "stackL1", "stackL2", "stackL3", "stackR0", "stackR1", "stackR2", "stackR3"];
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
// Weather drawn over the seated table, on the table's own grid (+1 ring offset):
// snow on heads and bench, umbrellas over every second pair in rain, lanterns
// at the ends when lit, a parasol and water jug in the heat.
function ffTableOverlay(kind) {
  const g = grid(FF_TW + 2, FF_TH + 2), [P, H, V] = pen(g), X = (x) => x + 1, Y = (y) => y + 1;
  if (kind === "snow") {
    FF_SEATS.forEach((cx) => H(X(cx - 3), X(cx + 2), Y(1), "n"));
    FF_FRONT.forEach((cx) => H(X(cx - 2), X(cx + 1), Y(16), "n"));
    H(X(9), X(FF_TW - 10), Y(25), "n"); H(X(2), X(FF_TW - 3), Y(FF_TOPY - 1), "n");
  } else if (kind === "rain") {
    for (const a of [0, 2, 4]) {
      const mx = Math.round((FF_SEATS[a] + FF_SEATS[a + 1]) / 2);
      H(X(mx - 8), X(mx + 8), Y(0), "u"); H(X(mx - 6), X(mx + 6), Y(1), "r");
      P(X(mx), Y(1), "k"); V(X(mx), Y(2), Y(8), "k");
    }
  } else if (kind === "lit") {
    for (const x of [3, FF_TW - 6]) {
      H(X(x), X(x + 2), Y(13), "k"); H(X(x), X(x + 2), Y(14), "y"); H(X(x), X(x + 2), Y(15), "j"); H(X(x), X(x + 2), Y(16), "k");
      P(X(x - 1), Y(14), "j"); P(X(x + 3), Y(15), "y");
    }
  } else if (kind === "hot") {
    H(X(4), X(28), Y(1), "r"); H(X(7), X(25), Y(0), "p"); V(X(16), Y(2), Y(12), "k");
    H(X(79), X(83), Y(11), "g"); H(X(80), X(82), Y(12), "v"); H(X(80), X(82), Y(13), "v");
  }
  return out(g);
}
const FF_BOWL = ["....q....", "..r.r.r..", ".uuuuuuu.", "uuuuuuuuu", ".uuuuuuu."];
const FF_ROLL = [".qqqq..", "qqlqqq.", "qqqqqq.", ".qqqq.."];
const FF_PLANK = ["llllllllllllllllll", "bbbbbbbbbbbbbbbbbb", ".aaaaaaaaaaaaaaaa."];
const FF_BOWLSTACK = ["..uuuuu..", ".uqquqqu.", "uuuuuuuuu", ".uuuuuuu.", "..uuuuu..", ".uqquqqu.", "uuuuuuuuu"];

// ---- the lawn and the living peace sign (84 x 48 art px): tiny figures
// along a ring, a centre line all the way down, and two arms slanting
// down and out from the centre. Frames: the lawn empty, figures walking
// in from both sides in steps, the sign formed, then holding with waves.
const FF_LW = 92, FF_LH = 56, FF_SCX = 46, FF_SCY = 28;
function ffSignPoints() {
  const pts = [], seen = (x, y) => pts.some((p) => Math.abs(p.x - x) < 3 && Math.abs(p.y - y) < 3);
  const add = (x, y, zone) => { if (!seen(x, y)) pts.push({ x: Math.round(x), y: Math.round(y), zone }); };
  for (let y = 13; y <= 45; y += 4) add(FF_SCX, y, "centre");
  for (const s of [-1, 1]) for (let k = 1; k <= 8; k++) add(FF_SCX + s * k * 3.6, FF_SCY + k * 1.9, s < 0 ? "diagL" : "diagR");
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
const FF_OVERLAY_FRAMES = ["snow", "rain", "lit", "hot"].map((k) => ffTableOverlay(k));
const FF_HUD = { snow: 0, rain: 1, lit: 2, hot: 3 };
const ffArt = (frames, o = {}) => ({ frames, pal: FF_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(FF_PEOPLE).map((k) => [k, ffArt(ffFrames(k))])),
  ...Object.fromEntries(Object.keys(FF_PEOPLE).map((k) => [k + "Snow", ffArt(snowTop(ffFrames(k), { rel: true }), { ring: false })])),
  friedenstafel: ffArt(FF_TABLE_FRAMES),
  tHud: ffArt(FF_OVERLAY_FRAMES, { ring: false }),
  lawn: ffArt(FF_LAWN_FRAMES),
  dish: ffArt(Array(7).fill(FF_BOWL)),
  roll: ffArt(Array(7).fill(FF_ROLL)),
  plank: ffArt([FF_PLANK]),
  bowlStack: ffArt([FF_BOWLSTACK]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const FF_SCENES = ["carryout", "setup", "table", "children", "clearing", "lastload"];
const ffSceneOf = (ctx) => FF_SCENES[cell(ctx)];
function ffWeatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    rain: f === "rain", storm: f === "storm" || f === "exceptional", snow: f === "snow", fog: f === "fog",
    wet, hot: ctx.band === "hot", cold: ctx.band === "freezing" || ctx.band === "cold",
    lit: lampsLit(ctx), steam: f === "snow" || ctx.band === "freezing" || ctx.band === "cold",
    wind: windOf(ctx), slip: !!LOOKS.of(ctx).slip,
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
    scene: ffSceneOf(ctx), w, wet: ffWetKey(w), lit: w.lit,
    piecesIn: (st.topIn ? 1 : 0) + (st.benchIn ? 1 : 0),
    tableUp: !!st.tableUp, bowlsLaid: !!st.bowlsLaid,
    greeted: !!st.greeted, clergySeated: !!st.clergySeated, bowlAt: st.bowlAt || 0,
    signFormed: !!st.signFormed, rollGiven: !!st.rollGiven,
    bowlsIn: !!st.bowlsIn, tableDown: !!st.tableDown, lastBenchIn: !!st.lastBenchIn,
  };
}
const ffSeatScreen = (box, i, mirror = false) => box.x + (mirror ? box.w - (FF_SEATS[i] + 1) * 2 : (FF_SEATS[i] + 1) * 2);
const ffFrontScreen = (box, i, mirror = false) => box.x + (mirror ? box.w - (FF_FRONT[i] + 1) * 2 : (FF_FRONT[i] + 1) * 2);

// ---- staging: the table on its card when a card holds it with 40 px free
// at the head end, else fixed at the bottom of the screen. Every place is
// read from the decoration's real box (propLeg / firstBox) or the fixed
// table's own box, never from a card fraction.
const FF_TABLE_W = 180, FF_TABLE_H = 64, FF_LAWN_W = 188, FF_LAWN_H = 116;
const FF_HOLD = { adult: { plank: [0, 15], bowlStack: [3, 11] }, kid: { plank: [-2, 12], bowlStack: [0, 9] } };
function ffCardFor(run, needW, roomH) {
  const c = pickCard(DECOR.forDecor(run.owner), needW, { room: roomH, tall: roomH, own: ownCard(run) });
  return c && c.width >= needW && (c.room == null || c.room >= roomH) ? c : null;
}
function ffDress(X, kind, o = {}) {
  const { run, S, look } = X, F = FF_FIT[FF_PEOPLE[kind][2]];
  return (el) => {
    LOOKS.dress(run, el, look, { umbrella: o.umbrella === false ? null : F.umbrella, strips: { snow: S[kind + "Snow"] }, glow: o.glow == null ? 90 : o.glow, mouth: F.mouth, sweat: o.sweat });
    if (o.prop) { const h = FF_HOLD[FF_PEOPLE[kind][2]][o.prop] || [0, 14]; run.wear(el, S[o.prop], h[0], h[1], "prop"); }
  };
}
function ffActor(X, C, kind, name, o = {}) {
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return C.actor(X.S[kind], name || kind, { speed: (o.speed || 70) * k, cycle: 480 / k, dress: ffDress(X, kind, o) });
}
const ffHold = (C, a, f, dir, ms) => $(C.hold([[a, f, dir]], ms, 300));
const ffMark = (X, k, v = true) => diaryMark(X.D, k, v);
function ffTableDecor(X, card, stage) {
  const { run, S } = X, sp = S.friedenstafel;
  const d = run.decorate({
    id: "friedenstafel", zone: "centre-top", at: 0.5, inset: 4, sink: 2, w: sp.w, h: sp.h,
    data: { f: ffTableFrameOf(stage, X.head), wet: X.P.wet },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => {
      let html = frameHtml(sp, box.data.f, 0, 0);
      const hud = FF_HUD[box.data.wet];
      if (hud != null) html += frameHtml(S.tHud, hud, 0, 0);
      box.el.innerHTML = html;
    },
  });
  X.decors.push(d);
  return d;
}
function ffLawnDecor(X, card, stage) {
  const { run, S } = X, sp = S.lawn, wet = X.P.wet === "storm" ? "rain" : X.P.wet;
  const d = run.decorate({
    id: "lawn", zone: "centre-top", at: 0.5, inset: 4, sink: 2, w: sp.w, h: sp.h,
    data: { f: ffLawnFrameOf(stage, wet) },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); },
  });
  X.decors.push(d);
  return d;
}
const ffBox = (X) => X.mode === "card" ? firstBox(X.d) : (X.tableA ? { x: X.tableA.x - X.tableA.w / 2, y: X.tableA.y - X.tableA.h, w: X.tableA.w, h: X.tableA.h } : null);
const ffMirror = (X) => X.mode === "bottom" && X.side < 0;
const ffArtX = (X, cx) => { const b = ffBox(X); return b && b.x + (ffMirror(X) ? b.w - (cx + 1) * 2 : (cx + 1) * 2); };
const ffSeatX = (X, i) => { const b = ffBox(X); return b && ffSeatScreen(b, i, ffMirror(X)); };
const ffFrontX = (X, i) => { const b = ffBox(X); return b && ffFrontScreen(b, i, ffMirror(X)); };
const ffTopY = (X) => { const b = ffBox(X); return b && b.y + (FF_TOPY + 1) * 2; };
async function ffGo(X, C, stage, ms) {
  if (X.mode === "card") return fadeFrame(X.run, X.d, ffTableFrameOf(stage, X.head), ms);
  C.pose(X.tableA, ffTableFrameOf(stage, "L"), X.side);
  return C.wait(20);
}
const ffClampLeg = (X, x) => X.mode === "card" ? onLeg(X.leg, x) : Math.max(18, Math.min(innerWidth - 18, x));
// Two standing places in the clear strip at the head end, inner first.
function ffHeadSpots(X, spacing = 34) {
  const b = ffBox(X), left = X.headLeft != null ? X.headLeft : X.side > 0, inner = left ? b.x - 8 : b.x + b.w + 8, out = left ? -1 : 1;
  return [0, 1].map((i) => ffClampLeg(X, inner + out * (16 + i * spacing)));
}
function ffSlotSpots(X, sideChar, count, spacing = 36) {
  const b = ffBox(X), left = sideChar === "L", inner = left ? b.x - 8 : b.x + b.w + 8, out = left ? -1 : 1;
  return Array.from({ length: count }, (_, i) => ffClampLeg(X, inner + out * (16 + i * spacing)));
}
async function ffExit(X, C, a, dirOut) {
  const leg = X.mode === "card" ? X.leg : edgeLeg(X.side);
  await $(C.walk(a, leg, onLeg(leg, dirOut > 0 ? leg.x1 : leg.x0)));
  return $(C.exit(a, dirOut));
}
async function ffWithTable(X, act) {
  const { run, S } = X, card = ffCardFor(run, FF_TABLE_W + 40, FF_TABLE_H + 4);
  let d = null, leg = null;
  if (card) {
    d = ffTableDecor(X, card, X.stage0);
    await run.sleep(60);
    const pl = d && propLeg(run, d, FF_TABLE_H + 4);
    if (pl && pl.box && pl.box.card.el === card.el) leg = pl.leg;
    else { DECOR.retire(d); d = null; }
  }
  X.d = d; X.leg = leg; X.mode = d ? "card" : "bottom";
  if (d) {
    // the free end of the real box is the head end (40 px clear or more)
    const b = firstBox(d), clearL = b.x - leg.x0, clearR = leg.x1 - (b.x + b.w);
    let headLeft = X.side > 0;
    if (headLeft && clearL < 40 && clearR >= 40) headLeft = false;
    else if (!headLeft && clearR < 40 && clearL >= 40) headLeft = true;
    X.headLeft = headLeft;
    const head = headLeft ? "L" : "R";
    if (head !== X.head) { X.head = head; propSet(run, d, ffTableFrameOf(X.stage0, head), false); }
  } else X.headLeft = X.side > 0;
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: X.side, legs: d ? [leg] : null, stand: FF_STAND, speed: 70 * k, cycle: 480 / k }, async (C, legs) => {
    if (!d) {
      X.tableA = C.actor(S.friedenstafel, "table", {});
      C.place(X.tableA, innerWidth / 2, innerHeight - 4, X.side);
      X.tableA.el.style.opacity = "";
      C.pose(X.tableA, ffTableFrameOf(X.stage0, "L"), X.side);
    }
    await act(C, legs);
  });
}
// A carrier brings one piece to the stack at the head end and leaves the
// way it came; the stack frame grows in the same beat (the diary mark is
// set as the new piece is seen, and the plan reads it next time).
async function ffBringPiece(X, C, kind, name, mark, stageAfter) {
  const dir = X.headLeft ? 1 : -1, spots = ffHeadSpots(X), slot = spots[1];
  const a = ffActor(X, C, kind, name, { prop: "plank" });
  a.carry = FF_CARRY;
  const leg = X.mode === "card" ? X.leg : edgeLeg(X.side);
  if (X.mode === "card") await $(C.drop(a, leg, slot, dir));
  else { C.place(a, slot, innerHeight - 4, dir); a.el.style.opacity = ""; }
  const stackX = ffArtX(X, X.headLeft ? 16 : 72);
  await $(C.walk(a, leg, ffClampLeg(X, stackX)));
  C.pose(a, FF_REACH, dir);
  await $(C.wait(500));
  if (mark) ffMark(X, mark);
  if (stageAfter) await $(ffGo(X, C, stageAfter, 900));
  propDrop(a);
  a.carry = null;
  C.pose(a, FF_STAND, dir);
  await $(C.wait(1000));
  await $(C.walk(a, leg, ffClampLeg(X, slot)));
  return ffExit(X, C, a, X.headLeft ? -1 : 1);
}
async function ffCarryout(X) {
  const acts = [];
  if (!X.P.tableUp && X.P.piecesIn < 1) acts.push(["carrier", "carrier", "topIn", "stack1"]);
  if (!X.P.tableUp && X.P.piecesIn < 2) acts.push(["helper", "helper", "benchIn", "stack2"]);
  X.stage0 = `stack${Math.min(2, X.P.piecesIn)}`;
  await ffWithTable(X, async (C) => {
    if (!acts.length) { // both pieces are in: check the stack and leave
      const spots = ffHeadSpots(X), a = ffActor(X, C, "carrier", "carrier", {}), dir = X.headLeft ? 1 : -1;
      const leg = X.mode === "card" ? X.leg : edgeLeg(X.side);
      if (X.mode === "card") await $(C.drop(a, leg, spots[1], dir));
      else { C.place(a, spots[1], innerHeight - 4, dir); a.el.style.opacity = ""; }
      await ffHold(C, a, FF_STAND, dir, 3000);
      return ffExit(X, C, a, X.headLeft ? -1 : 1);
    }
    const jobs = acts.map(([kind, name, mark, after], j) => C.wait(j * 1600)
      .then((ok) => ok && ffBringPiece(X, C, kind, name, mark, after)));
    await $(Promise.all(jobs));
  });
}
async function ffSetup(X) {
  X.stage0 = X.P.tableUp ? (X.P.bowlsLaid ? "bareBowls" : "bare") : `stack${Math.min(2, X.P.piecesIn)}`;
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1, spots = ffHeadSpots(X);
    const carrier = ffActor(X, C, "carrier", "carrier", { prop: "plank" });
    carrier.carry = FF_CARRY;
    const leg = X.mode === "card" ? X.leg : edgeLeg(X.side);
    if (X.mode === "card") await $(C.drop(carrier, leg, spots[1], dir));
    else { C.place(carrier, spots[1], innerHeight - 4, dir); carrier.el.style.opacity = ""; }
    if (!X.P.tableUp) {
      const stackX = ffArtX(X, dir > 0 ? 16 : 72);
      await $(C.walk(carrier, leg, ffClampLeg(X, stackX)));
      C.pose(carrier, FF_REACH, dir);
      await $(C.wait(500));
      await $(C.walk(carrier, leg, ffClampLeg(X, spots[1])));
      propDrop(carrier);
      carrier.carry = null;
      C.pose(carrier, FF_STAND, dir);
      ffMark(X, "tableUp");
      await $(ffGo(X, C, "bare", 1300));
      await $(C.wait(1200));
    } else propDrop(carrier);
    // a stack of bowls is laid at the far end
    const far = ffSlotSpots(X, dir > 0 ? "R" : "L", 1)[0];
    const helper = C.wait(400).then(async (ok) => {
      if (!ok) return false;
      const b = ffActor(X, C, "helper", "helper", { prop: "bowlStack" });
      b.carry = FF_CARRY;
      if (X.mode === "card") await $(C.drop(b, leg, far, dir));
      else { C.place(b, far, innerHeight - 4, dir); b.el.style.opacity = ""; }
      C.pose(b, FF_REACH, dir);
      await $(C.wait(500));
      ffMark(X, "bowlsLaid");
      await $(ffGo(X, C, "bareBowls", 900));
      propDrop(b);
      b.carry = null;
      C.pose(b, FF_STAND, dir);
      await $(C.wait(600));
      return ffExit(X, C, b, dir > 0 ? 1 : -1);
    });
    const done = helper.then(() => ffExit(X, C, carrier, dir > 0 ? -1 : 1));
    await $(done);
  });
}
async function ffFadeOut(C, a) {
  return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y - 5), opacity: 0 }], 900));
}
async function ffTable(X) {
  const seatedStage = X.P.wet === "storm" ? "storm" : "seated";
  X.stage0 = X.P.clergySeated ? seatedStage : "empty";
  await ffWithTable(X, async (C) => {
    const { run, S, P } = X, dir = X.headLeft ? 1 : -1, leg = X.mode === "card" ? X.leg : edgeLeg(X.side);
    const headLeft = dir > 0;
    const clergySeat = headLeft ? 0 : 5, clergyFrontIdx = headLeft ? 0 : 1;
    if (!P.clergySeated) {
      const spots = ffHeadSpots(X);
      const pastor = ffActor(X, C, "pastor", "pastor", { name: "pastor" });
      const priest = ffActor(X, C, "priest", "priest", {});
      const drop = async (a, x, lag) => {
        if (!(await C.wait(lag))) return false;
        if (X.mode === "card") return $(C.drop(a, leg, x, dir));
        C.place(a, x, innerHeight - 4, dir); a.el.style.opacity = "";
        return $(C.walk(a, leg, ffClampLeg(X, x + dir * 24)));
      };
      await Promise.all([drop(pastor, spots[0], 0), drop(priest, spots[1], 550)]);
      ffMark(X, "greeted");
      await $(C.hold([[pastor, FF_STAND, dir], [priest, FF_STAND, dir]], 2000, 300));
      const seatBX = ffSeatX(X, clergySeat), frontBX = ffFrontX(X, clergyFrontIdx);
      const sitPastor = (async () => {
        await $(C.walk(pastor, leg, ffClampLeg(X, seatBX)));
        ffMark(X, "clergySeated");
        if (X.mode === "card") await $(Promise.all([fadeFrame(run, X.d, ffTableFrameOf(seatedStage, X.head), 900), ffFadeOut(C, pastor)]));
        else await $(Promise.all([ffFadeOut(C, pastor), C.wait(450).then((ok) => ok && ffGo(X, C, seatedStage, 20))]));
      })();
      const sitPriest = C.wait(350).then(async (ok) => {
        if (!ok) return false;
        await $(C.walk(priest, leg, ffClampLeg(X, frontBX)));
        return ffFadeOut(C, priest);
      });
      await $(Promise.all([sitPastor, sitPriest]));
    }
    // the bowl passes seat to seat along the behind places, toward the head
    const order = headLeft ? [5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5];
    let at = order.includes(P.bowlAt) ? P.bowlAt : order[0];
    const bowl = C.actor(S.dish, "dish", {});
    const topY = ffTopY(X);
    C.place(bowl, ffSeatX(X, at), topY, dir);
    bowl.el.style.opacity = "";
    if (P.wet === "storm") {
      if (!P.clergySeated) await $(ffGo(X, C, "storm", 900));
      await $(C.wait(2400));
      return;
    }
    const startIx = order.indexOf(at);
    const todo = order.slice(startIx + 1, startIx + 3);
    if (!todo.length) {
      for (const st of ["idleBreak", "idleTurn", "idleNod"]) {
        await $(ffGo(X, C, st, 800));
        await $(C.wait(1300));
      }
      return;
    }
    for (const next of todo) {
      const pair = Math.min(at, next);
      await $(ffGo(X, C, `pass${pair}`, 600));
      const midX = (ffSeatX(X, at) + ffSeatX(X, next)) / 2, toX = ffSeatX(X, next);
      await $(C.move(bowl.el, [C.at(bowl, bowl.x, bowl.y), C.at(bowl, midX, topY)], 550));
      await $(C.wait(650));
      await $(C.move(bowl.el, [C.at(bowl, bowl.x, bowl.y), C.at(bowl, toX, topY)], 550));
      ffMark(X, "bowlAt", next);
      if (P.w.steam && !P.w.wet) puff(run, toX, topY - 4, { n: 3, spread: 3, colour: "#f4f6f8", dy: -8, ms: 1100 });
      at = next;
      const idle = ["idleBreak", "idleTurn", "idleNod"][pair % 3];
      await $(ffGo(X, C, idle, 800));
      await $(C.wait(1300));
    }
  });
}
// The children's afternoon: big figures take the clear places at the lawn's
// ends while the sign's own people walk in step by step (cross-faded
// stages); only then, as a second beat, the roll is handed over. On a card
// too small for the sign's height the festival plays with the roll alone.
async function ffRollBeat(X, C, parent, boy, already) {
  const pdir = Math.sign(boy.x - parent.x) || 1;
  if (already) {
    const r = C.actor(X.S.roll, "roll", {});
    C.place(r, boy.x - pdir * 12, boy.y - boy.h + 20, -pdir);
    r.el.style.opacity = "";
    C.pose(boy, FF_UP, -pdir);
    await ffHold(C, boy, FF_UP, -pdir, 1500);
    r.el.style.opacity = "0";
    return;
  }
  C.pose(parent, FF_REACH, pdir);
  C.pose(boy, FF_STAND, -pdir);
  await $(C.wait(400));
  const from = { x: parent.x + pdir * 14, y: parent.y - parent.h + 20 };
  const to = { x: boy.x - pdir * 12, y: boy.y - boy.h + 20 };
  const rollEl = await C.toss(X.S.roll, 0, from, to, 16, 650, { keep: true });
  if (!rollEl) return;
  ffMark(X, "rollGiven");
  C.pose(boy, FF_UP, -pdir);
  await $(C.wait(1500));
  rollEl.remove();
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
    const spots = [];
    const mk = (kind, name) => ffActor(X, C, kind, name, {});
    const place = async (a, x, dirFace, lag) => {
      if (!(await C.wait(lag))) return false;
      if (!d && !L) { C.place(a, x, innerHeight - 4, dirFace); a.el.style.opacity = ""; return $(C.walk(a, edgeLeg(X.side), ffClampLeg(X, x + X.side * 26))); }
      if (d) return $(C.drop(a, L, x, dirFace));
      return $(C.drop(a, L, x, dirFace));
    };
    let parent, boy, girlA, girlB;
    if (d) {
      X.mode = "card"; X.leg = L;
      const bb = firstBox(d), clearL = bb.x - L.x0, clearR = L.x1 - (bb.x + bb.w);
      const sideChar = clearL >= clearR ? "L" : "R", towardLawn = sideChar === "L" ? 1 : -1, outDir = -towardLawn;
      const spots = ffSlotSpots({ ...X, mode: "card", d, leg: L }, sideChar, 4, 32);
      parent = mk("parent", "parent"); boy = mk("boy", "boy"); girlA = mk("girlA", "girlA"); girlB = mk("girlB", "girlB");
      await Promise.all([
        place(girlA, spots[0], towardLawn, 0), place(parent, spots[1], outDir, 500),
        place(boy, spots[2], towardLawn, 1000), place(girlB, spots[3], towardLawn, 1500),
      ]);
      C.pose(girlA, FF_STAND, towardLawn); C.pose(parent, FF_STAND, outDir);
      C.pose(boy, FF_STAND, towardLawn); C.pose(girlB, FF_STAND, towardLawn);
      if (!P.signFormed) {
        for (const st of ["gather1", "gather2", "formed"]) {
          if (st === "formed") ffMark(X, "signFormed");
          await $(fadeFrame(run, d, ffLawnFrameOf(st, wet), 1300));
          await $(C.wait(700));
        }
        await $(fadeFrame(run, d, ffLawnFrameOf("wave", wet), 1200));
      }
      await $(C.wait(1500));
      await ffRollBeat(X, C, parent, boy, P.rollGiven);
      await $(C.hold([[parent, FF_STAND, outDir], [boy, FF_STAND, towardLawn], [girlA, FF_STAND, towardLawn], [girlB, FF_STAND, towardLawn]], 700, 300));
      await Promise.all([
        C.wait(0).then((ok) => ok && ffExit(X, C, girlB, outDir)),
        C.wait(450).then((ok) => ok && ffExit(X, C, boy, outDir)),
        C.wait(900).then((ok) => ok && ffExit(X, C, parent, outDir)),
        C.wait(1350).then((ok) => ok && ffExit(X, C, girlA, outDir)),
      ]);
      return;
    }
    // roll alone: the four stand apart in a row, parent and boy face to face
    X.mode = L ? "card" : "bottom"; X.leg = L;
    parent = mk("parent", "parent"); boy = mk("boy", "boy"); girlA = mk("girlA", "girlA"); girlB = mk("girlB", "girlB");
    const baseX = L ? L.x0 + 30 : innerWidth * 0.14, step = L ? 66 : innerWidth * 0.19;
    const xs = [0, 1, 2, 3].map((i) => ffClampLeg({ ...X, mode: L ? "card" : "bottom", leg: L }, baseX + i * step));
    const dirFace = X.side;
    await Promise.all([place(parent, xs[0], 1, 0), place(boy, xs[1], -1, 500), place(girlA, xs[2], dirFace, 900), place(girlB, xs[3], dirFace, 1400)]);
    C.pose(parent, FF_STAND, 1); C.pose(boy, FF_STAND, -1); C.pose(girlA, FF_STAND, dirFace); C.pose(girlB, FF_STAND, dirFace);
    await $(C.wait(900));
    await ffRollBeat(X, C, parent, boy, P.rollGiven);
    const all = [[girlB, 0], [girlA, 450], [boy, 900], [parent, 1350]];
    await Promise.all(all.map(([a, lag]) => C.wait(lag).then((ok) => ok && ffExit(X, C, a, dirFace))));
    void spots;
  });
}
async function ffClearing(X) {
  X.stage0 = X.P.tableDown ? "stack2" : X.P.bowlsIn ? "bare" : "cleared";
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1, leg = X.mode === "card" ? X.leg : edgeLeg(dir), spots = ffHeadSpots(X);
    const carrier = ffActor(X, C, "carrier", "carrier", { prop: "bowlStack" });
    carrier.carry = FF_CARRY;
    const helper = ffActor(X, C, "helper", "helper", { prop: "plank" });
    helper.carry = FF_CARRY;
    const arrive = async (a, x, lag) => {
      if (!(await C.wait(lag))) return false;
      if (X.mode === "card") return $(C.drop(a, leg, x, dir));
      C.place(a, x, innerHeight - 4, dir); a.el.style.opacity = "";
      return $(C.walk(a, leg, ffClampLeg(X, x + dir * 22)));
    };
    await Promise.all([arrive(carrier, X.P.bowlsIn ? spots[1] : ffSeatX(X, dir > 0 ? 1 : 4), 0), arrive(helper, spots[0], 550)]);
    if (!X.P.bowlsIn) {
      C.pose(carrier, FF_REACH, dir);
      await $(C.wait(500));
      ffMark(X, "bowlsIn");
      await $(ffGo(X, C, "bare", 900));
      await $(C.walk(carrier, leg, ffClampLeg(X, spots[1])));
    }
    if (!X.P.tableDown) {
      await $(C.wait(500));
      ffMark(X, "tableDown");
      await $(ffGo(X, C, "stack2", 1300));
    }
    C.pose(carrier, FF_STAND, dir); C.pose(helper, FF_STAND, dir);
    await $(C.wait(700));
    await Promise.all([
      C.wait(0).then((ok) => ok && ffExit(X, C, carrier, dir > 0 ? -1 : 1)),
      C.wait(500).then((ok) => ok && ffExit(X, C, helper, dir > 0 ? -1 : 1)),
    ]);
  });
}
async function ffLastload(X) {
  X.stage0 = X.P.lastBenchIn ? "stack3" : "stack2";
  await ffWithTable(X, async (C) => {
    const dir = X.headLeft ? 1 : -1, leg = X.mode === "card" ? X.leg : edgeLeg(dir), spots = ffHeadSpots(X);
    const a = ffActor(X, C, "carrier", "carrier", X.P.lastBenchIn ? {} : { prop: "plank" });
    if (!X.P.lastBenchIn) a.carry = FF_CARRY;
    if (X.mode === "card") await $(C.drop(a, leg, spots[1], dir));
    else { C.place(a, spots[1], innerHeight - 4, dir); a.el.style.opacity = ""; }
    if (!X.P.lastBenchIn) {
      const stackX = ffArtX(X, dir > 0 ? 16 : 72);
      await $(C.walk(a, leg, ffClampLeg(X, stackX)));
      C.pose(a, FF_REACH, dir);
      await $(C.wait(500));
      ffMark(X, "lastBenchIn");
      await $(ffGo(X, C, "stack3", 1000));
      propDrop(a);
      a.carry = null;
    }
    C.pose(a, FF_STAND, dir);
    await $(C.wait(800));
    return ffExit(X, C, a, dir > 0 ? -1 : 1);
  });
}
async function ffPlay(run, ctx) {
  const S = sprites();
  const D = diaryOf(run, "friedensfestDate", {});
  const P = ffPlan(ctx, D.st);
  run.ffSeq = (run.ffSeq || 0) + 1;
  const side = run.ffSeq % 2 ? 1 : -1;
  const X = { run, S, ctx, P, D, side, look: LOOKS.of(ctx), head: side > 0 ? "L" : "R", decors: [] };
  if (!(await run.settle(1200))) return;
  try {
    if (P.scene === "carryout") await ffCarryout(X);
    else if (P.scene === "setup") await ffSetup(X);
    else if (P.scene === "table") await ffTable(X);
    else if (P.scene === "children") await ffChildren(X);
    else if (P.scene === "clearing") await ffClearing(X);
    else await ffLastload(X);
    await run.sleep(700);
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
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the pastor", select: '[data-sf-actor="pastor"]' },
    decor: { name: "the long table", id: "friedenstafel", min: 1 },
  },
  internals: {
    ART, FF_PAL, FF_TABLE_FRAMES, FF_STAGES, FF_SEATS, FF_FRONT, FF_LAWN_FRAMES, FF_SIGN, FF_PEOPLE,
    ffFrames, ffTableFrameOf, ffLawnFrameOf, ffSignPoints, ffWeatherOf, ffWetKey, ffPlan, ffSceneOf, FF_SCENES,
    plan: ffPlan, sceneOf: ffSceneOf, SCENES: FF_SCENES,
    FF_STAND, FF_CARRY, FF_REACH, FF_UP, FF_TABLE_W, FF_TABLE_H, FF_LAWN_W, FF_LAWN_H, sprites,
  },
});
