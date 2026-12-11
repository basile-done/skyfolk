/*
 * Skyfolk live self-test. Loaded on demand by
 * skyfolk.js (never by Home Assistant itself):
 *   - open the dashboard with ?sf_selftest=1 in the URL (or =force to also
 *     play the show when the device asks for reduced motion), plus
 *     &sf_season=<id> to test one season (default: the season active now,
 *     else Crăciun, craciun-ro), or
 *   - call card.runSelfTest({ season: "snowman" }) in the browser console.
 * It checks the deployed card on the real page, shows a results panel
 * (PASS / FAIL / SKIP per check, "Copy report" for the JSON) and resolves
 * the Promise (also window.skyfolkSelfTest) with the same JSON.
 *
 * One file serves both builds of the card: every page name it looks for
 * (element ids, its panel's ids, the title) comes from the card under test
 * (__test.names and __test.ids), so the dev build's copy
 * (skyfolk-dev-selftest.js, window.skyfolkDevSelfTest) tests only the dev
 * card.
 *
 * The basics (versions, configuration, sky layer and its visibility, the
 * view variables, reduced motion) are the same for every season; on a card
 * with the sky off (sky: false, or a preview's sky:0) the layer, sky and
 * variable checks turn round: no layer and none of the view variables the
 * sky sets, and the "covers the sky" check is skipped. With the sky on, a
 * view with its own background (hui-view-background with an inline
 * --view-background) covering it skips that check too: it wins over the
 * sky by decision (docs/DECISIONS.md, "The sky"). The season
 * checks come from the season's own `selftest` descriptor (in its file under
 * src/seasons/), so a new holiday brings its live checks
 * without an edit here (from API 5 a show may be listed but not loaded yet:
 * the season under test is loaded from its show file first, api.loadShow):
 *   selftest: {
 *     weather: { condition: "snowy" },   // forced into the preview for the run
 *     part: "day",                       // the beat to play (lead | day | after)
 *     caps: true,                        // snow caps on every card top
 *     actor: { name, select },           // a character on a card top: on it, hops off on scroll, returns
 *     flyby: { name, select },           // something fixed to the screen that must be seen
 *     decor: { name, id, min },          // a decoration (data-sf-decor=id) with at least min boxes
 *   }
 * and, for every season, that nothing of the show covers the weather strip
 * (the keep-clear zone: the strip and everything above it, sampled while
 * the show plays).
 *
 * Read-only with respect to the home: it never clicks anything and calls no
 * Home Assistant API; it only reads hass.states already in the page. The one
 * dialog it opens is the more-info of the card's own weather entity, through
 * the same event the card uses, and it closes it again (history.back() while
 * the URL carries HA's more-info-entity-id, as HA 2026.11 does). Afterwards
 * the page is as it was: preview override, show, scroll position and dialog
 * restored, also when a check failed.
 * It ships next to skyfolk.js; the card loads it from its own folder with
 * the same query string (cache tag).
 */

export const API = 6; // must equal SELFTEST_API in skyfolk.js
export const VERSION = "6.1.0";

// The page names of the card under test, set by run() from __test (the
// release names when a card passes none).
const RELEASE = { title: "Skyfolk", log: "skyfolk", selfTestPanel: "sf-selftest-panel", selfTestPill: "sf-selftest-pill", ids: { LAYER_ID: "skyfolk-layer", SHOW_ID: "skyfolk-show", DECOR_ID: "skyfolk-decor" } };
let PAGE = RELEASE;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const MORE_INFO = /[?&]more-info-entity-id=/;

// Which season to test: the requested id (an old id from before 0.3.0,
// such as christmas, names its new show through the card's own lookup,
// api.season), else the one active for the card now, else Crăciun
// (craciun-ro), else the first one. → { season, how } or { error }.
export function chooseSeason(api, card, requested) {
  const all = api.SEASONS;
  if (requested) {
    const id = String(requested).split(":")[0], s = api.season(id);
    return s ? { season: s, how: "requested" } : { error: `no season "${id}" in this file (${all.map((x) => x.id).join(", ")})` };
  }
  let now = null;
  try { now = card._config ? api.seasonFor(card) : null; } catch (e) { now = null; }
  if (now) return { season: now.season, how: "active now" };
  const x = all.find((s) => s.id === "craciun-ro") || all[0];
  return x ? { season: x, how: "default" } : { error: "no seasons in this file" };
}
// The season asked for: run()'s { season }, else &sf_season=<id>[:<part>]
// in the page address (where: its search and hash; the colon may come
// encoded, %3A), else "".
export function requestedSeason(options, where) {
  if (options && options.season) return options.season;
  const raw = (/[?&#]sf_season=([\w:%-]+)/.exec(where || "") || [])[1] || "";
  try { return decodeURIComponent(raw); } catch (e) { return raw; }
}
// What the run plays: the season under test (by its own id, also when an old
// id was asked for) with the part asked for, else its descriptor's, else day
// (a weather moment always plays its day).
export function playIdOf(season, requested) {
  const part = String(requested || "").split(":")[1] || (season.selftest && season.selftest.part) || "day";
  return `${season.id}:${season.kind === "weather" ? "day" : part}`;
}
// A local date (YYYY-MM-DD) on which the season resolves by itself: for a
// dated season the first of its main days this year that it has to itself
// under the overlap rule (among the seasons on for cfg, and itself), else
// the first it shares (shows that share a main day take turns), else its
// first main day; for a weather moment a date without any dated season
// (from today on).
export function seasonDate(api, season, cfg, today = new Date()) {
  const { DAY, resolveAll } = api.CALENDAR;
  const n0 = DAY.of(today);
  const on = api.SEASONS.filter((s) => s === season || api.seasonOn(s, cfg));
  if (season.kind === "date") {
    const y = DAY.ymd(n0)[0], occ = season.date.occ(y)[0];
    let shared = null;
    for (let n = occ.start; n <= occ.end; n++) {
      const due = resolveAll(n, on);
      if (due.length === 1 && due[0].id === season.id) return DAY.iso(n);
      if (shared == null && due.some((b) => b.id === season.id)) shared = n;
    }
    return DAY.iso(shared != null ? shared : occ.start);
  }
  for (let n = n0; n < n0 + 400; n++) if (!resolveAll(n, on).length) return DAY.iso(n);
  return DAY.iso(n0);
}

export async function run(card, api, options = {}) {
  const where = location.search + location.hash;
  const flag = (/[?&#]sf_selftest=([\w-]*)/.exec(where) || [])[1];
  const force = options.force != null ? !!options.force : flag === "force";
  const showPanel = options.panel !== false;
  const { SHOW, DECOR, DIALOG, ids } = api;
  PAGE = { ...RELEASE, ...(api.names || {}), ids: { ...RELEASE.ids, ...(ids || {}) } };
  const t0 = Date.now(), results = [], ctx = { started: false };
  const errors = [];
  const onErr = (e) => errors.push({ msg: String((e.error && e.error.message) || e.message || e.reason || e), src: String(e.filename || (e.error && e.error.stack) || (e.reason && e.reason.stack) || "") });
  window.addEventListener("error", onErr);
  window.addEventListener("unhandledrejection", onErr);
  document.getElementById(PAGE.selfTestPanel)?.remove();
  const pill = progress();

  // ---- the season under test and what it says to look for
  const requested = requestedSeason(options, where);
  const pick = chooseSeason(api, card, requested);
  // The card loads a show's file only when the show is due: load the one under
  // test, unless shows may not play here (reduced motion without force).
  const shown = pick.season && !pick.season.loaded && api.loadShow && (force || !SHOW.reduced()) ? await api.loadShow(pick.season.id) : null;
  const season = pick.season || null, desc = (season && season.selftest) || {};
  const playId = season ? playIdOf(season, requested) : null;

  // ---- saved state, restored in finally
  const saved = { preview: card._preview ? { ...card._preview } : null, reduced: SHOW.reduced, scroll: null, moreInfo: MORE_INFO.test(location.search) };
  const sc = scroller(card, api);
  if (sc) saved.scroll = { el: sc.el, top: sc.el.scrollTop };
  let dialogOpen = false, tracker = null;

  // ---- helpers
  const stage = () => document.getElementById(ids.SHOW_ID);
  const decorEl = () => document.getElementById(ids.DECOR_ID);
  const inStage = (sel) => { const s = stage(); return sel && s ? [...s.querySelectorAll(sel)] : []; };
  const actor = () => inStage(desc.actor && desc.actor.select)[0] || null;
  const flyer = () => inStage(desc.flyby && desc.flyby.select)[0] || null;
  const decorBoxes = () => { const d = decorEl(); return d && desc.decor ? d.querySelectorAll(`[data-sf-decor="${desc.decor.id}"] .db`).length : 0; };
  const decorOpacity = () => { const c = decorEl(); return c ? +getComputedStyle(c).opacity : null; };
  const tied = () => inStage("[data-sf-tied]").filter((e) => +getComputedStyle(e).opacity > 0.05);
  const cards = () => api.perches(card);
  const onCard = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2;
    return cards().find((c) => r.bottom >= c.top - 1 && r.bottom <= c.top + 3 && x >= c.l - 1 && x <= c.r + 1) || null;
  };
  // Every cap sits on its card's current top edge (left + 3, bottom = top + 3).
  const capsAligned = () => {
    const list = (DECOR.all || DECOR.cards).filter((c) => c.cap && c.cap.svg.isConnected);
    const bad = list.filter((c) => { const a = c.el.getBoundingClientRect(), b = c.cap.svg.getBoundingClientRect(); return Math.abs(b.left - (a.left + 3)) > 1.5 || Math.abs(b.bottom - (a.top + 3)) > 1.5; });
    const d = decorEl();
    return { n: list.length, svgs: d ? d.querySelectorAll('[data-sf-decor="snow-caps"] svg').length : 0, bad: bad.length };
  };
  const capsOk = () => { const a = capsAligned(); return DECOR.on && DECOR.state === "shown" && decorOpacity() > 0.99 && a.n > 0 && a.bad === 0 && a.svgs === a.n ? a : null; };
  const decorShown = () => DECOR.on && DECOR.state === "shown" && decorOpacity() > 0.99;
  // Hiding after a scroll: faded out (opacity < 0.1), or fading out right now.
  // (Polled every 10 ms: the overlay stays hidden only ~130 ms before the
  // 280 ms quiet re-measure brings it back, and a busy page delays timers.)
  const decorHiding = () => decorOpacity() < 0.1 || (DECOR.state === "faded" && !!decorEl() && decorEl().getAnimations().some((a) => a.playState === "running" && a.effect.getKeyframes().some((k) => +k.opacity === 0)));
  // Scroll the view by dy and wait for the scroll event to be DELIVERED (the
  // browser sends it with the next rendered frame, which can be late in a
  // background window). → true once seen; false: no event within 3 s.
  const scrollTarget = () => (!sc || sc.el === document.scrollingElement || sc.el === document.documentElement || sc.el === document.body ? window : sc.el);
  const scrollBy = async (w, dy) => {
    if (!sc) { window.dispatchEvent(new Event("scroll")); return true; }
    const tg = scrollTarget();
    let seen = false;
    const on = () => { seen = true; };
    tg.addEventListener("scroll", on, { passive: true });
    try {
      sc.el.scrollTop += dy;
      return !!(await w(() => seen, 3000, 20));
    } finally {
      tg.removeEventListener("scroll", on, { passive: true });
    }
  };
  // No scroll event came: the card never learnt of the scroll and still
  // holds the positions measured before it, so the view goes back to where
  // it was at once (no event to wait for); left scrolled, the later checks
  // would compare the cards where they are now with a show walking where
  // they were (an actor that "never stood on a card top").
  const noEvents = () => {
    if (saved.scroll) saved.scroll.el.scrollTop = saved.scroll.top;
    return skip("page did not deliver scroll events (background tab?)");
  };
  const restoreScroll = async (w) => {
    if (!saved.scroll || saved.scroll.el.scrollTop === saved.scroll.top) return true;
    return scrollBy(w, saved.scroll.top - saved.scroll.el.scrollTop);
  };
  const ensureShow = () => { if (!SHOW.run) { ctx.play = card.playSeasonal(playId); ctx.started = true; } };
  const startShow = (w) => {
    if (ctx.play) return ensureShow();
    SHOW.stop(); // a window already playing (e.g. the snowman) is not ours to count
    tracker = track(card, api);
    ctx.before = sfEls();
    ensureShow();
  };

  // The show file a season is played from: its own, or an entry's show's
  // ("sanziene-ro, for ivanjdan-rs").
  const showOf = (s) => (s.show ? `${s.show}, for ${s.id}` : s.id);

  // ---- the sky off (sky: false, or a preview's sky:0): no layer, and none of
  // the view variables the sky sets, unless another card on the page has
  // the sky on (the layer is that card's). The checks' names are worked out
  // once, when the list below is made; their functions ask again when they run.
  const skyOff = () => typeof api.skyOn === "function" && !api.skyOn(card);
  const otherSky = () => !!(api.SkyfolkCard && [...api.SkyfolkCard._live].some((c) => c !== card && !c._off && api.skyOn(c)));
  // The values the sky sets on <html>: "only" those no theme is likely to
  // use (a FAIL with the sky off), "shared" those a theme may set itself
  // (a note in the detail, never a FAIL: the self-test cannot tell whose).
  const SKY_VALUES = {
    "--lovelace-background": { shared: ["transparent"] },
    "--ha-panel-background": { shared: ["transparent"] },
    "--app-header-text-color": { only: ["#f2f5f8"] },
    "--app-header-background-color": { only: ["rgba(10,16,26,.35)"] },
    "--ha-heading-card-title-color": { only: ["#f2f5f8"], shared: ["#ffffff", "#000000"] },
    "--ha-heading-card-subtitle-color": { only: ["#e3e8ee"], shared: ["#ffffff", "#000000"] },
  };

  // ---- the checks: [id, name, timeout ms, needs, fn(w)]; fn returns a detail
  // string (PASS), or throws fail(...) / skip(...). w(fn, ms) waits for fn().
  const checks = [
    ["module", "Module, self-test and show file versions match", 3000, [], async () => {
      const main = new URL(api.url), self = new URL(import.meta.url);
      if (api.SELFTEST_API !== API) throw fail(`API ${api.SELFTEST_API} in skyfolk.js, ${API} here: install both files of the same release (manual install: bump ?v=)`);
      if (main.search !== self.search) throw fail(`cache tags differ: card "${main.search}", self-test "${self.search}"`);
      if (shown === false) throw fail(`the show file of ${showOf(season)} or a helper file it needs did not load (missing next to the card, or of another version: install every file of the release; manual install: bump ?v=)`);
      return `${main.pathname}${main.search || " (no cache tag)"}; ${PAGE.title} ${api.VERSION || "?"}${(api.names && api.names.stamp) || ""}; self-test ${VERSION}${season ? `; show file of ${showOf(season)} ${shown ? "loaded now" : "already loaded"}` : ""}`;
    }],
    ["card", "Card configured, entities exist", 12000, [], async (w) => {
      if (!card._config) throw fail("card has no config");
      if (!(await w(() => card._hass && card._hass.states, 10000))) throw fail("no hass object reached the card");
      const st = card._hass.states, cfg = card._config, entity = card._entity;
      if (!entity) throw fail("no weather entity: set entity: weather.<name> in the card, or add a weather integration");
      const miss = [entity, cfg.sun].filter((e) => !st[e]);
      if (miss.length) throw fail(`missing entities: ${miss.join(", ")}`);
      const wx = st[entity];
      return `${entity}${cfg.entity ? "" : " (first weather entity)"} = ${wx.state} ${wx.attributes.temperature ?? "?"}${wx.attributes.temperature_unit || ""}; ${cfg.sun} elevation ${st[cfg.sun].attributes.elevation}; seasonal ${cfg.seasonal !== false}`;
    }],
    ["layer", skyOff() ? "No sky layer (the sky is off)" : "Sky layer present", 6000, ["card"], async (w) => {
      if (skyOff()) {
        if (otherSky()) throw skip("the sky is off on this card; another Skyfolk card on the page draws it");
        const gone = await w(() => !document.getElementById(ids.LAYER_ID) && !document.getElementById(`${ids.LAYER_ID}-style`), 3000);
        if (!gone) throw fail(`#${ids.LAYER_ID} is on the page with the sky off`);
        return "the sky is off: no layer, the dashboard keeps its own background";
      }
      const L = await w(() => { const l = document.getElementById(ids.LAYER_ID); return l && l.isConnected && l.dataset.key ? l : null; }, 5000);
      if (!L) throw fail(`#${ids.LAYER_ID} missing`);
      // Paused while the view's own background covers it (docs/DECISIONS.md, "The sky"): not drawn.
      if (L.hidden) {
        if (L.dataset.key !== card._key) throw fail(`layer painted for ${L.dataset.key}, card is ${card._key}`);
        return `${L.dataset.key}, paused: the view's own background image covers the sky`;
      }
      const cs = getComputedStyle(L), r = L.getBoundingClientRect();
      if (cs.position !== "fixed" || cs.zIndex !== "-1" || cs.display === "none" || +cs.opacity < 0.99) throw fail(`layer style position ${cs.position} z ${cs.zIndex} display ${cs.display} opacity ${cs.opacity}`);
      // A fixed inset:0 layer covers the layout viewport: without a classic
      // scrollbar's width, so compare with clientWidth/clientHeight, not innerWidth.
      const de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight;
      if (r.width < vw - 2 || r.height < vh - 2) throw fail(`layer ${Math.round(r.width)}×${Math.round(r.height)} does not cover the viewport ${vw}×${vh}`);
      if (!L.style.background) throw fail("layer has no background");
      if (L.dataset.key !== card._key) throw fail(`layer painted for ${L.dataset.key}, card is ${card._key}`);
      return `${L.dataset.key} (${L.querySelectorAll(".l").length} layers, ${Math.round(r.width)}×${Math.round(r.height)})`;
    }],
    ["sky", "Sky actually visible (nothing opaque covers it)", 8000, ["layer"], async () => {
      if (skyOff()) throw skip("the sky is off: nothing to see");
      const L = document.getElementById(ids.LAYER_ID);
      if (L && L.hidden) throw skip(COVERED);
      return skyVisible(card, api);
    }],
    ["vars", skyOff() ? "View variables untouched (the sky is off)" : "View background variables applied", 2000, ["layer"], async () => {
      const s = document.documentElement.style;
      if (skyOff()) {
        const val = (k) => s.getPropertyValue(k).trim().toLowerCase(), of = (kind) => Object.keys(SKY_VALUES).filter((k) => (SKY_VALUES[k][kind] || []).includes(val(k)));
        const set = of("only"), same = of("shared");
        if (set.length) throw fail(`equals the sky's value with the sky off: ${set.map((k) => `${k} ${val(k)}`).join(", ")}`);
        const note = same.length ? `; note: ${same.map((k) => `${k} ${val(k)}`).join(", ")} equals the sky's value (the theme's own, or a sky that was not taken away)` : "";
        return `the view background, the top bar's and the headings' colours left to the theme${note}`;
      }
      const bad = ["--lovelace-background", "--ha-panel-background"].filter((k) => s.getPropertyValue(k).trim() !== "transparent");
      if (bad.length) throw fail(`not transparent: ${bad.join(", ")}`);
      return "--lovelace-background and --ha-panel-background are transparent";
    }],
    ["motion", "Reduced-motion setting", 1000, [], async () => {
      ctx.reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
      ctx.motionOk = !ctx.reduced || force;
      ctx.seasonalOn = card._config && card._config.seasonal !== false;
      if (ctx.reduced && force) SHOW.reduced = () => false; // for this run only; restored at the end
      return ctx.reduced ? (force ? "reduce: overridden for this run (sf_selftest=force)" : "reduce: the show checks are skipped (use ?sf_selftest=force to run them)") : "no preference: shows may play";
    }],
    ["season", "Season under test", 1000, ["card"], async () => {
      if (pick.error) throw fail(pick.error);
      const on = api.seasonOn(season, card._config);
      ctx.seasonOnHere = on;
      return `${season.id} (${pick.how}), playing ${playId}${on ? "" : "; switched off on this card (seasons:), so only the forced checks run"}`;
    }],
    ["preview", "Forced preview shows the PREVIEW tag", 4000, ["season"], async (w) => {
      if (!ctx.seasonalOn) throw skip("seasonal: false on this card");
      const date = seasonDate(api, season, card._config);
      card.setPreview({ ...(card._overrides() || {}), ...(desc.weather || {}), date });
      const tag = card.shadowRoot.querySelector(".p");
      if (!(await w(() => tag && !tag.hidden && getComputedStyle(tag).display !== "none", 2000))) throw fail("PREVIEW tag not shown");
      return `${JSON.stringify({ ...(desc.weather || {}), date })}: tag shown`;
    }],
  ];
  if (desc.caps) checks.push(
    ["caps", "Snow caps on every card top", 12000, ["preview", "motion"], async (w) => {
      if (!ctx.motionOk) throw skip("reduced motion: no caps");
      if (!ctx.seasonOnHere) throw skip(`${season.id} is switched off on this card: no caps`);
      if (cards().length < 2) throw skip(`only ${cards().length} card(s) in view: no caps by design`);
      const a = await w(capsOk, 10000);
      if (!a) { const x = capsAligned(); throw fail(`decorations on ${DECOR.on}, state ${DECOR.state}, opacity ${decorOpacity()}, ${x.n} caps, ${x.bad} misaligned`); }
      return `${a.n} caps, all aligned`;
    }],
    ["scroll", "Caps hide while scrolling and come back aligned", 15000, ["caps"], async (w) => {
      if (!sc) throw skip("the page does not scroll here");
      const dy = sc.el.scrollTop + 120 <= sc.max ? 120 : -Math.min(120, sc.el.scrollTop);
      if (!dy) throw skip("no room to scroll");
      if (!(await scrollBy(w, dy))) throw noEvents();
      if (!(await w(decorHiding, 1000, 10))) throw fail(`caps still visible (opacity ${decorOpacity()}, ${DECOR.state}) 1 s after the scroll event`);
      const back = await w(capsOk, 4000);
      if (!back) throw fail(`caps not back aligned after the scroll (${JSON.stringify(capsAligned())})`);
      if (!(await restoreScroll(w))) throw noEvents();
      await w(decorHiding, 1000, 10);
      if (!(await w(capsOk, 4000))) throw fail("caps not back aligned after restoring the scroll position");
      return `scrolled ${dy} px: hidden, back with ${back.n} caps aligned; position restored`;
    }]);
  const showNeeds = ["preview", "motion"];
  if (desc.actor) checks.push(
    ["actor", `${desc.actor.name} walks on a card top`, 25000, showNeeds, async (w) => {
      if (!ctx.motionOk) throw skip("reduced motion: no show");
      startShow(w);
      if (!(await w(() => stage(), 3000))) throw fail("no show started");
      if (cards().length < 2) throw skip(`fewer than two cards in view: ${desc.actor.name} walks along the bottom edge (by design)`);
      const c = await w(() => onCard(actor()), 20000);
      if (!c) throw fail(`${desc.actor.name} never stood on a card top`);
      return `on a card at top ${Math.round(c.top)} px`;
    }],
    ["hop", `${desc.actor.name} hops off on scroll`, 25000, ["actor"], async (w) => {
      ensureShow();
      if (!(await w(() => onCard(actor()), 20000))) throw fail(`${desc.actor.name} not on a card to start with`);
      const delivered = await scrollBy(w, 40);
      if (!delivered) throw noEvents();
      const gone = await w(() => !actor(), 1500);
      await restoreScroll(w);
      if (!gone) throw fail(`${desc.actor.name} still there 1.5 s after the scroll event`);
      return sc ? "gone after a 40 px scroll (position restored)" : "gone after a scroll event (the page does not scroll)";
    }]);
  if (desc.flyby) checks.push(
    ["flyby", `${desc.flyby.name[0].toUpperCase() + desc.flyby.name.slice(1)} passes`, 25000, showNeeds, async (w) => {
      if (!ctx.motionOk) throw skip("reduced motion: no show");
      startShow(w);
      if (!(await w(() => { ensureShow(); return flyer(); }, 22000))) throw fail(`no ${desc.flyby.name} within 22 s`);
      return "seen";
    }]);
  if (desc.actor) checks.push(
    ["return", `${desc.actor.name} returns after the scroll`, 50000, ["hop"], async (w) => {
      const c = await w(() => { ensureShow(); return onCard(actor()); }, 45000);
      if (!c) throw fail(`${desc.actor.name} did not come back within 45 s`);
      return "back on a card top";
    }]);
  if (desc.decor) checks.push(
    ["decor", `Decoration "${desc.decor.name}" on the cards, hidden while scrolling`, 35000, showNeeds, async (w) => {
      if (!ctx.motionOk) throw skip("reduced motion: no show");
      startShow(w);
      if (cards().length < 2) throw skip("fewer than two cards in view: no decorations by design");
      const min = desc.decor.min || 1;
      if (!(await w(() => { ensureShow(); return decorBoxes() >= min && decorShown(); }, 25000))) throw fail(`${decorBoxes()} "${desc.decor.id}" boxes (want ${min}) after 25 s`);
      const n = decorBoxes();
      if (!sc) return `${n} on the cards (the page does not scroll here)`;
      const dy = sc.el.scrollTop + 60 <= sc.max ? 60 : -Math.min(60, sc.el.scrollTop);
      if (!dy) return `${n} on the cards (no room to scroll)`;
      if (!(await scrollBy(w, dy))) throw noEvents();
      if (!(await w(decorHiding, 1000, 10))) throw fail(`still visible (opacity ${decorOpacity()}, ${DECOR.state}) 1 s after the scroll event`);
      if (!(await restoreScroll(w))) throw noEvents();
      if (!(await w(() => decorShown() && decorBoxes() >= min, 4000))) throw fail(`not back after the scroll (${decorBoxes()} boxes, opacity ${decorOpacity()})`);
      return `${n} on the cards; hidden on scroll and back`;
    }]);
  checks.push(
    ["clear", "Nothing of the show covers the weather strip", 16000, showNeeds, async (w) => {
      if (!ctx.motionOk) throw skip("reduced motion: no show");
      startShow(w);
      if (!(await w(() => { ensureShow(); return stage(); }, 3000))) throw fail("no show started");
      // sample 12 s of the show: actors with their glows, flybys, particles,
      // decorations with their glows and particles against the strip
      // measured now (tolerance KEEP_TOL px); and no turning rig without a
      // declared reach
      const end = Date.now() + 12000, bad = new Map();
      let samples = 0, seen = 0, zone = null;
      while (Date.now() < end) {
        ensureShow();
        zone = api.keepClear(card);
        const items = api.showRects();
        samples++;
        seen = Math.max(seen, items.length);
        for (const h of api.zoneHits(items, zone, innerWidth)) {
          const k = `${h.name || h.kind} (${h.kind}, ${h.why})`;
          if (!bad.has(k)) bad.set(k, h.why === "reach" ? `${k}: a turning rig without data-sf-reach` : `${k} at ${Math.round(h.l)},${Math.round(h.t)}–${Math.round(h.r)},${Math.round(h.b)}`);
        }
        await sleep(100);
      }
      const s = zone && zone.strip;
      if (bad.size) throw fail(`${[...bad.values()].slice(0, 4).join("; ")}; strip ${s ? `${Math.round(s.top)}–${Math.round(s.bottom)}` : "not measured"}`);
      return `${samples} samples, up to ${seen} things on screen, none in the strip ${s ? `(${Math.round(s.top)}–${Math.round(s.bottom)} px)` : ""} or above it`;
    }]);
  const showChecks = checks.filter((c) => ["actor", "flyby", "decor", "clear"].includes(c[0])).map((c) => c[0]);
  checks.push(
    ["dialog", "More-info dialog hides what is on the cards; closing brings it back", 20000, ["card"], async (w) => {
      const deco = DECOR.on, show = !!SHOW.run;
      const r = await openDialog(w);
      if (!r.open) throw fail("the card did not see the dialog open");
      if (deco && !(await w(() => decorOpacity() < 0.05, 1000))) throw fail("decorations still visible with the dialog open");
      if (show && !(await w(() => !tied().length, 1500))) throw fail("something on the cards is still shown with the dialog open");
      if (show) { await sleep(1500); if (tied().length) throw fail("a new card pass started while the dialog was open"); }
      const how = await closeDialog();
      dialogOpen = !how;
      if (!how) throw fail("the more-info dialog did not close: close it by hand");
      if (deco && !(await w(() => (desc.caps && capsAligned().n > 0 ? capsOk() : decorShown()), 4000))) throw fail("decorations not back after closing");
      return `opened ${card._entity}${r.url ? " (URL has more-info-entity-id)" : ""}, closed by ${how}${deco ? "; decorations hidden and back" : ""}${show ? "; card things hidden" : ""}`;
    }]);
  if (showChecks.length) checks.push(
    ["cleanup", "Show cleans up when stopped", 6000, [showChecks[0]], async (w) => {
      SHOW.stop();
      if (!(await w(() => !stage(), 1000))) throw fail("show overlay still in the page");
      const v = await Promise.race([ctx.play, sleep(2000).then(() => "pending")]);
      if (v !== true) throw fail(`playSeasonal() resolved ${v}`);
      await w(() => sfEls() === ctx.before, 1500);
      const left = tracker.net(), added = tracker.added;
      const els = sfEls();
      if (left) throw fail(`${left} of ${added} card listeners still attached (${tracker.left()})`);
      if (els !== ctx.before) throw fail(`${els} Skyfolk elements, ${ctx.before} before the show`);
      return `${added} card listeners added and all removed; elements back to ${els}`;
    }]);
  checks.push(
    ["errors", "No errors thrown", 1000, [], async () => {
      // Only this card's errors: thrown from its module, its show or helper
      // files or this file (their address, not the other build's), or carrying its prefix.
      const files = [api.url, import.meta.url].map((u) => { const x = new URL(u); return x.origin + x.pathname; });
      for (const k of ["showFile", "helperFile"]) if (api.names && api.names[k]) files.push(new URL(api.names[k], api.url).href.replace(/[?#].*$/, ""));
      const mine = errors.filter((e) => files.some((f) => e.src.includes(f)) || e.msg.startsWith(`${PAGE.log}:`));
      if (mine.length) throw fail(mine.map((e) => e.msg).join("; ").slice(0, 300));
      return errors.length ? `none from the card (${errors.length} from the page: ${errors[0].msg.slice(0, 80)})` : "none";
    }]);

  try {
    if (options.auto !== false) await sleep(300);
    for (const [id, name, ms, needs, fn] of checks) {
      pill.textContent = `${PAGE.title} self-test: ${name}…`;
      const t = Date.now(), dep = needs.find((n) => { const r = results.find((x) => x.id === n); return !r || r.status !== "PASS"; });
      let status = "PASS", detail;
      if (dep) { status = "SKIP"; detail = `needs "${dep}"`; }
      else {
        const token = { dead: false };
        const w = async (f, max, step = 50) => { const end = Date.now() + max; for (;;) { if (token.dead) return null; let v; try { v = f(); } catch (e) { v = null; } if (v) return v; if (Date.now() > end) return null; await sleep(step); } };
        try {
          detail = await Promise.race([fn(w), sleep(ms).then(() => { token.dead = true; throw fail(`timed out after ${ms / 1000} s`); })]);
        } catch (e) {
          status = e && e.sfSkip ? "SKIP" : "FAIL";
          detail = e && e.message ? e.message : String(e);
        }
        token.dead = true;
      }
      results.push({ id, name, status, detail: String(detail || ""), ms: Date.now() - t });
    }
  } finally {
    // leave the page as it was, whatever failed
    try { if (dialogOpen || (!saved.moreInfo && MORE_INFO.test(location.search))) await closeDialog(); } catch (e) { /* reported above */ }
    try { saved.preview ? card.setPreview(saved.preview) : card.clearPreview(); } catch (e) { /* ignore */ }
    if (ctx.started) {
      SHOW.stop();
      SHOW.last = Date.now();
      SHOW.arm(SHOW.pauseMs(card._config || {})); // as after a normal window: the usual pause follows
    }
    SHOW.reduced = saved.reduced;
    if (tracker) tracker.stop();
    if (saved.scroll) saved.scroll.el.scrollTop = saved.scroll.top;
    window.removeEventListener("error", onErr);
    window.removeEventListener("unhandledrejection", onErr);
    pill.remove();
  }
  const count = (s) => results.filter((r) => r.status === s).length;
  const report = {
    selftest: VERSION, ok: count("FAIL") === 0, summary: { pass: count("PASS"), fail: count("FAIL"), skip: count("SKIP") },
    season: season ? season.id : null, module: api.url, page: location.pathname, started: new Date(t0).toISOString(), ms: Date.now() - t0,
    viewport: `${innerWidth}x${innerHeight}`, userAgent: navigator.userAgent, reducedMotion: !!ctx.reduced, forced: force, checks: results,
  };
  if (showPanel) panel(report);
  return report;

  // Open the card's own weather more-info, the way the card does. HA 2026.11
  // then adds more-info-entity-id to the URL (a history entry).
  async function openDialog(w) {
    card.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: card._entity } }));
    dialogOpen = true;
    const open = !!(await w(() => DIALOG.open, 1000));
    const url = !!(await w(() => MORE_INFO.test(location.search), 1500));
    return { open, url };
  }
  // Close the more-info dialog we opened. 1. history.back(), only while the
  // URL carries more-info-entity-id (so it never leaves the dashboard): HA
  // 2026.11 closes the dialog on it (popstate, then dialog-closed). 2. The
  // same event without an entity (older HA). 3. HA's own closeDialog().
  // → how it closed, or null.
  async function closeDialog() {
    let seen = false;
    const on = () => { seen = true; };
    window.addEventListener("dialog-closed", on);
    window.addEventListener("popstate", on);
    const wait = async (n) => { for (let i = 0; i < n && !seen; i++) await sleep(100); return seen; };
    try {
      if (MORE_INFO.test(location.search) && !saved.moreInfo) {
        history.back();
        if (await wait(30)) { for (let i = 0; i < 10 && MORE_INFO.test(location.search); i++) await sleep(50); return "history.back()"; }
      }
      card.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: null } }));
      if (await wait(20)) return "hass-more-info without an entity";
      const d = deepFind((n) => n.localName === "ha-more-info-dialog");
      if (d && typeof d.closeDialog === "function") d.closeDialog();
      return (await wait(20)) ? "closeDialog()" : null;
    } finally {
      window.removeEventListener("dialog-closed", on);
      window.removeEventListener("popstate", on);
    }
  }
}

// The card's own page-level elements (sky layer, its style, the show stage),
// without the decorations overlay: that one comes and goes with the weather
// (snow caps), also while a test forces other weather, so it must not count
// as something a show left behind.
const sfEls = () => { const { LAYER_ID: L, SHOW_ID: S } = PAGE.ids; return document.querySelectorAll(`[id="${L}"],[id="${L}-style"],[id="${S}"]`).length; };
const fail = (m) => new Error(m);
const skip = (m) => Object.assign(new Error(m), { sfSkip: true });

function deepFind(pred) {
  const st = [document];
  while (st.length) {
    const n = st.pop();
    if (n.nodeType === 1 && pred(n)) return n;
    if (n.shadowRoot) st.push(n.shadowRoot);
    for (const c of n.children || []) st.push(c);
  }
  return null;
}

// The element that scrolls the view: the nearest scrollable ancestor of the
// card (through shadow roots), else the document.
function scroller(card, api) {
  for (const n of api.ancestors(card)) {
    if (n.nodeType !== 1 || n === document.documentElement || n === document.body) continue;
    const oy = getComputedStyle(n).overflowY;
    if ((oy === "auto" || oy === "scroll") && n.scrollHeight > n.clientHeight + 20) return { el: n, max: n.scrollHeight - n.clientHeight };
  }
  const d = document.scrollingElement;
  return d && d.scrollHeight > innerHeight + 20 ? { el: d, max: d.scrollHeight - innerHeight } : null;
}

// Listener bookkeeping for the show's window: listeners the CARD adds (its
// file is on the call stack; HA's own, e.g. its dialog's popstate listener,
// do not count) for the events it uses, on its ancestors and window, added
// minus removed.
function track(card, api) {
  const P = EventTarget.prototype, add = P.addEventListener, rem = P.removeEventListener;
  const targets = new Set([...api.ancestors(card), window]), types = new Set(["scroll", "resize", "hass-more-info", "show-dialog", "popstate"]);
  const file = new URL(api.url).pathname.split("/").pop(), mine = () => (new Error().stack || "").includes(file);
  const live = new Set(), key = (t, type, fn, o) => [t, type, fn, !!(o === true || (o && o.capture))];
  const find = (k) => [...live].find((e) => e[0] === k[0] && e[1] === k[1] && e[2] === k[2] && e[3] === k[3]);
  const t = { added: 0 };
  P.addEventListener = function (type, fn, o) {
    if (targets.has(this) && types.has(type) && mine()) { const k = key(this, type, fn, o); if (!find(k)) { live.add(k); t.added++; } }
    return add.call(this, type, fn, o);
  };
  P.removeEventListener = function (type, fn, o) {
    const e = find(key(this, type, fn, o));
    if (e) live.delete(e);
    return rem.call(this, type, fn, o);
  };
  t.net = () => live.size;
  t.left = () => [...live].map((e) => `${e[1]} on ${e[0] === window ? "window" : e[0].localName || "#document"}`).join(", ");
  t.stop = () => { P.addEventListener = add; P.removeEventListener = rem; };
  return t;
}

// ---- sky visibility: at empty spots between cards, walk the paint stack
// through shadow roots and look for anything opaque (incl. ::before/::after
// backdrops) above the z-index -1 sky layer.
// The sky check's word for a view whose own background covers the sky (the card pauses the sky under it).
const COVERED = "the view has its own background image, which covers the sky: the sky is paused (remove the image in the view's settings to see the sky)";
function skyVisible(card, api) {
  const vw = innerWidth, vh = innerHeight, area = vw * vh;
  const { LAYER_ID: L, SHOW_ID: S, DECOR_ID: D } = PAGE.ids;
  const own = (el) => [PAGE.selfTestPanel, PAGE.selfTestPill, L, `${L}-style`, S, D].includes(el.id);
  const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c || ""); if (!m) return c === "transparent" ? 0 : 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; };
  const opaque = (cs) => cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity > 0.5 && (alpha(cs.backgroundColor) >= 0.9 || (cs.backgroundImage && cs.backgroundImage !== "none"));
  const htmlBg = getComputedStyle(document.documentElement), bodyPropagates = alpha(htmlBg.backgroundColor) === 0 && htmlBg.backgroundImage === "none";
  const composedParents = (el) => { const out = []; for (let n = el, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1) out.push(n); return out; };
  const isCard = (el) => composedParents(el).some((n) => n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch")));
  const stackAt = (x, y) => {
    const out = [], seen = new Set();
    const visit = (root, depth) => {
      for (const el of root.elementsFromPoint(x, y)) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (el.shadowRoot && depth < 30) visit(el.shadowRoot, depth + 1);
        out.push(el);
      }
    };
    visit(document, 0);
    return out;
  };
  const chain = composedParents(card);
  const covers = new Map();
  let empty = 0, tried = 0;
  for (let iy = 0; iy < 10; iy++) for (let ix = 0; ix < 12; ix++) {
    const x = Math.round(12 + (ix + 0.5) * (vw - 24) / 12), y = Math.round(110 + (iy + 0.5) * (vh - 140) / 10);
    if (y >= vh - 10) continue;
    tried++;
    const stack = stackAt(x, y).filter((e) => !own(e));
    if (stack.some(isCard)) continue;
    // also the card's own ancestors that contain the point (a backdrop may not take pointer events)
    for (const a of chain) { if (stack.includes(a)) continue; const r = a.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) stack.push(a); }
    if (stack.some((e) => { const r = e.getBoundingClientRect(); return r.width * r.height < area * 0.25 && opaque(getComputedStyle(e)) && e !== document.body; })) continue; // a widget, not empty sky
    empty++;
    for (const el of stack) {
      if (el === document.documentElement || (el === document.body && bodyPropagates)) continue;
      const r = el.getBoundingClientRect(), big = r.width * r.height >= area * 0.25;
      if (!big) continue;
      if (opaque(getComputedStyle(el))) covers.set(describe(el), { el, pseudo: null, n: (covers.get(describe(el)) || { n: 0 }).n + 1 });
      for (const ps of ["::before", "::after"]) {
        const cs = getComputedStyle(el, ps);
        if (cs.content === "none" || cs.content === "normal" || !opaque(cs)) continue;
        const k = describe(el) + ps;
        covers.set(k, { el, pseudo: ps, n: (covers.get(k) || { n: 0 }).n + 1 });
      }
    }
  }
  if (!empty) throw skip(`no empty spot between the cards among ${tried} points`);
  if (covers.size) {
    const [k, v] = [...covers.entries()].sort((a, b) => b[1].n - a[1].n)[0];
    // A view's own background wins over the sky (docs/DECISIONS.md, "The
    // sky"): Home Assistant draws it in hui-view-background with an inline
    // --view-background. The user chose it: not a failure.
    const vb = !v.pseudo && v.el.localName === "hui-view-background" && v.el.style ? v.el.style.getPropertyValue("--view-background").trim().toLowerCase() : "";
    if (vb && !["none", "transparent", "initial", "unset", "inherit"].includes(vb)) throw skip(COVERED);
    const cs = getComputedStyle(v.el, v.pseudo || undefined), vr = cssVar(v.el, v.pseudo);
    throw fail(`${k} covers the sky at ${v.n} of ${empty} empty points (background ${cs.backgroundColor}${cs.backgroundImage !== "none" ? " " + cs.backgroundImage.slice(0, 60) : ""}${vr ? `, from var(${vr}): set it to transparent` : ""})`);
  }
  return `${empty} empty points checked, nothing opaque above the sky`;
}

function describe(el) {
  const host = el.getRootNode() && el.getRootNode().host;
  const me = el.localName + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).join(".") : "");
  return host ? `${host.localName} › ${me}` : me;
}

// Best effort: the CSS variable behind el's (or its pseudo-element's)
// background, from the style sheets of its tree (and :host rules of its own).
function cssVar(el, pseudo) {
  const sheets = (root) => [...(root.adoptedStyleSheets || []), ...(root.styleSheets || [])];
  const rules = (list, out = []) => { for (const r of list) { if (r.selectorText) out.push(r); else if (r.cssRules) rules(r.cssRules, out); } return out; };
  const scopes = [[el.getRootNode(), false]];
  if (el.shadowRoot) scopes.push([el.shadowRoot, true]);
  for (const [root, own] of scopes) for (const sh of sheets(root)) {
    let list;
    try { list = rules(sh.cssRules); } catch (e) { continue; } // cross-origin sheet
    for (const r of list) for (let sel of r.selectorText.split(",")) {
      sel = sel.trim();
      const m = /::?(before|after)$/.exec(sel);
      if ((m ? "::" + m[1] : null) !== pseudo) continue;
      const base = m ? sel.slice(0, m.index) : sel;
      let ok = false;
      try { ok = own ? /^:host(\(|$)/.test(base) : !base.startsWith(":host") && el.matches(base); } catch (e) { ok = false; }
      if (!ok) continue;
      const v = /var\(\s*(--[\w-]+)/.exec(["background", "background-color", "background-image"].map((k) => r.style.getPropertyValue(k)).join(" "));
      if (v) return v[1];
    }
  }
  return null;
}

function progress() {
  const p = document.createElement("div");
  p.id = PAGE.selfTestPill;
  p.style.cssText = "position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:2147483647;pointer-events:none;background:rgba(20,24,30,.85);color:#fff;font:13px/1.3 system-ui,sans-serif;padding:6px 12px;border-radius:14px;max-width:90vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis";
  document.body.appendChild(p);
  return p;
}

function panel(report) {
  const json = JSON.stringify(report, null, 2);
  const el = document.createElement("div");
  el.id = PAGE.selfTestPanel;
  el.setAttribute("role", "dialog");
  el.style.cssText = "position:fixed;inset:max(12px,env(safe-area-inset-top)) 12px 12px 12px;z-index:2147483647;display:flex;flex-direction:column;background:#fff;color:#1c1f24;border-radius:14px;box-shadow:0 8px 40px rgba(0,0,0,.35);font:16px/1.35 system-ui,-apple-system,sans-serif;max-width:720px;margin:0 auto";
  const colour = { PASS: "#1b7f3b", FAIL: "#c62828", SKIP: "#8a6d00" };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  el.innerHTML = `<div style="padding:14px 16px;border-bottom:1px solid #ddd;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <b style="flex:1 1 auto;font-size:18px">${esc(PAGE.title)} self-test: ${report.ok ? "all good" : "problems found"}</b>
      <button data-a="copy" style="font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #888;background:#f3f3f3">Copy report</button>
      <button data-a="close" style="font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #888;background:#f3f3f3">Close</button></div>
    <div data-r="summary" style="padding:8px 16px;font-weight:600">${report.summary.pass} passed · ${report.summary.fail} failed · ${report.summary.skip} skipped · ${(report.ms / 1000).toFixed(1)} s</div>
    <ol style="margin:0;padding:0 16px 12px 16px;list-style:none;overflow:auto;flex:1 1 auto">${report.checks.map((c) => `<li data-id="${c.id}" style="padding:8px 0;border-top:1px solid #eee"><b style="color:${colour[c.status]};display:inline-block;min-width:3.4em">${c.status}</b> ${esc(c.name)}<div style="font-size:14px;color:#555;margin-left:3.4em;word-break:break-word">${esc(c.detail)}</div></li>`).join("")}</ol>
    <details style="padding:0 16px 12px"><summary>Report (JSON)</summary><textarea readonly style="width:100%;height:30vh;font:12px ui-monospace,monospace;box-sizing:border-box">${esc(json)}</textarea></details>`;
  el.querySelector('[data-a="close"]').onclick = () => el.remove();
  el.querySelector('[data-a="copy"]').onclick = async (ev) => {
    const b = ev.currentTarget;
    try {
      await navigator.clipboard.writeText(json);
      b.textContent = "Copied";
    } catch (e) {
      // http:// dashboards are not a secure context: fall back to a selection copy
      const ta = el.querySelector("textarea");
      el.querySelector("details").open = true;
      ta.focus();
      ta.select();
      b.textContent = document.execCommand && document.execCommand("copy") ? "Copied" : "Select the text below";
    }
  };
  document.body.appendChild(el);
}
