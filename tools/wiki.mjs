// Writes wiki pages (GitHub Markdown) from one country's holiday research:
// one page for the calendar and one per holiday. With --home it writes the
// front page, a table of the calendars whose pages are in the folder. What a
// reader sees says "calendar", never "country", for a set of holidays
// (docs/DECISIONS.md, "Calendars, not countries").
//
//   node tools/wiki.mjs <holidays.json> <output folder> [corrections.json]
//
// Accepted corrections are in tools/wiki/corrections.json (tools/README.md,
// "Wiki pages"): each raises its page's version, and the page's box is ticked
// once the show has caught up with all of them.
//
// The wiki is about shows, present and possible (docs/DECISIONS.md, "The wiki"):
// a holiday that was decided against as a show (`no_show` in the wording file)
// gets no page, and an earlier page of it in the folder is deleted.
//
// A holiday with a show also gets what the "what's on today" card says about it
// (src/about/<id>.json): what plays on the dashboard, day by day.
//
// Of the research, only the public fields named in this file are read. Sensitivity notes,
// about.not_said, wording notes, evidence, the timeline, lengths, scores,
// and the skipped and unverified lists are never printed. Hand-written
// wording for a country is in tools/wiki/<country>.json. A text that still
// holds a research note stops the script, so it gets its wording there.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const [input, out, fixesFile = path.join(REPO, "tools", "wiki", "corrections.json")] = process.argv.slice(2);
if (!input || !out) { console.error("usage: node tools/wiki.mjs <holidays.json> <output folder>\n       node tools/wiki.mjs --home <folder with the pages>"); process.exit(2); }
if (input === "--home") { frontPage(out); process.exit(0); }
const data = JSON.parse(fs.readFileSync(input, "utf8"));
const { country } = data;
const cfgFile = path.join(REPO, "tools", "wiki", `${country.id}.json`);
const cfg = { when: {}, replace: [], no_gloss: [], no_why: {}, no_show: [], skip: {}, public_holiday: {}, allow: [], page: {}, show: {}, public_text: {}, summary: {}, source_title: {}, ...(fs.existsSync(cfgFile) ? JSON.parse(fs.readFileSync(cfgFile, "utf8")) : {}) };
// Entries (src/entries/): holidays that play another holiday's show.
const plays = new Map(fs.readdirSync(path.join(REPO, "src", "entries")).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(REPO, "src", "entries", f), "utf8"))).map((e) => [e.id, e.show]));
const shows = new Set([...fs.readdirSync(path.join(REPO, "src", "seasons")).map((f) => f.replace(/\.js$/, "")), ...plays.keys()]);
const sources = new Map(data.sources.map((s) => [s.id, s]));

const problems = [];
const corrections = JSON.parse(fs.readFileSync(fixesFile, "utf8"));
const showVersion = (id) => Number(fs.readFileSync(path.join(REPO, "src", "seasons", `${plays.get(id) ?? id}.js`), "utf8").match(/^\s*version:\s*(\d+)/m)?.[1] ?? 1);
const REPO_URL = "https://github.com/basile-done/skyfolk";
const issue = (n) => `[issue ${n}](${REPO_URL}/issues/${n})`;
// The corrections of one page, its version, and those its show still lacks.
function status(id) {
  const list = corrections[id] ?? [];
  for (const c of list) {
    if (!Number.isInteger(c.issue) || !c.what) problems.push(`corrections, ${id}: each needs an issue number and "what"`);
    if (!(c.show === null || c.show === "no change" || Number.isInteger(c.show))) problems.push(`corrections, ${id}, issue ${c.issue}: "show" is null, "no change" or the show's version`);
    if (Number.isInteger(c.show) && (!shows.has(id) || c.show > showVersion(id))) problems.push(`corrections, ${id}, issue ${c.issue}: the show has no version ${c.show}`);
  }
  return { list, version: list.length + 1, due: shows.has(id) ? list.filter((c) => c.show === null) : [] };
}
const NOTE = /\bs\d{1,4}\b|\b(the|a|this) (show|card)\b|sample dates?|pages? read\b|not found|not sourced|nothing sourced|maintainer|researcher|not drawn|completion pass|\bthe rule\b/i;
const usedFixes = new Set();
function text(t, where) {
  // "(s12, s40)", "(after 1945, s20)", "(s221, one source)": the numbers go,
  // the page has its own.
  let r = String(t).trim().replace(/\(s\d+(?:, s\d+)*(?:, )?/g, "(").replace(/(?:[,;] ?s\d+)+(?=[,;)])/g, "").replace(/ ?\(\)/g, "").replace(/,? s\d+(?:, s\d+)*$/, "");
  cfg.replace.forEach((f, i) => { if (where.startsWith(`${f.id}/`) && r.includes(f.from)) { r = r.replace(f.from, f.to); usedFixes.add(i); } });
  if (NOTE.test(r) && !cfg.allow.includes(where)) problems.push(`${where}: research note in "${r}"`);
  return r.replace(/([*_`<>|[\]])/g, "\\$1");
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const cc = country.iso.toLowerCase();
const showId = (h) => cfg.show[h.id] ?? (h.id.endsWith(`-${cc}`) ? h.id : `${h.id}-${cc}`);
const home = country.name.replace(/ /g, "-");
const page = (h) => `${home}-${cfg.page[h.id] ?? h.names.public.replace(/đ/g, "dj").replace(/Đ/g, "Dj").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
const where = (h) => {
  const label = h.region_label?.length ? h.region_label.join(", ") : "nationwide";
  const lives = h.lives_in && h.lives_in.length < 60;
  return cap(text(lives ? `${h.lives_in} (${label})` : label === country.name ? "nationwide" : label, `${h.id}/where`));
};

const D = (iso, add = 0) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + add); return d; };
const fmt = (d, o) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(d);
const span = (iso, days, wd) => {
  const o = { ...(wd ? { weekday: "long" } : {}), day: "numeric", month: "long" };
  if (days < 2) return fmt(D(iso), o);
  const [a, b] = [D(iso), D(iso, days - 1)];
  return `${!wd && a.getUTCMonth() === b.getUTCMonth() ? a.getUTCDate() : fmt(a, o)} to ${fmt(b, o)}`;
};

// The main days of one year. Several weekdays before a date (the Sundays of
// Advent) are a week apart, from the first.
const dates = (h, iso, wd) => (h.date.rule.type === "weekdays_before"
  ? h.date.rule.nths.map((_, i) => fmt(D(iso, 7 * i), { ...(wd && !i ? { weekday: "long" } : {}), day: "numeric", month: "long" })).join(", ")
  : span(iso, h.date.rule.days ?? 1, wd));

// A reason needs two independent publishers; with one, the custom is
// described and not explained.
const independent = (ids) => new Set(ids.map((i) => sources.get(i)).filter((s) => s && s.counts !== false && !s.derived_from).map((s) => s.publisher)).size;

const q = (s) => encodeURIComponent(s).replace(/\(/g, "%28").replace(/\)/g, "%29");

function holiday(h) {
  const cited = [];
  const cite = (ids) => {
    // A page seen only in a search result was not read: it is not cited.
    const n = [...new Set(ids)].filter((id) => sources.get(id)?.read !== "S").map((id) => {
      if (!sources.has(id)) problems.push(`${h.id}: unknown source ${id}`);
      if (!cited.includes(id)) cited.push(id);
      return cited.indexOf(id) + 1;
    }).sort((a, b) => a - b);
    return n.length ? ` <sup>${n.join(", ")}</sup>` : "";
  };
  // A source of the show's own text: the research's entry for the same
  // address when there is one, else a source of its own.
  const citeUrl = (list) => cite(list.map((s) => {
    const known = [...sources.values()].find((x) => (s.url ? x.url === s.url : x.publisher === s.publisher && x.title === s.title));
    if (known) return known.id;
    const id = `about:${s.url ?? [s.publisher, s.title].filter(Boolean).join(": ")}`;
    sources.set(id, { id, title: s.title ?? s.publisher, publisher: s.publisher, url: s.url ?? "" });
    return id;
  }));
  const L = [];
  const has = shows.has(showId(h));
  L.push(`# ${text(h.names.public, `${h.id}/name`)}`, "", `**${text(h.names.english, `${h.id}/english`)}** · [${country.name}](${home})`, "");
  L.push(text(cfg.summary[h.id] ?? h.about.summary, `${h.id}/summary`) + cite(h.about.sources), "");
  L.push("| | |", "|---|---|");
  L.push(`| **When** | ${text(cfg.when[h.id] ?? h.date.text, `${h.id}/when`)}${cite(h.date.sources)} |`);
  L.push(`| **Where** | ${where(h)} |`);
  const off = cfg.public_holiday[h.id] ?? h.public_holiday;
  L.push(`| **Public holiday** | ${off === true ? (h.scope === "regional" ? "Yes, locally" : "Yes") : off === "some_regions" ? "In some regions" : off === "optional" ? "Optional" : typeof off === "string" ? text(off, `${h.id}/public_holiday`) : "No"} |`);
  if (h.greeting) L.push(`| **Greeting** | ${text(h.greeting.text, `${h.id}/greeting`)} |`);
  const st = status(showId(h));
  L.push(`| **Skyfolk show** | ${has ? `\`${showId(h)}\`${plays.has(showId(h)) ? `, plays \`${plays.get(showId(h))}\`` : ""}, version ${showVersion(showId(h))}` : "Not yet"} |`);
  if (has) L.push(`| **Show up to date** | ${st.due.length ? `☐ Correction not in the show yet: ${st.due.map((c) => issue(c.issue)).join(", ")}` : st.list.length ? "☑ All corrections are in" : "☑ No corrections waiting"} |`);
  L.push(`| **Page version** | ${st.version} |`, "");

  L.push("## Customs", "");
  for (const a of h.actions.filter((a) => !(`${h.id}/${a.id}` in cfg.skip))) {
    const at = `${h.id}/${a.id}`;
    let t = text(cfg.public_text[at] ?? a.public_text, at);
    if (a.support !== "two" && !/\bone (source|publisher)\b/i.test(t)) t = `One source says: ${t}`;
    // The text was written to follow a scene ("This is Luilak: before dawn…").
    t = t.replace(/^(?:This is|These are) [^:.]{1,60}: (.)/, (_, c) => c.toUpperCase());
    let head = "";
    if (a.local_name) {
      const gloss = cfg.no_gloss.includes(at) || !a.local_name.gloss ? "" : text(a.local_name.gloss.replace(/^"([^"]*)"$/, "$1").replace(/[()]/g, ""), at);
      const term = text(a.local_name.term, at);
      if (term) head = `**${cap(term)}**${gloss ? ` (${gloss})` : ""}. `;
    }
    L.push(`- ${head}${t}${cite(a.sources)}`);
    if (a.why && !(at in cfg.no_why) && a.support === "two" && independent(a.why_sources) >= 2) L.push(`  <br>*Why:* ${text(a.why, `${at}/why`)}${cite(a.why_sources)}`);
  }
  L.push("");

  if (has) L.push(...onDashboard(showId(h), citeUrl));

  const names = [
    ...h.about.day_names.map((n) => [n.local ?? n.name ?? n.gloss, n.local || n.name ? n.gloss : "", n.sources]),
    ...h.names.also.map((n) => (typeof n === "string" ? { name: n } : n)).filter((n) => !h.about.day_names.some((d) => (d.local ?? d.name ?? d.gloss ?? "").toLowerCase().split(/ \(|\)/).some((p) => p === n.name.toLowerCase()))).map((n) => [n.name, n.where, n.sources, true]),
  ].filter(([n]) => !(`${h.id}/names/${n}` in cfg.skip)).filter(([n]) => n && n !== h.names.public || h.about.day_names.length > 1);
  if (names.length) {
    L.push("## Names", "");
    for (const [n, g, s, other] of names) {
      const note = text(g ?? "", `${h.id}/names`).replace(/^nationwide( |$)/, "").replace(/^\((.*)\)$/, "$1").replace(/ \((.*)\)$/, ", $1");
      L.push(`- **${text(n, `${h.id}/names`)}**${!note ? "" : other ? ` (${note})` : `: ${note}`}${cite(s ?? [])}`);
    }
    L.push("");
  }

  const y = Object.entries(h.date.sample_dates);
  // A plain fixed date needs no calendar; every other date worked out from
  // its rule alone is marked.
  const calc = (v) => h.date.rule.type !== "fixed" && !/^(s\d+(, )?)+$|^published$/.test(v.checked);
  L.push("## Dates", "", "| Year | Date |", "|---|---|");
  for (const [yr, v] of y) L.push(`| ${yr} | ${dates(h, v.date, true)}${calc(v) ? " \\*" : ""} |`);
  L.push("");
  if (h.date.rule.starts_evening_before) L.push("It begins on the evening before the first date.", "");
  if (y.some(([, v]) => calc(v))) L.push("\\* Calculated from the rule, not checked against a published calendar.", "");
  const calendars = [...new Set(y.filter(([, v]) => !calc(v)).flatMap(([, v]) => `${v.checked} ${v.source ?? ""}`.match(/\bs\d+\b/g) ?? []))];
  if (calendars.length) L.push(`${y.some(([, v]) => calc(v)) ? "The other dates are" : "Dates"} checked against a published calendar or programme.${cite(calendars)}`, "");

  if (st.list.length) {
    L.push("## Corrections", "");
    st.list.forEach((c, i) => L.push(`- ${!has ? "" : c.show === null ? "☐ " : "☑ "}**Page version ${i + 2}**: ${text(c.what, `${h.id}/correction`)} (${issue(c.issue)})${!has ? "" : c.show === null ? ". Not in the show yet." : c.show === "no change" ? ". The show needed no change." : `. In the show since its version ${c.show}.`}`));
    L.push("");
  }
  L.push("## Sources", "");
  cited.forEach((id, i) => {
    const s = sources.get(id);
    const title = (cfg.source_title[id] ?? s.title).replace(/([*_`<>|[\]])/g, "\\$1");
    const link = /^https?:\/\//.test(s.url ?? "");
    L.push(`${i + 1}. ${s.publisher}: ${s.reread_failed ? `${title} (page no longer available)` : !link ? title : `[${title}](${s.url.replace(/\(/g, "%28").replace(/\)/g, "%29")})`}`);
  });
  L.push("", "---", "", `*In our own words, from the sources above. Something wrong or missing? [Suggest a correction](${REPO_URL}/issues/new?template=holiday_correction.yml&title=${q(`${h.names.public}: `)}&page=${q(`${country.name}: ${h.names.public}`)}). This page is written by a script, so changes made here by hand are lost.*`, "");
  return L.join("\n");
}

const PHASES = [["small", "before dawn"], ["dawn", "dawn"], ["morning", "morning"], ["afternoon", "afternoon"], ["dusk", "dusk"], ["night", "night"]];
const WEATHER = { partly: "partly cloudy", exceptional: "exceptional weather" };
const and = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : l[0]);
const plain = (t) => t.replace(/([*_`<>|[\]])/g, "\\$1");
function onDashboard(id, citeUrl) {
  const a = JSON.parse(fs.readFileSync(path.join(REPO, "src", "about", `${id}.json`), "utf8"));
  const L = ["## On your dashboard", "", `What the show plays on the cards, in the words of the "what's on today" card.${citeUrl(a.sources ?? [])}`, ""];
  // A day the card gives no title is named here, when there is more than one.
  const nth = (n) => ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][n] ?? `${n + 1}th`;
  const unnamed = ({ part, day }) => (part === "lead" ? "The days before" : part === "after" ? "The days after"
    : Array.isArray(day) ? `The ${nth(day[0])} to the ${nth(day[1])} day` : `The ${nth(day ?? 0)} day`);
  if (a.days.length > 1) for (const d of a.days) d.title ??= unnamed(d.match);
  // Neighbouring days with one title are one day here.
  const days = [];
  for (const d of a.days) {
    const last = days.at(-1);
    const day = last && d.title && last.title === d.title ? last : (days.push({ title: d.title, scenes: new Map() }), days.at(-1));
    for (const [p] of PHASES) {
      const own = p === "small" && !("small" in d.phases) ? "night" : p;
      const v = own in d.phases ? d.phases[own] : d.phases.all;
      for (const s of v ? [v].flat() : []) day.scenes.set(s, (day.scenes.get(s) ?? new Set()).add(p));
    }
  }
  const told = new Map();
  for (const d of days) {
    if (d.title) L.push(`### ${plain(d.title)}`, "");
    const order = (ps) => PHASES.findIndex(([p]) => ps.has(p));
    // A scene told under an earlier day is not told again: the day points there,
    // once for each earlier day.
    const lines = [];
    for (const [s, ps] of [...d.scenes].sort((x, y) => order(x[1]) - order(y[1]))) {
      if (!told.has(s)) { told.set(s, d.title ?? ""); lines.push({ ps, says: plain(a.scenes[s]) }); continue; }
      const from = told.get(s);
      const same = lines.find((l) => l.from === from);
      if (same) for (const p of ps) same.ps.add(p);
      else lines.push({ ps: new Set(ps), from, says: `The same as under "${plain(from)}".` });
    }
    for (const { ps, says } of lines) {
      const names = PHASES.filter(([p]) => ps.has(p)).map(([, n]) => n);
      L.push(`- **${names.length === PHASES.length ? "All day and night" : cap(and(names))}.** ${says}`);
    }
    L.push("");
  }
  const weather = new Map();
  const add = (w, title) => {
    for (const [k, line] of Object.entries(w ?? {})) {
      const key = `${title ?? ""}|${line}`;
      if (!weather.has(key)) weather.set(key, { title, line, on: [] });
      weather.get(key).on.push(WEATHER[k] ?? k);
    }
  };
  add(a.weather);
  for (const d of a.days) add(d.weather, d.title);
  if (weather.size) L.push("### When the weather changes", "", ...[...weather.values()].map((w) => `- **${cap(and(w.on))}${w.title ? ` (${plain(w.title)})` : ""}.** ${plain(w.line)}`), "");
  return L;
}

// The front page, from the first lines of the calendars' own pages.
function frontPage(dir) {
  const rows = [];
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
    const m = fs.readFileSync(path.join(dir, f), "utf8").match(/^# (.+)\n\nThis calendar has (\d+) holidays that have a Skyfolk show or could get one\. (?:(\d+) of them have one now|None has one yet)/);
    if (m) rows.push(`| [${m[1]}](${f.slice(0, -3)}) | ${m[2]} | ${m[3] ?? 0} |`);
  }
  if (!rows.length) { console.error(`No calendar pages in ${dir}`); process.exit(1); }
  fs.writeFileSync(path.join(dir, "Home.md"), ["# Skyfolk's shows, holiday by holiday", "", "The holidays that have a Skyfolk show, and those that could get one. Each page has what a show is built from: the customs and the reasons for them, the local names, the dates for the next years and the sources. Where there is a show, the page also tells what plays on your dashboard.", "", "| Calendar | Holidays | With a show |", "|---|---|---|", ...rows, "", "Something wrong or missing? Every holiday page ends with a \"Suggest a correction\" link. The pages are written by a script, so changes made here by hand are lost.", ""].join("\n"));
  console.log(`Home.md with ${rows.length} calendars`);
}

function calendarPage(files) {
  const all = [...national, ...regional];
  const year = "2027";
  const made = all.filter((h) => shows.has(showId(h))).length;
  const table = (list) => ["| Holiday | " + year + " | Where | Show |", "|---|---|---|---|",
    ...[...list].sort((a, b) => a.date.sample_dates[year].date.localeCompare(b.date.sample_dates[year].date))
      .map((h) => `| [${text(h.names.public, `${h.id}/name`)}](${files.get(h)})<br>${text(h.names.english, `${h.id}/english`)} | ${dates(h, h.date.sample_dates[year].date)} | ${where(h)} | ${!shows.has(showId(h)) ? "–" : status(showId(h)).due.length ? "☐ update due" : "☑"} |`)];
  return [`# ${country.name}`, "", `This calendar has ${all.length} holidays that have a Skyfolk show or could get one. ${made ? `${made} of them have one now (☑: no correction is waiting for it; ☐: one is).` : "None has one yet."} Each page has the dates, what people do and why, and the sources a show is built from.`, "",
    ...(cfg.intro ? [text(cfg.intro, "calendar/intro"), ""] : []),
    "## Kept nationwide", "", ...table(national), "", "## Regional and community", "", ...table(regional), ""].join("\n");
}

const listed = [...data.national, ...data.regional];
for (const id of cfg.no_show) {
  const h = listed.find((h) => h.id === id);
  if (!h) problems.push(`tools/wiki/${country.id}.json: no_show names ${id}, which the research does not have`);
  else if (shows.has(showId(h))) problems.push(`tools/wiki/${country.id}.json: no_show names ${id}, which has a show`);
}
const [national, regional] = [data.national, data.regional].map((l) => l.filter((h) => !cfg.no_show.includes(h.id)));
const files = new Map();
for (const h of [...national, ...regional]) {
  const f = page(h);
  if ([...files.values()].includes(f)) problems.push(`two pages named ${f}`);
  files.set(h, f);
}
const pages = [[home, calendarPage(files)], ...[...files].map(([h, f]) => [f, holiday(h)])];
cfg.replace.forEach((f, i) => { if (!usedFixes.has(i) && !cfg.no_show.includes(f.id)) problems.push(`tools/wiki/${country.id}.json: "${f.from}" no longer occurs`); });
const ids = new Set([...files.keys()].map(showId));
for (const id of Object.keys(corrections)) if (id.endsWith(`-${cc}`) && !ids.has(id)) problems.push(`corrections: no page for ${id}`);
if (problems.length) { console.error(`Nothing written.\n${problems.join("\n")}`); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
for (const h of listed) if (cfg.no_show.includes(h.id) && !pages.some(([f]) => f === page(h))) fs.rmSync(path.join(out, `${page(h)}.md`), { force: true });
for (const [f, md] of pages) fs.writeFileSync(path.join(out, `${f}.md`), md);
console.log(`${pages.length} pages in ${out}`);
