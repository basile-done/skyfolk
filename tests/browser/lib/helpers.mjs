// Small shared helpers for the browser suites.
import { seasonFiles } from "../../../dev/build.mjs";

export const XMAS = { seasonal_preview: "christmas:day" }; // the day part (Santa); a plain "christmas" follows the real date and would show carollers or dancers on some days
// Card config that switches every season of the build off except these, so
// a test of one season's dates does not depend on which other holidays exist
// (merge it into cfg: { ...only("christmas"), preview: {...} }).
export const only = (...ids) => ({ seasons: Object.fromEntries(seasonFiles().map((s) => [s.id, ids.includes(s.id)])) });
// Wait for an in-page condition (polls every 50 ms; works with the fake clock).
export const until = (p, fn, arg, timeout = 10000) => p.waitForFunction(fn, arg, { timeout, polling: 50 });
// Caps shown (opacity 1) and exactly on the current card tops.
export const capsSettled = (p, timeout = 10000) => until(p, () => T.match().ok && T.capOpacity() > 0.99, null, timeout);
// Wait for Santa standing on a card top (feet within 3 px of a card's top edge, over the card).
export const santaOnCard = (p, timeout = 12000) => until(p, () => {
  const s = T.santa();
  if (!s) return false;
  const r = T.rect(s);
  return T.cards().some((c) => r.b >= c.t - 1 && r.b <= c.t + 3 && r.x >= c.l && r.x <= c.r);
}, null, timeout);
