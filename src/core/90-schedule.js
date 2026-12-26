// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances
// (docs/DECISIONS.md, "Schedule"). Without breaks (`breaks`, the default
// false) the shows play continuously: a window of one minute, and the next
// window about 1.8 s after it ends. With breaks, sequences loop for
// play_minutes (the one in progress finishes), then a rest of
// break_minutes, and again. When nothing is due the scheduler looks again
// after the rest, or after 3 minutes without breaks. When the card appears
// or the tab comes back, a fresh window starts ~1.8 s later; with breaks at
// most once a minute after the last window ended (quick tab flicks do not
// replay it). While idle (no window, a look pending), a change of what is
// due (another show, another part or day of its story, its phase gate
// opening, a new phase of the day for the show due), seen on the card's
// state updates, brings the next look forward the same way (nudge), so a
// newly due show starts within seconds, not after the rest; a weather
// change that leaves the same show due keeps the rhythm. A window that ends
// with something else due than what it played is followed by a fresh look
// the same way.
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // with breaks: no fresh window within a minute of the last one ending
  FACTS_WAIT: 8000, // ms a look waits at most for the card's calendar files (play)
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
  // One minute of play_minutes and break_minutes, in ms (the browser tests
  // shorten it through the test hook; nothing else changes it).
  MINUTE: 60000,
  // With breaks: whole minutes from 1 to 99 (wholeIn), whatever was stored.
  breaks: (cfg) => !!cfg && cfg.breaks === true,
  // How long one window lasts: play_minutes with breaks, else one minute.
  runMs(cfg) { return this.breaks(cfg) ? wholeIn(cfg.play_minutes, CONFIG_DEFAULTS.play_minutes) * this.MINUTE : this.MINUTE; },
  // The rest after a window: break_minutes with breaks, else none (the
  // next window comes at the usual start delay).
  pauseMs(cfg) { return this.breaks(cfg) ? wholeIn(cfg.break_minutes, CONFIG_DEFAULTS.break_minutes) * this.MINUTE : this.FIRST; },
  // When nothing could start: the next look after the rest, or after three
  // minutes without breaks (a change of what is due still nudges it).
  idleMs(cfg) { return this.breaks(cfg) ? this.pauseMs(cfg) : 3 * this.MINUTE; },
  // The cool-down after a window: COOL with breaks, none without.
  coolMs(cfg) { return this.breaks(cfg) ? this.COOL : 0; },
  // Schedule the next window (default: a fresh one soon, see COOL). No-op
  // while one is pending or playing, unless a delay is given.
  arm(delay) {
    const o = this.owner();
    if (this.run || document.hidden || !o || framedPage()) return; // the preview frame: only what the editor hands it
    if (delay == null) {
      if (this.timer) return;
      delay = this.soon(o._config);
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
  // changes nothing. Among shows that take turns, one that is off for the
  // page's life (it crashed, its file is broken) is passed over.
  due(o, b = seasonFor(o, undefined, (s) => !LOADER.st(s.show || s.id).off)) {
    if (!b) return "";
    const ctx = seasonCtx(o);
    return [b.id, b.part, b.dayIndex, phaseOk(b, ctx) ? "on" : "off", ctx.phase].join("|");
  },
  playable: (key) => !!key && key.split("|")[3] === "on",
  // The fresh-look delay: soon, but with breaks not within COOL of the last window.
  soon(cfg) { return Math.max(this.FIRST, this.last + this.coolMs(cfg) - Date.now()); },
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
    const delay = this.soon(o._config);
    if (Date.now() + delay < this.at) this.arm(delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  // The card's calendar files and the show's file are loaded first (core/85-loader.js). A newer play() or
  // stop() while it loads wins (ticket); after a load everything is looked
  // at again (the card, its config, the date, the weather may have changed).
  // A show whose file is not here is skipped like a date without a show.
  async play(id, given) {
    const ticket = ++this.ticket, fresh = () => ticket === this.ticket;
    let owner = given || this.owner();
    if (!owner || !owner._config) return false;
    // Not started: an automatic look comes back later (idleMs: the date, the
    // weather or the time of day may change); after a playSeasonal(id) the
    // schedule goes on (arm() keeps a look that is already pending).
    const later = () => { if (fresh()) this.arm(id ? undefined : this.idleMs(owner._config)); return false; };
    // The calendar files the card needs, before anything is decided
    // (CALENDARS, core/85-loader.js): waited for while one is loading, also
    // one asked for meanwhile (a config change, the page address), looked
    // at again after each wait. One that failed leaves its holidays out; one
    // still loading after FACTS_WAIT is not waited for any longer: the sky
    // and the everyday shows go on, and its holidays join when it comes in
    // (calendarsArrived nudges the schedule).
    const until = Date.now() + this.FACTS_WAIT;
    for (let facts; (facts = CALENDARS.card(owner, [id, URLP && URLP.season])); ) {
      const left = until - Date.now();
      if (left <= 0) break;
      let t = 0;
      const late = await Promise.race([facts.then(() => false, () => false), new Promise((res) => { t = setTimeout(() => res(true), left); })]);
      clearTimeout(t);
      if (!fresh()) return false;
      owner = given || this.owner();
      if (!owner || !owner._config || (given && !SkyfolkCard._live.has(given))) return false;
      if (late) break;
    }
    if (!id && !framedPage()) LOADER.everyday(owner); // preloaded, not waited for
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
      // A show must never break the dashboard, nor be started again and
      // again: off until a reload. Not an error once the window was stopped or
      // its card left the page (there is nothing left to measure), nor a
      // scene's own stop.
      if (!run.dead && SkyfolkCard._live.has(owner) && e !== STOP) LOADER.crashed(pick.season, e);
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
    // after the whole rest. The turn passing on is not such a change: the
    // next show of a shared day comes after the rest, like any next window.
    const now = this.due(owner), changed = now !== this.seen && this.playable(now);
    if (turn) {
      TURN.at = turn;
      if (!changed) this.seen = this.due(owner);
    }
    this.arm(changed ? Math.min(this.soon(cfg), this.pauseMs(cfg)) : this.pauseMs(cfg));
    if (!framedPage()) LOADER.ahead(owner); // preload the next shows, release the others' art (never in the preview frame)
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
