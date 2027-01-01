// Korinđanje on the mock dashboard, one test for each review line: the gate
// (the hand behind the ear, the one big note, walnuts into the bag and the
// mitten), the flats, the last gate, home, the afternoon, the small hours, the
// weather, a narrow card and a phone with no wide card. Dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "korindjanje-rs";
const cfg = (wx = {}) => ({ ...only(ID), breaks: false, seasonal_preview: `${ID}:day`, preview: { date: "2027-01-06", temperature: 2, phase: "dusk", condition: "partlycloudy", ...wx } });

// Every frame: who is on screen in which pose ("girl:holdSing"), what is held
// or thrown (data-look), and the moments the review lines name (rec.flags).
const install = (p) => p.evaluate((ID) => {
  const I = window.sfTest.season(ID).internals;
  const rec = (window.__rec = { seen: new Set(), flags: new Set(), moments: {}, order: [], umbrellas: 0 });
  const all = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)];
  const shown = (el) => { if (!el || +getComputedStyle(el).opacity <= 0.5) return false; const r = el.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; };
  const frame = (img, w) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w) || 0;
  const names = (k) => (k === "ride" ? I.RIDE : k === "dog" ? I.DOGS : I.NAMES[k]);
  const flag = (k, v) => { if (v && !rec.flags.has(k)) { rec.flags.add(k); rec.order.push(k); } };
  const tick = () => {
    const who = {};
    for (const el of all("[data-sf-actor]")) {
      if (!shown(el)) continue;
      const kind = el.dataset.sfActor.replace("korindjanje-", ""), img = el.querySelector("img.st");
      const n = names(kind), pose = n ? n[frame(img, parseFloat(el.style.width))] : "";
      (who[kind] = who[kind] || []).push({ el, pose });
      rec.seen.add(kind);
      rec.seen.add(`${kind}:${pose}`);
    }
    const at = (k) => who[k] && who[k][0], mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
    const looks = all("[data-look]").filter(shown).map((e) => e.dataset.look);
    for (const l of looks) rec.seen.add(`look:${l}`);
    rec.umbrellas += all('[data-look="umbrella"]').length;
    const notes = all(".sf-note").filter(shown), big = all(".sf-bignote").filter(shown);
    const gate = document.querySelector("#skyfolk-decor [data-gate]");
    const gateFrame = gate ? frame(gate.querySelector("img"), parseFloat(gate.style.width)) : -1;
    const bag = all('[data-look="bag"]').find(shown);
    const bagFrame = bag && bag.querySelector("img").width > bag.offsetWidth * 5 ? frame(bag.querySelector("img"), bag.offsetWidth) : -1;
    if (bagFrame >= 0) rec.seen.add(`bag:${bagFrame}`);
    flag("gate-shut", gateFrame === 0);
    flag("window", !!document.querySelector("#skyfolk-decor [data-window]"));
    flag("deaf", at("woman") && at("woman").pose === "deaf" && gateFrame >= 2);
    flag("shout", at("small") && at("small").pose === "shout" && big.length === 1 && (!at("dog") || at("dog").pose === "flat"));
    flag("nuts", looks.includes("nuts"));
    flag("mitten", at("small") && looks.includes("walnut") && ["take", "shut"].includes(at("small").pose));
    flag("note", notes.length > 0);
    const doors = [...document.querySelectorAll("#skyfolk-decor [data-door]")];
    const open = doors.filter((d) => frame(d.querySelector("img"), parseFloat(d.style.width)) === 1).length;
    flag("two-doors", open === 2 && at("girl") && ["floor", "beside"].includes(at("girl").pose) && who.young && who.tall && mid(at("girl").el) > Math.min(mid(at("young").el), mid(at("tall").el)) && mid(at("girl").el) < Math.max(mid(at("young").el), mid(at("tall").el)));
    flag("legs", !!at("legs") && !at("small"));
    flag("legs-back", rec.flags.has("legs") && !at("legs") && !!at("small"));
    flag("loaded", !!at("ride") && looks.includes("bag") && !!at("girl") && !!at("boy"));
    flag("turned-over", at("man") && at("man").pose === "over");
    flag("coin", !!at("ride") && looks.includes("coin") && at("ride").pose === "peer");
    flag("asleep", !!at("small") && !!at("small").el.style && frame(at("small").el.querySelector("img.st"), parseFloat(at("small").el.style.width)) >= 2 && !!at("table"));
    flag("heaps", looks.some((l) => l.startsWith("heap")) && looks.includes("pile"));
    flag("under-table", !!at("dog") && at("dog").pose === "push" && !!at("table"));
    flag("upside", bagFrame === 10);
    flag("mouth-shut", rec.flags.has("upside") && at("small") && at("small").pose === "chin");
    flag("no", at("small") && ["no1", "no2"].includes(at("small").pose));
    flag("not-yet", at("man") && at("boy") && at("boy").pose.startsWith("notyet"));
    flag("tipped", rec.flags.has("not-yet") && looks.includes("nuts"));
    flag("dog-howl", at("dog") && at("dog").pose === "howl" && notes.length === 1 && gateFrame === 0);
    flag("snow", all('[data-look="snow"]').some(shown));
    flag("breath", all(".sf-breath").some(shown));
    flag("cloud", all(".sf-cloud").some(shown));
    if (notes.length) { const x = mid(notes[0]); if (rec.moments.note == null) rec.moments.note = x; else rec.moments.drift = x - rec.moments.note; }
    if (at("girl") && at("father") && at("small") && rec.flags.has("gate-shut")) rec.moments.row = Math.abs(mid(at("father").el) - mid(at("small").el));
    requestAnimationFrame(tick);
  };
  tick();
}, ID);
const rec = (p) => p.evaluate(() => ({ seen: [...window.__rec.seen], flags: window.__rec.order.slice(), umbrellas: window.__rec.umbrellas, moments: window.__rec.moments }));
const has = async (p, k, ms = 60000) => { try { await until(p, (k) => window.__rec.flags.has(k), k, ms); } catch (e) { const r = await rec(p); throw new Error(`${k} not seen: ${r.flags.join(", ")} | ${r.seen.join(" ")}`); } };
const before = (flags, a, b) => assert.ok(flags.indexOf(a) >= 0 && flags.indexOf(a) < flags.indexOf(b), `${a} before ${b}: ${flags.join(", ")}`);
// The demo's home view on a phone, whose main card is a wide one.
const win = { mode: "window", query: { demo: "home" }, viewport: PHONE };

describe("Korinđanje", () => {
  h.test("dusk: the old woman hears nothing, the smallest sings, walnuts into the bag and his mitten, then the flats", async (p) => {
    await install(p);
    await has(p, "legs-back", 160000);
    const r = await rec(p);
    for (const [a, b] of [["gate-shut", "deaf"], ["deaf", "shout"], ["shout", "nuts"], ["nuts", "mitten"], ["mitten", "two-doors"], ["two-doors", "legs"]]) before(r.flags, a, b);
    for (const k of ["woman:deaf", "woman:cheek", "dog:howl", "dog:flat", "girl:holdLoud", "look:apple", "look:sweets", "bag:1", "bag:2", "young", "tall"]) assert.ok(r.seen.includes(k), k);
    assert.ok(!r.seen.includes("father:sing") && !r.seen.includes("small:sing"), "only the girl and the boy sing");
    assert.equal(r.umbrellas, 0);
  }, { ...win, cfg: cfg(), timeout: 210000 });

  h.test("night: the bag between two, the smallest on his father's shoulders, the bowl turned over, the coin, then home", async (p) => {
    await install(p);
    await has(p, "under-table", 160000);
    const r = await rec(p);
    for (const [a, b] of [["loaded", "turned-over"], ["turned-over", "coin"], ["coin", "heaps"], ["heaps", "asleep"], ["asleep", "under-table"]]) before(r.flags, a, b);
    assert.ok(!r.seen.includes("small:shout"), "the smallest does not sing");
    assert.ok(!r.flags.includes("nuts"), "the bowl is empty");
  }, { ...win, cfg: cfg({ phase: "night", condition: "clear-night" }), timeout: 210000 });

  h.test("afternoon: the empty bag upside down, a shut mouth, then not yet at the gate", async (p) => {
    await install(p);
    await has(p, "tipped", 140000);
    const r = await rec(p);
    for (const [a, b] of [["upside", "mouth-shut"], ["mouth-shut", "no"], ["no", "not-yet"], ["not-yet", "tipped"]]) before(r.flags, a, b);
    assert.ok(!r.flags.includes("window"), "the window is dark");
    assert.ok(!r.seen.includes("small:shout"));
  }, { ...win, cfg: cfg({ phase: "afternoon", condition: "sunny" }), timeout: 180000 });

  h.test("the small hours: the dog howls before the shut gate, one note", async (p) => {
    await install(p);
    await has(p, "dog-howl");
    const r = await rec(p);
    assert.ok(!r.flags.includes("window"));
    assert.ok(!r.seen.includes("girl") && !r.seen.includes("small"));
  }, { ...win, cfg: cfg({ phase: "night", condition: "clear-night", rising: true }) });

  h.test("rain: hoods up and no umbrella", async (p) => {
    await install(p);
    await has(p, "nuts");
    const r = await rec(p);
    assert.equal(r.umbrellas, 0);
    assert.ok(r.seen.includes("girl:holdSing"));
  }, { ...win, cfg: cfg({ condition: "rainy", temperature: 5 }) });

  h.test("snow and frost: snow on hats and the roof, breath, a cloud over the smallest", async (p) => {
    await install(p);
    await has(p, "shout");
    await has(p, "cloud", 5000);
    const r = await rec(p);
    assert.ok(r.flags.includes("snow") && r.flags.includes("breath"), r.flags.join());
  }, { ...win, cfg: cfg({ condition: "snowy", temperature: -4 }) });

  h.test("storm: the family closer, the notes to one side", async (p) => {
    await install(p);
    await has(p, "deaf");
    const r = await rec(p);
    assert.ok(r.moments.row < 118, `closer: ${r.moments.row} | ${r.flags.join()} | ${r.seen.join(" ")}`);
    assert.ok(r.moments.drift > 0, `notes fly to one side: ${r.moments.drift}`);
    assert.equal(r.umbrellas, 0);
  }, { ...win, cfg: cfg({ condition: "lightning-rainy", temperature: 5 }) });

  h.test("26 degrees: the hot sheets", async (p) => {
    await install(p);
    await has(p, "deaf");
    const hot = await p.evaluate((ID) => window.sfTest.season(ID).internals.variantOf(window.sfTest.season(ID).internals.planOf({ phase: "dusk", family: "partly", condition: "partlycloudy", temperature: 26, band: "warm", lastPhase: "night" }), 1), ID);
    assert.equal(hot, "hot");
  }, { ...win, cfg: cfg({ temperature: 26 }) });

  h.test("a narrow card: the old woman, the smallest and the big girl, no window", async (p) => {
    await install(p);
    await has(p, "deaf");
    const r = await rec(p);
    assert.ok(!r.flags.includes("window"));
    assert.ok(r.seen.includes("girl") && r.seen.includes("small") && !r.seen.includes("boy") && !r.seen.includes("father") && !r.seen.includes("dog"), r.seen.join());
  }, { mode: "window", cfg: cfg(), query: { cols: 2, stack: "0" }, viewport: { width: 500, height: 900 } });
});
