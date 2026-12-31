// private-cloud: everyday show, on a cool to hot, sunny or partly cloudy morning or afternoon with no holiday: one snail has its own small rain cloud, which hurries, stops and steps back when the snail does
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the snail 22 × 14 facing right, foot on the bottom row
const SNAIL_PAL = { ...PAL, c: "#d9803a", t: "#f2b56a", z: "#96491f", h: "#c3d67c", j: "#8da652" }; // shell, its light and its spiral; body and foot
const SHELL = [ // rows 5 to 12, columns 0 to 14
  ".....cccccc....",
  "...ccttttttcc..",
  "..cttzzzzzzttc.",
  "..ctzttttttztc.",
  ".cctztzzzztztc.",
  ".cctztzttztztc.",
  ".cctzttzztttzc.",
  "..ccttzzzzzzcc.",
];
// the shell (lifted by up rows) with a front beside it: the front's rows end
// just above the foot, each at the right edge (a head bent back is wider)
const snail = (front, foot, up = 0) => Array.from({ length: 14 }, (_, y) => {
  if (y === 13) return foot;
  const s = SHELL[y - 5 + up] || "...............", f = front[y - 13 + front.length] || ".......";
  return s.slice(0, 22 - f.length) + (f[0] === "." && y >= 11 ? "h" : f[0]) + f.slice(1);
});
const CRAWL = [
  snail(["kk..kk.", "hk..hk.", ".h..h..", ".h..h..", ".hhhh..", "hhhhhh.", "hhhhhh.", "hhhhhh.", "hhhhh..", "hhhhh.."], "jhhhhhhhhhhhhhhhhhhj.."),
  snail([".kk..kk", ".hk..hk", "..h..h.", "..hhhh.", ".hhhhhh", ".hhhhhh", "hhhhhhh", "hhhhhh.", "hhhhhh."], "jhhhhhhhhhhhhhhhhhhhj."),
  snail(["..kk.kk", "..hk.hk", "..hhhh.", "..hhhhh", ".hhhhhh", "hhhhhhh", "hhhhhhh", "hhhhhhh"], "jhhhhhhhhhhhhhhhhhhhhj", 1),
  snail(["kk...kk", "hk...hk", ".h..h..", ".hhhh..", "hhhhhh.", "hhhhhh.", "hhhhhh.", "hhhhh..", "hhhhh.."], "jhhhhhhhhhhhhhhhhhhj..", 1),
];
// the head up and bent back, to the cloud
const LOOK = snail(["kk..kk....", "hk..hk....", ".h..h.....", ".hhhhhh...", "..hhhhhhh.", "...hhhhhh.", ".hhh...", "hhhh...", "hhhhh..", "hhhhh..", "hhhhh..", "hhhh...", "hhhh..."], "jhhhhhhhhhhhhhhhhhj...");
const HURRY = [
  snail(["kk.....", "khhkk..", "..hhkhh", "....hhh", "..hhhhh", ".hhhhhh", "hhhhhhh", "hhhhhhh"], "jhhhhhhhhhhhhhhhhhhhhj"),
  snail(["kk.kk..", "khhkhh.", ".hhhhhh", "...hhhh", ".hhhhhh", "hhhhhh.", "hhhhhh."], "jhhhhhhhhhhhhhhhhhhhj.", 1),
];
const BRAKE = snail(["...hhhk", "..hh.kk", ".hhhhhk", "hhhhhkk", "hhhhhh.", "hhhhhh.", "hhhhhh."], "jhhhhhhhhhhhhhhhhhhhj.");
const DROOP = snail([".hhh...", "hhhhhh.", "hhhhhhh", "hhhhkhk", "hhhhhkk"], "jhhhhhhhhhhhhhhhhhhhj.");
const REAR = [ // the leaf's stalk held to its chest, on the last column
  snail(["kk.kk..", "hk.hk..", "h..h...", "hhhhh..", "hhhhh..", "hhhhhhh", "hhhhhhh", "hhhhh..", "hhhh...", "hhhh..."], "jhhhhhhhhhhhhhhhhhj..."),
  snail(["kk.kk..", "hk.hk..", "h..h...", "hhhhh..", "hhhhhhh", "hhhhhhh", "hhhhh..", "hhhhh..", "hhhhh.."], "jhhhhhhhhhhhhhhhhhhj..", 1),
  snail(["hh.hh..", "kk.kk..", "hhhhh..", "hhhhh..", "hhhhhhh", "hhhhhhh", "hhhhh..", "hhhh...", "hhhh..."], "jhhhhhhhhhhhhhhhhhj..."), // content: the eyes drawn in and shut
];
const SNAIL = [...CRAWL, LOOK, ...HURRY, BRAKE, DROOP, ...REAR];
const F = { STAND: 0, LOOK: 4, HURRY: 5, BRAKE: 7, DROOP: 8, REAR: 9, DRY: 11 };

const CLOUD_PAL = { ...PAL, q: "#aab3c0", i: "#d3dae3", m: "#7d8798" };
const CLOUD = [[
  "......iiii........",
  "....iiiqqqi.iii...",
  "...iqqqqqqqiqqqi..",
  ".iiqqqqqqqqqqqqqi.",
  "iqqqqqqqqqqqqqqqqi",
  "qqqqqqqqqqqqqqqqqq",
  ".mqqqqmmqqqqmmqqm.",
  "..mmmm..mmmm..mm..",
]];
const DROP = [["g.", "v.", "v.", "u."]];
const LEAF_PAL = { ...PAL, e: "#4f9e3a", h: "#86c552", j: "#2f6b28" };
const LEAF = [[ // the blade, and the stalk down to the snail's chest
  "........hhhhhhh.......",
  ".....hhhhhhhhhhhhh....",
  "...hhhhhhhjhhhhhhhh...",
  "..hhhjhhhhjhhhhjhhhh..",
  ".hhheejeeejeeejeeehhh.",
  "jjjjjjjjjjjjjjjjjjjjjj",
  "eee..eee..eee..eejj.ee",
  ...Array(9).fill(".................j...."),
]];
const ART = {
  snail: { frames: SNAIL, pal: SNAIL_PAL },
  cloud: { frames: CLOUD, pal: CLOUD_PAL },
  leaf: { frames: LEAF, pal: LEAF_PAL },
  drop: { frames: DROP, pal: PAL, ring: false },
};
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["cool", "mild", "warm", "hot"], phase: ["morning", "afternoon"] };
const HIGH = 44; // the cloud's feet above the edge
const HERO = { name: "snail" };

// The cloud's rain, pinned on it so that it goes where the cloud goes: a few
// drops falling (fall: how far, px), or (side: 1 or -1) flying sideways that way.
function rain(run, cloud, side = 0, fall = 20) {
  const sp = sprites().drop, box = document.createElement("div");
  box.dataset.rain = side ? "side" : "down";
  box.style.cssText = "position:absolute;left:0;top:0;pointer-events:none";
  for (let i = 0; i < 7; i++) {
    const x = side ? (side > 0 ? cloud.w - 6 : 2) : 4 + i * 4.6, y = side ? 2 + ((i * 3) % 7) * 2 : cloud.h - 5;
    const d = frameEl(sp, 0, x, y, { style: "opacity:0;" }), turn = side ? ` rotate(${-90 * side}deg)` : "";
    const to = side ? [side * 22, i % 3] : [0, fall + ((i * 5) % 3) * 3];
    box.appendChild(d);
    run.fx(d, [
      { transform: `translate(0px,0px)${turn}`, opacity: 0 },
      { opacity: 1, offset: 0.2 },
      { opacity: 1, offset: 0.8 },
      { transform: `translate(${to[0]}px,${to[1]}px)${turn}`, opacity: 0 },
    ], { duration: 700, delay: -((i * 3) % 7) * 100, iterations: Infinity });
  }
  cloud.el.appendChild(box);
  return box;
}

function play(run) {
  let a, cloud, wet;
  const leave = async (S) => { // the cloud drifts off by itself, the snail walks on dry
    if (!a) return;
    wet.remove();
    const d = S.d, x = cloud.x, y = cloud.y;
    S.move(cloud.el, [{ ...S.at(cloud, x, y), opacity: 1 }, { ...S.at(cloud, x - d * 30, y - 8), opacity: 1, offset: 0.5 }, { ...S.at(cloud, x - d * 70, y - 16), opacity: 0 }], 2400, "ease-in");
    if (a.carry !== F.REAR) a.carry = null;
    await $(S.walk(a, S.leg, a.x + d * 40, 18));
    if (a.carry) S.pose(a, a.carry); // it fades with the leaf still held
  };
  return skit(run, { w: 150, h: 48, max: 180, speed: 20, cycle: 900, leave }, async (S) => {
    const d = S.d, up = S.y - HIGH;
    a = S.add(sprites().snail, HERO.name, { n: 4 });
    cloud = S.add(sprites().cloud, "cloud", { n: 1 });
    S.place(cloud, a.x, up);
    wet = rain(S.run, cloud);
    // the cloud goes to x after `late` ms, at the snail's pace
    const follow = async (x, speed, late = 0) => (await S.wait(late)) && S.slide(cloud, x, (Math.abs(x - cloud.x) / speed) * 1000);
    const both = (x, speed, late) => S.go(Promise.all([S.walk(a, S.leg, x, speed), follow(x, speed, late)]).then((r) => r.every(Boolean)));

    await both(S.X(0.3), 20, 0);
    S.pose(a, F.STAND, d);
    await S.go(S.wait(600));
    S.pose(a, F.LOOK); // what is that
    await S.go(S.wait(1100));
    a.carry = F.HURRY; // off it goes, as fast as a snail can
    a.cycle = 600;
    await S.go(Promise.all([
      S.walk(a, S.leg, S.X(0.56), 28).then((ok) => { if (ok) S.pose(a, F.BRAKE, d); return ok; }), // and stops at once
      follow(S.X(0.56) + d * 20, 28, 500), // too late to stop
    ]).then((r) => r.every(Boolean)));
    a.carry = null;
    a.cycle = 900;
    S.pose(a, F.STAND, d);
    await S.go(follow(a.x, 16, 300)); // back over it
    await S.go(S.wait(500));
    S.pose(a, F.LOOK);
    await S.go(S.wait(800));
    S.pose(a, { from: 0, n: 4, ms: 900 }, d); // one careful step back
    const back = a.x - d * 16;
    await S.go(Promise.all([S.slide(a, back, 900), follow(back, 18, 500)]).then((r) => r.every(Boolean)));
    S.pose(a, F.STAND, d);
    await S.go(S.wait(500));
    S.pose(a, F.LOOK);
    await S.go(S.wait(900));
    let behind = 0;
    if (S.rare) { // this once it has an umbrella
      S.pose(a, a.carry = F.REAR, d);
      const leaf = S.run.wear(a.el, sprites().leaf, 8, -14, "leaf");
      S.run.fx(leaf, [{ transform: "translateY(12px)" }, { transform: "translateY(0px)" }], { duration: 600, easing: "ease-out" });
      wet.remove();
      wet = rain(S.run, cloud, 0, 4); // no further than the leaf
      await S.go(S.wait(900));
      S.pose(a, F.DRY); // dry at last
      await S.go(S.wait(1400));
      behind = 44; // the cloud is not having it: it stops raining, drifts back, comes down and aims under the leaf
      wet.remove();
      await S.go(S.wait(500));
      await S.go(S.slide(cloud, a.x - d * behind, 900, "ease-in-out"));
      S.pose(a, F.REAR);
      await S.go(S.wait(250));
      cloud.y = S.y - 4;
      await S.go(S.move(cloud.el, [S.at(cloud, cloud.x, up), S.at(cloud, cloud.x, cloud.y)], 1100, "ease-in-out"));
      wet = rain(S.run, cloud, d);
      await S.go(S.wait(1800));
    } else {
      S.pose(a, F.DROOP); // oh well
      await S.go(S.wait(900));
    }
    const end = S.leg.x1 + d * (a.w / 2 + 4 + behind), far = (end - a.x) * d;
    await S.go(Promise.all([S.walk(a, S.leg, end, 24), S.slide(cloud, end - d * behind, (far / 24) * 1000)]).then((r) => r.every(Boolean)));
  });
}

defineSeason({
  id: "private-cloud",
  name: "The private cloud",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "mild" },
    actor: { name: "the snail", select: '[data-sf-actor="snail"]' },
  },
  internals: { WHEN, SNAIL, CLOUD, LEAF, DROP, F, ART, sprites },
});
