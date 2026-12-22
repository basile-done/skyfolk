// mi-careme-fr: La Mi-Carême (Guadeloupe; Western Easter − 24, one Thursday; afternoon and dusk only: a group in red and black walks quickly behind its drummers; at dusk it passes on and the last drum fades)
//
// One day in the middle of Lent, carnival comes back in Guadeloupe, in red
// and black. One day, no lead-up and no afterglow, and the day plays in the
// afternoon and at dusk only: in every other phase the core plays nothing
// and nothing waits.
//   Afternoon  drummers in front (small drums held before the body, hands
//              on the skin), a shaker and a conch blown, the group in red
//              and black behind, all in step at a quick walk over the cards;
//              people by the way clap in time.
//   Dusk       the same group passes on, the people by the way wave and go
//              home, one last drum slows and fades, and a street lamp is
//              left lit over an empty street (the lamp and this ending are
//              the show's own).
// Plain everyday clothes; no masks, paint or costumes, and no headwear.
// Weather (the show's own): umbrellas for those with free hands in rain and
// storm, a hurried walk in a storm or wild weather, the conch's sound marks
// blown downwind, snow on heads, footprints, a glow in fog, breath and one
// slip when freezing, dark glasses in the heat.

// ---- art
const MC_PAL = {
  ...PAL,
  1: "#6b4029", 2: "#855232", 3: "#a46c45", 4: "#c28d62", 5: "#dcae84", // skins
  H: "#1d1717", M: "#4a2f1d", G: "#bdb7ae", // hair: black, dark brown, grey
  K: "#3d363d", // black cloth, a shade off the outline so it reads on a dark card
  C: "#efe2c4", B: "#9a5f2c", A: "#d9b071", // the drum: skin head, wood, cords
  P: "#e8928c", Q: "#f4ddc4", R: "#bd7f68", // the conch: lip, shell, whorls
  F: "#ffe39a", z: "#d9761f",
};
const BW = 16, BH = 22;
// One person, one pose. o: skin, hair (style), tone (hair colour), top,
// bottom, skirt (else trousers), short (two px smaller), broad. p: legs
// ("stand" | "apart" | "liftL" | "liftR" | "tuck"), up (1: the upper body a
// pixel higher, the step's bounce), arms, hands (the drummer's: [left up,
// right up]), shake (the shaker's height), inst ("drum" | "shaker" | "conch").
function figure(o, p = {}) {
  const g = grid(BW, BH), [P, H, V] = pen(g), s = o.skin, t = o.top, h = o.tone || "H";
  const dy = o.short ? 2 : 0, y = 2 + dy - (p.up || 0), l = o.broad ? 4 : 5, r = o.broad ? 11 : 10;
  // legs: from the hips to the feet on the bottom row
  const hip = y + 12, foot = BH - 1, legs = p.legs || "stand";
  const leg = (x, x2, end) => { for (let k = hip; k <= end; k++) { const q = k > hip + 2 ? x2 : x; H(q, q + 1, k, o.skirt ? (k < hip + 4 ? o.bottom : s) : o.bottom); } H(x2, x2 + 1, end, "k"); };
  if (legs === "apart") { leg(5, 4, foot); leg(9, 10, foot); }
  else if (legs === "liftL") { leg(5, 5, foot - 2); leg(9, 9, foot); }
  else if (legs === "liftR") { leg(5, 5, foot); leg(9, 9, foot - 2); }
  else if (legs === "tuck") { leg(5, 3, foot - 3); leg(9, 11, foot - 3); }
  else { leg(5, 5, foot); leg(9, 9, foot); }
  if (o.skirt) for (let k = 0; k < 4; k++) H(k < 2 ? l : l - 1, k < 2 ? r : r + 1, hip + k, o.bottom);
  // head: a plain face, two eyes
  H(6, 9, y, s); H(5, 10, y + 1, s); H(5, 10, y + 2, s); H(5, 10, y + 3, s); H(6, 9, y + 4, s); H(7, 8, y + 5, s);
  P(7, y + 2, "k"); P(9, y + 2, "k");
  // torso and belt
  for (let k = 6; k < 12; k++) H(l, r, y + k, t);
  if (o.skirt) H(l, r, y + 11, "K");
  // hair
  if (o.hair === "crop") { H(6, 9, y - 1, h); H(5, 10, y, h); P(5, y + 1, h); }
  if (o.hair === "round") { H(5, 10, y - 1, h); H(4, 11, y, h); H(4, 5, y + 1, h); P(10, y + 1, h); P(11, y + 1, h); P(4, y + 2, h); P(11, y + 2, h); }
  if (o.hair === "twists") { H(6, 9, y - 1, h); H(4, 11, y, h); H(4, 5, y + 1, h); P(11, y + 1, h); for (let k = 2; k < 9; k++) { P(4, y + k, h); if (k < 8) P(11, y + k, k % 3 ? h : "."); } }
  if (o.hair === "bun") { H(6, 7, y - 2, h); H(5, 8, y - 1, h); H(5, 10, y, h); P(5, y + 1, h); P(4, y, h); }
  if (o.hair === "bob") { H(6, 9, y - 1, h); H(5, 10, y, h); for (let k = 1; k < 5; k++) { P(4, y + k, h); P(11, y + k, h); } P(5, y + 1, h); }
  // arms (short sleeves) and what the hands hold
  const arm = (x, from, to) => { V(x, Math.min(from, to), Math.max(from, to), s); P(x, from, t); P(x, from + Math.sign(to - from || 1), t); };
  const L = l - 1, R = r + 1, sh = y + 6;
  if (p.inst === "drum") {
    const [lu, ru] = p.hands || [0, 0];
    H(5, 10, y + 9, "C"); H(5, 10, y + 10, "C");
    for (let k = 11; k < 15; k++) H(k > 13 ? 6 : 5, k > 13 ? 9 : 10, y + k, "B");
    [[5, 11], [6, 12], [7, 13], [8, 12], [9, 11], [10, 12]].forEach(([x, k]) => P(x, y + k, "A"));
    // a hand on the drum's skin, or lifted clear of it for the next stroke
    const hand = (x, ax, out, up) => {
      if (!up) { V(ax, sh, y + 8, t); P(ax, y + 8, s); H(x, x + 1, y + 9, s); return; }
      V(ax, sh, sh + 1, t); P(out, sh, s); H(out, out + 1, y + 4, s); H(out, out + 1, y + 5, s);
    };
    hand(5, L, L - 2, lu); hand(9, R, R + 1, ru);
  } else if (p.inst === "shaker") {
    const k = p.shake ? 2 : 0, top = y + k;
    arm(L, sh, y + 10);
    V(R, y + 4 + k, sh + 1, s); P(R, sh, t); P(R, sh + 1, t); P(R + 1, y + 4 + k, s);
    for (let j = 0; j < 4; j++) H(12, 13, top + j, j === 1 || j === 2 ? "A" : "B");
  } else if (p.inst === "conch") {
    // held to the mouth, the narrow end at the lips, the open lip forward
    H(13, 14, y + 2, "R"); H(11, 13, y + 3, "Q"); P(14, y + 3, "P"); H(10, 12, y + 4, "Q"); P(13, y + 4, "R"); H(14, 15, y + 4, "P");
    H(11, 13, y + 5, "Q"); H(14, 15, y + 5, "P"); H(12, 13, y + 6, "R"); P(14, y + 6, "P");
    V(L, sh, y + 8, t); H(5, 10, y + 8, s); H(10, 11, y + 5, s); // the far hand under the shell
    P(R, sh, t); P(R, sh + 1, t); H(R, R + 1, y + 7, s);
  } else {
    const a = p.arms || "down";
    if (a === "down") { arm(L, sh, y + 10); arm(R, sh, y + 10); }
    else if (a === "swingA") { arm(L, sh, y + 8); P(L - 1, y + 8, s); arm(R, sh, y + 11); }
    else if (a === "swingB") { arm(L, sh, y + 11); arm(R, sh, y + 8); P(R + 1, y + 8, s); }
    else if (a === "up") { V(L, sh, sh + 1, t); V(R, sh, sh + 1, t); V(L - 1, y + 2, sh, s); V(R + 1, y + 2, sh, s); P(L - 1, y + 1, s); P(R + 1, y + 1, s); }
    else if (a === "clap") { V(L, sh, y + 8, t); V(R, sh, y + 8, t); H(L, 6, y + 9, s); H(9, R, y + 9, s); }
    else if (a === "clapped") { V(L, sh, y + 8, t); V(R, sh, y + 8, t); H(5, 10, y + 8, s); H(7, 8, y + 7, s); }
    else if (a === "wave") { arm(L, sh, y + 10); arm(R, sh, y + 1); P(R + 1, y + 1, s); P(R + 1, y, s); }
    else if (a === "waved") { arm(L, sh, y + 10); arm(R, sh, y + 2); P(R + 1, y + 3, s); P(R + 2, y + 2, s); P(R + 2, y + 1, s); }
  }
  return out(g);
}
// Frames: 0–3 walk (in step: apart, lift, apart, lift, the lifting frames a
// pixel higher), 4 jump, 5 slip, 6 stand, 7 and 8 the beat on the spot.
const WALK = 0, JUMP = 4, SLIP = 5, STAND = 6, BEAT_A = 7, BEAT_B = 8;
const STEPS = [{ legs: "apart" }, { legs: "liftL", up: 1 }, { legs: "apart" }, { legs: "liftR", up: 1 }];
function sheet(who, role) {
  const f = (p) => figure(who, p);
  if (role === "drum") {
    const h = (i) => ({ inst: "drum", hands: i % 2 ? [0, 1] : [1, 0] });
    return [...STEPS.map((s, i) => f({ ...s, ...h(i) })), f({ legs: "tuck", inst: "drum" }), f({ legs: "apart", inst: "drum", hands: [1, 1] }), f({ inst: "drum" }), f(h(0)), f(h(1))];
  }
  if (role === "shaker" || role === "conch") {
    const i = (k) => ({ inst: role, shake: k % 2 });
    return [...STEPS.map((s, k) => f({ ...s, ...i(k) })), f({ legs: "tuck", ...i(0) }), f({ legs: "apart", ...i(1) }), f(i(0)), f(i(0)), f(i(1))];
  }
  if (role === "walker") {
    const a = ["swingA", "down", "swingB", "down"];
    return [...STEPS.map((s, k) => f({ ...s, arms: a[k] })), f({ legs: "tuck", arms: "swingA" }), f({ legs: "apart", arms: "up" }), f({}), f({ arms: "up" }), f({ arms: "clapped" })];
  }
  // an onlooker: stands, claps (7, 8), waves (0, 1)
  return [f({ arms: "wave" }), f({ arms: "waved" }), f({}), f({}), f({}), f({}), f({}), f({ arms: "clap" }), f({ arms: "clapped" })];
}
// The group and the people by the way: everyday clothes, the group in red
// and black, bare heads, varied skin, hair and build.
const PEOPLE = {
  drumA: { role: "drum", skin: "1", hair: "crop", top: "r", bottom: "K", broad: true },
  drumB: { role: "drum", skin: "3", hair: "round", top: "K", bottom: "r" },
  drumC: { role: "drum", skin: "2", hair: "bun", top: "r", bottom: "K", short: true },
  shaker: { role: "shaker", skin: "4", hair: "twists", tone: "M", top: "K", bottom: "r", skirt: true },
  conch: { role: "conch", skin: "2", hair: "crop", tone: "G", top: "r", bottom: "K", broad: true },
  walkerA: { role: "walker", skin: "3", hair: "round", top: "r", bottom: "r", skirt: true, broad: true },
  walkerB: { role: "walker", skin: "5", hair: "bob", tone: "M", top: "K", bottom: "K" },
  walkerC: { role: "walker", skin: "1", hair: "bald", top: "r", bottom: "K" },
  lookA: { role: "look", skin: "2", hair: "twists", top: "r", bottom: "K", skirt: true },
  lookB: { role: "look", skin: "4", hair: "crop", tone: "M", top: "u", bottom: "a", broad: true },
  lookC: { role: "look", skin: "1", hair: "bun", tone: "G", top: "w", bottom: "e", skirt: true, short: true, broad: true },
};
// The street lamp at dusk, 7 × 24: an iron post, a lit lantern.
const LAMP = [[".KKKKK.", "KKKKKKK", ".KFFFK.", ".KFFFK.", ".KFFFK.", "..KKK..", ...Array(16).fill("...K..."), "..KKK..", ".KKKKK."]];
// The conch's call: two arcs of sound, 6 × 9.
const CALL = [["..z...", "...z..", "z...z.", ".z..z.", ".z..z.", ".z..z.", "z...z.", "...z..", "..z..."]];

const A = (frames, o = {}) => ({ frames, pal: MC_PAL, ...o });
const FRAMES = {}, ART = { lamp: A(LAMP), call: A(CALL, { ring: false }) };
for (const [k, who] of Object.entries(PEOPLE)) {
  const f = (FRAMES[k] = sheet(who, who.role));
  ART[k] = A(f);
  ART[k + "Snow"] = A(snowTop(f, { rel: true }), { ring: false });
  const plain = sheet({ ...who, skin: "s" }, who.role);
  ART[k + "Shades"] = A(shadesOn(plain, shadesAt([])), { ring: false });
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The day plays in the afternoon and at dusk; a forced preview after dark
// shows the dusk story, any other the afternoon's.
const sceneOf = (ctx) => (ctx.phase === "dusk" || (ctx.phase === "night" && !ctx.rising) ? "passing" : "walk");
const GROUP = ["drumA", "drumB", "drumC", "shaker", "conch", "walkerA", "walkerB", "walkerC"];
const PHONE_GROUP = ["drumA", "drumB", "shaker", "conch", "walkerA"];
const ACTORS = { drum: { name: "drummer" }, shaker: { name: "shaker" }, conch: { name: "conch" }, walker: { name: "walker" } };
// One sequence: { scene, group (front to back), last (the drum that stays
// behind at dusk), lamp, speed (px/s), cycle (ms a walk cycle), wind }.
function plan(ctx, phone = false) {
  const scene = sceneOf(ctx), hurry = LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1;
  const all = phone ? PHONE_GROUP : GROUP, last = scene === "passing" ? "drumC" : null;
  return { scene, group: all.filter((k) => k !== last), last, lamp: scene === "passing", speed: 82 * hurry, cycle: 520 / hurry, wind: windOf(ctx) };
}

// ---- the people
const GAP = 32, ROOM = 60;
const looks = (S, k) => ({ snow: S[k + "Snow"], shades: S[k + "Shades"] });
function person(X, C, key, name) {
  const { run, S, look, P } = X, role = PEOPLE[key].role;
  const a = C.actor(S[key], name || ACTORS[role].name, {
    cycle: P.cycle,
    dress: (el) => {
      // an umbrella only for free hands: none with a drum, shaker or conch
      LOOKS.dress(run, el, look, { umbrella: role === "walker" ? [-11, -14] : null, strips: looks(S, key), glow: 64, mouth: [3, 13], sweat: false });
      if (role === "conch") call(run, wearFrame(el, S.call, 28, -12, "call"), P.wind);
    },
  });
  return { key, role, a };
}
// The conch's call: the arcs show for a moment, again and again, blown
// downwind when it is windy.
function call(run, box, wind) {
  const far = wind >= 2 ? 16 : 6, up = wind >= 2 ? -8 : -2;
  run.fx(box, [{ opacity: 0, transform: "translate(0px, 0px)" }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.55 }, { opacity: 0, offset: 0.72, transform: `translate(${far}px, ${up}px)` }, { opacity: 0 }], { duration: 2100, iterations: Infinity });
}
// Everyone walking steps to one beat: every walk cycle is set to the same clock.
function inStep(X, C) {
  const { run } = X;
  const tick = () => {
    if (C.done || C.halted || run.dead) return;
    for (const m of X.walking) for (const w of m.a.walk) if (w.startTime !== 0) w.startTime = 0;
    run.later(80, tick);
  };
  tick();
}

// ---- the street: people by the way (and at dusk a lamp), standing on cards
const LOOKERS = ["lookA", "lookB", "lookC"];
const lookKey = (ctx) => { const l = LOOKS.of(ctx); return `${l.acc}|${l.glow}`; };
const streetCards = (run) => byTop(DECOR.forPass(run.owner), (c) => c.room >= ROOM && c.width >= 110 && c.top < innerHeight * 0.92);
// One decoration of onlookers, one a card. → it, or null without cards.
function crowdOn(X, side) {
  const { run, S, phone } = X, cards = blankFirst(streetCards(run), { w: 36, up: 44 }).slice(0, phone ? 2 : 3);
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, who: LOOKERS[i], frac: [0.72, 0.3, 0.6][i], frame: STAND, flip: side > 0 }));
  return cardSpots(run, "mc-crowd", list, {
    h: 48, sprite: (box) => S[list.find((s) => s.el === box.card.el).who],
    drawn: (box, s) => {
      const look = LOOKS.of(run.ctx()), win = box.el.querySelector("[data-spot] > div"), f = s.frame;
      const add = (sp) => win.insertAdjacentHTML("beforeend", imgHtml(sp, 0, 0, { style: `transform:translateX(${-f * sp.w}px)` }));
      if (look.acc === "snow") add(S[s.who + "Snow"]);
      if (look.acc === "shades") add(S[s.who + "Shades"]);
      if (look.acc === "umbrella") box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, s.x0 - box.x + (s.flip ? 7 : -9), s.y0 - box.y - 14, { attrs: "data-umb" }));
      if (look.glow) box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(48, s.cx - box.x, s.y0 - box.y + 22, { opacity: 0.35 }));
      box.el.style.opacity = s.gone ? "0" : "";
    },
  });
}
// Frame f for one onlooker, its snow or glasses with it.
function pose(d, s, f) {
  const el = spotFrame(d, s, f);
  if (el) el.querySelectorAll("img").forEach((i) => { i.style.transform = `translateX(${-f * parseFloat(el.style.width)}px)`; });
}
// The lamp shares the first onlooker's card when the band above it is empty,
// else takes a card where it is, and slides along it to where it covers least.
function lampOn(X, crowd) {
  const { run, S } = X, el = crowd && crowd.data.spots[0].el, all = streetCards(run);
  const c = blankFirst([...all.filter((k) => k.el === el), ...all.filter((k) => k.el !== el)], { w: 14, up: 50 })[0];
  if (!c) return null;
  return cardSpots(run, "mc-lamp", [{ el: c.el, frac: 0.55, frame: 0 }], {
    h: 52, sprite: () => S.lamp,
    drawn: (box, s) => box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, s.cx - box.x, s.y0 - box.y + 9, { opacity: 0.6, attrs: "data-lamp-glow" })),
  });
}
// As the group comes by, each onlooker claps in time (at dusk: waves, then
// goes home and fades).
function byTheWay(X, C, lead, crowd) {
  const { run, P } = X, dusk = P.scene === "passing", half = P.cycle / 2;
  if (!crowd) return;
  const greet = async (s) => {
    const [a, b] = dusk ? [0, 1] : [BEAT_A, BEAT_B];
    for (let i = 0; i < (dusk ? 10 : 18); i++) {
      pose(crowd, s, i % 2 ? b : a);
      if (!(await run.sleep(dusk ? half * 1.4 : half))) return;
      if (C.halted || crowd.dead) break;
    }
    pose(crowd, s, STAND);
    if (dusk && !C.halted && (await run.sleep(1600)) && !C.halted) goHome(X, crowd, s);
  };
  (async () => {
    while (!C.done && !C.halted && !run.dead && !crowd.dead) {
      const at = actorAt(lead.a.el);
      if (at) for (const s of crowd.data.spots) {
        if (s.greeted || s.cx == null || Math.abs(at.x - s.cx) > 110 || Math.abs(at.y - s.top) > 12) continue;
        s.greeted = true;
        greet(s);
      }
      if (!(await run.sleep(200))) return;
    }
  })();
}
// An onlooker goes home: fades where it stands.
function goHome(X, crowd, s) {
  if (s.gone || crowd.dead) return;
  s.gone = true;
  const box = crowd.boxes && crowd.boxes.get(s.el);
  if (box) X.run.fx(box.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100 }), (box.el.style.opacity = "0");
}

// ---- the last drum (dusk): behind the rest, it walks a way, stops, slows
// and fades until it is gone
async function lastDrum(X, C, legs) {
  const { run, P, side } = X;
  if (!(await C.wait(5200))) return false;
  const m = person(X, C, P.last, "lastdrum"), a = m.a;
  if (legs) {
    const k = Math.min(1, legs.length - 1), Lg = legs[k];
    X.walking.add(m);
    const ok = await walkRoute(C, legs, m, k, (Lg.x0 + Lg.x1) / 2, { speed: P.speed * 0.8 });
    X.walking.delete(m);
    if (!ok) return false;
  } else {
    const Lg = edgeLeg(side);
    C.place(a, Lg.x0, Lg.y, side);
    a.el.style.opacity = "";
    if (!(await C.walk(a, Lg, innerWidth / 2, P.speed))) return false;
  }
  const fade = C.move(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], 4200, "linear");
  for (const ms of [P.cycle, P.cycle * 1.6, P.cycle * 2.6]) { // the beat slows
    C.pose(a, { from: BEAT_A, n: 2, ms }, a.d);
    if (!(await C.wait(1300))) return false;
  }
  C.pose(a, STAND, a.d);
  return fade;
}

// ---- one pass of the group, over the cards (or along the bottom edge)
async function groupWalk(X, crowd) {
  const { run, P, side, look, phone } = X;
  const want = new Set(crowd ? crowd.data.spots.map((s) => s.el) : []);
  const legs = routeVia(run, { side, room: ROOM, max: 4, want });
  return castPass(run, { side, legs, speed: P.speed, cycle: P.cycle }, async (C) => {
    const M = P.group.map((k) => person(X, C, k));
    M.forEach((m) => X.walking.add(m));
    inStep(X, C);
    byTheWay(X, C, M[0], crowd);
    const slipLeg = look.slip && legs ? legs.findIndex((L) => Math.abs(L.x1 - L.x0) >= 70) : -1;
    const band = groupPass(C, legs, M, { side, gap: phone ? 28 : GAP, stand: STAND, slip: slipLeg >= 0 && { leg: slipLeg, frame: SLIP, who: (m) => m.role === "walker" } });
    await Promise.all([band, P.last ? lastDrum(X, C, legs) : null]);
    if (P.scene === "passing" && !C.halted && crowd) for (const s of crowd.data.spots) goHome(X, crowd, s);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), W = run.mc || (run.mc = { step: 0 }), phone = innerWidth < 600;
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx, phone);
  const X = { run, S, ctx, P, side, phone, look: LOOKS.of(ctx), walking: new Set() };
  if (!(await run.settle(1500))) return;
  // the lamp stands through the dusk sequences; by day there is none
  if (!P.lamp && propLive(W.lamp)) await DECOR.retire(W.lamp);
  const gone = propLive(W.crowd) && W.crowd.data.spots.some((s) => s.gone);
  if (gone) await DECOR.retire(W.crowd);
  if (!propLive(W.crowd)) W.crowd = crowdOn(X, side);
  else if (W.look !== lookKey(ctx)) DECOR.redraw(W.crowd);
  W.look = lookKey(ctx);
  if (W.crowd) W.crowd.data.spots.forEach((s) => { s.greeted = false; });
  if (P.lamp && !propLive(W.lamp)) W.lamp = lampOn(X, W.crowd);
  if (!(await run.sleep(500))) return;
  await groupWalk(X, W.crowd);
  // at dusk the street stands empty a moment under the lamp
  await run.sleep(P.scene === "passing" ? 2200 : 900);
}

defineSeason({
  id: "mi-careme-fr",
  name: "La Mi-Carême",
  since: "0.3.4",
  cultures: ["france"],
  region: "Guadeloupe",
  date: DATE.westernEaster(-24), // the Thursday of the third week of Lent
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a drummer", select: '[data-sf-actor="drummer"]' },
    decor: { name: "the people by the way", id: "mc-crowd", min: 1 },
  },
  internals: { ART, MC_PAL, PEOPLE, FRAMES, GROUP, PHONE_GROUP, WALK, JUMP, SLIP, STAND, BEAT_A, BEAT_B, figure, sheet, sceneOf, plan, sprites },
});
