// Skyfolk 0.3.0, helper file "doors": built from src/helpers/doors.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "doors";
export default function (K) {
"use strict";
const { SEASONS, STOP, grid, out, pen, px, safe } = K;
{ // the helpers' own code
// doors: a house front whose door opens on a host (houseFront, DOOR_PAL), a group's beat at a door (doorStop), where a group lines up at a thing on a leg (lineAt), a figure stepping through a door (throughDoor) and doors waving in turn (doorWaves)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Doors".

// The house front's paints, one per door: D the door, G its frame, B the
// wall band, Q the host's clothes, q the host's hair (spread one into the
// show's palette; override Q for a host of your own).
const DOOR_PAL = {
  portaAzul: { D: "#2f5fa8", G: "#4f7fc4", B: "#2f5fa8", Q: "#7d8fa8", q: "#9a9a9a" },
  portaVerde: { D: "#3f6b4a", G: "#5c8a66", B: "#d6a12a", Q: "#8a4a4a", q: "#5b3a22" },
  portaCastanha: { D: "#7a4a2a", G: "#9a6a44", B: "#8b9099", Q: "#4f6a8a", q: "#2a2a2a" },
};
// A house front, 18 × 20, frame f: 0 shut, 1 ajar, 2 open (the host holds
// a bowl), 3 the host's near arm out (the bowl on the other), 4 a wave.
// Colours of the show's palette: X, x a clay roof, h whitewash, o.shade (H)
// its shade, B, G, D, q, Q as DOOR_PAL, k dark, y the knob, v the pane, s
// skin, l the bowl (o.bowl its lower row), t the stone step. o.dress(g, f)
// after the host's body (an apron), o.more(g, f) after the bowl and arms.
// → the frame's rows.
function houseFront(f, o = {}) {
  const g = grid(18, 20), [P, H] = pen(g), bowl = o.bowl || "l";
  H(0, 17, 0, "X");
  for (let x = 0; x < 18; x++) P(x, 1, x % 2 ? "x" : "X");
  for (let y = 2; y < 20; y++) { H(0, 17, y, y >= 17 ? "B" : "h"); P(17, y, y >= 17 ? "B" : o.shade || "H"); }
  H(4, 13, 3, "G");
  for (let y = 4; y <= 17; y++) { P(4, y, "G"); P(13, y, "G"); H(5, 12, y, f ? "k" : "D"); }
  if (f === 0) { P(11, 11, "y"); H(8, 9, 6, "v"); H(8, 9, 7, "v"); }
  if (f === 1) { for (let y = 4; y <= 17; y++) H(8, 12, y, "D"); P(11, 11, "y"); }
  if (f >= 2) {
    for (let y = 4; y <= 17; y++) P(5, y, "D");
    H(8, 10, 5, "q"); H(7, 11, 6, "q"); P(7, 7, "q"); P(11, 7, "q"); H(8, 10, 7, "s"); H(8, 10, 8, "s"); P(8, 8, "k"); P(10, 8, "k");
    for (let y = 9; y <= 17; y++) H(7, 11, y, "Q");
    if (o.dress) o.dress(g, f);
    if (f === 2) { H(9, 13, 12, "l"); H(10, 12, 13, bowl); }
    else {
      H(4, 7, 12, "l"); H(5, 6, 13, bowl);
      if (f === 3) { P(12, 11, "Q"); P(13, 12, "Q"); P(14, 12, "s"); } else { P(12, 9, "Q"); P(12, 8, "Q"); P(12, 7, "s"); }
    }
    if (o.more) o.more(g, f);
  }
  H(4, 13, 18, "t"); H(4, 13, 19, "t");
  return out(g);
}
// A stop at a door whose frames are houseFront's (0 shut, 1 ajar, 2 open, 3
// the arm out, 4 a wave); frame(f) sets the door's frame. o.at: { ajar,
// open } ms after the start; o.hold(C): the group's beat in front of it
// (→ false, or a STOP thrown, stops); then open, o.gifts things handed from it, o.give(C, i)
// each (frame 3; → false stops), o.gap ms apart; a wave, o.after(C); the door
// shuts o.close ms after (1200; 600 ms ajar first) to o.rest (0). On a halt
// the door goes back to o.rest at once. → false once halted.
async function doorStop(C, frame, o = {}) {
  const set = (f) => !C.halted && !C.run.dead && frame(f), at = o.at || {}, rest = o.rest || 0;
  const stop = () => { if (!C.run.dead) frame(rest); return false; };
  if (at.ajar != null) C.run.later(at.ajar, () => set(1));
  if (at.open != null) C.run.later(at.open, () => set(2));
  if (o.hold && !(await safe(() => o.hold(C)))) return stop();
  set(2);
  for (let i = 0; i < (o.gifts || 0); i++) {
    set(3);
    if (!(await safe(() => o.give(C, i))) || (o.gap && !(await C.wait(o.gap)))) return stop();
  }
  set(4);
  if (o.after && !(await safe(() => o.after(C)))) return stop();
  const close = o.close != null ? o.close : 1200;
  C.run.later(close, () => set(1));
  C.run.later(close + 600, () => set(rest));
  return true;
}
// Where n members stand at a thing at cx on leg g of legs: the leader off
// px before it and the others gap px apart behind; with no room behind,
// past it facing back (the leader furthest); closer together (never under
// 12 px) only if neither side has room. → a group stop's { leg, x, spots }.
function lineAt(legs, g, cx, off, n, gap) {
  const L = legs[g], d = Math.sign(L.x1 - L.x0) || 1, k = n - 1, room = (v, e) => (e - v) * d;
  const on = (x) => Math.min(Math.max(L.x0, L.x1), Math.max(Math.min(L.x0, L.x1), x));
  let near = on(cx - d * off), dir = -1, avail = room(L.x0, near);
  if (avail < gap * k && room(on(cx + d * off), L.x1) > avail) { near = on(cx + d * off); dir = 1; avail = room(near, L.x1); }
  const step = k ? Math.min(gap, Math.max(12, avail / k)) : 0;
  const spots = Array.from({ length: n }, (_, i) => ({ leg: g, x: on(near + dir * d * step * (dir > 0 ? k - i : i)) }));
  return { leg: g, x: spots[0].x, spots };
}
// Actor a steps through a door at x while fading, step px (8) in ms (300).
// In (out false): first on leg o.L to x (kept on the leg; when given),
// facing the door; out: from step px inside, facing o.d (back the way it went in). It
// stands in frame o.stand after. → false once halted.
async function throughDoor(C, a, x, out, o = {}) {
  const step = o.step != null ? o.step : 8, ms = o.ms || 300;
  if (!out) {
    if (o.L && !(await C.walk(a, o.L, Math.min(Math.max(o.L.x0, o.L.x1), Math.max(Math.min(o.L.x0, o.L.x1), x))))) return false;
    const d = Math.sign(x - a.x) || a.d;
    if (o.stand != null) C.pose(a, o.stand, d);
    const x0 = a.x;
    a.d = d;
    a.x += d * step;
    return C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], ms);
  }
  const d = o.d || -a.d;
  if (!(await C.move(a.el, [{ ...C.at(a, x - d * step, a.y), opacity: 0 }, { ...C.at(a, x, a.y), opacity: 1 }], ms))) return false;
  a.x = x;
  if (o.stand != null) C.pose(a, o.stand, d);
  return true;
}
// One row of cards under the strip: each door of d (its data.spots) in turn
// waves (frame 4) for 2 s and goes back to frame rest, 1.5 s apart, while
// the group passes along the bottom edge; frame(s, f) sets one.
async function doorWaves(run, d, frame, rest = 0) {
  for (const s of d.data.spots) {
    if (!(await run.sleep(1500)) || d.dead) return;
    frame(s, 4);
    if (!(await run.sleep(2000))) return;
    frame(s, rest);
  }
}
return { DOOR_PAL, doorStop, doorWaves, houseFront, lineAt, throughDoor };
} // end of the helpers' own code
}
