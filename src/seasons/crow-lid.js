// crow-lid: everyday show, on a snowy dawn, morning or afternoon with no holiday: a crow slides along the card on a jar lid, carries the lid back in its beak and does it again
//
// Stateless; one act (helpers/skit.js, skit) per sequence.

// ---- art: the crow 20 × 12, facing right, feet on the bottom row
const CROW_PAL = { ...PAL, c: "#2b2c3c", s: "#737c9c", b: "#666b78", l: "#8a8f9c" }; // black, the grey sheen, the beak, the legs
const low = (n, rows) => [...blank(rows[0].length, n), ...rows]; // n clear rows on top
const HEAD = [
  "..........ccc.......",
  ".........ccccc......",
  ".........ccncbbbb...",
  ".........cccccbbbb..",
];
const STAND = [ ...HEAD,
  ".......cccccc.......",
  "....ccsssccccc......",
  "..ccsssssscccc......",
  ".cccccssssccc.......",
  "cccccccccccc........",
  "cc...cccccc.........",
  "......l...l.........",
  ".....lll..lll.......",
];
const STEP_A = fr(STAND, { 10: ".....l.....l........", 11: "....lll....lll......" });
const STEP_B = fr(STAND, { 10: ".......l.l..........", 11: "......llllll........" });
const UP = [ // the wings high
  "...cs...............",
  "...css....ccc.......",
  "....css..ccccc......",
  "....cssc.ccncbbbb...",
  ".....cssscccccbbbb..",
  ".....cssscccc.......",
  "..cccccsscccc.......",
  ".cccccccccccc.......",
  "cccccccccccc........",
  "cc...cccccc.........",
  "......l..l..........",
  ".....ll.ll..........",
];
const DOWN = [ ...HEAD,
  ".......cccccc.......",
  "....cccccccccc......",
  "..cccccccccccc......",
  ".ccccsssccccc.......",
  "ccccssssscccc.......",
  "cc..csssccc.........",
  "....cssc..l.........",
  "...css...lll........",
];
const OUT = [ ...HEAD, // the wings a little out, one behind and one in front
  "cs.....cccccc.......",
  ".cssc.ccccccc.......",
  "..cssssscccccssc....",
  "...ccssssccccccssc..",
  ".ccccccccccc...csss.",
  "cc...cccccc.........",
  "......l...l.........",
  ".....lll..lll.......",
];
const LEAN = low(2, [ // gathering speed
  "...cs.......ccc.....",
  "...css.....ccccc....",
  "....cssc...ccncbbbb.",
  ".....csssccccccbbbb.",
  "cc...ccssscccc......",
  ".ccccccccccccc......",
  "..ccccccccccc.......",
  ".....cccccc.........",
  ".....l...l..........",
  "....lll.lll.........",
]);
const FAST = low(3, [ // flat out: head down and forward, the wings swept back
  "cs..................",
  ".cssc...............",
  "..cssssc......ccc...",
  "....csssc....ccccc..",
  "cc...cssscccccncbbbb",
  ".cccccccsccccccbbbb.",
  "...cccccccccccc.....",
  ".....l....l.........",
  "....lll..lll........",
]);
const BEND = low(3, [ // the beak down to the snow
  "cc..................",
  ".ccc....ccc.........",
  "..ccccccsscccc......",
  "...ccssssssccccc....",
  "....cccssscccccc....",
  "......ccccc..ccnc...",
  "..........c..cccbb..",
  "......l...l....cbbb.",
  ".....lll.lll.....bbb",
]);
const LOOK = [ ...HEAD, // the neck stretched
  "..........ccc.......",
  "..........ccc.......",
  "......ccccccc.......",
  "...ccsssscccc.......",
  ".ccccssssccc........",
  "ccccccccccc.........",
  "......l..l..........",
  ".....lll.lll........",
];
const CROW = [STAND, STEP_A, STAND, STEP_B, UP, DOWN, OUT, LEAN, FAST, BEND, LOOK];
const F = { STAND: 0, UP: 4, DOWN: 5, OUT: 6, LEAN: 7, FAST: 8, BEND: 9, LOOK: 10 };

// the lid, 12 × 8: lying (seen from the side, its ribbed rim) and held (its face)
const LID_PAL = { ...PAL, h: "#e6ebf2", m: "#9aa4b4", j: "#525b6b" };
const LID = [
  low(5, [
    "..mmmmmmmm..",
    "..mmmmmmmm..",
    "mjmjmjmjmjmj",
  ]),
  [
    "....mmmm....",
    "..mmhhhhmm..",
    "..mhjjjjhm..",
    "..mhjhhjhm..",
    "..mhjhhjhm..",
    "..mhjjjjhm..",
    "..mmhhhhmm..",
    "....mmmm....",
  ],
];
const L = { FLAT: 0, HELD: 1 };
const ART = { crow: { frames: CROW, pal: CROW_PAL }, lid: { frames: LID, pal: LID_PAL } };
const sprites = lazyArt(ART);

const WHEN = { condition: ["snowy"], phase: ["dawn", "morning", "afternoon"] };

const HOLD = 20, AHEAD = 28, ON = 5, RIDES = 3; // px: the lid from the crow, in the beak and on the snow; how high it stands on it

// Both move in a straight line (the lid in the beak along with the crow).
const glide = (S, a, x, y, ms, easing = "linear") => {
  const from = S.at(a, a.x, a.y);
  a.x = x; a.y = y;
  return S.move(a.el, [from, S.at(a, x, y)], ms, easing);
};
const inBeak = (a) => [a.x + a.d * HOLD, a.y - 2];

// A small spray of snow from the front rim of the lid, thrown on ahead: how far and how high each bit goes.
const BITS = [[5, 15], [9, 5], [12, 22], [17, 11], [19, 3], [24, 17], [30, 7], [37, 12], [45, 4]];
function spray(S, x) {
  BITS.forEach(([far, up], i) => {
    const p = document.createElement("div"), s = 2 + (i % 3), ms = 420 + up * 16;
    p.dataset.sfSpray = "";
    p.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;background:#f4f8ff;box-shadow:0 0 0 1px #8ba3c4;pointer-events:none;opacity:0`;
    S.floor.appendChild(p);
    const at = (k, dy) => ({ transform: `translate(${Math.round(x + S.d * far * k)}px,${Math.round(S.y - 3 - dy)}px)` });
    S.run.fx(p, [{ ...at(0, 0), opacity: 1, easing: "ease-out" }, { ...at(0.55, up), opacity: 1, offset: 0.45, easing: "ease-in" }, { ...at(1, 0), opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  });
}

function play(run) {
  return skit(run, { w: 150, h: 26, max: 260, speed: 65, leave: flyOff }, async (S) => {
    const d = S.d, a = S.add(sprites().crow, "crow", { n: 4, cycle: 440 }), lid = S.add(sprites().lid, "lid");
    S.crow = a;
    S.lid = lid;
    const home = S.X(0.22), far = S.X(0.82);
    const hold = (frame, ms) => { S.pose(a, frame); return S.go(S.wait(ms)); };
    // walk to x, the lid in the beak
    const go = (x, speed = a.speed) => {
      const ms = (Math.abs(x - a.x) / speed) * 1000, way = Math.sign(x - a.x) || a.d;
      a.d = way;
      S.pose(lid, L.HELD, 1);
      S.place(lid, ...inBeak(a), 1);
      return Promise.all([S.walk(a, S.leg, x, speed), glide(S, lid, x + way * HOLD, S.y - 2, ms)]);
    };
    const putDown = async (x) => {
      S.pose(a, F.BEND);
      S.pose(lid, L.FLAT, 1);
      await S.go(glide(S, lid, x, S.y, 200));
      await S.go(S.wait(300));
      S.pose(a, F.STAND);
    };
    const pickUp = async () => {
      await hold(F.BEND, 350);
      S.pose(a, F.STAND);
      S.pose(lid, L.HELD, 1);
      await S.go(glide(S, lid, ...inBeak(a), 180));
      await S.go(S.wait(250));
    };
    const stepOn = async () => {
      await S.go(S.jump(a, lid.x + d * 2, S.y - ON, 9, F.UP, 340));
      S.pose(a, F.OUT, d);
    };

    // in from the end with its lid
    S.place(a, S.leg.x0 - d * 46, S.y, d);
    S.place(lid, ...inBeak(a));
    await S.go(go(home - d * AHEAD));
    await S.go(S.wait(300));
    await putDown(home);
    for (let n = 1; n <= RIDES; n++) {
      if (n === RIDES && S.rare) { // this once the lid is off before the crow is on
        await S.go(S.wait(350));
        await S.go(Promise.all([
          glide(S, lid, S.leg.x1 + d * 30, S.y, 2100, "cubic-bezier(.45,.05,.8,.8)"), // slow enough to see it go
          (async () => {
            await S.wait(1000);
            S.pose(a, F.LOOK, d);
            S.mark(a, "bang");
          })(),
        ]));
        await S.go(S.wait(500));
        a.cycle = 240;
        await S.go(S.walk(a, S.leg, S.leg.x1 + d * 30, 130));
        return;
      }
      await stepOn();
      await S.go(S.wait(n === 1 ? 900 : 500));
      // the ride: faster and faster, then it brakes
      const x1 = far - d * 16, ms = 1500;
      await S.go(Promise.all([
        glide(S, a, x1 + d * 2, a.y, ms, "cubic-bezier(.5,0,.85,.7)"),
        glide(S, lid, x1, S.y, ms, "cubic-bezier(.5,0,.85,.7)"),
        (async () => {
          await S.wait(450);
          S.pose(a, F.LEAN, d);
          await S.wait(550);
          S.pose(a, F.FAST, d);
        })(),
      ]));
      S.pose(a, F.LEAN, d);
      spray(S, far + d * 8);
      await S.go(Promise.all([glide(S, a, far + d * 2, a.y, 300, "ease-out"), glide(S, lid, far, S.y, 300, "ease-out")]));
      await hold(F.OUT, 500);
      // off the lid, backwards
      const hop = S.jump(a, far - d * AHEAD, S.y, 10, F.UP, 360);
      S.pose(a, F.UP, d);
      await S.go(hop);
      S.land(a);
      S.pose(a, F.STAND, d);
      if (n < RIDES) { // that was good
        S.mark(a, "note");
        for (const f of [F.UP, F.DOWN, F.UP, F.STAND]) await hold(f, 160);
      }
      await S.go(S.wait(350));
      await pickUp();
      if (n === RIDES) break;
      await S.go(go(home + d * AHEAD));
      await putDown(home);
    }
    await S.go(S.wait(500));
    await S.go(go(S.leg.x1 + d * 30));
  });
}

// The snow stops: it takes the lid in its beak and flies off with it, or after it when the lid has gone ahead.
async function flyOff(S) {
  const a = S.crow, lid = S.lid;
  if (!a) return;
  const ahead = a.d * ((a.d * S.d > 0 ? S.leg.x1 : S.leg.x0) - a.x), gone = Math.abs(lid.x - a.x) > 40;
  if (ahead < 0) return; // it is out already
  if (!gone && lid.y === S.y) { // up from the snow, or from under its feet
    S.pose(a, F.BEND);
    await $(Promise.all([glide(S, a, a.x, S.y, 200), glide(S, lid, a.x + a.d * AHEAD, S.y, 200)]));
    S.pose(lid, L.HELD, 1);
    await $(glide(S, lid, ...inBeak(a), 180));
  }
  S.pose(a, F.UP, gone ? S.d : ahead < 130 ? -a.d : a.d); // near the end it turns back, so the flight is seen
  if (!gone) S.place(lid, ...inBeak(a), 1);
  S.cycle(a, F.UP, 2, 260);
  const fade = (el) => S.move(el, [{ opacity: 1 }, { opacity: 1, offset: 0.65 }, { opacity: 0 }], 1500);
  const x = a.x + a.d * 90, y = a.y - 52;
  await $(Promise.all([glide(S, a, x, y, 1500, "ease-in"), fade(a.el.fr), ...(gone ? [] : [glide(S, lid, x + a.d * HOLD, y - 2, 1500, "ease-in"), fade(lid.el.fr)])]));
}

defineSeason({
  id: "crow-lid",
  name: "The crow on a lid",
  since: "0.3.7",
  weather: WHEN,
  play,
  art: ART,
  selftest: {
    weather: { condition: "snowy", phase: "morning", band: "freezing" },
    actor: { name: "the crow", select: '[data-sf-actor="crow"]' },
  },
  internals: { WHEN, CROW, LID, F, L, CROW_PAL, LID_PAL, ART, sprites },
});
