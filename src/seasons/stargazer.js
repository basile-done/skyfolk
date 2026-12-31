// stargazer: everyday show, on a clear, cool to freezing dusk or night with no holiday: a child sets up a telescope, an owl sits down on the far end of it, and the child sees one huge eye
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// art: facing right, feet on the bottom row
const KID_PAL = { ...PAL, c: "#4f86e8", t: "#3fb65a", h: "#b660d6", p: "#8a5a3c" }; // coat, scarf, trousers
const KID = [ // 12 × 14
  "....yy......",
  "...yyyy.....",
  "..hhhhhhh...",
  "..hhhhhhh...",
  "..yyyyyyyy..",
  "..bssssks...",
  "..bsssssss..",
  ".tttttttt...",
  ".tt.ccccc...",
  "..t.ccscc...",
  "....ccccc...",
  "....pp.pp...",
  "....pp.pp...",
  "....aaa.aaa.",
];
const CARRY = fr(KID, { 8: ".tt.cccccccs", 9: "..t.cccccc.." });
const CARRY2 = fr(CARRY, { 11: "...pp...pp..", 12: "..pp.....pp.", 13: "..aaa....aaa" });
const LOOK = [ // bent to the eyepiece
  "............",
  "......yy....",
  ".....yyyy...",
  "....hhhhhh..",
  "....hhhhhh..",
  "....yyyyyyy.",
  "....bsssssss",
  "....bsssskss",
  "...ttttttts.",
  "..ttccccsss.",
  "..t.cccc....",
  "...pp..pp...",
  "...pp..pp...",
  "...aaa.aaa..",
];
const REACH = fr(KID, { 8: ".tt.cccccccs", 9: "..t.cccc....", 10: "....cccc...." });
const START = [ // starts back, hands up
  "..yy........",
  ".yyyy.......",
  "hhhhhhh...ss",
  "hhhhhhh...ss",
  "yyyyyyyy..c.",
  "bsssskks.cc.",
  "bsssskkscc..",
  ".ttttttcc...",
  "tt.ccccc....",
  "t..ccccc....",
  "...ccccc....",
  "...pp..pp...",
  "..pp....pp..",
  "..aaa...aaa.",
];
const ALONG = fr(KID, { 4: "..yyyyyysss.", 5: "..bssssks.c.", 6: "..bssssss.c.", 7: ".ttttttttcc.", 9: "..t.ccccc..." });
const WAVE = fr(KID, { 2: "..hhhhhhh.ss", 3: "..hhhhhhh.ss", 4: "..yyyyyyyycc", 5: "..bssssks.c.", 6: "..bsssssscc.", 7: ".tttttttcc..", 9: "..t.ccccc..." });
const WAVE2 = fr(KID, { 0: "....yy...ss.", 1: "...yyyy..ss.", 2: "..hhhhhhh.c.", 3: "..hhhhhhh.c.", 4: "..yyyyyyyyc.", 5: "..bssssks.c.", 6: "..bssssssc..", 7: ".tttttttcc..", 9: "..t.ccccc..." });
const SIT = [ // on the raised end, legs dangling
  "............",
  ...KID.slice(0, 8),
  ".tt.cccccs..",
  "..t.ccpppppp",
  "..........pp",
  "..........pp",
  "..........aa",
];
const CHILD = [KID, CARRY, CARRY2, LOOK, REACH, START, ALONG, WAVE, WAVE2, SIT];
const C = { STAND: 0, CARRY: 1, LOOK: 3, REACH: 4, START: 5, ALONG: 6, WAVE: 7, WAVE2: 8, SIT: 9 };

const SCOPE_PAL = { ...PAL, q: "#c48a1c", f: "#fff0a0" }; // the brass tube's shade and light
const UP = [ // 17 × 14: the tube raised, on three legs
  "..............aav",
  "...........fffaav",
  ".........ffyyyaav",
  ".......ffyyyyqaav",
  ".....ffyyyqqqqaa.",
  "....fyyyqq.......",
  "..ffyyqq.........",
  "kkyyqq..l........",
  "kkqq...lbl.......",
  ".......lbl.......",
  "......l.b.l......",
  ".....l..b..l.....",
  "....l...b...l....",
  "...ll...b...ll...",
];
const LOW = [ // before it is turned: flatter
  ...blank(17, 2),
  "..............aav",
  "...........fffaav",
  "........fffyyyaav",
  ".....fffyyyyqqaav",
  "..fffyyyyqqqqqaa.",
  "kkyyyyqqq........",
  "kkqqq...l........",
  ".......lbl.......",
  ...UP.slice(10),
];
const SHUT = [ // upright, the legs together (the same both ways round)
  ".......aaa.......",
  ".......vvv.......",
  ".......aaa.......",
  ...Array(5).fill(".......fyq......."),
  "........k........",
  ...Array(5).fill(".......lbl......."),
];
const FOLD = fr(UP, { // on the shoulder, the legs folded along under the tube
  7: "kkyyqq...llll....", 8: "kkqq..llllbb.....", 9: "...lllbbbb.......", 10: ".llbbb...........", 11: ".................", 12: ".................", 13: ".................",
});
const SCOPE = [UP, LOW, SHUT, FOLD];
const T3 = { UP: 0, LOW: 1, SHUT: 2, FOLD: 3 };

const OWL_PAL = { ...PAL, h: "#b98552", m: "#e8d3ad", q: "#f29a1f", u: "#27336b" }; // feathers, the pale front, beak and feet, the night sky
const PERCH = [ // 19 × 11 (13 with the wing up), looking straight out
  "....hh.......hh....",
  "....hhhhhhhhhhh....",
  "....hnnnnhnnnnh....",
  "....hnyynhnyynh....",
  "....hnykyqykynh....",
  "....hnnnnqnnnnh....",
  "....ahmmmmmmmha....",
  "....aamhmhmhmaa....",
  "....aammmmmmmaa....",
  ".....ahmhmhmha.....",
  ".......qq.qq.......",
];
const AWAY = fr(PERCH, { // the head turned, chin up, eye shut
  0: ".....hh......hh....", 1: ".....hhhhhhhhhh....", 2: ".....hhhhhhnnnnn...", 3: ".....hhhhhnnnnnnqq.", 4: ".....hhhhhnkkknnq..", 5: ".....hhhhhhnnnnn...",
});
const OWAVE = [ // the wing up above the head
  "................hhh", "................hhh",
  ...fr(PERCH, { 0: "....hh.......hh.hha", 1: "....hhhhhhhhhhh.haa", 2: "....hnnnnhnnnnh.haa", 3: "....hnyynhnyynh.aa.", 4: "....hnykyqykynhaa..", 5: "....hnnnnqnnnnhaa.." }),
];
const OWAVE2 = fr(PERCH, { 5: "....hnnnnqnnnnh.hhh", 6: "....ahmmmmmmmhaaaaa", 7: "....aamhmhmhmaaaa..", });
const GLIDE = fr(PERCH, { 6: "hhhhahmmmmmmmhahhhh", 7: "aaaaaamhmhmhmaaaaaa", 8: ".aaa.ammmmmmma.aaa.", 10: "......q.....q......" });
const FLAP = fr(PERCH, {
  2: "hh..hnnnnhnnnnh..hh", 3: "aaa.hnyynhnyynh.aaa", 4: ".aaahnykyqykynhaaa.", 5: "..aahnnnnqnnnnhaa..",
});
const NUDGE = fr(AWAY, { // a wing held out ahead
  4: ".....hhhhhnykynnq..", 6: "....ahmmmmmmaaahhhh", 7: "....aamhmhmhaaaaaaa", 8: "....aammmmmmmaa....",
});
const PEEK = [ // bent to the small end
  "...........hh...hh.",
  "..........hhhhhhhh.",
  "......hhhhhnnnnnnh.",
  "....ahhhhhhnnnyynh.",
  "...aaahhhhhnnnykyq.",
  "...aaaammhhnnnnnqq.",
  "..aaaammmmmhhhhh...",
  ".aa..ahmhmhmha.....",
  ".......qq.qq.......",
];
const OWL = [PERCH, AWAY, OWAVE, OWAVE2, GLIDE, FLAP, NUDGE, PEEK].map((f) => [...blank(19, 13 - f.length), ...f]);
const O = { PERCH: 0, AWAY: 1, WAVE: 2, WAVE2: 3, GLIDE: 4, FLAP: 5, NUDGE: 6, PEEK: 7 };

// what the telescope shows, in a bubble: the owl's eye open, shut, or the stars
const STARS = [[4, 6], [9, 4], [8, 10]];
function bubble(shut, sky) {
  const g = grid(15, 17);
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    const r = Math.hypot(x - 7, y - 7);
    if (r > 7.3) continue;
    px(g, x, y, r > 6 ? "n" : sky ? (STARS.some(([a, b]) => Math.abs(x - a) + Math.abs(y - b) < 2) ? "y" : "u") : r > 4.6 ? "h" : shut ? (y === (Math.abs(x - 7) > 2 ? 8 : 9) ? "k" : "m") : r > 2.5 ? "y" : "k");
  }
  if (!shut && !sky) { px(g, 8, 5, "n"); px(g, 9, 5, "n"); px(g, 8, 6, "n"); }
  px(g, 11, 15, "n"); px(g, 12, 15, "n"); px(g, 13, 16, "n");
  return out(g);
}
const EYE = [bubble(false), bubble(true), bubble(false, true)];

const ART = {
  child: { frames: CHILD, pal: KID_PAL },
  scope: { frames: SCOPE, pal: SCOPE_PAL },
  owl: { frames: OWL, pal: OWL_PAL },
  eye: { frames: EYE, pal: OWL_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["clear-night"], band: ["freezing", "cold", "cool"], phase: ["dusk", "night"] };

// px ahead of the child and above the edge
const AT = { scope: 28, shoulder: -8, ride: -21, end: 41, top: 28 };

const together = (list) => Promise.all(list).then((r) => r.every(Boolean));

// the child walks to x1 with its load
function march(S, x1, speed) {
  const { kid, scope, owl } = S.st, dx = x1 - kid.x, ms = Math.abs(dx) / speed * 1000;
  const list = [S.walk(kid, S.leg.c && S.leg, x1, speed), S.slide(scope, scope.x + dx, ms)];
  if (owl) list.push(S.slide(owl, owl.x + dx, ms));
  return together(list);
}

// onto the shoulder, then facing e; the owl stays on the end
async function pack(S, e, ms) {
  const st = S.st, { kid, scope, owl } = st;
  S.pose(kid, C.REACH, Math.sign(scope.x - kid.x));
  const list = [S.jump(scope, kid.x + e * AT.shoulder, S.y, 12, T3.SHUT, ms)];
  if (owl) list.push(S.jump(owl, kid.x + e * AT.ride, S.y - AT.top, 26, O.FLAP, ms));
  const ok = await together(list);
  S.pose(scope, T3.FOLD, -e);
  if (owl) S.pose(owl, O.PERCH, e);
  S.pose(kid, C.CARRY, e);
  st.carried = true;
  return ok;
}

// the weather went: shoulder it and go home
async function goHome(S) {
  const st = S.st, { kid, scope, owl, eye } = st;
  const e = st.home ? S.d : -S.d, x1 = S.X(st.home ? 1 : 0) + e * 46;
  if (kid.x === x1) return; // gone already
  if (st.seen) await $(S.fade(eye, 1, 0, 200));
  if (st.down) await $(S.jump(owl, st.cx - S.d * 26, S.y, 8, O.FLAP, 250));
  if (st.sitting) await $(S.jump(kid, st.cx, S.y, 14, C.STAND, 350));
  if (!st.carried || kid.d !== e) await $(pack(S, e, 450));
  await $(march(S, x1, Math.max(70, Math.abs(x1 - kid.x) / 1.7)));
}

function play(run) {
  return skit(run, { w: 160, h: 56, max: 360, speed: 60, leave: goHome }, async (S) => {
    const sp = sprites(), { d, y } = S;
    const scope = S.add(sp.scope, "scope"), kid = S.add(sp.child, "child", { n: 2, cycle: 440 });
    const st = S.st = { kid, scope, owl: null, eye: null, cx: S.X(0.4), carried: true };
    const cx = st.cx, x0 = S.leg.x0 - d * 40;
    kid.carry = C.CARRY;
    S.place(kid, x0, y, d);
    S.place(scope, x0 + d * AT.shoulder, y, -d);
    S.pose(scope, T3.FOLD, -d);
    const rest = (ms) => S.go(S.wait(ms));
    const kidAs = async (f, ms) => { S.pose(kid, f, d); await rest(ms); };

    await S.go(march(S, cx, 60)); // in, the telescope on its shoulder
    await kidAs(C.CARRY, 300);
    S.pose(kid, C.REACH, d);
    await S.go(S.jump(scope, cx + d * AT.scope, y, 14, T3.SHUT, 600));
    st.carried = false;
    S.land(scope);
    S.pose(scope, T3.LOW, d);
    await rest(400);
    await kidAs(C.LOOK, 900);
    await kidAs(C.REACH, 250);
    S.pose(scope, T3.UP, d); // turns it a little
    await rest(450);
    const eye = st.eye = S.add(sp.eye, "eye");
    S.place(eye, cx + d * 6, y - 30, d);
    eye.el.style.opacity = 0;
    const look = async () => { st.seen = true; await S.go(S.fade(eye, 0, 1, 350)); };
    const shut = async () => { await S.go(S.fade(eye, 1, 0, 300)); st.seen = false; };

    await kidAs(C.LOOK, 250);
    S.pose(eye, 2); // stars
    await look();
    await rest(1100);
    await shut();
    S.pose(eye, 0);

    // the owl glides down onto the raised end
    const owl = st.owl = S.add(sp.owl, "owl"), ex = cx + d * AT.end, top = y - AT.top;
    S.place(owl, ex + d * 90, y - 56, -d);
    S.pose(owl, O.GLIDE, -d);
    owl.x = ex; owl.y = top;
    await S.go(together([
      S.fade(owl, 0, 1, 500),
      S.move(owl.el, [S.at(owl, ex + d * 90, y - 56), S.at(owl, ex + d * 30, top - 12), S.at(owl, ex, top)], 1900, "ease-out"),
    ]));
    S.pose(owl, O.FLAP);
    await rest(220);
    S.pose(owl, O.PERCH);
    await rest(600);

    await kidAs(C.LOOK, 250);
    await look();
    S.mark(kid, "bang", { at: -17 }); // clear of the bubble
    await kidAs(C.START, 700);
    S.pose(eye, 1);
    await rest(280);
    S.pose(eye, 0); // one blink
    await rest(700);
    await shut();

    S.pose(owl, O.AWAY, d); // who, me?
    await rest(200);
    S.mark(owl, "note");
    await kidAs(C.ALONG, 1500);

    await kidAs(C.LOOK, 250);
    S.pose(owl, O.PERCH, -d);
    await look();
    await rest(500);
    for (let i = 0; i < 3; i++) await kidAs(i % 2 ? C.WAVE2 : C.WAVE, 280);
    for (let i = 0; i < 4; i++) { S.pose(owl, i % 2 ? O.WAVE2 : O.WAVE, d); await rest(280); }
    S.pose(owl, O.PERCH, -d);
    await kidAs(C.STAND, 250);
    await shut();

    if (S.rare) { // the owl would like a turn
      await S.go(S.jump(owl, cx - d * 24, y, 34, O.FLAP, 650));
      st.down = true;
      S.pose(owl, O.NUDGE, d);
      await rest(400);
      S.pose(kid, C.STAND, -d); // it looks round and is moved along
      await rest(500);
      await S.go(together([S.slide(owl, owl.x + d * 8, 400), S.slide(kid, cx + d * 8, 400)]));
      st.sitting = true;
      await S.go(S.jump(kid, ex, y - AT.top + 6, 18, C.STAND, 600));
      S.pose(kid, C.SIT, -d);
      await S.go(S.slide(owl, cx - d * 1, 350));
      S.pose(owl, O.PEEK, d);
      await rest(500);
      S.mark(kid, "ask");
      await rest(900);
      await S.go(S.jump(owl, cx - d * 28, y, 8, O.FLAP, 300));
      await S.go(S.jump(kid, cx, y, 14, C.STAND, 500));
      st.sitting = false;
    }

    await kidAs(C.REACH, 200);
    st.home = true;
    await S.go(pack(S, d, 600));
    st.down = false;
    await rest(350);
    await S.go(march(S, S.leg.x1 + d * 46, 60)); // and home, the owl riding
  });
}

defineSeason({
  id: "stargazer",
  name: "The stargazer",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "clear-night", phase: "night", band: "cold" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
  },
  internals: { WHEN, CHILD, SCOPE, OWL, EYE, C, T3, O, ART, sprites },
});
