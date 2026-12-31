// biscuit-bath: everyday show, on a freezing, cold or cool, grey, wet or snowy day with no holiday: two biscuits soak in a mug as in a hot tub, and one stays in too long
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: round biscuits 30 × 14, facing right; rows 0…10 are above the rim of the mug, 11…13 hang over it
// E the crinkled rim, B the biscuit, L its light top, H the holes, W soaked
const BISCUIT_PAL = { ...PAL, B: "#eab765", E: "#b8742a", L: "#f9d995", H: "#8f5420", W: "#9c6134" };
const BIS_NONE = ".".repeat(24);
const BIS_OPEN = [
  ".........E.EE.E.........",
  "........EELLLLEE........",
  "......EELLBBBBBBEE......",
  ".......EBBHBBHBBE.......",
  "......EBBBBBBBBBBE......",
  ".....EEBBkBBBBkBBEE.....",
  "......EBBkBBBBkBBE......",
  ".....EEHBBBBBBBBHEE.....",
  "......EBBkBBBBkBBE......",
  "..BBBBBEBBkkkkBBEBBBBB..",
  "..BB...EBBBBBBBBE...BB..",
  ".BBB................BBB.",
  ".B.B................B.B.",
  BIS_NONE,
];
const bisShift = (f, n) => f.map((r, i) => (i > 8 ? r : n > 0 ? ".".repeat(n) + r.slice(0, -n) : r.slice(-n) + ".".repeat(-n)));
const BIS_SHUT = fr(BIS_OPEN, { 5: ".....EEBBBBBBBBBBEE.....", 6: "......EBkkBBBBkkBE......" });
const BIS_LEAN = fr(bisShift(BIS_SHUT, -2), { 9: "..BBBEBBkkkkBBEBBBBBBB..", 10: "..BB.EBBBBBBBBE.....BB.." }); // back against the side, eyes closed
const BIS_NOD = [BIS_NONE, BIS_NONE, ...BIS_LEAN.filter((r, i) => i !== 4 && i !== 7)];
const BIS_LOOK = fr(bisShift(fr(BIS_OPEN, { 5: ".....EEBBBBkBBBkBEE.....", 6: "......EBBBBkBBBkBE......", 8: "......EBBBBBkkBBBE......" }), 1), { 9: "..BBBBBBEBBBBkkBBEBBBB..", 10: "..BB....EBBBBBBBBE..BB.." });
const BIS_PUFF = fr(BIS_SHUT, { 7: "....EEBBBBBBBBBBBBEE....", 8: "....EBBBBBBkkBBBBBBE....", 9: "..BBBEBBBBBkkBBBBBEBBB.." });
// the soft one: smiling on, its top folding back and over the rim
const SOFT_LOW = { 9: "..BBBBBEBkkkkkkBEBBBBB..", 10: BIS_OPEN[10], 11: BIS_OPEN[11], 12: BIS_OPEN[12], 13: BIS_NONE };
const BIS_SAG1 = fr(BIS_OPEN, {
  ...SOFT_LOW,
  0: BIS_NONE,
  1: "....E.EE.E..............",
  2: "...ELLLLLLLEE...........",
  3: "....EWBBBBBBBBEE........",
  4: "......EBHBBBBHBBBE......",
  5: BIS_SHUT[5],
  6: BIS_SHUT[6],
  8: "......EBkBBBBBBkBE......",
});
const BIS_SAG2 = fr(BIS_OPEN, {
  ...SOFT_LOW,
  0: BIS_NONE,
  1: BIS_NONE,
  2: "....EEEEEE..............",
  3: "..EEWLLLLLEEEE..........",
  4: "..EWWEBBBBBBBBEEE.......",
  5: "..EWE.EBHBBBBHBBBE......",
  6: "...E.EEBBBBBBBBBBEE.....",
  7: "......EBkkBBBBkkBE......",
  8: ".....EEBkBBBBBBkBEE.....",
});
const BIS_SAG3 = [
  BIS_NONE,
  BIS_NONE,
  BIS_NONE,
  BIS_NONE,
  "....EEEEEEE.............",
  "..EEWLLLLLLEEEEE........",
  ".EWWWEBBBBBBBBBBEE......",
  ".EWWE.EBHBBBBBBHBE......",
  ".EWE.EEBkkBBBBkkBEE.....",
  ".EWE...EBkkkkkkBEBBBBB..",
  ".EWE...EBBBBBBBBE...BB..",
  ".EWWE...............BBB.",
  ".EWWE...............B.B.",
  "..EE....................",
];
const bisPad = (f) => f.map((r) => `...${r}...`);
// the firm one's arm goes under the other's, then it heaves, eyes pressed shut
const ONE_HAND = { 11: "....BBB.......................", 12: "....B.B......................." };
const BIS_REACH = fr(bisPad(BIS_LOOK), { ...ONE_HAND, 8: "..........EBBBBBkkBBBE..BB....", 9: ".....BBBBBBEBBBBkkBBEBBBBB....", 10: ".....BB....EBBBBBBBBE........." });
const EFFORT = { 4: "......EBkBBBBBBkBE......", 5: BIS_OPEN[5], 6: "......EBkBBBBBBkBE......" };
const BIS_PULL = fr(bisPad(bisShift(fr(BIS_OPEN, EFFORT), -2)), { ...ONE_HAND, 8: ".......EBBBkkkkBBBE.....BB....", 9: ".....BBBEBkBBBBkBEBBBBBBBB....", 10: ".....BB.EBBBBBBBBE............" });
// the soft one while it is held: that arm up, over the other's
const HELD_ARM = { 5: [24, "BB"], 6: [23, "BB"], 7: [21, "BBB"] };
const bisHeld = (f) => bisPad(f).map((r, i) => {
  if (i > 8) return r.slice(0, 20).padEnd(30, ".");
  const [at, arm] = HELD_ARM[i] || [0, ""];
  return r.slice(0, at) + arm + r.slice(at + arm.length);
});
// out of the mug, the whole round of it, on two short legs
const bisOut = (f, low) => fr(f, { 9: f[9].replace("..BBBBB", "....BBB").replace("BBBBB..", "BBB...."), 10: "....BBEEBBBBBBBBEEBB....", 11: "........EEBHHBEE........", 12: low[0], 13: low[1] });
const APART = [".......EE..EE..EE.......", "......kkk......kkk......"], TOGETHER = [".........EEEEEE.........", ".........kkk.kkk........"];
const BIS_DIVE = fr(bisOut(BIS_PUFF, [".........E.EE.E.........", BIS_NONE]), { 9: ".....EBBBBBkkBBBBBE.....", 10: "......EEBBBBBBBBEE......" }); // no arms: nothing sticks out of the mug
const BIS_FRAMES = [
  ...[BIS_OPEN, BIS_LEAN, BIS_NOD, BIS_LOOK, BIS_PUFF, BIS_SAG1, BIS_SAG2, BIS_SAG3].map(bisPad), BIS_REACH, BIS_PULL,
  ...[bisOut(BIS_OPEN, APART), bisOut(BIS_OPEN, TOGETHER), bisOut(BIS_SAG2, APART), bisOut(BIS_SAG2, TOGETHER), BIS_DIVE].map(bisPad),
  ...[BIS_SAG3, BIS_SAG2, BIS_SAG1].map(bisHeld),
];
const F = { OPEN: 0, LEAN: 1, NOD: 2, LOOK: 3, PUFF: 4, SAG1: 5, SAG2: 6, SAG3: 7, REACH: 8, PULL: 9, OUT: 10, SOGGY: 12, DIVE: 14, HELD3: 15, HELD2: 16, HELD: 17 };

// a wide mug, the handle on the left
const MUG = Array.from({ length: 11 }, (_, i) => {
  const handle = ["", "..MMM", ".MM..", "MM...", "MM...", "MM...", ".MM..", "..MMM"][i] || ".....";
  const bowl = i === 0 ? "T".repeat(34) : i === 1 ? "D".repeat(34) : i === 10 ? ".." + "D".repeat(30) + ".." : "MMTT" + "M".repeat(26) + "DDDD";
  return handle + bowl;
});
const SPOON = [ // aslant, as it stands in a mug; the hollow of its bowl is the darker part
  "..................TTS.",
  ".................TTSSZ",
  ".................TSSZ.",
  "...............TTSZ...",
  ".............TTSZ.....",
  "...........TTSZ.......",
  "....TTTT.TTSZ.........",
  "..TTSSSSTSSZ..........",
  ".TSZZZZSSSZ...........",
  "TSZZZZZZSZ............",
  "TSZZZZZSSZ............",
  "TSSZZZSSZ.............",
  ".TSSSSSZ..............",
  "..ZZZZZ...............",
];
const WISP = [".gg.", "gg..", "gg..", ".gg.", "..gg", "..gg", ".gg."];
const DRIP = ["..v..", ".vvv.", ".vvv.", "vvvvv", "vvvvv", ".vvv."];
const ART = {
  biscuit: { frames: BIS_FRAMES, pal: BISCUIT_PAL },
  mug: { frames: [MUG], pal: { ...PAL, M: "#2f9e9a", D: "#1f6f70", T: "#7fd6cd" } },
  spoon: { frames: [SPOON], pal: { ...PAL, S: "#c3ccd8", T: "#f1f5fa", Z: "#8793a3" } },
  wisp: { frames: [WISP], pal: { ...PAL, g: "#c3d0de" }, ring: false },
  drip: { frames: [DRIP], pal: PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["cloudy", "fog", "rainy", "pouring", "snowy-rainy", "snowy"], band: ["freezing", "cold", "cool"], phase: ["morning", "afternoon", "dusk"] };

const rise2 = (S, a, x, y, ms, easing) => { const x0 = a.x, y0 = a.y; a.x = x; a.y = y; return S.move(a.el, [S.at(a, x0, y0), S.at(a, x, y)], ms, easing); };
const behind = (S, a) => S.floor.insertBefore(a.el, S.tub.mug.el); // the mug's front hides it below the rim

// Drops fall from a biscuit as it walks from x0 to x1, as far as x = end.
async function drips(S, x0, x1, ms, end) {
  const n = Math.floor(ms / 280);
  for (let i = 0; i < n && (await S.wait(280)); i++) {
    const x = x0 + ((x1 - x0) * (i + 1)) / (n + 1) + 8;
    if (x < end) return;
    S.toss(sprites().drip, 0, { x, y: S.y - 8 }, { x, y: S.y + 1 }, 0, 260);
  }
}

// Both climb out, one after the other, and walk off to the left, dripping;
// the mug sinks back into the card. quick: the weather went, so they fade.
async function climbOut(S, quick) {
  const { mug, firm, soft } = S.tub;
  const one = async (a, f, dx, wait) => {
    await $(S.wait(wait));
    behind(S, a);
    S.pose(a, f, -1);
    await $(rise2(S, a, a.x, S.y - 22, quick ? 260 : 400, "ease-out"));
    S.floor.appendChild(a.el); // it stands on the rim
    await $(S.wait(quick ? 150 : 400));
    await $(S.jump(a, mug.x + dx, S.y, 8, f, 420));
    S.land(a);
    S.pose(a, f, -1);
    await $(S.wait(quick ? 0 : 250));
    const x0 = a.x, edge = Math.min(S.leg.x0, S.leg.x1), x1 = quick ? x0 - 60 : edge - 40;
    const ms = quick ? 1100 : (Math.abs(x0 - x1) / 70) * 1000;
    S.cycle(a, f, 2, 340, -1);
    drips(S, x0, x1, ms, quick ? x0 - 20 : edge + 45);
    if (quick) S.fade(a, 1, 0, ms);
    await $(rise2(S, a, x1, S.y, ms));
    a.el.style.opacity = "0";
  };
  const gone = async () => {
    await $(S.wait(quick ? 800 : 1600));
    await $(rise2(S, mug, mug.x, S.y + mug.h, 600, "ease-in"));
  };
  await Promise.all([one(firm, F.OUT, -108, 0), one(soft, F.SOGGY, -64, quick ? 150 : 500), gone()]);
}

async function bathLeave(S) {
  const t = S.tub;
  if (!t) return;
  t.steam = false;
  if (t.spoon) await $(Promise.all([S.fade(t.spoon, +getComputedStyle(t.spoon.el).opacity, 0, 300), rise2(S, t.spoon, t.spoon.x, t.spoon.y - 12, 300)]));
  if (!t.out) await climbOut(S, true);
}

function play(run) {
  return skit(run, { w: 260, h: 34, max: 420, leave: bathLeave }, async (S) => {
    const art = sprites(), y0 = S.y;
    const mug = S.add(art.mug, "mug"), soft = S.add(art.biscuit, "soft-biscuit"), firm = S.add(art.biscuit, "biscuit");
    const mx = S.X(0.5), bowl = mx + 5, down = mug.h; // the bowl's middle; how far under the edge they start
    const t = (S.tub = { mug, firm, soft, steam: true, spoon: null, out: false });
    for (const [a, x, y, d] of [[mug, mx, y0, 1], [firm, bowl - 16, y0 - 16, 1], [soft, bowl + 16, y0 - 16, -1]]) {
      S.place(a, x, y + down, d);
      S.pose(a, 0, d);
    }
    await S.go(Promise.all([mug, firm, soft].map((a) => rise2(S, a, a.x, a.y - down, 900, "ease-out"))));
    (async () => {
      for (let i = 0; t.steam && (await S.wait(450)); i++) {
        if (t.steam) rise(S.run, S.floor, art.wisp, bowl + [-31, 1, 31][i % 3], y0 - [24, 40, 24][i % 3], { up: 18, ms: 1600, dx: i % 2 ? 4 : -4 });
      }
    })();
    const beat = (a, f, ms) => { S.pose(a, f); return S.go(S.wait(ms)); };
    await S.go(S.wait(600));
    await beat(firm, F.LEAN, 250);
    await beat(soft, F.LEAN, 1200);
    await beat(soft, F.NOD, 450); // a contented nod
    await beat(soft, F.LEAN, 800);
    if (S.rare) { // a spoon looks in: a deep breath, and under they go
      const spoon = (t.spoon = S.add(art.spoon, "spoon")), sx = bowl + 12; // its own bowl is 12 px left of its middle
      const dip = (x, y, ms) => rise2(S, spoon, x, y, ms, "ease-in-out"), both = (f) => { S.pose(firm, f); S.pose(soft, f); };
      S.place(spoon, sx, y0 - 52, 1);
      S.pose(spoon, 0, 1);
      behind(S, spoon);
      await S.go(Promise.all([S.fade(spoon, 0, 1, 500), dip(sx, y0 - 40, 700)]));
      both(F.PUFF);
      await S.go(S.wait(800));
      both(F.DIVE);
      behind(S, firm);
      behind(S, soft);
      await S.go(Promise.all([firm, soft].map((a) => rise2(S, a, a.x + a.d * 4, y0 + 24, 350, "ease-in"))));
      await S.go(dip(sx, y0 - 14, 600));
      await S.go(dip(sx - 14, y0 - 14, 500));
      await S.go(S.wait(300));
      await S.go(dip(sx + 14, y0 - 14, 700));
      await S.go(S.wait(300));
      await S.go(dip(sx, y0 - 40, 600));
      await S.go(Promise.all([S.fade(spoon, 1, 0, 500), dip(sx, y0 - 52, 500)]));
      t.spoon = null;
      spoon.el.remove();
      await S.go(S.wait(500));
      await S.go(Promise.all([firm, soft].map((a) => rise2(S, a, a.x - a.d * 4, y0 - 16, 500, "ease-out"))));
      S.floor.appendChild(soft.el);
      S.floor.appendChild(firm.el);
      both(F.OPEN);
      await S.go(S.wait(600)); // and breathe
    }
    S.pose(firm, F.LEAN);
    await beat(soft, F.SAG1, 900); // the other one's top goes soft
    S.pose(firm, F.LOOK);
    S.mark(firm, "ask", { up: 6, ms: 1100 });
    await S.go(S.wait(1100));
    await beat(soft, F.SAG2, 900);
    await beat(soft, F.SAG3, 1100);
    await beat(firm, F.REACH, 700); // under the arm
    S.pose(firm, F.PULL);
    for (const [f, ms] of [[F.HELD3, 500], [F.HELD2, 400], [F.HELD, 900]]) await beat(soft, f, ms); // up it comes, bit by bit, its tip still soft
    await beat(soft, F.SAG2, 180);
    S.pose(soft, F.SAG3); // and down again
    await beat(firm, F.LOOK, 1200);
    t.out = true;
    t.steam = false;
    await S.go(safe(async () => { await climbOut(S, false); return true; }));
  });
}

defineSeason({
  id: "biscuit-bath",
  name: "The biscuit bath",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "rainy", phase: "afternoon", band: "cold" },
    actor: { name: "a biscuit", select: '[data-sf-actor="biscuit"]' },
  },
  internals: { WHEN, BIS_FRAMES, F, MUG, ART, sprites },
});
