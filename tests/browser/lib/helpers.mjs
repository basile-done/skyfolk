// Small shared helpers for the browser suites.
import { seasonFiles } from "../../../dev/build.mjs";

export const XMAS = { seasonal_preview: "christmas:day" }; // the day part (Santa); a plain "christmas" follows the real date and would show carollers or dancers on some days
// Card config that switches every season of the build off except these, so
// a test of one season's dates does not depend on which other holidays exist
// (merge it into cfg: { ...only("christmas"), preview: {...} }).
export const only = (...ids) => ({ seasons: Object.fromEntries(seasonFiles().map((s) => [s.id, ids.includes(s.id)])) });
// Deadlines. A wait is for a condition, never for a time: the deadline only
// ends a wait that will never succeed, so it is generous enough for a loaded
// machine (several browsers at once, CPU throttling: SF_CPU_THROTTLE).
// SOON: what follows at once or after a short fade on an idle machine (a
// fade, a dialog's effect, a re-measure); LATER: what comes with the show's
// own pace (the next pass, a periodic check).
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
