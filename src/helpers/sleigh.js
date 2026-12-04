// sleigh: a gift-bringer's walk with stops, and the sleigh's fly-past (bringerPass, bringerStops, sleighArt, sleighPass, sleighAway)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Gift-bringers and the sleigh".
//
// No country's figure: the bringer is the show's sprite, the sleigh's rider
// the show's pixels, the gifts the show's sprites (the tree family's gift
// boxes, or its own). A bringer needs no sleigh. The product rules are
// kept here: the walk is card-tied (a scroll, resize or dialog hops it out;
// the things it fills are a decoration, faded while scrolling), the sleigh
// is fixed to the screen (data-sf-fixed, lowered under the weather strip,
// it ignores scrolling) and what it drops is card-tied; everything moves by
// transform and opacity through the run.

// ---- the sleigh, 16 × 13 art, and its team of reindeer (16 × 13 each), facing right
// Template letters: D the sleigh's dark wood, B its body, T the trim and the
// harness, K the runners. Rows 0–6 are the seat, where the rider sits
// (hidden from the waist down by the body).
const SLEIGH_PAL = { ...PAL, h: "#ffffff" };
const SLEIGH_BODY = [
  "................", "................", "................", "................", "................",
  "DD..............", "DD...........TTT", "DDBBBBBBBBBBBBB.", "DTTTTTTTTTTTTTD.", ".DDDDDDDDDDDDD..", "..DDDDDDDDDDD...",
  "...K...K...K...K", ".KKKKKKKKKKKKKK.",
];
const SLEIGH_SACK = ["....b..", "..lllll", ".lllllll", "lllllll."]; // the load when the show gives no rider
const SLEIGH_DEER_LEGS = [["...bb....bb.....", "..bb......bb....", ".kk........kk..."], ["....bb..bb......", "....bb..bb......", ".....kk..kk....."]];
// One reindeer (lead: the front one, its harness ends at the chest).
const sleighDeer = (legs, lead) => [
  "..........a.a.a.", "...........aaa..", "............bb..", "...........bbbbk", "...........bbb..", "..........bbb...",
  lead ? "TTTbbbbbbbbbb..." : "TTTbbbbbbbbbbTTT", "..bbbbbbbbbbb...", "...bllllllbb....", ...legs, "................",
];
const SLEIGH_CACHE_MAX = 16;
const SLEIGH_PAINTED = new Map(); // options → painted sprites (a few, kept for the page)

// Pure: the sleigh's two gallop frames → { frames, pal }. o: rider (the
// show's rows, up to 7 × 10, sitting in the seat; default a sack), deer
// (0, 1 or 2 reindeer; 2), body, trim, wood (colours: palette letters, or
// "#rrggbb"; red, gold, dark red), pal (the show's letters for the rider).
function sleighFrames(o = {}) {
  const pal = { ...(o.pal || {}) }, ink = {};
  for (const [k, c, def] of [["B", o.body, "r"], ["T", o.trim, "y"], ["D", o.wood, "d"]]) {
    const v = c || def;
    if (/^#[0-9a-f]{6}$/i.test(v)) { const free = "0123456789".split("").find((x) => !(x in pal)); pal[free] = v; ink[k] = free; } else ink[k] = v.charAt(0);
  }
  ink.K = "k";
  const rider = (o.rider || SLEIGH_SACK).slice(-7).map((r) => r.slice(0, 10));
  const seat = stamp(blank(16, 13), rider, 2, 9 - rider.length);
  const sleigh = stamp(seat, SLEIGH_BODY).map((row) => row.replace(/[BTDK]/g, (ch) => ink[ch]));
  const n = Math.max(0, Math.min(2, o.deer != null ? o.deer : 2));
  const frames = [0, 1].map((f) => sleigh.map((row, i) => {
    const team = [sleighDeer(SLEIGH_DEER_LEGS[f], n === 1), sleighDeer(SLEIGH_DEER_LEGS[1 - f], true)].slice(2 - n);
    return row + team.map((d) => d[i].replace(/T/g, ink.T)).join("");
  }));
  return { frames, pal: { ...SLEIGH_PAL, ...pal } };
}
// The sleigh painted → { sleigh (scale 2: about 100 px wide with two
// reindeer), far (scale 1, for the far-away pass) }. o: as sleighFrames.
function sleighArt(o = {}) {
  const k = { rider: o.rider, deer: o.deer, body: o.body, trim: o.trim, wood: o.wood, pal: o.pal }, key = JSON.stringify(k);
  if (SLEIGH_PAINTED.has(key)) return SLEIGH_PAINTED.get(key);
  if (SLEIGH_PAINTED.size >= SLEIGH_CACHE_MAX) SLEIGH_PAINTED.clear();
  const f = sleighFrames(k), v = { sleigh: paint(f.frames, 2, true, f.pal), far: paint(f.frames, 1, true, f.pal) };
  SLEIGH_PAINTED.set(key, v);
  return v;
}

// The sleigh crosses the upper screen once on the core's gentle arc (a
// flyby: fixed to the screen, lowered under the weather strip), dropping 1–3
// of o.gifts onto the cards under its path (dropOnCards: card-tied, they sit
// 8 s and fade; nothing is dropped while a scroll or a dialog is on). In
// snow or at night a short trail (snow dust, golden sparkles); at night and
// in fog a glow round the rider. o: look (LOOKS.of(ctx)), dir (1 left to
// right), gifts (painted sprites; none: nothing falls), sprite (default
// sleighArt(o).sleigh), name ("sleigh"), ms, glow (false: none), and the
// art options of sleighArt. → true if it flew the whole way.
function sleighPass(run, o = {}) {
  const look = o.look || {}, sp = o.sprite || sleighArt(o).sleigh, gifts = (o.gifts || []).filter(Boolean);
  return flyby(run, {
    sprite: sp, name: o.name || "sleigh", dir: o.dir || 1, frames: 2, frameMs: 300, ms: o.ms,
    glow: look.glow && o.glow !== false ? { size: 84, x: 18 } : null,
    trail: look.trail ? { colour: look.acc === "snow" ? "#ffffff" : "#ffe6a0" } : null,
    drop: gifts.length ? { sprites: gifts, name: o.dropName || "gift" } : null,
  });
}
// The sleigh far away and small, climbing off (the day after): a slow
// flyby high under the strip, a trail of sparkles at night. o: dir (random),
// sprite (default sleighArt(o).far), name ("sleigh-far"), and the art
// options. → true if it flew the whole way.
function sleighAway(run, ctx, o = {}) {
  const sp = o.sprite || sleighArt(o).far, d = o.dir || (Math.random() < 0.5 ? 1 : -1);
  return flyby(run, {
    sprite: sp, name: o.name || "sleigh-far", dir: d, ms: o.ms || 9000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 11 - 5 * t }),
    trail: ctx && ctx.phase === "night" ? { colour: "#ffe6a0", rear: 3 } : null,
  });
}

// ---- the bringer's walk
// The stops of a window (per o.stops.id): [{ el (the card), frac (along its
// top), frame (st.from waiting, st.from + 1 filled) }], drawn as one
// decoration of the show's pictures. → the decoration (dead when there is
// no owner).
function sleighStopsOf(run, st) {
  const key = `sfStops:${st.id || "bringer-stops"}`, from = st.from || 0;
  if (run[key] && !run[key].dead) { run[key].data.from = from; return run[key]; }
  const sp = st.sprite;
  return (run[key] = run.decorate({
    id: st.id || "bringer-stops", keep: st.keep, zone: "top", h: sp.h, inset: 6, sink: st.sink != null ? st.sink : 2,
    data: { spots: [], from },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(0, Math.min(box.w - sp.w, s.frac * box.card.width - 6 - sp.w / 2)));
        return frameHtml(sp, s.frame, left, box.h - sp.h, { foot: true, attrs: `data-stop="${s.frame > box.data.from ? "filled" : "waiting"}" data-frame="${s.frame}"` });
      }).join("");
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Up to n new stops on the legs of this route (one per card, on the walked
// part of the leg, clear of the leg's ends) and the stops already there on
// its cards that wait (in frame from, 0); no new one on a card in avoid
// (card elements: where the show has something of its own). → [{ leg
// (index), x, spot }] in walking order.
function sleighStopsOn(d, legs, n, w, from = 0, avoid = []) {
  const out = [];
  legs.forEach((g, i) => {
    const span = Math.abs(g.x1 - g.x0), c = g.c, have = d.data.spots.find((s) => s.el === c.el);
    if (have) {
      const x = c.left + 6 + have.frac * c.width - 6;
      if (have.frame === from && (x - g.x0) * (g.x1 - g.x0) > 0 && Math.abs(x - g.x0) > w / 2 + 10 && Math.abs(x - g.x0) < span) out.push({ leg: i, x, spot: have });
      return;
    }
    if (out.filter((s) => s.fresh).length >= n || span < w + 40 || avoid.includes(c.el)) return;
    const x = g.x0 + (g.x1 - g.x0) * (0.55 + 0.1 * (i % 2));
    out.push({ leg: i, x, spot: { el: c.el, frac: Math.max(0.05, Math.min(0.95, (x - c.left) / c.width)), frame: from }, fresh: true });
  });
  return out;
}
// The show's stops put up without a walk (made once per window and
// stops.id; the same decoration a later bringerPass with that stops.id
// stops at): every stop already there shows frame o.frame (stops.from, 0),
// and new ones go on up to o.n cards (2; 0: none) a bringer of o.h px
// (stops.sprite.h) can walk on, top rows first, none in stops.avoid: things already hung or
// already filled when a window opens, or emptied again for the next walk.
// → the decoration, or null without an owner.
function bringerStops(run, st, o = {}) {
  const d = sleighStopsOf(run, st);
  if (!d || d.dead) return null;
  const frame = o.frame != null ? o.frame : st.from || 0, h = o.h || st.sprite.h;
  const avoid = st.avoid || [], cards = byTop(DECOR.forPass(run.owner), (c) => c.room >= h && c.width >= st.sprite.w + 40 && !avoid.includes(c.el));
  for (const c of cards.slice(0, o.n != null ? o.n : 2)) {
    if (!d.data.spots.some((s) => s.el === c.el)) d.data.spots.push({ el: c.el, frac: 0.4 + 0.2 * (d.data.spots.length % 2), frame });
  }
  for (const s of d.data.spots) s.frame = frame;
  DECOR.redraw(d);
  return d;
}
// A gift-bringer (the show's sprite) walks the card tops on the core's
// route, stopping at the show's things on the cards and filling them (shoes,
// stockings), then jumps off; a scroll, resize or dialog hops it out.
// Without two usable cards it strolls along the bottom of the screen. o:
// sprite, name ("bringer"), look (LOOKS.of(ctx): a hurry in storms, a slip
// on ice when frames.slip is given), side (1: enters from the left), speed
// (62 px/s), cycle (480 ms), frames ({ walk: 4 (frames 0–3), jump: 4, stand,
// give, slip }: give is held at a stop, a frame or a list stepped every
// 420 ms), dress(el) (default LOOKS.dress with o.wear), stops ({ sprite (the
// show's picture: frame from waiting, from + 1 filled), from (0: the frame
// its stops wait in, so that one decoration can be filled twice, by two
// walkers), avoid (card elements that get no new stop: where the show has
// something of its own), n (new stops a pass, 2), id, keep, ms (held at
// each, 1400) };
// none: it only walks), onStop(spot) (when one is filled). → the direction
// it left in.
async function bringerPass(run, o) {
  const sp = o.sprite, look = o.look || {}, k = look.hurry ? LOOKS.HURRY : 1, side = o.side || 1;
  const F = { walk: 4, jump: 4, stand: null, give: null, slip: null, ...o.frames };
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= sp.h);
  let dir = side;
  await castPass(run, { cards, pad: Math.ceil(sp.w / 2) + 6, side, speed: (o.speed || 62) * k, cycle: (o.cycle || 480) / k, jump: F.jump, stand: F.stand != null ? F.stand : undefined },
    async (C, legs) => {
      const a = C.actor(sp, o.name || "bringer", { n: F.walk, dress: (el) => (o.dress ? o.dress(el) : LOOKS.dress(run, el, look, o.wear || {})) });
      if (!legs) {
        await C.stroll(a, side, Math.min(16000, ((C.vw + 2 * a.w) / a.speed) * 1000));
        return;
      }
      const st = o.stops && o.stops.sprite ? o.stops : null, d = st ? sleighStopsOf(run, st) : null;
      const stops = d && !d.dead ? sleighStopsOn(d, legs, st.n != null ? st.n : 2, a.w, st.from || 0, st.avoid || []) : [];
      if (stops.some((s) => s.fresh)) { d.data.spots.push(...stops.filter((s) => s.fresh).map((s) => s.spot)); DECOR.redraw(d); }
      const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 && !stops.some((s) => s.leg === i) ? i : -1)).filter((i) => i >= 0);
      const slipLeg = look.slip && F.slip != null && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
      dir = side;
      if (!(await C.drop(a, legs[0], legs[0].x0, side))) return;
      for (let i = 0; i < legs.length; i++) {
        const g = legs[i];
        dir = Math.sign(g.x1 - g.x0) || dir;
        if (i && !((await C.jump(a, g.x0, g.y, 30 + Math.abs(g.x0 - a.x) * 0.15)) && (C.land(a, g), true))) return;
        for (const s of stops.filter((x) => x.leg === i)) {
          if (!(await C.walk(a, g, s.x - dir * (a.w / 2 + 2)))) return;
          if (!(await sleighFill(run, C, a, d, s, F, st, o))) return;
        }
        if (i === slipLeg) {
          if (!(await C.walk(a, g, a.x + (g.x1 - a.x) * 0.35)) || !(await sleighSlip(run, C, a, F.slip, dir))) return;
        }
        if (!(await C.walk(a, g, g.x1))) return;
      }
      await C.exit(a, dir);
    });
  return dir;
}
// At a stop: the give pose held, then the thing is filled (frame 1, a little
// hop and a sparkle). → false once halted.
async function sleighFill(run, C, a, d, s, F, st, o) {
  const give = F.give != null ? F.give : F.stand != null ? F.stand : 0;
  if (!(await C.hold([[a, give, a.d]], st.ms || 1400))) return false;
  s.spot.frame = (st.from || 0) + 1;
  DECOR.redraw(d);
  const box = d.boxes.get(s.spot.el), el = box && box.el.querySelector('[data-stop="filled"]');
  if (el) {
    run.fx(el, [{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-6px) scale(1.1,.9)", offset: 0.4 }, { transform: "translateY(0) scale(1)" }], { duration: 420, easing: "ease-out" });
    puff(run, box.x + parseFloat(el.style.left) + st.sprite.w / 2, box.y + 4, { parent: d.g, n: 5, spread: 18, colour: "#fff3b0" });
  }
  if (o.onStop) safely(() => o.onStop(s.spot));
  return C.wait(250);
}
// A slip on ice: arms out, a slide with a wobble, back on its feet.
async function sleighSlip(run, C, a, frame, d) {
  C.pose(a, frame, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x0 = a.x;
  a.x += d * 38;
  return (await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) && C.wait(200);
}
