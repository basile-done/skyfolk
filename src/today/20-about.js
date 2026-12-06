// ---------------------------------------------------------------- the about files (pure)
// "About today" from the shows' about files (docs/DECISIONS.md, "The 'what's
// on today' card"; dev/SEASONS.md, "The about file"), which the core loads
// when the dialog opens (ABOUT, card/41-about.js). got(id) → the show's
// about data, or null (not here yet, or failed).
//
// The cells of a day: small (the night before dawn), dawn, morning,
// afternoon, dusk and night (the evening).
const ABOUT_CELLS = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ownKey = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
const sameScene = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Does a match field fit x? Left out: always; a number; [from, to].
const aboutFits = (v, x) => v === undefined || (Array.isArray(v) ? x >= v[0] && x <= v[1] : x === v);
// The entry of an about file's days for a beat ({ part, dayIndex,
// daysToDay, daysFromDay }) in the year y: the first whose match fits, or
// null. An everyday show (b null) has no date: its first entry.
function aboutDay(data, b, y) {
  const days = (data && data.days) || [];
  if (!b) return days[0] || null;
  for (const d of days) {
    const m = (d && d.match) || {};
    if (m.part !== undefined && m.part !== b.part) continue;
    if (m.day !== undefined && (b.part !== "day" || !aboutFits(m.day, b.dayIndex))) continue;
    if (m.toDay !== undefined && (b.part !== "lead" || !aboutFits(m.toDay, b.daysToDay))) continue;
    if (m.fromDay !== undefined && (b.part !== "after" || !aboutFits(m.fromDay, b.daysFromDay))) continue;
    if (m.year !== undefined && (m.year === "even") !== (y % 2 === 0)) continue;
    return d;
  }
  return null;
}
// An entry's scene for each cell: a scene name, a list of them (the first
// opens, the others follow), null (nothing plays then) or undefined (not
// said). all sets every cell; small left out is the same as night.
function aboutCells(d) {
  const ph = (d && d.phases) || {}, at = (k) => (ownKey(ph, k) ? ph[k] : ownKey(ph, "all") ? ph.all : undefined), out = {};
  for (const k of ABOUT_CELLS) out[k] = at(k);
  if (!ownKey(ph, "small")) out.small = out.night;
  return out;
}
// The cell now, from the phase and whether the sun is rising.
const aboutNowCell = (now) => (now.phase === "night" && now.rising === true ? "small" : now.phase || null);
// The cells of a beat that play (phases: its part's phases, or null for
// all; small counts as night), in the day's order, neighbours that play the
// same scene merged → [{ cells, value, now }]. fold: the entry left small
// out, so the small hours are night's (one Night at the end); else before
// dawn stands first, on its own unless dawn plays the same.
function aboutGroups(cells, phases, nowCell, fold) {
  const list = ABOUT_CELLS.filter((c) => cells[c] !== undefined && !(c === "small" && fold) && (!phases || phases.includes(c === "small" ? "night" : c)));
  const now = nowCell === "small" && fold ? "night" : nowCell, groups = [];
  for (const c of list) {
    const g = groups[groups.length - 1];
    if (g && sameScene(g.value, cells[c])) g.cells.push(c);
    else groups.push({ cells: [c], value: cells[c] });
  }
  return groups.map((g) => ({ ...g, now: g.cells.includes(now) ? now : null }));
}
// A group's heading: "Before dawn and at dawn", "Morning, afternoon, dusk
// and night (now)".
function cellsTitle(cells, now) {
  const words = cells.map((c, i) => {
    const w = tt(c === "dawn" && cells[i - 1] === "small" ? "cell.atDawn" : `cell.${c}`);
    return c === now ? tt("now", { phase: w }) : w;
  });
  const s = andOf(words);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
// The paragraphs of each group: a scene's text once, at its first group; a
// scene told already is one short line naming the heading it is under.
function groupTexts(groups, scenes = {}) {
  const told = new Map();
  return groups.map((g) => {
    if (g.value === null) return [tt("about.nothing")];
    const out = [], ks = [].concat(g.value).filter((k) => ownKey(scenes, k)), head = `“${cellsTitle(g.cells, null)}”`;
    let refs = [];
    const flush = (end) => {
      if (refs.length) out.push(tt(out.length ? "again.then" : end ? "again" : "again.first", { where: andOf(refs) }));
      refs = [];
    };
    for (const k of ks) {
      if (told.has(k)) { if (!refs.includes(told.get(k))) refs.push(told.get(k)); continue; }
      flush(false);
      out.push(scenes[k]);
      told.set(k, head);
    }
    flush(true);
    return out;
  });
}
// The about file's sentence for the weather now: its weather family's, else
// its feel band's, else "". An entry's own weather wins over the file's,
// key by key.
const aboutWeather = (data, now, entry) => {
  const w = { ...((data && data.weather) || {}), ...((entry && entry.weather) || {}) };
  return (ownKey(w, now.family) && w[now.family]) || (ownKey(w, now.band) && w[now.band]) || "";
};
// The shows whose about files the dialog asks for on this day: those due
// (taking turns) and those hidden behind them; on a day without a holiday,
// the everyday shows switched on. Each once.
const aboutIds = (w) => [...new Set((w.shows.length ? [...w.shows, ...w.hidden] : w.everyday).map((s) => s.id))];
// The sources of the shows shown: [{ publisher, title, url }], one per
// publisher (the first with an https url gives the link).
function aboutSources(datas) {
  const out = new Map();
  for (const d of datas) for (const s of (d && d.sources) || []) {
    if (!s || typeof s.publisher !== "string") continue;
    const had = out.get(s.publisher), url = typeof s.url === "string" && /^https:\/\//.test(s.url) ? s.url : "";
    if (!had || (!had.url && url)) out.set(s.publisher, { publisher: s.publisher, title: typeof s.title === "string" ? s.title : "", url });
  }
  return [...out.values()];
}
// What "About today" says → { full, shows, hidden, sources }: full when the
// file of some show shown is here (the long view); shows: one block per
// holiday due, or on a day without one per everyday show switched on: [{ id,
// name, file (its file is here), summary, where, title, plays (without its
// file: the part and phases line), groups: [{ cells, now, title, texts }] or
// null, weather (the line under the phase now, or "") }]; hidden: [{ id,
// name, part, summary }].
function aboutView(w, got) {
  const y = DAY.ymd(w.day)[0], nowCell = aboutNowCell(w.now), wx = weatherLine(w.now), free = !w.shows.length;
  const shows = (free ? w.everyday : w.shows).map((b) => {
    const d = got(b.id), entry = d && aboutDay(d, free ? null : b, y);
    const gs = entry ? aboutGroups(aboutCells(entry), b.phases, nowCell, !ownKey(entry.phases, "small")) : null;
    const texts = gs && groupTexts(gs, d.scenes);
    const plays = free ? "" : `${tt("plays", { show: b.name, part: partText(b) })}${b.phases ? ` ${tt("notThen", { show: b.name, phases: andOf(b.phases) })}.` : ""}`;
    return {
      id: b.id, name: b.name, file: !!d, summary: (d && d.summary) || "", where: d && !free ? partText(b, true) : "", title: (entry && entry.title) || "", plays: d ? "" : plays,
      groups: gs && gs.map((g, i) => ({ cells: g.cells, now: !!g.now, title: cellsTitle(g.cells, g.now), texts: texts[i] })),
      weather: wx && [wx, d ? aboutWeather(d, w.now, entry) : ""].filter(Boolean).join(" "),
    };
  });
  const hidden = free ? [] : w.hidden.map((s) => ({ id: s.id, name: s.name, part: s.part, summary: (got(s.id) || {}).summary || "" }));
  return { full: shows.some((s) => s.file), shows, hidden, sources: aboutSources([...shows, ...hidden].map((s) => got(s.id))) };
}
// The closing note: where to choose the shows (ro: todayMode).
const footText = (ro) => tt(ro ? `foot.${roKey(ro)}` : "foot");
// The long view as HTML (view: aboutView's, full).
function aboutHtml(view, w) {
  const p = (t, cls) => (t ? `<p${cls ? ` class="${cls}"` : ""}>${esc(t)}</p>` : "");
  let h = `<div class="ab"><h3>${esc(tt("about"))}</h3>${w.shows.length ? "" : p(tt("free"))}`;
  if (w.turns) h += p(tt("turns", { list: andOf(view.shows.map((s) => s.name)) }));
  for (const s of view.shows) {
    const at = s.title ? (s.where ? `${s.where}. ${s.title}` : s.title) : s.where;
    h += `<section class="show" data-show="${esc(s.id)}"><p><b>${esc(s.name)}.</b>${s.summary ? ` ${esc(s.summary)}` : ""}</p>${at ? `<p class="where"><b>${esc(at)}</b></p>` : ""}${p(s.plays)}`;
    for (const g of s.groups || []) h += `<section data-cells="${g.cells.join(" ")}"><h4${g.now ? ' class="now"' : ""}>${esc(g.title)}</h4>${g.texts.map((t) => p(t)).join("")}${g.now ? p(s.weather, "wx") : ""}</section>`;
    if (!(s.groups || []).some((g) => g.now)) h += p(s.weather, "wx");
    h += "</section>";
  }
  const ph = w.phases.find((x) => x.now);
  if (!w.shows.length && ph && w.now.family && ph.everyday.length) h += p(ph.fits ? tt("fitsNow", { show: ph.fits.name }) : tt("fitsNot"));
  if (view.hidden.length) h += p(hiddenText(view.hidden)) + view.hidden.map((b) => (b.summary ? `<p><b>${esc(b.name)}.</b> ${esc(b.summary)}</p>` : "")).join("");
  return `${h}</div>`;
}
// The sources line, above the closing note: each publisher a link when it
// has a url (a new tab; a link the user follows, not a request of the card).
const sourcesHtml = (list) => (list.length ? `<p class="src">${esc(tt("sources"))} ${list.map((s) => (s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"${s.title ? ` title="${esc(s.title)}"` : ""}>${esc(s.publisher)}</a>` : esc(s.publisher))).join(", ")}</p>` : "");
