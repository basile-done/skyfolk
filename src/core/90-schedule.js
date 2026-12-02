// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances:
// sequences loop for seasonal_run minutes (the one in progress finishes),
// then a pause of seasonal_pause minutes, and again. When the card appears or
// the tab comes back, a fresh window starts ~1.8 s later, but at most once a
// minute after the last window ended (quick tab flicks do not replay it).
// While idle (no window, a look pending), a change of what is due (another
// show, another part or day of its story, its phase gate opening, a new
// phase of the day for the show due), seen on the card's state updates,
// brings the next look forward the same way (nudge), so a newly due show
// starts within seconds, not after the pause; a weather change that leaves
// the same show due keeps the rhythm. A window that ends with something
// else due than what it played is followed by a fresh look the same way.
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // no fresh window within a minute of the last one ending
  timer: 0,
  at: 0, // when the pending look is due (Date.now() ms)
  seen: null, // what was due at the last look, or what the running window plays (see due); null before the first look
  run: null,
  last: 0, // when the last window ended (Date.now() ms)
  ticket: 0, // the latest play() or stop(); see play()
  owner() {
    for (const c of SkyfolkCard._live) if (c._config && c._config.seasonal !== false) return c;
    return null;
  },
  // sf_preview=…,force in the page address plays anyway (this page only),
  // and so does the editor's ▶ preview while it runs (force, set by
  // editorPreview in card/30-editor.js).
  force: false,
  reduced() { return !this.force && !(URLP && URLP.force) && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); },
  // Reduced motion as the device has it, without the editor preview's force:
  // that force is for the preview's own window (the show and its own
  // decorations), never for the weather's caps and puddles, the history
  // request or show files other than the preview's. The address switch
  // (sf_preview=…,force) and the self-test's force still count: they are the
  // developer's choice for the whole page.
  deviceReduced() {
    if (!this.force) return this.reduced();
    this.force = false;
    try { return this.reduced(); } finally { this.force = true; }
  },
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
    this.at = Date.now() + delay;
    this.timer = setTimeout(() => { this.timer = 0; this.play(); }, delay);
  },
  // What is due for a card, as a key: the show the calendar (or the weather,
  // for a weather moment) resolves, its part and day, whether its phase gate
  // lets it play, and the phase of the day (a show plays each phase its own
  // way: Christmas Eve's Santa from dusk). "" when nothing is due. The raw
  // weather is not in it: a change of weather that leaves the same show due
  // changes nothing.
  due(o, b = seasonFor(o)) {
    if (!b) return "";
    const ctx = seasonCtx(o);
    return [b.id, b.part, b.dayIndex, phaseOk(b, ctx) ? "on" : "off", ctx.phase].join("|");
  },
  playable: (key) => !!key && key.split("|")[3] === "on",
  // The fresh-look delay: soon, but not within COOL of the last window.
  soon() { return Math.max(this.FIRST, this.last + this.COOL - Date.now()); },
  // The card's state was updated (set hass). If, while idle (no window
  // running, a look pending), a show that may play now is due and what is
  // due changed since the last look, the next look comes at the usual start
  // delay, still not within COOL of the last window. Nothing is fetched or
  // stored; a window that is running is left alone (see play()).
  nudge(o) {
    if (o !== this.owner() || this.run || !this.timer || this.seen == null) return;
    const now = this.due(o);
    if (now === this.seen || !this.playable(now)) return;
    this.seen = now;
    const delay = this.soon();
    if (Date.now() + delay < this.at) this.arm(delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  // The show's file is loaded first (core/85-loader.js). A newer play() or
  // stop() while it loads wins (ticket); after a load everything is looked
  // at again (the card, its config, the date, the weather may have changed).
  // A show whose file is not here is skipped like a date without a show.
  async play(id, given) {
    const ticket = ++this.ticket, fresh = () => ticket === this.ticket;
    let owner = given || this.owner();
    if (!owner || !owner._config) return false;
    // Not started: an automatic look comes back after a pause (the date, the
    // weather or the time of day may change); after a playSeasonal(id) the
    // schedule goes on (arm() keeps a look that is already pending).
    const later = () => { if (fresh()) this.arm(id ? undefined : this.pauseMs(owner._config)); return false; };
    if (!id) LOADER.everyday(owner); // preloaded, not waited for
    // (no await when the show is here: then a window starts at once)
    // Shows that take turns: all their files are loaded, the pick's waited
    // for (the others too when it fails); the turn passes over one whose
    // file is not here (it is tried again at later looks).
    let pick = seasonFor(owner, id);
    for (let i = 0; i < 3 && pick && !LOADER.ready(pick.season) && LOADER.wanted(owner); i++) {
      const others = (pick.turns || []).filter((x) => x !== pick.id).map((x) => LOADER.load(x));
      if (!(await LOADER.load(pick.id))) await Promise.all(others);
      if (!fresh()) return false; // stopped, or a newer play() (which arms if it does not start)
      owner = given || this.owner();
      if (!owner || !owner._config || (given && !SkyfolkCard._live.has(given))) return false;
      pick = seasonFor(owner, id, (s) => LOADER.ready(s));
    }
    const cfg = owner._config;
    this.seen = this.due(owner);
    if (pick && !LOADER.ready(pick.season)) pick = null;
    if (!pick || !phaseOk(pick, seasonCtx(owner)) || this.reduced() || document.hidden) return later();
    this.stop();
    const run = (this.run = new ShowRun(owner, pick)), end = Date.now() + this.runMs(cfg);
    const forced = !!(id || (URLP && URLP.season) || cfg.seasonal_preview);
    run.endsAt = end;
    run.forced = forced;
    run.watch();
    try {
      do await pick.season.play(run, run.ctx());
      while (!run.dead && Date.now() < end && (await run.sleep(2000 + Math.random() * 1000)) && Date.now() < end && (forced || this.still(run)));
    } catch (e) {
      // a show must never break the dashboard
    }
    if (!run.dead) await run.finish();
    run.kill();
    // Shows that take turns: the next window is the next one's (also after
    // a window cut short), whatever the lengths of their main days.
    const turn = !forced && run.pick.turns ? nextTurn(run.pick.turns, run.pick.id) : null;
    if (this.run !== run) { // stopped, or replaced by another window
      if (turn) TURN.at = turn;
      return true;
    }
    this.run = null;
    this.last = Date.now();
    // Something else due now than what the window played (the date rolled
    // into a holiday, a phase began): a fresh look after the cool-down, not
    // after the whole pause. The turn passing on is not such a change: the
    // next show of a shared day comes after the pause, like any next window.
    const now = this.due(owner), changed = now !== this.seen && this.playable(now);
    if (turn) {
      TURN.at = turn;
      if (!changed) this.seen = this.due(owner);
    }
    this.arm(changed ? this.soon() : this.pauseMs(cfg));
    LOADER.ahead(owner); // preload the next shows, release the others' art
    return true;
  },
  // Between sequences of a window that was not forced: is the same season
  // still due and may it play now (a weather moment whose weather went,
  // solar midnight, a phase gate)? Among shows taking turns it is enough to
  // be one of them, whoever's turn it is (one whose file is missing, a turn
  // left from another day). Keeps the beat up to date (a new day of the
  // story), and what the window plays (seen).
  still(run) {
    const b = dueOwn(run.owner, run.pick.id);
    if (!b || !phaseOk(b, seasonCtx(run.owner))) return false;
    run.pick = b;
    run.day = DAY.of(run.owner._date());
    this.seen = this.due(run.owner, b);
    return true;
  },
  stop() {
    this.ticket++; // a play() waiting for a show file gives up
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
