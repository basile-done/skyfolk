// Año Nuevo on the mock dashboard: one test for each line of the review links.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ano-nuevo-mx";
const cfg = (wx = {}, day = 0) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: day ? "2028-01-01" : "2027-12-31", temperature: 12, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 280000 };
// A recorder, every 80 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.__starts = 0;
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window for the whole test
  let was = "";
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const stage = document.querySelector("[data-pm-scene]") || root, d = stage.dataset;
    const seen = (a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, p: a.dataset.pose, door: a.dataset.door, x: r.left + r.width / 2, y: r.bottom }; });
    const set = document.querySelector('[data-sf-decor="ano-nuevo"]'), q = (s) => set && set.querySelector(`[data-an="${s}"]`);
    const all = (s) => [...root.querySelectorAll(s)];
    const shown = (e) => getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.3;
    const bowls = all('[data-pm="bowl"]').filter(shown).map((b) => +b.dataset.count);
    const key = actors.length || all('[data-an="prop"]').length ? d.pmScene : "";
    if (key && key !== was) __starts++;
    was = key;
    __rec.push({
      scene: d.pmScene, actors, bowls, props: all('[data-an="prop"]').filter(shown).map((e) => e.dataset.pm),
      spare: all('[data-pm="bowl"][data-spare]').map((b) => +b.dataset.count), case: !!q("case"), street: !!q("street"), kept: !!q("kept-table"),
      xs: all('[data-sf-actor], [data-an="prop"]').filter((e) => shown(e) && (!e.dataset.sfActor || seen(e))).map((e) => { const r = e.getBoundingClientRect(), c = r.left + r.width / 2, w = e.dataset.sfActor ? 10 : r.width / 2; return [c - w, c + w, e.dataset.sfActor || e.dataset.pm]; }),
      card: q("floor") && (() => { const r = q("floor").getBoundingClientRect(); return [r.left, r.right]; })(),
      chime: +d.anChime || 0, marks: { ...d }, seats: all('[data-an="seat"]').length, stools: all('[data-an="stool"]').length,
      table: all('[data-an="table"]').length, fingers: all('[data-an="fingers"]').map((e) => +e.dataset.n), breath: all('[data-pm="breath"]').length,
      clock: (q("clock") || { dataset: {} }).dataset.hands, room: !!set, door: (q("panel") || { dataset: {} }).dataset.open, window: !!q("window"), nativity: !!q("nativity"),
      tables: all('[data-an="table"], [data-an="kept-table"]').map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width)].join(); }),
      standing: all('[data-pm="bowl"], [data-an="kept-dish"][data-pm="bowl"]').length, tilt: all('[data-pm="bowl"][data-how="tilt"]').length, minute: (() => { const m = q("minute"); return m ? +m.getAttribute("transform").match(/-?\d+/)[0] : null; })(),
      wall: !!q("wall"), winX: q("window") && (() => { const r = q("window").firstElementChild.getBoundingClientRect(); return r.left + r.width / 2; })(), low: [...root.querySelectorAll('[data-pm="basin"], [data-pm="stack"], [data-pm="tray"]')].map((e) => e.dataset.pm),
      snow: !!q("sillsnow"), casement: !!q("casement"), umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 80);
});
const seenAll = async (p, fn, ms = 90000) => { await until(p, fn, null, ms); return p.evaluate(() => __rec); };
const nextStarts = (p, n = 2, ms = 60000) => until(p, (k) => __starts >= k, n, ms);
const pose = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p === name));
const names = (s) => s.actors.map((a) => a.n);
const of = (r, scene) => r.filter((s) => s.scene === scene);
const clean = (r) => assert.ok(r.every((s) => !s.umbrella && !s.props.some((x) => /bottle|glass|firework/.test(x))), "no umbrella, no bottle, no glass, no fireworks");
// (the small one is lifted by whoever carries him, and is embraced on his feet)
const embraced = (e) => { const held = new Set(e.flatMap((s) => s.actors.filter((a) => /^hug/.test(a.p)).map((a) => a.n))); assert.deepEqual([...held].sort(), [...new Set(e.flatMap(names))].sort(), "everybody present is embraced"); };
const inside = (r) => { for (const s of r) if (s.card) for (const [l, x, n] of s.xs) assert.ok(l >= s.card[0] - 1 && x <= s.card[1] + 1, `${n} inside the card: ${l} to ${x} in ${s.card}`); };
const marked = (r, k) => r.some((s) => s.marks[k] != null);

// one table, of one length, in one place, for as long as there is one
const oneTable = (r) => assert.equal(new Set(r.flatMap((s) => s.tables)).size, 1, "one table in one place");
// the door is opened and shut by a hand
const byHand = (r) => { let n = 0; for (let i = 1; i < r.length; i++) if (r[i].door !== r[i - 1].door && r[i].door != null && r[i - 1].door != null) { n++; assert.ok(r.slice(Math.max(0, i - 8), i + 9).some((s) => s.actors.some((a) => a.door)), `a hand at the door: ${i}`); } return n; };

describe("Año Nuevo", () => {
  h.test("the small hours of 1 January: twelve chimes, then the embraces and the suitcase (A1-A5)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anShut != null && s.scene === "suitcase"), 200000);
    const t = of(r, "twelve");
    // A1: six round the table, the clock upright, green grapes, one at the mouth
    const first = t.find((s) => s.chime === 2 && s.actors.some((a) => a.p.startsWith("bite")));
    assert.ok(first && first.actors.length === 6 && first.table === 1 && first.clock === "up", JSON.stringify(first));
    assert.equal(Math.max(...t.map((s) => s.chime)), 12);
    const full = t.filter((s) => s.chime === 1 && s.bowls.length >= 7);
    assert.ok(full.length && full[0].bowls.length === 7 && full[0].bowls.every((n) => n === 12), `all seven full at the first chime: ${full[0] && full[0].bowls}`);
    // nobody touches the seventh while the clock strikes; after the laughing it goes round, and is eaten up, one grape at a time out of somebody's hand
    const before = t.filter((s) => s.spare.length && s.marks.anShare == null), shared = t.filter((s) => s.marks.anShare != null).map((s) => s.spare[0]).filter((n) => n != null);
    assert.ok(before.length && before.every((s) => s.spare.join() === "12"), "nobody eats the seventh at the chimes");
    assert.ok(shared.length > 20 && shared[0] === 12 && shared[shared.length - 1] === 0 && shared.every((n, i) => !i || (n <= shared[i - 1] && shared[i - 1] - n <= 2)), `shared out: ${[...new Set(shared)]}`);
    // at each chime the bowls tilt
    for (let k = 1; k <= 10; k++) assert.ok(t.some((s) => s.chime === k && s.tilt >= 3), `chime ${k}: the bowls tilt`);
    // A2: full cheeks, the boy with a grape in each hand, his sister taps
    assert.ok(pose(t, "brother", "both") && pose(t, "girl", "tapA") && pose(t, "mother", "bite2") && pose(t, "father", "bite2w"));
    // A3: every bowl empty, one upside down, hands over mouths
    const end = t.find((s) => s.props.includes("bowlDown") && s.actors.some((a) => /cover/i.test(a.p)));
    assert.ok(end && end.spare.join() === "12" && end.bowls.filter((n) => n).join() === "12", `all empty but the seventh: ${end && end.bowls}`);
    // A4: embraces, the boy lifted, the dog
    const e = of(r, "embrace");
    assert.ok(e.some((s) => s.actors.filter((a) => /^hug/.test(a.p)).length >= 4) && pose(e, "father", "lift") && e.some((s) => s.props.includes("dog")));
    assert.ok(e.every((s) => s.bowls.every((n) => n === 0)));
    embraced(e);
    oneTable(r);
    assert.ok(e.filter((s) => s.actors.length).every((s) => s.bowls.length === 7), "the seven bowls stay on it");
    assert.ok(byHand(r) >= 2, "opened and shut by a hand");
    assert.ok(r.filter((s) => s.room).every((s) => s.case), "the suitcase stands by the door all along");
    assert.ok(r.some((s) => s.kept && !s.actors.length), "the table stays between two sequences");
    // A5: the hand on the suitcase by the open door, a hand on his arm
    const u = of(r, "suitcase");
    assert.ok(u.some((s) => s.door === "1" && s.street && s.case && s.actors.some((a) => a.n === "uncle" && /^case/.test(a.p)) && s.actors.some((a) => a.n === "grandma" && a.p === "pat")));
    assert.ok(u.filter((s) => s.room).every((s) => s.clock === "past"));
    // the room stays from one sequence to the next
    assert.ok(r.slice(r.findIndex((s) => s.room)).every((s) => s.room), "the room never goes");
    clean(r);
  }, { ...view, cfg: cfg({ rising: true }, 1), timeout: 300000 });

  h.test("31 December, morning: the sweeping towards the door, feet up, the broom handed on (A6, A7)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anHanded != null));
    const s = of(r, "sweep");
    assert.ok(pose(s, "mother", "sweep2") && s.some((x) => x.door === "1" && x.props.some((n) => /^dust/.test(n))));
    const xs = s.flatMap((x) => x.actors.filter((a) => a.n === "mother" && /^sweep/.test(a.p)).map((a) => a.x));
    assert.ok(xs.every((v, i) => !i || v >= xs[i - 1] - 1), "she only moves towards the door");
    assert.ok(pose(s, "brother", "sitLift") && pose(s, "grandma", "sitWashUp") && s.every((x) => x.actors.every((a) => !/brother|grandma/.test(a.n)) || x.seats === 2), JSON.stringify(s.find((x) => x.seats !== 2)));
    assert.ok(marked(s, "anSneeze") && pose(s, "girl", "upright"));
    // one broom, from hand to hand: for a moment both hold it
    assert.ok(marked(s, "anBoth") && s.findIndex((x) => x.marks.anBoth != null) < s.findIndex((x) => x.marks.anHanded != null));
    clean(r);
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "morning", condition: "sunny", rising: true }) });

  h.test("31 December, afternoon: swept over the threshold, then the grapes counted (A8, A9)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anTwo != null), 150000);
    const s = of(r, "sweep-out");
    assert.ok(marked(s, "anOver") && marked(s, "anStep") && marked(s, "anScratch") && pose(s, "girl", "uprightDown"));
    assert.ok(s.some((x) => x.door === "1" && x.street), "a strip of street beyond the step");
    // the dog walks out, and a hand opens and shuts the door for him
    assert.ok(marked(s, "anDogOut") && byHand(s) >= 3);
    const g = of(r, "grapes-count");
    // bowl after bowl is filled, a few grapes at a time; the water falls into a basin
    const sums = g.filter((x) => x.bowls.length === 7).map((x) => x.bowls.reduce((a, b) => a + b, 0));
    assert.ok(new Set(sums).size >= 10, `filled by hand: ${[...new Set(sums)]}`);
    assert.ok(g.some((x) => x.low.includes("basin")));
    assert.ok(g.some((x) => x.fingers.join() === "5,5"), "ten small fingers");
    assert.ok(g.some((x) => x.fingers.join() === "5,5,2"), "and two of hers");
    assert.ok(g.some((x) => x.bowls.length === 7 && x.bowls.every((n) => n === 0)) && g.some((x) => x.bowls.length === 7 && x.bowls.every((n) => n === 12)));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "sunny" }), timeout: 200000 });

  h.test("dusk: the cloth, seven bowls, the suitcase stood by the door (A10)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anCase != null));
    assert.ok(r.some((s) => s.props.includes("sheet")) && r.some((s) => s.bowls.length === 7) && pose(r, "uncle", "case") && r.some((s) => s.props.includes("suitcase")));
    assert.ok(r.filter((s) => s.bowls.length).every((s) => s.bowls.every((n) => n === 12)), "the bowls come full from the afternoon");
    clean(r);
    assert.ok(r.some((s) => s.low.includes("tray")), "the bowls come in on a tray");
    await nextStarts(p);
    // once brought it stays, from the first sequence to the next
    const last = await p.evaluate(() => __rec.slice(__rec.findIndex((s) => s.marks.anCase != null)));
    assert.ok(last.every((s) => s.case || s.props.includes("suitcase")) && last[last.length - 1].case);
    assert.ok(byHand(await p.evaluate(() => __rec)) >= 2, "she opens the door for him, he shuts it");
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "partlycloudy" }) });

  h.test("night: the bowls under the clock, then waiting (A11, A12)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "waiting" && s.actors.some((a) => a.p === "sitUp")));
    const b = of(r, "bowls");
    assert.ok(pose(b, "mother", "holdUp") && b.some((x) => x.actors.some((a) => a.n !== "brother" && a.p === "holdDown")) && b.some((x) => x.stools === 1));
    assert.ok(b.filter((x) => x.room).every((x) => x.clock === "short"));
    // the long hand steps on, he counts his grapes with a finger
    const ticks = [...new Set(b.filter((x) => x.minute != null).map((x) => x.minute))];
    assert.ok(ticks.length >= 3 && ticks.every((m) => m < 0), `${ticks}`);
    assert.ok(pose(b, "brother", "point0") && pose(b, "brother", "point1") && marked(b, "anLook"));
    oneTable(r);
    const w = of(r, "waiting");
    assert.ok(pose(w, "brother", "asleep") && w.some((x) => x.seats >= 4 && x.bowls.includes(12)));
    clean(r);
  }, { ...view, cfg: cfg() });

  h.test("dawn of the 1st: nobody, seven empty bowls, one grape, the dog (A13)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anRolled != null));
    assert.ok(r.every((s) => !s.actors.length));
    assert.ok(r.some((s) => s.bowls.length === 7 && s.bowls.every((n) => n === 0) && s.props.includes("grape") && s.props.includes("dog")));
    assert.ok(r.filter((s) => s.room).every((s) => s.case), "the suitcase still by the door");
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "dawn", condition: "sunny", rising: true }, 1) });

  h.test("afternoon of the 1st: a late meal, the broom in the back doorway (A14)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "sitDipUp")));
    assert.ok(r.some((s) => s.props.includes("broomLean") && s.props.includes("clayPot") && s.case && s.actors.length === 6 && s.seats === 6), "all six at the table, the father too");
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "sunny" }, 1) });

  h.test("strong wind: the dust comes back and is swept out again (A15)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anShut != null));
    assert.ok(marked(r, "anBack") && marked(r, "anGone"));
    assert.ok(r.some((s) => s.props.includes("dust4")) && !marked(r, "anStep"), "low and loose, and she stays inside");
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "windy" }) });

  h.test("a 240 px card: four people and the clock (A16)", async (p) => {
    await p.setViewportSize({ width: 520, height: 800 });
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.chime >= 3));
    assert.deepEqual([...new Set(r.flatMap(names))].sort(), ["brother", "girl", "grandma", "uncle"]);
    assert.ok(r.some((s) => s.clock === "up" && !s.nativity));
    assert.ok(r.filter((s) => s.room).every((s) => s.wall && s.window), "the room's own wall, with the window on it");
  }, { ...view, viewport: { width: 520, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg({ rising: true }, 1) });

  for (const [card, width, cols] of [[180, 400, 2], [130, 576, 4]]) h.test(`a ${card} px card: the door, the girl with the broom, the drift; nobody cut, no dog`, async (p) => {
    await p.setViewportSize({ width, height: 800 });
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "grapes-count" && s.bowls.length === 2 && s.actors.length === 2), 90000);
    const s = of(r, "sweep-out");
    const box = s.filter((x) => x.card).pop().card;
    assert.ok(Math.abs(box[1] - box[0] - card) < 4, `${box}`);
    assert.ok(pose(s, "girl", "sweep2") && marked(s, "anOver") && marked(s, "anGone") && marked(s, "anStep") && s.some((x) => x.door === "1" && x.street));
    assert.ok(s.every((x) => !x.props.includes("dog")) && !marked(s, "anScratch"));
    inside(r);
    assert.deepEqual([...new Set(of(r, "grapes-count").flatMap(names))].sort(), ["brother", "girl"]);
  }, { ...view, viewport: { width, height: 800 }, query: { cols, stack: "0" }, cfg: cfg({ phase: "afternoon", condition: "sunny" }) });

  h.test("a card of 500 px: the aunt is there, and embraced too", async (p) => {
    await p.setViewportSize({ width: 540, height: 800 });
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "embrace" && s.marks.anDog != null), 120000), e = of(r, "embrace");
    assert.equal(Math.max(...e.map((s) => s.actors.length)), 7);
    embraced(e);
    inside(r);
  }, { ...view, viewport: { width: 540, height: 800 }, query: { cols: 1, stack: "0" }, cfg: cfg({ rising: true }, 1) });

  h.test("no wide card: a row along the bottom edge under a small clock (A17)", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.chime >= 3));
    const s = r.find((x) => x.chime === 3 && x.actors.length);
    assert.ok(s.actors.length >= 5 && s.clock === "up" && !s.table && !s.nativity && !s.window);
    const vh = await p.evaluate(() => innerHeight);
    assert.ok(s.actors.every((a) => Math.abs(a.y - vh) < 12), "on the bottom edge");
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg({ rising: true }, 1) });

  h.test("no wide card, 1 January: the bowls carried past, the children with the dog, one last grape; nobody in a row", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anLastGrape != null) && __rec.some((s) => s.marks.anStroll != null)), d = of(r, "slow-day");
    assert.ok(d.length && d.every((s) => !s.bowls.length && s.actors.every((a) => !/^(hold|sitDip)/.test(a.p))), "no bowl and no plate held out");
    assert.ok(d.some((s) => s.low.includes("stack") && pose([s], "mother", "carry")) && pose(d, "grandma", "sitGrape") && pose(d, "grandma", "sitGrapeEat"));
    assert.ok(d.some((s) => s.props.includes("dog") && names(s).includes("girl") && names(s).includes("brother")));
    await nextStarts(p);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg({ phase: "afternoon", condition: "sunny" }, 1) });

  h.test("no wide card, dawn of the 1st: a table with the seven empty bowls, the dog and a grape", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.marks.anRolled != null));
    assert.ok(r.every((s) => !s.actors.length));
    assert.ok(r.some((s) => s.bowls.length === 7 && s.bowls.every((n) => n === 0) && s.props.includes("grape") && s.props.includes("dog")));
    await nextStarts(p);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg({ phase: "dawn", condition: "sunny", rising: true }, 1) });

  h.test("cold: shawls, breath at the open door; snow: the sill", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.breath > 0), 90000);
    assert.ok(r.some((s) => s.snow));
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "snowy", temperature: -3 }) });

  h.test("storm: the door stays shut on the chimes' night, the uncle looks at the window", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "suitcase" && s.marks.anShut != null), 200000);
    assert.ok(of(r, "suitcase").every((s) => s.door !== "1"), "shut");
    // he stands before the window, his back to the room
    const at = of(r, "suitcase").filter((s) => pose([s], "uncle", "window"));
    assert.ok(at.length > 10 && at.every((s) => Math.abs(s.actors.find((a) => a.n === "uncle").x - s.winX) <= 8), `at the window: ${at[0] && [at[0].actors.find((a) => a.n === "uncle").x, at[0].winX]}`);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", rising: true }, 1), timeout: 300000 });

  h.test("stopped halfway (the tab hidden): no error, nothing left on the screen", async (p) => {
    const warned = [];
    p.on("console", (m) => { if (/stopped with an error/.test(m.text())) warned.push(m.text()); });
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.chime >= 4));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], #skyfolk-show [data-an="prop"], #skyfolk-show [data-an="table"], [data-sf-decor="ano-nuevo"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg({ rising: true }, 1) });
});
