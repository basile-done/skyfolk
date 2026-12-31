// one-size-up: everyday show, on a warm or hot, sunny or partly cloudy day with no holiday: four hermit crabs queue by size beside an empty shell, everyone moves up one, and the smallest ends up in a bottle cap
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: facing right, feet and shells on the bottom row
const CRAB_PAL = { ...PAL, C: "#ea6f2a", D: "#a8431a", P: "#f4bcaa", Q: "#cf7f70" };
const join = (a, b) => a.map((row, i) => row + b[i]);
// a crab: its soft curled end (left, not seen in a shell) and its front
const BIG_WALK = [
  "....nk..nk..", "....nn..nn..", "....C...C...", "....C...C...", "..CCCCCCC...", ".CCCCCCCCCCC",
  ".CCCCCCCCC..", "..CDDDCCC...", "..C.CC.CCCCC", ".C..C...C...", "C..C.....C..",
];
const BIG_STEP = fr(BIG_WALK, { 9: "..CCC..C....", 10: "..C.C..C...." });
const BIG_LOOK = [
  "....nk..nkCC", "....nn..nnC.", "....C...C.CC", "....C...C.CC", "..CCCCCCCCC.", ".CCCCCCCCC..",
  ".CCCCCCCC...", "..CDDDCC....", "..C.CC.C....", ".C..C...C...", "C..C.....C..",
];
const BIG_END = [
  "......", "......", "......", "......", "......", "......",
  ".PPPP.", "P...PP", "P.P.PP", "P.QPPP", ".PPPQ.",
];
const SMALL_WALK = [
  "..nk..nk.", "..nn..nn.", "..C...C..", ".CCCCCC..", "CCCCCCCCC",
  "CCCCCCC..", "CDDDCC...", ".C.C..CCC", "C..C.....",
];
const SMALL_STEP = fr(SMALL_WALK, { 7: ".CCC..CCC", 8: ".C.C....." });
const SMALL_LOOK = [
  "..nk..nkC", "..nn..nnC", "..C...C.C", ".CCCCCCCC", "CCCCCCCC.",
  "CCCCCC...", "CDDDC....", ".C.C.....", "C..C.....",
];
const SMALL_END = [
  ".....", ".....", ".....", ".....", ".PPP.",
  "P..PP", "P.PPP", "P.QPP", ".PPP.",
];
const crabFrames = (walk, step, look, end) => {
  const none = blank(end[0].length, end.length);
  return [join(none, walk), join(none, step), join(end, walk), join(none, look)];
};
const BIG = crabFrames(BIG_WALK, BIG_STEP, BIG_LOOK, BIG_END);
const SMALL = crabFrames(SMALL_WALK, SMALL_STEP, SMALL_LOOK, SMALL_END);
// the bottle cap: a red top and a crimped tin rim
const CAP = ["..rrrr..", ".rHHrrr.", "rrrrrrrr", "nmnmnmnm", "m.m.m.m."];
const inCap = (crab) => stamp(crab, CAP, 0, 2);
const CAPPED = [
  inCap(SMALL[0]), inCap(SMALL[1]),
  [ // facing us on the spot, both claws up
    ".....rrrr.....", "....rHHrrr....", "CC.rrrrrrrr.CC", "C..nmnmnmnm..C", "CC..nk..nk..CC",
    ".CC.nn..nn.CC.", "...CCCCCCCC...", "..C.CCCCCC.C..", ".C..C....C..C.",
  ],
  stamp(blank(14, 9), CAP, 0, 4), // pulled right in: only the cap is left
];
// the shells: a whorl, its tip at the back, the mouth low at the front
const SHELLS = [
  [".T....", ".SHHH.", "SSTTSS", "STSTSk", ".SSSkk"],
  [".T......", ".SHHHH..", ".SSSSSS.", "SSTTTSSS", "STSSTSSk", "SSTSSSkk", ".SSSSSk."],
  [".T........", ".SSHHHH...", "..HSSSSS..", ".STSTTTSS.", ".STSTSSTSk", "SSTSSTTSkk", "SSSTSSSSkk", ".SSSSSSSk."],
  [".T..........", ".SS.HHHH....", "..SHHSSSSS..", "..TSSTTTSSS.", ".STSTSSSTSSS", ".STSTSTSTSSk", "SSTSTSSTSSkk", "SSSTSTTSSSkk", ".SSSTSSSSSkk", "..SSSSSSSSk."],
  [".T............", ".SS...HHHH....", "..SSHHHHSSSS..", "..TSHSSSSSSSS.", "..STSSTTTTSSS.", ".SSTSTSSSSTSSS", ".SSSTSSTTSSTSS", "SSSSTSTSSTSTSk", "SSSSTSTSSSSTkk", "SSSSSTSTTTTSkk", ".SSSSSTSSSSSkk", "..SSSSSSSSSSk."],
];
// the empty one may have a tenant: lying still (0), or up on its own legs (1, 2)
const onLegs = (legs) => [
  ...SHELLS[4].map((r, i) => r + (["....", "....", "....", "....", "..k.", "..Ck", "..C.", ".CC.", "CCC.", "CC..", "....", "...."][i])),
  ...legs,
];
const TENANT = [
  [...blank(18, 2), ...SHELLS[4].map((r) => r + "....")],
  onLegs(["...C..C..C..C.....", "..C..C....C..C...."]),
  onLegs(["....C.C....C.C....", "....C.C....C.C...."]),
];
const HUES = [ // smallest shell first
  ["#ece3cf", "#9c8c6a", "#ffffff"], ["#a86fd0", "#6c3f96", "#d6b0f0"], ["#f2c443", "#a9761c", "#ffe79a"],
  ["#58a84e", "#2f6b31", "#a8dc8a"], ["#5a8fd6", "#2d5ea8", "#9ad0ff"],
].map(([S, T, H]) => ({ ...CRAB_PAL, S, T, H }));
const ART = {
  big: { frames: BIG, pal: CRAB_PAL },
  small: { frames: SMALL, pal: CRAB_PAL },
  capped: { frames: CAPPED, pal: { ...CRAB_PAL, H: "#ff9484", m: "#8d98a4" } },
  cap: { frames: [CAP], pal: { ...PAL, H: "#ff9484", m: "#8d98a4" } },
  ...Object.fromEntries(SHELLS.slice(0, 4).map((f, i) => ["shell" + (i + 1), { frames: [f], pal: HUES[i] }])),
  tenant: { frames: TENANT, pal: HUES[4] },
};
const sprites = lazyArt(ART);
const F = { WALK: 0, OUT: 2, LOOK: 3, FRONT: 2, IN: 3 };

const WHEN = { condition: ["sunny", "partlycloudy"], band: ["warm", "hot"], phase: ["morning", "afternoon", "dusk"] };
const SPEED = 70, PACE = 67; // px/s, and the px of one stretch of the march (two steps of the legs)

// Weather gone: whoever is out gets home, all pull in and sit still as shells.
async function pullIn(S) {
  const q = S.queue;
  if (!q) return;
  if (q.cap.y < S.y) await q.wearCap(); // the cap is on its way: it is worn
  const out = q.crabs.filter((a) => a.out);
  await $(Promise.all(out.map((a) => S.jump(a, q.homeX(a), S.y, 8, F.OUT, 320))));
  S.pose(q.tenant, 0);
  await $(Promise.all(q.crabs.map((a) => {
    if (a.capped) { S.pose(a, F.IN); return true; }
    S.pose(a, F.WALK);
    return Promise.all([S.slide(a, a.x - a.d * 12, 450), S.fade(a, 1, 0, 450)]);
  })));
  await $(S.wait(900));
}

function play(run) {
  return skit(run, { w: 250, h: 30, max: 420, speed: SPEED, leave: pullIn }, async (S) => {
    const sp = sprites(), d = S.d;
    // from the back: each shell and the room in front of it
    const row = [[sp.shell1, 16, 46], [sp.shell2, 20, 16], [sp.shell3, 24, 22], [sp.shell4, 28, 22], [sp.tenant, 32, 0]];
    let len = 0;
    const places = row.map(([, w, gap]) => { const back = len; len += w + gap; return { back, w }; });
    const x0 = S.X(0) + d * Math.max(4, (S.wide - len) / 2);
    const cap = S.add(sp.cap, "cap", { n: 1 }); // first, so that the queue passes in front of it
    const shells = row.map(([s], i) => { const a = S.add(s, i < 4 ? "shell" + (i + 1) : "tenant", { n: 1 }); a.shellX = x0 + d * (places[i].back + s.w / 2); return a; });
    const tenant = shells[4];
    const capX = x0 + d * (places[0].back + places[0].w + 16 + sp.cap.w / 2);
    const crabs = ["crab1", "crab2", "crab3", "crab4"].map((name, i) => {
      const a = S.add(i < 2 ? sp.small : sp.big, name, { n: 2, cycle: 480 });
      a.t = i < 2 ? 6 : 8;
      a.home = i;
      return a;
    });
    // a crab with its front in the mouth of shell i
    const at = (a, i) => x0 + d * (places[i].back + places[i].w - 6 - a.t * 2 + a.w / 2);
    const wearCap = async () => {
      const a = crabs[0];
      if (a.capped) return;
      a.capped = true;
      a.out = false;
      S.swap(a, sp.capped);
      S.pose(a, F.WALK, d);
      await S.run.sleep(HAND_MS + 40); // the thrown one stays until the worn one is solid
      cap.el.style.display = "none";
    };
    S.queue = { crabs, cap, tenant, wearCap, homeX: (a) => (a.home < 0 ? under : at(a, a.home)) };
    // all together, a stretch at a time, so that they can stop soon
    const march = async (list, dist) => {
      for (let left = dist; left > 0.5; left -= PACE) {
        const step = Math.min(PACE, left);
        await S.go(Promise.all(list.map((a) => S.walk(a, S.leg, a.x + d * step))));
      }
    };
    const least = crabs[0], under = capX + d * 4;
    // its marks stand low, in front of it, over the cap: off a card's title
    const sign = (name) => S.mark({ ...least, y: S.y + 12 }, name, { at: 23, up: 3 });
    // the smallest goes into the cap and turns round with delight
    const capOn = async () => {
      sign("bang");
      await S.go(S.wait(700));
      least.out = true;
      await S.go(S.jump(least, least.x + d * 8, S.y, 7, F.OUT, 260));
      await S.go(S.wait(500));
      least.home = -1;
      cap.el.style.zIndex = 1;
      await S.go(Promise.all([S.slide(least, under, 450), S.lob(cap, under - d * 6, S.y - 4, 18, { up: 300, down: 260 })]));
      await S.go(wearCap());
      S.land(least);
      await S.go(S.wait(400));
      for (const [f, dir] of [[F.FRONT, d], [F.WALK, -d], [F.FRONT, d], [F.WALK, d]]) {
        S.pose(least, f, dir);
        await S.go(S.wait(260));
      }
      S.pose(least, F.FRONT, d);
      S.mark(least, "heart", { up: 1 });
      await S.go(S.wait(1100));
      S.pose(least, F.WALK, d);
    };
    // off in a row; the shells nobody wants fade
    const parade = async (list, empty) => {
      await S.go(Promise.all(empty.map((a) => S.fade(a, 1, 0, 500))));
      await march([...list, least], Math.abs(S.X(1) - least.x) + 50);
    };
    S.place(tenant, tenant.shellX, S.y, d);
    S.place(cap, capX, S.y, d);
    S.fade(cap, 0, 1);
    await S.go(S.fade(tenant, 0, 1));
    // they come in, the biggest first
    const queue = [...crabs, ...shells.slice(0, 4)];
    const dist = Math.abs(at(crabs[3], 3) - S.X(0)) + 40;
    crabs.forEach((a, i) => S.place(a, at(a, i) - d * dist, S.y, d));
    shells.slice(0, 4).forEach((a) => S.place(a, a.shellX - d * dist, S.y, d));
    if (S.rare) { // the empty shell was not empty
      await march(queue, dist - 60);
      S.pose(tenant, 1, d);
      S.mark(crabs[3], "bang");
      await S.go(S.wait(600));
      S.pose(tenant, { from: 1, n: 2, ms: 320 }, d);
      const end = S.X(1) + d * 40, n = Math.ceil(Math.abs(end - tenant.x) / PACE);
      const away = async () => {
        for (let k = 0; k < n; k++) await S.go(S.slide(tenant, tenant.x + (end - tenant.x) / (n - k), 850));
      };
      const up = async () => {
        await march(queue, 60); // the queue closes up behind where it stood
        crabs.forEach((a) => S.pose(a, F.LOOK));
      };
      await Promise.all([away(), up()]);
      S.mark(crabs[3], "ask");
      S.mark(crabs[1], "ask");
      await S.go(S.wait(1800));
      crabs.forEach((a) => S.pose(a, F.WALK));
      await capOn();
      await parade([crabs[1], crabs[2], crabs[3], shells[1], shells[2], shells[3]], [shells[0]]);
      return;
    }
    await march(queue, dist);
    await S.go(S.wait(500));
    S.pose(crabs[3], F.LOOK); // the biggest sizes it up
    await S.go(S.wait(800));
    // out of the old home and into the next one up
    const move = async (a, to, hold) => {
      a.out = true;
      await S.go(S.jump(a, a.x + d * 10, S.y, 9, F.OUT, 260));
      await S.go(S.wait(hold));
      a.home = to;
      await S.go(S.jump(a, at(a, to), S.y, 22, F.OUT, 420));
      a.out = false;
      S.land(a);
      await S.go(S.wait(220));
    };
    await move(crabs[3], 4, 900);
    await S.go(S.wait(300));
    await move(crabs[2], 3, 280);
    await move(crabs[1], 2, 280);
    // the smallest looks at the last free shell, then at the cap
    await S.go(S.wait(300));
    S.pose(least, F.LOOK);
    sign("ask");
    await S.go(S.wait(1200));
    S.pose(least, F.WALK);
    await S.go(S.wait(500));
    await capOn();
    await parade([crabs[1], crabs[2], crabs[3], shells[2], shells[3], tenant], [shells[0], shells[1]]);
  });
}

defineSeason({
  id: "one-size-up",
  name: "One size up",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "warm" },
    actor: { name: "the bottle cap", select: '[data-sf-actor="cap"]' },
  },
  internals: { WHEN, BIG, SMALL, CAPPED, TENANT, SHELLS, F, ART, sprites },
});
