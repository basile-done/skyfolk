// fog-lantern: everyday show, in fog with no holiday: a walker with a lantern and a sheep bump, apologise at length, cannot get past each other, and the sheep takes the lantern and leads the way
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet on the bottom row
const PAL2 = { ...PAL, c: "#4f7a5a", C: "#7ba86f", f: "#53423c", p: "#e8a0a0", m: "#c3ccd6" };
// The walker, 24 × 14, drawn on 16 with 4 spare at each side: hat, red scarf, long coat
const HAT = [".aaaa..", ".rrrr..", "aaaaaaa"];
const FACE = ["bbbb.", "bsks.", "bssss", "rrrr."];
const COAT = ["..ccccc...", "..cccccc..", "..cccccc..", ".ccccccc..", "cccccccc.."];
const FEET = ["..k..k....", "..kk.kk..."], STEP = [".k....k...", "kk....kk.."];
const BODY = stamp(stamp(blank(16, 14), FACE, 4, 3), COAT, 2, 7);
const line2 = (rows, ch, cells) => dots(rows, cells.map(([x, y]) => [x, y, ch]));
const figure = (feet, arm, stick, hat = HAT) => {
  let f = stamp(stamp(BODY, feet, 2, 12), hat, 3, 1);
  f = line2(f, "l", stick);
  f = line2(f, "C", arm.slice(0, -1));
  return line2(f, "s", arm.slice(-1));
};
const wide = (f) => f.map((r) => `....${r}....`);
const OUT = [[7, 7], [8, 6], [9, 5], [10, 4], [11, 4]];
const TUCK = [[10, 9], [10, 10], [10, 11], [10, 12], [10, 13]];
const TRAIL = [[3, 9], [2, 10], [1, 11], [0, 12]];
const DOWN = [[7, 8], [8, 9], [9, 10]], CANE = [[10, 10], [11, 11], [12, 12], [13, 13]];
const WOOL = [[7, 7], [8, 8], [9, 8], [10, 9], [11, 9], [12, 9], [13, 9]];
// bent over, the hat swept off and held out behind
const bent = (top, dx, dy, hy) => {
  let f = stamp(blank(16, 14), FEET, 2, 12);
  f = stamp(f, top, 0, 0);
  f = stamp(f, FACE, 4 + dx, 3 + dy);
  return stamp(f, HAT, 0, hy);
};
const BENT1 = [
  "................", "................", "................", "................", "................", "................",
  "..C.............", "...C..ccc.......", "....CccccccC..s.", "...ccccccccCCC..", "..ccccc.........", ".ccccc..........",
];
const BENT2 = [
  "................", "................", "................", "................", "................", "................",
  ".C..............", "..C.............", "...Cccc..CCCCCCs", "..ccccccCC......", ".ccccccccc......", ".cccccc.........",
];
const MAN = [
  figure(FEET, OUT, [[9, 9], [10, 10], [11, 11], [12, 12], [13, 13]]),
  figure(STEP, OUT, [[9, 9], [10, 9], [11, 10], [12, 10], [13, 11], [14, 11]]),
  figure(FEET, [[7, 7], [8, 6], [8, 5], [9, 4], [9, 3], [10, 2], [10, 1], [11, 0]], TUCK),
  [],
  bent(BENT1, 5, 3, 3),
  bent(BENT2, 6, 6, 3),
  figure(FEET, [[7, 8], [8, 8], [9, 7], [10, 7], [11, 6], [12, 6], [13, 6]], TUCK),
  figure(FEET, WOOL, TRAIL),
  figure(STEP, WOOL, TRAIL),
  figure(FEET, DOWN, CANE), figure(STEP, DOWN, CANE),
].map(wide);
// the hat right off, held out behind him, his hair showing
MAN[3] = dots(stamp(wide(figure(FEET, OUT, TUCK, ["", ".bbb"])), HAT, 0, 2), [[7, 8, "C"], [6, 8, "C"], [5, 7, "C"], [4, 6, "C"], [3, 5, "s"]]);
const M = { STAND: 0, HIGH: 2, HAT: 3, BOW1: 4, BOW2: 5, OFFER: 6, FOLLOW: 7, EMPTY: 9 };
// where the lantern hangs in each of his frames: its middle column, its top row
const HELD = { 0: [17, 4], 2: [17, 0], 3: [17, 4], 4: [21, 8], 5: [22, 8], 6: [19, 6] };

// The sheep, 18 × 13: a cloud of wool, a dark face, a bell
const FLEECE = [
  "..nn.nnn.nn.......", ".nnnnnnnnnnnn.....", "nnnnnnnnnnnnnn....", ".nnnnnnnnnnnnn....", "nnnnnnnnnnnnnn....", ".mnnnnnnnnnnm.....", "..mmm.mmm.mmm.....",
];
const LEGS = ["..f.f....f.f......", "..f.f....f.f......", "..k.k....k.k......"];
const TROT = ["..f.f....f.f......", ".f...f..f...f.....", ".k...k..k...k....."];
const HEAD = [".nnnn..", "mnnnnf.", "ffffnkf", "..fffff", "..ffffp"];
const BLIND = fr(HEAD, { 2: "fffffff" });
const BELL = [".y.", "yyy"];
const sheep = (legs, head, x, y) => {
  let f = stamp(stamp(blank(18, 13), FLEECE, 0, 3), legs, 0, 10);
  f = stamp(f, BELL, 11, 9);
  return stamp(f, head, x, y);
};
const BACK = mirror(HEAD);
const EWE = [
  sheep(LEGS, HEAD, 11, 4), sheep(TROT, HEAD, 11, 4),
  sheep(LEGS, BACK, 7, 0), sheep(TROT, BACK, 7, 0),
  sheep(LEGS, HEAD, 11, 6), sheep(LEGS, HEAD, 11, 8),
  sheep(LEGS, HEAD, 11, 0), sheep(TROT, HEAD, 11, 0),
  sheep(LEGS, BLIND, 11, 0), sheep(TROT, BLIND, 11, 0),
  sheep(LEGS, HEAD, 11, 2),
];
const E = { STAND: 0, AWAY: 2, BOW1: 4, BOW2: 5, CARRY: 6, BLIND: 8, NOD: 10 };
// where it hangs from the sheep's mouth
const MOUTH = { 6: [17, 5], 8: [17, 5], 10: [17, 7] };

const LANTERN = [".aaa.", ".a.a.", "ayyya", "aynya", "ayyya", "aaaaa"];
const ART = { walker: { frames: MAN, pal: PAL2 }, sheep: { frames: EWE, pal: PAL2 }, lantern: { frames: [LANTERN], pal: PAL2 } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["fog"] };
const PACE = 38; // px a second: nobody hurries in fog
const APART = 28; // px from the middle, each: room for the lowest bow behind the lantern

function play(run) {
  let goHome = null;
  return skit(run, { w: 130, h: 30, max: 270, cycle: 800, leave: () => goHome && goHome() }, async (S) => {
    const d = S.d, sp = sprites();
    const ewe = S.add(sp.sheep, "sheep", { n: 2 }), man = S.add(sp.walker, "walker", { n: 2 });
    const lamp = (name) => {
      const a = S.add(sp.lantern, name);
      a.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(34, sp.lantern.w / 2, 10, { opacity: 0.85 }));
      return a;
    };
    // who carries a lantern has it as a.lamp; where it hangs when a stands at x, showing frame f
    man.lamp = lamp("lantern");
    const spot = (a, f, x) => {
      const rows = a === man ? MAN : EWE, [col, row] = a === man ? HELD[f] || HELD[0] : MOUTH[f];
      return [x + (col - (rows[0][0].length - 1) / 2) * 2 * a.d, S.y - (rows[0].length - row - LANTERN.length) * 2];
    };
    const hang = (a) => a.lamp && S.place(a.lamp, ...spot(a, a.shows, a.x), 1);
    const show = (a, f, dir) => {
      S.pose(a, f, dir);
      a.shows = f;
      hang(a);
    };
    const walkAs = (a, f, dir) => {
      a.carry = f || null;
      S.pose(a, -1, dir);
      a.shows = f;
      hang(a);
    };
    const slide = (a, x, ms) => Promise.all([S.slide(a, x, ms), a.lamp && S.slide(a.lamp, spot(a, a.shows, x)[0], ms)]).then(([ok]) => ok);
    // all move together for ms, in short steps so that the act can stop between them
    const glide = async (list, ms) => {
      const n = Math.max(1, Math.ceil(ms / 450)), from = list.map(([a]) => a.x);
      for (let i = 1; i <= n; i++) await S.go(Promise.all(list.map(([a, x], k) => slide(a, from[k] + ((x - from[k]) * i) / n, ms / n))).then((v) => v.every(Boolean)));
    };
    const wait = async (ms) => {
      for (; ms > 0; ms -= 400) await S.go(S.wait(Math.min(400, ms)));
    };
    let other = null;
    goHome = async () => {
      // face to face with room between them, a nod, and each goes back its own way;
      // whoever has the lantern keeps it, and the other sheep fades with its own
      if (other) for (const a of [other, other.lamp]) S.fade(a, 1, 0, 400);
      show(man, man.lamp ? M.STAND : M.EMPTY, d);
      show(ewe, ewe.lamp ? E.CARRY : E.STAND, -d);
      const close = Math.max(0, 48 - (ewe.x - man.x) * d) / 2;
      if (close) await $(Promise.all([slide(man, man.x - d * close, 350), slide(ewe, ewe.x + d * close, 350)]));
      show(man, M.BOW1);
      show(ewe, ewe.lamp ? E.NOD : E.BOW1);
      await $(S.wait(600));
      walkAs(man, man.lamp ? 0 : M.EMPTY, -d);
      walkAs(ewe, ewe.lamp ? E.CARRY : 0, d);
      const far = S.wide * 0.5 + 40;
      slide(man, man.x - d * far, 2400);
      slide(ewe, ewe.x + d * far, 2400);
      await $(S.wait(1600));
    };

    // the walker feels the way in; the sheep comes the other way, looking back
    const mid = S.X(0.5);
    S.place(ewe, S.leg.x1 + d * 24, S.y, -d);
    S.place(man, man.x, S.y, d);
    walkAs(man, 0);
    walkAs(ewe, E.AWAY);
    await glide([[man, mid - d * 17], [ewe, mid + d * 17]], (Math.abs(mid - d * 17 - man.x) / PACE) * 1000);
    show(man, M.HIGH); // something there? too late
    await glide([[man, mid - d * 11], [ewe, mid + d * 11]], 160);
    show(ewe, E.AWAY);
    S.land(ewe);
    S.land(man);
    await wait(200);
    show(ewe, E.STAND);
    S.mark(man, "bang");
    S.mark(ewe, "bang", { at: 8 });
    await glide([[man, mid - d * 14], [ewe, mid + d * 14]], 120); // a start, and the sheep's face is seen
    await wait(700);
    await glide([[man, mid - d * APART], [ewe, mid + d * APART]], 500);
    show(man, M.STAND);
    await wait(400);
    // apologies
    show(man, M.HAT);
    await wait(700);
    show(ewe, E.BOW1);
    await wait(700);
    show(man, M.BOW1);
    await wait(700);
    show(ewe, E.BOW2);
    await wait(700);
    show(man, M.BOW2);
    await wait(900);
    show(man, M.STAND);
    show(ewe, E.STAND);
    await wait(600);
    // both set off at once and stop nose to nose, both make room at once: and again, quicker
    const step = async (to, ms, rest) => {
      walkAs(man, 0, d);
      walkAs(ewe, 0, -d);
      await glide([[man, mid - d * to], [ewe, mid + d * to]], ms);
      show(man, M.STAND);
      show(ewe, E.STAND);
      await wait(rest);
    };
    for (const [ms, rest] of [[380, 550], [260, 450]]) {
      await step(17, ms, 350);
      await step(APART + 4, ms, rest);
    }
    S.mark(man, "ask");
    S.mark(ewe, "ask", { at: 8 });
    await step(APART, 200, 1200);
    if (S.rare) { // another sheep, with a lantern of its own, and business of its own; two heads turn after it
      other = S.add(sp.sheep, "other", { n: 2 });
      other.lamp = lamp("lantern2");
      S.place(other, S.leg.x1 + d * 30, S.y, -d);
      walkAs(other, E.BLIND);
      const pass = (x) => glide([[other, x]], (Math.abs(x - other.x) / 48) * 1000);
      show(ewe, E.AWAY);
      await pass(ewe.x - d * 14);
      show(ewe, E.STAND);
      await pass(man.x - d * 14);
      show(man, M.STAND, -d);
      S.mark(man, "ask");
      await pass(S.leg.x0 - d * 40);
      other = null;
      show(man, M.STAND, d);
      await wait(700);
    }
    // the lantern changes hands (and mouth)
    show(man, M.OFFER);
    await wait(900);
    show(ewe, E.CARRY);
    await glide([[man, ewe.x - d * 32]], 500);
    await wait(300);
    [ewe.lamp, man.lamp] = [man.lamp, null];
    hang(ewe);
    show(man, M.FOLLOW);
    await wait(900);
    show(ewe, E.CARRY, d); // it turns to lead the way
    await glide([[man, ewe.x - d * 27]], 400);
    show(man, M.FOLLOW);
    await wait(700);
    const end = S.X(1) + d * 52, far = Math.abs(end - ewe.x);
    walkAs(ewe, E.CARRY);
    walkAs(man, M.FOLLOW);
    await glide([[ewe, end], [man, end - d * 27]], (far / 48) * 1000);
  });
}

defineSeason({
  id: "fog-lantern",
  name: "The lost lamp",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "fog", phase: "afternoon", band: "mild" },
    actor: { name: "the walker", select: '[data-sf-actor="walker"]' },
  },
  internals: { WHEN, MAN, EWE, M, E, LANTERN, ART, sprites },
});
