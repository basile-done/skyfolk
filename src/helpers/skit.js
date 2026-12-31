// skit: a small act on one stretch of a card's top edge, the everyday shows' stage (skit, SKIT, skitFits, skitCard, skitMark)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "A small act on a card".

// rare: null, the rare ending comes about one act in ten; true or false
// forces it (the tests and the review films only; nothing is stored).
const SKIT = { rare: null, rng: Math.random, PART: 0.1, MAX: 520, MORE: 110, UP: 90, SOFT: 12 };
const SKIT_OVER = Object.freeze({ over: true }); // thrown inside an act whose weather went

// Do the weather and the time of day still fit the show (its own condition)?
const skitFits = (run) => !run.pick || !run.pick.season || typeof run.pick.season.weather !== "function" || !!run.pick.season.weather(run.ctx());
// A card for an act w px wide and h px tall: one with a blank spot above it
// first, not the one of the act before when there is another. → a card or null.
function skitCard(run, w, h, last = null) {
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= h && c.r - c.l >= w && c.top < innerHeight - 8);
  const other = all.filter((c) => c.el !== last), list = blankFirst(byTop(other.length ? other : all), { w: Math.min(w, 120), up: h });
  return list.length ? list[Math.floor(SKIT.rng() * Math.min(3, list.length))] : null;
}
// The marks over a head, painted on first use: "!", "?", a heart, a "z", a note, a drop.
const SKIT_ART = lazyArt({
  bang: { frames: [["yy", "yy", "yy", "yy", "yy", "..", "..", "yy"]], pal: PAL },
  ask: { frames: [[".yyy.", "yy.yy", "...yy", "..yy.", "..yy.", ".....", ".....", "..yy."]], pal: PAL },
  heart: { frames: [[".q.q.", "qqqqq", "qqqqq", ".qqq.", "..q.."]], pal: { ...PAL, q: "#ff7088" } },
  zed: { frames: [["vvvvv", "...v.", "..v..", ".v...", "vvvvv"]], pal: PAL, ring: false },
  note: { frames: [["..yy", "..y.", "..y.", "yyy.", "yyy."]], pal: PAL },
  drop: { frames: [[".v.", "vvv", "vvv", ".v."]], pal: PAL },
});
// Mark `name` rises over actor a's head and fades (rise's options in o).
const skitMark = (S, a, name, o = {}) => rise(S.run, S.floor, SKIT_ART()[name], a.x + (o.at || 0) * a.d, a.y - a.h - 1, { up: 7, ms: 1500, dx: 0, hold: 0.75, ...o });

// One act: script(S) on a stretch of a card's top edge (o.max px, SKIT.MAX, or up to
// SKIT.MORE more to fill the card; it touches an end of the card), from one end to the other, the ends taken in turn; without a
// card it fits on, on the bottom edge of the screen. The stretch is a
// window: what is outside its ends or under the card's edge is not seen, and
// the ends are soft, so a figure walks in at one end and out at the other,
// and what comes up out of the card (S.up) or sinks into it (S.down) does so
// behind its edge. o: w (the least width, 150), h (the tallest it gets, 34),
// max, stand, jump, speed, cycle (as castPass), leave(S): how it ends when
// its weather goes in the middle (else everything fades where it is).
// Nothing plays while the show's own condition does not hold.
// S is castPass's stage manager C, and:
//   S.ctx, S.rare (this is the act with the rare ending), S.n (0, 1, … the acts of
//     this window), S.d (1 or -1: the way it goes), S.wide (the stretch, px)
//   S.y (the edge), S.X(u): x at u, 0 the end it comes from … 1 the other
//   S.go(p): await p; stops the act once halted, or when its weather went.
//     Every step goes through it: await S.go(S.walk(a, S.leg, S.X(0.5)))
//   S.add(sp, name, ao): an actor, waiting outside the end it comes from
//   S.come(a, u): walks in to X(u); S.off(a, d): walks out at the end it
//     faces (d: 1 or -1, the other way)
//   S.up(a, u, ms, px): comes up out of the edge at X(u) (px: only so much of it);
//     S.down(a, ms): sinks into it; S.slide(a, x, ms): moves without steps
//   S.fade(a, from, to, ms): its opacity
//   S.mark(a, name, o): "bang", "ask", "heart", "zed", "note", "drop" over its head
//   S.floor: where the act's own elements go (it is at the stage's origin)
// → true when the act was played to its end.
async function skit(run, o, script) {
  if (!skitFits(run) || !(await run.settle(1500))) return false;
  const st = run.skit || (run.skit = { n: 0, side: SKIT.rng() < 0.5 ? 1 : -1, last: null });
  const stand = o.stand || 0, h = (o.h || 34) + 24, c = // 24: room for a mark over the head
    skitCard(run, o.w || 150, h, st.last), d = st.n % 2 ? -st.side : st.side;
  const l0 = c ? c.l + 4 : 0, r0 = c ? c.r - 4 : innerWidth, y = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2;
  const max = o.max || SKIT.MAX, room = r0 - l0; // a card little wider than the act is used whole, else the stretch starts at one of its ends
  const wide = room <= max + SKIT.MORE ? room : max, l = SKIT.rng() < 0.5 ? l0 : r0 - wide, r = l + wide;
  const leg = { c, x0: d > 0 ? l : r, x1: d > 0 ? r : l, y };
  st.last = c ? c.el : null;
  let whole = false;
  const box = document.createElement("div"), floor = document.createElement("div");
  const soft = `linear-gradient(90deg,transparent,#000 ${SKIT.SOFT}px,#000 calc(100% - ${SKIT.SOFT}px),transparent)`;
  box.dataset.skit = "";
  box.style.cssText = `position:absolute;left:${Math.round(l)}px;top:${Math.round(y - SKIT.UP)}px;width:${Math.round(wide)}px;height:${SKIT.UP + 2}px;overflow:hidden;-webkit-mask-image:${soft};mask-image:${soft}`;
  floor.style.cssText = `position:absolute;left:${-Math.round(l)}px;top:${-Math.round(y - SKIT.UP)}px;width:0;height:0`;
  if (!c) box.dataset.sfFixed = floor.dataset.sfFixed = "";
  box.appendChild(floor);
  run.stage.appendChild(box);
  try {
    await castPass(run, { speed: o.speed, cycle: o.cycle, stand, jump: o.jump, halt: o.halt, legs: c ? [leg] : null }, async (C) => {
      const S = Object.assign(C, { ctx: run.ctx(), n: st.n++, d, leg, wide, y, floor, rare: SKIT.rare != null ? SKIT.rare : SKIT.rng() < SKIT.PART });
      let left = false;
      S.X = (u) => leg.x0 + (leg.x1 - leg.x0) * u;
      S.go = async (p) => {
        // with a leave of its own the step under way ends first; a fade need not wait for it
        let on = true;
        const gone = async () => { while (on && await run.sleep(400)) if (on && !skitFits(run)) return SKIT_OVER; return new Promise(() => {}); };
        const step = $(Promise.resolve(p).then((v) => v === undefined || v)); // a step that says nothing went well
        try {
          const v = await (left || o.leave ? step : Promise.race([step, gone()]));
          if (v === SKIT_OVER) { step.catch(() => {}); throw SKIT_OVER; }
          if (!left && !skitFits(run)) throw SKIT_OVER;
          return v;
        } finally {
          on = false;
        }
      };
      const past = (a, e) => e * (a.w / 2 + 2 + trailing(a.el));
      S.add = (sp, name, ao) => {
        const a = C.actor(sp, name, ao);
        a.el.fr.style.clipPath = "inset(0 .6px)"; // no hairline of the neighbouring frame while it moves
        floor.appendChild(a.el);
        C.place(a, leg.x0 - past(a, d), y, d);
        C.pose(a, stand, d);
        return a;
      };
      S.come = (a, u, speed) => C.walk(a, c && leg, S.X(u), speed);
      S.off = (a, e = a.d, speed) => C.walk(a, c && leg, (e * d > 0 ? leg.x1 : leg.x0) + past(a, e), speed);
      S.slide = (a, x, ms, easing = "linear") => { const x0 = a.x; a.x = x; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms, easing); };
      const lift = (a, y1, ms, easing) => { const y0 = a.y; a.y = y1; return C.move(a.el, [C.at(a, a.x, y0), C.at(a, a.x, y1)], ms, easing); };
      S.up = (a, u, ms = 500, px = a.h) => { if (u != null) C.place(a, S.X(u), y + a.h); return lift(a, y + a.h - Math.min(a.h, px), ms, "ease-out"); };
      S.down = (a, ms = 500) => lift(a, y + a.h, ms, "ease-in");
      S.fade = (a, from, to, ms = 600) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
      S.mark = (a, name, m) => skitMark(S, a, name, m);
      try {
        await script(S);
        whole = true;
      } catch (e) {
        if (e !== SKIT_OVER) throw e;
        left = true;
        if (o.leave) await safe(() => o.leave(S));
        if (!C.halted && !run.dead) await C.move(floor, [{ opacity: 1 }, { opacity: 0 }], 600);
      }
    });
  } finally {
    box.remove();
  }
  return whole;
}
