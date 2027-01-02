// Día de Reyes on the mock dashboard: one test for each line of the review
// links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-de-reyes-mx";
const cfg = (part, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}:0`, preview: { date: part === "lead" ? "2027-01-05" : "2027-01-06", temperature: 14, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 300000 };
const sized = (width) => ({ ...view, viewport: { width, height: 800 }, query: { demo: "home" } });
const FAMILY = ["brother", "father", "girl", "grandma", "mother", "uncle"];
// A recorder, every 60 ms: what is on screen. One long window, so that a
// second sequence comes too.
const install = async (p) => {
  const warned = [];
  p.on("console", (m) => { if (/stopped with an error/.test(m.text())) warned.push(m.text()); });
  await p.evaluate(() => {
    window.__rec = [];
    if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000;
    setInterval(() => {
      const root = document.querySelector("#skyfolk-show");
      if (!root) return;
      const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, l: r.left, r: r.right, t: r.top, b: r.bottom }; };
      const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5)
        .map((a) => ({ n: a.dataset.sfActor, p: a.dataset.pose, ...box(a) }));
      const sets = [...document.querySelectorAll('[data-sf-decor="reyes"]')], q = (s) => sets.map((d) => d.querySelector(`[data-nv="${s}"]`)).find(Boolean);
      const all = (s) => sets.flatMap((d) => [...d.querySelectorAll(`[data-nv="${s}"]`)]);
      const props = [...root.querySelectorAll('[data-nv="prop"]')].filter((e) => +getComputedStyle(e).opacity > 0.3).map((e) => ({ n: e.dataset.pm, of: e.dataset.of, line: e.dataset.line, z: +e.style.zIndex, ...box(e) }));
      const table = root.querySelector('[data-nv="table"]'), quiet = document.querySelector('[data-sf-decor="reyes-room"]');
      const kept = all("kept").map((e) => ({ n: e.dataset.pm, ...box(e) }));
      const win = q("window") || q("ledge");
      window.__rec.push({
        turn: +((document.querySelector("[data-nv-turn]") || root).dataset.nvTurn || 0),
        scene: (document.querySelector("[data-pm-scene]") || root).dataset.pmScene, actors, props, kept, still: all("still").map((e) => e.dataset.who),
        window: win ? box(win) : null, table: table ? box(table) : null, quiet: quiet ? { table: !!quiet.querySelector('[data-nv="walltable"]'), nat: box(quiet.querySelector('[data-nv="nativity"]') || quiet), window: !!quiet.querySelector('[data-nv="window"]') } : null, ledge: !!q("ledge"), nat: q("nativity") ? box(q("nativity")) : null, floor: !!q("floor"), rain: !!q("rain"), lamp: q("lamp") ? box(q("lamp")) : null,
        steam: root.querySelectorAll('[data-pm="steam"]').length, riders: root.querySelectorAll('[data-pm="riders"]').length,
        umbrella: !!root.querySelector('[data-look="umbrella"]'), vw: innerWidth, vh: innerHeight,
      });
    }, 60);
  });
  return warned;
};
const seen = async (p, fn, arg = null, ms = 90000) => { await until(p, fn, arg, ms); return p.evaluate(() => window.__rec); };
// a scene is played to its end: after it the next one starts
const nextStarts = (p, scene) => until(p, (n) => { const first = window.__rec.find((s) => s.scene === n); return first && window.__rec.some((s) => s.turn > first.turn); }, scene, 150000);
const pose = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p === name));
const has = (s, n) => s.props.some((x) => x.n === n) || s.kept.some((x) => x.n === n);
const thing = (s, n) => s.props.find((x) => x.n === n) || s.kept.find((x) => x.n === n);
const who = (r) => [...new Set(r.flatMap((s) => s.actors.map((a) => a.n)))].sort();
// nobody stands in the nativity or walks through it
const clearOfNativity = (r) => assert.ok(r.every((s) => !s.nat || s.actors.every((a) => a.x > s.nat.r)), "the nativity's corner is kept clear");
const noKing = (r) => { twice(r); return theFamily(r); };
// nobody and no toy is on the stage twice
const twice = (r) => { for (const s of r) { const n = s.actors.map((a) => a.n); assert.equal(new Set(n).size, n.length, `${s.scene}: ${n}`); for (const t of ["doll", "car", "ball", "top", "shoe", "knife", "speck", "jug", "chair", "dog"]) { const c = s.props.filter((x) => x.n === t).length; assert.ok(c <= 1, `${s.scene}: ${t}`); } } };
const theFamily = (r) => assert.ok(who(r).every((n) => FAMILY.includes(n)), `only the family: ${who(r)}`);
// the speck, once it lies, is never over the bread
// (and at the end a clear space from every other thing on the table)
const alone = (s) => { const k = thing(s, "speck"), rest = s.props.concat(s.kept).filter((x) => /^(rosca|board|cup|crumbcup|water)/.test(x.n)); return rest.length > 1 && rest.every((x) => k.l - x.r >= 4 || x.l - k.r >= 4) && k.l >= s.table.l && k.r <= s.table.r; };
// the two arms of a's and b's at once, hand on hand
const armsOf = (s, a) => s.props.filter((x) => /^arm/.test(x.n) && x.of === a);
// no arm is longer than a real one, nor lies across the face of somebody else
// (the skin of a face: 12 px wide, 8 px high, under the hair)
const armsFit = (r) => {
  let n = 0;
  for (const s of r) for (const m of s.props) {
    if (!/^arm/.test(m.n) || !m.line) continue;
    const [x0, u0, x1, u1, cap, body] = m.line.split(",").map(Number), own = s.actors.find((a) => a.n === m.of);
    n++;
    assert.ok(Math.hypot(x1 - x0, u1 - u0) <= cap + 2, `${s.scene}: ${m.of}'s arm ${m.line}`);
    if (!own) continue;
    // (their own face: from 5 px over the shoulder)
    for (let k = 0; k <= 20; k++) { const dx = (x1 - x0) * k / 20, up = ((u1 - u0) * k) / 20; assert.ok(Math.abs(x0 + dx - body) > 5 || up < 6 || up > 14, `${s.scene}: ${m.of}'s arm across the own face (${own.p}, ${m.line})`); }
    const far = (x1 > x0 ? 1 : -1);
    for (const a of s.actors.filter((x) => x.n !== m.of && !/^(sit|crouch|chair|feet)/.test(x.p))) {
      const face = { l: a.x - 6, r: a.x + 6, t: a.t + 26, b: a.t + 34 };
      const box = { l: m.l + 4, r: m.r - 4, t: m.t + 4, b: m.b - 4 };
      if (box.r < face.l || box.l > face.r || box.b < face.t || box.t > face.b) continue;
      // along the arm, from its picture's corner to the opposite one
      const down = u1 < u0;
      for (let k = 0; k <= 20; k++) { const px = far > 0 ? box.l + ((box.r - box.l) * k) / 20 : box.r - ((box.r - box.l) * k) / 20, py = down ? box.t + ((box.b - box.t) * k) / 20 : box.b - ((box.b - box.t) * k) / 20; assert.ok(px < face.l || px > face.r || py < face.t || py > face.b, `${s.scene}: ${m.of}'s arm across ${a.n}'s face (${a.p}, ${m.line})`); }
    }
  }
  assert.ok(n > 10, "arms were seen");
};
const offBread = (s) => { const speck = thing(s, "speck"), ring = s.props.concat(s.kept).find((x) => /^rosca/.test(x.n)); return !speck || !ring || speck.x > ring.r - 3; };

describe("Día de Reyes", () => {
  h.test("6 January, afternoon: the rosca is carried in, cut, and the uncle finds the figure", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "uncle" && a.p === "sip")) && window.__rec.some((s) => s.props.some((x) => x.n === "pour")), null, 120000);
    const a = r.filter((s) => s.scene === "rosca");
    // beat 4: six round the table, the ring, the speck held up, pointing, steam
    const held = a.find((s) => s.actors.some((x) => x.n === "uncle" && /^fig/.test(x.p)) && s.actors.filter((x) => /^point/.test(x.p)).length >= 5);
    assert.ok(held, "the figure held up, the others pointing");
    assert.deepEqual(held.actors.map((x) => x.n).sort(), FAMILY);
    assert.ok(held.props.some((x) => /^rosca/.test(x.n)) && a.some((s) => s.steam > 0) && has(held, "cup"));
    // beat 2: father to girl, the knife between the two
    const pass = a.find((s) => s.actors.some((x) => x.n === "girl") && has(s, "knife") && s.props.some((x) => /^arm/.test(x.n)) && s.actors.some((x) => x.n === "father" && x.p !== "smile"));
    assert.ok(pass, "the knife in hands");
    const over = a.find((s) => has(s, "knife") && armsOf(s, "girl").length && armsOf(s, "mother").some((m) => armsOf(s, "girl").some((g) => m.l < g.r && g.l < m.r && m.t < g.b && g.t < m.b)));
    assert.ok(over, "her mother's hand over hers");
    // beat 1: both carry the board; it is never before a face
    assert.ok(a.some((s) => ["mother", "grandma"].every((n) => s.actors.some((x) => x.n === n && x.p === "bear")) && s.props.some((x) => /^board/.test(x.n))), "two carry it");
    for (const s of a) for (const b of s.props.filter((x) => /^(rosca|board)/.test(x.n))) {
      for (const f of s.actors) assert.ok(b.t >= f.t + 20 + 16 || b.r < f.l || b.l > f.r, `${b.n} under ${f.n}'s chin`);
      if (s.table && s.actors.length === 6) assert.ok(b.b <= s.table.b - 11 && b.l >= s.table.l && b.r <= s.table.r, "on the table, not over its edge");
    }
    // beat 6: the stream goes into a cup that is seen, clear of the bread
    const pour = a.find((s) => has(s, "pour")), into = thing(pour, "pour"), cup = pour.props.find((x) => x.n === "cup" && Math.abs(x.x - into.x) < 6);
    assert.ok(cup && Math.abs(cup.t - into.b) <= 4 && cup.l > pour.props.find((x) => /^board/.test(x.n)).r, "into the cup");
    // beat 3 and 5: the slice broken, a hand on the forehead, the speck on the table
    assert.ok(pose(a, "uncle", "halves") && pose(a, "uncle", "halvesUp") && pose(a, "uncle", "figBrow"));
    const first = a.findIndex((s) => has(s, "speck"));
    assert.ok(first > a.findIndex((s) => s.actors.some((x) => x.p === "halves")), "never seen before the slice is broken");
    const end = a[a.length - 1];
    assert.ok(offBread(end) && alone(end), "it lies by itself on the table");
    clearOfNativity(r);
    noKing(r);
    armsFit(a);
    // nothing on or in the ring while no hand is at work, until the figure is found
    for (const s of a.slice(0, first).filter((x) => !x.props.some((e) => /^arm/.test(e.n)))) {
      const ring = s.props.find((x) => /^rosca/.test(x.n));
      for (const k of ring ? s.props.filter((x) => /^(knife|speck|slice|cup|jug)/.test(x.n)) : []) { const [l, r1] = k.n === "knife" ? [k.x - 4, k.x + 4] : [k.l, k.r]; assert.ok(l >= ring.r || r1 <= ring.l || k.b <= ring.t + 6 || k.t >= ring.b - 4, `${k.n} on the ring`); }
    }
    // the jug comes in the uncle's hands
    assert.ok(pose(a, "uncle", "jug") && a.findIndex((s) => has(s, "jug")) > a.findIndex((s) => s.actors.some((x) => x.p === "jug")));
    await nextStarts(p, "rosca");
    // the children's play goes on in the same room: the cut ring on its board, cups and figure stay where they are
    const r2 = await seen(p, () => window.__rec.filter((s) => s.scene === "play" && s.table).length > 5), b = r2.find((s) => s.scene === "play" && s.table);
    for (const n of ["knife", "speck", "jug", "ball", "top", "shoe"]) assert.ok(Math.abs(thing(b, n).x - thing(end, n).x) <= 2, n);
    twice(await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.p === "feetUp"))));
    assert.ok(b.props.some((x) => /^board/.test(x.n)) && b.props.some((x) => /^rosca/.test(x.n)), "the board under the bread");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day") });

  h.test("5 January, dusk: one shoe on the sill, the straw, two noses at the glass", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "mother")) && window.__rec.some((s) => s.actors.some((a) => a.n === "girl" && a.p === "letter")));
    const a = r.filter((s) => s.scene === "shoe");
    assert.ok(a.some((s) => s.actors.some((x) => x.n === "girl") && has(s, "shoe")) && pose(a, "girl", "shoe"), "in both hands");
    assert.ok(a.every((s) => s.props.concat(s.kept).filter((x) => x.n === "shoe").length <= 1), "one shoe only");
    assert.ok(a.some((s) => has(s, "wisps") || has(s, "straw")));
    assert.ok(a.some((s) => s.actors.some((x) => x.n === "brother") && has(s, "straw")));
    assert.ok(a.some((s) => s.actors.filter((x) => x.n === "girl" || x.n === "brother").length === 2 && s.window && s.actors.every((x) => x.n === "mother" || Math.abs(x.x - s.window.x) < 40)), "both at the glass");
    clearOfNativity(r);
    noKing(r);
    await nextStarts(p, "shoe");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("lead", { phase: "dusk" }) });

  h.test("5 January, night: shoe and straw, the dog, then nobody else", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.scene === "sill" && s.riders > 0).length > 3, null, 120000);
    const a = r.filter((s) => s.scene === "sill" && !s.actors.length);
    assert.ok(a.some((s) => has(s, "shoe") && has(s, "straw") && (has(s, "dog") || has(s, "curl"))), "shoe, straw and dog");
    assert.ok(r.filter((s) => s.scene === "sill").slice(-20).every((s) => !s.actors.length));
    noKing(r);
    await nextStarts(p, "sill");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("lead", { phase: "night", condition: "clear-night" }) });

  h.test("6 January, dawn: a top, a doll, a car and a ball; the straw is gone", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.p === "sitCar")) && window.__rec.some((s) => s.actors.some((a) => a.n === "girl" && /^doll|^look/.test(a.p))));
    const a = r.filter((s) => s.scene === "toys");
    assert.ok(a.some((s) => ["top", "doll", "car", "ball", "shoe", "wisps"].every((n) => has(s, n))), "all four round the shoe, three wisps");
    // she points at the wisps themselves
    assert.ok(a.some((s) => armsOf(s, "girl").some((m) => { const w = thing(s, "wisps"); return w && m.l < w.r && m.l > w.l && Math.abs(m.t - w.t) < 14; })), "her hand at the straw's place");
    assert.ok(a.every((s) => !has(s, "straw")));
    assert.ok(pose(a, "brother", "sitCar"));
    assert.deepEqual(who(a), ["brother", "girl"]);
    await nextStarts(p, "toys");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day", { phase: "dawn", rising: true }) });

  h.test("dawn with a second free card: the children's corner plays there, the nativity stays on the first, with no empty table", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "girl" && /^doll/.test(a.p))));
    const a = r.filter((s) => s.scene === "toys");
    const two = a.find((s) => s.quiet && s.actors.length);
    assert.ok(two && two.quiet.nat.b > two.quiet.nat.t && !two.quiet.window && !two.quiet.table && two.window, "one window, one nativity");
    assert.ok(Math.abs(two.quiet.nat.b - two.window.b - 18) > 96 && two.actors.every((x) => Math.abs(x.b - two.window.b - 18) < 6), "on the second card");
    await nextStarts(p, "toys");
    assert.deepEqual(warned, []);
  }, { ...view, query: { demo: "home" }, cfg: cfg("day", { phase: "dawn", rising: true }) });

  h.test("6 January, morning: the car under the table, grandmother lifts her feet", async (p) => {
    const warned = await install(p);
    await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "grandma" && a.p === "feetUp")), null, 150000);
    await p.waitForTimeout(3000);
    const r = await p.evaluate(() => window.__rec);
    const a = r.filter((s) => s.scene === "play");
    assert.ok(a.some((s) => has(s, "car")) && a.some((s) => has(s, "top")) && pose(a, "grandma", "feetUp"));
    armsFit(a);
    // she sits on a chair that is seen; the car rolls from a hand that pushes it
    assert.ok(a.filter((s) => s.actors.some((x) => x.n === "grandma" && /^(chair|feetUp)$/.test(x.p))).every((s) => has(s, "chair")), "a chair under her");
    assert.ok(["brother", "girl"].every((n) => a.some((s) => armsOf(s, n).some((m) => s.props.some((c) => c.n === "car" && m.l < c.r && m.r > c.l && m.t < c.b && m.b > c.t)))), "a hand on the car at each end");
    // what the two held when the scene before ended is in their hands still
    const last = r.filter((s) => s.scene === "toys").pop(), then = a.find((s) => s.actors.some((x) => x.n === "girl"));
    assert.ok(last && /doll/i.test(then.actors.find((x) => x.n === "girl").p) && /car$/i.test(then.actors.find((x) => x.n === "brother").p) && !has(then, "doll"), "doll and car stay in their hands");
    // (the car on the floor, not one on the sill)
    const xs = a.flatMap((s) => s.props.concat(s.kept).filter((c) => c.n === "car" && c.b > s.window.b + 10)).map((c) => c.x);
    assert.ok(Math.max(...xs) - Math.min(...xs) > 60, "it travels");
    const runs = a.filter((s) => s.table && s.actors.some((x) => x.n === "grandma")).map((s) => [s, s.props.find((c) => c.n === "car" && c.b > s.window.b + 10)]).filter(([, c]) => c);
    assert.ok(runs.some(([s, c]) => c.l > s.table.r) && runs.some(([s, c]) => c.l < s.table.l - 10), "in at one end, out at the other");
    assert.ok(runs.every(([, c]) => c.z < 3), "under the table, behind everybody");
    assert.ok(runs.every(([s, c]) => { const t = thing(s, "top"); return !t || c.r <= t.l || c.l >= t.r; }), "never through the top");
    await nextStarts(p, "play");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day", { phase: "morning", rising: true }) });

  h.test("5 January, morning: the girl writes, and draws two balls", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.actors.some((a) => a.n === "brother" && a.p === "laugh")).length > 3);
    const a = r.filter((s) => s.scene === "letter");
    assert.ok(a.some((s) => has(s, "paper") && has(s, "pencil") && s.actors.some((x) => x.n === "girl")));
    assert.ok(a.some((s) => armsOf(s, "brother").some((m) => { const w = thing(s, "paper"); return w && m.l < w.r && m.l > w.l && m.b > w.t; })), "his hand on the drawing");
    assert.ok(pose(a, "girl", "freeTongue"));
    armsFit(a);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-pm="paper"]')].map((e) => e.textContent).join("")), "", "no letters on it");
    await nextStarts(p, "letter");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("lead", { phase: "morning", rising: true }) });

  h.test("6 January, night: a third of the ring, the speck under the lamp, the toys in a row", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.scene === "crumbs" && s.props.some((x) => x.n === "speck")).length > 20);
    const s = r.filter((x) => x.scene === "crumbs" && has(x, "speck")).pop();
    assert.ok(s.lamp && Math.abs(thing(s, "speck").x - s.lamp.x) < 16, "under the lamp");
    assert.ok(offBread(s) && alone(s) && s.props.some((x) => /^board/.test(x.n)) && has(s, "crumbcup"));
    assert.ok(["top", "doll", "car", "ball", "shoe"].every((n) => has(s, n)));
    assert.equal(s.actors.length, 0);
    await nextStarts(p, "crumbs");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day", { phase: "night", condition: "clear-night" }) });

  h.test("rain in the afternoon: on the window, no umbrella in the room", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.scene === "rosca" && s.rain && s.actors.length === 6).length > 10);
    assert.ok(r.every((s) => !s.umbrella));
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day", { condition: "rainy" }) });

  h.test("heat: the window open, water beside the chocolate, no error", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.props.some((x) => x.n === "knife")) && window.__rec.some((s) => s.props.filter((x) => x.n === "wing").length === 2 && s.props.some((x) => x.n === "water")));
    const s = r.find((x) => x.props.some((k) => k.n === "knife") && has(x, "water")), glass = s.props.filter((x) => x.n === "water"), wings = s.props.filter((x) => x.n === "wing"), cloth = s.props.filter((x) => x.n === "curtain");
    assert.ok(glass.length === 4 && glass.every((g) => g.l >= s.table.l && g.r <= s.table.r && g.b <= s.table.b - 11), "four glasses, wholly on the table");
    assert.ok(wings.length === 2 && wings.every((w) => cloth.every((c) => w.z > c.z) && (w.r <= s.window.l + 4 || w.l >= s.window.r - 4)), "open wings before the curtains, beside the window");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day", { temperature: 30 }) });

  h.test("a 320 px card: three tiny riders cross once", async (p) => {
    await p.setViewportSize({ width: 340, height: 800 });
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.riders > 0) && !window.__rec[window.__rec.length - 1].riders, null, 120000);
    assert.ok(r.filter((s) => s.riders).length > 20, "they take a while to cross");
    assert.ok(r.every((s) => s.riders <= 1));
    noKing(r);
    assert.deepEqual(warned, []);
  }, { ...sized(340), cfg: cfg("lead", { phase: "night", condition: "clear-night" }) });

  h.test("a 200 px card: the ring, the uncle and the girl", async (p) => {
    await p.setViewportSize({ width: 216, height: 800 });
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "uncle" && /^fig/.test(a.p))), null, 120000);
    assert.deepEqual(who(r.filter((s) => s.scene === "rosca")), ["girl", "uncle"]);
    assert.ok(r.some((s) => s.props.some((x) => /^rosca/.test(x.n))) && r.some((s) => s.window));
    await nextStarts(p, "rosca");
    assert.deepEqual(warned, []);
  }, { ...sized(216), cfg: cfg("day") });

  h.test("no wide card: the children on the bottom edge, the uncle walking past", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.length >= 5 && s.actors.some((a) => a.n === "uncle" && a.p === "fig")), null, 120000);
    const s = r.find((x) => x.actors.some((a) => a.n === "uncle" && a.p === "fig"));
    assert.ok(s.ledge);
    for (const n of ["girl", "brother", "uncle"]) {
      const a = s.actors.find((x) => x.n === n);
      assert.ok(a && Math.abs(a.b - s.vh) < 14, `${n} on the bottom edge`);
    }
    assert.ok(r.some((x) => x.actors.length >= 4 && x.actors.some((a) => a.n === "uncle" && a.p === "fig")), "the family follows");
    await nextStarts(p, "rosca");
    assert.deepEqual(warned, []);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg("day") });

  h.test("5 January, morning, no wide card: she writes on the ledge, the pencil in her hand or on the paper", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.scene === "letter" && s.actors.some((a) => a.p === "sitLetter")).length > 3);
    armsFit(r);
    for (const s of r.filter((x) => has(x, "pencil"))) { const k = thing(s, "pencil"), sheet = thing(s, "paper"); assert.ok((sheet && k.l >= sheet.l - 1 && k.r <= sheet.r + 1) || armsOf(s, "girl").some((m) => m.l < k.r && m.r > k.l && m.t < k.b && m.b > k.t), "never by itself"); }
    await nextStarts(p, "letter");
    assert.deepEqual(warned, []);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg("lead", { phase: "morning", rising: true }) });

  h.test("5 January, dawn: an empty sill and the dog", async (p) => {
    const warned = await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.scene === "sill" && s.window && (s.props.concat(s.kept).some((x) => x.n === "dog"))).length > 30);
    assert.ok(r.every((s) => !s.actors.length && !has(s, "shoe") && !has(s, "straw")));
    await nextStarts(p, "sill");
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("lead", { phase: "dawn", rising: true }) });

  h.test("stopped halfway (the tab hidden): no error, nothing left on the screen", async (p) => {
    const warned = await install(p);
    await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.p === "bear")));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], #skyfolk-show [data-nv="prop"], #skyfolk-show [data-nv="table"], [data-sf-decor="reyes"], [data-sf-decor="reyes-room"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg("day") });
});
