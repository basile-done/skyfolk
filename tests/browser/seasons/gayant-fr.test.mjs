// The Fêtes de Gayant on the mock dashboard: the fair and a child at the shut
// doors before; the family coming out on Sunday, the dance, the lift to
// Binbin; the procession behind the bucking hobby-horse; Monday's low door
// and lanterns; Tuesday's walk home with its pretences, boos and cheers until
// the doors shut; the feather after; and on a phone. The giants stand clear
// of each other in every scene. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "gayant-fr";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
// In the page: __vis(name) the actors of that name that can be seen now
// (opacity > 0.5, on the screen), __fig(a) one of them as numbers, and __log,
// a sample of everything in the street every 80 ms.
const INIT = () => {
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  const shift = (el) => { const t = getComputedStyle(el).transform; return new DOMMatrixReadOnly(t === "none" ? undefined : t).m41; };
  // the body's frame, and the art it shows (__fig(a).art: a name in the show's art)
  const arts = () => { if (!window.__arts) { const S = sfTest.season("gayant-fr").internals.sprites(); window.__arts = new Map(Object.keys(S).map((k) => [S[k].url, k])); } return window.__arts; };
  window.__fig = (a) => {
    const r = __rect(a), img = a.querySelector("img.st"), w = parseFloat(a.style.width);
    return { name: a.dataset.sfActor, l: r.left, r: r.right, x: (r.left + r.right) / 2, h: r.height, op: +getComputedStyle(a).opacity, frame: img ? Math.round(-shift(img) / w) : 0, art: img ? arts().get(img.getAttribute("src")) : "", looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), left: a.fl && /scaleX\(-1\)/.test(a.fl.style.transform) };
  };
  // the frames of the people on the cards
  window.__people = () => [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="crowd"] [data-spot]')].map((e) => Math.round(-shift(e.querySelector("img")) / parseFloat(e.style.width)));
  window.__log = [];
  setInterval(() => {
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")];
    if (all.length) __log.push({ street: all.filter((a) => +getComputedStyle(a).opacity > 0.05).map(__fig).filter((f) => f.l < innerWidth && f.r > 0), people: __people() });
  }, 80);
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, timeout: 150000, ...extra });
const seen = (p, name, n = 1, timeout = 60000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
const GIANTS = ["gayant", "marie", "jacquot", "fillon", "binbin"];
// The scene whose marker actor (name) is up now, played to its end: until no
// actor of that name can be seen any more. → the log so far.
const played = async (p, name, timeout = 90000) => {
  await seen(p, name);
  await until(p, (name) => __vis(name).length === 0, name, timeout);
  return p.evaluate(() => __log);
};
const of = (s, name) => s.street.find((f) => f.name === name);
const all = (s, name) => s.street.filter((f) => f.name === name);
const cover = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l); // px across, > 0: one over the other
// No giant over another in any sample (2 px of tolerance), and all five seen together.
function clear(log) {
  let together = 0;
  for (const s of log) {
    const g = s.street.filter((f) => GIANTS.includes(f.name) && f.op > 0.5);
    if (g.length === 5) together++;
    for (const a of g) for (const b of g) if (a !== b) assert.ok(cover(a, b) <= 2, `${a.name} and ${b.name} stand clear: ${JSON.stringify([a, b])}`);
  }
  assert.ok(together > 5, `the five giants together in ${together} samples`);
}

describe("Fêtes de Gayant", () => {
  h.test("lead-up: the fair on the cards, a child looks up at the shut doors, then an empty street", async (p) => {
    await until(p, () => T.decor("fair").length === 1 && T.decor("fair-stall").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    const log = await played(p, "house");
    for (const s of log) for (const f of s.street) assert.ok(["house", "watcher"].includes(f.name), `no giant yet: ${f.name}`);
    for (const f of [6, 7]) { // looking up, then pointing up, close to the doors
      const at = log.find((s) => of(s, "watcher") && of(s, "watcher").frame === f);
      assert.ok(at, `the child in pose ${f}`);
      const gap = of(at, "house").l - of(at, "watcher").r;
      assert.ok(gap > -8 && gap < 30, `beside the doors: ${gap}`);
    }
    // the doors shut throughout, on the small front, at the right
    for (const s of log) if (of(s, "house")) { const o = of(s, "house"); assert.equal(o.art, "houseFar"); assert.ok(o.h < 80, `${o.h}`); }
    assert.ok(await p.evaluate(() => __log.find((s) => s.street.length).street[0].x > innerWidth / 2));
  }, opts(`${ID}:lead`));

  h.test("at night with nothing on, the shut doors stand for a few seconds, then the street is empty for longer", async (p) => {
    await seen(p, "house");
    const t0 = Date.now();
    await until(p, () => __vis("house").length === 0, null, 30000);
    const t1 = Date.now();
    await seen(p, "house", 1, 60000);
    assert.ok(Date.now() - t1 > 1.4 * (t1 - t0), `up ${t1 - t0} ms, then empty ${Date.now() - t1} ms`);
    for (const s of await p.evaluate(() => __log)) for (const f of s.street) { assert.equal(f.art, "houseFar"); assert.ok(f.x > 640, "always at the right"); }
  }, opts(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: true }));

  h.test("Sunday morning: the family comes out, Gayant the tallest; they dance, sweets fly, a child is lifted to Binbin", async (p) => {
    await seen(p, "drummer");
    await seen(p, "fool");
    for (const g of GIANTS) await seen(p, g);
    const hs = await p.evaluate((names) => names.map((n) => __rect(document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)).height), GIANTS);
    assert.deepEqual(hs, [...hs].sort((a, b) => b - a), `${hs}`);
    // their feet on the bottom edge
    const feet = await p.evaluate(() => innerHeight - __rect(__vis("gayant")[0]).bottom);
    assert.ok(Math.abs(feet) < 8, `${feet}`);
    await until(p, () => T.decor("crowd").length >= 1, null, 10000);
    await until(p, () => __vis("gayant").length === 0, null, 60000);
    await p.evaluate(() => { __log.length = 0; });
    // the next sequence: the dance
    const sweet = await p.evaluate(() => sfTest.season("gayant-fr").internals.sprites().sweet.url);
    await until(p, (url) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === url), sweet, 60000);
    const log = await played(p, "parent", 60000);
    clear(log);
    // each of them turned right round on its spot and back
    for (const g of GIANTS) {
      const d = log.map((s) => of(s, g)).filter(Boolean).map((f) => (f.left ? "L" : "R")).join("");
      assert.match(d, /R+L+R+/, `${g} turns: ${d}`);
    }
    // the child is held up to Binbin (the parent's frame 4), close to him
    const kiss = log.find((s) => of(s, "parent") && of(s, "parent").frame === 4);
    assert.ok(kiss, "a child lifted up");
    assert.ok(Math.abs(of(kiss, "parent").l - of(kiss, "binbin").r) < 20, JSON.stringify([of(kiss, "parent"), of(kiss, "binbin")]));
  }, opts(`${ID}:day`, SUNNY, { timeout: 240000 }));

  for (const [where, viewport] of [["", undefined], [" on a phone", PHONE]]) {
    h.test(`Sunday afternoon${where}: the hobby-horse bucks people out of the way; the parents close the procession`, async (p) => {
      const W = await p.evaluate(() => innerWidth), log = await played(p, "gayant");
      clear(log);
      // the buck (frame 2): the people it bucks at have their arms up (4) and are not touched
      const bucks = log.filter((s) => of(s, "fool") && of(s, "fool").frame === 2);
      assert.ok(bucks.length > 5, `${bucks.length}`);
      assert.ok(bucks.some((s) => all(s, "watcher").length >= 2 && all(s, "watcher").every((f) => f.frame === 4)));
      const near = (s) => Math.min(...all(s, "watcher").map((f) => f.l)) - of(s, "fool").r;
      const first = near(bucks[0]), later = near(bucks[bucks.length - 1]);
      assert.ok(first >= 0 && later > first + 15, `they step back: ${first} → ${later} px`);
      // the horse is never behind a giant
      for (const s of log) for (const g of GIANTS) if (of(s, "fool") && of(s, g)) assert.ok(cover(of(s, "fool"), of(s, g)) <= 0, `${g} over the hobby-horse`);
      // the row in the middle: Binbin ahead, Gayant last, all inside the screen
      const row = log.find((s) => GIANTS.every((g) => of(s, g) && of(s, g).l >= 0 && of(s, g).r <= W));
      assert.ok(row, "the whole family on the screen at once");
      const xs = ["binbin", "jacquot", "fillon", "marie", "gayant"].map((g) => of(row, g).x);
      assert.deepEqual(xs, [...xs].sort((a, b) => b - a), `${xs}`);
    }, opts(`${ID}:day`, { condition: "sunny", phase: "afternoon" }, { viewport }));

    h.test(`Monday${where}: Binbin tries the low door on his own, in full view, and comes back to his family`, async (p) => {
      const log = await played(p, "gayant");
      clear(log);
      // he stands beside the door, still, for the tries
      const door = log.filter((s) => { const b = of(s, "binbin"), d = of(s, "low-door"); return b && d && Math.abs(b.r - d.l) < 8 && !b.left; });
      assert.ok(door.length > 10, `${door.length} samples at the door`);
      for (const s of door.slice(0, 10)) for (const g of GIANTS.slice(0, 4)) if (of(s, g)) assert.ok(cover(of(s, g), of(s, "binbin")) <= 0 && cover(of(s, g), of(s, "low-door")) <= 0, `${g} in front of Binbin's try`);
      // then he leads them off
      const end = [...log].reverse().find((s) => of(s, "binbin") && of(s, "gayant"));
      assert.ok(of(end, "binbin").x > of(end, "gayant").x);
    }, opts(`${ID}:day:1`, { condition: "sunny", phase: "afternoon" }, { viewport }));

    h.test(`Tuesday at night${where}: the crowd walks them home, boos two pretences, cheers two dances; in they go and the doors shut`, async (p) => {
      const log = await played(p, "house");
      clear(log);
      // on the way: the crowd behind the last of the giants
      const way = log.filter((s) => of(s, "gayant") && of(s, "binbin") && all(s, "watcher").length && all(s, "watcher").every((f) => f.frame < 4));
      assert.ok(way.length > 5);
      for (const s of way.slice(0, 10)) for (const f of all(s, "watcher")) assert.ok(f.x < of(s, "binbin").x, "behind Binbin");
      const x0 = all(way[0], "watcher")[0].x;
      assert.ok(all(way[way.length - 1], "watcher")[0].x > x0 + 30, "walking with them");
      // the game, told by the crowd, the cards and Gayant's distance to the door
      const beats = [];
      for (const s of log) {
        const g = of(s, "gayant"), d = of(s, "house"), w = all(s, "watcher");
        if (!g || !d || !w.length) continue;
        const says = (n) => w.every((f) => f.frame === n) && s.people.length && s.people.every((f) => f === n);
        const b = d.x - g.x < 20 && g.op < 0.8 && says(5) ? "boo" : d.x - g.x > 40 && says(4) ? "cheer" : null;
        if (b && b !== beats[beats.length - 1]) beats.push(b);
        // Marie is never seen through him
        if (g.op < 0.95 && of(s, "marie")) assert.ok(cover(g, of(s, "marie")) <= 2);
      }
      assert.deepEqual(beats.slice(0, 4), ["boo", "cheer", "boo", "cheer"], `${beats}`);
      // the end: the family inside, the crowd at the door, the doors shut (open until then)
      const doors = log.map((s) => of(s, "house")).filter(Boolean).map((f) => f.frame), shut = log.filter((s) => of(s, "house") && of(s, "house").frame === 0 && of(s, "house").op > 0.9 && all(s, "watcher").length);
      assert.ok(doors.filter((f) => f === 1).length > 50, "the doors stand open for them");
      const last = shut[shut.length - 1];
      assert.ok(last, "the doors shut");
      for (const g of GIANTS) assert.equal(of(last, g), undefined, `${g} is inside`);
      for (const f of all(last, "watcher")) assert.ok(of(last, "house").l - f.r < 150, `the crowd at the door: ${of(last, "house").l - f.r}`);
    }, opts(`${ID}:day:2`, { condition: "clear-night", phase: "night", rising: false }, { viewport }));
  }

  h.test("Monday evening: three children with lanterns behind the band, from the house", async (p) => {
    await seen(p, "lantern-kid", 3, 90000);
    await p.evaluate(() => new Promise((r) => setTimeout(r, 1500)));
    const s = await p.evaluate(() => __log[__log.length - 1]);
    assert.deepEqual(all(s, "lantern-kid").map((f) => f.art).sort(), ["lanternKid0", "lanternKid1", "lanternKid2"]);
    for (const k of all(s, "lantern-kid")) assert.ok(k.x > of(s, "drummer").x, "behind the drummer, who walks left");
  }, opts(`${ID}:day:1`, { condition: "clear-night", phase: "night", rising: false }));

  h.test("Tuesday by day in the heat: they turn at the fair, and a porter mops his brow beside Gayant, in front of nobody", async (p) => {
    await until(p, () => T.decor("fair").length === 1, null, 20000);
    const log = await played(p, "gayant");
    clear(log);
    assert.ok(log.some((s) => of(s, "gayant") && of(s, "gayant").left), "turning");
    const mop = log.filter((s) => all(s, "porter").some((f) => f.frame === 4));
    assert.ok(mop.length > 5, `${mop.length}`);
    for (const s of log) for (const f of all(s, "porter")) for (const g of GIANTS.slice(1)) if (of(s, g)) assert.ok(cover(f, of(s, g)) <= 2, `a porter over ${g}`);
  }, opts(`${ID}:day:2`, { condition: "sunny", phase: "afternoon", temperature: 34 }));

  h.test("the wind: the cape streams out behind Gayant, clear of the next giant; without wind it hangs", async (p) => {
    await seen(p, "marie");
    await until(p, () => { const g = __vis("gayant")[0]; return g && __rect(g).left > 40; }, null, 60000);
    const r = await p.evaluate(() => { const g = __vis("gayant")[0], c = g.querySelector('[data-look="cape"]'), b = __rect(c); return { cape: b.left, body: __rect(g).left, art: __fig(g).art }; });
    assert.equal(r.art, "gayantWind");
    assert.ok(r.body - r.cape > 20, `${JSON.stringify(r)}`);
  }, opts(`${ID}:day`, { condition: "windy", phase: "afternoon" }));

  h.test("on a phone in rain: umbrellas on the people in the street and on the cards; Marie's feathers droop", async (p) => {
    await until(p, () => __vis("watcher").length && __vis("watcher").every((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await until(p, () => T.decor("crowd").some((b) => b.querySelectorAll("img").length > 1), null, 20000);
    await seen(p, "marie");
    assert.equal(await p.evaluate(() => __fig(__vis("marie")[0]).art), "marieWet");
  }, opts(`${ID}:day`, { condition: "rainy", phase: "afternoon" }, { viewport: PHONE }));

  h.test("snow lies on the giants' hats", async (p) => {
    await seen(p, "gayant");
    assert.ok(await p.evaluate(() => __fig(__vis("gayant")[0]).looks.includes("snow")));
  }, opts(`${ID}:day`, { condition: "snowy", phase: "afternoon" }));

  h.test("after: the doors shut and one feather, which stays a little longer; the fair still up, its lamps lit at night", async (p) => {
    const lit = () => p.evaluate(() => { const S = sfTest.season("gayant-fr").internals.sprites(), src = T.decor("fair")[0].querySelector("img").getAttribute("src"); return src === S.roundaboutLit.url ? "lit" : src === S.roundabout.url ? "day" : "?"; });
    await seen(p, "feather");
    await until(p, () => T.decor("fair").length === 1, null, 20000);
    assert.equal(await lit(), "day");
    const log = await played(p, "feather");
    for (const s of log) for (const f of s.street) assert.ok(["house", "feather"].includes(f.name), f.name);
    assert.ok(log.some((s) => of(s, "feather") && !of(s, "house")), "the feather alone");
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", rising: false }); });
    await until(p, () => { const b = T.decor("fair")[0], S = sfTest.season("gayant-fr").internals.sprites(); return b && b.querySelector("img").getAttribute("src") === S.roundaboutLit.url; }, null, 60000);
  }, opts(`${ID}:after`));

  h.test("on its real dates", async (p) => {
    await seen(p, "house");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 2]);
  }, { mode: "window", init: INIT, cfg: { ...only(ID), preview: { date: "2027-07-13", condition: "sunny", phase: "dusk" } }, timeout: 90000 });
});
