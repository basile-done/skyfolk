// The "what's on today" card (docs/DECISIONS.md, "The \"what's on today\"
// card"), built into skyfolk-today.js.
// ---------------------------------------------------------------- text
// Every string the card shows, by key; {name} is a placeholder. English only.
const TODAY_TEXT = {
  title: "What's on today",
  tap: "Tap for the day, phase by phase",
  off: "Shows are switched off",
  none: "No holiday today",
  noCountry: "No calendar chosen",
  noCountryLine: "No calendar is chosen, so no holiday plays; the everyday shows still come with their weather.",
  // the same when the home's country has no calendar yet (uncoveredHome);
  // "0": when the browser cannot name the country
  noHome: "No calendar for {name} yet",
  noHome0: "No calendar for this home yet",
  noHomeLine: "Skyfolk has no calendar for {name} yet, so no holiday plays; the everyday shows still come with their weather.",
  noHome0Line: "Skyfolk has no calendar for this home yet, so no holiday plays; the everyday shows still come with their weather.",
  about: "About today",
  close: "Close",
  up: "Scroll up",
  down: "Scroll down",
  "phase.dawn": "Dawn",
  "phase.morning": "Morning",
  "phase.afternoon": "Afternoon",
  "phase.dusk": "Dusk",
  "phase.night": "Night",
  now: "{phase} (now)",
  "part.lead1": "the lead-up, 1 day before the day",
  "part.lead": "the lead-up, {n} days before the day",
  "part.day": "the day itself",
  "part.dayOf": "the day itself, day {i} of {n}",
  "part.after1": "the afterglow, 1 day after the day",
  "part.after": "the afterglow, {n} days after the day",
  plays: "{show}: {part}.",
  turns: "{list} take turns, one run each.",
  nothing: "Nothing plays now: {list}. The holiday keeps everyday shows away all day.",
  notThen: "{show} plays only at {phases}",
  hidden: "Behind it today (the overlap rule): {list}.",
  offLine: "Shows are switched off on this card: only the sky plays.",
  offLineNoSky: "Shows are switched off on this card, and the sky too: only the weather strip shows.",
  free: "No holiday today.",
  maybe: "If the weather fits: {list}.",
  maybeMany: "If the weather fits: {n} everyday shows can come, {list} and {more} more.",
  fitsNow: "The weather fits now: {show} plays.",
  fitsTurns: "The weather fits now: {list} take turns, one run each.",
  fitsNot: "The weather does not fit any everyday show now.",
  bare: "No holiday and no everyday show at this time of day: only the sky.",
  bareNoSky: "No holiday and no everyday show at this time of day.",
  weatherNow: "Weather now: {family}, feels {band}.",
  weatherNow0: "Weather now: {family}.",
  weatherHoliday: "The shows play in the weather as it comes; the weather of later phases is not known yet.",
  reduced: "Animations are turned off on this device (reduced motion), so the card plays no shows here. Other devices are not affected.",
  "family.clear": "clear",
  "family.partly": "partly cloudy",
  "family.cloudy": "cloudy",
  "family.rain": "rain",
  "family.storm": "storm",
  "family.snow": "snow",
  "family.fog": "fog",
  "family.exceptional": "exceptional weather",
  "when.clear": "under a clear sky",
  "when.partly": "under a partly cloudy sky",
  "when.cloudy": "under a cloudy sky",
  "when.rain": "while it rains",
  "when.storm": "in a storm",
  "when.snow": "while it snows",
  "when.fog": "in fog",
  "when.exceptional": "in exceptional weather",
  "when.condition": "while the weather is {list}",
  "when.band": "when it feels {list}",
  "when.phase": "at {list}",
  and: "{list} and {last}",
  or: "{list} or {last}",
  "where.dayOf": "Today, day {i} of {n}",
  "where.day": "Today, the day itself",
  "where.lead1": "Today, the lead-up, 1 day before",
  "where.lead": "Today, the lead-up, {n} days before",
  "where.after1": "Today, the afterglow, 1 day after",
  "where.after": "Today, the afterglow, {n} days after",
  "cell.small": "before dawn",
  "cell.atDawn": "at dawn",
  "cell.dawn": "dawn",
  "cell.morning": "morning",
  "cell.afternoon": "afternoon",
  "cell.dusk": "dusk",
  "cell.night": "night",
  "about.nothing": "Nothing plays then.",
  "about.failed": "More about today could not be loaded.",
  sources: "Sources:",
  // its editor (pointerText): where Skyfolk's settings are
  "pointer.own": "This card has no settings of its own.",
  "pointer.here": "Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on this view: the card with the weather strip. Close this dialog, then select Edit on that card.",
  "pointer.many": "This view has {n} Skyfolk cards; each has its own settings.",
  "pointer.other": "Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on the view \"{view}\": the card with the weather strip. Close this dialog, go to that view, then select Edit on that card. Skyfolk plays only on views that have one.",
  "pointer.manyOther": "The view \"{view}\" has {n} Skyfolk cards; each has its own settings.",
  "pointer.none": "There is no Skyfolk card on this dashboard yet. Add one: Add card, search for Skyfolk. It draws the sky behind the whole view. Its editor holds every setting.",
  "pointer.control": "Skyfolk's settings are in the Skyfolk card. Take control of this dashboard first (Edit dashboard, then Take control), then edit the Skyfolk card.",
  "pointer.yaml": "This dashboard is kept in YAML: Skyfolk's settings go in the Skyfolk card's entry (type: {type}). The README lists every option.",
  "pointer.unknown": "Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card: the card with the weather strip. Close this dialog, then select Edit on that card.",
};
const tt = (key, vars = {}) => String(TODAY_TEXT[key] == null ? key : TODAY_TEXT[key]).replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));
const joinWith = (word) => (xs) => (xs.length < 2 ? xs.join("") : tt(word, { list: xs.slice(0, -1).join(", "), last: xs[xs.length - 1] }));
const andOf = joinWith("and"), orOf = joinWith("or");

// ---------------------------------------------------------------- the data (pure)
// What plays on day n for a card config, phase by phase, as plain data.
// now: the card's seasonCtx. → { day, off, noCountry, shows, turns, hidden,
// everyday, now, sky, phases: [{ phase, now, plays, turns, waiting, everyday,
// fits }] }: sky: false with the sky off (cfg.sky false: todayNow passes the
// card's skyOn, a preview's included); shows: the holidays due (agenda), each with its beat (part,
// dayIndex, partDays, daysToDay, daysFromDay, which, phases); everyday: on a day
// without a holiday, the everyday shows switched on (phases: their
// condition's, or null); per phase, plays: the shows due whose part may
// play in it; waiting: those that do not; everyday: those whose condition
// allows it; fits (the phase now only): the ones the weather now brings
// (several take turns). With more than EVERYDAY_LIST everyday shows on, the
// view's own list (everyday) keeps the ones that fit now.
const EVERYDAY_LIST = 3;
function whatsOn(n, cfg, now = {}, seasons = SEASONS) {
  const off = !!cfg && cfg.seasonal === false;
  const on = off ? [] : seasons.filter((s) => seasonOn(s, cfg));
  const [d] = agenda(n, 1, on), byId = (id) => on.find((s) => s.id === id);
  const named = (s) => ({ id: s.id, name: s.name || s.id });
  const shows = d.shows.map((x) => ({ ...named(byId(x.id)), ...pick(beatOn(byId(x.id), n)) }));
  const hidden = d.hidden.map((x) => ({ ...named(byId(x.id)), part: x.part }));
  const everyday = shows.length ? [] : on.filter(isEveryday).sort((a, b) => (a.id < b.id ? -1 : 1));
  const phases = DAY_PHASES.map((phase) => {
    const plays = shows.filter((b) => !b.phases || b.phases.includes(phase));
    const ev = everyday.filter((s) => !(s.when && s.when.phase) || s.when.phase.includes(phase));
    const isNow = phase === now.phase;
    const fit = isNow ? ev.filter((s) => { try { return s.weather({ ...now, phase }); } catch (e) { return false; } }) : [];
    return { phase, now: isNow, plays, turns: plays.length > 1, waiting: shows.filter((b) => !plays.includes(b)), everyday: ev.map((s) => ({ ...named(s), when: s.when || {} })), fits: fit.map(named) };
  });
  const fitNow = (phases.find((p) => p.now) || { fits: [] }).fits, few = everyday.length <= EVERYDAY_LIST ? everyday : everyday.filter((s) => fitNow.some((f) => f.id === s.id));
  // no country chosen: no group followed and no holiday ticked by hand
  const groups = followedGroups(cfg || {}), noCountry = !off && !Object.values(groups).some((g) => g.national || g.regional) && !on.some((s) => !isEveryday(s));
  const bool = (v) => (typeof v === "boolean" ? v : null);
  return { day: n, off, sky: !(cfg && cfg.sky === false), noCountry, shows, turns: d.turns, hidden, everyday: few.map((s) => ({ ...named(s), phases: s.when && s.when.phase ? [...s.when.phase] : null })), now: { family: now.family || null, band: now.band || null, phase: now.phase || null, rising: bool(now.rising), noon: bool(now.noon) }, phases };
}
const pick = (b) => ({ part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay, which: b.which == null ? null : b.which, phases: b.phases ? [...b.phases] : null });

// A beat's part in words ("the day itself, day 8 of 9"); where: as the
// about view's line ("Today, day 8 of 9").
function partText(b, where) {
  const n = b.part === "lead" ? b.daysToDay : b.part === "after" ? b.daysFromDay : b.partDays;
  const k = b.part === "day" ? (n > 1 ? "dayOf" : "day") : n === 1 ? `${b.part}1` : b.part;
  return tt(`${where ? "where" : "part"}.${k}`, { n, i: b.dayIndex + 1 });
}
const shortPart = { lead: "lead-up", day: "the day", after: "afterglow" };
// "Behind it today (the overlap rule): Ignat (afterglow)."
const hiddenText = (hidden) => tt("hidden", { list: andOf(hidden.map((b) => `${b.name} (${shortPart[b.part]})`)) });
// "Weather now: rain, feels cool." (without a feel band: "Weather now: rain."), or "".
const weatherLine = (now) => (now.family ? tt(now.band ? "weatherNow" : "weatherNow0", { family: tt(`family.${now.family}`), band: now.band }) : "");
// An everyday show's condition in words, without the phase (the section says it).
function whenText(when) {
  const out = [];
  if ((when.family || []).length) out.push(orOf(when.family.map((f) => tt(`when.${f}`))));
  if ((when.condition || []).length) out.push(tt("when.condition", { list: orOf([...new Set(when.condition.map((c) => (LABELS[c] || String(c)).toLowerCase()))]) }));
  if ((when.band || []).length) out.push(tt("when.band", { list: orOf(when.band) }));
  return out.join(", ");
}
// Which everyday shows the weather brings now, in words.
const fitsText = (fits) => (fits.length > 1 ? tt("fitsTurns", { list: andOf(fits.map((s) => s.name)) }) : fits.length ? tt("fitsNow", { show: fits[0].name }) : tt("fitsNot"));
// The lines of each phase: [{ phase, title, now, lines }].
function phaseLines(w) {
  return w.phases.map((p) => {
    const lines = [];
    const ns = w.sky === false ? "NoSky" : ""; // the sky off: the lines without it
    if (w.off) lines.push(tt(`offLine${ns}`));
    else if (w.shows.length) {
      if (p.turns) lines.push(tt("turns", { list: andOf(p.plays.map((b) => b.name)) }));
      for (const b of p.plays) lines.push(tt("plays", { show: b.name, part: partText(b) }));
      if (!p.plays.length) lines.push(tt("nothing", { list: andOf(p.waiting.map((b) => tt("notThen", { show: b.name, phases: andOf(b.phases) }))) }));
      if (p.now && w.now.family) lines.push(`${weatherLine(w.now)} ${tt("weatherHoliday")}`);
    } else {
      lines.push(tt("free"));
      const many = p.everyday.length - EVERYDAY_LIST;
      if (many > 0) lines.push(tt("maybeMany", { n: p.everyday.length, list: p.everyday.slice(0, EVERYDAY_LIST).map((s) => s.name).join(", "), more: many }));
      else if (p.everyday.length) lines.push(tt("maybe", { list: andOf(p.everyday.map((s) => [s.name, whenText(s.when)].filter(Boolean).join(" "))) }));
      else lines.push(tt(`bare${ns}`));
      if (p.now && w.now.family) {
        lines.push(weatherLine(w.now));
        if (p.everyday.length) lines.push(fitsText(p.fits));
      }
    }
    const title = tt(`phase.${p.phase}`);
    return { phase: p.phase, now: p.now, title: p.now ? tt("now", { phase: title }) : title, lines };
  });
}
// With no calendar followed, which words: "No calendar chosen", or, when
// Skyfolk has no calendar for the home's country (uncoveredHome), "No
// calendar for Czechia yet" (the country named in the home's language), or
// "No calendar for this home yet" when the country cannot be named or the
// home has none → { key, vars }; the dialog's line is key + "Line".
function noneKey(hass) {
  const c = uncoveredHome();
  if (!c) return { key: "noCountry", vars: {} };
  const country = countryName(c, todayLocale(hass));
  return country ? { key: "noHome", vars: { name: country } } : { key: "noHome0", vars: {} };
}
// The card's one line: the shows due, or why there are none. It says what
// is, never how to change it: only its editor points to the settings
// (pointerText).
function summaryText(w, home = noneKey()) {
  if (w.off) return tt("off");
  if (w.noCountry) return tt(home.key, home.vars);
  if (!w.shows.length) return tt("none");
  return w.shows.map((b) => `${b.name} · ${shortPart[b.part]}`).join(", ");
}

// ---------------------------------------------------------------- the card
const TODAY_CSS = `
:host{display:block}
ha-card{display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;color:var(--primary-text-color)}
ha-card:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
ha-icon{color:var(--state-icon-color,var(--primary-color));flex:none}
.t{font-weight:500}
.s{font-size:var(--ha-font-size-s,13px);color:var(--secondary-text-color)}
.ab b{font-weight:500}
dialog{border:none;padding:24px 24px 0;scroll-padding-bottom:72px;max-width:min(560px,calc(100vw - 32px));box-sizing:border-box;
  border-radius:var(--ha-dialog-border-radius,28px);background:var(--ha-dialog-surface-background,var(--mdc-theme-surface,var(--card-background-color,#fff)));
  color:var(--primary-text-color);font-family:var(--ha-font-family-body,inherit);box-shadow:var(--ha-card-box-shadow,0 8px 24px rgba(0,0,0,.25))}
dialog::backdrop{background:var(--mdc-dialog-scrim-color,rgba(0,0,0,.32))}
h2{margin:0 0 4px;font-size:var(--ha-font-size-xl,22px);font-weight:400}
.date{margin:0 0 16px;color:var(--secondary-text-color)}
h3{margin:14px 0 4px;font-size:var(--ha-font-size-m,15px);font-weight:500}
h3.now,h4.now{color:var(--primary-color)}
h4{margin:.9em 0 .3em;font-size:var(--ha-font-size-m,15px);font-weight:500}
.show{margin-bottom:12px}
p{margin:2px 0;line-height:1.45}
.show h4+p,.show p+p{margin-top:.5em}
.show .where{margin-top:.9em}
.wx{font-style:italic;margin-top:1em}
.wx+p{margin-top:.4em}
.src{margin:20px 0 0;font-size:var(--ha-font-size-s,13px);color:var(--secondary-text-color)}
.src a{color:var(--primary-color,#03a9f4);text-decoration:underline}
.foot{position:sticky;bottom:0;display:flex;align-items:center;margin:12px -24px 0;padding:8px 16px 12px;background:inherit}
.close{margin-left:auto}
.up,.down{display:none;padding:8px 12px;line-height:0}
.long .up,.long .down{display:block}
.long .foot{border-top:1px solid var(--divider-color,rgba(127,127,127,.3))}
[aria-disabled=true]{opacity:.35;cursor:default}
button{font:inherit;font-weight:500;color:var(--primary-color);background:none;border:none;border-radius:20px;padding:8px 16px;cursor:pointer}
button:hover{background:rgba(127,127,127,.12)}
`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// The language for the date: Home Assistant's, else English.
function todayLocale(hass) {
  const l = (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
  try { return Intl.DateTimeFormat.supportedLocalesOf([l]).length ? l : "en"; } catch (e) { return "en"; }
}

// The card's state now: the data and its lines, from the Skyfolk card on
// the page (or a stand-in, todaySource). Worked out again only when the day,
// the config, the home's calendar (defaultCultures), the calendar files in
// (CALENDARS.gen) or the weather and phase change, not on every state update.
let TODAY_LAST = { key: null, w: null };
function todayNow(host) {
  // sky: the card's sky as it plays (skyOn), so that a preview's sky:0 or sky:1 counts
  const src = todaySource(host._config || {}, host._hass), n = DAY.of(src._date()), cfg = { ...(src._config || {}), sky: skyOn(src) }, ctx = seasonCtx(src);
  const key = JSON.stringify([n, cfg, defaultCultures(), CALENDARS.gen, { ...ctx, date: null }]);
  if (key !== TODAY_LAST.key) TODAY_LAST = { key, w: whatsOn(n, cfg, ctx) };
  return TODAY_LAST.w;
}

// A scroll button of the dialog (d: its arrow).
const arrow = (dir, d) => `<button class="${dir}" aria-label="${esc(tt(dir))}"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="${d}"/></svg></button>`;

function mount(host) {
  const root = host.shadowRoot;
  root.innerHTML = `<style>${TODAY_CSS}</style><ha-card role="button" tabindex="0"><ha-icon icon="mdi:calendar-star"></ha-icon>
    <div><div class="t">${esc(tt("title"))}</div><div class="s"></div></div></ha-card>
    <dialog aria-labelledby="h"><h2 id="h">${esc(tt("title"))}</h2><p class="date"></p><div class="body"></div><div class="foot">${arrow("up", "M4 15l8-8 8 8")}${arrow("down", "M4 9l8 8 8-8")}<button class="close" autofocus>${esc(tt("close"))}</button></div></dialog>`;
  const card = root.querySelector("ha-card"), dlg = root.querySelector("dialog");
  const foot = root.querySelector(".foot"), up = root.querySelector(".up"), down = root.querySelector(".down");
  // The scroll buttons: there only while the text is longer than the window,
  // each off at its end (aria-disabled: a disabled button would drop the focus).
  const arrows = () => {
    if (!dlg.open) return;
    const max = dlg.scrollHeight - dlg.clientHeight;
    dlg.classList.toggle("long", max > 1);
    up.setAttribute("aria-disabled", dlg.scrollTop <= 1);
    down.setAttribute("aria-disabled", dlg.scrollTop >= max - 1);
  };
  // One press: the text in view above the buttons, less two lines to read on from.
  const page = (dir) => { dlg.scrollTop += dir * Math.max(40, dlg.clientHeight - foot.offsetHeight - 48); };
  const render = () => {
    const w = todayNow(host);
    const home = noneKey(host._hass);
    card.querySelector(".s").textContent = summaryText(w, home);
    card.title = tt("tap");
    if (!dlg.open) return;
    root.querySelector(".date").textContent = new Intl.DateTimeFormat(todayLocale(host._hass), { weekday: "long", day: "numeric", month: "long" }).format(DAY.date(w.day));
    // The core's own check (the address switch sf_preview=…,force counts),
    // without the editor preview's force, which lasts one window only.
    const reduced = SHOW.deviceReduced();
    // The long view once the file of a show shown is here; before that, without
    // one, or when one failed (then one quiet line), the phase by phase lines.
    const view = aboutView(w, (id) => ABOUT.get(id)), failed = aboutIds(w).some((id) => ABOUT.failed(id));
    const top = [...(w.noCountry ? [tt(`${home.key}Line`, home.vars)] : []), ...(reduced ? [tt("reduced")] : []), ...(w.hidden.length && !view.full ? [hiddenText(w.hidden)] : [])];
    root.querySelector(".body").innerHTML = top.map((l) => `<p>${esc(l)}</p>`).join("")
      + (view.full ? aboutHtml(view, w) : phaseLines(w).map((p) => `<section data-phase="${p.phase}"><h3${p.now ? ' class="now"' : ""}>${esc(p.title)}</h3>${p.lines.map((l) => `<p>${esc(l)}</p>`).join("")}</section>`).join(""))
      + (failed ? `<p class="failed">${esc(tt("about.failed"))}</p>` : "")
      + sourcesHtml(view.full ? view.sources : []);
    arrows();
  };
  // On opening: the about files of the day's shows not here yet (each once
  // per page; one that failed is tried again now), then render again.
  const fetchAbout = () => {
    const ids = aboutIds(todayNow(host)).filter((id) => !ABOUT.get(id));
    if (ids.length) Promise.all(ids.map((id) => ABOUT.load(id))).then(() => { if (dlg.open) render(); });
  };
  const open = () => {
    if (dlg.open) return;
    dlg.showModal();
    ownDialog(true); // card-tied things hide while it is open
    fetchAbout(); // first, so that a file tried again is not said to have failed
    render();
    dlg.scrollTop = 0;
  };
  dlg.addEventListener("close", () => ownDialog(false));
  dlg.addEventListener("scroll", arrows, { passive: true });
  new ResizeObserver(arrows).observe(dlg); // the window resized or turned, or a font that came late
  up.addEventListener("click", () => page(-1));
  down.addEventListener("click", () => page(1));
  root.querySelector(".close").addEventListener("click", () => dlg.close());
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  render();
  return {
    update: render,
    close: () => { if (dlg.open) dlg.close(); },
  };
}

// ---------------------------------------------------------------- its editor
// The today card's editor is a pointer (docs/DECISIONS.md, "Its editor is a
// pointer"): no settings, no controls, nothing handed to Home Assistant;
// only where Skyfolk's settings are. Read from the page's dashboard (read
// only: core/77-dashboard.js), else from the configuration Home Assistant
// hands the editor → { state, n, view }: "here" (a Skyfolk card on this
// view; n: how many), "other" (none here, one on the view named view),
// "none" (none on the dashboard), "control" (generated or made by a
// strategy: take control first), "yaml" (kept in YAML), "unknown" (the
// dashboard could not be read).
function pointerPlace(host) {
  const found = pageLovelace(), ro = dashReadOnly(found && found.lovelace);
  if (ro) return { state: ro === "yaml" ? "yaml" : "control" };
  const dash = found ? found.lovelace.config : host && host._lovelace;
  if (!isPlainMap(dash)) return { state: "unknown" };
  const t = dashTarget(dash, found && found.view != null ? found.view : viewFromUrl(dash));
  if (t.state === "strategy") return { state: "control" };
  if (t.state !== "ok") return { state: "none" };
  return { state: t.here ? "here" : "other", n: t.count, view: t.view.title };
}
// The pointer's paragraphs for a place (pointerPlace).
function pointerText(place) {
  const st = TODAY_TEXT[`pointer.${place.state}`] ? place.state : "unknown";
  const first = `${tt("pointer.own")} ${tt(`pointer.${st}`, { view: place.view, type: BACKGROUND_TYPES[0] })}`;
  const many = place.n > 1 && (st === "here" || st === "other") ? [tt(st === "here" ? "pointer.many" : "pointer.manyOther", { n: place.n, view: place.view })] : [];
  return [first, ...many];
}
// Draws the pointer into the editor element's shadow root.
function pointer(host) {
  host.shadowRoot.innerHTML = `<style>:host{display:block}p{margin:8px 0;line-height:1.45;color:var(--primary-text-color)}</style>${pointerText(pointerPlace(host)).map((l) => `<p>${esc(l)}</p>`).join("")}`;
}
