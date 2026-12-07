// Theme of the demo dashboards: Home Assistant's light-theme metrics and
// colours (frontend source, `dev` branch, read on 2026-11-30), and its dark
// variant (theme=dark in the mock's query: DARK below, the same variables;
// `color.globals.ts`, `darkColorStyles`, read on 2026-12-07). Strings only.

// No web font is loaded: Roboto (HA's font) where installed, then common
// system faces that fall back cleanly.
export const FONT = 'Roboto, Inter, "Noto Sans", "Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif';

// State colours by token name (HA's light-theme state colours).
export const COLORS = {
  amber: "#ffc107", orange: "#ff9800", "deep-orange": "#ff6f22", red: "#f44336",
  green: "#4caf50", teal: "#009688", cyan: "#00bcd4", blue: "#2196f3",
  "light-blue": "#03a9f4", indigo: "#3f51b5", purple: "#926bc7", warm: "rgb(255, 180, 107)",
  primary: "#009ac7", default: "#44739e", inactive: "#9e9e9e",
};
export const color = (token) => `var(--${token})`;

const VARS = Object.entries(COLORS).map(([k, v]) => `--${k}:${v};`).join("");
const ELLIPSIS = "white-space:nowrap;overflow:hidden;text-overflow:ellipsis";

// The dark variant: the same variables with Home Assistant's dark-mode values
// (page #111111, cards #1c1c1c, text #e1e1e1 and #9b9b9b, dividers at 12 %;
// the fill of tile features is neutral-20, about #363636). The top bar takes
// the sidebar's colours, which follow the cards (assumed: not read in the
// source). The mock sets the page and the top bar's colours on <html>, and Home Assistant's
// --primary-text-color and --secondary-text-color, which the weather card uses.
export const DARK = {
  page: "#111111", text: "#e1e1e1", text2: "#9b9b9b", header: "#1c1c1c", headerText: "#e1e1e1", headerLine: "rgba(225,225,225,.12)",
  css: ":host{--d-text:#e1e1e1;--d-text2:#9b9b9b;--d-divider:rgba(225,225,225,.12);--d-card:#1c1c1c;--d-fill:#363636}",
};

// Headings (heading=… in the mock's query). demo (default): a fixed 26 px row,
// as the README pictures were taken. ha: Home Assistant's own heading card
// (hui-heading-card.ts, dev branch, read on 2026-12-07): rows "auto",
// min-height 24 px, the title at 16 px with a normal (1.6) line height
// (typography.globals.ts), the badges in one row that never wraps: 25.6 px.
// big: the same with the title at 24 px, as a theme's
// --ha-heading-card-title-font-size can set it (a 38.4 px row).
export const HEADINGS = {
  demo: { wrap: "height:26px", css: "" },
  ha: { wrap: "", css: "ha-card.hd{height:100%;min-height:24px}.hd .ti{line-height:1.6}" },
  big: { wrap: "", css: "ha-card.hd{height:100%;min-height:24px}.hd .ti{font-size:24px;line-height:1.6}" },
};

// hui-sections-view: wrapper and grid of sections (3 columns from 1088 px, 4 from 1440 px).
export const VIEW_CSS = `:host{display:grid;align-items:start;margin:0 auto;box-sizing:content-box;padding:24px 32px;gap:24px 32px;
  --cols:1;grid-template-columns:repeat(var(--cols),minmax(0,1fr));max-width:calc(var(--cols) * 500px + (var(--cols) - 1) * 32px)}
@media (min-width:736px){:host{--cols:2}}
@media (min-width:1088px){:host{--cols:3}}
@media (min-width:1440px){:host{--cols:4}}
@media (max-width:600px){:host{padding:24px 8px;gap:24px 8px}}`;

// hui-grid-section: 12 columns, 8 px gaps.
export const SECTION_CSS = ":host{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;grid-auto-rows:auto}";

// The top bar (inside hui-root's shadow root). Only currentColor inside, so the card's night colours apply.
export const HEADER_CSS = `.header{position:fixed;top:0;left:0;right:0;height:56px;z-index:4;box-sizing:border-box;display:flex;align-items:center;
  padding:0 16px;background:var(--app-header-background-color,var(--d-header,#fff));color:var(--app-header-text-color,var(--d-header-text,#141414));
  border-bottom:1px solid var(--d-header-line,rgba(0,0,0,.12));
  font-size:14px;font-weight:500;-webkit-font-smoothing:antialiased}
.header svg{display:block;flex:none}
.header .tabs{display:flex;height:100%;margin-left:20px}
.header .tab{position:relative;display:flex;align-items:center;padding:0 16px;opacity:.7;letter-spacing:.1px}
.header .tab.on{opacity:1}
.header .tab.on::after{content:"";position:absolute;left:8px;right:8px;bottom:0;height:2px;border-radius:2px 2px 0 0;background:#009ac7}
.header .tools{display:flex;gap:16px;margin-left:auto}
@media (max-width:500px){.header .hx{display:none}.header .tabs{margin-left:8px}}`;

// One stylesheet shared by every demo card (adopted by each card's shadow root).
export const CSS = `:host{display:block;height:100%;font-family:${FONT};-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;
  --d-text:#141414;--d-text2:#5e5e5e;--d-divider:rgba(0,0,0,.12);--d-card:#fff;--d-fill:#f3f3f3;--d-primary:#009ac7;${VARS}}
*{box-sizing:border-box}
svg{display:block;flex:none}
ha-card{display:block;box-sizing:border-box;height:100%;background:var(--d-card);border:1px solid var(--d-divider);border-radius:12px;
  overflow:hidden;position:relative;color:var(--d-text);font-size:14px;line-height:1.4}
.el{${ELLIPSIS}}

/* heading */
ha-card.hd{background:none;border:none;border-radius:0;height:26px;display:flex;align-items:center;gap:8px;padding:0 4px;
  color:var(--ha-heading-card-title-color,var(--d-text))}
.hd .ti{font-size:16px;font-weight:400;line-height:26px;flex:1;min-width:0;${ELLIPSIS}}
.hd .bd{display:flex;gap:8px;color:var(--ha-heading-card-subtitle-color,var(--d-text2));font-size:12px;font-weight:500}
.hd .bd span{display:flex;align-items:center;gap:3px;white-space:nowrap}

/* tile */
ha-card.tile{display:flex;flex-direction:column}
.row{flex:1;display:flex;align-items:center;gap:10px;padding:0 10px;min-height:54px;min-width:0}
.ic{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--c);
  background:color-mix(in srgb,var(--c) 20%,transparent)}
.av{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:16px;font-weight:500}
.tx{min-width:0;flex:1;display:flex;flex-direction:column}
.nm{font-size:14px;font-weight:500;line-height:1.6;letter-spacing:.1px;${ELLIPSIS}}
.st{font-size:12px;font-weight:400;line-height:1.2;${ELLIPSIS}}
.ft{display:flex;flex-direction:column;gap:12px;padding:0 12px 12px}
.f{height:42px;border-radius:12px;position:relative;overflow:hidden;flex:none}
.f.sl{background:color-mix(in srgb,var(--c) 20%,transparent)}
.f.sl .fill{position:absolute;left:0;top:0;bottom:0;background:var(--c)}
.f.sl .kn{position:absolute;top:12px;width:4px;height:18px;border-radius:2px;background:#fff}
.f.md{display:flex;background:var(--d-fill)}
.f.md span{flex:1;display:grid;place-items:center;border-radius:12px;color:var(--d-text)}
.f.md span.on{background:color-mix(in srgb,var(--c) 50%,transparent)}
.f.bt{display:flex;gap:12px;border-radius:0}
.f.bt span{flex:1;display:grid;place-items:center;border-radius:12px;background:var(--d-fill);color:var(--d-text)}
.f.tg{display:flex;align-items:center;background:var(--d-fill)}
.f.tg .b{width:42px;height:42px;display:grid;place-items:center}
.f.tg .v{flex:1;text-align:center;font-size:16px;font-weight:500}
.f.se{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;background:var(--d-fill);font-size:14px}

/* top line of the bigger cards */
.top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px 0;color:var(--d-text2)}
.top .nm{font-size:14px;font-weight:500;color:var(--d-text2);flex:1;min-width:0}
.big{padding:0 16px;display:flex;align-items:baseline;gap:8px;white-space:nowrap;overflow:hidden}
.big b{font-size:28px;font-weight:400;line-height:36px}
.big u{text-decoration:none;font-size:16px;color:var(--d-text2)}
.big i{font-style:normal;font-size:16px;font-weight:500;margin-left:6px}

/* thermostat */
.thh{height:40px;display:flex;align-items:center;justify-content:space-between;padding:8px 12px 0 16px;color:var(--d-text2)}
.thh .nm{font-size:16px;font-weight:400;color:var(--d-text)}
.dial{position:absolute;left:50%;top:66px;width:220px;height:240px;margin-left:-110px}
.dial .mid{position:absolute;left:0;right:0;top:52px;text-align:center}
.dial .mo{font-size:12px;font-weight:500;line-height:16px}
.dial .tt{font-size:40px;font-weight:400;line-height:48px;color:var(--d-text)}
.dial .tt sup{font-size:16px;font-weight:400;vertical-align:top;position:relative;top:4px;margin-left:1px}
.dial .cu{display:flex;justify-content:center;align-items:center;gap:2px;font-size:14px;color:var(--d-text2)}
.dial .bn{position:absolute;top:180px;width:36px;height:36px;border-radius:50%;border:1px solid var(--d-divider);display:grid;place-items:center;color:var(--d-text);background:var(--d-card)}

/* gauge */
ha-card.gauge{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding-top:2px}
.gauge .lb{font-size:12px;color:var(--d-text2);max-width:100%;padding:0 8px;${ELLIPSIS}}

/* graph and bars */
.plot{position:absolute;left:0;right:0;bottom:0}
.plot svg{position:absolute;inset:0;width:100%;height:100%}
.bars{position:absolute;left:16px;right:16px;bottom:24px;display:flex;align-items:flex-end;gap:2px;border-bottom:1px solid var(--d-divider)}
.bars i{flex:1;border-radius:2px 2px 0 0;background:var(--d-primary)}
.hrs{position:absolute;left:16px;right:16px;bottom:6px;display:flex;font-size:10px;line-height:12px;color:var(--d-text2)}
.hrs span{flex:1}

/* media */
ha-card.media{background:linear-gradient(120deg,#2b3a55,#51416b);border-color:transparent;color:#fff}
.media .cov{position:absolute;left:12px;top:12px;width:96px;height:96px;border-radius:8px;overflow:hidden}
.media .info{position:absolute;left:124px;right:14px;top:14px;display:flex;flex-direction:column}
.media .sm{font-size:12px;opacity:.8;line-height:16px;${ELLIPSIS}}
.media .tl{font-size:16px;font-weight:500;line-height:22px;${ELLIPSIS}}
.media .ctl{position:absolute;left:124px;top:80px;display:flex;align-items:center;gap:18px}
.media .pp{width:48px;height:48px;border-radius:50%;background:#fff;color:#2b3a55;display:grid;place-items:center}
.media .vol{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:0 16px 14px}
.media .tr{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.3);position:relative}
.media .tr b{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:#fff}
.media .tr i{position:absolute;top:-4px;width:12px;height:12px;border-radius:50%;background:#fff;margin-left:-6px}

/* tv */
ha-card.tv{background:#1f2430;border-color:transparent;color:#fff;display:flex;flex-direction:column}
.tv .ic{color:#fff;background:rgba(255,255,255,.15)}
.tv .st{opacity:.75}
.tv .f.bt span{background:rgba(255,255,255,.12);color:#fff}

/* picture */
.pic{position:absolute;inset:0}
.pic > svg{width:100%;height:100%}
.pic .vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.25) 100%)}
.pic .foot{position:absolute;left:0;right:0;bottom:0;height:40px;display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:0 16px;background:rgba(0,0,0,.45);color:#fff;font-size:14px}
.pic .foot span:first-child{font-weight:500;min-width:0;${ELLIPSIS}}
.pic .live{display:flex;align-items:center;gap:6px;white-space:nowrap;opacity:.9}

/* ring */
.ring .nm{position:absolute;left:12px;right:12px;top:10px}
.ring .rg{position:absolute;left:50%;top:38px;width:96px;height:96px;margin-left:-48px}
.ring .val{position:absolute;inset:0;display:grid;place-items:center;font-size:20px;font-weight:500}
.ring .ln{position:absolute;left:8px;right:8px;top:142px;text-align:center;font-size:12px;color:var(--d-text2);${ELLIPSIS}}

/* vertical stack */
ha-card.stack{display:flex;flex-direction:column;padding:0 8px 8px;gap:8px}
.stack .sh{flex:1;display:flex;align-items:center;padding:0 6px;font-size:14px;font-weight:500;min-height:24px}
.stack .in{display:flex;flex-direction:column;gap:8px}
`;
