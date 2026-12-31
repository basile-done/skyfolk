// dawn-chorus: everyday show, at dawn under a clear or partly grey sky with no holiday: a very small wren comes late to conduct three birds, and a cat puts its pillow over its ears
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: all facing right, feet on the bottom row
// the singers, 10 × 10 (B body, D wing and tail, W breast)
const BIRD_STAND = ["..........", "....BBB...", "...BBBBB..", "...BBBkByy", "D..BBBBBy.", "DDBDDBBWW.", ".DDDDDBWW.", "..BDDBWWW.", "...BWWWW..", "....y.y..."];
const BIRD_SING = fr(BIRD_STAND, { 0: "........y.", 1: "....BBByy.", 2: "...BBBBy..", 3: "...BBkBd..", 4: "D..BBBBByy" });
const BIRD_HOP = fr(BIRD_STAND, { 8: "...BWyWy..", 9: ".........." });
const BIRD_BOW = [...blank(10, 4), "DD........", ".DDBBBBB..", "..DDDBBBB.", "..BDDBBkB.", "...BWWWByy", "....y.y..y"];
const BIRD_UP = ["..........", ".DD.......", ".DDD......", "..DDDBBB..", "...DDBkByy", "D..BBBBBy.", "DDBBBBBWW.", "..BBBBWWW.", "...BWWWW..", ".........."];
const BIRD = [BIRD_STAND, BIRD_SING, BIRD_BOW, BIRD_UP, BIRD_HOP];
const B = { STAND: 0, SING: 1, BOW: 2, UP: 3, HOP: 4 };
const FEATHERS = [{ B: "#4f8fe0", D: "#2d5a9e", W: "#f6f6f2" }, { B: "#e0574a", D: "#8e2f28", W: "#ffd9b0" }, { B: "#f2c443", D: "#a9791c", W: "#fff3c4" }];

// the wren, 13 × 12: half a singer, its tail straight up; T its wing, n the stick
const WREN_BODY = [...blank(13, 5), "M............", "M..MMM.......", "MM.wwwM......", ".MMMMkMyy....", ".MMMMMl......", "..MMll.......", "...y.y......."];
const stick = (hand, tip) => dots(WREN_BODY, [...hand.map(([x, y]) => [x, y, "T"]), ...tip.map(([x, y]) => [x, y, "n"])]);
const WREN = [
  stick([[3, 9], [4, 9], [5, 9], [6, 9], [7, 9]], [[8, 8], [9, 7], [10, 6]]), // holding
  stick([[3, 9], [4, 9], [5, 9], [6, 10], [7, 10]], [[8, 10], [9, 11], [10, 11]]), // tapping
  stick([[3, 9], [4, 9], [5, 9], [6, 9], [7, 8], [7, 7]], [[8, 6], [8, 5], [9, 4], [9, 3]]), // raised
  stick([[3, 9], [4, 8], [4, 7], [4, 6]], [[3, 5], [3, 4], [2, 3], [2, 2], [1, 1]]), // wild, over its head
  [...blank(13, 7), "M............", "MMMMMM.......", ".MMMMwwM.....", "..MMMMkMyy...", "...y.y..TTnnn"], // bowing
];
const W = { HOLD: 0, TAP: 1, RAISE: 2, BACK: 3, BOW: 4 };

// the cat, 26 × 14: a head set on a lying, sitting or walking body
const HEAD = [".C.....C..", ".CC...CC..", ".CpCCCpC..", "CCCCCCCCC.", "CkkCCCkkC.", "CCWWpWWCC.", ".CWWWWWC.."];
const HEAD_TWITCH = fr(HEAD, { 0: ".C........", 1: ".CC.......", 2: ".CpCCCCCCC", 3: "CCCCCCCpp." });
const HEAD_ONE = fr(HEAD, { 3: "CCCCCeeCC.", 4: "CkkCCekCC." });
const HEAD_OPEN = fr(HEAD, { 3: "CeeCCCeeC.", 4: "CkeCCCekC." });
const HEAD_SING = fr(HEAD, { 5: "CCWkkkWCC.", 6: ".CWkdkWC.." });
const body = (rows) => [...blank(26, 14 - rows.length), ...rows.map((r) => r.padEnd(26, "."))];
const LIE = body(["........CCCCCC", "......CCDCCDCCCC", ".....CCCDCCDCCDCC", "....CCCCDCCDCCDCCC", "....CCCCCCCCCCCCCC", "...CCCCCCCCCCCCCCC", "DCCCCCCCCCCCCCCCCC", ".DCCDCCDCCCCWWWCWWW"]);
const SITTING = body(["..............CCCCC", ".............CCCWWCC", "...........CCCCWWWWC", "..........CDCCCWWWWC", ".........CDCCCCCWWCC", ".........CCCCCCCCCCC", ".....DCCDCCCCCCCWCCW", "......DCCDCCCCCWWCWW"]);
const WALKING = body([".CC", ".CD", "..CC", "..CD", "...CC", "...CCCCDCCDCCDCCCCC", "....CCCDCCDCCDCCCCCC", "....CCCDCCDCCDCCCCCC", "....CCCCCCCCCCCCCCCC", "....CCCCCCCCCCCCCCC", "....CC.CC......CC.CC", "....CC.CC......CC.CC", "....WW.WW......WW.WW"]);
const WALKING2 = fr(WALKING, { 11: ".....CCC........CCC.......", 12: ".....CC.C.......CC.C......", 13: "....WW...WW....WW...WW...." });
const paw = (rows, y0) => dots(rows, Array.from({ length: 12 - y0 }, (_, i) => [25, y0 + i, i < 2 ? "W" : "C"]));
const CAT = [
  stamp(LIE, HEAD, 16, 3), // asleep on the pillow
  stamp(LIE, HEAD_TWITCH, 16, 3),
  stamp(LIE, HEAD_ONE, 16, 3),
  dots(stamp(LIE, HEAD_OPEN, 15, 1), [[19, 8, "C"], [20, 9, "C"], [21, 10, "C"], [22, 10, "C"], [23, 11, "W"], [23, 10, "W"]]), // head up, a paw on the pillow
  paw(stamp(LIE, HEAD, 15, 7), 9), // flat under the pillow
  paw(stamp(LIE, HEAD_OPEN, 15, 7), 5), // lifting it to listen
  stamp(SITTING, HEAD, 13, 0),
  stamp(SITTING, HEAD_SING, 13, 0),
  stamp(WALKING, HEAD_OPEN, 16, 2),
  stamp(WALKING2, HEAD_OPEN, 16, 2),
];
const C = { SLEEP: 0, TWITCH: 1, EYE: 2, REACH: 3, UNDER: 4, LIFT: 5, SIT: 6, SING: 7, WALK: 8 };
const PILLOW = [["...sstsstss...", ".stsstsstssts.", "sstsstsstsstss", "sstsstsstsstsb", "bstsstsstsstbb", "..bbbbbbbbbb.."]];
const PEBBLE = [["..ggggg..", ".gnggggg.", "gggggggzz"]];

const ART = {
  ...Object.fromEntries(FEATHERS.map((c, i) => [`bird${i}`, { frames: BIRD, pal: { ...PAL, ...c } }])),
  wren: { frames: WREN, pal: { ...PAL, M: "#9a6434", T: "#5e3b1f", l: "#dcb27a", w: "#f3e3c0" } },
  cat: { frames: CAT, pal: { ...PAL, C: "#ee9a3c", D: "#b5601c", W: "#fbe6c4", p: "#ef8f9c", e: "#8fd14f" } },
  pillow: { frames: PILLOW, pal: { ...PAL, s: "#bfe0ff", t: "#5f9fe0", b: "#86b2dd" } },
  pebble: { frames: PEBBLE, pal: { ...PAL, g: "#9b9a96", z: "#706f6c", n: "#cfcec9" } },
};
const sprites = lazyArt(ART);

// Where the three stand (px from the end they come from), the wren on its pebble
const SPOT = { wren: 24, birds: [108, 80, 52], made: 4, joins: 142 };

// the cat walks to x
const stroll = (S, cat, x, ms, d) => {
  S.pose(cat, { from: C.WALK, n: 2, ms: 300 }, d);
  return S.slide(cat, x, ms);
};

// Is something written or pressed right above the edge, where the singers' heads would be?
const taken = ({ c }) => !!c && Array.isArray(c.ink) && c.ink.some((q) => q.k === 1 && q.b > c.top - 20);

async function play(run) {
  let cast = null, next, look = 3; // it may pass over three cards
  // the birds and the wren fly back the way they came; the cat takes its pillow and goes
  const goHome = async (S) => {
    if (!cast) return;
    const { birds, wr, stone, cat, pil } = cast;
    const fly = (a) => {
      if (a.x * S.d < (S.leg.x0 - S.d * 4) * S.d) return null; // not on the card yet: it stays away
      S.pose(a, a === wr ? W.RAISE : { from: B.UP, n: 2, ms: 220 }, -S.d);
      const x = a.x - S.d * 90, y = S.y - 56, from = S.at(a, a.x, a.y);
      a.x = x;
      a.y = y;
      return S.move(a.el, [{ ...from, opacity: 1 }, { ...S.at(a, x, y), opacity: 0 }], 1300, "ease-in");
    };
    const flown = [S.fade(stone, 1, 0, 900), ...[wr, ...birds].map(fly)];
    const packed = (async () => {
      const reach = pil.x - S.d * 16;
      if ((reach - cat.x) * S.d > 12) await $(stroll(S, cat, reach, Math.abs(reach - cat.x) * 9, S.d)); // it sang from the row: over to the pillow first
      S.pose(cat, C.WALK, S.d);
      pil.el.style.zIndex = 2;
      await $(S.jump(pil, cat.x - S.d * 6, S.y - 14, 14, 0, 400));
      const x = S.leg.x1 + S.d * 70, ms = Math.abs(x - cat.x) * 11;
      await $(Promise.all([stroll(S, cat, x, ms, S.d), S.slide(pil, x - S.d * 6, ms)]));
    })();
    await $(Promise.all([...flown, packed]));
  };

  const act = () => skit(run, { w: 190, h: 30, max: 300, leave: goHome }, async (S) => {
    if (look && taken(S.leg)) { look--; next = true; return; }
    const art = sprites(), at = (px) => S.leg.x0 + S.d * px, d = S.d;
    const pil = S.add(art.pillow, "pillow"), stone = S.add(art.pebble, "pebble"), cat = S.add(art.cat, "cat");
    const birds = [0, 1, 2].map((i) => S.add(art[`bird${i}`], `bird${i}`)), wr = S.add(art.wren, "wren");
    const catX = at(S.wide - 46), head = -d * 16; // the cat looks back at the birds
    S.place(cat, catX, S.y, -d);
    S.pose(cat, C.SLEEP, -d);
    S.place(pil, catX + head, S.y, -d);
    cast = { birds, wr, stone, cat, pil };
    const wait = (ms) => S.go(S.wait(ms));
    const note = (a, o) => S.mark(a, "note", o);
    const hop = (a, x, y, lift = 7, ms = 250) => S.jump(a, x, y, lift, a === wr ? W.HOLD : B.HOP, ms);
    const sing = (list) => list.forEach((b) => { S.pose(b, B.SING); note(b); });
    const hush = () => birds.forEach((b) => S.pose(b, B.STAND, -d));
    const pillow = (y, ms, lift = 0, x = cat.x + head) => S.jump(pil, x, y, lift, 0, ms);

    // three birds hop in, one behind the other
    S.fade(cat, 0, 1);
    S.fade(pil, 0, 1);
    birds.forEach((b, i) => S.place(b, at(SPOT.birds[i] - 132), S.y, d));
    for (let k = 5; k >= 0; k--) {
      await S.go(Promise.all(birds.map((b, i) => hop(b, at(SPOT.birds[i] - 22 * k), S.y))));
      birds.forEach((b) => S.pose(b, B.STAND, d));
      await wait(20);
    }
    hush();
    await wait(400);
    // the conductor, late
    S.place(stone, at(SPOT.wren - 4), S.y, d);
    await S.go(S.fade(stone, 0, 1, 300));
    S.place(wr, at(-22), S.y, d);
    for (const x of [-4, 8]) await S.go(hop(wr, at(x), S.y, 6, 200));
    await S.go(hop(wr, at(SPOT.wren), S.y - 6, 14, 320));
    S.pose(wr, W.HOLD, d);
    await wait(500);
    for (let k = 0; k < 2; k++) { // tap, tap
      S.pose(wr, W.TAP);
      await wait(200);
      S.pose(wr, W.HOLD);
      await wait(200);
    }
    await wait(300);
    S.pose(wr, W.RAISE);
    await wait(350);
    for (const b of [birds[2], birds[1], birds[0]]) { // one, two, three
      sing([b]);
      await wait(650);
      hush();
      await wait(150);
    }
    sing(birds);
    await wait(900);
    hush();
    // the cat hears it
    for (const f of [C.TWITCH, C.SLEEP, C.TWITCH, C.SLEEP]) {
      S.pose(cat, f);
      await wait(220);
    }
    S.pose(wr, W.HOLD);
    await wait(300);
    S.pose(cat, C.EYE);
    await wait(850);
    // the pillow goes on top
    S.pose(cat, C.REACH);
    await wait(500);
    await S.go(pillow(S.y, 250, 0, cat.x - d * 24));
    pil.el.style.zIndex = 2;
    await S.go(pillow(S.y - 22, 450, 12));
    S.pose(cat, C.UNDER);
    await S.go(pillow(S.y - 8, 250));
    await wait(550);
    // wilder and wilder
    let k = 0;
    for (const ms of [360, 320, 280, 240, 210, 190, 170, 160, 160, 160]) {
      S.pose(wr, [W.RAISE, W.TAP, W.BACK, W.TAP][k % 4]);
      S.run.fx(wr.el.sq, [{}, { transform: `translateY(${-2 - k / 2}px)` }, {}], { duration: ms });
      birds.forEach((b, i) => S.pose(b, (k + i) % 2 ? B.STAND : B.SING, -d));
      if (k % 2 === 0) note(birds[(k / 2) % 3]);
      k++;
      await wait(ms);
    }
    S.pose(wr, W.BACK); // the long last note
    sing(birds);
    await wait(700);
    birds.forEach((b) => note(b));
    await wait(900);
    hush();
    S.pose(wr, W.BOW);
    birds.forEach((b) => S.pose(b, B.BOW, -d));
    await wait(800);
    hush();
    S.pose(wr, W.HOLD);
    await wait(300);
    // quiet?
    S.pose(cat, C.LIFT);
    await S.go(pillow(S.y - 18, 300));
    await wait(1100);
    S.pose(cat, C.REACH);
    await S.go(pillow(S.y - 22, 250));
    await S.go(pillow(S.y, 450, 8));
    pil.el.style.zIndex = "";
    S.pose(cat, C.SLEEP);
    await wait(700);
    if (S.rare) { // the cat has a voice of its own
      S.pose(cat, C.SIT);
      await wait(600);
      for (const f of [C.SING, C.SIT, C.SING, C.SIT]) { S.pose(cat, f); await wait(180); } // ahem
      await wait(400);
      S.pose(cat, C.SING);
      note(cat, { at: 6 });
      await wait(1000);
      S.pose(cat, C.SIT);
      birds.forEach((b, i) => S.pose(b, B.STAND, i === 1 ? d : -d));
      await wait(300);
      birds.forEach((b, i) => S.pose(b, B.STAND, i === 1 ? -d : d)); // they look at each other
      S.mark(birds[1], "ask");
      await wait(900);
      await S.go(Promise.all(birds.map((b, i) => hop(b, at(SPOT.birds[i] - SPOT.made), S.y, 5, 300))));
      hush();
      await wait(300);
      const x = at(SPOT.joins);
      await S.go(stroll(S, cat, x, Math.max(400, Math.abs(x - cat.x) * 16), -d));
      S.pose(cat, C.SIT);
      await wait(500);
      S.pose(wr, W.RAISE);
      await wait(400);
      sing(birds);
      S.pose(cat, C.SING);
      note(cat, { at: 6 });
      await wait(1300);
      hush();
      S.pose(cat, C.SIT);
      S.pose(wr, W.HOLD);
      await wait(700);
    } else {
      sing([birds[2]]); // one more small one
      await wait(500);
      S.pose(cat, C.TWITCH);
      await wait(350);
      S.pose(cat, C.EYE);
      hush();
      await wait(900);
    }
    await S.go(goHome(S));
  });
  let whole;
  do {
    next = false;
    whole = await act();
  } while (next && !run.dead);
  return whole;
}

defineSeason({
  id: "dawn-chorus",
  name: "The dawn chorus",
  since: "0.3.7",
  weather: { condition: ["clear-night", "sunny", "partlycloudy", "cloudy"], band: ["cool", "mild", "warm"], phase: ["dawn"] },
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "dawn", band: "mild" },
    actor: { name: "the wren", select: '[data-sf-actor="wren"]' },
  },
  internals: { BIRD, WREN, CAT, PILLOW, PEBBLE, B, W, C, ART, sprites },
});
