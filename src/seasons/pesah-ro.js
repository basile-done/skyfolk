// pesah-ro: Pesah, the Jewish Passover (Romania): the Seder evening at a long table, then eight days with flat bread in the house
//
// The Seder evening (the lead-up day): the cat on the sill, a loaf carried out
// of the room, the table laid, two friends at the door, the long table with
// the grandfather telling and the smallest child asking. The days: a family
// breakfast with flat sheets, a parcel for the grandparents (days 1 and 8),
// two children on a bench (days 1, 2 and 8); days 3 to 7 are quiet, the house
// with the stack of flat bread on the sill, one sheet lower each day.
// No rite is acted, no plate is laid out, nothing risen stands on a table,
// nobody drinks, no text. Plain people in plain best clothes.
//
// Rooms and house fronts are "stages": one decoration holding little pictures
// placed in art px (x their centre, y their foot above the card's edge). All
// that moves is in the stage's state, so a redraw shows it as it is.

// ---- art
const PE_PAL = {
  ...PAL,
  p: "#f1e2b8", q: "#a8743c", i: "#c7a86c", j: "#b8863f", h: "#7d5625", x: "#3a3d49", z: "#9a9da6", m: "#6d2f45",
  t: "#8a5a33", f: "#e8e4da", c: "#5a6273", o: PAL.o, 1: "#a9d6f2", 2: "#c3cbd4", 3: "#e9a36a", 4: "#1d2748", 5: "#f7d98a",
  6: "#8d9bb5", 7: "#c9776a", 8: "#d9cbb4", 9: "#b0563f", M: "#b4655a", E: "#93522a", F: "#c98b52", G: "#3f7d78",
};
const PE = (frames, o = {}) => ({ frames, pal: PE_PAL, ...o });

// Who is who: hair H, cap/hat R, top C, sleeve A, lower L, shoes B.
const WHO = {
  grandpa: { kind: "adult", hair: "cap", col: { H: "z", R: "c", C: "x", A: "x", L: "x", B: "k" }, shirt: true },
  granny: { kind: "adult", hair: "bun", col: { H: "z", R: "9", C: "G", A: "G", L: "G", B: "k" }, collar: true, dress: true },
  father: { kind: "adult", hair: "short", col: { H: "a", C: "u", A: "u", L: "x", B: "k" }, shirt: true },
  mother: { kind: "adult", hair: "long", col: { H: "b", R: "y", C: "e", A: "e", L: "e", B: "k" }, dress: true },
  friendm: { kind: "adult", hair: "short", col: { H: "k", C: "t", A: "t", L: "a", B: "k" }, shirt: true },
  friendw: { kind: "adult", hair: "long", col: { H: "a", R: "r", C: "m", A: "m", L: "m", B: "k" }, dress: true },
  girl: { kind: "girl", hair: "long", col: { H: "l", R: "r", C: "d", A: "d", L: "d", B: "k" }, dress: true, collar: true },
  boy: { kind: "boy", hair: "short", col: { H: "b", C: "w", A: "w", L: "c", B: "k" } },
};
const SIZE = { adult: { torso: 8, legs: 8 }, girl: { torso: 6, legs: 5 }, boy: { torso: 5, legs: 4 } };
// Frames of every figure sheet (23 × 28, feet on the bottom row, centre x 11).
const POSES = [
  // 0–3 the walk cycle and 4 standing in side view: what castPass plays
  "w0", "w1", "w2", "w3", "idle",
  "sit", "sitTalk", "lookL", "lookR", "laugh", "open", "openTalk", "reach", "eat", "raise", "raiseTalk",
  "stand", "c0", "c1", "c2", "c3", "ci", "give", "crouch", "crouch2",
  "up", "upTalk", "bench", "benchHold", "hold", "sweep", "show", "peek", "peek2",
];
const P = Object.fromEntries(POSES.map((k, i) => [k, i]));
const FW = 23, FH = 28;

// One figure. wear: "" plain, "c" a coat and cap, "s" the same with snow on it, "h" a hooded rain coat.
function figure(name, pose, wear = "") {
  const who = WHO[name], sz = SIZE[who.kind], g = grid(FW, FH), [D, H0, V] = pen(g), H = (a, b, y, ch) => H0(Math.min(a, b), Math.max(a, b), y, ch);
  const seated = ["sit", "sitTalk", "lookL", "lookR", "laugh", "open", "openTalk", "reach", "eat", "raise", "raiseTalk", "hold", "sweep", "show"].includes(pose);
  const side = /^(w\d|c\d|ci|idle|give|crouch2?)$/.test(pose);
  const peek = pose.startsWith("peek"), far = pose === "peek2" ? 1 : 0;
  const carry = /^(c\d|ci)$/.test(pose), crouch = pose.startsWith("crouch"), bench = pose.startsWith("bench");
  const coat = wear === "c" || wear === "s", hood = wear === "h";
  const C = coat ? "O" : hood ? "Q" : "C", A = coat ? "O" : hood ? "Q" : "A";
  const torso = seated ? sz.torso - 1 : sz.torso;
  const legs = seated ? 0 : crouch ? 3 : sz.legs;
  const bottom = FH - 1;
  const hipY = bottom - legs, topY = hipY - torso + 1 - (seated ? 0 : 1), headY = topY - 8;
  const cx = 11;
  const lean = crouch ? 3 : 0;
  // ---- legs
  if (peek) {
    // down on hands and knees, the head low at the floor, looking along it
    H(1, 2, bottom, "B"); H(3, 6, bottom, "L"); H(5, 7, 26, "L");
    for (let y = 23; y <= 25; y++) H(5, 7, y, "L");
    H(4, 8, 22, "L"); H(5, 8, 21, "L");
    H(6, 10, 20, C); H(7, 12 + far, 21, C); H(8, 12 + far, 22, C); H(9, 13 + far, 23, C); H(10, 13 + far, 24, C);
    V(12 + far, 24, 26, A); H(12 + far, 16 + far, bottom, A); H(17 + far, 18 + far, bottom, "s");
  }
  if (!seated && !peek) {
    const y0 = hipY;
    if (bench) {
      for (const dx of [-3, 2]) { for (let y = y0; y < bottom - 1; y++) H(cx + dx, cx + dx + 1, y, "L"); H(cx + dx - (dx < 0 ? 1 : 0), cx + dx + 1 + (dx > 0 ? 1 : 0), bottom - 1, "B"); }
    } else if (side) {
      const step = crouch ? "cr" : /[wc]0/.test(pose) ? "a" : /[wc]2/.test(pose) ? "b" : "p";
      if (step === "cr") { H(cx - 4, cx + 1, y0, "L"); H(cx, cx + 2, y0 + 1, "L"); H(cx - 5, cx - 3, y0 + 1, "L"); H(cx - 6, cx - 4, bottom, "B"); H(cx + 1, cx + 3, bottom, "B"); }
      else {
        const far = step === "a" ? 4 : step === "b" ? 3 : 1;
        for (let y = y0, k = 0; y < bottom; y++, k++) {
          const o = Math.round((far * k) / Math.max(1, legs - 1));
          if (step === "p") H(cx - 2, cx + 1, y, "L");
          else { H(cx - 1 - o, cx - o, y, "L"); H(cx + o, cx + 1 + o, y, "L"); }
        }
        if (step === "p") H(cx - 2, cx + 2, bottom, "B");
        else { H(cx - 2 - far, cx - far, bottom, "B"); H(cx + far, cx + 2 + far, bottom, "B"); }
      }
    } else {
      for (let y = y0; y < bottom; y++) { H(cx - 3, cx - 2, y, "L"); H(cx + 2, cx + 3, y, "L"); }
      H(cx - 4, cx - 2, bottom, "B"); H(cx + 2, cx + 4, bottom, "B");
    }
  }
  // ---- torso
  const hw = side ? 3 : who.kind === "adult" ? 4 : 3;
  if (!peek) for (let y = topY; y < topY + torso + (seated ? 0 : 1); y++) {
    const o = crouch ? Math.max(0, Math.round((lean * (topY + torso - y)) / torso)) : 0;
    H(cx - hw + o, cx + hw + o, y, C);
  }
  if ((who.dress || coat || hood) && !seated && !crouch && !peek) {
    const n = Math.min(legs - 2, who.kind === "adult" ? 4 : 2);
    for (let k = 0; k < n; k++) H(cx - hw - (k > 1 ? 1 : 0), cx + hw + (k > 1 ? 1 : 0), hipY + k, C);
  }
  if (peek) {} else if (!coat && !hood) {
    if (who.shirt && !side) { V(cx, topY, topY + 2, "n"); D(cx - 1, topY, "n"); D(cx + 1, topY, "n"); }
    if (who.collar && !side) { H(cx - 2, cx + 2, topY, "n"); D(cx, topY, "s"); D(cx - 2, topY + 1, "n"); D(cx + 2, topY + 1, "n"); }
    if ((who.shirt || who.collar) && side) D(cx + hw, topY, "n");
  } else if (!side) V(cx, topY + 1, topY + torso - 1, "k");
  // ---- arms and hands
  const hand = (x, y) => H(x, x + 1, y, "s");
  const ay = topY + 1, low = topY + torso - 1;
  const down = (x) => { V(x, ay, low - 1, A); D(x, low, "s"); D(x, low + 1, "s"); };
  if (peek) {} else if (side) {
    if (carry) { H(cx - 1, cx + 4, ay + 3, A); V(cx - 1, ay, ay + 3, A); D(cx + 5, ay + 3, "s"); D(cx + 5, ay + 4, "s"); }
    else if (pose === "give") { H(cx, cx + 6, ay + 2, A); hand(cx + 7, ay + 2); H(cx - 1, cx + 5, ay + 4, A); D(cx + 6, ay + 3, "s"); D(cx + 7, ay + 3, "s"); }
    else if (crouch) { V(cx + 5, ay + 2, ay + 5, A); D(cx + 5, ay + 6, "s"); D(cx + 6, ay + 6, "s"); }
    else {
      const sw = /w0/.test(pose) ? 2 : /w2/.test(pose) ? -2 : 0;
      for (let y = ay, k = 0; y <= low; y++, k++) D(cx + Math.round((sw * k) / Math.max(1, torso - 2)), y, coat || hood ? "c" : who.col.A === "w" ? "2" : who.col.A === who.col.C ? "k" : A);
      D(cx + sw, low + 1, "s");
    }
  } else {
    const l = cx - hw - 1, r = cx + hw + 1;
    if (pose === "open" || pose === "openTalk") {
      // both hands held open before him, palms up, the elbows bent
      for (const [x, d] of [[l, -1], [r, 1]]) { V(x, ay, ay + 3, A); D(x + d, ay + 3, A); H(x + 2 * d, x + 3 * d, ay + 2, "s"); D(x + 3 * d, ay + 1, "s"); }
    } else if (pose === "sweep") {
      // one hand brushes, the other waits flat at the table's edge for the crumbs
      V(l, ay, low - 1, A); H(l - 2, l, low - 1, A); H(l - 5, l - 2, low, "s"); D(l - 5, low - 1, "s"); V(r, ay, low - 1, A); H(r - 2, r, low - 1, A); hand(r - 3, low);
    } else if (pose === "show") {
      V(l, ay, ay + 2, A); H(l - 2, l, ay + 2, A); H(l - 5, l - 2, ay, "s"); D(l - 2, ay + 1, "s"); V(r, ay, low - 1, A); H(r - 2, r, low - 1, A); hand(r - 3, low);
    } else if (pose === "raise" || pose === "raiseTalk" || pose === "up" || pose === "upTalk") {
      down(l); D(r, ay, A); H(r, r + 2, ay + 1, A); D(r + 2, ay, A); D(r + 3, ay, A); D(r + 3, ay - 1, A); hand(r + 2, ay - 3); hand(r + 2, ay - 2); D(r + 3, ay - 4, "s"); D(r + 3, ay - 5, "s");
    } else if (pose === "reach" || pose === "benchHold") {
      V(l, ay, low - 1, A); V(r, ay, low - 1, A); H(l, l + 2, low - 1, A); H(r - 2, r, low - 1, A); if (pose === "reach") { hand(l + 2, low); hand(r - 3, low); }
    } else if (pose === "eat") {
      down(l); V(r, ay, low - 1, A); H(r - 2, r, ay + 1, A); hand(cx + 1, ay - 1);
    } else if (pose === "laugh") {
      // hands together before the chest (a child's higher, above the table)
      const h = who.kind === "adult" ? ay + 2 : ay;
      for (const [x, d] of [[l, 1], [r, -1]]) { V(x, ay, h, A); H(x, x + d * 3, h + 1, A); }
      H(cx - 1, cx + 1, h, "s"); H(cx - 1, cx + 1, h + 1, "s");
    } else if (pose === "hold") {
      // the hands are drawn with the thing that is held
      for (const [x, d] of [[l, 1], [r, -1]]) { V(x, ay, Math.min(bottom, ay + 2), A); D(x + d, Math.min(bottom, ay + 3), A); }
    } else if (seated) {
      V(l, ay, low, A); V(r, ay, low, A); hand(l, low + 1 > bottom ? bottom : low + 1); hand(r - 1, low + 1 > bottom ? bottom : low + 1);
    } else { down(l); down(r); }
  }
  // ---- head (side: facing right)
  const laugh = pose === "laugh", up = laugh ? 1 : 0;
  const turn = pose === "lookL" ? -1 : pose === "lookR" ? 1 : 0;
  const hx = peek ? 12 + far : cx - 4 + turn + (side ? lean + (crouch ? 1 : 0) : 0), hy = peek ? bottom - 7 : headY - up + (crouch ? 2 : 0);
  // One face for everybody: a flat edge, no nose, one muted pixel of a mouth.
  if (!side && !peek) {
    H(hx + 2, hx + 6, hy, "H"); H(hx + 1, hx + 7, hy + 1, "H");
    D(hx + 1, hy + 2, "H"); H(hx + 2, hx + 6, hy + 2, "s"); D(hx + 7, hy + 2, "H");
    for (let y = 3; y <= 5; y++) H(hx + 1, hx + 7, hy + y, "s");
    H(hx + 2, hx + 6, hy + 6, "s"); H(hx + 3, hx + 5, hy + 7, "s");
    // turned: X mirrors, so that the back of the head is on the left for turn > 0
    const X = (x) => (turn < 0 ? 2 * hx + 8 - x : x);
    if (turn) {
      H(X(hx + 4), X(hx + 7), hy + 2, "s");
      H(X(hx + 1), X(hx + 3), hy + 2, "H");
      for (let y = 3; y <= 5; y++) H(X(hx + 1), X(hx + 2), hy + y, "H");
      D(X(hx + 2), hy + 6, "H");
      D(X(hx + 4), hy + 4, "k"); D(X(hx + 6), hy + 4, "k"); D(X(hx + 5), hy + 6, "M");
    } else if (laugh) {
      // eyes shut with joy, a small open mouth
      H(hx + 2, hx + 3, hy + 3, "b"); H(hx + 5, hx + 6, hy + 3, "b"); H(hx + 3, hx + 5, hy + 5, "M"); D(hx + 4, hy + 6, "M");
    } else { D(hx + 2, hy + 4, "k"); D(hx + 6, hy + 4, "k"); D(hx + 4, hy + 6, "M"); }
    // long hair hangs outside the face, and on a turned head only behind it
    if (who.hair === "long") for (const x of turn ? [(k) => X(hx + k)] : [(k) => hx + k, (k) => hx + 8 - k]) { V(x(0), hy + 2, hy + 8, "H"); D(x(1), hy + 6, "H"); D(x(1), hy + 7, "H"); }
    // grey hair down past the ears, a small round bun low at the back
    if (who.hair === "bun") {
      for (const x of turn ? [(k) => X(hx + k)] : [(k) => hx + k, (k) => hx + 8 - k]) { V(x(0), hy + 2, hy + 7, "H"); D(x(1), hy + 6, "H"); D(x(1), hy + 7, "H"); }
      H(hx + 1, hx + 7, hy, "H");
      const b = turn < 0 ? [hx + 8, hx + 10] : [hx - 2, hx]; // the bun, low behind one ear
      for (let y = 5; y <= 7; y++) H(b[0], b[1], hy + y, "H");
    }
    if (who.hair === "cap") { H(hx + 2, hx + 6, hy - 1, "R"); H(hx + 1, hx + 7, hy, "R"); H(hx + 1, hx + 7, hy + 1, "R"); }
  } else {
    H(hx + 2, hx + 5, hy, "H"); H(hx + 1, hx + 6, hy + 1, "H");
    for (let y = 2; y <= 5; y++) { H(hx + 1, hx + (y === 2 ? 4 : 2), hy + y, "H"); H(hx + (y === 2 ? 5 : 3), hx + 6, hy + y, "s"); }
    H(hx + 3, hx + 6, hy + 6, "s"); H(hx + 3, hx + 5, hy + 7, "s");
    // the mouth keeps a skin pixel between it and the face's edge and the jaw
    D(hx + 5, hy + 3, "k"); D(hx + 4, hy + 5, "M");
    if (who.hair === "long") { V(hx, hy + 2, hy + 8, "H"); V(hx + 1, hy + 4, hy + 9, "H"); }
    // a small round bun, low at the back of the neck
    if (who.hair === "bun") { H(hx, hx + 1, hy + 4, "H"); H(hx - 1, hx + 1, hy + 5, "H"); H(hx, hx + 1, hy + 6, "H"); }
    if (who.hair === "cap") { H(hx + 2, hx + 5, hy - 1, "R"); H(hx + 1, hx + 6, hy, "R"); H(hx + 1, hx + 7, hy + 1, "R"); }
  }
  // ---- weather wear
  if (coat) {
    if (who.dress && !side) {
      // a knitted hat: a small bobble, a folded brim, down over the ears
      H(hx + 3, hx + 5, hy - 3, "R"); H(hx + 3, hx + 5, hy - 2, "R"); D(hx + 4, hy - 1, "R"); H(hx + 2, hx + 6, hy, "R"); H(hx + 1, hx + 7, hy + 1, "R"); H(hx, hx + 8, hy + 2, "R");
      for (const x of [hx, hx + 8]) V(x, hy + 3, hy + 5, "R");
    } else if (who.dress) {
      H(hx + 2, hx + 4, hy - 3, "R"); H(hx + 2, hx + 4, hy - 2, "R"); D(hx + 3, hy - 1, "R"); H(hx + 2, hx + 5, hy, "R"); H(hx, hx + 7, hy + 1, "R");
      H(hx, hx + 2, hy + 2, "R"); H(hx + 1, hx + 2, hy + 3, "R"); // over the ear, the cheek stays free
    } else if (!side) {
      // a flat cap with its peak
      H(hx + 2, hx + 6, hy - 1, "R"); H(hx + 1, hx + 7, hy, "R"); H(hx + 1, hx + 7, hy + 1, "R"); H(hx + 2, hx + 6, hy + 2, "k");
    } else {
      H(hx + 2, hx + 5, hy - 1, "R"); H(hx + 1, hx + 6, hy, "R"); H(hx + 1, hx + 7, hy + 1, "R"); D(hx + 8, hy + 1, "R");
    }
    if (!crouch) H(cx - hw + lean, cx + hw + lean, topY, "R");
    // snow lies on the shoulders, never on a head
    if (wear === "s" && !crouch) { H(cx - hw - 1, cx - hw + 1, topY, "n"); H(cx + hw - 1, cx + hw + 1, topY, "n"); D(cx - hw - 1, topY - 1, "2"); D(cx + hw + 1, topY - 1, "2"); }
  }
  if (hood) {
    const far = side ? 1 : 0; // a round hood, no peak before the face
    H(hx + 2, hx + 6 - far, hy - 1, "Q"); H(hx + 1, hx + 7 - far, hy, "Q"); H(hx, hx + 8 - far, hy + 1, "Q");
    if (side) { for (let y = 2; y <= 7; y++) H(hx - (y > 5 ? 0 : 1), hx + 2, hy + y, "Q"); H(hx + 3, hx + 5, hy + 1, "H"); }
    else { V(hx, hy + 2, hy + 7, "Q"); V(hx + 8, hy + 2, hy + 7, "Q"); V(hx + 1, hy + 2, hy + 3, "Q"); V(hx + 7, hy + 2, hy + 3, "Q"); H(hx + 2, hx + 6, hy + 1, "H"); }
  }
  return out(g);
}
const coatOf = { grandpa: "c", granny: "m", father: "x", mother: "t", friendm: "c", friendw: "t", girl: "d", boy: "t" };
const sheetOf = (name, wear) => tint(POSES.map((pose) => figure(name, pose, wear)), { M: "M", ...WHO[name].col, R: WHO[name].col.R || "a", O: coatOf[name], Q: "6" });
const WEARS = ["", "c", "s", "h"];

// ---- things
// A flat sheet of unleavened bread: large, flat, pale, nearly square, toasted spots in rows, an uneven edge.
const SHEET = [".ppp.ppppp.", "ppppppppppp", "ppqppqppqpi", "ipppppppppp", "ppqppqppqpp", "ppppppppppi", "ppqppqppqp.", "iii.iiiiiii"];
// one in somebody's hands: a hand at each edge (a child's is smaller)
const inHands = (rows, l, r, at) => rows.map((q, y) => { const hand = y === at || y === at + 1; return (hand && l ? "ss" : `.${q[0]}`) + q.slice(1, -1) + (hand && r ? "ss" : `${q[q.length - 1]}.`); });
const SHEET_HELD = inHands(SHEET.slice(1), true, true, 3);
const KID_SHEET = ["ppp.ppppp", "pqppqppqp", "ppppppppi", "pqppqppqp", "iiiii.iii"];
const HALF = ["ppp.p.", "ppppp.", "pqpqpp", "ppppp.", "pqpqp.", "ppppp.", "pqpqpp", "iii.i."];
const HALF_R = mirror(HALF);
const HALF_HELD = [inHands(HALF.slice(1), true, false, 3), inHands(HALF_R.slice(1), false, true, 3)];
const KID_HALF = [inHands(["ppp.", "pqpp", "ppp.", "pqpp", "iii."], true, false, 2), inHands([".ppp", "ppqp", ".ppp", "ppqp", ".iii"], false, true, 2)];
// a sheet lying flat on the table, seen from the side of it
const FLAT = ["pppp.pppppp", "ppqppqppqpp", "iiiiiiiiiii"];
const FLAT_HALF = ["ppp.pp", "pqppqp", "iiiiii"];
// The stack seen on the table: the top sheet's face and under it the thin edges of many sheets.
// (each sheet is one pale line over one brown line, none quite in line with the next)
const stack = (n) => { const r = ["pppppppppppp..", "ppqppqppqppp..", "pppppppppppp..", "ppqppqppqppp.."]; for (let k = 0; k < n; k++) { const at = [0, 2, 1, 0, 2, 1][k % 6]; r.push(`${".".repeat(at)}${(k % 2 ? "p" : "h").repeat(12)}${".".repeat(2 - at)}`); } return r; };
const STACK = [stack(7), [".".repeat(14), ...stack(6)]];
// The basket: the last loaf, or flat sheets standing on edge in it, or nothing.
const basket = (what) => {
  const body = ["jhjhjhjhjhjhjhjh", "hjhjhjhjhjhjhjhj", ".jhjhjhjhjhjhjh.", "..hjhjhjhjhjhj.."];
  const top = what === "loaf" ? ["................", ".....333333.....", "...33p33p33p3...", "..33p33p33p333..", "..bbbbbbbbbbbb.."]
    : what === "sheets" ? [".ppppp.....pppp.", ".pqpqphpppphpqp.", ".pppppppqpqhppp.", ".pqpqphppppphqp.", ".ppppphpqpqhppp."]
      : ["................", "................", "................", "................", ".hhhhhhhhhhhhhh."];
  return [...top, "jjjjjjjjjjjjjjjj", ...body];
};
const BASKET = [basket("loaf"), basket("sheets"), basket("")];
// boiled eggs, brown from the onion skins, in a shallow bowl
const EGG = ["FEE", "EEE"]; // lying: a plain oval, no point on top
const BOWL = (n) => [n > 3 ? ".FEE.FEE.FEE." : n > 0 ? ".FEE.FEE....." : ".".repeat(13), n > 3 ? ".EEE.EEE.EEE." : n > 0 ? ".EEE.EEE....." : ".".repeat(13), "uuuuuuuuuuuuu", ".uuuuuuuuuuu.", "...uuuuuuu..."];
const BOWLS = [BOWL(8), BOWL(2), BOWL(0)];
const ROOTS = ["...ee.e.e...", "..eeeeeee...", "....eee.....", ".ffffffffff.", "uuuuuuuuuuuu", ".uuuuuuuuuu."];
// The plain dish: a wide plate, one pale root; beside it a small bowl of water.
const PLATE = ["........ee....", "....pppppe....", "..hppppph.....", "nnnnnnnnnnnnnn", ".222222222222."];
const WATER = ["vvvvvv", "nnnnnn", ".nnnn."];
const CUP = ["vvv", "uuu", "uuu"];
// a pitcher: a spout, a straight neck, a handle with a gap through it
const JUG = ["11111.....", ".11111111.", "..111....1", "..111....1", "..111....1", ".11111111.", "111111....", "111111....", ".1111....."];
const BRUSH = ["..tt..", "..tt..", "llllll", "y.y.y."];
const KNIFE = ["......tt", "222222tt"];
const CRUMB = ["qi", "i."];
const CRUMBS = ["..q....i.", "i...q....", ".q....q.i"];
const PARCEL = [".....kk......", "....k..k.....", "nnnnnnkknnnnn", "nnnnnnknnnnnn", "kkkkkkkkkkkkk", "nnnnnnknnnnnn", "nnnnnnknnnnnn", "2222222222222"];
const OPENED = ["n...ipppppi..n", "nn..ppqpqpp.nn", ".n..iiiiiii.n.", ".nn.ppqpqpp.n.", "..n.iiiiiii.n.", "..nnnnnnnnnnn.", "...222222222.."];
// a low, wide clay pot with its lid and knob, held by its two ear handles
const DISH = ["........aa........", "........aa........", ".....99999999.....", "...999999999999...", "..aaaaaaaaaaaaaa..", "ss99999999999999ss", "ss.777777777777.ss", "..99999999999999..", "...999999999999..."];
const STEAM = [".66..", "6nn6.", ".6nn6", "..6n6", ".6n6.", "6n6..", ".6..."];
const HEAP = ["..q..", ".qiq.", "qiqiq"];
// a parcel under a coat
const BULGE = [".66666.", "6666666", "6666666", "6666666", ".66666."];
const CAT = (shut) => ["k......k....", "kk....kk....", "kkkkkkkk....", shut ? "kzzkkzzk...." : "kykkkkyk....", "kkk7kkkk....", ".kkkkkk.....", ".kkkkkkkkk..", "kkkkkkkkkkk.", "kkkkkkkkkkkk", "kk.kk.kkkkk."];
const CATS = [CAT(true), fr(CAT(true), { 3: "kyykkzzk...." })];
const SPARROW = [
  ["....aaa..", "....abka.", ".a.lllby.", "aallaal..", "..lbbbl..", "...888...", "....k.k.."],
  [".........", ".a.......", "aa.llaa..", "..llaalbk", "..lbbbbby", "...888...", "...k.k..."],
  ["aaa......", ".aaa.aaa.", "..allalbk", "...llllby", "....88...", ".........", "........."],
  [".........", "......aa.", "..alllbka", ".aaalllby", "aaa.88...", "aa.......", "........."],
];
// sound marks: white with the outline, so they show on the dark sky and on a card
const TALK = [["..33", "33..", "....", "3333", "....", "33..", "..33"], ["33..", "..33", "....", "3333", "....", "..33", "33.."]];
const BREATH = ["..666...", ".6nnn66.", "6nnnnnn6", "6nnnnnn6", ".66nnn6.", "...666.."];
const SNOWLINE = ["..nnnn....nnnnn...nnn..nnnn...", ".nnnnnnnnnnnnnnnnnnnnnnnnnnnn.", "gggggggggggggggggggggggggggggg"];

// The window of the room (18 × 30), its frame down to the floor: the sky by hour and weather, shut or open (hot).
const SKIES = ["1", "2", "3", "4", "3", "4"]; // day, grey, dusk, clear night, dawn, clouded night
function windowArt(sky, open) {
  const g = grid(18, 30), [D, H, V] = pen(g);
  for (let y = 0; y < 30; y++) H(0, 17, y, "t");
  for (let y = 2; y < 20; y++) H(2, 15, y, SKIES[sky]);
  for (let y = 22; y < 28; y++) H(3, 14, y, "a");
  if (sky === 3) { H(10, 11, 4, "5"); H(9, 12, 5, "5"); H(9, 12, 6, "5"); H(10, 11, 7, "5"); D(4, 5, "n"); D(6, 14, "n"); D(13, 13, "n"); }
  if (sky === 0) { H(10, 12, 4, "y"); H(10, 12, 5, "y"); H(10, 12, 6, "y"); }
  if (open) { V(2, 2, 19, "f"); V(3, 3, 18, "f"); V(15, 2, 19, "f"); V(14, 3, 18, "f"); }
  else { V(8, 2, 19, "t"); V(9, 2, 19, "t"); H(2, 15, 10, "t"); }
  return out(g);
}
const SKY_N = SKIES.length;
const WINDOWS = [0, 1].flatMap((open) => SKIES.map((_, k) => windowArt(k, open)));
const drops = (ch, shift) => { const g = grid(14, 18), [D] = pen(g); for (let i = 0; i < 12; i++) { const x = (i * 5) % 14, y = (i * 7 + shift) % 18; D(x, y, ch); if (ch === "u") D(x, (y + 1) % 18, ch); else D((x + 1) % 14, y, ch); } return out(g); };
const RAIN = [0, 3, 6].map((k) => drops("u", k)), FLAKES = [0, 3, 6].map((k) => drops("n", k));
const CURTAIN = [["999999", ".99997", ".9997.", ".999..", "..99..", "..99..", "..99..", ".999..", ".999..", "9999..", "9999..", "9999..", "9999..", "99999.", "99999.", "99999."],
  ["999999", ".99997", ".9997.", "..997.", "..999.", "...99.", "...99.", "..999.", "..999.", "..9999", "..9999", "..9999", "..9999", ".99999", ".99999", ".99999"]];
// A standing lamp: a shade on a post that reaches the floor, unlit and lit.
const LAMP = [false, true].map((lit) => { const c = lit ? "5" : "8"; return ["....cccccccc....", "...cccccccccc...", "..cccccccccccc..", ".cccccccccccccc.", "..333333333333..", ...Array(22).fill(".......aa.......")].map((r, i) => (i < 4 ? r.replace(/c/g, c) : r)); });

// A low table, w wide and 7 tall: a top seen a little from above and its front; bare wood or the white cloth.
function tableArt(w, cloth, tall = 0) {
  const g = grid(w, 7 + tall), [D, H, V] = pen(g);
  if (cloth) {
    for (let y = 0; y < 2; y++) H(1, w - 2, y, "n");
    H(0, w - 1, 2, "2");
    for (let y = 3; y < 5; y++) H(0, w - 1, y, "f");
    for (let x = 5; x < w - 3; x += 11) V(x, 3, 4, "8");
    H(0, w - 1, 4, "2");
    for (const x of [3, w - 5]) { V(x, 5, 6, "a"); V(x + 1, 5, 6, "a"); }
  } else {
    for (let y = 0; y < 2; y++) H(1, w - 2, y, "l");
    H(0, w - 1, 2, "b"); H(0, w - 1, 3, "a");
    for (const x of [3, w - 6]) for (let k = 0; k < 3; k++) V(x + k, 4, 6 + tall, k === 1 ? "b" : "a");
  }
  return out(g);
}
const BENCH = ["aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "llllllllllllllllllllllllllllllllllllllllllll", "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb", "..aa....................................aa..", "..aa....................................aa..", "..aa....................................aa..", "..aa....................................aa.."];
const PORCH = (() => { const g = grid(56, 40), [D, H, V] = pen(g); for (let y = 0; y < 5; y++) H(5 - y, 50 + y, y, "9"); H(0, 55, 5, "a"); V(2, 6, 39, "t"); V(3, 6, 39, "a"); V(52, 6, 39, "t"); V(53, 6, 39, "a"); return out(g); })();
// A house front seen from outside: the wall (w × 44) and its eaves.
function wallArt(w) {
  const g = grid(w, 44), [D, H, V] = pen(g);
  for (let y = 0; y < 5; y++) for (let x = 0; x < w; x++) D(x, y, (x + y * 2) % 4 ? "9" : "a");
  H(0, w - 1, 5, "a");
  for (let y = 6; y < 43; y++) H(1, w - 2, y, "8");
  H(1, w - 2, 43, "2");
  return out(g);
}
// The window of the house front, 32 × 28: lit or not; the sill is its own picture.
function paneArt(lit) {
  const g = grid(32, 28), [D, H, V] = pen(g);
  for (let y = 0; y < 28; y++) H(0, 31, y, "t");
  for (let y = 2; y < 26; y++) H(2, 29, y, lit ? "5" : "6");
  return out(g);
}
const PANES = [paneArt(false), paneArt(true)];
const SILL = ["tttttttttttttttttttttttttttttttttttt", "llllllllllllllllllllllllllllllllllll", ".aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa."];
const sillStack = (n) => { const r = []; for (let k = 0; k < n; k++) r.push(k ? "pqpppppppqpppp" : ".ppppqppppppp.", k % 2 ? "iiiiiiiiiiiii." : ".iiiiiiiiiiiii"); return [...Array(18 - r.length).fill(".".repeat(14)), ...r]; };
const SILLSTACKS = Array.from({ length: 10 }, (_, n) => sillStack(n));
function doorArt(open) {
  const g = grid(20, 34), [D, H, V] = pen(g);
  for (let y = 0; y < 34; y++) H(0, 19, y, "a");
  for (let y = 2; y < 34; y++) H(2, 17, y, open ? "5" : "t");
  if (open) for (let y = 2; y < 34; y++) H(2, 4, y, "t");
  else { V(7, 4, 31, "b"); V(12, 4, 31, "b"); D(15, 18, "y"); D(15, 19, "y"); }
  return out(g);
}
const DOORS = [doorArt(false), doorArt(true)];

const FIGS = Object.fromEntries(Object.keys(WHO).flatMap((n) => WEARS.map((w) => [`${n}${w}`, n])));
// A table over 120 px wide is two sprites that meet in the middle, outlined here by hand so no line shows at the join.
function tableHalves(w) {
  const halves = [0, 1].map((side) => [false, true].map((cloth) => {
    const a = tableArt(w, cloth), blank = ".".repeat(w + 2);
    const g = [blank, ...a.map((r) => `.${r}.`), blank];
    const ringed = g.map((r, y) => [...r].map((ch, x) => (ch === "." && [g[y - 1]?.[x], g[y + 1]?.[x], r[x - 1], r[x + 1]].some((n) => n && n !== ".") ? "o" : ch)).join(""));
    return ringed.map((r) => (side ? r.slice((w + 2) / 2) : r.slice(0, (w + 2) / 2)));
  }));
  return halves.map((f) => PE(f, { ring: false }));
}
const WIDE = { table: 148, tableB: 124 };
const [tableL, tableR] = tableHalves(WIDE.table), [tableBL, tableBR] = tableHalves(WIDE.tableB);
// The table under the key k, in one piece or two.
function putTable(S, k, name, x, f, z) {
  if (!WIDE[name]) return S.put(k, { s: name, f, x, y: TABLE_Y, z });
  const half = (WIDE[name] + 2) / 4;
  S.put(k, { s: name, f, x: x - half, y: TABLE_Y, z });
  S.put(`${k}R`, { s: `${name}R`, f, x: x + half, y: TABLE_Y, z });
}
const ART = {
  sheet: PE([SHEET]), sheetHeld: PE([SHEET_HELD]), kidSheet: PE([inHands(KID_SHEET, true, true, 2)]), halfHeld: PE(HALF_HELD), kidHalf: PE(KID_HALF), flat: PE([FLAT]), flatHalf: PE([FLAT_HALF]), half: PE([HALF, HALF_R]), stack: PE(STACK), stackHeld: PE([STACK[0].map((r, y) => (y > STACK[0].length - 3 ? `ss${r.slice(2)}` : r))]), basket: PE(BASKET), egg: PE([EGG]),
  bowl: PE(BOWLS), roots: PE([ROOTS]), plate: PE([PLATE]), water: PE([WATER]), cup: PE([CUP]), jug: PE([JUG]),
  brush: PE([BRUSH]), knife: PE([KNIFE]), crumb: PE([CRUMB], { ring: false }), crumbs: PE([CRUMBS], { ring: false }),
  steam: PE([STEAM, mirror(STEAM)], { ring: false }), steamStill: PE([STEAM], { ring: false }), heap: PE([HEAP]), bulge: PE([BULGE]), parcel: PE([PARCEL]), opened: PE([OPENED]), dish: PE([DISH]), cat: PE(CATS), sparrow: PE(SPARROW),
  talk: PE(TALK, { ring: false }), breath: PE([BREATH], { ring: false }), snow: PE([SNOWLINE], { ring: false }),
  window: PE(WINDOWS), rain: PE(RAIN, { ring: false }), flakes: PE(FLAKES, { ring: false }), curtain: PE(CURTAIN), lamp: PE(LAMP),
  tableSH: PE([tableArt(92, false, 4)]), tableEH: PE([tableArt(60, false, 4)]),
  table: tableL, tableR, tableS: PE([tableArt(92, false), tableArt(92, true)]), tableE: PE([tableArt(60, false), tableArt(60, true)]),
  tableB: tableBL, tableBR,
  bench: PE([BENCH]), porch: PE([PORCH]),
  wall: PE([wallArt(40)]), wallW: PE([wallArt(60)]), pane: PE(PANES), sill: PE([SILL]), sillstack: PE(SILLSTACKS), door: PE(DOORS),
};
const things = lazyArt(ART);
// The small boy as he is carried: head and shoulders, one picture.
for (const w of WEARS) ART[`carried${w}`] = PE([sheetOf("boy", w)[P.sit]]);
const figArt = Object.fromEntries(Object.entries(FIGS).map(([k, n]) => [k, lazyArt({ [k]: PE(sheetOf(n, k.slice(n.length))) })]));
const spriteOf = (k) => (figArt[k] ? figArt[k]()[k] : things()[k]);

// ---- the plan (pure; the unit tests pin it down)
const smallOf = (ctx) => ctx.phase === "night" && ctx.rising === true;
// The day of the eight, from 1; 0 on the Seder day.
const dayOf = (ctx) => (ctx.part === "lead" ? 0 : Math.min(8, (ctx.dayIndex || 0) + 1));
// The scenes of this time of day, in their order (the first opens, the others follow or take turns).
function sceneOf(ctx) {
  const d = dayOf(ctx), ph = ctx.phase;
  if (smallOf(ctx) || ph === "dawn") return ["quiet"];
  if (!d) {
    if (ph === "morning") return ["clear"];
    if (ph === "afternoon") return ["set"];
    if (ph === "dusk") return ph === ctx.lastPhase ? ["arrive", "seder"] : ["arrive"];
    return ["seder"];
  }
  if (ph === "night") return ["quiet"];
  const quietDay = d >= 3 && d <= 7;
  if (ph === "morning") return quietDay ? ["breakfast", "sill"] : ["breakfast"];
  if (quietDay) return ["sill"];
  if (ph === "dusk") return ["breakfast"];
  return d === 2 ? ["bench"] : ["parcel", "bench"];
}
// "Then": the first is played once on the date, the last from then on; else in turn.
const pickScene = (list, n, seen) => (list[0] === "breakfast" && list[1] === "sill" ? list[seen ? 1 : 0] : list[0] === "arrive" ? list[Math.min(n, list.length - 1)] : list[n % list.length]);
// Who walks along the bottom of the screen where a scene has no card.
function walkOf(ctx) {
  const d = dayOf(ctx), ph = ctx.phase;
  if (smallOf(ctx) || ph === "dawn") return "sparrow";
  if (!d) return ph === "dusk" || ph === "night" ? "family" : "sparrow";
  if (ph === "night" || (d >= 3 && d <= 7)) return "sparrow";
  return d === 2 ? "children" : "parcel";
}
// Sheets on the sill: one lower each day, two on day 8; none on the Seder day.
const sheetsOn = (ctx) => { const d = dayOf(ctx); return d ? 10 - d : 0; };
const eightAt = (ctx) => dayOf(ctx) === 2;
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm" || f === "exceptional", snow = f === "snow";
  const hot = ctx.temperature >= 25;
  return {
    wet, snow, hot, storm: f === "storm" || f === "exceptional", windy: windOf(ctx) >= 2,
    frost: ctx.band === "freezing",
    wear: wet ? "h" : snow ? "s" : ctx.band === "freezing" || ctx.band === "cold" ? "c" : "",
    // a moon only under a clear sky; rain, snow and fog cover it, and the sunset with it
    sky: ctx.phase === "night" ? (f === "clear" || f === "partly" || f === "wind" ? 3 : 5)
      : wet || snow || f === "fog" ? 1 : ctx.phase === "dusk" ? 2 : ctx.phase === "dawn" ? 4 : f === "clear" || f === "partly" ? 0 : 1,
    glow: ctx.phase === "night" || f === "fog", lamp: ctx.phase === "night" || ctx.phase === "dusk",
  };
}
// The size of the room by its card's width: the long table, half of it, or its end.
const layoutOf = (w) => (w >= 300 ? "full" : w >= 220 ? "half" : w >= 170 ? "end" : null);

// ---- the stage
// art px from a figure's foot up to its mouth, in this pose
const mouthUp = (who, pose) => { const rows = figure(who, pose), r = rows.findIndex((q) => q.includes("M")); return rows.length - r; };
const STEP = 55; // px a second, walking
// A card for a stage w × h px: never the weather card while another will do.
function cardFor(run, w, h) {
  const own = ownCard(run), all = upperCards(DECOR.forDecor(run.owner), w, 0.85);
  const others = all.filter((c) => c.el !== own);
  return blankFirst(others.length ? others : all, { w, up: h })[0] || null;
}
// A card where a stage w × h art px stands without covering any text or control
// (a picture or a graph behind it may be covered), and where along it. → null: none.
function clearCard(run, w, h) {
  const own = ownCard(run), pw = w * 2, up = h * 2 - 2;
  for (const c of upperCards(DECOR.forDecor(run.owner), pw, 0.99)) {
    if (c.el === own || c.top - up < KEEP.y) continue;
    const heavy = Array.isArray(c.ink) ? { ...c, ink: c.ink.filter((q) => q.k >= 1) } : c;
    const lo = c.left, hi = c.left + c.width - pw, q = quietX(heavy, (lo + hi) / 2, pw, up, lo, hi);
    if (!q.cost) return { ...c, at: hi > lo ? (q.x - lo) / (hi - lo) : 0.5 };
  }
  return null;
}
// A stage of W × H art px on card c. → the stage, or null once it cannot be.
function stageOn(run, id, c, W, H, o = {}) {
  const items = new Map(), els = new Map();
  let box = null;
  const S = { W, H, items, id };
  const place = (k) => {
    const it = items.get(k), sp = spriteOf(it.s);
    if (it.on) {
      const h = items.get(it.on[0]);
      it.x = h.x + it.on[1] * (h.flip ? -1 : 1);
      it.y = h.y + it.on[2];
    }
    return { left: Math.round(it.x * 2 - sp.w / 2), top: Math.round((H - it.y) * 2 - sp.h), sp };
  };
  const paint = (k, ms = 0, ease = "linear") => {
    const el = els.get(k), it = items.get(k);
    if (!el || !it) return;
    const { left, top } = place(k);
    el.style.transition = ms ? `transform ${ms}ms ${ease}, opacity ${Math.min(ms, 450)}ms linear` : "none";
    el.style.transform = `translate(${left}px,${top}px)`;
    el.style.opacity = String(it.o);
    el.style.zIndex = String(it.z);
  };
  const make = (k) => {
    const it = items.get(k), { sp } = place(k), el = document.createElement("div");
    el.style.cssText = "position:absolute;left:0;top:0;";
    el.dataset.k = k;
    el.innerHTML = frameHtml(sp, it.f, 0, 0, { flip: it.flip });
    box.el.appendChild(el);
    els.set(k, el);
    paint(k);
    if (it.loop) run.loop(el.querySelector("img"), sp.w, it.loop, spriteOf(it.s).n);
    if (it.sway) el.firstChild.animate([{ rotate: "-2deg" }, { rotate: "2deg" }], { duration: 1500, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
    if (it.sway) el.firstChild.style.transformOrigin = "50% 100%";
  };
  S.put = (k, v) => {
    items.set(k, { f: 0, x: 0, y: 0, z: 5, o: 1, flip: false, ...v });
    if (els.has(k)) { els.get(k).remove(); els.delete(k); }
    if (box) make(k);
    return k;
  };
  S.set = (k, v, ms = 0, ease) => {
    const it = items.get(k);
    if (!it) return;
    if (v.s && v.s !== it.s) { Object.assign(it, v); S.put(k, it); return; }
    Object.assign(it, v);
    const el = els.get(k);
    if (el) {
      const sp = spriteOf(it.s);
      setFrame(el.firstChild, sp, it.f);
      el.firstChild.firstChild.style.transform = it.flip ? "scaleX(-1)" : "";
      paint(k, ms, ease);
    }
    const trail = (key) => { for (const [j, other] of items) if (other.on && other.on[0] === key) { paint(j, ms, ease); trail(j); } };
    trail(k);
  };
  S.pose = (k, name, flip) => S.set(k, flip == null ? { f: P[name] } : { f: P[name], flip });
  S.drop = (k) => { items.delete(k); const el = els.get(k); if (el) el.remove(); els.delete(k); };
  S.fade = (k, to, ms = 450) => { const it = items.get(k); if (!it) return; it.o = to; paint(k, ms); };
  S.dead = () => !S.d || S.d.dead || run.dead;
  S.wait = async (ms) => (await run.sleep(ms)) && !S.dead();
  // one-off pictures (talk marks, breath, crumbs, a flying sparrow)
  S.fx = (name, x, y, kf, ms, f = 0, flip = false) => {
    if (!box || S.dead()) return;
    const sp = spriteOf(name), el = frameEl(sp, f, x * 2 - sp.w / 2, (H - y) * 2 - sp.h, { flip });
    el.style.zIndex = "60";
    el.dataset.k = name;
    box.el.appendChild(el);
    run.fx(el, kf, { duration: ms, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  };
  S.talk = (k, dir = 1, off = 7) => {
    const it = items.get(k);
    if (it) S.fx("talk", it.x + dir * off, it.y + mouthUp(k, POSES[it.f]) - 2, [{ opacity: 0, transform: "translate(0,0)" }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 0, transform: `translate(${dir * 6}px,-4px)` }], 1100, 0, dir < 0);
  };
  S.breathe = (k, dir = 1) => { const it = items.get(k); if (it) S.fx("breath", it.x + dir * 8, it.y + 12, [{ opacity: 0, transform: "translate(0,0) scale(.6)" }, { opacity: 0.95, offset: 0.25 }, { opacity: 0, transform: `translate(${dir * 10}px,-7px) scale(1.15)` }], 1100); };
  S.crumbs = (x, y, n, blow = 0) => { for (let i = 0; i < n; i++) S.fx("crumb", x + (i - (n - 1) / 2) * 4, y, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${blow * 20 + (i - 1) * 3}px,${14 + i * 3}px)`, opacity: 1, offset: 0.8 }, { transform: `translate(${blow * 24 + (i - 1) * 3}px,${16 + i * 3}px)`, opacity: 0 }], 1200 + i * 150); };
  // a walk in side view: the legs cycle all the way; pre "c": arms forward, carrying
  S.walk = async (k, x, v = {}) => {
    const it = items.get(k), pre = v.pre || "w", rest = v.rest || (pre === "c" ? "ci" : "idle");
    if (!it) return false;
    const dist = Math.abs(x - it.x), ms = Math.max(200, (dist * 2 * 1000) / (v.speed || STEP)), flip = x < it.x;
    S.set(k, { flip, f: P[`${pre}0`] });
    const el = els.get(k);
    if (el) el.getBoundingClientRect();
    S.set(k, { x, ...(v.y != null ? { y: v.y } : {}) }, ms);
    let cold = 0;
    for (let t = 0, i = 0; t < ms; t += 140, i++) {
      if (!(await S.wait(Math.min(140, ms - t)))) return false;
      items.get(k).f = P[`${pre}${i % 4}`];
      const e = els.get(k);
      if (e) setFrame(e.firstChild, spriteOf(it.s), it.f);
      if (v.cold && ++cold % 9 === 2) S.breathe(k, flip ? -1 : 1);
    }
    S.set(k, { f: P[rest] });
    return true;
  };
  S.d = run.decorate({
    id, zone: "centre-top", at: o.at != null ? o.at : c.at != null ? c.at : 0.5, ...(c.at != null ? { slide: false } : {}), w: W * 2, h: H * 2, inset: 0, sink: 2,
    pick: (cards) => cards.filter((k) => k.el === c.el),
    draw(b) {
      box = b;
      els.clear();
      box.el.innerHTML = o.bg || "";
      for (const k of items.keys()) make(k);
    },
    grow: fadeIn, leave: fadeOut,
  });
  return S;
}
function clearStages(run) {
  for (const d of run.peStages || []) if (d && !d.dead) DECOR.retire(d);
  run.peStages = [];
}
function openStage(run, id, c, W, H, o) {
  const S = stageOn(run, id, c, W, H, o);
  (run.peStages = run.peStages || []).push(S.d);
  return S;
}

// ---- the room
const TABLE_Y = 0, BACK = 7, TY = 5; // the table's front on the card edge; seated figures' foot, behind it; things on it
const ROOM_H = 33, DAY_H = 36; // the evening table; a room with a door
// Seats by layout: who sits where (art x). The window stands at 1–19, left of every head.
const SEATS = {
  full: { w: 150, table: "table", tx: 75, stack: 74, plate: 89, water: 98, jug: 120, roots: 45, lamp: 82, seats: { friendm: 25, mother: 36, boy: 51, girl: 63, granny: 101, father: 110, friendw: 129, grandpa: 142 } },
  half: { w: 110, table: "tableS", tx: 62, stack: 53, plate: 66, water: 72, roots: 35, lamp: 59, seats: { boy: 30, girl: 43, granny: 80, grandpa: 101 } },
  end: { w: 84, table: "tableE", tx: 50, stack: 49, lamp: 49, seats: { boy: 29, grandpa: 71 } },
};
// The room itself: the wall's window with the weather in it, its curtain, the lamp.
function room(run, ctx, c, w, o = {}) {
  const wx = weatherOf(ctx), S = openStage(run, "room", c, w, o.h || DAY_H, {});
  const wxAt = 10;
  S.put("window", { s: "window", f: wx.sky + (wx.hot ? SKY_N : 0), x: wxAt, y: 0, z: 1 });
  if (wx.wet) S.put("rain", { s: "rain", x: wxAt, y: 9, z: 2, loop: wx.storm ? 240 : 420 });
  if (wx.snow) S.put("flakes", { s: "flakes", x: wxAt, y: 9, z: 2, loop: 900 });
  S.put("curtain", { s: "curtain", x: wxAt - 6, y: 11, z: 3, ...(wx.hot || wx.storm ? { loop: 900 } : {}) });
  if (o.lamp != null) {
    const lit = wx.lamp || o.lit;
    S.put("lamp", { s: "lamp", f: lit ? 1 : 0, x: o.lamp, y: 0, z: 4, sway: wx.storm });
  }
  return S;
}
const figureOn = (S, who, x, y, pose = "sit", v = {}) => S.put(who, { s: who, f: P[pose], x, y, z: 6, ...v });
const thing = (S, k, s, x, y, v = {}) => S.put(k, { s, x, y, z: 20, ...v });

// The laid table with who sits at it.
function laidTable(S, L, people, o = {}) {
  putTable(S, "table", L.table, L.tx, 1, 10);
  for (const who of people) figureOn(S, who, L.seats[who], who === "girl" || who === "boy" ? BACK + 1 : BACK, "sit");
  for (const who of people) thing(S, `cup-${who}`, "cup", L.seats[who] + 3, TY, { z: 12 });
  if (o.seder) {
    thing(S, "stack", "stack", L.stack, TY);
    thing(S, "plate", "plate", L.plate != null ? L.plate : L.stack + 14, TY - 1, { z: 19 });
    thing(S, "water", "water", L.water != null ? L.water : L.stack + 24, TY - 1, { z: 19 });
    if (L.roots) thing(S, "roots", "roots", L.roots, TY - 1, { z: 11 });
    if (L.jug) thing(S, "jug", "jug", L.jug, TY, { z: 11 });
  }
}

// ---- the Seder table
async function seder(run, ctx, c, kind) {
  const L = SEATS[kind], people = Object.keys(L.seats), S = room(run, ctx, c, L.w, { lamp: L.lamp, lit: true, h: ROOM_H });
  laidTable(S, L, people, { seder: true });
  const has = (w) => people.includes(w), gp = L.seats.grandpa;
  const others = people.filter((w) => w !== "grandpa" && w !== "boy");
  const face = (w) => S.pose(w, L.seats[w] < gp ? "lookR" : "lookL");
  // he gets up on his chair: taller than anybody at the table
  const climb = async () => {
    S.pose("boy", "up");
    S.set("boy", { y: BACK }, 250);
    if (!(await S.wait(700))) return false;
    S.pose("boy", "upTalk", false);
    S.talk("boy", -1, L.seats.boy > 45 ? 7 : 6);
    return S.wait(900);
  };
  const tell = async (n) => {
    S.pose("grandpa", "openTalk");
    others.forEach(face);
    for (let i = 0; i < n; i++) {
      S.talk("grandpa", 1);
      if (!(await S.wait(700))) return false;
      S.pose("grandpa", "open");
      if (!(await S.wait(500))) return false;
      S.pose("grandpa", "openTalk");
    }
    return true;
  };
  if (!(await S.wait(2600))) return;
  // the small boy climbs onto his chair and asks
  if (!(await climb())) return;
  S.pose("boy", "up");
  // the grandfather tells, everybody turned to him
  if (!(await tell(4))) return;
  S.pose("grandpa", "open");
  // the girl lifts the top sheet and snaps it
  if (has("girl")) {
    const gx = L.seats.girl, bx = L.seats.boy;
    S.pose("girl", "hold");
    S.set("stack", { f: 1 });
    thing(S, "lifted", "sheetHeld", L.stack, 11, { z: 30 });
    if (!(await S.wait(150))) return;
    S.set("lifted", { x: gx, y: TY }, 900, "ease-in-out");
    if (!(await S.wait(1500))) return;
    S.drop("lifted");
    thing(S, "halfL", "halfHeld", gx - 3, TY, { z: 30 });
    thing(S, "halfR", "halfHeld", gx + 3, TY, { f: 1, z: 30 });
    S.set("halfL", { x: gx - 5 }, 300);
    S.set("halfR", { x: gx + 5 }, 300);
    S.crumbs(gx, 10, 3);
    if (!(await S.wait(1600))) return;
    // half for her brother: both hold it a moment
    S.pose("boy", "hold");
    S.set("boy", { y: BACK }, 300);
    S.set("halfL", { x: (gx + bx) / 2, y: TY + 1 }, 700, "ease-in-out");
    if (!(await S.wait(1400))) return;
    S.set("halfL", { x: bx + 1, y: TY }, 700, "ease-in-out");
    if (!(await S.wait(900))) return;
    // and they lay the halves down before them
    for (const [k, x] of [["halfL", bx], ["halfR", gx + 1]]) { S.drop(k); thing(S, k, "flatHalf", x, TY, { z: 13 }); }
    S.pose("boy", "sit");
    face("girl");
  }
  // the grandmother passes the bowl of eggs along, hand to hand
  if (has("granny")) {
    const by = (a, b) => L.seats[a] - L.seats[b];
    const right = people.filter((w) => w !== "grandpa" && L.seats[w] > L.seats.granny).sort(by).concat("grandpa");
    const left = people.filter((w) => L.seats[w] < L.seats.granny).sort(by).reverse();
    const order = ["granny", ...right, ...right.slice(0, -1).reverse(), "granny", ...left];
    thing(S, "bowl", "bowl", L.seats.granny, TY, { z: 40, o: 0 });
    S.fade("bowl", 1);
    S.pose("granny", "reach");
    if (!(await S.wait(600))) return;
    let last = "granny", n = 0;
    const taken = new Set();
    for (const who of order) {
      if (who !== last) {
        S.pose(who, "reach");
        S.set("bowl", { x: L.seats[who], y: TY }, 450, "ease-in-out");
        if (!(await S.wait(500))) return;
        S.pose(last, "sit");
        face(last);
        last = who;
      }
      if (taken.has(who)) continue;
      taken.add(who);
      thing(S, `egg-${who}`, "egg", L.seats[who] - 1, TY + 5, { z: 41 });
      S.set(`egg-${who}`, { x: L.seats[who] - 3, y: TY }, 400);
      if (++n === 4) S.set("bowl", { f: 1 });
      if (!(await S.wait(400))) return;
    }
    // it stays on the table, beside the last of them
    S.set("bowl", { x: L.seats[last] + 6, y: TY, f: 2, z: 11 }, 500);
    S.pose(last, "sit");
    if (!(await S.wait(700))) return;
  } else if (!(await S.wait(2500))) return;
  // he asks again; everybody laughs, the grandfather opens his hand again
  if (has("boy")) { if (!(await climb())) return; S.pose("boy", "up"); }
  const all = [...others, "grandpa", ...(has("boy") ? ["boy"] : [])];
  for (const w of all) S.pose(w, "laugh");
  S.set("boy", { y: BACK + 1 });
  for (let i = 0; i < 5; i++) {
    for (const w of all) S.set(w, { y: BACK + (i % 2 ? 0 : 1) }, 200);
    if (!(await S.wait(350))) return;
  }
  for (const w of all) if (w !== "grandpa") face(w);
  S.set("grandpa", { y: BACK });
  S.set("boy", { y: BACK + 1 });
  if (!(await tell(3))) return;
  await S.wait(900);
}

// ---- the morning the bread leaves the room
const DOOR_X = (w) => w - 11;
function roomDoor(S, w) { thing(S, "door", "door", DOOR_X(w), 2, { z: 2 }); }
async function clearRoom(run, ctx, c, kind) {
  const full = kind === "full", w = full ? 150 : kind === "half" ? 110 : 88;
  const S = room(run, ctx, c, w, {});
  roomDoor(S, w);
  const tx = full ? 68 : kind === "half" ? 52 : 50, UP = 4; // the table stands on longer legs here: there is room to look under it
  putTable(S, "table", full ? "tableSH" : "tableEH", tx, 0, 10);
  const tw = full ? 92 : 60, end = tx + tw / 2;
  const gx = tx - (full ? 20 : 8), under = tx - tw / 2 + 16;
  figureOn(S, "girl", gx + 14, BACK + UP, "sweep");
  figureOn(S, "boy", under, 0, "peek", { z: 9 });
  figureOn(S, "mother", end + 4, 1, "idle", { z: 9, flip: true });
  thing(S, "basket", "basket", end - 9, TY + UP);
  thing(S, "brush", "brush", 0, 0, { on: ["girl", 3, -2], z: 25 });
  for (let i = 0; i < 3; i++) thing(S, `crumbs${i}`, "crumbs", gx + 2 + i * 6, TY + UP + 1 - (i % 2), { z: 21 });
  // the girl brushes the crumbs along into her other hand
  for (let i = 0; i < 6; i++) {
    const x = gx + 14 - i * 2.4;
    S.set("girl", { x }, 300);
    for (let k = 0; k < 3; k++) { const m = S.items.get(`crumbs${k}`); if (m && m.x > x - 3) S.set(`crumbs${k}`, { x: x - 3 }, 300); }
    if (!(await S.wait(420))) return;
    S.set("girl", { x: x + 3 }, 250);
    S.pose("boy", i % 2 ? "peek2" : "peek");
    if (!(await S.wait(300))) return;
  }
  for (let k = 0; k < 3; k++) S.set(`crumbs${k}`, { on: ["girl", -9, 1] }, 500);
  if (!(await S.wait(550))) return;
  S.drop("crumbs1"); S.drop("crumbs2");
  S.set("crumbs0", { s: "heap", z: 26 });
  if (!(await S.wait(500))) return;
  // the mother takes up the basket in both hands and carries it out
  S.pose("mother", "ci", true);
  S.set("basket", { x: end - 2, y: TY + UP }, 500);
  if (!(await S.wait(700))) return;
  S.set("basket", { on: ["mother", 9, 8], z: 35 }, 300);
  S.set("mother", { z: 34 });
  if (!(await S.wait(600))) return;
  S.set("door", { f: 1 });
  S.set("mother", { y: 2 });
  if (!(await S.walk("mother", DOOR_X(w) - 6, { pre: "c", speed: 32 }))) return;
  if (!(await S.wait(400))) return;
  S.fade("mother", 0, 600);
  S.fade("basket", 0, 600);
  if (!(await S.wait(900))) return;
  S.set("door", { f: 0 });
  // she lifts her hand and shows what is in it; he looks under the table once more
  S.pose("girl", "show");
  S.set("crumbs0", { on: ["girl", -9, 4] }, 250);
  for (let i = 0; i < 4; i++) {
    S.pose("boy", i % 2 ? "peek2" : "peek");
    if (!(await S.wait(600))) return;
  }
}

// ---- the table is laid
async function setRoom(run, ctx, c, kind) {
  const w = kind === "full" ? 150 : kind === "half" ? 110 : 88, tw = kind === "full" ? 92 : 60;
  const S = room(run, ctx, c, w, {});
  roomDoor(S, w);
  const tx = kind === "full" ? 68 : kind === "half" ? 52 : 50, x0 = tx - tw / 2;
  const name = kind === "full" ? "tableS" : "tableE";
  putTable(S, "table", name, tx, 0, 10);
  putTable(S, "cloth", name, tx, 1, 11);
  // n of the whole cloth is unrolled; with two halves the second starts where the first ends
  const clip = (n, ms) => {
    const keys = WIDE[name] ? ["cloth", "clothR"] : ["cloth"];
    keys.forEach((k, i) => {
      const part = Math.max(0, Math.min(1, n * keys.length - i)), it = S.items.get(k);
      const el = S.d && !S.d.dead && [...S.d.boxes.values()][0]?.el.querySelector(`[data-k="${k}"]`);
      it.clip = part;
      if (el) { el.firstChild.style.transition = `clip-path ${ms / keys.length}ms linear ${(i * ms) / keys.length}ms`; el.firstChild.style.clipPath = `inset(0 ${(1 - part) * 100}% 0 0)`; }
    });
  };
  clip(0.06, 0);
  figureOn(S, "granny", x0 + 6, BACK, "reach", { z: 8 });
  if (!(await S.wait(900))) return;
  // the grandmother spreads the white cloth, her hands at its edge
  clip(1, 2600);
  S.set("granny", { x: x0 + tw - 10 }, 2600);
  if (!(await S.wait(3100))) return;
  S.pose("granny", "sit");
  S.set("granny", { x: x0 + tw - 7 }, 300);
  // the girl sets the cups along the table, counting
  const places = kind === "full" ? [14, 30, 46, 62, 78] : [10, 24, 44];
  figureOn(S, "girl", x0 + places[0] - 6, BACK, "reach", { z: 9 });
  S.set("girl", { o: 0 });
  S.fade("girl", 1);
  for (const [i, p] of places.entries()) {
    const x = x0 + p;
    thing(S, `cup${i}`, "cup", x, TY + 3, { z: 30, o: 0 });
    S.set("girl", { x: x - 2 }, 450);
    S.set(`cup${i}`, { on: ["girl", 2, 0] });
    S.fade(`cup${i}`, 1, 200);
    if (!(await S.wait(520))) return;
    delete S.items.get(`cup${i}`).on;
    S.set(`cup${i}`, { y: TY }, 220);
    S.pose("girl", "sitTalk");
    S.talk("girl", -1);
    if (!(await S.wait(450))) return;
    S.pose("girl", "reach");
  }
  S.pose("girl", "sit");
  // girl and grandmother move up to the far end, so the way in from the door is free
  const small = kind !== "full";
  S.set("girl", { x: x0 + (small ? 8 : 12) }, 700);
  if (!(await S.wait(450))) return;
  S.set("granny", { x: x0 + (small ? 21 : 30) }, 800);
  if (!(await S.wait(850))) return;
  // the father carries the stack of flat bread in, in both hands
  S.set("door", { f: 1 });
  figureOn(S, "father", DOOR_X(w), 2, "ci", { flip: true, o: 0, z: 13 });
  thing(S, "stack", "stackHeld", 0, 0, { on: ["father", 9, 5], z: 36, o: 0 });
  S.fade("father", 1);
  S.fade("stack", 1);
  if (!(await S.wait(600))) return;
  S.set("door", { f: 0 });
  S.set("father", { z: 9 });
  if (!(await S.walk("father", tx + (small ? 12 : 18), { pre: "c", speed: 40, y: 2 }))) return;
  delete S.items.get("stack").on;
  S.set("stack", { x: tx, y: TY }, 700, "ease-in-out");
  if (!(await S.wait(900))) return;
  S.set("stack", { s: "stack" });
  S.pose("father", "idle", false);
  await S.wait(1800);
}

// ---- the morning and supper table
// eight sit on day 2; on the other days the four sit closer to the basket
const BFAST = { full: { w: 150, table: "tableB", tx: 73, basket: 105, seats: { friendm: 27, friendw: 40, grandpa: 53, girl: 66, boy: 79, father: 92, granny: 105, mother: 118 }, four: { girl: 50, boy: 66, father: 84, mother: 112 }, basket4: 98 },
  half: { w: 110, table: "tableS", tx: 62, basket: 73, seats: { girl: 28, boy: 42, father: 56, mother: 90 } },
  end: { w: 88, table: "tableE", tx: 50, basket: 49, seats: { boy: 27, father: 40, mother: 66 } } };
async function breakfast(run, ctx, c, kind) {
  const B = BFAST[kind], eight = eightAt(ctx) && kind === "full";
  const S = room(run, ctx, c, B.w, {});
  roomDoor(S, B.w);
  const seats = !eight && B.four ? B.four : B.seats, bx = !eight && B.basket4 ? B.basket4 : B.basket;
  const people = Object.keys(seats);
  putTable(S, "table", B.table, B.tx, 1, 10);
  for (const who of people) { figureOn(S, who, seats[who], who === "girl" || who === "boy" ? BACK + 1 : BACK, "sit"); thing(S, `cup-${who}`, "cup", seats[who] + 3, TY, { z: 12 }); }
  if (eight && weatherOf(ctx).hot) S.set("window", { f: weatherOf(ctx).sky + SKY_N });
  const fx = seats.father;
  thing(S, "basket", "basket", bx, TY - 1, { f: 1, z: 15 });
  const kids = people.filter((k) => k === "girl" || k === "boy");
  if (!(await S.wait(1200))) return;
  // the father takes a sheet, lays it before him and spreads it
  S.pose("father", "hold");
  thing(S, "sheet", "sheetHeld", bx, TY + 6, { z: 30, o: 0 });
  S.fade("sheet", 1, 200);
  S.set("sheet", { x: fx, y: TY + 1 }, 800, "ease-in-out");
  if (!(await S.wait(1200))) return;
  S.drop("sheet");
  thing(S, "sheet", "flat", fx, TY - 1, { z: 30 });
  S.pose("father", "reach");
  thing(S, "knife", "knife", fx + 4, TY + 1, { z: 31 });
  for (let i = 0; i < 6; i++) {
    S.set("knife", { x: fx + (i % 2 ? -2 : 4) }, 300);
    if (!(await S.wait(320))) return;
  }
  // it cracks in two
  S.drop("sheet");
  S.set("knife", { x: fx + 11, y: TY - 1 }, 300);
  S.pose("father", "hold");
  thing(S, "halfL", "halfHeld", fx - 3, TY + 1, { z: 30 });
  thing(S, "halfR", "halfHeld", fx + 3, TY + 1, { f: 1, z: 30 });
  S.set("halfL", { x: fx - 5 }, 250);
  S.set("halfR", { x: fx + 5 }, 250);
  S.crumbs(fx, 9, 3);
  if (!(await S.wait(900))) return;
  // he looks at the two halves and eats both
  for (const k of ["halfL", "halfR"]) {
    S.set(k, { y: TY + 4 }, 300);
    if (!(await S.wait(800))) return;
    S.set(k, { y: TY + 1 }, 300);
    if (!(await S.wait(300))) return;
  }
  for (const k of ["halfL", "halfR"]) {
    S.set(k, { x: fx + (k === "halfL" ? -3 : 3), y: TY + 5 }, 500);
    if (!(await S.wait(800))) return;
    S.fade(k, 0, 250);
    for (const w of kids) S.pose(w, "laugh");
    if (!(await S.wait(500))) return;
  }
  S.pose("father", "sit");
  S.fade("knife", 0, 400);
  for (let i = 0; i < 6; i++) {
    for (const w of kids) S.set(w, { y: BACK + (i % 2 ? 1 : 2) }, 200);
    if (!(await S.wait(320))) return;
  }
  for (const w of kids) { S.pose(w, "sit"); S.set(w, { y: BACK + 1 }); }
  if (dayOf(ctx) === 8 && ctx.phase === "dusk") return emptyBasket(S, B, seats, bx);
  await S.wait(1500);
}
// Day 8 at supper: the last sheets go from hand to hand, and the mother sets the empty basket by the door.
async function emptyBasket(S, B, seats, bx) {
  const line = ["father", "boy", "girl"].filter((k) => k in seats);
  for (let n = line.length; n > 0; n--) {
    const k = `last${n}`;
    thing(S, k, "sheetHeld", bx, TY + 6, { z: 30 });
    for (const who of line.slice(0, n)) {
      S.pose(who, "hold");
      S.set(k, { x: seats[who], y: TY + 1 }, 400, "ease-in-out");
      if (!(await S.wait(450))) return;
    }
    const who = line[n - 1];
    S.drop(k);
    thing(S, k, "flat", seats[who] - 3, TY, { z: 11 });
    for (const w of line.slice(0, n)) S.pose(w, "sit");
  }
  S.set("basket", { f: 2 });
  if (!(await S.wait(900))) return;
  const mx = seats.mother;
  // she takes it, gets up with it and carries it to the door
  S.pose("mother", "reach");
  S.set("basket", { x: mx - 11 }, 500, "ease-in-out");
  if (!(await S.wait(700))) return;
  S.pose("mother", "ci");
  S.set("mother", { y: 2, z: 34 }, 500);
  S.set("basket", { on: ["mother", 9, 8], z: 35 }, 500);
  if (!(await S.wait(900))) return;
  if (!(await S.walk("mother", B.w - 30, { pre: "c", speed: 30 }))) return;
  S.pose("mother", "crouch");
  S.set("basket", { on: ["mother", 10, 0] }, 600);
  if (!(await S.wait(800))) return;
  delete S.items.get("basket").on;
  S.set("basket", { x: DOOR_X(B.w) - 8, y: 0, z: 36 }, 300);
  if (!(await S.wait(600))) return;
  S.pose("mother", "idle");
  S.set("mother", { x: B.w - 34 }, 400);
  await S.wait(3000);
}

// ---- outside: the house
const glowAt = (x, y, H, size = 46) => `<div style="position:absolute;left:0;top:0;">${steadyGlowHtml(size, x * 2, (H - y) * 2, { opacity: 0.8 })}</div>`;
// The window with the sill on a wall, centred on x: the cat and the stack are inside the pane.
function houseWindow(S, ctx, x, lit) {
  const w = weatherOf(ctx);
  thing(S, "pane", "pane", x, 9, { f: lit ? 1 : 0, z: 3 });
  thing(S, "sill", "sill", x, 7, { z: 8 });
  if (w.snow) thing(S, "snow", "snow", x, 9, { z: 9 });
}
async function houseScene(run, ctx, c, scene) {
  const w = weatherOf(ctx), night = scene === "quiet", lit = night || ctx.phase === "dusk", H = 50;
  const S = openStage(run, "house", c, 44, H, { bg: w.glow ? glowAt(22, 22, H, 90) : "" });
  thing(S, "wall", "wall", 22, 0, { z: 1 });
  houseWindow(S, ctx, 22, lit);
  const n = sheetsOn(ctx);
  if (n) thing(S, "stack", "sillstack", 15, 11, { f: n, z: 6 });
  thing(S, "curtain", "curtain", 11, 13, { z: 5, ...(w.hot || w.storm ? { loop: 900 } : {}) });
  if (night) {
    thing(S, "cat", "cat", 31, 11, { z: 6 });
    if (!(await S.wait(3200))) return;
    S.set("cat", { f: 1 });
    if (!(await S.wait(1600))) return;
    S.set("cat", { f: 0 });
    await S.wait(5200);
    return;
  }
  if (!(await S.wait(2000))) return;
  // a sparrow lands on the outer sill, looks in and flies off
  thing(S, "bird", "sparrow", 39, 40, { f: 2, z: 30, flip: true, o: 0 });
  S.fade("bird", 1, 300);
  for (const [i, [x, y]] of [[37, 28], [34, 17], [31, 9]].entries()) {
    S.set("bird", { x, y, f: i % 2 ? 2 : 3 }, 300);
    if (!(await S.wait(300))) return;
  }
  S.set("bird", { f: 0 });
  if (!(await S.wait(1300))) return;
  S.set("bird", { f: 1 });
  if (!(await S.wait(400))) return;
  S.set("bird", { f: 0, x: 28 }, 250);
  if (!(await S.wait(2200))) return;
  for (const [i, [x, y]] of [[32, 20], [36, 32], [39, 42]].entries()) {
    S.set("bird", { x, y, f: i % 2 ? 2 : 3, flip: false }, 300);
    if (!(await S.wait(300))) return;
  }
  S.fade("bird", 0, 300);
  await S.wait(2500);
}
// ---- two friends at the door
async function arrive(run, ctx, c) {
  const wx = weatherOf(ctx), W = 85, H = 50;
  const doorX = W - 14, winX = W - 42;
  const S = openStage(run, "house", c, W, H, { bg: wx.glow ? glowAt(doorX - 10, 16, H, 110) : "" });
  thing(S, "wall", "wallW", W - 30, 0, { z: 1 });
  thing(S, "pane", "pane", winX, 9, { f: 1, z: 2 });
  thing(S, "door", "door", doorX, 0, { z: 3 });
  const v = wx.wear;
  const guest = (k, who, x) => S.put(k, { s: `${who}${v}`, f: P.ci, x, y: 0, z: 8, o: 0 });
  guest("friendw", "friendw", 30);
  guest("friendm", "friendm", 6);
  thing(S, "dish", "dish", 0, 0, { on: ["friendm", 9, 7], z: 12, o: 0 });
  thing(S, "steam", "steam", 0, 0, { on: ["dish", 0, 10], z: 13, o: 0, loop: 500 });
  S.pose("friendw", "idle");
  const pot = (to) => { S.fade("dish", to); S.fade("steam", to); };
  S.fade("friendw", 1); S.fade("friendm", 1); pot(1);
  if (!(await S.wait(700))) return;
  const fx = doorX - 19;
  const ms = Math.max(1500, fx - 30);
  const speed = Math.min(90, Math.max(STEP, ((fx - 30) * 2 * 1000) / Math.min(ms * 60, 7000)));
  const cold = wx.frost;
  const both = await Promise.all([S.walk("friendw", fx, { speed, cold }), S.walk("friendm", fx - 24, { pre: "c", speed, cold })]);
  if (both.includes(false)) return;
  S.set("door", { f: 1 });
  figureOn(S, "father", doorX, 0, "idle", { flip: true, o: 0, z: 6 });
  S.fade("father", 1);
  if (!(await S.wait(600))) return;
  // the father and a guest shake hands, both hands clasped
  const shake = async (who) => {
    S.set("father", { x: fx + 16 }, 500);
    if (!(await S.wait(500))) return false;
    S.pose(who, "give", false);
    S.pose("father", "give", true);
    for (let i = 0; i < 6; i++) {
      S.set(who, { y: i % 2 }, 150); S.set("father", { y: i % 2 }, 150);
      if (cold && i % 3 === 0) S.breathe(who, 1);
      if (!(await S.wait(300))) return false;
    }
    S.set(who, { y: 0 }); S.set("father", { y: 0 });
    return true;
  };
  const goIn = async (who, o = {}) => {
    if (!(await S.walk(who, doorX, { speed: 45, ...o }))) return false;
    S.fade(who, 0, 500);
    return true;
  };
  if (!(await shake("friendw"))) return;
  // he gives her the dish, both holding it a moment
  S.pose("friendw", "ci", true);
  delete S.items.get("dish").on;
  S.set("dish", { x: fx - 12, y: 7 }, 500);
  if (!(await S.wait(900))) return;
  S.set("dish", { on: ["friendw", 9, 7] }, 300);
  S.pose("friendm", "idle");
  if (!(await S.wait(400))) return;
  S.pose("friendw", "ci", false);
  S.set("dish", {}, 200);
  // the father leads her in and comes out again for her husband
  S.pose("father", "idle", false);
  if (!(await goIn("father"))) return;
  if (!(await goIn("friendw", { pre: "c", cold }))) return;
  pot(0);
  if (!(await S.wait(600))) return;
  S.set("father", { flip: true });
  S.fade("father", 1);
  const out = S.walk("father", fx + 16, { speed: 45 });
  if (!(await S.walk("friendm", fx, { speed: 45, cold }))) return;
  if (!(await out)) return;
  if (!(await shake("friendm"))) return;
  S.pose("father", "idle", false);
  if (!(await goIn("father"))) return;
  if (!(await goIn("friendm", { cold }))) return;
  if (!(await S.wait(700))) return;
  S.set("door", { f: 0 });
  await S.wait(2500);
}
// ---- two children on a bench
async function bench(run, ctx, c) {
  const wx = weatherOf(ctx), W = 66, H = 46;
  const S = openStage(run, "bench", c, W, H, { bg: wx.glow ? glowAt(32, 14, H, 100) : "" });
  if (wx.wet) thing(S, "porch", "porch", 32, 0, { z: 2 });
  thing(S, "bench", "bench", 32, 0, { z: 5 });
  const v = wx.wear;
  S.put("girl", { s: `girl${v}`, f: P.benchHold, x: 21, y: 2, z: 8 });
  S.put("boy", { s: `boy${v}`, f: P.benchHold, x: 40, y: 2, z: 8 });
  thing(S, "sg", "kidSheet", 21, 6, { z: 12 });
  thing(S, "sb", "kidSheet", 40, 5, { z: 12 });
  if (!(await S.wait(2200))) return;
  if (wx.frost) { S.breathe("girl", 1); S.breathe("boy", -1); }
  S.drop("sb");
  thing(S, "hl", "kidHalf", 38, 5, { z: 12 });
  thing(S, "hr", "kidHalf", 42, 5, { f: 1, z: 12 });
  S.set("hl", { x: 37 }, 250); S.set("hr", { x: 43 }, 250);
  const blow = wx.windy ? 1 : 0;
  S.crumbs(40, 6, 3, blow);
  if (!(await S.wait(900))) return;
  const cx = blow ? 54 : 40;
  thing(S, "fallen", "crumbs", cx, 0, { z: 13 });
  // two sparrows come down and take them
  for (const [i, k] of ["b1", "b2"].entries()) {
    const from = i ? 64 : 2, to = cx + (i ? 7 : -7);
    thing(S, k, "sparrow", from, 30, { f: 2, z: 30, flip: !!i, o: 0 });
    S.fade(k, 1, 300);
    S.set(k, { x: (from + to) / 2, y: 14, f: 3 }, 400);
    if (!(await S.wait(400))) return;
    S.set(k, { x: to, y: 0, f: 2 }, 400);
    if (!(await S.wait(450))) return;
    S.set(k, { f: 0 });
  }
  for (let i = 0; i < 12; i++) {
    S.set("b1", { f: i % 2 }); S.set("b2", { f: (i + 1) % 2 });
    if (blow && i % 4 === 3) { S.set("fallen", { x: cx + Math.min(6, i) }, 300); S.set("b1", { x: cx - 7 + Math.min(6, i) }, 300); S.set("b2", { x: Math.min(63, cx + 7 + i / 2) }, 300); }
    if (i === 5) S.fade("fallen", 0, 1500);
    if (wx.frost && i % 4 === 1) { S.breathe("girl", 1); S.breathe("boy", -1); }
    if (!(await S.wait(450))) return;
  }
  await S.wait(800);
}
// ---- the parcel for the grandparents
const OUT = (who, w) => spriteOf(`${who}${w}`);
const breathing = (run, el, cold) => {
  if (!cold) return;
  let n = 0;
  follow(run, el, (pos, e) => {
    if (!shown(e) || ++n % 11 !== 3) return;
    const sp = spriteOf("breath"), b = frameEl(sp, 0, pos.x + pos.d * 14 - sp.w / 2, pos.top + 24);
    run.stage.appendChild(b);
    run.fx(b, [{ opacity: 0, transform: "translate(0,0)" }, { opacity: 0.95, offset: 0.25 }, { opacity: 0, transform: `translate(${pos.d * 44}px,-6px)` }], { duration: 1100, fill: "both" }).finished.then(() => b.remove(), () => b.remove());
  }, 120);
};
const childDress = (run, wx) => (el) => { if (wx.glow) run.glow(el, 70, 23, 36); breathing(run, el, wx.frost); };
// px on a painted figure (46 × 56 and its ring) for a thing held before it.
const HELD = { girl: [24, 34], boy: [25, 40], granny: [22, 30] }, KID_HELD = { girl: [21, 36], boy: [20, 37] };
const holdOn = (run, el, name, who, dx = 0) => { const sp = spriteOf(name), [x, y] = (name === "kidSheet" && KID_HELD[who]) || HELD[who]; return run.wear(el, sp, x + dx + 10 - sp.w / 2, y, name); };
// a child's sheet is held at the chest; eating, it goes up to the mouth and down again
const eat = (run, el) => run.fx(el, [{ translate: "0 0" }, { translate: "0 0", offset: 0.45 }, { translate: "0 -5px", offset: 0.6 }, { translate: "0 -5px", offset: 0.8 }, { translate: "0 0" }], { duration: 2400, iterations: Infinity });
async function parcel(run, ctx, c) {
  const wx = weatherOf(ctx), H = 44;
  const S = openStage(run, "house", c, 30, H, { at: 0.75, bg: wx.glow ? glowAt(15, 16, H, 90) : "" });
  thing(S, "wall", "wall", 15, 0, { z: 1, s: "wall" });
  thing(S, "door", "door", 15, 0, { z: 2 });
  if (!(await run.sleep(700)) || S.dead()) return;
  const box = [...S.d.boxes.values()][0];
  if (!box) return walkAlong(run, ctx);
  const side = run.peSide, doorPx = box.x + box.w / 2, w = wx.wear, speed = wx.storm ? STEP * LOOKS.HURRY : STEP;
  const V = routeToCard(run, c.el, side);
  if (!V) return walkAlong(run, ctx);
  const legs = V.legs, k = V.k;
  await castPass(run, { side, legs, speed, cycle: 520, stand: P.idle }, async (C) => {
    const dir = legDir(legs[k]), L = (legs[k] = stretchLeg(legs[k], doorPx - dir * 38, doorPx + dir * 38, 6)), at = onLeg(L, doorPx);
    const girl = C.actor(OUT("girl", w), "girl", { dress: childDress(run, wx) }), boy = C.actor(OUT("boy", w), "boy", { dress: childDress(run, wx) });
    girl.carry = [P.c0, P.c2]; boy.still = null;
    // under her coat while it rains; in both hands else
    let held = wx.wet ? null : holdOn(run, girl.el, "parcel", "girl");
    const bulge = wx.wet ? holdOn(run, girl.el, "bulge", "girl") : null;
    const walkCycle = (a, carrying) => ({ walk: (m, g, x) => { a.carry = carrying ? P.c0 : null; return C.walk(a, g, x); } });
    // she stops past the door, he before it: the grandmother comes out between them and nobody has to pass anybody
    const gx = onLeg(L, at + dir * 36), bx = onLeg(L, at - dir * 36);
    const both = await Promise.all([
      walkRoute(C, legs, { a: girl }, k, gx, walkCycle(girl, true)),
      C.wait(900).then((ok) => ok && walkRoute(C, legs, { a: boy }, k, bx, walkCycle(boy, false))),
    ]);
    if (!both.every(Boolean)) return;
    C.pose(girl, P.ci, -dir); C.pose(boy, P.idle, dir);
    S.set("door", { f: 1 });
    const gran = C.actor(OUT("granny", ""), "granny", { dress: childDress(run, { ...wx, frost: false }) });
    C.place(gran, at, L.y, dir);
    C.pose(gran, P.idle, dir);
    gran.el.style.opacity = "0";
    if (!(await C.move(gran.el, [{ opacity: 0 }, { opacity: 1 }], 600)) && C.halted) return;
    gran.el.style.opacity = "1";
    if (!held) {
      // the parcel comes out from under her coat
      held = holdOn(run, girl.el, "parcel", "girl");
      run.fx(held, [{ scale: "0.4" }, { scale: "1" }], { duration: 700, fill: "both" });
      if (!(await C.wait(500))) return;
      run.fx(bulge, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "both" });
      if (!(await C.wait(700))) return;
    }
    // both hold the parcel a moment, then the grandmother has it
    C.pose(gran, P.ci, dir);
    if (!(await C.walk(gran, L, onLeg(L, gx - dir * 32)))) return;
    C.pose(gran, P.ci, dir);
    if (!(await C.wait(900))) return;
    held.remove();
    let mine = holdOn(run, gran.el, "parcel", "granny");
    C.pose(girl, P.idle, -dir);
    if (!(await C.wait(1200))) return;
    // she unties it on the spot: flat sheets
    mine.remove();
    mine = holdOn(run, gran.el, "opened", "granny");
    if (!(await C.wait(1800))) return;
    for (const [a, who, d] of [[girl, "girl", dir], [boy, "boy", -dir]]) {
      C.pose(a, P.ci, -d);
      if (!(await C.walk(gran, L, onLeg(L, a.x - d * 32)))) return;
      C.pose(gran, P.ci, d);
      const sheet = holdOn(run, gran.el, "kidSheet", "granny", 4);
      if (!(await C.wait(700))) return;
      sheet.remove();
      holdOn(run, a.el, "kidSheet", who);
      if (!(await C.wait(800))) return;
    }
    mine.remove();
    C.pose(gran, P.idle, dir);
    if (!(await C.walk(gran, L, at))) return;
    C.pose(girl, P.idle, dir);
    if (!(await C.move(gran.el, [{ opacity: 1 }, { opacity: 0 }], 600))) return;
    gran.el.style.opacity = "0";
    S.set("door", { f: 0 });
    girl.carry = P.c0; boy.carry = P.c0;
    C.pose(girl, P.ci, dir);
    const end = legs.length - 1, last = legs[end];
    await Promise.all([[girl, 0], [boy, 700]].map(([a, lag]) => C.wait(lag).then((ok) => ok && walkOff(C, legs, { a, g: k }, { walk: (m, g, x) => C.walk(a, g, x) }))));
  });
}
// ---- along the bottom of the screen, where no card will do
async function walkAlong(run, ctx) {
  const wx = weatherOf(ctx), kind = walkOf(ctx), side = run.peSide, w = wx.wear;
  const speed = Math.min(110, Math.max(STEP, (innerWidth + 200) / 22)) * (wx.storm ? LOOKS.HURRY : 1);
  await castPass(run, { side, legs: null, speed, cycle: 520, stand: P.idle }, async (C) => {
    if (kind === "sparrow") {
      const a = C.actor(things().sparrow, "sparrow");
      const y = innerHeight - 2;
      let x = side > 0 ? -20 : innerWidth + 20;
      while ((side > 0 ? x < innerWidth + 20 : x > -20)) {
        const next = x + side * Math.max(28, innerWidth / 16);
        C.place(a, x, y, side);
        C.pose(a, 2, side);
        if (!(await C.move(a.el, [C.at(a, x, y), C.at(a, (x + next) / 2, y - 14), C.at(a, next, y)], 340))) return;
        x = next;
        C.place(a, x, y, side);
        C.pose(a, 0, side);
        if (!(await C.wait(280))) return;
        C.pose(a, 1, side);
        if (!(await C.wait(220))) return;
      }
      return;
    }
    const M = [];
    const add = (name, sheet, carrying) => {
      const a = C.actor(spriteOf(sheet), name, { dress: childDress(run, wx) });
      if (carrying) a.carry = P.c0;
      M.push({ a });
      return a;
    };
    if (kind === "family") {
      add("grandpa", `grandpa${w}`);
      const gran = add("granny", `granny${w}`, true);
      holdOn(run, gran.el, "dish", "granny", 4);
      run.fx(holdOn(run, gran.el, "steamStill", "granny", 6), [{ translate: "0 -18px" }, { translate: "2px -20px" }], { duration: 700, iterations: Infinity, direction: "alternate" });
      const father = add("father", `father${w}`, true);
      // the small boy carried on his father's arm
      run.wear(father.el, spriteOf(`carried${w}`), 12, -14, "carried");
      add("mother", `mother${w}`);
      add("girl", `girl${w}`);
    } else {
      const girl = add("girl", `girl${w}`, kind === "parcel");
      if (kind === "parcel") holdOn(run, girl.el, wx.wet ? "bulge" : "parcel", "girl");
      const boy = add("boy", `boy${w}`, true);
      eat(run, holdOn(run, boy.el, "kidSheet", "boy"));
      follow(run, boy.el, (pos, el) => { if (shown(el)) puff(run, pos.x + pos.d * 10, pos.top + 40, { n: 2, spread: 8, colour: "#c79a4e", ms: 700, fixed: true }); }, 900);
    }
    const all = groupPass(C, null, M, { side, gap: 36, edge: 30, stand: P.idle });
    if (kind === "parcel" || kind === "children") {
      const bird = C.actor(things().sparrow, "sparrow");
      const lag = 2600;
      return Promise.all([all, C.wait(lag).then((ok) => ok && C.stroll(bird, side, ((innerWidth + 60) / speed) * 1000))]);
    }
    return all;
  });
}

// ---- one sequence
const ROOMS = { seder, clear: clearRoom, set: setRoom, breakfast };
// the narrowest card each indoor scene takes; the end of the table serves all but breakfast
const NEED = { clear: 170, set: 170, seder: 170, breakfast: 220 };
async function playScene(run, ctx, scene) {
  if (ROOMS[scene]) {
    for (const [kind, w] of [["full", 300], ["half", 220], ["end", 170]]) {
      if (w < NEED[scene]) break;
      const c = clearCard(run, (scene === "breakfast" ? BFAST : SEATS)[kind].w, scene === "seder" ? ROOM_H : DAY_H);
      if (c) return ROOMS[scene](run, ctx, c, kind);
    }
    return walkAlong(run, ctx);
  }
  const c = scene === "arrive" ? clearCard(run, 85, 50) : scene === "bench" ? clearCard(run, 66, 46) : cardFor(run, 170, 96);
  if (!c) return walkAlong(run, ctx);
  if (scene === "quiet" || scene === "sill") return houseScene(run, ctx, c, scene);
  if (scene === "arrive") return arrive(run, ctx, c);
  if (scene === "bench") return bench(run, ctx, c);
  return parcel(run, ctx, c);
}
async function pesah(run, ctx) {
  const D = diaryOf(run, "pesahDate"), list = sceneOf(ctx), key = list.join();
  if (run.peKey !== key) { run.peKey = key; run.peN = 0; }
  const scene = pickScene(list, run.peN++, D.st.breakfast);
  run.peSide = -(run.peSide || -1);
  if (scene === "breakfast") diaryMark(D, "breakfast");
  clearStages(run);
  if (!(await run.settle(1500))) return;
  await playScene(run, ctx, scene);
  await run.sleep(600);
}

defineSeason({
  id: "pesah-ro",
  name: "Pesah",
  aka: ["Paștele evreiesc", "Pesach"],
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.hebrew(1, 15, 8),
  region: ["București", "Transilvania", "Moldova", "Oltenia"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: pesah,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the breakfast room", id: "room", min: 1 },
  },
  internals: { ART, PE_PAL, WHO, POSES, P, figure, sheetOf, sceneOf, pickScene, walkOf, sheetsOn, eightAt, weatherOf, layoutOf, dayOf, SEATS, BFAST, STACK, BASKET, SILLSTACKS, PLATE, spriteOf },
});
