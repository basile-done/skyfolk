// pebble-thieves: everyday show, on a freezing day with no holiday: two penguins guard a heap of pebbles each, and each takes one from the other while it looks away
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: 16 × 14, facing right, feet on the bottom row
const PEN_PAL = { ...PAL, h: "#34425e", j: "#5d739c", f: "#f59a23", q: "#8d98a3", p: "#c9d1d9" }; // back, flipper, beak and feet, pebble and its light
const STAND = [
  "......hhhh......",
  ".....hhhhhh.....",
  ".....hhhnkhh....",
  ".....hhhnnhffff.",
  ".....hhhhhnn....",
  "....hhhhnnnn....",
  "....hhhnnnnnn...",
  "...hhjhnnnnnnn..",
  "...hjjhnnnnnnn..",
  "...hjjhnnnnnnn..",
  "..hhjhhnnnnnnn..",
  ".hhhhhhnnnnnn...",
  "hh...hhnnnnn....",
  ".....fff..fff...",
];
const lean = (f, dx) => f.map((r, y) => (y > 8 ? r : dx < 0 ? r.slice(1) + "." : "." + r.slice(0, -1)));
const W_A = fr(lean(STAND, -1), { 12: "hh...hhnnnnfff..", 13: ".....fff........" }); // tips back, the front foot up
const W_B = fr(STAND, { 13: "......ffffff...." });
const W_C = fr(lean(STAND, 1), { 12: "hhfffhhnnnnn....", 13: "..........fff..." }); // tips on, the back foot up
const LOOK = fr(STAND, { // the head turned away
  2: "....hhknnhhh....",
  3: ".ffffhnnhhhh....",
  4: "....nnhhhhhn....",
});
const CONTENT = fr(LOOK, { 2: "....hkkknhhh....", 3: ".ffffhnnnhhh...." }); // the eye shut
const BEND = [ // the beak down among the pebbles
  ...blank(16, 4),
  "....hhhh........",
  "..hhhhhhhh......",
  ".hhhhhhhhhhhh...",
  "hhhjjjhhhhhnkh..",
  "h.hhjjjnnnhnnhf.",
  "...hhhhnnnnnhhff",
  "....hhnnnnnn..ff",
  ".....hnnnnn.....",
  ".....hnnnn......",
  ".....fff..fff...",
];
const PEER = fr(STAND, { // the neck out, a hard look
  0: "................",
  1: "........hhhh....",
  2: ".......hhhhhh...",
  3: ".......hhhnkhh..",
  4: "......hhhhnnhfff",
  5: ".....hhhhhhnn...",
  6: "....hhhnnnnn....",
  7: "...hhjhnnnnnn...",
});
// a pebble in the beak, its top left at (x, y)
const held = (f, x, y) => f.map((r, i) => {
  const s = i === y ? "pp" : i === y + 1 ? "qqq" : i === y + 2 ? "qq" : "";
  return s ? (r.slice(0, x) + s + r.slice(x + s.length)).slice(0, r.length) : r;
});
const push = (f) => fr(f, { 7: "...hhhhnnnnnnn..", 8: "...hhjjjjjjjjjj.", 9: "...hhhhnnjjjjjjj" }); // the flippers out in front
const PENGUIN = [W_A, W_B, W_C, W_B, STAND, LOOK, CONTENT, BEND, PEER,
  held(W_A, 12, 2), held(W_C, 13, 2), held(STAND, 13, 2), held(BEND, 13, 11), push(W_A), push(W_C)];
const F = { STAND: 4, LOOK: 5, CONTENT: 6, BEND: 7, PEER: 8, CARRY: 9, HELD: 11, PICK: 12, PUSH: 13 };
const PEBBLE = [".pp.", "pqqq", ".qq."];
const ART = { penguin: { frames: PENGUIN, pal: PEN_PAL }, pebble: { frames: [PEBBLE], pal: PEN_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["sunny", "partlycloudy", "cloudy", "fog", "snowy"], band: ["freezing"], phase: ["dawn", "morning", "afternoon", "dusk"] };
// places in a heap [dx, dy], dx towards the other heap; and in the big heap of
// the third, dx the way it goes: the first heap, pushed up onto the second, then the second
const SLOTS = [[-9, 0], [0, 0], [9, 0], [5, -6], [-5, -6]];
const BIG = [[-14, 0], [-9, -6], [0, -6], [0, -12], [-5, 0], [4, 0], [13, 0], [9, -6]];
const HEAP = 30, REACH = 22, SPEED = 46; // heap from the middle, penguin from the heap

function play(run) {
  let pen = [], stones = [], third = null, load = []; // load: what the third one pushes
  const leave = async (S) => { // both shuffle off, watching each other; the heaps stay and fade last
    const lo = Math.min(S.leg.x0, S.leg.x1), hi = Math.max(S.leg.x0, S.leg.x1);
    const off = pen.map((a, i) => {
      S.pose(a, -1, i ? -1 : 1);
      return $(S.slide(a, i ? hi + 24 : lo - 24, 2300));
    });
    if (third) {
      const to = S.d > 0 ? hi + 90 : lo - 90, dx = to - third.x;
      for (const s of stones) off.push($(load.includes(s) ? S.slide(s, s.x + dx, Math.abs(dx) / 0.12) : S.move(s.el, [S.at(s, s.x, s.y), S.at(s, s.x, S.y + 14)], 500, "ease-in")));
      off.push($(S.walk(third, S.leg, to, 120)));
    }
    await Promise.all(off);
  };
  return skit(run, { w: 150, h: 30, max: 210, speed: SPEED, cycle: 520, stand: F.STAND, leave }, async (S) => {
    const sp = sprites(), cx = S.X(0.5), lo = Math.min(S.X(0), S.X(1)), hi = Math.max(S.X(0), S.X(1));
    pen = []; stones = []; third = null; load = [];
    const add = (name) => { const a = S.add(sp.penguin, name, { n: 4 }); pen.push(a); return a; };
    const left = add("left"), right = add("right");
    S.place(left, lo - 22, S.y, 1);
    S.place(right, hi + 22, S.y, -1);
    const side = [-1, 1], home = side.map((k) => cx + k * (HEAP + REACH));
    const stone = (heap, slot) => {
      const k = side[heap], el = frameEl(sp.pebble, 0, 0, 0);
      el.dataset[S.leg.c ? "sfTied" : "sfFixed"] = "";
      el.dataset.pebble = heap ? "right" : "left";
      el.style.pointerEvents = "none";
      const s = { el, w: sp.pebble.w, h: sp.pebble.h, heap, slot, x: cx + k * HEAP - k * SLOTS[slot][0], y: S.y + SLOTS[slot][1] };
      S.floor.appendChild(el);
      Object.assign(el.style, S.at(s, s.x, s.y));
      stones.push(s);
      return s;
    };
    for (const heap of [0, 1]) for (let slot = 0; slot < 4; slot++) stone(heap, slot);
    const slide = (s, x, y, ms, easing) => { const from = S.at(s, s.x, s.y); s.x = x; s.y = y; return S.move(s.el, [from, S.at(s, x, y)], ms, easing); };
    for (const s of stones) { const y = s.y; s.y = y + 16; Object.assign(s.el.style, S.at(s, s.x, s.y)); slide(s, s.x, y, 800, "ease-out"); }
    await Promise.all([S.go(S.walk(left, S.leg, home[0])), S.go(S.walk(right, S.leg, home[1]))]);
    await S.go(S.wait(700));

    const hold = (a, f, d, ms) => { S.pose(a, f, d); return S.go(S.wait(ms)); };
    const both = (f, ms) => { S.pose(left, f, 1); return hold(right, f, -1, ms); };
    // one looks away, the other comes over, takes a pebble and lays it at home
    const steal = async (mine) => {
      const theirs = 1 - mine, thief = pen[mine], to = side[theirs]; // to: the way to their heap, and from home to its own
      await hold(pen[theirs], F.LOOK, -to, 700);
      await S.go(S.walk(thief, S.leg, cx + to * (HEAP - REACH)));
      await hold(thief, F.STAND, to, 350);
      await hold(thief, F.BEND, to, 500);
      const top = stones.filter((s) => s.heap === theirs).sort((a, b) => a.y - b.y || a.slot - b.slot)[0];
      stones.splice(stones.indexOf(top), 1);
      top.el.remove();
      thief.carry = F.CARRY;
      await hold(thief, F.PICK, to, 450);
      await hold(thief, F.HELD, to, 300);
      await S.go(S.walk(thief, S.leg, home[mine]));
      await hold(thief, F.HELD, to, 350);
      await hold(thief, F.PICK, to, 450);
      stone(mine, SLOTS.findIndex((_, n) => !stones.some((s) => s.heap === mine && s.slot === n)));
      delete thief.carry;
      await hold(thief, F.BEND, to, 350);
      await hold(thief, F.STAND, to, 300);
    };
    await steal(1);
    await hold(right, F.CONTENT, -1, 800); // the belly to its heap, the head turned away
    await steal(0);
    await both(F.STAND, 600);
    await Promise.all([S.go(S.walk(left, S.leg, cx - 18)), S.go(S.walk(right, S.leg, cx + 18))]);
    await both(F.STAND, 250);
    await both(F.PEER, 1200); // beak to beak
    await both(F.LOOK, 1000); // and quickly away
    // backwards to x (left, right), neither lets the other out of sight
    const back = (xl, xr) => {
      S.pose(left, -1, 1);
      S.pose(right, -1, -1);
      return Promise.all([[left, xl], [right, xr]].map(([a, x]) => S.go(S.slide(a, x, Math.abs(x - a.x) * 32))));
    };

    if (S.rare) { // a third one walks through and takes the lot
      const d = S.d, first = d > 0 ? 0 : 1, speed = 46;
      third = S.add(sp.penguin, "third", { n: 4 });
      await back(...home);
      await both(F.STAND, 0);
      const shove = (list, x, big) => { // walk on to x, the pebbles in front; big: and up into one heap
        load = list;
        const dx = x - third.x, ms = (Math.abs(dx) / speed) * 1000;
        const all = list.map((s, n) => (big ? slide(s, x + d * (34 + BIG[n][0]), S.y + BIG[n][1], ms) : slide(s, s.x + dx, s.y, ms)));
        return Promise.all([S.walk(third, S.leg, x, speed), ...all].map((p) => S.go(p)));
      };
      const heap = (h) => stones.filter((s) => s.heap === h).sort((a, b) => b.y - a.y || d * (a.x - b.x)); // from the back, the top one last
      const one = heap(first), all = [...one, ...heap(1 - first)];
      await S.go(S.walk(third, S.leg, cx - d * (HEAP + 30), 70));
      third.carry = F.PUSH;
      await shove(one, cx - d * 28); // until it touches the second heap
      await shove(all, cx - d * 4, true);
      S.pose(left, F.PEER, d); // the two look after it
      S.pose(right, F.PEER, d);
      await shove(all, (d > 0 ? hi : lo) + d * 30);
      await S.go(S.wait(1400));
    }
    await back(lo - 24, hi + 24);
    if (S.rare) return;
    await S.go(S.wait(500)); // the heaps lie there alone, then they go too
    await Promise.all(stones.map((s) => S.go(slide(s, s.x, S.y + 16, 800, "ease-in"))));
  });
}

defineSeason({
  id: "pebble-thieves",
  name: "The pebble thieves",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "sunny", phase: "afternoon", band: "freezing" },
    actor: { name: "left", select: '[data-sf-actor="left"]' },
  },
  internals: { WHEN, PENGUIN, F, PEBBLE, PEN_PAL, ART, sprites },
});
