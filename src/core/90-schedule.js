// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances:
// sequences loop for seasonal_run minutes (the one in progress finishes),
// then a pause of seasonal_pause minutes, and again. When the card appears or
// the tab comes back, a fresh window starts ~1.8 s later, but at most once a
// minute after the last window ended (quick tab flicks do not replay it).
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // no fresh window within a minute of the last one ending
  timer: 0,
  run: null,
  last: 0, // when the last window ended (Date.now() ms)
  owner() {
    for (const c of SkyfolkCard._live) if (c._config && c._config.seasonal !== false) return c;
    return null;
  },
  // sf_preview=…,force in the page address plays anyway (this page only).
  reduced: () => !(URLP && URLP.force) && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches),
  minutes: (v, def, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || def)) * 60000,
  runMs(cfg) { return this.minutes(cfg.seasonal_run, 1, 0.25, 10); },
  pauseMs(cfg) { return this.minutes(cfg.seasonal_pause, 3, 0.5, 240); },
  // Schedule the next window (default: a fresh one soon, see COOL). No-op
  // while one is pending or playing, unless a delay is given.
  arm(delay) {
    if (this.run || document.hidden || !this.owner()) return;
    if (delay == null) {
      if (this.timer) return;
      delay = Math.max(this.FIRST, this.last + this.COOL - Date.now());
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.timer = 0; this.play(); }, delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  async play(id, owner) {
    owner = owner || this.owner();
    if (!owner || !owner._config) return false;
    const cfg = owner._config, pick = seasonFor(owner, id);
    if (!pick || !phaseOk(pick, seasonCtx(owner)) || this.reduced() || document.hidden) {
      if (!id) this.arm(this.pauseMs(cfg)); // look again later (the date, the weather or the time of day may change)
      return false;
    }
    this.stop();
    const run = (this.run = new ShowRun(owner, pick)), end = Date.now() + this.runMs(cfg);
    const forced = !!(id || (URLP && URLP.season) || cfg.seasonal_preview);
    run.endsAt = end;
    run.watch();
    try {
      do await pick.season.play(run, run.ctx());
      while (!run.dead && Date.now() < end && (await run.sleep(2000 + Math.random() * 1000)) && Date.now() < end && (forced || this.still(run)));
    } catch (e) {
      // a show must never break the dashboard
    }
    if (!run.dead && DECOR.ofRun(run).length) await run.finish();
    run.kill();
    if (this.run !== run) return true; // stopped, or replaced by another window
    this.run = null;
    this.last = Date.now();
    this.arm(this.pauseMs(cfg));
    return true;
  },
  // Between sequences of a window that was not forced: is the same season
  // still the one for now (a weather moment whose weather went, midnight)?
  // Keeps the beat up to date (a new day of the story).
  still(run) {
    const b = seasonFor(run.owner);
    if (!b || b.id !== run.pick.id || !phaseOk(b, seasonCtx(run.owner))) return false;
    run.pick = b;
    return true;
  },
  stop() {
    clearTimeout(this.timer);
    this.timer = 0;
    if (this.run) this.run.kill();
    this.run = null;
  },
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { SHOW.stop(); DECOR.stop(); }
  else { SHOW.arm(); DECOR.sync(false); }
});
