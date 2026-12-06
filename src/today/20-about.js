// ---------------------------------------------------------------- the about files (pure)
// "About today" from a show's about file (docs/DECISIONS.md, "The 'what's
// on today' card"; dev/SEASONS.md, "The about file"): the core loads the
// file when the dialog opens (ABOUT, card/41-about.js); these functions turn
// it into what the dialog says. got(id) → the show's about data, or null
// (no file, not here yet, or failed: the short view stays for that show).
//
// The cells of a day: small (the night before dawn: the phase night while
// the sun is rising), dawn, morning, afternoon, dusk and night (the evening).
const ABOUT_CELLS = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ownKey = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
const sameScene = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Does a match field fit x? Left out: always; a number; [from, to].
const aboutFits = (v, x) => v === undefined || (Array.isArray(v) ? x >= v[0] && x <= v[1] : x === v);
// The entry of an about file's days for a beat ({ part, dayIndex,
// daysToDay, daysFromDay }) in the year y: the first whose match fits, or
// null. day is the day within the main days (from 0), toDay the days
// before the day (lead-up), fromDay the days after it (afterglow), year
// "even" or "odd".
function aboutDay(data, b, y) {
  for (const d of (data && data.days) || []) {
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
// all; small counts as night), merged where they play the same scene, in
// the day's order → [{ cells, value, now }]. Before dawn stands apart from
// night only when they differ; then the small hours count as night.
function aboutGroups(cells, phases, nowCell) {
  const keep = ABOUT_CELLS.filter((c) => cells[c] !== undefined && (!phases || phases.includes(c === "small" ? "night" : c)));
  const list = keep.filter((c) => !(c === "small" && keep.includes("night") && sameScene(cells.small, cells.night)));
  const now = nowCell === "small" && !list.includes("small") ? "night" : nowCell, groups = [];
  for (const c of list) {
    const g = groups.find((x) => sameScene(x.value, cells[c]));
    if (g) g.cells.push(c);
    else groups.push({ cells: [c], value: cells[c] });
  }
  return groups.map((g) => ({ ...g, now: g.cells.includes(now) }));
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
// Where today sits in a show: "Today, day 8 of 9".
function aboutWhere(b) {
  if (b.part === "lead") return b.daysToDay === 1 ? tt("where.lead1") : tt("where.lead", { n: b.daysToDay });
  if (b.part === "after") return b.daysFromDay === 1 ? tt("where.after1") : tt("where.after", { n: b.daysFromDay });
  return b.partDays > 1 ? tt("where.dayOf", { i: b.dayIndex + 1, n: b.partDays }) : tt("where.day");
}
// The about file's sentence for the weather now: its weather family's, else
// its feel band's, else "".
const aboutWeather = (data, now) => {
  const w = (data && data.weather) || {};
  return (ownKey(w, now.family) && w[now.family]) || (ownKey(w, now.band) && w[now.band]) || "";
};
// The shows whose about files the dialog asks for on this day: those due
// (taking turns) and those hidden behind them; on a day without a holiday,
// the everyday shows switched on. Each once.
const aboutIds = (w) => [...new Set((w.shows.length ? [...w.shows, ...w.hidden] : w.everyday).map((s) => s.id))];
// What "About today" says → { full, shows, hidden }: full when some show
// due has its file here (the long view); shows: [{ id, name, summary,
// where, title, groups: [{ title, now, texts }] or null (no file: name,
// summary and where only), weather (the line under the phase now, or "") }];
// hidden: [{ id, name, summary }]. A show without its file has its short
// `about` for a summary.
function aboutView(w, got) {
  const y = DAY.ymd(w.day)[0], nowCell = aboutNowCell(w.now);
  const summary = (s) => { const d = got(s.id); return (d && d.summary) || s.about || ""; };
  const wx = w.now.family ? tt("weatherNow", { family: tt(`family.${w.now.family}`), band: w.now.band }) : "";
  const shows = w.shows.map((b) => {
    const d = got(b.id), entry = d && aboutDay(d, b, y);
    const groups = entry ? aboutGroups(aboutCells(entry), b.phases, nowCell).map((g) => ({
      cells: g.cells, now: g.now, title: cellsTitle(g.cells, g.now ? (nowCell === "small" && !g.cells.includes("small") ? "night" : nowCell) : null),
      texts: g.value === null ? [tt("about.nothing")] : [].concat(g.value).map((k) => d.scenes && d.scenes[k]).filter(Boolean),
    })) : null;
    return { id: b.id, name: b.name, summary: summary(b), where: aboutWhere(b), title: (entry && entry.title) || "", groups, weather: wx && `${wx} ${aboutWeather(d, w.now) || tt("weatherHoliday")}` };
  });
  return { full: shows.some((s) => s.groups), shows, hidden: w.hidden.map((s) => ({ id: s.id, name: s.name, summary: summary(s) })) };
}
// The closing note: where to choose the shows (ro: todayMode).
const footText = (ro) => tt(ro && TODAY_TEXT[`foot.${ro}`] ? `foot.${ro}` : "foot");
// The long view as HTML (view: aboutView's, full).
function aboutHtml(view, w) {
  const p = (t, cls) => `<p${cls ? ` class="${cls}"` : ""}>${esc(t)}</p>`;
  let h = `<div class="ab"><h3>${esc(tt("about"))}</h3>`;
  if (w.turns) h += p(tt("turns", { list: andOf(view.shows.map((s) => s.name)) }));
  for (const s of view.shows) {
    h += `<section class="show" data-show="${esc(s.id)}"><p><b>${esc(s.name)}.</b> ${esc(s.summary)}</p><p class="where"><b>${esc(s.title ? `${s.where}. ${s.title}` : s.where)}</b></p>`;
    for (const g of s.groups || []) h += `<section data-cells="${g.cells.join(" ")}"><h4${g.now ? ' class="now"' : ""}>${esc(g.title)}</h4>${g.texts.map((t) => p(t)).join("")}${g.now && s.weather ? p(s.weather, "wx") : ""}</section>`;
    if (s.weather && !(s.groups || []).some((g) => g.now)) h += p(s.weather, "wx");
    h += "</section>";
  }
  if (view.hidden.length) h += p(tt("hidden", { list: andOf(view.hidden.map((b) => b.name)) })) + view.hidden.map((b) => `<p><b>${esc(b.name)}.</b> ${esc(b.summary)}</p>`).join("");
  return `${h}</div>`;
}
