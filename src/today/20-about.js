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
// daysToDay, daysFromDay, which }) in the year y: the first whose match fits, or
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
    if (m.which !== undefined && !aboutFits(m.which, b.which)) continue;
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
// The headings of a beat (phases: its part's phases, or null for all;
// small counts as night): each scene once, under every cell that plays it,
// in the order of the cell it first plays in, then of its place in that
// cell's list; neighbours with the same cells share a heading. → [{ cells,
// value: [scene] or null (the cell now plays nothing), now: the cell now
// when the heading is marked, else null }]. fold: the entry left small out,
// so the small hours are night's; else before dawn stands first. noon: the
// entry's scene of the hour after solar noon, and whether it is that hour
// (now.noon): then only its heading is marked, else not its own.
function aboutGroups(cells, phases, nowCell, fold, noon = null, atNoon = false) {
  const list = ABOUT_CELLS.filter((c) => cells[c] !== undefined && !(c === "small" && fold) && (!phases || phases.includes(c === "small" ? "night" : c)));
  const now = nowCell === "small" && fold ? "night" : nowCell, by = new Map(), out = [];
  for (const c of list) {
    if (cells[c] === null) { if (c === now) out.push({ cells: [c], value: null }); continue; }
    for (const k of [].concat(cells[c])) {
      if (!by.has(k)) { by.set(k, { cells: [], value: [k] }); out.push(by.get(k)); }
      if (!by.get(k).cells.includes(c)) by.get(k).cells.push(c);
    }
  }
  const groups = [];
  for (const g of out) {
    const last = groups[groups.length - 1];
    if (last && last.value && g.value && sameScene(last.cells, g.cells)) last.value.push(...g.value);
    else groups.push(g);
  }
  const nowList = now && list.includes(now) ? [].concat(cells[now] || []) : [];
  const hasNoon = (g) => !!g.value && g.value.includes(noon);
  const noonOn = !!noon && atNoon && groups.some(hasNoon), noonOff = !!noon && !atNoon && nowList.includes(noon) && nowList.some((k) => k !== noon);
  return groups.map((g) => ({ ...g, now: (noonOn ? hasNoon(g) : g.cells.includes(now) && !(noonOff && hasNoon(g) && g.value.length === 1)) ? now : null }));
}
// A heading: "Before dawn and at dawn", "Before dawn, dawn and morning",
// "Morning, afternoon, dusk and night (now)". now: the cell marked (the
// whole heading when it is not among them: the noon hour's scene).
function cellsTitle(cells, now) {
  const words = cells.map((c) => {
    const w = tt(c === "dawn" && cells.length === 2 && cells[0] === "small" ? "cell.atDawn" : `cell.${c}`);
    return c === now ? tt("now", { phase: w }) : w;
  });
  let s = andOf(words);
  if (now && !cells.includes(now)) s = tt("now", { phase: s });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
// The paragraphs of each heading: its scenes' texts, or "Nothing plays then."
const groupTexts = (groups, scenes = {}) => groups.map((g) => (g.value === null ? [tt("about.nothing")] : g.value.filter((k) => ownKey(scenes, k)).map((k) => scenes[k])));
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
// What "About today" says → { full, shows, hidden, sources, weather }: full
// when the file of some show shown is here (the long view); shows: one
// block per holiday due, or on a day without one per everyday show switched
// on: [{ id, name, file (its file is here), summary, where, title, plays
// (without its file: the part and phases line), groups: [{ cells, now,
// title, texts }] or null, weather (its sentence for the weather now, or
// "") }]; hidden: [{ id, name, part, summary }]; weather: the line of the
// weather now, once for the dialog (or "").
function aboutView(w, got) {
  const y = DAY.ymd(w.day)[0], nowCell = aboutNowCell(w.now), wx = weatherLine(w.now), free = !w.shows.length;
  const shows = (free ? w.everyday : w.shows).map((b) => {
    const d = got(b.id), entry = d && aboutDay(d, free ? null : b, y);
    const gs = entry ? aboutGroups(aboutCells(entry), b.phases, nowCell, !ownKey(entry.phases, "small"), entry.noon || null, w.now.noon === true) : null;
    const texts = gs && groupTexts(gs, d.scenes);
    const plays = free ? "" : `${tt("plays", { show: b.name, part: partText(b) })}${b.phases ? ` ${tt("notThen", { show: b.name, phases: andOf(b.phases) })}.` : ""}`;
    return {
      id: b.id, name: b.name, file: !!d, summary: (d && d.summary) || "", where: d && !free ? partText(b, true) : "", title: (entry && entry.title) || "", plays: d ? "" : plays,
      groups: gs && gs.map((g, i) => ({ cells: g.cells, now: !!g.now, title: cellsTitle(g.cells, g.now), texts: texts[i] })),
      weather: wx && d ? aboutWeather(d, w.now, entry) : "",
    };
  });
  const hidden = free ? [] : w.hidden.map((s) => ({ id: s.id, name: s.name, part: s.part, summary: (got(s.id) || {}).summary || "" }));
  return { full: shows.some((s) => s.file), shows, hidden, sources: aboutSources([...shows, ...hidden].map((s) => got(s.id))), weather: wx };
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
    for (const g of s.groups || []) h += `<section data-cells="${g.cells.join(" ")}"><h4${g.now ? ' class="now"' : ""}>${esc(g.title)}</h4>${g.texts.map((t) => p(t)).join("")}</section>`;
    h += "</section>";
  }
  // the weather now once, after the blocks: with one show its sentence
  // follows on the line; with several, each show's under the line, named
  const one = view.shows.length === 1;
  if (view.weather) h += p(one ? [view.weather, view.shows[0].weather].filter(Boolean).join(" ") : view.weather, "wx") + (one ? "" : view.shows.map((s) => (s.weather ? `<p class="wx"><b>${esc(s.name)}.</b> ${esc(s.weather)}</p>` : "")).join(""));
  const ph = w.phases.find((x) => x.now);
  if (!w.shows.length && ph && w.now.family && ph.everyday.length) h += p(ph.fits ? tt("fitsNow", { show: ph.fits.name }) : tt("fitsNot"));
  if (view.hidden.length) h += p(hiddenText(view.hidden)) + view.hidden.map((b) => (b.summary ? `<p><b>${esc(b.name)}.</b> ${esc(b.summary)}</p>` : "")).join("");
  return `${h}</div>`;
}
// The sources line, above the closing note: each publisher a link when it
// has a url (a new tab; a link the user follows, not a request of the card).
const sourcesHtml = (list) => (list.length ? `<p class="src">${esc(tt("sources"))} ${list.map((s) => (s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"${s.title ? ` title="${esc(s.title)}"` : ""}>${esc(s.publisher)}</a>` : esc(s.publisher))).join(", ")}</p>` : "");
