// burrow-rabbit: everyday show, in exceptional weather: a rabbit looks out of its burrow, thinks better of it, hangs up a sleeping sign and stays at home
//
// Stateless; one act (helpers/skit.js, skit) per sequence. Calm on purpose: this weather may be a real warning.

// ---- art: the rabbit 12 × 14 from the front; its lowest rows stay in the hole
const BUN_PAL = { ...PAL, m: "#b98050", h: "#e3b98a", p: "#f29bb0", n: "#fff6ea" };
const HEAD = [
  "...mmmmmm...",
  "..mmmmmmmm..",
  ".mmkmmmmkmm.",
  ".mnnnppnnnm.",
  ".mnnnnnnnnm.",
  "..mmnnnnmm..",
  "..mmmmmmmm..",
  ".mmmmmmmmmm.",
];
const UP = [".hh......hh.", ".mph....hpm.", ".mpm....mpm.", ".mpm....mpm.", "..mpm..mpm..", "..mpm..mpm.."];
const APART = ["hh........hh", "mph......hpm", "mppm....mppm", ".mppm..mppm.", "..mpm..mpm..", "...mm..mm..."];
const ONE = [".hh.........", ".mph........", ".mpm........", ".mpm..hhhhh.", "..mpm.mpppm.", "..mpm..mmm.."];
const FRONT = [...UP, ...HEAD];
const LOOK = fr(FRONT, { // the head turned: the muzzle out to the left
  0: "...hh....hh.", 1: "...mph...mph", 2: "...mpm...mpm", 3: "...mpm...mpm", 4: "...mpm..mpm.", 5: "...mpm..mpm.",
  8: ".mkmmkmmmmm.", 9: "pnnnmmmmmmm.", 10: "nnnnnmmmmmm.", 11: ".nnnmmmmmm..",
});
const THINK = fr([...ONE, ...HEAD], { 8: ".mkkmmmmkkm.", 10: ".mnnnnnnhhm.", 11: "..mmnnnhhhm.", 12: "..mmmmmmhhm.", 13: ".mmmmmmmhhm." });
const WASH = [ // one ear pulled down over the cheek, both paws on it, eyes shut
  ".hh.........", ".mph........", ".mpm........", ".mpm........", "..mpm..hhh..", "..mpm.mpppm.",
  "...mmmmmmppm", "..mmmmmmmmpm", ".mkkmmmkkmpm", ".mnnnppnhhpm", ".mnnnnnhhhhm", "..mmnnnnhhm.", "..mmmmmmmm..", ".mmmmmmmmmm.",
];
const WASH2 = fr(WASH, { 9: ".mnnnppnnmpm", 10: ".mnnnnnnnmpm", 11: "..mmnnnnhhpm", 12: "..mmmmmhhhhm", 13: ".mmmmmmmhhm." });
const BUN = [FRONT, [...APART, ...HEAD], [...ONE, ...HEAD], LOOK, THINK, WASH, WASH2];
const F = { FRONT: 0, APART: 1, ONE: 2, LOOK: 3, THINK: 4, WASH: 5, WASH2: 6 };
const LITTLE = ["hm.mh", "mp.pm", "mp.pm", "mp.pm", "mmmmm", "mkmkm"];
// the arm out of the hole, 28 × 19: its foot stays there while the paw goes k steps of 2 to the right
const PAW = [".h.hh.h.", "hhohhohh", "hhhhhhhh", ".hhhhhh."];
const ARM = Array.from({ length: 11 }, (_, k) => Array.from({ length: 19 }, (_, y) => {
  const at = Math.round(2 * k * Math.min(1, Math.max(0, (16 - y) / 13)));
  return (y < 4 ? ".".repeat(2 * k) + PAW[y] : ".".repeat(at + 2) + "mmmm").padEnd(28, ".");
}));
// a pale board on a string, with its own outline: the rabbit's head, its eyes shut
const BOARD = [
  "......ssss......",
  "...sss....sss...",
  "..s..........s..",
  ".oooooooooooooo.",
  "obbbddbbbbddbbbo",
  "obbdmmdbbdmmdbbo",
  "obbdmpdbbdpmdbbo",
  "obbdmpdbbdpmdbbo",
  "obbdmpddddpmdbbo",
  "obbdmmmmmmmmdbbo",
  "obdmmmmmmmmmmdbo",
  "obdmkkmmmmkkmdbo",
  "obdmmnnppnnmmdbo",
  "obbdmnnnnnnmdbbo",
  "obbbddddddddbbbo",
  ".oooooooooooooo.",
];
const ZED = ["ggggggg", ".....gg", "....gg.", "...gg..", "..gg...", ".gg....", "ggggggg"];
// the burrow, 39 × 20: the earth with its round hole; a forked twig on the right holds the sign
const MOUND_PAL = { ...PAL, i: "#8d6748", j: "#b08a62", q: "#1d130d" };
const MOUND = [
  ".................................aa..aa",
  "..................................aaaa.",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "...................................aa..",
  "..........jjjjjjjjj................aa..",
  "......jjjjqqqqqqqqqqqjjjj..........aa..",
  "....jjiiqqqqqqqqqqqqqqqiijj........aa..",
  "..jiiiqqqqqqqqqqqqqqqqqiiiij.......aa..",
  ".iiiiiqqqqqqqqqqqqqqqqqiiiii.......aa..",
  ".iiiiiiqqqqqqqqqqqqqqqiiiiii.......aa..",
  "iiiiaiiiijjjjjjjjjjjiiiiaiiii......aa..",
  "iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiaaii",
];
// its front: what of the earth stands before somebody in the hole
const LIP = MOUND.map((r, y) => (y < 15 ? "" : r.slice(0, 29).replace(/q/g, ".")).padEnd(39, "."));
const ART = {
  rabbit: { frames: BUN, pal: BUN_PAL },
  little: { frames: [LITTLE], pal: BUN_PAL },
  paw: { frames: ARM, pal: BUN_PAL },
  board: { frames: [BOARD], pal: { ...BUN_PAL, b: "#f7e2b4", s: "#a07a48", d: "#7a4a28" }, ring: false },
  zed: { frames: [ZED], pal: PAL },
  mound: { frames: [MOUND], pal: MOUND_PAL },
  lip: { frames: [LIP], pal: MOUND_PAL },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["exceptional"] };

function play(run) {
  let bun = null, paw, board, seen = false, hung = false; // for leave
  const to = (S, a, x, y, ms, easing = "ease-in-out") => {
    const from = S.at(a, a.x, a.y);
    a.x = x;
    a.y = y;
    return S.move(a.el, [from, S.at(a, x, y)], ms, easing);
  };
  // up or down in the hole until px of it are above the edge
  const rise = (S, a, px, ms) => to(S, a, a.x, S.y + a.h - px, ms);
  const leave = async (S) => {
    if (!seen) return; // nobody has looked out yet: the earth just fades
    await $(Promise.all((hung ? [paw] : [paw, board]).map((a) => S.fade(a, 1, 0, 300))));
    S.pose(bun, F.FRONT, 1);
    await $(rise(S, bun, 38, 500)); // it sits up at the hole
    for (const [f, d, ms] of [[F.LOOK, 1, 350], [F.LOOK, -1, 350], [F.WASH, 1, 300], [F.WASH2, 1, 250], [F.WASH, 1, 250], [F.WASH2, 1, 250]]) {
      S.pose(bun, f, d);
      await $(S.wait(ms));
    }
  };

  return skit(run, { w: 150, h: 40, leave }, async (S) => {
    const x = Math.round(S.X(0.45)), art = sprites();
    const piece = (name) => {
      const sp = art[name], el = frameEl(sp, 0, x - 34, S.y - sp.h + 2);
      el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
      el.dataset.burrow = name;
      el.style.transform = `translateY(${sp.h}px)`;
      return el;
    };
    const mound = piece("mound"), lip = piece("lip");
    S.floor.appendChild(mound);
    bun = S.add(art.rabbit, "rabbit");
    const little = S.rare ? S.add(art.little, "little") : null;
    paw = S.add(art.paw, "paw");
    board = S.add(art.board, "sign");
    const z = S.add(art.zed, "zed");
    S.floor.appendChild(lip);
    for (const a of [bun, little, board, paw]) {
      if (!a) continue;
      S.place(a, x - 2, S.y + a.h, 1);
      S.pose(a, 0, 1);
    }
    bun.el.style.opacity = paw.el.style.opacity = board.el.style.opacity = 1;
    const face = async (f, ms, d = 1) => {
      S.pose(bun, f, d);
      await S.go(S.wait(ms));
    };

    await S.go(Promise.all([mound, lip].map((el) => S.move(el, [{ transform: el.style.transform }, { transform: "translateY(0px)" }], 700, "ease-out"))));
    await S.go(S.wait(800));
    seen = true;
    await S.go(rise(S, bun, 24, 900)); // two ears
    await face(F.FRONT, 600);
    await face(F.APART, 900);
    await face(F.ONE, 900);
    await face(F.FRONT, 400);
    await S.go(rise(S, bun, 36, 900)); // then eyes and nose
    await face(F.FRONT, 600);
    await face(F.LOOK, 1400);
    await face(F.FRONT, 300);
    await face(F.LOOK, 1400, -1);
    await face(F.FRONT, 600);
    await face(F.THINK, 1600);
    await face(F.FRONT, 400);
    await S.go(rise(S, bun, 0, 900)); // better not
    await S.go(S.wait(700));

    // the paw brings the sign up by its string and hangs it on the twig
    const reach = async (k, ms) => {
      S.pose(paw, k, 1);
      if (!hung) S.place(board, x + 4 * k, S.y - 6, 1);
      hung ||= k === 10;
      await S.go(S.wait(ms));
    };
    S.place(board, x, S.y + 36, 1);
    S.place(paw, x + 20, S.y + 42, 1);
    await S.go(Promise.all([to(S, board, x, S.y - 6, 1000), to(S, paw, x + 20, S.y, 1000)]));
    S.floor.append(board.el); // over the earth from here
    await S.go(S.wait(500));
    for (let k = 1; k <= 10; k++) await reach(k, 90);
    await S.go(S.wait(600));
    for (let k = 9; k >= 6; k--) await reach(k, 70);
    await S.go(to(S, paw, paw.x - 40, S.y + paw.h, 700, "ease-in")); // back along its own slope

    const zed = () => { // out of the dark of the hole
      const at = (up, opacity, offset) => ({ ...S.at(z, x - 2, S.y - up), opacity, offset });
      return S.move(z.el, [at(0, 0, 0), at(5, 1, 0.12), at(24, 1, 0.65), at(36, 0, 1)], 2200, "linear");
    };
    await S.go(S.wait(500));
    await S.go(zed());
    if (little) { // once more: and somebody very small beside
      S.place(little, x - 15, S.y + little.h);
      S.place(bun, x + 2, S.y + bun.h, 1); // moves over, out of sight
      S.pose(bun, F.FRONT, 1);
      await S.go(rise(S, bun, 24, 800));
      await S.go(S.wait(400));
      await S.go(rise(S, little, 20, 700));
      await S.go(S.wait(1800));
      await S.go(Promise.all([rise(S, little, 0, 700), rise(S, bun, 0, 900)]));
      await S.go(S.wait(500));
    }
    await S.go(zed());
    await S.go(S.move(S.floor, [{ opacity: 1 }, { opacity: 0 }], 800));
  });
}

defineSeason({
  id: "burrow-rabbit",
  name: "Sit it out",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "exceptional", phase: "afternoon", band: "mild" },
    actor: { name: "the rabbit", select: '[data-sf-actor="rabbit"]' },
  },
  internals: { WHEN, BUN, F, MOUND, LIP, ARM, ART, sprites },
});
