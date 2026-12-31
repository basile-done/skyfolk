// Small shared helpers for the browser suites.
import { seasonFiles } from "../../../dev/build.mjs";

export const XMAS = { seasonal_preview: "craciun-ro:day:0" }; // 24 Dec at night, the mock's own hour: Santa (by day the carollers); a plain "craciun-ro" follows the real date and would show others on most days
// Card config that switches every season of the build off except these, so
// a test of one season's dates does not depend on which other holidays exist
// (merge it into cfg: { ...only("craciun-ro"), preview: {...} }).
export const only = (...ids) => ({ seasons: Object.fromEntries(seasonFiles().map((s) => [s.id, ids.includes(s.id)])) });
// The card's rhythm with breaks, for a test: windows of `run` minutes and
// rests of `pause` minutes (default 3). The card takes whole minutes from 1
// to 99 only; a shorter window shortens the test page's minute instead
// (test_minute, ms, which the mock page sets on SHOW.MINUTE and never hands
// to the card), the rest scaled with it. Merge it into cfg.
export function rhythm(run, pause = 3) {
  const whole = (v) => Number.isInteger(v) && v >= 1 && v <= 99;
  if (whole(run) && whole(pause)) return { breaks: true, play_minutes: run, break_minutes: pause };
  return { breaks: true, play_minutes: 1, break_minutes: Math.min(99, Math.max(1, Math.round(pause / run))), test_minute: Math.round(run * 60000) };
}
// Deadlines. A wait is for a condition, never for a time: the deadline only
// ends a wait that will never succeed, so it is generous enough for a loaded
// machine (several browsers at once, CPU throttling: SF_CPU_THROTTLE).
// SOON: what follows at once or after a short fade on an idle machine (a
// fade, a dialog's effect, a re-measure); LATER: what comes with the show's
// own pace (the next pass, a periodic check).
// In the page: a show ready to play one part by hand (keep-clear.test.mjs,
// keep-clear-shows.test.mjs, tv.test.mjs): its self-test weather (a phase its part
// allows), the automatic windows stopped, one sequence per window; the
// decorations (caps of the weather before) settled. o: { weather (this
// weather instead, as given), timeout (for the decorations to settle,
// default 30 s; longer on a throttled page) } → the weather set.
export const prepareShow = (p, id, part, o = {}) => p.evaluate(async ([id, part, weather, timeout]) => {
  const s = sfTest.season(id), w = weather || { ...((s.selftest && s.selftest.weather) || {}) }, ph = s.parts[part] && s.parts[part].phases;
  if (!weather && ph && !ph.includes(w.phase)) w.phase = ph[0];
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => 1;
  wb.setPreview(w);
  await T.until(T.decorSettled, timeout, 50);
  return w;
}, [id, part, o.weather || null, o.timeout || 30000]);
export const SOON = 10000, LATER = 30000;
// Wait for an in-page condition (polls every 50 ms; works with the fake clock).
export const until = (p, fn, arg, timeout = SOON) => p.waitForFunction(fn, arg, { timeout, polling: 50 });
// Wait until the page has painted n more frames (e.g. after a change that
// must be on screen before a screenshot).
export const frames = (p, n = 2) => p.evaluate((n) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); }), n);
// Caps shown (opacity 1) and exactly on the current card tops.
export const capsSettled = (p, timeout = LATER) => until(p, () => T.match().ok && T.capOpacity() > 0.99, null, timeout);
// Wait for Santa standing on a card top (feet within 3 px of a card's top edge, over the card).
export const santaOnCard = (p, timeout = LATER) => until(p, () => {
  const s = T.santa();
  if (!s) return false;
  const r = T.rect(s);
  return T.cards().some((c) => r.b >= c.t - 1 && r.b <= c.t + 3 && r.x >= c.l && r.x <= c.r);
}, null, timeout);
// Followers on a leader's trail (issue #13): watch the leader and its
// followers (actor names) every frame, from now until a leader with
// followers has come and gone with them. → { lead (frames the leader was
// seen), fading (follower frames where the leader was fading in: feet
// within 8 px across and 3 px up or down of a place where it was seen
// before it was first fully opaque), near
// (follower frames near or above the weather strip), worst } where worst is
// the largest excess of a follower's opacity, in those frames, over the most
// the leader had at about the same place (feet within 8 px; on its fade-in,
// within 8 px across and 3 px up or down: the fade spans only 24 px). A walker fades
// in where it first comes onto the cards: since 0.3.0 just above where it
// lands (docs/DECISIONS.md, "A drop-in fades in just above where it
// lands"), no longer always at the strip, so `fading` is what a test needs
// seen; `near` keeps the strip itself checked whenever a follower is there.
export const followerFade = (p, lead, followers, timeout = 60000) => p.evaluate(async ({ lead, followers, timeout }) => {
  const q = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)];
  const feet = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom, top: r.top, on: r.bottom > 0 && r.right > 0 && r.left < innerWidth && r.top < innerHeight, op: +getComputedStyle(el).opacity }; };
  const trail = [], out = { lead: 0, fading: 0, near: 0, worst: 0 };
  let both = false, opaque = false;
  const t0 = performance.now();
  while (performance.now() - t0 < timeout) {
    const strip = Math.max(56, wb.shadowRoot.querySelector("ha-card").getBoundingClientRect().bottom);
    const L = q(lead)[0], F = followers.flatMap(q);
    if (L && F.length) both = true;
    if (L) { const f = feet(L); if (f.on) { f.fadeIn = !(opaque = opaque || f.op >= 0.99); trail.push(f); out.lead++; } }
    for (const el of F) {
      const f = feet(el);
      if (!f.on) continue;
      const there = trail.filter((t) => Math.abs(t.x - f.x) <= 8 && Math.abs(t.y - f.y) <= 8);
      const fade = there.filter((t) => t.fadeIn && Math.abs(t.y - f.y) <= 3), near = f.top <= strip + 60;
      if (!fade.length && !near) continue;
      if (fade.length) out.fading++;
      if (near) out.near++;
      out.worst = Math.max(out.worst, f.op - Math.max(0, ...(fade.length ? fade : there).map((t) => t.op)));
    }
    if (both && !L && !F.length) break;
    await new Promise((r) => requestAnimationFrame(r));
  }
  return out;
}, { lead, followers, timeout });

// The "what's on today" card placed on the mock dashboard's view, as Home
// Assistant would (whats-on.test.mjs, tv.test.mjs); → the requests
// made from then on (p.reqs). mode: the card sits under a dashboard object
// of that mode (Home Assistant's Lovelace: { config, mode });
// timeout: for its line to show (default SOON).
export async function placeToday(p, mode = null, timeout = SOON) {
  p.reqs = [];
  p.on("request", (r) => p.reqs.push(r.url()));
  await p.evaluate((mode) => {
    const tag = window.sfTest.names.todayTag, c = document.createElement(tag);
    c.setConfig({ type: `custom:${tag}` });
    c.hass = window.mock.hass;
    const hc = document.createElement("hui-card");
    hc.appendChild(c);
    let at = hc;
    if (mode) {
      at = document.createElement("div");
      at.lovelace = { mode, config: { views: [{ cards: [{ type: `custom:${tag}` }] }] } };
      at.appendChild(hc);
    }
    window.mock.wb.parentElement.after(at);
    window.today = c;
  }, mode);
  await until(p, () => !!(window.today.shadowRoot && window.today.shadowRoot.querySelector("ha-card .s") && window.today.shadowRoot.querySelector("ha-card .s").textContent), null, timeout);
}

// Umbrellas on the stage, sampled every 100 ms until the scene ends (every
// actor gone after some came) or ms pass: { actors (the most at once),
// shown (samples with an umbrella in sight), hidden (samples with one put away) }.
export const umbrellas = (p, ms = 60000) => p.evaluate(async (ms) => {
  const r = { actors: 0, shown: 0, hidden: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length, u = [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')];
    if (r.actors && !n) break;
    r.actors = Math.max(r.actors, n);
    if (u.some((e) => e.style.visibility !== "hidden")) r.shown++;
    if (u.some((e) => e.style.visibility === "hidden")) r.hidden++;
    await T.sleep(100);
  }
  return r;
}, ms);

// One act of a show built on skit (helpers/skit.js), watched from its start:
// the page's window plays by itself (mode "window"); every 50 ms where each
// actor is and which frame it shows, until the act is over. o: rare (true or
// false: with or without the rare ending; false unless given), stop (a
// weather to set, as wb.setPreview takes it, once an actor has stood on the
// card for `after` ms, default 2000), timeout.
// → { l, r, y (the stretch and its edge), ms (how long the act took),
//   left (ms from `stop` to its end), actors: { name: [{ t, x (middle), b
//   (feet), f (frame), up (px of it above the edge) }] }, marks (names seen
//   of S.mark: how many marks rose) }.
export const watchAct = (p, o = {}) => p.evaluate(async (o) => {
  const skit = () => sfTest.LOADER.helpers.get("skit"), box = () => document.querySelector("#skyfolk-show [data-skit]");
  const force = () => { const h = skit(); if (h) h.SKIT.rare = !!o.rare; };
  const timer = setInterval(force, 5), t0 = performance.now(), limit = o.timeout || 90000;
  const late = () => { if (performance.now() - t0 > limit) throw new Error("the act did not come, or did not end, in time"); };
  while (!box() || !box().querySelector("[data-sf-actor]")) { late(); await T.sleep(20); }
  const el = box(), b = el.getBoundingClientRect(), start = performance.now(), y = b.bottom - 2;
  const out = { l: b.left, r: b.right, y, ms: 0, left: null, actors: {}, marks: 0 }, seen = new WeakSet();
  let stood = null, stopped = null;
  while (el.isConnected) {
    late();
    const t = performance.now() - start;
    for (const a of el.querySelectorAll("[data-sf-actor]")) {
      const q = a.getBoundingClientRect(), img = a.querySelector("img.st");
      const f = img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0;
      (out.actors[a.dataset.sfActor] ||= []).push({ t: Math.round(t), x: q.left + q.width / 2, b: q.bottom - 2, f, up: Math.max(0, Math.min(q.height, y - q.top)) });
      if (stood === null && q.left > b.left && q.right < b.right) stood = t;
    }
    for (const m of el.querySelectorAll("canvas, img")) if (!m.closest("[data-sf-actor]") && !seen.has(m)) { seen.add(m); out.marks++; }
    if (o.stop && stopped === null && stood !== null && t - stood > (o.after == null ? 2000 : o.after)) { stopped = t; wb.setPreview(o.stop); }
    await T.sleep(50);
  }
  clearInterval(timer);
  out.ms = Math.round(performance.now() - start);
  if (stopped !== null) out.left = Math.round(out.ms - stopped);
  return out;
}, o);
