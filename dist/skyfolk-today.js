// Skyfolk 0.2.6, the "what's on today" card: built from src/today/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the card is first placed on a dashboard (docs/DECISIONS.md).
export const version = "0.2.6";
export default function (K) {
"use strict";
const { $, BACKGROUND_TYPES, CULTURES, DASH, DAY, DAY_PHASES, LABELS, SEASONS, SHOW, agenda, beatOn, dashReadOnly, followedGroups, isEveryday, line, lovelaceOf, out, ownDialog, pendingOf, px, rule, seasonCtx, seasonOn, todaySource } = K;
{ // the today card's own code
// ==== today/10-today.js ====
// The "what's on today" card (docs/DECISIONS.md, "The \"what's on today\"
// card"). This file is built into skyfolk-today.js, which the card's shell
// (card/40-today.js) loads when the card is first placed. It reads only
// what the Skyfolk card already knows (hass, the config, the calendar, the
// core's agenda): no request, nothing stored, no sky of its own.
//
// ---------------------------------------------------------------- text
// Every string the card shows, by key; {name} is a placeholder. English only.
const TODAY_TEXT = {
  title: "What's on today",
  tap: "Tap for the day, phase by phase",
  off: "Shows are switched off",
  none: "No holiday today",
  noCountry: "No country chosen: edit this card to pick one",
  noCountryLine: "No country is chosen, so no holiday plays; the everyday shows still come with their weather. To pick one, edit this card (Edit dashboard, then Edit on this card) and add a country under Shows.",
  "noCountry.yaml": "No country chosen: add one in the Skyfolk card's YAML",
  "noCountry.generated": "No country chosen: take control of this dashboard to pick one",
  "noCountry.strategy": "No country chosen: take control of this dashboard to pick one",
  noCountryShort: "No country is chosen, so no holiday plays; the everyday shows still come with their weather.",
  "setup.yaml": "This dashboard is kept in YAML, so Home Assistant opens no card editor on it and this card cannot set Skyfolk up. Set it in the Skyfolk card's YAML instead (its entry with type: {type}): to pick countries, add shows: holding cultures: [...] with your countries' calendars, for example cultures: [romania, france]. The calendars are {list}. The README lists every option.",
  "setup.generated": "Home Assistant makes this dashboard until you take control of it, so this card cannot set Skyfolk up yet. Take control first (Edit dashboard, then Take control), then edit this card.",
  "setup.strategy": "A strategy makes this dashboard, so its cards cannot be changed here. Take control of it first (Edit dashboard, then Take control) and then edit this card, or set Skyfolk up in YAML.",
  about: "About today",
  "pending.saving": "Saving the settings into the Skyfolk card…",
  "pending.failed": "The settings could not be written into the Skyfolk card ({why}). Nothing is lost: they are kept in this card. Open its editor, change any setting (changing it back is fine) and press Save to try again.",
  "pending.waiting": "Settings for the Skyfolk card are waiting in this card, from a Save that did not finish or was undone halfway. To write them into the Skyfolk card, open this card's editor, change any setting (changing it back is fine) and press Save. After an undo, undo once more to drop them.",
  "why.yaml": "this dashboard is kept in YAML",
  "why.generated": "Home Assistant makes this dashboard until you take control of it",
  "why.strategy": "a strategy makes this dashboard",
  "why.none": "there is no Skyfolk card on the dashboard",
  "why.missing": "this card was not found in the dashboard's configuration",
  close: "Close",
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
  free: "No holiday today.",
  maybe: "If the weather fits: {list}.",
  fitsNow: "The weather fits now: {show} plays.",
  fitsNot: "The weather does not fit any everyday show now.",
  bare: "No holiday and no everyday show at this time of day: only the sky.",
  weatherNow: "Weather now: {family}, feels {band}.",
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
};
const tt = (key, vars = {}) => String(TODAY_TEXT[key] == null ? key : TODAY_TEXT[key]).replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));
const joinWith = (word) => (xs) => (xs.length < 2 ? xs.join("") : tt(word, { list: xs.slice(0, -1).join(", "), last: xs[xs.length - 1] }));
const andOf = joinWith("and"), orOf = joinWith("or");

// ---------------------------------------------------------------- the data (pure)
// What plays on day n for a card config, phase by phase, as plain data.
// now: the weather and phase now ({ phase, family, band, condition, ... },
// the card's seasonCtx). → { day, off, shows, turns, hidden, everyday,
// now, phases: [{ phase, now, plays, turns, waiting, everyday, fits }] }:
// shows: the holidays due (agenda: one, or several taking turns), each
// with its beat (part, dayIndex, partDays, daysToDay, daysFromDay, phases);
// per phase, plays: those whose part may play in it; waiting: those due
// that do not; everyday: on a day without a holiday, the everyday shows
// switched on whose condition allows that phase; fits (the phase now
// only): the one the weather now brings, or null.
function whatsOn(n, cfg, now = {}, seasons = SEASONS) {
  const off = !!cfg && cfg.seasonal === false;
  const on = off ? [] : seasons.filter((s) => seasonOn(s, cfg));
  const [d] = agenda(n, 1, on), byId = (id) => on.find((s) => s.id === id);
  const named = (s) => ({ id: s.id, name: s.name || s.id, about: s.about || "" });
  const shows = d.shows.map((x) => ({ ...named(byId(x.id)), ...pick(beatOn(byId(x.id), n)) }));
  const hidden = d.hidden.map((x) => ({ ...named(byId(x.id)), part: x.part }));
  const everyday = shows.length ? [] : on.filter(isEveryday).sort((a, b) => (a.id < b.id ? -1 : 1));
  const phases = DAY_PHASES.map((phase) => {
    const plays = shows.filter((b) => !b.phases || b.phases.includes(phase));
    const ev = everyday.filter((s) => !(s.when && s.when.phase) || s.when.phase.includes(phase));
    const isNow = phase === now.phase;
    const fit = isNow ? ev.find((s) => { try { return s.weather({ ...now, phase }); } catch (e) { return false; } }) : null;
    return { phase, now: isNow, plays, turns: plays.length > 1, waiting: shows.filter((b) => !plays.includes(b)), everyday: ev.map((s) => ({ ...named(s), when: s.when || {} })), fits: fit ? named(fit) : null };
  });
  // no country chosen: no group followed and no holiday ticked by hand
  const groups = followedGroups(cfg || {}), noCountry = !off && !Object.values(groups).some((g) => g.national || g.regional) && !on.some((s) => !isEveryday(s));
  return { day: n, off, noCountry, shows, turns: d.turns, hidden, everyday: everyday.map(named), now: { family: now.family || null, band: now.band || null, phase: now.phase || null }, phases };
}
const pick = (b) => ({ part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay, phases: b.phases ? [...b.phases] : null });

// A beat's part in words.
function partText(b) {
  if (b.part === "lead") return b.daysToDay === 1 ? tt("part.lead1") : tt("part.lead", { n: b.daysToDay });
  if (b.part === "after") return b.daysFromDay === 1 ? tt("part.after1") : tt("part.after", { n: b.daysFromDay });
  return b.partDays > 1 ? tt("part.dayOf", { i: b.dayIndex + 1, n: b.partDays }) : tt("part.day");
}
const shortPart = { lead: "lead-up", day: "the day", after: "afterglow" };
// An everyday show's condition in words, without the phase (the section says it).
function whenText(when) {
  const out = [];
  if ((when.family || []).length) out.push(orOf(when.family.map((f) => tt(`when.${f}`))));
  if ((when.condition || []).length) out.push(tt("when.condition", { list: orOf([...new Set(when.condition.map((c) => (LABELS[c] || String(c)).toLowerCase()))]) }));
  if ((when.band || []).length) out.push(tt("when.band", { list: orOf(when.band) }));
  return out.join(", ");
}
// The lines of each phase: [{ phase, title, now, lines }].
function phaseLines(w) {
  return w.phases.map((p) => {
    const lines = [];
    if (w.off) lines.push(tt("offLine"));
    else if (w.shows.length) {
      if (p.turns) lines.push(tt("turns", { list: andOf(p.plays.map((b) => b.name)) }));
      for (const b of p.plays) lines.push(tt("plays", { show: b.name, part: partText(b) }));
      if (!p.plays.length) lines.push(tt("nothing", { list: andOf(p.waiting.map((b) => tt("notThen", { show: b.name, phases: andOf(b.phases) }))) }));
      if (p.now && w.now.family) lines.push(`${tt("weatherNow", { family: tt(`family.${w.now.family}`), band: w.now.band })} ${tt("weatherHoliday")}`);
    } else {
      lines.push(tt("free"));
      if (p.everyday.length) lines.push(tt("maybe", { list: andOf(p.everyday.map((s) => [s.name, whenText(s.when)].filter(Boolean).join(" "))) }));
      else lines.push(tt("bare"));
      if (p.now && w.now.family) {
        lines.push(tt("weatherNow", { family: tt(`family.${w.now.family}`), band: w.now.band }));
        if (p.everyday.length) lines.push(p.fits ? tt("fitsNow", { show: p.fits.name }) : tt("fitsNot"));
      }
    }
    const title = tt(`phase.${p.phase}`);
    return { phase: p.phase, now: p.now, title: p.now ? tt("now", { phase: title }) : title, lines };
  });
}
// What today is about: [{ name, about }] for the holidays due (and those
// hidden behind them), else the everyday shows switched on.
function aboutLines(w) {
  const list = w.shows.length ? [...w.shows, ...w.hidden] : w.everyday;
  const seen = new Set();
  return list.filter((s) => s.about && !seen.has(s.id) && seen.add(s.id)).map((s) => ({ name: s.name, about: s.about }));
}
// The line about settings waiting in this card for the Skyfolk card
// (core/77-dashboard.js), or "". inDash: the card sits in the dashboard
// (lovelaceOf); in the edit dialog's preview, before Save, it says nothing
// unless the save is really under way.
function pendingText(cfg, inDash = true) {
  const p = pendingOf(cfg);
  if (!p) return "";
  const st = DASH.status.get(p.id);
  if (st && st.state === "saving") return tt("pending.saving");
  if (!inDash) return "";
  if (st && st.state === "failed") return tt("pending.failed", { why: TODAY_TEXT[`why.${st.message}`] ? tt(`why.${st.message}`) : st.message });
  return DASH.ids.has(p.id) ? tt("pending.saving") : tt("pending.waiting");
}
// The card's one line: the shows due, or why there are none. ro: why the
// dashboard cannot be saved from a card editor ("yaml", "generated",
// "strategy": dashReadOnly), or null.
function summaryText(w, ro = null) {
  if (w.off) return tt("off");
  if (w.noCountry) return ro && TODAY_TEXT[`noCountry.${ro}`] ? tt(`noCountry.${ro}`) : tt("noCountry");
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
.s,.pw{font-size:var(--ha-font-size-s,13px);color:var(--secondary-text-color)}
.pw{margin-top:2px}
.ab b{font-weight:500}
dialog{border:none;padding:24px;max-width:min(560px,calc(100vw - 32px));box-sizing:border-box;
  border-radius:var(--ha-dialog-border-radius,28px);background:var(--ha-dialog-surface-background,var(--mdc-theme-surface,var(--card-background-color,#fff)));
  color:var(--primary-text-color);font-family:var(--ha-font-family-body,inherit);box-shadow:var(--ha-card-box-shadow,0 8px 24px rgba(0,0,0,.25))}
dialog::backdrop{background:var(--mdc-dialog-scrim-color,rgba(0,0,0,.32))}
h2{margin:0 0 4px;font-size:var(--ha-font-size-xl,22px);font-weight:400}
.date{margin:0 0 16px;color:var(--secondary-text-color)}
h3{margin:14px 0 4px;font-size:var(--ha-font-size-m,15px);font-weight:500}
h3.now{color:var(--primary-color)}
p{margin:2px 0;line-height:1.45}
.foot{display:flex;justify-content:flex-end;margin-top:20px}
button{font:inherit;font-weight:500;color:var(--primary-color);background:none;border:none;border-radius:20px;padding:8px 16px;cursor:pointer}
button:hover{background:rgba(127,127,127,.12)}
`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// The language for the date: Home Assistant's, else English.
function todayLocale(hass) {
  const l = (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
  try { return Intl.DateTimeFormat.supportedLocalesOf([l]).length ? l : "en"; } catch (e) { return "en"; }
}

// Why this card's dashboard cannot be saved from a card editor ("yaml":
// Home Assistant opens no editor on a YAML dashboard; "generated",
// "strategy": not until somebody takes control), or null (also in the edit
// dialog's preview, which has no dashboard above it).
function todayMode(host) {
  const found = lovelaceOf(host);
  return found ? dashReadOnly(found.lovelace) : null;
}
// How to set Skyfolk up where the editor cannot (ro: todayMode), or "".
function setupText(ro) {
  if (!ro || !TODAY_TEXT[`setup.${ro}`]) return "";
  return tt(`setup.${ro}`, { type: BACKGROUND_TYPES[0], list: andOf(Object.keys(CULTURES)) });
}

// The card's state now: the data and its lines, from the Skyfolk card on
// the page (or a stand-in, todaySource). Worked out again only when the day,
// the config or the weather and phase change, not on every state update.
let TODAY_LAST = { key: null, w: null };
function todayNow(host) {
  const src = todaySource(host._config || {}, host._hass), n = DAY.of(src._date()), cfg = src._config || {}, ctx = seasonCtx(src);
  const key = JSON.stringify([n, cfg, { ...ctx, date: null }]);
  if (key !== TODAY_LAST.key) TODAY_LAST = { key, w: whatsOn(n, cfg, ctx) };
  return TODAY_LAST.w;
}

function mount(host) {
  const root = host.shadowRoot;
  root.innerHTML = `<style>${TODAY_CSS}</style><ha-card role="button" tabindex="0"><ha-icon icon="mdi:calendar-star"></ha-icon>
    <div><div class="t">${esc(tt("title"))}</div><div class="s"></div><div class="pw" role="status" hidden></div></div></ha-card>
    <dialog aria-labelledby="h"><h2 id="h">${esc(tt("title"))}</h2><p class="date"></p><div class="body"></div><div class="foot"><button>${esc(tt("close"))}</button></div></dialog>`;
  const card = root.querySelector("ha-card"), dlg = root.querySelector("dialog");
  const render = () => {
    const w = todayNow(host), ro = todayMode(host);
    card.querySelector(".s").textContent = summaryText(w, ro);
    const pw = card.querySelector(".pw"), pt = pendingText(host._config, !!lovelaceOf(host));
    pw.textContent = pt;
    pw.hidden = !pt;
    card.title = tt("tap");
    if (!dlg.open) return;
    root.querySelector(".date").textContent = new Intl.DateTimeFormat(todayLocale(host._hass), { weekday: "long", day: "numeric", month: "long" }).format(DAY.date(w.day));
    // The core's own check (the address switch sf_preview=…,force counts),
    // without the editor preview's force, which lasts one window only.
    const reduced = SHOW.deviceReduced();
    const top = [...(w.noCountry ? [tt(ro ? "noCountryShort" : "noCountryLine")] : []), ...(ro ? [setupText(ro)] : []), ...(w.hidden.length ? [tt("hidden", { list: andOf(w.hidden.map((b) => `${b.name} (${shortPart[b.part]})`)) })] : []), ...(reduced ? [tt("reduced")] : [])];
    const about = aboutLines(w);
    root.querySelector(".body").innerHTML = (about.length ? `<div class="ab"><h3>${esc(tt("about"))}</h3>${about.map((a) => `<p><b>${esc(a.name)}.</b> ${esc(a.about)}</p>`).join("")}</div>` : "")
      + top.map((l) => `<p>${esc(l)}</p>`).join("")
      + phaseLines(w).map((p) => `<section data-phase="${p.phase}"><h3${p.now ? ' class="now"' : ""}>${esc(p.title)}</h3>${p.lines.map((l) => `<p>${esc(l)}</p>`).join("")}</section>`).join("");
  };
  const open = () => {
    if (dlg.open) return;
    dlg.showModal();
    ownDialog(true); // card-tied things hide while it is open
    render();
  };
  dlg.addEventListener("close", () => ownDialog(false));
  root.querySelector("button").addEventListener("click", () => dlg.close());
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  render();
  return {
    update: render,
    close: () => { if (dlg.open) dlg.close(); },
  };
}

// The card's code, handed to the shell: { mount, pure } (pure: for the unit tests).
const TODAY_API = { mount, pure: { whatsOn, phaseLines, summaryText, partText, whenText, aboutLines, pendingText, setupText, todayMode, TODAY_TEXT } };
return TODAY_API;
} // end of the today card's own code
}
