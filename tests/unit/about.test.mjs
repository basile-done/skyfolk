// The about files (docs/DECISIONS.md, "About files"; dev/SEASONS.md, "The
// about file"): each src/about/<id>.json checked (its keys, lengths, plain
// text, sources, scenes named and used, every day and phase of the show's
// date rule covered) and held against the show's own code (the guard
// against drift); every show has one; the build of the files and the core's
// loader; and what the today card's dialog makes of them (matching, each
// scene once under all the phases it plays in, before dawn and night, the
// noon hour's scene, shows
// taking turns, shows hidden behind, everyday shows, the weather sentence
// and an entry's own, the sources line, the short view
// when a file is missing or of another version).
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { isDeepStrictEqual } from "node:util";
import os from "node:os";
import path from "node:path";
import { T } from "./env.mjs";
import { aboutFiles, aboutProblems, buildFiles, seasonFiles, entryFiles, ABOUT_PREFIX, ABOUT_RULES, ABOUT_SRC, ABOUT_WARN_KB, isAboutFile, isShowFile, isHelperFile } from "../../dev/build.mjs";

const { DAY, makeSeason, DATE, ABOUT } = T;
const api = await T.TODAY.load();
const P = api.pure;
const FILES = aboutFiles();
const BUILT = buildFiles(), BUILT_DEV = buildFiles({ dev: true, stamp: "+abc" });
// the shows and the entries (an entry's text is its own; its code is its show's)
const IDS = [...seasonFiles().map((s) => s.id), ...entryFiles().map((e) => e.id)];
const CELLS = [["small", "night", true], ["dawn", "dawn", true], ["morning", "morning", true], ["afternoon", "afternoon", false], ["dusk", "dusk", false], ["night", "night", false]];
const list = (v) => (v == null ? v : [].concat(v));

// Every beat a show's date rule gives in these years (an even and an odd
// year at least; four, so moving dates such as Easter fall differently):
// [{ n, y, beat }], one per part, day and year parity. An everyday show has
// no date: its beat is the core's for a weather moment (forcedBeat), on a
// day of an even and an odd year.
function beatsOf(s, years = [2027, 2028, 2029, 2030]) {
  const out = [], seen = new Set();
  if (s.kind === "weather") return years.slice(0, 2).map((y) => { const n = DAY.num(y, 1, 15); return { n, y, beat: T.forcedBeat(s, n) }; });
  for (const y of years) for (let n = DAY.num(y, 1, 1); n < DAY.num(y + 1, 1, 1); n++) {
    const [b] = T.resolveAll(n, [s]);
    if (!b) continue;
    const key = [b.part, b.dayIndex, b.daysToDay, b.daysFromDay, y % 2].join(",");
    if (!seen.has(key)) { seen.add(key); out.push({ n, y, beat: b }); }
  }
  return out;
}
// A show's context on a day and in a cell, as the card hands it (seasonCtx
// and the beat), in mild, clear weather.
const ctxOf = (n, b, phase, rising) => ({
  date: DAY.date(n), condition: "sunny", family: "clear", band: "mild", phase, phaseBy: "sun", rising, noon: false, wet: 0, temperature: 18, feelsLike: 18, dark: phase === "night",
  part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay,
  show: b.show, entry: b.entry, variant: b.variant, which: b.which,
});

// The guard against drift: which scenes the show's code plays in a context,
// under the about file's names. → { scenes, turns }: scenes as a list (the
// first opens, the others follow); turns: several sequences of a window
// were read (scenes that take turns, or that follow once the date remembers
// what played), so the text may give them in any order.
//
// The text's scenes are its own names, mapped to the code's scenes here.
// By default from the show's pure choices, called once: plan(ctx) with a
// `scene` (and an `opener`, which plays first), else sceneOf(ctx). Per show,
// from the code:
//   CALLS[id](ctx) → the calls of a window, [ctx, ...arguments] each: its
//     sequences (seqs), what the date remembers as scenes play (chain, or
//     the show's own marked), or the sun's noon hour.
//   RENAME[id] → { code scene: text scene }, where a text names a scene
//     otherwise, folds several code scenes into one or splits one by what
//     the plan says (a function of the plan and the context).
//   ADAPT[id](ctx) → the text's scenes, for a plan of another shape (no
//     `scene`, or the scene's beats in other fields): read from its fields.
//   HAND[id](ctx) → the same for a show without a pure plan or sceneOf
//     (NO_PLAN), mapped by hand from its play() and pure helpers.
// Every entry of ADAPT and HAND is a hand map: it repeats what the code
// does and must follow it when the code changes.
const I = (id) => T.season(id).internals || {};
const seqs = (n) => (ctx) => Array.from({ length: n }, (_, i) => [ctx, i]);
const steps = (n) => (ctx) => Array.from({ length: n }, (_, step) => [ctx, { step }]);
// A date that remembers what played, from fresh: each scene leaves
// done[scene] in the memory and the show plans again, until a scene leaves
// nothing new.
const chain = (id, done) => (ctx) => {
  const out = [];
  let st = {};
  for (let i = 0; i < 8; i++) {
    out.push([ctx, st]);
    const d = done[I(id).plan(ctx, st).scene];
    if (!d || Object.entries(d).every(([k, v]) => st[k] === v)) break;
    st = { ...st, ...d };
  }
  return out;
};
// The same with the show's own marked(st, scene), for n sequences.
const marking = (id, n) => (ctx) => {
  const { plan, marked } = I(id), out = [];
  let st = {};
  for (let i = 0; i < n; i++) { out.push([ctx, st]); st = marked(st, plan(ctx, st).scene); }
  return out;
};
const CALLS = Object.freeze({
  "a-festa-pt": seqs(2),
  "armindeni-ro": (ctx) => [[ctx, { laid: false }], [ctx, { laid: true, up: true }]],
  "bozic-rs": (ctx) => [[ctx, 0, null], [ctx, 1, { cut: true, lit: true }], [ctx, 2, { cut: true, lit: true }]],
  "dauwtrappen-nl": steps(3),
  // the noon hour (ctx.noon) starts at solar noon, when the sun stops rising: the afternoon;
  // (the file's day entry names the hour's scene: noon "hour")
  "dia-da-espiga-pt": (ctx) => (ctx.phase === "afternoon" ? [[{ ...ctx, noon: true }], [ctx]] : [[ctx]]),
  "easter-us": chain("easter-us", { nests: { made: true, filled: true }, leave: { basket: true, hidden: true, filled: true }, hunt: { found: true } }),
  "jour-de-l-an-fr": marking("jour-de-l-an-fr", 3),
  "maios-pt": steps(2),
  "martinstag-de": seqs(3),
  "new-year-us": chain("new-year-us", { lit: { lit: true }, drop: { dropped: true } }),
  "noel-fr": seqs(2),
  "nova-godina-rs": chain("nova-godina-rs", { mraz: { came: true }, midnight: { struck: true } }),
  "ostern-de": chain("ostern-de", { pile: { pile: 99 }, light: { lit: true }, hide: { hidden: true }, hunt: { found: true } }),
  "oud-en-nieuw-nl": marking("oud-en-nieuw-nl", 2),
  "paques-fr": chain("paques-fr", { leave: { gone: true }, return: { back: true }, hunt: { found: true } }),
  "paasvuren-nl": chain("paasvuren-nl", { afwerken: { vol: true }, rozen: { rozen: true }, meten: { gemeten: true }, stoet: { lit: true }, branden: { gloed: true } }),
  "pasen-nl": chain("pasen-nl", { paint: { painted: 99 }, hide: { hidden: true }, breakfast: { sliced: true }, hunt: { found: true } }),
  "poisson-d-avril-fr": seqs(2),
  "sambra-oilor-ro": steps(2),
  "santo-antonio-pt": seqs(2),
  "silvester-de": marking("silvester-de", 3),
  // Easter Sunday's dawn and morning: the washing, then, once st.washed, the
  // egg tapping (the small hours then go quiet, which the text leaves out)
  "vaskrs-rs": (ctx) => (ctx.part === "day" && !ctx.dayIndex && (ctx.phase === "dawn" || ctx.phase === "morning") ? [[ctx, {}], [ctx, { washed: true }]] : [[ctx, {}]]),
  "weihnachten-de": chain("weihnachten-de", { wreath: { wreathLit: true }, door: { opened: true } }),
});
const RENAME = Object.freeze({
  "armindeni-ro": { carry: (p) => (p.sprigsGrow ? "sprigs" : "carry"), pass: (p) => (p.sprigsGrow ? "sprigs" : "carry"), feast: (p, ctx) => (ctx.phase === "night" ? "nightrest" : p.dew ? "dew" : "feast"), home: "fold" },
  "caretos-pt": { scrollHome: "home", outDoor: "out", knockOut: "out", run2: "run", visitIn: "visit", leapIn: "visit", lastRound: "visit", glow: "lamps", gathering: "scroll", pegQuiet: "rest" },
  "dia-da-espiga-pt": { hora: "hour" },
  "dierendag-nl": { wake: "treats", home: "dinner" },
  "dragobete-ro": { court: (p) => (p.sing ? "court" : "roost") },
  "easter-us": { calm: "hats", look: "nests", watch: "leave", basket: "hunt", evening: "hare", night: "hare" },
  "festa-da-coca-pt": { fightHome: "home" },
  "florii-ro": { gather: (p) => (p.gather ? "gather" : "twigs"), tuck: (p) => (p.greet ? "tuck" : "night") },
  "fogaceiras-pt": { firstLoaf: "bake" },
  "groundhog-day-us": { day: (p) => (p.dusk ? "bed" : "day") },
  "independence-day-us": { string: "bunting", wait: "blanket", check: (p, ctx) => (ctx.rising === true ? "lantern" : "check"), parade: (p, ctx) => (ctx.phase === "dawn" ? "forms" : "parade") },
  "karneval-de": { ties: (p) => (p.home ? "home" : "ties"), parade: (p) => ({ small: "float", great: "great" })[p.float] || "parade", "last-parade": "last", "take-down": "takedown", purse: (p) => (p.fish ? "fish" : "purse") },
  "maios-pt": { last: "cards" },
  "martinstag-de": { quiet: "ready", making: "make", oven: "bake", groom: "horse", chase: "runaway", walk: (p, ctx) => (ctx.phase === "afternoon" ? "small" : "walk") },
  "opt-martie-ro": { draw: (p) => (p.hide ? "hide" : "draw"), "vase-night": "vaseNight" },
  "ostern-de": { light: "fire", bread: "fire", watch: "hide", basket: "hunt", evening: "hare", night: "hare" },
  "pao-por-deus-pt": { dough: "knead", leaves: "knead", hang: "bags", home: "lastdoor" },
  "paques-fr": { calm: (p, ctx) => (ctx.part !== "lead" || ctx.daysToDay < 2 ? "empty" : p.belfry === I("paques-fr").BELLS ? "bells" : "away"), leave: "away", return: "back", basket: "hunt" },
  "pasen-nl": { dry: "paint", watch: "hide", breakfast: "loaf", basket: "hunt", evening: "hare", night: "hare" },
  "paste-ro": { paint: (p) => (p.characters ? "paint" : "quiet"), knock: (p) => (!p.characters ? "table" : p.presents ? "gifts" : "knock") },
  "premier-mai-fr": { home: "glass", stall: "seller", last: "lastSprig" },
  "prvi-maj-rs": { pitch: (p) => (p.goIn ? "tent" : "pitch"), neighbours: (p) => (p.goIn ? "tent" : "pitch"), feast: (p, ctx) => (ctx.dayIndex >= 1 ? "slow" : "feast"), quiet: "camp", pack: "strike", home: "strike" },
  "sambra-oilor-ro": { build: "fold", eve: (p) => (p.eve === "gate" ? "eve" : "fire"), meal: (p) => (p.quiet ? "supper" : "meal"), pasture: (p) => (p.beat === "camp" ? "camp" : "pasture") },
  "santo-antonio-pt": { olhar: "look", medir: "altar", forrar: "altar", flores: "altar", pires: "saucer", primeira: "saucer", chegada: "street", festoes: "street", mesa: "street", pao: "street", brasas: "grill", arraial: "grill", almoco: "grill", caminho: "brides", noivos: "brides", manjerico: "basil", cheirar: "basil", juntar: "gather", marcha: "march", regresso: "march", contar: "count", feriado: "count", fim: "end" },
  "sao-martinho-pt": { decorate: "score", lastWarm: "ash" },
  "sao-joao-pt": { moss: "build", casas: "build", figuras: "build", agua: "water", vespera: "water", ervas: "herbs", feira: "taps", toques: "taps", manjerico: "fire", noite: "night", madrugada: "still", nascer: "sunrise", manha: "home", visita: "home", casa: "home", depois: "after" },
  "thanksgiving-us": { journey: "arrive", early: "pan", dinner: "table", walk: "leftovers", stroll: "leftovers" },
  "vaskrs-rs": { first: "guardian", calm: "shelf", dye: "dyeing", evening: "held", visit: "guest", home: "walkHome" },
  "vinte-e-cinco-de-abril-pt": { fill: "jar", pin: "buttonhole", avenue: "walk", home: "last", sill: "window" },
  "weihnachten-de": { candles: "wreath" },
});
const ADAPT = Object.freeze({
  // hand map: one scene for the window, the cat with the fireflies, while the show fits (plan's beat); none otherwise
  "fireflies": (ctx) => (I("fireflies").plan(ctx).beat ? "cat" : null),
  // hand map: the plan names its scene "show"
  "craciun-ro": (ctx) => I("craciun-ro").plan(ctx).show,
  // hand map: the plan's parts (making, the bed, the nod, the raft) by day
  "caloianul-ro": (ctx) => { const p = I("caloianul-ro").plan(ctx); return p.making ? "make" : p.raft ? (ctx.part === "after" ? "pie" : "float") : p.nod ? "wait" : p.bed ? "lay" : undefined; },
  // hand map: the scene, and on the day the phase's beat (extra) in its place
  "cucii-ro": (ctx) => { const p = I("cucii-ro").plan(ctx, () => 0.5); return typeof p.extra === "string" ? p.extra : p.scene; },
  // hand map: the beat (chance at its middle); coil-try is the text's try
  "lazarelul-ro": (ctx) => { const b = I("lazarelul-ro").plan(ctx, () => 0.5).beat; return b === "coil-try" ? "try" : b; },
  // hand map: the sprigs and the crown (weave, and the hanging at dusk on the eve: crownAt) over the
  // flowers' stages (bloomAt: none and all tied) and two sequences
  "maias-pt": (ctx) => {
    const { sceneOf, bloomAt, crownAt } = I("maias-pt"), cap = bloomAt(ctx.part, ctx.phase, ctx.rising, 3)[1], out = [];
    if (crownAt(ctx.part, ctx.phase, ctx.rising) === "hang") out.push("crown");
    for (const bloom of [0, cap]) for (const step of [0, 1]) { const k = sceneOf(ctx, { step, bloom }), v = { weave: "crown", last: "tie", check: "tie" }[k] || k; if (!out.includes(v)) out.push(v); }
    return { scenes: out, turns: true };
  },
  // hand map: the cord (tie on the eve), the swallow and the coat on 1 March, the coats, the last on the 9th, the stork
  "martisor-ro": (ctx) => { const p = I("martisor-ro").plan(ctx); return p.part === "lead" ? (p.tie ? "tie" : "twist") : p.part === "day" ? (p.martisor ? ["swallow", "coat"] : p.mucenici ? "last" : "coat") : "stork"; },
  // hand map: the day's beat (chance at its middle)
  "maslenita-ro": (ctx) => I("maslenita-ro").plan(ctx, () => 0.5).beat,
  // hand map: the eve's beats (cut, fill, the ready bundle, the lantern at night), the smock on the day, the share-out
  "paparuda-ro": (ctx) => {
    const p = I("paparuda-ro").plan(ctx), ph = ctx.phase;
    if (ctx.part === "lead") return ph === "night" ? "lantern" : p.bundle ? "ready" : [...(p.cut ? ["cut"] : []), ...(p.fill ? ["fill"] : [])];
    if (ctx.part === "day") return ph === "night" ? "night" : { "leaves-on": "dress", "leaves-off": "undress" }[p.smock] || "dance";
    return "share";
  },
  // hand map: the table's scene; the litter crosses once a window, then the boats (play: P.scene "cross" with st.crossed)
  "senhora-da-agonia-pt": (ctx) => { const k = I("senhora-da-agonia-pt").plan(ctx).scene; return k === "cross" ? ["cross", "boats"] : { nightdrum: "parade", stencil: "lay", tidy: "watch" }[k] || k; },
  // hand map: the hives, the cloud on the eve, the chariot, the apples to church by day and the shared honey, the scorch, the hives taken away
  "sf-ilie-ro": (ctx) => { const p = I("sf-ilie-ro").plan(ctx); return ctx.part === "lead" ? (p.cloud ? "cloud" : "bees") : ctx.part === "day" ? ["chariot", ...(p.church ? ["apples"] : []), ...(p.share ? ["honey"] : [])] : p.scorch ? "trail" : "away"; },
  // hand map: no verdict at night; the look on the first day, again on the second
  "sretenje-rs": (ctx) => { const p = I("sretenje-rs").plan(ctx); return p.verdict === "none" ? "night" : p.entry === "second" ? "again" : "look"; },
  // hand map: the furrow, the gate's poles on the eve, the procession and the dance, the poles home
  "tanjaua-ro": (ctx) => { const p = I("tanjaua-ro").plan(ctx); return ctx.part === "lead" ? (p.gate ? "dress" : "furrow") : ctx.part === "day" ? [...(p.procession ? ["procession"] : []), ...(p.dance ? ["dance"] : [])] : "home"; },
  // hand map: the kite (drag, hop) on the eve, the play, the fetch on the last day
  "unu-iunie-ro": (ctx) => { const p = I("unu-iunie-ro").plan(ctx); return ctx.part === "lead" ? p.kite : ctx.part === "day" ? "play" : p.show.includes("fetch") ? ["after", "fetch"] : "after"; },
});
const HAND = Object.freeze({
  // hand map: sceneFor(ctx, pass), one scene or two taking turns from one pass to the next
  "boboteaza-ro": (ctx) => ({ scenes: [...new Set([1, 2].map((pass) => I("boboteaza-ro").sceneFor(ctx, pass)))], turns: true }),
  // hand map: play() by part; the eve by eveBeat, the day's chase (the tiptoe gag only in fog), the afterglow by afterFood
  "ignat-ro": (ctx) => { const { eveBeat, afterFood } = I("ignat-ro"); return ctx.part === "lead" ? eveBeat(ctx) : ctx.part === "day" ? "chase" : afterFood(ctx); },
  // hand map: play(); Friday's toss, Saturday's meadow; on Sunday a group's ride and the phase's
  // favoured closing beat (beatFor, three times in five), at dawn the gathering under the tower first (decorPlan's church)
  "junii-brasovului-ro": (ctx) => {
    const { decorPlan, beatFor } = I("junii-brasovului-ro");
    if (ctx.part === "lead") return ctx.dayIndex === 0 ? "toss" : "meadow";
    if (decorPlan(ctx).church) return ["gathering", "ride"];
    const beat = beatFor(ctx, 0);
    return ["ride", beat === "rest" ? "doze" : beat];
  },
  // hand map: scene(ctx), one cell per day and phase, the eve's preparations folded into prepare and the lighting into ball
  "quatorze-juillet-fr": (ctx) => { const k = I("quatorze-juillet-fr").scene(ctx); return { polish: "prepare", bunting: "prepare", lanterns: "prepare", lighting: "ball", lastWaltz: "lastwaltz" }[k] || k; },
  // hand map: troupePlan and flagPlanted; practice, then the planted flag; the dance, with the Mut on the second day; home, then rest
  "rusalii-ro": (ctx) => {
    const { troupePlan, flagPlanted } = I("rusalii-ro");
    if (ctx.part === "lead") return flagPlanted(ctx) ? "flag" : "practise";
    if (ctx.part === "day") return troupePlan(ctx).members.includes("mut") ? ["dance", "mut"] : "dance";
    return ctx.dayIndex >= 1 ? "rest" : "leave";
  },
  // hand map: leadPlan (the dish filled, then standing; the garlic on the evening of the 29th; the wolf in the dark)
  // and play(); the day's night of the wolves and its wheat by day; the afterglow by day
  "sf-andrei-ro": (ctx) => {
    const { spooky, leadPlan } = I("sf-andrei-ro");
    if (ctx.part === "lead") { const p = leadPlan(ctx); return p.garlic ? ["garlic", "wolf"] : p.wolf === "dark" ? "wolf" : p.dish === "fill" ? "earth" : "waiting"; }
    if (ctx.part === "day") return spooky(ctx) ? "night" : "wheat";
    return ctx.dayIndex >= 1 ? "goodbye" : "sprouts";
  },
  // hand map: one scene for the whole window (the header comment: built in eight steps, melting when the snow stops)
  "snowman": () => "build",
  // hand map: play(); the walk, the candles (candleTime: dusk and night on the eve and the day), the ship
  // and the change of hats (dayScene), the quiet evening of the day (quiet), the days after
  "sf-maria-ro": (ctx) => { const { candleTime, quiet } = I("sf-maria-ro"); return quiet(ctx) ? "evening" : candleTime(ctx) ? "candles" : { lead: "walk", day: ["ship", "hat"], after: "after" }[ctx.part]; },
  // hand map: play(); the bunting strung on the eve, the quiet walk in the small hours, the hora with the
  // fly-past by day and the fireworks in the evening (skyShow), the sagging bunting, then the last pennant (buntingPlan's lone)
  "ziua-nationala-ro": (ctx) => {
    const { skyShow, buntingPlan } = I("ziua-nationala-ro");
    if (ctx.part === "lead") return "bunting";
    if (ctx.part === "day") return { fireworks: "fireworks", quiet: "quiet" }[skyShow(ctx)] || "hora";
    return buntingPlan(ctx).lone ? "last" : "sag";
  },
});
const NO_PLAN = ["boboteaza-ro", "ignat-ro", "junii-brasovului-ro", "quatorze-juillet-fr", "rusalii-ro", "sf-andrei-ro", "sf-maria-ro", "snowman", "ziua-nationala-ro"];
// Where an about file disagrees with its show's code (not a matter of
// names): the cell ("part dayIndex cell"), the text's scenes, the code's,
// and what differs. The guard lets exactly these pass and fails once one
// no longer occurs, so each is settled in the text or the code and dropped
// here.
const KNOWN_MISMATCH = Object.freeze({});
const sourceOf = (id) => fs.readFileSync(seasonFiles().find((f) => f.id === id).file, "utf8");
function codeScene(id) {
  const fixed = HAND[id] || ADAPT[id];
  if (fixed) return (ctx) => { const v = fixed(ctx); return v && v.scenes ? v : { scenes: list(v), turns: false }; };
  // a small act on a card (helpers/skit.js) has one scene, whatever the file calls it, in the phases of its condition
  if (/\bskit\(run\b/.test(sourceOf(id))) return (ctx) => { const when = T.season(id).when.phase; return { scenes: list(when && !when.includes(ctx.phase) ? null : Object.keys(FILES.find((a) => a.id === id).data.scenes)[0]), turns: false }; };
  const C = I(id), ren = RENAME[id] || {};
  const one = typeof C.plan === "function" ? (...a) => { const p = C.plan(...a); return p && typeof p.scene === "string" ? [[p.opener, p], [p.scene, p]].filter(([k]) => k) : undefined; }
    : typeof C.sceneOf === "function" ? (...a) => (list(C.sceneOf(...a)) || []).map((k) => [k, k]) : null;
  if (!one) return null;
  const calls = CALLS[id] || ((ctx) => [[ctx]]);
  return (ctx) => {
    const all = calls(ctx), out = [];
    for (const a of all) {
      const got = one(...a);
      if (!got) return { scenes: undefined, turns: false };
      for (const [k, p] of got) { const r = ren[k], v = typeof r === "function" ? r(p, a[0]) : r || k; if (!out.includes(v)) out.push(v); }
    }
    return { scenes: out, turns: all.length > 1 };
  };
}

describe("the about files", () => {
  test("there are some, and each names a show", () => {
    assert.ok(FILES.length >= 1);
    for (const a of FILES) assert.ok(IDS.includes(a.id), a.id);
  });
  for (const a of FILES) {
    describe(a.id, () => {
      const s = T.season(a.id);
      test("its keys, lengths and plain text; every scene named in days exists and every scene is used; its sources", () => {
        assert.deepEqual(aboutProblems(a.data, a.id, IDS), []);
        const { summary, scenes, weather = {}, sources = [] } = a.data, own = a.data.days.flatMap((d) => Object.values(d.weather || {}));
        assert.ok(summary.length >= ABOUT_RULES.summary[0] && summary.length <= ABOUT_RULES.summary[1], `summary: ${summary.length}`);
        for (const [k, t] of Object.entries(scenes)) assert.ok(t.length >= ABOUT_RULES.scene[0] && t.length <= ABOUT_RULES.scene[1], `${k}: ${t.length}`);
        for (const t of [...Object.values(weather), ...own]) assert.ok(t.length <= ABOUT_RULES.weather, t);
        for (const t of [summary, ...Object.values(scenes), ...Object.values(weather), ...own, ...a.data.days.map((d) => d.title || "x"), ...sources.flatMap((x) => [x.publisher, x.title || "x"])]) assert.doesNotMatch(t, /[\n\r\t<>]|https?:|\*\*|__/, t);
        for (const x of sources) if (x.url !== undefined) assert.match(x.url, /^https:\/\/[^\s"<>]+$/);
        if (T.season(a.id).kind === "weather") assert.equal(a.data.sources, undefined, "an everyday show is the show's own idea: no sources");
        const used = new Set(a.data.days.flatMap((d) => Object.values(d.phases).flatMap((v) => list(v) || [])));
        assert.deepEqual([...used].filter((k) => !(k in scenes)), [], "named but not written");
        assert.deepEqual(Object.keys(scenes).filter((k) => !used.has(k)), [], "written but never played");
      });
      test("the weather keys are the card's weather families and feel bands", () => {
        const families = Object.keys(P.TODAY_TEXT).filter((k) => k.startsWith("family.")).map((k) => k.slice(7));
        assert.deepEqual(ABOUT_RULES.weatherKeys, [...families, ...T.SF.ORDER]);
        for (const k of [...Object.keys(a.data.weather || {}), ...a.data.days.flatMap((d) => Object.keys(d.weather || {}))]) assert.ok(ABOUT_RULES.weatherKeys.includes(k), k);
      });
      test("every part, day and phase its date rule gives resolves to an entry (or to null on purpose)", () => {
        const beats = beatsOf(s);
        assert.ok(beats.length > 0);
        for (const { y, beat: b } of beats) {
          const d = P.aboutDay(a.data, b, y), at = `${b.part} ${b.dayIndex} (${y})`;
          assert.ok(d, `no entry for ${at}`);
          const cells = P.aboutCells(d);
          for (const [c, phase] of CELLS) if (!b.phases || b.phases.includes(phase)) assert.notEqual(cells[c], undefined, `${at}: ${c}`);
        }
      });
      test("the guard against drift: days gives the scenes the show's code plays, for every part, day and phase, in even and odd years (KNOWN_MISMATCH apart)", () => {
        const code = s.show || a.id; // an entry: its show's code and maps
        const scene = codeScene(code), known = KNOWN_MISMATCH[a.id] || [], hit = new Set();
        assert.ok(scene, NO_PLAN.includes(code) ? `${code} has no pure plan or sceneOf: map it by hand in HAND` : `${code}: give it an adapter in ADAPT`);
        for (const { n, y, beat: b } of beatsOf(s)) {
          const cells = P.aboutCells(P.aboutDay(a.data, b, y));
          for (const [c, phase, rising] of CELLS) {
            if (b.phases && !b.phases.includes(phase)) continue;
            const { scenes: want, turns } = scene(ctxOf(n, b, phase, rising)), got = list(cells[c]);
            const same = (x, z) => isDeepStrictEqual(x && turns ? [...x].sort() : x, z && turns ? [...z].sort() : z);
            if (same(got, want)) continue;
            const at = `${b.part} ${b.dayIndex} ${c}`, k = known.findIndex((m) => m.at === at && same(m.text, got) && same(m.code, want));
            if (k >= 0) { hit.add(k); continue; }
            assert.fail(`${at} (${y}): the text says ${JSON.stringify(cells[c])}, the code plays ${JSON.stringify(want)}${turns ? " (in any order)" : ""}`);
          }
        }
        assert.deepEqual(known.filter((m, i) => !hit.has(i)).map((m) => m.at), [], "KNOWN_MISMATCH entries that no longer occur: drop them");
      });
      test("its text scenes are the show code's scene names, or the names RENAME maps them to", () => {
        const S = (s.internals || {}).SCENES;
        if (!Array.isArray(S)) return;
        const names = new Set([...S.flatMap((x) => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x) : [])), ...Object.values(RENAME[s.show || a.id] || {}).filter((v) => typeof v === "string")]);
        for (const k of Object.keys(a.data.scenes)) assert.ok(names.has(k), k);
      });
    });
  }
  test("every show has its about file (the build fails otherwise), and no season carries a short about any more", () => {
    assert.deepEqual(IDS.filter((id) => !FILES.some((a) => a.id === id)), []);
    for (const id of IDS) assert.equal(T.season(id).about, undefined, id);
  });
  test("a show without a pure plan is in the hand-mapped list, so its about file needs a hand map", () => {
    for (const id of Object.keys(HAND)) assert.ok(NO_PLAN.includes(id), `${id}: HAND is for the shows without a pure plan`);
    for (const id of NO_PLAN) {
      const I = T.season(id).internals || {};
      assert.ok(typeof I.plan !== "function" && typeof I.sceneOf !== "function", `${id} has a plan or sceneOf now: drop it from NO_PLAN`);
    }
  });
});

describe("the about files' build", () => {
  const files = BUILT, dev = BUILT_DEV;
  test("one module per about file, after the helper files and before the calendar files, stating the version and id, the data its default export", async () => {
    const got = files.filter((f) => f.about);
    assert.deepEqual(got.map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.release}${a.id}.js`));
    assert.deepEqual(dev.filter((f) => f.about).map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.dev}${a.id}.js`));
    assert.equal(ABOUT_PREFIX.release, T.names.aboutFile, "the build and the core agree on the name");
    assert.deepEqual(files.filter((f) => !f.calendar).slice(-got.length), got, "last but the calendar files");
    assert.ok(files.slice(files.indexOf(got[got.length - 1]) + 1).every((f) => f.calendar), "then only the calendar files");
    for (const f of got) {
      assert.ok(isAboutFile(f.name) && !isShowFile(f.name) && !isHelperFile(f.name), f.name);
      assert.equal(f.id, undefined, "not a show file");
      assert.deepEqual(f.text.match(/^export /gm), ["export ", "export ", "export "]);
      assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";\\nexport const id = "${f.about}";\\nexport default \\{`, "m"));
      const m = await import(`data:text/javascript,${encodeURIComponent(f.text)}`);
      assert.deepEqual(m.default, FILES.find((a) => a.id === f.about).data);
    }
    for (const f of dev.filter((x) => x.about)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
  });
  test(`an about file above ${ABOUT_WARN_KB} KB is reported (a warning, as the build's, not a failure)`, (t) => {
    const got = files.filter((f) => f.about), big = got.filter((f) => Buffer.byteLength(f.text) > ABOUT_WARN_KB * 1024);
    for (const f of big) t.diagnostic(`warning: ${f.name} is ${(Buffer.byteLength(f.text) / 1024).toFixed(1)} KB (budget: ${ABOUT_WARN_KB} KB)`);
    const top = got.reduce((m, f) => (Buffer.byteLength(f.text) > Buffer.byteLength(m.text) ? f : m));
    t.diagnostic(`${got.length} about files, ${(got.reduce((n, f) => n + Buffer.byteLength(f.text), 0) / 1024).toFixed(1)} KB in all; the largest ${top.name}, ${(Buffer.byteLength(top.text) / 1024).toFixed(1)} KB`);
    assert.equal(got.length, IDS.length);
  });
  test("every show has one, so the core asks for any show's file without a list; the build fails on a show without one", () => {
    assert.equal(T.ABOUT_FILES, undefined, "no list of shows with a file in the core");
    assert.doesNotMatch(files[0].text, /ABOUT_FILES/);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-about-"));
    try {
      for (const a of FILES.slice(1)) fs.copyFileSync(a.file, path.join(dir, `${a.id}.json`));
      assert.throws(() => buildFiles({ aboutDir: dir }), new RegExp(`no about file for ${FILES[0].id}: each show has its src/about/<id>\\.json`));
      fs.copyFileSync(FILES[0].file, path.join(dir, `${FILES[0].id}.json`));
      assert.doesNotThrow(() => buildFiles({ aboutDir: dir }));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    assert.equal(path.dirname(FILES[0].file), ABOUT_SRC);
  });
  test("the build fails on a file whose id is not a show, and on a file that breaks the rules", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-about-"));
    try {
      const good = FILES[0].data;
      fs.writeFileSync(path.join(dir, "no-such-show.json"), JSON.stringify({ ...good, id: "no-such-show" }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /no-such-show is not a show of this build/);
      fs.rmSync(path.join(dir, "no-such-show.json"));
      fs.writeFileSync(path.join(dir, `${good.id}.json`), "{ not json");
      assert.throws(() => buildFiles({ aboutDir: dir }), /not valid JSON/);
      fs.writeFileSync(path.join(dir, `${good.id}.json`), JSON.stringify({ ...good, summary: "Too short." }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /summary: plain text of 120 to 600 characters/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("aboutProblems names each broken rule", () => {
    const sc = "x".repeat(80), base = { id: "t", summary: "s".repeat(120), days: [{ match: {}, phases: { all: "a" } }], scenes: { a: sc } };
    assert.deepEqual(aboutProblems(base, "t", ["t"]), []);
    const bad = (d, re) => assert.ok(aboutProblems({ ...base, ...d }, "t", ["t"]).some((m) => re.test(m)), String(re));
    bad({ id: "u" }, /id is "u", the file is t/);
    bad({ extra: 1 }, /unknown key extra/);
    bad({ summary: `${"s".repeat(120)}<b>` }, /summary: plain text/);
    bad({ summary: "s".repeat(601) }, /summary/);
    bad({ scenes: { a: "short" } }, /scenes\.a: plain text of 80 to 500/);
    bad({ scenes: { a: sc, b: sc } }, /scenes\.b: not used in days/);
    bad({ days: [{ match: {}, phases: { all: "zz" } }] }, /no scene zz/);
    bad({ days: [{ match: {}, phases: { noon: "a" } }] }, /unknown phase noon/);
    bad({ days: [{ match: {}, phases: { all: "a" }, noon: "b" }], scenes: { a: sc, b: sc } }, /days\[0\]\.noon: a scene name that this entry's phases play/);
    bad({ days: [{ match: {}, phases: { all: "a" }, noon: "zz" }] }, /days\[0\]\.noon/);
    bad({ days: [{ match: {}, phases: { all: "a" }, noon: ["a"] }] }, /days\[0\]\.noon/);
    bad({ days: [{ match: { part: "eve" }, phases: { all: "a" } }] }, /match\.part/);
    bad({ days: [{ match: { part: "day", day: [3, 1] }, phases: { all: "a" } }] }, /match\.day/);
    bad({ days: [{ match: { part: "lead", day: 1 }, phases: { all: "a" } }] }, /day goes with part "day"/);
    bad({ days: [{ match: { year: "leap" }, phases: { all: "a" } }] }, /match\.year/);
    bad({ days: [{ match: {}, phases: { all: [] } }] }, /a scene name, a list of them, or null/);
    bad({ weather: { drizzle: "Wet." } }, /weather: unknown key drizzle/);
    bad({ weather: { rain: "r".repeat(201) } }, /weather\.rain/);
    bad({ days: [{ match: {}, phases: { all: "a" }, weather: { drizzle: "Wet." } }] }, /days\[0\]\.weather: unknown key drizzle/);
    bad({ days: [{ match: {}, phases: { all: "a" }, weather: { rain: "r".repeat(201) } }] }, /days\[0\]\.weather\.rain/);
    bad({ days: [{ match: {}, phases: { all: "a" }, weather: "Wet." }] }, /days\[0\]\.weather: an object/);
    bad({ sources: {} }, /sources: a list/);
    bad({ sources: [] }, /sources: a list/);
    bad({ sources: ["Wikipedia"] }, /sources\[0\]: an object/);
    bad({ sources: [{ title: "No publisher" }] }, /sources\[0\]\.publisher/);
    bad({ sources: [{ publisher: "A <b>bold</b> one" }] }, /sources\[0\]\.publisher/);
    bad({ sources: [{ publisher: "P", title: "" }] }, /sources\[0\]\.title/);
    bad({ sources: [{ publisher: "P", url: "http://example.org/" }] }, /sources\[0\]\.url: an https:\/\/ address/);
    bad({ sources: [{ publisher: "P", url: "javascript:alert(1)" }] }, /sources\[0\]\.url/);
    bad({ sources: [{ publisher: "P", url: "https://example.org/a b" }] }, /sources\[0\]\.url/);
    bad({ sources: [{ publisher: "P", lang: "en" }] }, /sources\[0\]: unknown key lang/);
    assert.ok(aboutProblems(base, "t", ["u"]).some((m) => /t is not a show/.test(m)));
    assert.deepEqual(aboutProblems({ ...base, days: [{ match: { part: "day", day: [0, 2], year: "odd" }, title: "A day", phases: { small: null, night: ["a", "a"] }, noon: "a", weather: { clear: "Fair." } }], weather: { rain: "Wet.", hot: "Hot." }, sources: [{ publisher: "P" }, { publisher: "Q", title: "A page", url: "https://example.org/x?y=1&z=2" }] }, "t", ["t"]), []);
  });
});

describe("the core's loader of about files (ABOUT)", () => {
  const real = { base: ABOUT.base, importer: ABOUT.importer };
  const warn = console.warn;
  afterEach(() => { Object.assign(ABOUT, real); ABOUT.state.clear(); console.warn = warn; });
  const ID = FILES[0].id, mod = (o = {}) => ({ version: T.VERSION, id: ID, default: FILES[0].data, ...o });
  test("found next to the card with its query string; loaded once per page and kept", async () => {
    const calls = [];
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3#x";
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    const [a, b] = await Promise.all([ABOUT.load(ID), ABOUT.load(ID)]);
    assert.equal(a, FILES[0].data);
    assert.equal(b, a);
    assert.equal(await ABOUT.load(ID), a);
    assert.equal(ABOUT.get(ID), a);
    assert.deepEqual(calls, [`http://ha/local/skyfolk/skyfolk-about-${ID}.js?v=3`]);
  });
  test("a file that cannot be fetched: null, one console line, and tried again (at another address) at the next call", async () => {
    const calls = [], lines = [];
    console.warn = (l) => lines.push(l);
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3";
    ABOUT.importer = (url) => { calls.push(url); return Promise.reject(new TypeError("Failed to fetch")); };
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    assert.equal(lines.length, 1);
    assert.match(lines[0], new RegExp(`could not load skyfolk-about-${ID}\\.js`));
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    assert.equal(await ABOUT.load(ID), FILES[0].data);
    assert.equal(ABOUT.failed(ID), false);
    assert.match(calls[1], /\?v=3&sf_retry=1$/);
  });
  test("a file of another version, or of another show, is refused (and tried again next time); one console line per show per page", async () => {
    const lines = [];
    console.warn = (l) => lines.push(l);
    ABOUT.importer = () => Promise.resolve(mod({ version: "0.0.1" }));
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.get(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    assert.equal(await ABOUT.load(ID), null, "tried again");
    ABOUT.importer = () => Promise.resolve(mod({ id: "craciun-ro" }));
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(lines.length, 1, "said once for this show");
    assert.match(lines[0], /is from version 0\.0\.1/);
    ABOUT.importer = () => Promise.resolve({ version: "0.0.1", id: "snowman", default: {} });
    assert.equal(await ABOUT.load("snowman"), null);
    assert.equal(lines.length, 2, "another show says it once too");
  });
  test("the Skyfolk card itself never asks for one: only the today card's file and the editor file (a holiday's opened row) name ABOUT.load", () => {
    const core = BUILT[0].text;
    const uses = core.split("\n").filter((l) => /ABOUT\.load\(/.test(l) && !/^\s*\/\//.test(l));
    assert.deepEqual(uses, [], "the core only defines the loader");
    assert.match(BUILT.find((f) => f.today).text, /ABOUT\.load\(id\)/);
    assert.match(BUILT.find((f) => f.editor).text, /ABOUT\.load\(row\.id\)/);
    for (const f of BUILT.filter((x) => x.id || x.family)) assert.doesNotMatch(f.text, /ABOUT\.load\(/, `${f.name}: no show or helper file asks for one`);
  });
});

describe("what the dialog makes of an about file", () => {
  const sc = (k) => `${k}: ${"a scene of the test show, long enough to pass the rule on scene lengths ".repeat(2)}`.slice(0, 120);
  const DATA = {
    id: "test-a", summary: "S".repeat(120),
    days: [
      { match: { part: "lead" }, phases: { all: "wait" } },
      { match: { part: "day", day: 0, year: "even" }, title: "The even day", phases: { small: "owl", dawn: "owl", morning: "walk", afternoon: "walk", dusk: "walk", night: "fire" } },
      { match: { part: "day", day: [0, 1] }, title: "The day", phases: { all: "walk", night: ["fire", "song"] } },
      { match: { part: "after", fromDay: 1 }, phases: { all: "rest", dusk: null } },
      { match: {}, phases: { all: "rest" } },
    ],
    scenes: Object.fromEntries(["wait", "owl", "walk", "fire", "song", "rest"].map((k) => [k, sc(k)])),
    weather: { rain: "In rain they walk faster.", freezing: "When it is freezing their breath shows." },
  };
  const beat = (part, o = {}) => ({ part, dayIndex: 0, partDays: 2, daysToDay: 0, daysFromDay: 0, ...o });
  test("matching: part, day (a number or a range), toDay, fromDay, year even or odd; the first that fits wins; {} fits anything", () => {
    assert.equal(P.aboutDay(DATA, beat("day"), 2028).title, "The even day");
    assert.equal(P.aboutDay(DATA, beat("day"), 2027).title, "The day", "odd year: the range");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 1 }), 2028).title, "The day");
    assert.deepEqual(P.aboutDay(DATA, beat("lead", { daysToDay: 2 }), 2027).phases, { all: "wait" });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 1 }), 2027).phases, { all: "rest", dusk: null });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 2 }), 2027).match, {}, "the catch-all");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 2 }), 2027).match.part, undefined);
    const lead = { days: [{ match: { part: "lead", toDay: [2, 3] }, phases: { all: "x" } }, { match: { part: "lead", toDay: 1 }, phases: { all: "y" } }] };
    assert.deepEqual([3, 2, 1, 4].map((n) => (P.aboutDay(lead, beat("lead", { daysToDay: n }), 2027) || {}).phases), [{ all: "x" }, { all: "x" }, { all: "y" }, undefined]);
    assert.equal(P.aboutDay({ days: [{ match: { day: 0 }, phases: {} }] }, beat("lead"), 2027), null, "day only fits the main days");
  });
  test("phases: all sets each, a phase given wins over all, small left out is night's, null is nothing", () => {
    const c = P.aboutCells({ phases: { all: "walk", night: ["fire", "song"] } });
    assert.deepEqual(c, { small: ["fire", "song"], dawn: "walk", morning: "walk", afternoon: "walk", dusk: "walk", night: ["fire", "song"] });
    assert.deepEqual(P.aboutCells({ phases: { all: "rest", dusk: null } }).dusk, null);
    assert.deepEqual(P.aboutCells({ phases: { dawn: "a" } }), { small: undefined, dawn: "a", morning: undefined, afternoon: undefined, dusk: undefined, night: undefined });
    assert.deepEqual(P.aboutCells({ phases: { constructor: "a" } }).dawn, undefined, "own keys only");
  });
  const heads = (gs) => gs.map((x) => [P.cellsTitle(x.cells, x.now), x.value]);
  test("each scene once, under every phase it plays in (in the day's order), ordered by the phase it first plays in and its place there; the phase now marked in every heading with it", () => {
    const even = P.aboutCells(P.aboutDay(DATA, beat("day"), 2028));
    const g = P.aboutGroups(even, null, "afternoon", false);
    assert.deepEqual(g.map((x) => [x.cells, x.value, x.now]), [[["small", "dawn"], ["owl"], null], [["morning", "afternoon", "dusk"], ["walk"], "afternoon"], [["night"], ["fire"], null]]);
    assert.deepEqual(g.map((x) => P.cellsTitle(x.cells, x.now)), ["Before dawn and at dawn", "Morning, afternoon (now) and dusk", "Night"]);
    const apart = P.aboutGroups(P.aboutCells({ phases: { small: "a", dawn: "b", morning: "a", afternoon: "a", dusk: "b", night: "a" } }), null, "dusk", false);
    assert.deepEqual(heads(apart), [["Before dawn, morning, afternoon and night", ["a"]], ["Dawn and dusk (now)", ["b"]]], "a scene that comes back after another: one heading with all its phases");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { all: "a", dawn: "b" } }), null, "small", true)), [["Dawn", ["b"]], ["Morning, afternoon, dusk and night (now)", ["a"]]], "small left out: the small hours are night's, marked now in the small hours");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { small: "a", dawn: "b", morning: "b", afternoon: "b", dusk: "b", night: "a" } }), null, "small", false)), [["Before dawn (now) and night", ["a"]], ["Dawn, morning, afternoon and dusk", ["b"]]], "small given: before dawn first; it and night are one heading when they play the same");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { small: "a", dawn: "a", morning: "a", afternoon: "b", dusk: "b", night: "b" } }), null, null, false))[0], ["Before dawn, dawn and morning", ["a"]], "\"at dawn\" only in \"Before dawn and at dawn\"");
    assert.equal(P.cellsTitle(["night"], "night"), "Night (now)");
    assert.deepEqual(P.aboutGroups(even, ["dusk", "night"], "dusk", false).map((x) => [x.cells, x.value]), [[["small"], ["owl"]], [["dusk"], ["walk"]], [["night"], ["fire"]]], "a part limited to some phases: only those (small counts as night)");
    const lists = P.aboutGroups(P.aboutCells({ phases: { small: ["a", "b"], dawn: ["a", "c"], morning: "c", afternoon: ["c", "b"], dusk: null, night: ["b", "a"] } }), null, "night", false);
    assert.deepEqual(heads(lists), [["Before dawn, dawn and night (now)", ["a"]], ["Before dawn, afternoon and night (now)", ["b"]], ["Dawn, morning and afternoon", ["c"]]], "lists: each scene once, by the phase it first plays in, then its place in that phase's list; nothing playing (dusk): no heading; now in two headings, both marked");
    assert.deepEqual(lists.map((x) => x.now), ["night", "night", null]);
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { all: ["a", "b"], dawn: "c" } }), null, "dusk", true)), [["Dawn", ["c"]], ["Morning, afternoon, dusk (now) and night", ["a", "b"]]], "scenes that play in the same phases share one heading, in the list's order");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { all: "a", dusk: null } }), null, "dusk", true)), [["Dawn, morning, afternoon and night", ["a"]], ["Dusk (now)", null]], "nothing plays now: a heading for the phase now alone");
    assert.equal(P.aboutNowCell({ phase: "night", rising: true }), "small");
    assert.equal(P.aboutNowCell({ phase: "night", rising: false }), "night");
    assert.equal(P.aboutNowCell({ phase: "night", rising: null }), "night", "an unknown rising is the evening");
  });
  test("the noon hour's scene (an entry's noon): in that hour (now.noon) only its heading is marked; out of it, not its own", () => {
    const cells = P.aboutCells({ phases: { all: "a", morning: ["a", "hour"], afternoon: ["hour", "b"] } });
    const at = (noon) => heads(P.aboutGroups(cells, null, "afternoon", true, "hour", noon));
    assert.deepEqual(at(true), [["Dawn, morning, dusk and night", ["a"]], ["Morning and afternoon (now)", ["hour"]], ["Afternoon", ["b"]]]);
    assert.deepEqual(at(false), [["Dawn, morning, dusk and night", ["a"]], ["Morning and afternoon", ["hour"]], ["Afternoon (now)", ["b"]]]);
    assert.deepEqual(heads(P.aboutGroups(cells, null, "afternoon", true)), [["Dawn, morning, dusk and night", ["a"]], ["Morning and afternoon (now)", ["hour"]], ["Afternoon (now)", ["b"]]], "without noon: every heading with the phase now");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { all: "a", afternoon: "hour" } }), null, "afternoon", true, "hour", false))[1], ["Afternoon (now)", ["hour"]], "the scene alone in the phase now stays marked");
    assert.deepEqual(heads(P.aboutGroups(P.aboutCells({ phases: { all: "a", afternoon: "hour" } }), null, "morning", true, "hour", true)), [["Dawn, morning, dusk and night", ["a"]], ["Afternoon (now)", ["hour"]]], "the noon hour in another phase: its heading marked as a whole");
    const esp = FILES.find((x) => x.id === "dia-da-espiga-pt").data, day = esp.days.find((d) => d.noon);
    assert.equal(day.noon, "hour");
    const w = (noon) => P.whatsOn(DAY.num(2027, 5, 6), PT, { phase: "afternoon", rising: false, noon, family: "clear", band: "mild" });
    for (const noon of [true, false]) {
      const s = P.aboutView(w(noon), (id) => (id === esp.id ? esp : null)).shows.find((x) => x.id === esp.id);
      assert.deepEqual(s.groups.filter((g) => g.now).map((g) => [g.title, g.texts]), [["Afternoon (now)", [esp.scenes.hour, esp.scenes.home]]], "Dia da Espiga: the hour and the walk home share the afternoon's heading");
    }
  });
  test("the paragraphs: each heading's scenes, in order; nothing now: \"Nothing plays then.\"; no cross-references", () => {
    const sc2 = { a: "A-text", b: "B-text", c: "C-text" };
    const g = (ph, now = null) => P.groupTexts(P.aboutGroups(P.aboutCells({ phases: ph }), null, now, !("small" in ph)), sc2);
    assert.deepEqual(g({ small: ["a", "b"], dawn: ["a", "c"], morning: "c", afternoon: ["c", "b"], dusk: null, night: ["b", "a"] }, "dusk"), [["A-text"], ["B-text"], ["C-text"], ["Nothing plays then."]]);
    assert.deepEqual(g({ small: "a", dawn: ["b", "a"], all: "b" }), [["A-text"], ["B-text"]]);
    assert.doesNotMatch(JSON.stringify(P.TODAY_TEXT), /As told|as told/);
  });
  // Two test shows on 10 July, taking turns, a third hidden behind them by
  // its afterglow, and an everyday show.
  const A = makeSeason({ id: "test-a", name: "Alpha", date: DATE.fixed(7, 9, 7, 10) });
  const B = makeSeason({ id: "test-b", name: "Beta", date: DATE.fixed(7, 10) });
  const C = makeSeason({ id: "test-c", name: "Gamma", date: DATE.fixed(7, 8) });
  const E = makeSeason({ id: "test-e", name: "Snowfolk", weather: { family: "snow" } });
  const N = makeSeason({ id: "test-n", name: "Nightfolk", weather: { phase: "night" } });
  const DATA_B = { ...DATA, id: "test-b", summary: "B".repeat(120), weather: undefined, sources: [{ publisher: "Wikipedia", title: "Beta day", url: "https://en.wikipedia.org/wiki/Beta" }, { publisher: "Town & \"Gown\" <Society>" }] };
  const DATA_E = { id: "test-e", summary: "E".repeat(120), days: [{ match: { part: "day" }, title: "While it snows", phases: { all: "build" } }], scenes: { build: "Build-text" }, weather: { snow: "It plays only while it snows." } };
  const DATA_N = { id: "test-n", summary: "N".repeat(120), days: [{ match: { part: "day" }, title: "On a warm night", phases: { small: "cat", dawn: null, morning: null, afternoon: null, dusk: null, night: "cat" } }], scenes: { cat: "Cat-text" } };
  const files = { "test-a": { ...DATA, sources: [{ publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Alpha" }, { publisher: "Alpha Society", url: "https://alpha.example/" }] }, "test-b": DATA_B, "test-c": { ...DATA, id: "test-c", summary: "C".repeat(120), sources: [{ publisher: "Gamma Press", url: "https://gamma.example/" }] }, "test-e": DATA_E, "test-n": DATA_N };
  const got = (id) => files[id] || null;
  const NOW = { phase: "dusk", rising: false, family: "rain", band: "cool", condition: "rainy" };
  const ALL = [A, B, C, E, N];
  test("shows taking turns: a block each, in the agenda's order, with its summary, where today sits, its title and phases; a hidden show: its part, name and summary", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, ALL);
    assert.deepEqual([w.shows.map((s) => s.id), w.hidden.map((s) => s.id)], [["test-a", "test-b"], ["test-c"]]);
    assert.deepEqual(P.aboutIds(w), ["test-a", "test-b", "test-c"], "the files asked for: the shows due and those hidden behind them");
    const v = P.aboutView(w, got);
    assert.equal(v.full, true);
    assert.deepEqual(v.shows.map((s) => [s.name, s.summary.slice(0, 3), s.where, s.title]), [["Alpha", "SSS", "Today, day 2 of 2", "The day"], ["Beta", "BBB", "Today, the day itself", "The even day"]]);
    assert.deepEqual(v.hidden, [{ id: "test-c", name: "Gamma", part: "after", summary: "C".repeat(120) }]);
    const html = P.aboutHtml(v, w);
    assert.match(html, /<p>Alpha and Beta take turns, one run each\.<\/p>/);
    assert.ok(html.indexOf('data-show="test-a"') < html.indexOf('data-show="test-b"'));
    assert.match(html, /<p>Behind it today \(the overlap rule\): Gamma \(afterglow\)\.<\/p><p><b>Gamma\.<\/b> C{120}<\/p>/);
    assert.doesNotMatch(html, /data-show="test-c"/, "no phases for a hidden show");
    assert.match(html, /<h4>Night<\/h4><p>fire: [^<]*<\/p><p>song: /, "a list: the first opens, the others follow");
    assert.match(html, /<\/section><p class="wx">Weather now: rain, feels cool\.<\/p><p class="wx"><b>Alpha\.<\/b> In rain they walk faster\.<\/p><p>Behind it today/, "several shows: the weather line once, after their blocks, then each show's sentence under its name");
  });
  test("a hidden show whose file failed: its part in the line, no summary paragraph", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, ALL);
    const v = P.aboutView(w, (id) => (id === "test-c" ? null : got(id)));
    assert.deepEqual(v.hidden, [{ id: "test-c", name: "Gamma", part: "after", summary: "" }]);
    const html = P.aboutHtml(v, w);
    assert.match(html, /<p>Behind it today \(the overlap rule\): Gamma \(afterglow\)\.<\/p><\/div>$/);
    assert.doesNotMatch(html, /<b>Gamma\.<\/b>/);
  });
  test("the weather now once, after the shows' blocks, with the show's sentence for the weather family, else the feel band; without one the bare line", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, ALL);
    const v = P.aboutView(w, got), [a, b] = v.shows;
    assert.equal(v.weather, "Weather now: rain, feels cool.");
    assert.equal(a.weather, "In rain they walk faster.");
    assert.equal(b.weather, "", "no sentence in Beta's file: none, no general sentence");
    assert.equal(P.aboutWeather(DATA, { family: "clear", band: "freezing" }), "When it is freezing their breath shows.");
    assert.equal(P.aboutWeather(DATA, { family: "rain", band: "freezing" }), "In rain they walk faster.", "the family first");
    assert.equal(P.aboutWeather(DATA, { family: "fog", band: "mild" }), "");
    const html = P.aboutHtml(v, w);
    assert.match(html, /<h4 class="now">Dawn, morning, afternoon and dusk \(now\)<\/h4>/, "Alpha: before dawn is night's");
    assert.match(html, /<h4>Before dawn and at dawn<\/h4>[^]*<h4 class="now">Morning, afternoon and dusk \(now\)<\/h4>/, "Beta: before dawn apart");
    assert.equal((html.match(/Weather now/g) || []).length, 1, "once for the dialog");
    assert.equal((html.match(/class="wx"/g) || []).length, 2, "the line and Alpha's sentence; Beta has none");
    assert.doesNotMatch(html, /The shows play in the weather as it comes/);
    const one = P.whatsOn(DAY.num(2027, 7, 9), {}, NOW, ALL), h1 = P.aboutHtml(P.aboutView(one, got), one);
    assert.deepEqual(P.aboutView(one, got).shows.map((s) => s.id), ["test-a"]);
    assert.match(h1, /<\/section><p class="wx">Weather now: rain, feels cool\. In rain they walk faster\.<\/p><p>Behind it today/, "one show: its sentence on the line, after its block, before the hidden shows");
    assert.equal(P.aboutView({ ...one, now: { ...one.now, family: null } }, got).shows[0].weather, "", "no weather now: no sentence either");
  });
  test("a feel band unknown (null): no \"feels\" in either view", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, { ...NOW, band: null }, ALL);
    assert.equal(P.weatherLine(w.now), "Weather now: rain.");
    assert.equal(P.aboutView(w, got).weather, "Weather now: rain.");
    const short = P.phaseLines(w).find((p) => p.now).lines.join(" ");
    assert.match(short, /Weather now: rain\. The shows play/);
    assert.doesNotMatch(short + P.aboutHtml(P.aboutView(w, got), w), /feels|null/);
    const free = P.whatsOn(DAY.num(2028, 7, 20), {}, { ...NOW, band: null }, ALL);
    assert.doesNotMatch(P.phaseLines(free).find((p) => p.now).lines.join(" "), /feels|null/);
  });
  test("an entry's own weather sentences win over the file's, key by key", () => {
    const d = { ...DATA, weather: { rain: "Top rain.", clear: "Top clear.", cold: "Top cold." }, days: [{ match: { part: "day" }, phases: { all: "walk" }, weather: { clear: "Own clear." } }, { match: {}, phases: { all: "rest" } }] };
    const [day, other] = d.days;
    assert.equal(P.aboutWeather(d, { family: "clear", band: "mild" }, day), "Own clear.");
    assert.equal(P.aboutWeather(d, { family: "rain", band: "mild" }, day), "Top rain.", "a key the entry leaves out: the file's");
    assert.equal(P.aboutWeather(d, { family: "clear", band: "mild" }, other), "Top clear.");
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, { ...NOW, family: "clear", band: "mild" }, ALL);
    assert.equal(P.aboutView(w, (id) => (id === "test-b" ? { ...d, id: "test-b" } : got(id))).shows[1].weather, "Own clear.");
    const sm = FILES.find((x) => x.id === "sao-martinho-pt").data, wm = P.whatsOn(DAY.num(2027, 11, 11), { shows: { cultures: ["portugal"] } }, { phase: "morning", rising: true, family: "clear", band: "mild" });
    const s = P.aboutView(wm, (id) => (id === sm.id ? sm : null)).shows.find((x) => x.id === sm.id);
    assert.ok(sm.days.some((x) => x.weather && x.weather.clear) && s.weather.endsWith(sm.days.find((x) => x.weather).weather.clear), "São Martinho on the 11th: its day's own sentence");
    const lead = P.aboutView(P.whatsOn(DAY.num(2027, 11, 10), { shows: { cultures: ["portugal"] } }, { phase: "morning", rising: true, family: "clear", band: "mild" }), (id) => (id === sm.id ? sm : null)).shows.find((x) => x.id === sm.id);
    assert.equal(lead.weather, "", "the eve: no sentence for a clear sky");
  });
  test("a turn day with one show's file here and the other's not: the other keeps its part and phases line", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, ALL);
    const v = P.aboutView(w, (id) => (id === "test-b" ? DATA_B : null));
    assert.equal(v.full, true);
    assert.deepEqual([v.shows[0].file, v.shows[0].summary, v.shows[0].groups, v.shows[0].plays], [false, "", null, "Alpha: the day itself, day 2 of 2."]);
    const html = P.aboutHtml(v, w);
    assert.match(html, /<section class="show" data-show="test-a"><p><b>Alpha\.<\/b><\/p><p>Alpha: the day itself, day 2 of 2\.<\/p><\/section>/);
    assert.match(html, /data-show="test-b"><p><b>Beta\.<\/b> B{120}<\/p><p class="where"><b>Today, the day itself\. The even day<\/b><\/p>/);
    const lim = makeSeason({ id: "test-a", name: "Alpha", date: DATE.fixed(7, 9, 7, 10), parts: { day: { phases: ["dusk", "night"] } } });
    const wl = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [lim, B]);
    assert.equal(P.aboutView(wl, (id) => (id === "test-b" ? DATA_B : null)).shows[0].plays, "Alpha: the day itself, day 2 of 2. Alpha plays only at dusk and night.");
    assert.equal(P.aboutView(w, () => null).full, false, "no file here: the short view");
  });
  test("nothing plays in the phase now: \"Nothing plays then.\" under the heading marked (now); the weather after the block", () => {
    const w = P.whatsOn(DAY.num(2027, 7, 11), {}, NOW, ALL);
    const [s] = P.aboutView(w, got).shows;
    assert.equal(s.id, "test-a");
    const g = s.groups.find((x) => x.now);
    assert.deepEqual([g.title, g.texts], ["Dusk (now)", ["Nothing plays then."]]);
    assert.match(P.aboutHtml(P.aboutView(w, got), w), /<h4 class="now">Dusk \(now\)<\/h4><p>Nothing plays then\.<\/p><\/section><\/section>/);
    assert.match(P.aboutHtml(P.aboutView(w, got), w), /<\/section><p class="wx">Weather now: rain, feels cool\.<\/p><p class="wx"><b>Alpha\.<\/b> In rain they walk faster\.<\/p><\/div>$/);
  });
  test("a day without a holiday: the everyday shows in the long view, matched by id whatever their entry's part, with their phases", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 20), {}, { ...NOW, phase: "night", family: "snow", band: "freezing" }, ALL);
    assert.deepEqual(P.aboutIds(w), ["test-e", "test-n"]);
    const v = P.aboutView(w, got);
    assert.equal(v.full, true);
    assert.deepEqual(v.shows.map((s) => [s.id, s.where, s.title, s.groups.map((g) => [g.title, g.texts])]), [
      ["test-e", "", "While it snows", [["Dawn, morning, afternoon, dusk and night (now)", ["Build-text"]]]],
      ["test-n", "", "On a warm night", [["Before dawn and night (now)", ["Cat-text"]]]],
    ], "Nightfolk plays at night only (its condition's phases): before dawn and night are neighbours as shown");
    const html = P.aboutHtml(v, w);
    assert.match(html, /^<div class="ab"><h3>About today<\/h3><p>No holiday today\.<\/p><section class="show" data-show="test-e"><p><b>Snowfolk\.<\/b> E{120}<\/p><p class="where"><b>While it snows<\/b><\/p>/);
    assert.match(html, /<\/section><p class="wx">Weather now: snow, feels freezing\.<\/p><p class="wx"><b>Snowfolk\.<\/b> It plays only while it snows\.<\/p><p>The weather fits now: Snowfolk and Nightfolk take turns, one run each\.<\/p><\/div>$/, "the weather line once, after the blocks, then each show's sentence under its name");
    assert.equal((html.match(/Weather now/g) || []).length, 1);
    assert.equal(P.aboutView(w, () => null).full, false);
    const real = ["fireflies", "snowman"].map((id) => FILES.find((x) => x.id === id).data);
    const wr = P.whatsOn(DAY.num(2026, 7, 1), {}, { phase: "night", rising: false, family: "clear", band: "warm" }, T.SEASONS.filter((s) => s.kind !== "weather" || real.some((x) => x.id === s.id)));
    const vr = P.aboutView(wr, (id) => real.find((x) => x.id === id) || null);
    assert.deepEqual(vr.shows.map((s) => [s.id, s.groups.length > 0, s.title]), [["fireflies", true, real[0].days[0].title], ["snowman", true, real[1].days[0].title]]);
  });
  test("the sources line: the publishers of the shows shown (hidden ones too), once each, a link when there is a url, escaped", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, ALL);
    const v = P.aboutView(w, got);
    assert.deepEqual(v.sources.map((x) => [x.publisher, x.url]), [["Wikipedia", "https://en.wikipedia.org/wiki/Alpha"], ["Alpha Society", "https://alpha.example/"], ["Town & \"Gown\" <Society>", ""], ["Gamma Press", "https://gamma.example/"]]);
    const h = P.sourcesHtml(v.sources);
    assert.equal(h, '<p class="src">Sources: <a href="https://en.wikipedia.org/wiki/Alpha" target="_blank" rel="noopener noreferrer">Wikipedia</a>, <a href="https://alpha.example/" target="_blank" rel="noopener noreferrer">Alpha Society</a>, Town &amp; &quot;Gown&quot; &lt;Society&gt;, <a href="https://gamma.example/" target="_blank" rel="noopener noreferrer">Gamma Press</a></p>');
    assert.deepEqual(P.aboutSources([{ sources: [{ publisher: "P" }, { publisher: "P", title: "T \"q\"", url: "https://p.example/?a=1&b=2" }] }]), [{ publisher: "P", title: "T \"q\"", url: "https://p.example/?a=1&b=2" }], "a later entry with a url gives the link");
    assert.equal(P.sourcesHtml(P.aboutSources([{ sources: [{ publisher: "P", title: "T \"q\"", url: "https://p.example/?a=1&b=2" }] }])), '<p class="src">Sources: <a href="https://p.example/?a=1&amp;b=2" target="_blank" rel="noopener noreferrer" title="T &quot;q&quot;">P</a></p>');
    assert.deepEqual(P.aboutSources([{ sources: [{ publisher: "P", url: "javascript:alert(1)" }] }]), [{ publisher: "P", title: "", url: "" }], "only an https url becomes a link");
    assert.equal(P.sourcesHtml([]), "");
    assert.deepEqual(P.aboutView(P.whatsOn(DAY.num(2028, 7, 20), {}, NOW, ALL), got).sources, [], "everyday shows: none");
  });
  test("a file of the wrong version: the dialog keeps the short view, and the show's file is tried again at the next opening", async () => {
    const warn = console.warn, real = ABOUT.importer, lines = [];
    console.warn = (l) => lines.push(l);
    try {
      const nic = FILES.find((a) => a.id === "nicolinas-pt");
      ABOUT.state.clear();
      ABOUT.importer = () => Promise.resolve({ version: "0.0.1", id: nic.id, default: nic.data });
      const w = P.whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: ["portugal"] } }, { phase: "night", rising: false, family: "partly", band: "freezing" });
      assert.deepEqual(P.aboutIds(w), [nic.id]);
      for (const id of P.aboutIds(w)) assert.equal(await ABOUT.load(id), null);
      const v = P.aboutView(w, (id) => ABOUT.get(id));
      assert.equal(v.full, false, "the short view");
      assert.ok(P.aboutIds(w).some((id) => ABOUT.failed(id)), "the quiet line is due");
      await ABOUT.load(nic.id);
      assert.equal(lines.length, 1, "one console line for the show, not one per opening");
      ABOUT.importer = () => Promise.resolve({ version: T.VERSION, id: nic.id, default: nic.data });
      assert.equal(await ABOUT.load(nic.id), nic.data);
      assert.equal(P.aboutView(w, (id) => ABOUT.get(id)).full, true);
    } finally {
      ABOUT.importer = real;
      ABOUT.state.clear();
      console.warn = warn;
    }
  });
  test("the hour after solar noon reaches the dialog's data (now.noon), unknown as null", () => {
    assert.equal(P.whatsOn(DAY.num(2027, 5, 1), {}, { phase: "afternoon", noon: true }).now.noon, true);
    assert.equal(P.whatsOn(DAY.num(2027, 5, 1), {}, { phase: "afternoon" }).now.noon, null);
  });
  const nicolinas = () => FILES.find((a) => a.id === "nicolinas-pt");
  const PT = { shows: { cultures: ["portugal"] } };
  test("Nicolinas on 6 December 2026 in the evening reads as the sample: merged phases, before dawn apart, the day's title, the bare weather line, its sources", () => {
    const nic = nicolinas();
    const w = P.whatsOn(DAY.num(2026, 12, 6), PT, { phase: "night", rising: false, family: "partly", band: "freezing", condition: "partlycloudy" });
    const v = P.aboutView(w, (id) => (id === nic.id ? nic.data : null)), [s] = v.shows;
    assert.equal(s.where, "Today, day 8 of 9");
    assert.equal(s.title, "6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)");
    assert.deepEqual(s.groups.map((g) => g.title), ["Before dawn and at dawn", "Morning, afternoon, dusk and night (now)"]);
    assert.deepEqual(s.groups.map((g) => g.texts), [[nic.data.scenes.fitas], [nic.data.scenes.macas]]);
    assert.equal(s.summary, nic.data.summary);
    assert.equal(s.weather, "", "no sentence for a partly cloudy sky: the bare line");
    const html = P.aboutHtml(v, w);
    assert.match(html, /<h4 class="now">Morning, afternoon, dusk and night \(now\)<\/h4><p>[^<]+<\/p><\/section><\/section><p class="wx">Weather now: partly cloudy, feels freezing\.<\/p><\/div>$/);
    assert.deepEqual(v.sources.map((x) => x.publisher), [...new Set(nic.data.sources.map((x) => x.publisher))]);
    assert.match(P.sourcesHtml(v.sources), /^<p class="src">Sources: <a href="https:\/\/[^"]+" target="_blank" rel="noopener noreferrer"/);
    const rain = P.aboutView({ ...w, now: { ...w.now, family: "rain" } }, (id) => (id === nic.id ? nic.data : null)).shows[0];
    assert.equal(rain.weather, nic.data.weather.rain);
  });
  const keyed = (data, s) => s.groups.map((g) => [g.title, g.texts.map((t) => Object.keys(data.scenes).find((k) => data.scenes[k] === t) || t)]);
  test("Nicolinas on 30 November: each scene once, under all the phases it plays in; the phase now marked in each heading with it", () => {
    const nic = nicolinas();
    const w = P.whatsOn(DAY.num(2026, 11, 30), PT, { phase: "morning", rising: true, family: "clear", band: "cold" });
    const [s] = P.aboutView(w, (id) => (id === nic.id ? nic.data : null)).shows;
    assert.equal(s.where, "Today, day 2 of 9");
    assert.deepEqual(keyed(nic.data, s), [
      ["Before dawn, dawn and morning (now)", ["raise"]],
      ["Before dawn", ["watch"]],
      ["Dawn", ["alvorada"]],
      ["Morning (now) and afternoon", ["answer"]],
      ["Dusk and night", ["march"]],
    ]);
    assert.deepEqual(s.groups.map((g) => g.now), [true, false, false, true, false]);
    const eve = P.aboutView({ ...w, now: { ...w.now, phase: "night", rising: false } }, (id) => (id === nic.id ? nic.data : null)).shows[0];
    assert.deepEqual(eve.groups.map((g) => g.title), ["Before dawn, dawn and morning", "Before dawn", "Dawn", "Morning and afternoon", "Dusk and night (now)"]);
  });
  test("Oud en Nieuw on 31 December: the evening's two scenes, in the other order at night, under one heading in the dusk's order", () => {
    const on = FILES.find((a) => a.id === "oud-en-nieuw-nl");
    const w = P.whatsOn(DAY.num(2026, 12, 31), { shows: { cultures: ["netherlands"] } }, { phase: "dusk", rising: false, family: "clear", band: "cold" });
    const s = P.aboutView(w, (id) => (id === on.id ? on.data : null)).shows.find((x) => x.id === on.id);
    assert.deepEqual(keyed(on.data, s), [["Before dawn", ["quiet"]], ["Dawn and morning", ["stall"]], ["Afternoon", ["plate"]], ["Dusk (now) and night", ["oliebollen", "midnight"]]]);
  });
  test("Moș Nicolae on 6 December at night: the filling, before dawn and again at night, is one heading marked now", () => {
    const mn = FILES.find((a) => a.id === "mos-nicolae-ro");
    const w = P.whatsOn(DAY.num(2026, 12, 6), {}, { phase: "night", rising: false, family: "snow", band: "freezing" });
    const s = P.aboutView(w, (id) => (id === mn.id ? mn.data : null)).shows.find((x) => x.id === mn.id);
    assert.deepEqual(keyed(mn.data, s), [["Before dawn, dawn and night (now)", ["fill"]], ["Morning, afternoon and dusk", ["joy"]]]);
  });
});
