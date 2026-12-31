// hail-tortoise: everyday show, in hail: a tortoise with its roof on its back draws in, and a beetle with a leaky leaf knocks and moves in as its lodger
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: tortoise 30 × 12, beetle 14 × 13, facing right, feet on the bottom row
const TORT_PAL = { ...PAL, h: "#a5c660", j: "#647f33", c: "#6d86e8", z: "#34448c" }; // the skin and its shade, the beetle's two blues
const tortClear = blank(30, 12);
const layOver = (f, x, y, rows) => f.map((r, i) => {
  const s = rows[i - y];
  return s ? [...r].map((ch, k) => (s[k - x] && s[k - x] !== "." ? s[k - x] : ch)).join("") : r;
});
const figure = (...parts) => parts.reduce((f, [x, y, rows]) => layOver(f, x, y, rows), tortClear);
const SHELL = [
  "......aaaaaa......",
  "....aabllllbaa....",
  "...abbabllbabba...",
  "..ablbbaaaabblba..",
  ".abllbalbbabllbba.",
  ".abbbabllllbabbba.",
  "abbbbabbllbbabbbba",
  "aaaaaaaaaaaaaaaaaa",
  ".llallallallallal.",
];
const TAIL = [".h", "hh"];
const LEGS0 = [".jj.hhh....jj.hhh.", ".jj..hhh...jj..hhh", ".jj..hhhh..jj..hhh"];
const LEGS1 = [".hhh.jj....hhh.jj.", "hhh...jj..hhh...jj", "hhhh..jj..hhhh..jj"];
const STUBS = [".hhhj......hhhj...", ".hhhj......hhhj..."];
const HEAD = [
  "...hhhh..",
  "..hhhhhh.",
  "..hhhkhhh",
  "..hhhhhhh",
  "..hhhjjj.",
  "hhhhh....",
  "jhhh.....",
];
const HEAD_BLINK = fr(HEAD, { 2: "..hhjjjhh" });
const HEAD_UP = [
  ".....hhh.",
  "....hhhhj",
  "..hhkhhj.",
  "..hhhhj..",
  ".hhhhh...",
  "hhhh.....",
  "jhh......",
];
const SHUT_DOOR = ["..aaa..", ".arrra.", "arrrrra", "arrrrra", "arrrrya", "arrrrra", "arrrrra", "aaaaaaa"];
const CRACK_DOOR = ["..aaa..", ".arkka.", "arkkkka", "arnknka", "arnknka", "arkkkka", "arkkkka", "aaaaaaa"];
const DOORWAY = ["..aaa..", ".akkka.", "akkkkka", "akkkkka", "akkkkka", "akkkkka", "akkkkka", "aaaaaaa"];
const EYES = ["nn.nn", "nk.nk"];
const SWUNG = ["r.", "rr", "rr", "yr", "rr", "rr", "r."]; // the door, swung out
const FOOT = ["hhhhhhhh..", "jjjjjhhhh.", "......hhhh", "......hnhn"]; // a leg held out, the toes dipped into the hail
const NECK = ["..hhh", ".hhhh", "hhhh.", "hhh.."];
const LODGER = [ // the beetle's face in the door, its feelers out in the air
  ".........z",
  "..cccc..z.",
  ".cnkcnkz..",
  ".cnncnnc..",
  "..cccccc..",
];
const FACE = ["..hhh..", ".hhhhh.", "hnnhnnh", "hnkhnkh", "hhhhhhh", ".hjjjh."]; // the head seen from the front, in the door
const FACE_GLAD = fr(FACE, { 2: "hhhhhhh", 3: "hkkhkkh" });
const CUP = ["wwwww..", "uuuuuww", "wwwww.w", "wwwwwww", ".www..."];
const PAW = ["hhhhhhhhh"];
const ICE = ["nng", "ngg"];
const walking = (legs, head = HEAD, hx = 19, hy = 2) => figure([0, 7, TAIL], [2, 0, SHELL], [2, 9, legs], [hx, hy, head]);
const shut = (...more) => figure([2, 3, SHELL], ...more);
const lodge = (dy, head = HEAD, ...more) => [[12, 1 + dy, DOORWAY], [15, 3 + dy, NECK], [19, dy, head], [13, 4 + dy, LODGER], ...more];
const riding = (legs, head) => figure([0, 7, TAIL], [2, 0, SHELL], [2, 9, legs], ...lodge(0, head));
const home = (face, ...more) => shut([12, 4, DOORWAY], [14, 3, face], [13, 7, LODGER], ...more);
const tea = (face, ...more) => home(face, [18, 11, PAW], [22, 6, CUP], ...more);
const TORTOISE = [
  walking(LEGS0), walking(LEGS1),
  walking(LEGS0, HEAD_BLINK, 18, 3),
  figure([0, 8, TAIL], [2, 1, SHELL], [2, 10, STUBS], [15, 4, HEAD_BLINK]),
  shut([12, 4, SHUT_DOOR]),
  shut([12, 4, CRACK_DOOR]),
  shut([12, 4, DOORWAY], [13, 6, EYES], [19, 5, SWUNG]),
  shut([12, 4, DOORWAY], [13, 5, EYES], [19, 5, SWUNG], [17, 8, FOOT]),
  shut([12, 4, DOORWAY], [15, 6, NECK], [19, 3, HEAD]),
  home(FACE),
  riding(LEGS0, HEAD), riding(LEGS1, HEAD),
  walking(LEGS0, HEAD_UP, 19, 1),
  riding(LEGS0, HEAD_UP),
  tea(FACE),
  tea(FACE, [23, 4, ICE]),
  tea(FACE_GLAD, [23, 4, ICE]),
  shut([12, 4, DOORWAY], [14, 3, FACE]),
];
const T_ = { WALK: 0, STEP: 1, BLINK: 2, HALF: 3, SHUT: 4, CRACK: 5, OPEN: 6, FOOT: 7, LOOK: 8, TWO: 9, RIDE: 10, UP: 12, UPRIDE: 13, CUP: 14, FULL: 15, GLAD: 16, ROOM: 17 };

const RUN = [
  "....eeeeee....",
  "..ee....eeee..",
  "eeee....eeeeee",
  ".eee....eeee..",
  "...eejjjee....",
  "......j...z.z.",
  "......j....z..",
  "...cc.j..zzzz.",
  "..cccczz.znkz.",
  ".ccnccczzzzzz.",
  ".cccccczz.....",
  "..cccccc......",
  "..z..z..z.....",
];
const RUN2 = fr(RUN, { 12: "....z.z....z.." });
const KNOCK = fr(RUN, { 5: "......j....z.z", 6: "......j.....z.", 7: "...cc.j...zzzz", 8: "..cccczz.zznkz", 9: ".ccnccczzzzzzz" });
const KNOCKB = fr(RUN, { 5: "......j.z.z...", 6: "......j..z....", 7: "...cc.jzzzz...", 8: "..cccczznkz...", 9: ".ccnccczzzz..." });
const FOLDED = [
  "..............",
  "..........e...",
  ".........eee..",
  ".........ejee.",
  "..........jee.",
  "......z.z.eje.",
  ".......z..eje.",
  "...cc..zzzzje.",
  "..cccc.zznkje.",
  ".ccncccczzzzj.",
  ".cccccczz.....",
  "..cccccc......",
  "..z..z..z.....",
];
const BEETLE = [RUN, RUN2, KNOCK, KNOCKB, FOLDED];
const B_ = { RUN: 0, STEP: 1, KNOCK: 2, BACK: 3, FOLD: 4 };
const STONE = [".nn.", "nnng", "nngg", ".gg."];
const ART = { tortoise: { frames: TORTOISE, pal: TORT_PAL }, beetle: { frames: BEETLE, pal: TORT_PAL }, stone: { frames: [STONE], pal: PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["hail"] };

// One hailstone: down to (x, top), off it to one side, down to the edge, and it melts.
function pellet(S, x, top, side) {
  const from = S.y - 66, el = frameEl(sprites().stone, 0, x - 5, from);
  el.dataset.stone = "";
  el.style.pointerEvents = "none";
  S.floor.appendChild(el);
  const at = (dx, y, s = 1) => `translate(${Math.round(dx)}px,${Math.round(y - 9 - from)}px) scale(${s})`;
  const done = () => el.remove();
  const into = [ // no side: into the teacup, and there it stays
    { transform: at(0, from), opacity: 0, easing: "cubic-bezier(.5,0,1,1)" },
    { opacity: 1, offset: 0.2 },
    { transform: at(0, top), opacity: 1, offset: 0.9 },
    { transform: at(0, top + 2), opacity: 0 },
  ];
  S.run.fx(el, side ? [
    { transform: at(0, from), opacity: 0, easing: "cubic-bezier(.5,0,1,1)" },
    { opacity: 1, offset: 0.1 },
    { transform: at(0, top), offset: 0.36, easing: "ease-out" },
    { transform: at(side * 8, top - 9), offset: 0.48, easing: "ease-in" },
    { transform: at(side * 18, S.y), opacity: 1, offset: 0.68 },
    { transform: at(side * 19, S.y + 1), opacity: 0.9, offset: 0.78 },
    { transform: at(side * 19, S.y + 3, 0.3), opacity: 0 },
  ] : into, { duration: side ? 1300 : 520, fill: "both" }).finished.then(done, done);
}

// Where a figure is seen now (a walk under way has its end in a.x already).
const seenX = (S, a) => { const r = a.el.getBoundingClientRect(); return r.left + r.width / 2 - S.floor.getBoundingClientRect().left; };

// The weather went: it waits, looks up and walks off; a beetle still out goes
// ahead of it, the same way.
async function goHome(S) {
  const { t, b, st } = S.act;
  st.hail = false;
  if (!t) return;
  if (b && st.beetle === "out") { // first it goes, then the head comes out
    S.pose(b, B_.RUN, S.d);
    S.walk(b, S.leg, S.X(1) + S.d * 40, 100);
    await $(S.wait(600));
  } else if (st.beetle === "going") {
    st.lodged = true;
    S.fade(b, 0, 0, 1);
  }
  S.pose(t, st.lodged ? T_.TWO : T_.WALK, S.d);
  await $(S.wait(350));
  t.carry = st.lodged ? T_.RIDE : null;
  S.pose(t, st.lodged ? T_.UPRIDE : T_.UP, S.d);
  await $(S.wait(600));
  S.off(t, S.d, 70);
  await $(S.wait(1300));
}

function play(run) {
  return skit(run, { w: 150, h: 42, max: 340, speed: 55, leave: goHome }, async (S) => {
    const t = S.add(sprites().tortoise, "tortoise", { n: 2, cycle: 520 });
    const st = { hail: true, lodged: false, beetle: null };
    S.act = { t, b: null, st };
    const d = S.d, top = () => S.y - (st.shut ? 16 : 22);
    (async () => { // the hail on its roof
      for (let k = 0; st.hail && !S.halted && !run.dead; k++) {
        // drawn in or with its lodger, they fall on the back of the shell and off behind: the door and the visitor stay clear
        const back = st.shut || st.lodged, x = seenX(S, t) - d * 7 + d * (back ? [-3, -9, -6, -11] : [-10, 8, -2, 12])[k % 4] + (st.walking ? d * 14 : 0);
        pellet(S, x, top(), (k % 2 && !back ? 1 : -1) * d);
        if (!(await run.sleep(480))) break;
      }
    })();
    const beat = async (f, ms) => { S.pose(t, f, d); await S.go(S.wait(ms)); };
    try {
      st.walking = true;
      await S.go(S.come(t, 0.4));
      st.walking = false;
      await S.go(S.wait(600));
      pellet(S, t.x + d * 23, S.y - 14, d); // right on the nose
      await S.go(S.wait(470));
      await beat(T_.BLINK, 800);
      await beat(T_.HALF, 280);
      st.shut = true;
      S.land(t);
      await beat(T_.SHUT, 1200);
      await beat(T_.CRACK, 900);
      await beat(T_.OPEN, 500);
      await beat(T_.FOOT, 800);
      await beat(T_.OPEN, 300);
      await beat(T_.SHUT, 500);
      const b = S.add(sprites().beetle, "beetle", { n: 2, cycle: 220 });
      S.act.b = b;
      S.place(b, S.X(1) + d * 30, S.y, -d);
      st.beetle = "out";
      await S.go(S.walk(b, S.leg, t.x + d * 25, 110));
      S.pose(b, B_.RUN, -d);
      await S.go(S.wait(350));
      for (let k = 0; k < 2; k++) { // knock, knock
        S.pose(b, B_.BACK, -d);
        await S.go(S.slide(b, t.x + d * 31, 260, "ease-out"));
        S.pose(b, B_.KNOCK, -d);
        await S.go(S.slide(b, t.x + d * 25, 90, "ease-in"));
        await S.go(S.wait(260));
      }
      S.pose(b, B_.RUN, -d);
      await S.go(S.wait(500));
      await beat(T_.CRACK, 500);
      await S.go(S.slide(b, t.x + d * 41, 300)); // it steps back for the head
      await beat(T_.LOOK, 1200);
      await S.go(S.slide(t, t.x - d * 8, 500, "ease-in-out")); // and it moves over
      await S.go(S.wait(300));
      S.pose(b, B_.FOLD, -d);
      await beat(T_.ROOM, 600);
      st.beetle = "going";
      run.fx(b.el, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 700, fill: "both" });
      await S.go(S.slide(b, t.x + d * 11, 700, "ease-in")); // it squeezes in, out of sight only at the door
      st.beetle = "in";
      st.lodged = true;
      b.el.remove(); // from here on it is part of the tortoise's picture
      await beat(T_.TWO, 1300);
      if (S.rare) { // iced tea
        await beat(T_.CUP, 900);
        pellet(S, t.x + d * 19, S.y - 12, 0);
        await S.go(S.wait(470));
        await beat(T_.FULL, 600);
        await beat(T_.GLAD, 1500);
        await beat(T_.TWO, 400);
      }
      t.carry = T_.RIDE;
      st.shut = false;
      await beat(T_.RIDE, 500);
      st.walking = true;
      await S.go(S.off(t, d, 55));
    } finally {
      st.hail = false;
    }
  });
}

defineSeason({
  id: "hail-tortoise",
  name: "The tortoise and the hail",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "hail", phase: "afternoon", band: "mild" },
    actor: { name: "the tortoise", select: '[data-sf-actor="tortoise"]' },
  },
  internals: { WHEN, TORTOISE, T_, BEETLE, B_, ART, sprites },
});
