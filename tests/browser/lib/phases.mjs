// Simulated days in the card's own phases, for the phase suites
// (phases.test.mjs, phases-sequences.test.mjs; issue #2). A step is a phase
// with sun.sun's elevation and rising (at night rising true is the small
// hours, false the evening):
//   a: night only, all day
//   b: morning and afternoon only, never dawn, dusk or night
//   c: night -> dawn -> dusk -> night, never morning or afternoon
//   d: dawn -> morning -> afternoon -> dusk, never night
// MORE: e has a dawn and no dusk, f a dusk and no dawn.
export const ELEVATION = { night: -20, dawn: 2, morning: 30, afternoon: 30, dusk: 2 };
export const step = (phase, rising) => ({ phase, rising, sun: { elevation: ELEVATION[phase], rising } });
export const N0 = step("night", true), DAWN = step("dawn", true), MORNING = step("morning", true), AFTERNOON = step("afternoon", false), DUSK = step("dusk", false), N1 = step("night", false);
export const DAYS = {
  a: [N0, N1],
  b: [MORNING, AFTERNOON],
  c: [N0, DAWN, DUSK, N1],
  d: [DAWN, MORNING, AFTERNOON, DUSK],
};
const CLOUDY = { state: "cloudy", attributes: { temperature: 5 } };
export const PAGE = { mode: "window", wx: CLOUDY, cfg: {} };
export const SEQ = 120000; // one sequence on a loaded machine, generously

// A fresh look at `date` (a preview date) under this sun, as the scheduler
// makes it, its window one sequence long. → the beat it played and the phase
// it saw, whether the show drew something (an actor, a decoration or
// anything else on its stage), and whether the window ended by itself
// (true; false: nothing started; "hang": not within SEQ). Without `whole`
// the window is stopped once the show has drawn.
export const look = (p, date, st, whole) => p.evaluate(async ({ date, sun, ms, whole }) => {
  const S = sfTest.SHOW;
  S.stop();
  S.last = 0;
  wb.setPreview({ date });
  mock.setSun(sun);
  S.stop(); // the look the change armed: make it now instead
  S.runMs = () => 1; // the window ends after its first sequence
  const done = S.play(), t0 = performance.now(), out = { drawn: false };
  const drawn = (r, stage) => T.acts().length > 0 || sfTest.DECOR.ofRun(r).length > 0 || (!!stage && [...stage.children].some((c) => c.localName !== "style"));
  for (;;) {
    const r = S.run;
    if (r && !out.id) { const c = r.ctx(); Object.assign(out, { id: r.pick.id, part: r.pick.part, phase: c.phase, rising: c.rising }); }
    if (r && drawn(r, T.stage())) out.drawn = true;
    if (!whole && out.drawn) { S.stop(); await Promise.race([done, T.sleep(5000)]); return { ...out, played: true }; } // the stopped window settles (it passes the turn on) before the next look
    const fin = await Promise.race([done.then((v) => ({ v })), T.sleep(50).then(() => null)]);
    if (fin) return { ...out, played: fin.v };
    if (performance.now() - t0 > ms) return { ...out, played: "hang" };
  }
}, { date, sun: st.sun, ms: SEQ, whole: !!whole });
export const at = (st) => `${st.phase}/${st.rising}`;

export const MORE = { e: [N0, DAWN, MORNING, AFTERNOON], f: [MORNING, AFTERNOON, DUSK, N1] };
